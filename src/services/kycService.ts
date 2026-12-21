import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleSnapshotListenerError, OperationType } from './firebase';
import { resolveSuperAdminApiBase } from './superAdminService';
import type {
  KycDocumentRecord,
  KycDocumentType,
  KycReviewRecord,
  KycStatus,
  User,
  UserKycRecord,
} from '../types';

export const KYC_TARGET_REVIEW_HOURS = 24;

export function formatCnicInput(raw: string): string {
  const digits = String(raw || '').replace(/\D/g, '').slice(0, 13);
  if (digits.length <= 5) return digits;
  if (digits.length <= 12) return `${digits.slice(0, 5)}-${digits.slice(5)}`;
  return `${digits.slice(0, 5)}-${digits.slice(5, 12)}-${digits.slice(12, 13)}`;
}

export function isValidCnic(cnic: string): boolean {
  return /^\d{5}-\d{7}-\d{1}$/.test(String(cnic || '').trim());
}

export function maskCnic(cnic?: string | null): string {
  const formatted = formatCnicInput(String(cnic || ''));
  if (!isValidCnic(formatted)) return '*****-*******-*';
  return `${formatted.slice(0, 5)}-*******-${formatted.slice(14, 15)}`;
}

export function getKycStatusMeta(status?: KycStatus | string | null): {
  status: KycStatus;
  label: string;
  shortLabel: string;
  colorClass: string;
  dotClass: string;
  borderClass: string;
  bgClass: string;
} {
  const normalized = String(status || 'not_verified').toLowerCase() as KycStatus;
  switch (normalized) {
    case 'approved':
      return {
        status: 'approved',
        label: 'APPROVED',
        shortLabel: 'Verified',
        colorClass: 'text-emerald-400',
        dotClass: 'bg-emerald-400',
        borderClass: 'border-emerald-500/35',
        bgClass: 'bg-emerald-500/12',
      };
    case 'pending':
      return {
        status: 'pending',
        label: 'PENDING',
        shortLabel: 'Pending Review',
        colorClass: 'text-amber-400',
        dotClass: 'bg-amber-400',
        borderClass: 'border-amber-500/35',
        bgClass: 'bg-amber-500/12',
      };
    case 'rejected':
      return {
        status: 'rejected',
        label: 'REJECTED',
        shortLabel: 'Rejected',
        colorClass: 'text-rose-400',
        dotClass: 'bg-rose-400',
        borderClass: 'border-rose-500/35',
        bgClass: 'bg-rose-500/12',
      };
    case 'resubmission_required':
      return {
        status: 'resubmission_required',
        label: 'RESUBMISSION REQUIRED',
        shortLabel: 'Resubmit',
        colorClass: 'text-orange-400',
        dotClass: 'bg-orange-400',
        borderClass: 'border-orange-500/35',
        bgClass: 'bg-orange-500/12',
      };
    default:
      return {
        status: 'not_verified',
        label: 'NOT VERIFIED',
        shortLabel: 'Not Verified',
        colorClass: 'text-zinc-400',
        dotClass: 'bg-zinc-500',
        borderClass: 'border-white/12',
        bgClass: 'bg-white/[0.04]',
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

export async function compressKycImageFile(
  file: File,
  maxDimension = 1600,
  quality = 0.86
): Promise<string> {
  if (!file || !file.type.startsWith('image/')) {
    throw new Error('Please select a valid JPG, PNG, or WebP image.');
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onerror = () => reject(new Error('Selected file is not a valid image.'));
      img.onload = () => {
        try {
          let { width, height } = img;
          if (width > maxDimension || height > maxDimension) {
            const ratio = Math.min(maxDimension / width, maxDimension / height);
            width = Math.max(1, Math.round(width * ratio));
            height = Math.max(1, Math.round(height * ratio));
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(dataUrl);
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', quality);
          resolve(compressed);
        } catch {
          resolve(dataUrl);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export interface UploadedPrivateKycDoc {
  docKey: string;
  ownerUid: string;
  fileName: string;
  docType: KycDocumentType;
  mimeType: string;
  sizeBytes: number;
  uploadedAt: string;
}

export async function uploadPrivateKycDocument(
  file: File,
  docType: KycDocumentType
): Promise<UploadedPrivateKycDoc> {
  const imageBase64 = await compressKycImageFile(file);
  const headers = await getAuthHeaders({ 'Content-Type': 'application/json' });
  const apiBase = resolveSuperAdminApiBase();

  const response = await fetch(`${apiBase}/api/kyc/upload-document`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      docType,
      imageBase64,
      fileName: file.name,
    }),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok || !payload?.success) {
    throw new Error(payload?.message || payload?.error || 'Failed to securely upload document.');
  }

  return {
    docKey: payload.docKey,
    ownerUid: payload.ownerUid,
    fileName: payload.fileName,
    docType: payload.docType,
    mimeType: payload.mimeType,
    sizeBytes: payload.sizeBytes,
    uploadedAt: payload.uploadedAt,
  };
}

export async function fetchPrivateKycDocumentObjectUrl(docKey: string): Promise<string> {
  const trimmed = String(docKey || '').trim();
  const [ownerUid, fileName] = trimmed.split('/');
  if (!ownerUid || !fileName) {
    throw new Error('Invalid KYC document reference.');
  }
  const headers = await getAuthHeaders();
  const apiBase = resolveSuperAdminApiBase();
  const response = await fetch(
    `${apiBase}/api/kyc/documents/${encodeURIComponent(ownerUid)}/${encodeURIComponent(fileName)}`,
    {
      method: 'GET',
      headers,
      cache: 'no-store',
    }
  );
  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    throw new Error(errBody?.message || `Unable to load document (${response.status}).`);
  }
  const blob = await response.blob();
  return URL.createObjectURL(blob);
}

async function sendIndividualUserNotification(params: {
  notificationId: string;
  recipientId: string;
  senderId: string;
  senderName: string;
  type: string;
  category: string;
  title: string;
  message: string;
  screen: string;
}) {
  const nowIso = new Date().toISOString();
  const nowMs = Date.now();
  await setDoc(doc(db, 'users', params.recipientId, 'notifications', params.notificationId), {
    recipientId: params.recipientId,
    senderId: params.senderId,
    senderName: params.senderName,
    senderAvatar: '',
    type: params.type,
    category: params.category,
    title: params.title,
    message: params.message,
    screen: params.screen,
    isRead: false,
    createdAt: nowIso,
    createdAtMs: nowMs,
  });
}

export interface SubmitUserKycParams {
  user: User;
  fullLegalName: string;
  cnicNumber: string;
  dateOfBirth?: string;
  city?: string;
  address?: string;
  phoneNumber?: string;
  frontDoc: UploadedPrivateKycDoc;
  backDoc: UploadedPrivateKycDoc;
  selfieDoc: UploadedPrivateKycDoc;
}

export async function submitUserKycRequest(params: SubmitUserKycParams): Promise<UserKycRecord> {
  const fbUser = auth.currentUser;
  if (!fbUser || fbUser.uid !== params.user.id) {
    throw new Error('Authentication mismatch. Please sign in again.');
  }

  const headers = await getAuthHeaders({ 'Content-Type': 'application/json' });
  const apiBase = resolveSuperAdminApiBase();

  const validateRes = await fetch(`${apiBase}/api/kyc/validate-submission`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      fullLegalName: params.fullLegalName,
      cnicNumber: params.cnicNumber,
      frontDocKey: params.frontDoc.docKey,
      backDocKey: params.backDoc.docKey,
      selfieDocKey: params.selfieDoc.docKey,
    }),
  });
  const validated = await validateRes.json().catch(() => ({}));
  if (!validateRes.ok || !validated?.success) {
    throw new Error(validated?.message || 'KYC submission validation failed.');
  }

  const kycRef = doc(db, 'user_kyc', fbUser.uid);
  const existingSnap = await getDoc(kycRef);
  const existing = existingSnap.exists() ? (existingSnap.data() as UserKycRecord) : null;

  if (existing?.status === 'pending') {
    throw new Error('You already have a KYC verification request pending review.');
  }
  if (existing?.status === 'approved') {
    throw new Error('Your KYC verification is already approved.');
  }

  const nowIso = new Date().toISOString();
  const nowMs = Date.now();
  const requestId = String(validated.requestId || `kyc_${nowMs}`);
  const previousStatus: KycStatus = (existing?.status as KycStatus) || 'not_verified';
  const submissionCount = Number(existing?.submissionCount || 0) + 1;

  const record: UserKycRecord = {
    userId: fbUser.uid,
    requestId,
    username: params.user.username || '',
    uniqueId: params.user.uniqueId || '',
    displayName: params.user.displayName || '',
    avatar: params.user.avatar || '',
    email: params.user.email || fbUser.email || '',
    fullLegalName: validated.fullLegalName,
    cnicNumber: validated.cnicNumber,
    maskedCnic: validated.maskedCnic,
    dateOfBirth: (params.dateOfBirth || '').trim(),
    city: (params.city || '').trim(),
    address: (params.address || '').trim(),
    phoneNumber: (params.phoneNumber || '').trim(),
    frontDocKey: params.frontDoc.docKey,
    backDocKey: params.backDoc.docKey,
    selfieDocKey: params.selfieDoc.docKey,
    status: 'pending',
    submissionCount,
    submittedAt: nowIso,
    submittedAtMs: nowMs,
    targetReviewHours: KYC_TARGET_REVIEW_HOURS,
    rejectionReason: null,
    adminNotes: null,
    updatedAt: nowIso,
    updatedAtMs: nowMs,
  };

  await setDoc(kycRef, record);

  // Store private document metadata records
  const uploadedDocs = [params.frontDoc, params.backDoc, params.selfieDoc];
  await Promise.all(
    uploadedDocs.map((d) => {
      const docId = `${requestId}_${d.docType}`;
      const docRecord: KycDocumentRecord = {
        id: docId,
        userId: fbUser.uid,
        requestId,
        docType: d.docType,
        docKey: d.docKey,
        fileName: d.fileName,
        mimeType: d.mimeType,
        sizeBytes: d.sizeBytes,
        uploadedAt: d.uploadedAt || nowIso,
        uploadedAtMs: nowMs,
      };
      return setDoc(doc(db, 'kyc_documents', docId), docRecord);
    })
  );

  // Append immutable review timeline record
  const reviewId = `kycrev_${nowMs}_${Math.random().toString(36).slice(2, 7)}`;
  const reviewRecord: KycReviewRecord = {
    id: reviewId,
    userId: fbUser.uid,
    requestId,
    action: 'submitted',
    previousStatus,
    newStatus: 'pending',
    reason: submissionCount > 1 ? `Resubmission #${submissionCount}` : 'Initial KYC submission',
    actorUid: fbUser.uid,
    actorEmail: fbUser.email || '',
    actorRole: 'user',
    createdAt: nowIso,
    createdAtMs: nowMs,
  };
  await setDoc(doc(db, 'kyc_reviews', reviewId), reviewRecord);

  // Individual user notification (never global)
  await sendIndividualUserNotification({
    notificationId: `kyc_submit_${requestId}`,
    recipientId: fbUser.uid,
    senderId: fbUser.uid,
    senderName: 'Alpha Mate KYC',
    type: 'kyc_submitted',
    category: 'system',
    title: 'KYC Verification Submitted',
    message:
      'Your KYC verification request has been submitted and is currently under review. Estimated review time: up to 24 hours.',
    screen: 'kyc_verification',
  }).catch(() => {});

  return record;
}

export function subscribeToMyKyc(
  uid: string,
  onChange: (record: UserKycRecord | null) => void
): () => void {
  if (!uid) {
    onChange(null);
    return () => {};
  }
  return onSnapshot(
    doc(db, 'user_kyc', uid),
    (snap) => {
      onChange(snap.exists() ? (snap.data() as UserKycRecord) : null);
    },
    (err) => {
      handleSnapshotListenerError(err, OperationType.GET, `user_kyc/${uid}`);
      onChange(null);
    }
  );
}

export function subscribeToKycReviewsForUser(
  uid: string,
  onChange: (reviews: KycReviewRecord[]) => void
): () => void {
  if (!uid) {
    onChange([]);
    return () => {};
  }
  const q = query(collection(db, 'kyc_reviews'), where('userId', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => ({ id: d.id, ...(d.data() as Omit<KycReviewRecord, 'id'>) }))
        .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
      onChange(items);
    },
    (err) => {
      handleSnapshotListenerError(err, OperationType.LIST, `kyc_reviews(userId=${uid})`);
      onChange([]);
    }
  );
}

export function subscribeToAllKycRequests(
  onChange: (items: UserKycRecord[]) => void
): () => void {
  return onSnapshot(
    collection(db, 'user_kyc'),
    (snap) => {
      const items = snap.docs
        .map((d) => ({ ...(d.data() as UserKycRecord), userId: d.id }))
        .sort((a, b) => (b.updatedAtMs || b.submittedAtMs || 0) - (a.updatedAtMs || a.submittedAtMs || 0));
      onChange(items);
    },
    (err) => {
      handleSnapshotListenerError(err, OperationType.LIST, 'user_kyc');
      onChange([]);
    }
  );
}

export async function reviewKycRequestAsSuperAdmin(params: {
  targetUid: string;
  action: 'approve' | 'reject' | 'resubmission_required' | 'revoke';
  reason?: string;
  adminNotes?: string;
}): Promise<void> {
  const fbUser = auth.currentUser;
  if (!fbUser) {
    throw new Error('Super Admin authentication required.');
  }

  const headers = await getAuthHeaders({ 'Content-Type': 'application/json' });
  const apiBase = resolveSuperAdminApiBase();

  const validateRes = await fetch(`${apiBase}/api/super-admin/kyc/validate-review`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      targetUid: params.targetUid,
      action: params.action,
      reason: params.reason || '',
    }),
  });
  const validated = await validateRes.json().catch(() => ({}));
  if (!validateRes.ok || !validated?.success) {
    throw new Error(validated?.message || 'Unable to validate Super Admin KYC review.');
  }

  const kycRef = doc(db, 'user_kyc', params.targetUid);
  const kycSnap = await getDoc(kycRef);
  if (!kycSnap.exists()) {
    throw new Error('KYC record not found for this user.');
  }
  const existing = kycSnap.data() as UserKycRecord;

  const nowIso = new Date().toISOString();
  const nowMs = Date.now();
  const adminUid = fbUser.uid;
  const adminEmail = String(fbUser.email || validated.adminEmail || '').toLowerCase();
  const cleanReason = String(params.reason || '').trim();
  const cleanNotes = String(params.adminNotes || '').trim();

  const nextStatus: KycStatus =
    params.action === 'approve'
      ? 'approved'
      : params.action === 'reject'
      ? 'rejected'
      : params.action === 'resubmission_required'
      ? 'resubmission_required'
      : 'not_verified';

  const isApproved = nextStatus === 'approved';

  // 1. Update user_kyc document
  await updateDoc(kycRef, {
    status: nextStatus,
    reviewedBy: adminUid,
    reviewedByEmail: adminEmail,
    reviewedAt: nowIso,
    reviewedAtMs: nowMs,
    rejectionReason: isApproved ? null : cleanReason || null,
    adminNotes: cleanNotes || null,
    updatedAt: nowIso,
    updatedAtMs: nowMs,
  });

  // 2. Synchronize official KYC-only Verified Badge & KYC status on users/{uid}
  await updateDoc(doc(db, 'users', params.targetUid), {
    kycStatus: nextStatus,
    kycVerified: isApproved,
    kycBadgeActive: isApproved,
    kycRequestId: existing.requestId || null,
    kycApprovedAt: isApproved ? nowIso : null,
    kycApprovedBy: isApproved ? adminEmail : null,
    kycRejectionReason: isApproved ? null : cleanReason || null,
    isVerified: isApproved,
    blueTick: isApproved,
    hasBlueTick: isApproved,
    greenTick: false,
    isAccountVerified: false,
    verificationStatus: isApproved ? 'kyc_approved' : nextStatus,
    verificationUpdatedAt: nowIso,
    verificationReason: isApproved
      ? 'Approved via official Alpha Mate KYC Verification'
      : cleanReason || 'KYC verification not active',
    updatedAt: nowIso,
  });

  // 3. Immutable KYC review history record
  const reviewAction: KycReviewRecord['action'] =
    params.action === 'approve'
      ? 'approved'
      : params.action === 'reject'
      ? 'rejected'
      : params.action === 'resubmission_required'
      ? 'resubmission_required'
      : 'revoked';

  const reviewId = `kycrev_${nowMs}_${Math.random().toString(36).slice(2, 7)}`;
  await setDoc(doc(db, 'kyc_reviews', reviewId), {
    id: reviewId,
    userId: params.targetUid,
    requestId: existing.requestId,
    action: reviewAction,
    previousStatus: existing.status,
    newStatus: nextStatus,
    reason: isApproved ? cleanNotes || 'KYC documents verified and approved' : cleanReason,
    actorUid: adminUid,
    actorEmail: adminEmail,
    actorRole: 'super_admin',
    createdAt: nowIso,
    createdAtMs: nowMs,
  });

  // 4. Immutable Super Admin activity log
  const logId = `adm_kyc_${nowMs}_${Math.random().toString(36).slice(2, 7)}`;
  await setDoc(doc(db, 'admin_activity_logs', logId), {
    id: logId,
    module: 'kyc',
    action: `kyc_${reviewAction}`,
    targetUid: params.targetUid,
    targetRequestId: existing.requestId,
    adminUid,
    adminEmail,
    summary: `KYC ${reviewAction.toUpperCase()} for ${existing.displayName || existing.username || params.targetUid} (${existing.maskedCnic})`,
    reason: cleanReason || cleanNotes || '',
    createdAt: nowIso,
    createdAtMs: nowMs,
  });

  // 5. Individual user notification with exact requested messaging
  let title = 'KYC Status Updated';
  let message = '';
  let type = 'kyc_update';
  if (params.action === 'approve') {
    title = 'KYC Verification Approved';
    type = 'kyc_approved';
    message =
      'Congratulations! Your Alpha Mate KYC verification has been approved. Your account is now verified and you can access eligible withdrawal features.';
  } else if (params.action === 'reject') {
    title = 'KYC Verification Rejected';
    type = 'kyc_rejected';
    message = `Your Alpha Mate KYC verification was rejected. Reason: ${cleanReason}. You may correct the issue and resubmit your documents.`;
  } else if (params.action === 'resubmission_required') {
    title = 'KYC Resubmission Required';
    type = 'kyc_resubmission_required';
    message = `Your Alpha Mate KYC verification requires resubmission. Reason: ${cleanReason}. Please upload clear documents and submit again.`;
  } else {
    title = 'KYC Verification Revoked';
    type = 'kyc_revoked';
    message = `Your Alpha Mate KYC verification has been revoked. Reason: ${cleanReason}. Your verified badge and withdrawal access have been disabled until re-verified.`;
  }

  await sendIndividualUserNotification({
    notificationId: `kyc_${reviewAction}_${existing.requestId}_${nowMs}`,
    recipientId: params.targetUid,
    senderId: adminUid,
    senderName: 'Alpha Mate Verification Team',
    type,
    category: 'system',
    title,
    message,
    screen: 'kyc_verification',
  });
}
