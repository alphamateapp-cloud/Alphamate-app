import {
  collection,
  doc,
  onSnapshot,
  query,
  runTransaction,
  setDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleSnapshotListenerError, OperationType } from './firebase';
import { resolveSuperAdminApiBase } from './superAdminService';
import {
  calculateDiamondValuePkr,
  DIAMOND_RATE_PKR,
  formatPkr,
  MIN_WITHDRAWAL_DIAMONDS,
  MIN_WITHDRAWAL_PKR,
} from '../utils/numberFormat';
import type {
  User,
  WithdrawalAuditLogRecord,
  WithdrawalMethod,
  WithdrawalPaymentRecord,
  WithdrawalRequestRecord,
  WithdrawalStatus,
} from '../types';

export { calculateDiamondValuePkr, DIAMOND_RATE_PKR, formatPkr, MIN_WITHDRAWAL_DIAMONDS, MIN_WITHDRAWAL_PKR };
export const MAX_WITHDRAWAL_DIAMONDS = 2_000_000;

export const KYC_REQUIRED_WITHDRAWAL_MESSAGE =
  'Your KYC verification is required before you can withdraw funds. Please complete your KYC verification to continue.';

export const WITHDRAWAL_METHOD_LABELS: Record<WithdrawalMethod, string> = {
  jazzcash: 'JazzCash',
  easypaisa: 'EasyPaisa',
  bank_transfer: 'Bank Transfer',
};

export function maskAccountNumber(raw?: string | null): string {
  const clean = String(raw || '').replace(/\s+/g, '').trim();
  if (clean.length <= 4) return '****';
  if (clean.length <= 8) return `${clean.slice(0, 2)}****${clean.slice(-2)}`;
  return `${clean.slice(0, 4)}****${clean.slice(-4)}`;
}

export function getWithdrawalStatusMeta(status?: WithdrawalStatus | string | null): {
  status: WithdrawalStatus;
  label: string;
  colorClass: string;
  bgClass: string;
  borderClass: string;
} {
  const normalized = String(status || 'pending').toLowerCase() as WithdrawalStatus;
  switch (normalized) {
    case 'approved':
      return {
        status: 'approved',
        label: 'APPROVED',
        colorClass: 'text-sky-400',
        bgClass: 'bg-sky-500/12',
        borderClass: 'border-sky-500/35',
      };
    case 'processing':
      return {
        status: 'processing',
        label: 'PROCESSING',
        colorClass: 'text-violet-300',
        bgClass: 'bg-violet-500/15',
        borderClass: 'border-violet-400/35',
      };
    case 'paid':
      return {
        status: 'paid',
        label: 'PAID',
        colorClass: 'text-emerald-400',
        bgClass: 'bg-emerald-500/12',
        borderClass: 'border-emerald-500/35',
      };
    case 'rejected':
      return {
        status: 'rejected',
        label: 'REJECTED',
        colorClass: 'text-rose-400',
        bgClass: 'bg-rose-500/12',
        borderClass: 'border-rose-500/35',
      };
    case 'failed':
      return {
        status: 'failed',
        label: 'FAILED',
        colorClass: 'text-red-400',
        bgClass: 'bg-red-500/12',
        borderClass: 'border-red-500/35',
      };
    case 'cancelled':
      return {
        status: 'cancelled',
        label: 'CANCELLED',
        colorClass: 'text-zinc-400',
        bgClass: 'bg-white/[0.05]',
        borderClass: 'border-white/12',
      };
    default:
      return {
        status: 'pending',
        label: 'PENDING',
        colorClass: 'text-amber-400',
        bgClass: 'bg-amber-500/12',
        borderClass: 'border-amber-500/35',
      };
  }
}

async function getAuthHeaders(extra: Record<string, string> = {}): Promise<Record<string, string>> {
  const fbUser = auth.currentUser;
  if (!fbUser) {
    throw new Error('Please sign in to continue.');
  }
  const token = await fbUser.getIdToken();
  return {
    Authorization: `Bearer ${token}`,
    ...extra,
  };
}

async function sendIndividualWithdrawalNotification(params: {
  notificationId: string;
  recipientId: string;
  senderId: string;
  senderName: string;
  type: string;
  title: string;
  message: string;
}) {
  const nowIso = new Date().toISOString();
  const nowMs = Date.now();
  await setDoc(doc(db, 'users', params.recipientId, 'notifications', params.notificationId), {
    recipientId: params.recipientId,
    senderId: params.senderId,
    senderName: params.senderName,
    senderAvatar: '',
    type: params.type,
    category: 'wallet',
    title: params.title,
    message: params.message,
    screen: 'withdrawal',
    isRead: false,
    createdAt: nowIso,
    createdAtMs: nowMs,
  });
}

export interface SubmitWithdrawalParams {
  user: User;
  amountDiamonds: number;
  paymentMethod: WithdrawalMethod;
  accountTitle: string;
  accountNumber: string;
  bankName?: string;
}

export interface SubmitWithdrawalResult extends WithdrawalRequestRecord {
  nextDiamonds: number;
  nextHeldDiamonds: number;
}

export async function submitWithdrawalRequest(
  params: SubmitWithdrawalParams
): Promise<SubmitWithdrawalResult> {
  const fbUser = auth.currentUser;
  if (!fbUser || fbUser.uid !== params.user.id) {
    throw new Error('Please sign in again to submit a withdrawal.');
  }

  // Layer 1 (Frontend) guard
  if (params.user.kycStatus !== 'approved') {
    throw new Error(KYC_REQUIRED_WITHDRAWAL_MESSAGE);
  }

  const amountDiamonds = Math.floor(Number(params.amountDiamonds || 0));
  if (!Number.isFinite(amountDiamonds) || amountDiamonds < MIN_WITHDRAWAL_DIAMONDS) {
    throw new Error(
      `Minimum withdrawal is ${MIN_WITHDRAWAL_DIAMONDS.toLocaleString()} Diamonds (${formatPkr(MIN_WITHDRAWAL_PKR)} PKR).`
    );
  }

  // Layer 2 (Backend API) mandatory KYC check + rate-limit + double-submit lock
  const headers = await getAuthHeaders({ 'Content-Type': 'application/json' });
  const apiBase = resolveSuperAdminApiBase();
  const validateRes = await fetch(`${apiBase}/api/withdrawals/validate-request`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      amountDiamonds,
      paymentMethod: params.paymentMethod,
      accountTitle: params.accountTitle,
      accountNumber: params.accountNumber,
      bankName: params.bankName || '',
    }),
  });
  const validated = await validateRes.json().catch(() => ({}));
  if (!validateRes.ok || !validated?.success) {
    throw new Error(validated?.message || 'Unable to validate withdrawal request.');
  }

  const requestId = String(validated.requestId || `wd_${Date.now()}`);
  const amountPkr = calculateDiamondValuePkr(amountDiamonds);
  const cleanTitle = String(params.accountTitle || '').trim();
  const cleanAccount = String(params.accountNumber || '').trim();
  const maskedAccount = maskAccountNumber(cleanAccount);
  const cleanBank = params.paymentMethod === 'bank_transfer' ? String(params.bankName || '').trim() : '';
  const nowIso = new Date().toISOString();
  const nowMs = Date.now();

  let createdRecord: WithdrawalRequestRecord | null = null;
  let finalNextDiamonds = 0;
  let finalNextHeld = 0;

  // Layer 3 & 4 (Atomic Firestore Transaction + Cryptographic Firestore Rules)
  await runTransaction(db, async (tx) => {
    const kycRef = doc(db, 'user_kyc', fbUser.uid);
    const userRef = doc(db, 'users', fbUser.uid);
    const reqRef = doc(db, 'withdrawal_requests', requestId);
    const walletTxRef = doc(db, 'users', fbUser.uid, 'walletTransactions', requestId);
    const auditId = `wdaudit_${requestId}_submitted`;
    const auditRef = doc(db, 'withdrawal_audit_logs', auditId);

    const [kycSnap, userSnap] = await Promise.all([tx.get(kycRef), tx.get(userRef)]);
    const kycStatus = String(kycSnap.data()?.status || 'not_verified').toLowerCase();
    const userData = userSnap.exists() ? userSnap.data() : null;
    const userKycStatus = String(userData?.kycStatus || 'not_verified').toLowerCase();

    if (kycStatus !== 'approved' || userKycStatus !== 'approved') {
      throw new Error(KYC_REQUIRED_WITHDRAWAL_MESSAGE);
    }

    const currentDiamonds = Math.max(0, Math.floor(Number(userData?.diamonds || 0)));
    const currentHeld = Math.max(0, Math.floor(Number(userData?.heldDiamonds || 0)));
    if (currentDiamonds < amountDiamonds) {
      throw new Error(
        `Insufficient available balance. Available: ${currentDiamonds.toLocaleString()} Diamonds${
          currentHeld > 0 ? ` (${currentHeld.toLocaleString()} 💎 currently on hold)` : ''
        }.`
      );
    }

    const nextDiamonds = currentDiamonds - amountDiamonds;
    const nextHeld = currentHeld + amountDiamonds;
    finalNextDiamonds = nextDiamonds;
    finalNextHeld = nextHeld;

    tx.update(userRef, {
      diamonds: nextDiamonds,
      heldDiamonds: nextHeld,
      updatedAt: nowIso,
    });

    const record: WithdrawalRequestRecord = {
      id: requestId,
      userId: fbUser.uid,
      username: params.user.username || String(userData?.username || ''),
      uniqueId: params.user.uniqueId || String(userData?.uniqueId || ''),
      displayName: params.user.displayName || String(userData?.displayName || ''),
      avatar: params.user.avatar || String(userData?.avatar || ''),
      email: params.user.email || fbUser.email || '',
      kycStatusAtRequest: 'approved',
      amountDiamonds,
      amountPkr,
      ratePkrPerDiamond: DIAMOND_RATE_PKR,
      paymentMethod: params.paymentMethod,
      accountTitle: cleanTitle,
      accountNumber: cleanAccount,
      maskedAccountNumber: maskedAccount,
      bankName: cleanBank,
      status: 'pending',
      createdAt: nowIso,
      createdAtMs: nowMs,
      updatedAt: nowIso,
      updatedAtMs: nowMs,
    };

    tx.set(reqRef, record);
    createdRecord = record;

    tx.set(walletTxRef, {
      id: requestId,
      userId: fbUser.uid,
      type: 'withdrawal',
      direction: 'debit',
      currency: 'diamonds',
      walletType: 'earnings',
      amount: amountDiamonds,
      balanceBefore: currentDiamonds,
      balanceAfter: nextDiamonds,
      source: params.paymentMethod,
      referenceId: requestId,
      title: `Withdrawal Request • ${WITHDRAWAL_METHOD_LABELS[params.paymentMethod]} (${maskedAccount}) • Rs. ${amountPkr.toLocaleString()}`,
      status: 'pending',
      createdAt: nowIso,
      createdAtMs: nowMs,
    });

    tx.set(auditRef, {
      id: auditId,
      requestId,
      userId: fbUser.uid,
      action: 'submitted',
      previousStatus: 'none',
      newStatus: 'pending',
      amountDiamonds,
      amountPkr,
      actorUid: fbUser.uid,
      actorEmail: fbUser.email || '',
      actorRole: 'user',
      reason: `Submitted via ${WITHDRAWAL_METHOD_LABELS[params.paymentMethod]} (${maskedAccount})`,
      createdAt: nowIso,
      createdAtMs: nowMs,
    });
  });

  await sendIndividualWithdrawalNotification({
    notificationId: `wd_submit_${requestId}`,
    recipientId: fbUser.uid,
    senderId: fbUser.uid,
    senderName: 'Alpha Mate Finance',
    type: 'withdrawal_submitted',
    title: 'Withdrawal Request Submitted',
    message: `Your withdrawal request of PKR ${amountPkr.toLocaleString()} (${amountDiamonds.toLocaleString()} Diamonds) via ${WITHDRAWAL_METHOD_LABELS[params.paymentMethod]} has been submitted and is pending Super Admin review.`,
  }).catch(() => {});

  return {
    ...createdRecord!,
    nextDiamonds: finalNextDiamonds,
    nextHeldDiamonds: finalNextHeld,
  };
}

export async function cancelMyPendingWithdrawal(
  requestId: string
): Promise<{ nextDiamonds: number; nextHeldDiamonds: number; refundedDiamonds: number }> {
  const fbUser = auth.currentUser;
  if (!fbUser) {
    throw new Error('Please sign in again.');
  }

  const nowIso = new Date().toISOString();
  const nowMs = Date.now();
  let cancelledAmountPkr = 0;
  let finalNextDiamonds = 0;
  let finalNextHeld = 0;
  let refundedDiamonds = 0;

  await runTransaction(db, async (tx) => {
    const reqRef = doc(db, 'withdrawal_requests', requestId);
    const userRef = doc(db, 'users', fbUser.uid);
    const [reqSnap, userSnap] = await Promise.all([tx.get(reqRef), tx.get(userRef)]);

    if (!reqSnap.exists()) {
      throw new Error('Withdrawal request not found.');
    }
    const reqData = reqSnap.data() as WithdrawalRequestRecord;
    if (reqData.userId !== fbUser.uid) {
      throw new Error('You can only cancel your own withdrawal requests.');
    }
    if (reqData.status !== 'pending') {
      throw new Error('Only pending withdrawal requests can be cancelled.');
    }

    const userData = userSnap.exists() ? userSnap.data() : {};
    const currentDiamonds = Math.max(0, Math.floor(Number(userData?.diamonds || 0)));
    const currentHeld = Math.max(0, Math.floor(Number(userData?.heldDiamonds || 0)));
    refundedDiamonds = Math.max(0, Math.floor(Number(reqData.amountDiamonds || 0)));
    cancelledAmountPkr = Number(reqData.amountPkr || calculateDiamondValuePkr(refundedDiamonds));

    finalNextDiamonds = currentDiamonds + refundedDiamonds;
    finalNextHeld = Math.max(0, currentHeld - refundedDiamonds);

    tx.update(reqRef, {
      status: 'cancelled',
      cancelledAt: nowIso,
      cancelledAtMs: nowMs,
      updatedAt: nowIso,
      updatedAtMs: nowMs,
    });

    tx.update(userRef, {
      diamonds: finalNextDiamonds,
      heldDiamonds: finalNextHeld,
      updatedAt: nowIso,
    });

    const refundTxId = `wd_cancel_${requestId}`;
    tx.set(doc(db, 'users', fbUser.uid, 'walletTransactions', refundTxId), {
      id: refundTxId,
      userId: fbUser.uid,
      type: 'withdrawal_refund',
      direction: 'credit',
      currency: 'diamonds',
      walletType: 'earnings',
      amount: refundedDiamonds,
      balanceBefore: currentDiamonds,
      balanceAfter: finalNextDiamonds,
      source: reqData.paymentMethod,
      referenceId: requestId,
      title: `Withdrawal Cancelled Refund • ${formatPkr(cancelledAmountPkr)}`,
      status: 'completed',
      createdAt: nowIso,
      createdAtMs: nowMs,
    });

    const auditId = `wdaudit_${requestId}_cancelled_${nowMs}`;
    tx.set(doc(db, 'withdrawal_audit_logs', auditId), {
      id: auditId,
      requestId,
      userId: fbUser.uid,
      action: 'cancelled',
      previousStatus: 'pending',
      newStatus: 'cancelled',
      amountDiamonds: refundedDiamonds,
      amountPkr: cancelledAmountPkr,
      actorUid: fbUser.uid,
      actorEmail: fbUser.email || '',
      actorRole: 'user',
      reason: 'Cancelled by user prior to processing',
      createdAt: nowIso,
      createdAtMs: nowMs,
    });
  });

  await sendIndividualWithdrawalNotification({
    notificationId: `wd_cancelled_${requestId}`,
    recipientId: fbUser.uid,
    senderId: fbUser.uid,
    senderName: 'Alpha Mate Finance',
    type: 'withdrawal_cancelled',
    title: 'Withdrawal Request Cancelled',
    message: `Your withdrawal request of ${formatPkr(cancelledAmountPkr)} (${refundedDiamonds.toLocaleString()} 💎) has been cancelled and the held balance is now available for exchange or withdrawal.`,
  }).catch(() => {});

  return {
    nextDiamonds: finalNextDiamonds,
    nextHeldDiamonds: finalNextHeld,
    refundedDiamonds,
  };
}

export async function processWithdrawalActionAsSuperAdmin(params: {
  requestId: string;
  action: 'approve' | 'reject' | 'processing' | 'paid' | 'failed';
  reason?: string;
  paymentReference?: string;
  adminNotes?: string;
}): Promise<void> {
  const fbUser = auth.currentUser;
  if (!fbUser) {
    throw new Error('Super Admin authentication required.');
  }

  const headers = await getAuthHeaders({ 'Content-Type': 'application/json' });
  const apiBase = resolveSuperAdminApiBase();

  const validateRes = await fetch(`${apiBase}/api/super-admin/withdrawals/validate-action`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      requestId: params.requestId,
      action: params.action,
      reason: params.reason || '',
      paymentReference: params.paymentReference || '',
    }),
  });
  const validated = await validateRes.json().catch(() => ({}));
  if (!validateRes.ok || !validated?.success) {
    throw new Error(validated?.message || 'Unable to validate Super Admin withdrawal action.');
  }

  const nowIso = new Date().toISOString();
  const nowMs = Date.now();
  const adminUid = fbUser.uid;
  const adminEmail = String(fbUser.email || validated.adminEmail || '').toLowerCase();
  const cleanReason = String(params.reason || '').trim();
  const cleanRef = String(params.paymentReference || '').trim();
  const cleanNotes = String(params.adminNotes || '').trim();

  const nextStatus: WithdrawalStatus =
    params.action === 'approve'
      ? 'approved'
      : params.action === 'reject'
      ? 'rejected'
      : params.action === 'processing'
      ? 'processing'
      : params.action === 'paid'
      ? 'paid'
      : 'failed';

  let targetUid = '';
  let amountDiamonds = 0;
  let amountPkr = 0;
  let targetDisplayName = '';

  await runTransaction(db, async (tx) => {
    const reqRef = doc(db, 'withdrawal_requests', params.requestId);
    const reqSnap = await tx.get(reqRef);
    if (!reqSnap.exists()) {
      throw new Error('Withdrawal request not found.');
    }
    const reqData = reqSnap.data() as WithdrawalRequestRecord;
    const prevStatus = reqData.status;

    if (['paid', 'rejected', 'failed', 'cancelled'].includes(prevStatus)) {
      throw new Error(`This withdrawal request is already finalized (${prevStatus.toUpperCase()}).`);
    }

    targetUid = reqData.userId;
    amountDiamonds = Math.max(0, Math.floor(Number(reqData.amountDiamonds || 0)));
    amountPkr = Number(reqData.amountPkr || amountDiamonds * DIAMOND_RATE_PKR);
    targetDisplayName = reqData.displayName || reqData.username || reqData.userId;

    const userRef = doc(db, 'users', targetUid);
    const userSnap = await tx.get(userRef);
    const userData = userSnap.exists() ? userSnap.data() : {};
    const currentDiamonds = Math.max(0, Math.floor(Number(userData?.diamonds || 0)));
    const currentHeld = Math.max(0, Math.floor(Number(userData?.heldDiamonds || 0)));
    const prevTotalPaidDiamonds = Math.max(0, Math.floor(Number(userData?.totalWithdrawnDiamonds || 0)));
    const prevTotalPaidPkr = Math.max(0, Number(userData?.totalWithdrawnPkr || 0));

    const reqUpdate: Record<string, any> = {
      status: nextStatus,
      reviewedBy: adminUid,
      reviewedByEmail: adminEmail,
      reviewedAt: nowIso,
      reviewedAtMs: nowMs,
      updatedAt: nowIso,
      updatedAtMs: nowMs,
    };
    if (cleanNotes) reqUpdate.adminNotes = cleanNotes;
    if (params.action === 'reject') reqUpdate.rejectionReason = cleanReason;
    if (params.action === 'failed') reqUpdate.failureReason = cleanReason;
    if (params.action === 'paid') {
      reqUpdate.paymentReference = cleanRef;
      reqUpdate.paidAt = nowIso;
      reqUpdate.paidAtMs = nowMs;
    }
    tx.update(reqRef, reqUpdate);

    // Update wallet ledger entry status if it exists
    const origTxRef = doc(db, 'users', targetUid, 'walletTransactions', params.requestId);
    const origTxSnap = await tx.get(origTxRef);
    if (origTxSnap.exists()) {
      tx.update(origTxRef, {
        status: nextStatus === 'paid' ? 'paid' : nextStatus,
        ...(cleanRef ? { referenceId: cleanRef } : {}),
      });
    }

    if (params.action === 'paid') {
      // Settle reserved balance permanently & record immutable payout proof
      tx.update(userRef, {
        heldDiamonds: Math.max(0, currentHeld - amountDiamonds),
        totalWithdrawnDiamonds: prevTotalPaidDiamonds + amountDiamonds,
        totalWithdrawnPkr: Number((prevTotalPaidPkr + amountPkr).toFixed(2)),
        updatedAt: nowIso,
      });

      const paymentId = `wdpay_${params.requestId}`;
      const paymentDoc: WithdrawalPaymentRecord = {
        id: paymentId,
        requestId: params.requestId,
        userId: targetUid,
        username: reqData.username || '',
        displayName: targetDisplayName,
        amountDiamonds,
        amountPkr,
        paymentMethod: reqData.paymentMethod,
        accountTitle: reqData.accountTitle,
        maskedAccountNumber: reqData.maskedAccountNumber,
        bankName: reqData.bankName || '',
        paymentReference: cleanRef,
        paidByUid: adminUid,
        paidByEmail: adminEmail,
        notes: cleanNotes || '',
        paidAt: nowIso,
        paidAtMs: nowMs,
      };
      tx.set(doc(db, 'withdrawal_payments', paymentId), paymentDoc);
    } else if (params.action === 'reject' || params.action === 'failed') {
      // Atomically refund reserved funds back to available balance
      tx.update(userRef, {
        diamonds: currentDiamonds + amountDiamonds,
        heldDiamonds: Math.max(0, currentHeld - amountDiamonds),
        updatedAt: nowIso,
      });

      const refundTxId = `wd_refund_${params.requestId}_${nowMs}`;
      tx.set(doc(db, 'users', targetUid, 'walletTransactions', refundTxId), {
        id: refundTxId,
        userId: targetUid,
        type: 'withdrawal_refund',
        direction: 'credit',
        currency: 'diamonds',
        walletType: 'earnings',
        amount: amountDiamonds,
        balanceBefore: currentDiamonds,
        balanceAfter: currentDiamonds + amountDiamonds,
        source: reqData.paymentMethod,
        referenceId: params.requestId,
        title: `Withdrawal ${params.action === 'reject' ? 'Rejected' : 'Failed'} Refund • Rs. ${amountPkr.toLocaleString()}`,
        status: 'completed',
        createdAt: nowIso,
        createdAtMs: nowMs,
      });
    }

    const auditAction: WithdrawalAuditLogRecord['action'] =
      params.action === 'approve'
        ? 'approved'
        : params.action === 'reject'
        ? 'rejected'
        : params.action === 'processing'
        ? 'processing'
        : params.action === 'paid'
        ? 'paid'
        : 'failed';

    const auditId = `wdaudit_${params.requestId}_${auditAction}_${nowMs}`;
    tx.set(doc(db, 'withdrawal_audit_logs', auditId), {
      id: auditId,
      requestId: params.requestId,
      userId: targetUid,
      action: auditAction,
      previousStatus: prevStatus,
      newStatus: nextStatus,
      amountDiamonds,
      amountPkr,
      actorUid: adminUid,
      actorEmail: adminEmail,
      actorRole: 'super_admin',
      reason: cleanReason || cleanNotes || '',
      paymentReference: cleanRef || '',
      createdAt: nowIso,
      createdAtMs: nowMs,
    });
  });

  // Immutable Super Admin activity log
  const adminLogId = `adm_wd_${nowMs}_${Math.random().toString(36).slice(2, 7)}`;
  await setDoc(doc(db, 'admin_activity_logs', adminLogId), {
    id: adminLogId,
    module: 'withdrawal',
    action: `withdrawal_${nextStatus}`,
    targetUid,
    targetRequestId: params.requestId,
    adminUid,
    adminEmail,
    summary: `Withdrawal ${params.requestId} marked ${nextStatus.toUpperCase()} (PKR ${amountPkr.toLocaleString()} / ${amountDiamonds.toLocaleString()} 💎) for ${targetDisplayName}`,
    reason: cleanReason || cleanRef || cleanNotes || '',
    createdAt: nowIso,
    createdAtMs: nowMs,
  });

  // Individual user notification with exact requested copy
  let title = 'Withdrawal Update';
  let message = '';
  let type = `withdrawal_${nextStatus}`;
  if (params.action === 'approve') {
    title = 'Withdrawal Request Approved';
    message = `Your withdrawal request of PKR ${amountPkr.toLocaleString()} has been approved.`;
  } else if (params.action === 'processing') {
    title = 'Withdrawal Processing';
    message = `Your withdrawal request of PKR ${amountPkr.toLocaleString()} is now being processed for payout.`;
  } else if (params.action === 'paid') {
    title = 'Withdrawal Successfully Paid';
    message = `Your withdrawal of PKR ${amountPkr.toLocaleString()} has been successfully paid. Reference ID: ${cleanRef}.`;
  } else if (params.action === 'reject') {
    title = 'Withdrawal Request Rejected';
    message = `Your withdrawal request has been rejected. Reason: ${cleanReason}. Your reserved balance has been returned to your wallet.`;
  } else {
    title = 'Withdrawal Failed';
    message = `Your withdrawal request of PKR ${amountPkr.toLocaleString()} failed to process. Reason: ${cleanReason}. Your reserved balance has been returned to your wallet.`;
  }

  await sendIndividualWithdrawalNotification({
    notificationId: `wd_${nextStatus}_${params.requestId}_${nowMs}`,
    recipientId: targetUid,
    senderId: adminUid,
    senderName: 'Alpha Mate Finance',
    type,
    title,
    message,
  });
}

export function subscribeToMyWithdrawals(
  uid: string,
  onChange: (items: WithdrawalRequestRecord[]) => void
): () => void {
  if (!uid) {
    onChange([]);
    return () => {};
  }
  const q = query(collection(db, 'withdrawal_requests'), where('userId', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => ({ ...(d.data() as WithdrawalRequestRecord), id: d.id }))
        .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
      onChange(items);
    },
    (err) => {
      handleSnapshotListenerError(err, OperationType.LIST, `withdrawal_requests(userId=${uid})`);
      onChange([]);
    }
  );
}

export function subscribeToAllWithdrawals(
  onChange: (items: WithdrawalRequestRecord[]) => void
): () => void {
  return onSnapshot(
    collection(db, 'withdrawal_requests'),
    (snap) => {
      const items = snap.docs
        .map((d) => ({ ...(d.data() as WithdrawalRequestRecord), id: d.id }))
        .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
      onChange(items);
    },
    (err) => {
      handleSnapshotListenerError(err, OperationType.LIST, 'withdrawal_requests');
      onChange([]);
    }
  );
}

export function subscribeToWithdrawalAuditLogs(
  onChange: (items: WithdrawalAuditLogRecord[]) => void,
  filterUserId?: string
): () => void {
  const source = filterUserId
    ? query(collection(db, 'withdrawal_audit_logs'), where('userId', '==', filterUserId))
    : collection(db, 'withdrawal_audit_logs');
  return onSnapshot(
    source,
    (snap) => {
      const items = snap.docs
        .map((d) => ({ ...(d.data() as WithdrawalAuditLogRecord), id: d.id }))
        .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
      onChange(items);
    },
    (err) => {
      handleSnapshotListenerError(err, OperationType.LIST, 'withdrawal_audit_logs');
      onChange([]);
    }
  );
}

export function subscribeToWithdrawalPayments(
  onChange: (items: WithdrawalPaymentRecord[]) => void
): () => void {
  return onSnapshot(
    collection(db, 'withdrawal_payments'),
    (snap) => {
      const items = snap.docs
        .map((d) => ({ ...(d.data() as WithdrawalPaymentRecord), id: d.id }))
        .sort((a, b) => (b.paidAtMs || 0) - (a.paidAtMs || 0));
      onChange(items);
    },
    (err) => {
      handleSnapshotListenerError(err, OperationType.LIST, 'withdrawal_payments');
      onChange([]);
    }
  );
}
