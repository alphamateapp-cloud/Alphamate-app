import React, { useMemo, useState } from 'react';
import {
  Search,
  Wallet,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  Calendar,
  Eye,
  X,
  Copy,
  Check,
  CreditCard,
  History,
  Users,
  ShieldCheck,
  Banknote,
  RefreshCw,
} from 'lucide-react';
import type {
  WithdrawalAuditLogRecord,
  WithdrawalMethod,
  WithdrawalPaymentRecord,
  WithdrawalRequestRecord,
  WithdrawalStatus,
} from '../../types';
import {
  getWithdrawalStatusMeta,
  processWithdrawalActionAsSuperAdmin,
  WITHDRAWAL_METHOD_LABELS,
} from '../../services/withdrawalService';
import { formatPkr } from '../../utils/numberFormat';

interface WithdrawalManagementModuleProps {
  withdrawals: WithdrawalRequestRecord[];
  payments: WithdrawalPaymentRecord[];
  auditLogs: WithdrawalAuditLogRecord[];
  onToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

type AdminWithdrawalAction = 'approve' | 'processing' | 'paid' | 'reject' | 'failed';
type SubTab = 'requests' | 'users' | 'audit';

function formatDateTime(iso?: string | null, ms?: number | null): string {
  const value = iso ? new Date(iso) : ms ? new Date(ms) : null;
  if (!value || Number.isNaN(value.getTime())) return '—';
  return value.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function isWithinDateRange(ms: number | undefined, fromDate: string, toDate: string): boolean {
  if (!fromDate && !toDate) return true;
  if (!ms) return false;
  if (fromDate) {
    const start = new Date(`${fromDate}T00:00:00`).getTime();
    if (ms < start) return false;
  }
  if (toDate) {
    const end = new Date(`${toDate}T23:59:59.999`).getTime();
    if (ms > end) return false;
  }
  return true;
}

export const WithdrawalManagementModule: React.FC<WithdrawalManagementModuleProps> = ({
  withdrawals,
  payments,
  auditLogs,
  onToast,
}) => {
  const [subTab, setSubTab] = useState<SubTab>('requests');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | WithdrawalStatus>('all');
  const [methodFilter, setMethodFilter] = useState<'all' | WithdrawalMethod>('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  // Selected request modal
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedReq = useMemo(
    () => withdrawals.find((w) => w.id === selectedId) || null,
    [withdrawals, selectedId]
  );

  const [paymentRefInput, setPaymentRefInput] = useState('');
  const [reasonInput, setReasonInput] = useState('');
  const [adminNotesInput, setAdminNotesInput] = useState('');
  const [pendingAction, setPendingAction] = useState<AdminWithdrawalAction | null>(null);
  const [actionBusy, setActionBusy] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Live financial analytics computed directly from Firestore withdrawal_requests
  const analytics = useMemo(() => {
    let pendingCount = 0;
    let approvedCount = 0;
    let processingCount = 0;
    let paidCount = 0;
    let rejectedCount = 0;
    let failedCount = 0;
    let cancelledCount = 0;

    let totalRequestedPkr = 0;
    let totalRequestedDiamonds = 0;
    let totalPendingPkr = 0;
    let totalPendingDiamonds = 0;
    let totalPaidPkr = 0;
    let totalPaidDiamonds = 0;
    let totalRemainingReservedPkr = 0;
    let totalRemainingReservedDiamonds = 0;

    for (const w of withdrawals) {
      const pkr = Number(w.amountPkr || 0);
      const dia = Number(w.amountDiamonds || 0);

      if (w.status !== 'cancelled') {
        totalRequestedPkr += pkr;
        totalRequestedDiamonds += dia;
      }

      switch (w.status) {
        case 'pending':
          pendingCount += 1;
          totalPendingPkr += pkr;
          totalPendingDiamonds += dia;
          totalRemainingReservedPkr += pkr;
          totalRemainingReservedDiamonds += dia;
          break;
        case 'approved':
          approvedCount += 1;
          totalRemainingReservedPkr += pkr;
          totalRemainingReservedDiamonds += dia;
          break;
        case 'processing':
          processingCount += 1;
          totalRemainingReservedPkr += pkr;
          totalRemainingReservedDiamonds += dia;
          break;
        case 'paid':
          paidCount += 1;
          totalPaidPkr += pkr;
          totalPaidDiamonds += dia;
          break;
        case 'rejected':
          rejectedCount += 1;
          break;
        case 'failed':
          failedCount += 1;
          break;
        case 'cancelled':
          cancelledCount += 1;
          break;
      }
    }

    return {
      totalCount: withdrawals.length,
      pendingCount,
      approvedCount,
      processingCount,
      paidCount,
      rejectedCount,
      failedCount,
      cancelledCount,
      totalRequestedPkr,
      totalRequestedDiamonds,
      totalPendingPkr,
      totalPendingDiamonds,
      totalPaidPkr,
      totalPaidDiamonds,
      totalRemainingReservedPkr,
      totalRemainingReservedDiamonds,
    };
  }, [withdrawals]);

  const filteredWithdrawals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return withdrawals.filter((w) => {
      if (statusFilter !== 'all' && w.status !== statusFilter) return false;
      if (methodFilter !== 'all' && w.paymentMethod !== methodFilter) return false;
      if (!isWithinDateRange(w.createdAtMs, fromDate, toDate)) return false;
      if (q) {
        const hay = `${w.id} ${w.displayName || ''} ${w.username || ''} ${w.uniqueId || ''} ${
          w.userId
        } ${w.accountTitle || ''} ${w.maskedAccountNumber || ''} ${w.accountNumber || ''} ${
          w.paymentReference || ''
        }`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [withdrawals, searchQuery, statusFilter, methodFilter, fromDate, toDate]);

  // Per-user financial summary report
  const userSummaries = useMemo(() => {
    const map = new Map<
      string,
      {
        userId: string;
        displayName: string;
        username: string;
        uniqueId: string;
        requestCount: number;
        paidCount: number;
        paidPkr: number;
        reservedPkr: number;
        rejectedCount: number;
        lastRequestMs: number;
      }
    >();

    for (const w of withdrawals) {
      const existing = map.get(w.userId) || {
        userId: w.userId,
        displayName: w.displayName || 'User',
        username: w.username || '',
        uniqueId: w.uniqueId || '',
        requestCount: 0,
        paidCount: 0,
        paidPkr: 0,
        reservedPkr: 0,
        rejectedCount: 0,
        lastRequestMs: 0,
      };
      existing.requestCount += 1;
      existing.lastRequestMs = Math.max(existing.lastRequestMs, w.createdAtMs || 0);
      if (w.status === 'paid') {
        existing.paidCount += 1;
        existing.paidPkr += Number(w.amountPkr || 0);
      } else if (w.status === 'pending' || w.status === 'approved' || w.status === 'processing') {
        existing.reservedPkr += Number(w.amountPkr || 0);
      } else if (w.status === 'rejected' || w.status === 'failed') {
        existing.rejectedCount += 1;
      }
      map.set(w.userId, existing);
    }

    const q = searchQuery.trim().toLowerCase();
    return Array.from(map.values())
      .filter((u) => {
        if (!q) return true;
        return `${u.displayName} ${u.username} ${u.uniqueId} ${u.userId}`.toLowerCase().includes(q);
      })
      .sort((a, b) => b.paidPkr + b.reservedPkr - (a.paidPkr + a.reservedPkr));
  }, [withdrawals, searchQuery]);

  const selectedRequestLogs = useMemo(() => {
    if (!selectedReq) return [];
    return auditLogs.filter((l) => l.requestId === selectedReq.id);
  }, [auditLogs, selectedReq]);

  const openModal = (req: WithdrawalRequestRecord) => {
    setSelectedId(req.id);
    setPaymentRefInput(req.paymentReference || '');
    setReasonInput(req.rejectionReason || req.failureReason || '');
    setAdminNotesInput(req.adminNotes || '');
    setPendingAction(null);
  };

  const closeModal = () => {
    setSelectedId(null);
    setPendingAction(null);
  };

  const copyValue = (key: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
  };

  const requestActionConfirm = (action: AdminWithdrawalAction) => {
    if (action === 'paid' && paymentRefInput.trim().length < 3) {
      onToast('Please enter the Payment Reference / Transaction ID before marking as PAID.', 'error');
      return;
    }
    if ((action === 'reject' || action === 'failed') && reasonInput.trim().length < 4) {
      onToast('Please enter a clear reason (at least 4 characters) for rejecting or failing this payout.', 'error');
      return;
    }
    setPendingAction(action);
  };

  const executeConfirmedAction = async () => {
    if (!selectedReq || !pendingAction) return;
    setActionBusy(true);
    try {
      await processWithdrawalActionAsSuperAdmin({
        requestId: selectedReq.id,
        action: pendingAction,
        reason: reasonInput.trim(),
        paymentReference: paymentRefInput.trim(),
        adminNotes: adminNotesInput.trim(),
      });

      const toastMap: Record<AdminWithdrawalAction, string> = {
        approve: 'Withdrawal approved & user notified.',
        processing: 'Withdrawal marked as Processing & user notified.',
        paid: 'Withdrawal marked as PAID, payout recorded & user notified.',
        reject: 'Withdrawal rejected & reserved balance atomically refunded to user wallet.',
        failed: 'Withdrawal marked FAILED & reserved balance atomically refunded to user wallet.',
      };
      onToast(toastMap[pendingAction], 'success');
      setPendingAction(null);
    } catch (err: any) {
      onToast(err?.message || 'Unable to update withdrawal status.', 'error');
    } finally {
      setActionBusy(false);
    }
  };

  const isFinalized = selectedReq
    ? ['paid', 'rejected', 'failed', 'cancelled'].includes(selectedReq.status)
    : true;

  const confirmCopy: Record<
    AdminWithdrawalAction,
    { title: string; desc: string; cta: string; tone: string }
  > = {
    approve: {
      title: 'Approve Withdrawal Request?',
      desc: 'Marks this request as APPROVED and notifies the user. Reserved funds remain held until payout completes.',
      cta: 'Confirm Approve',
      tone: 'bg-sky-600 text-white',
    },
    processing: {
      title: 'Mark Withdrawal as Processing?',
      desc: 'Notifies the user that their payout transfer is currently being processed.',
      cta: 'Mark Processing',
      tone: 'bg-violet-600 text-white',
    },
    paid: {
      title: 'Confirm Payout Completed (PAID)?',
      desc: 'Permanently settles the reserved balance, records an immutable payout receipt, and sends the payment reference to the user.',
      cta: 'Confirm PAID',
      tone: 'bg-emerald-600 text-white',
    },
    reject: {
      title: 'Reject Withdrawal & Refund Wallet?',
      desc: 'Atomically returns the reserved Diamonds back to the user’s available earnings balance and sends your rejection reason.',
      cta: 'Confirm Reject & Refund',
      tone: 'bg-rose-600 text-white',
    },
    failed: {
      title: 'Mark Payout Failed & Refund Wallet?',
      desc: 'Atomically restores the reserved Diamonds back to the user’s available wallet and logs the payout failure.',
      cta: 'Confirm Failed & Refund',
      tone: 'bg-red-600 text-white',
    },
  };

  return (
    <div className="space-y-4">
      {/* Live Financial Analytics Overview */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5">
          <p className="text-[11px] text-slate-400">Total Withdrawal Volume</p>
          <p className="text-lg font-bold text-white tabular-nums mt-1">
            {formatPkr(analytics.totalRequestedPkr)}
          </p>
          <p className="text-[11px] text-slate-400 tabular-nums mt-0.5">
            {analytics.totalRequestedDiamonds.toLocaleString()} 💎 · {analytics.totalCount} requests
          </p>
        </div>

        <div className="bg-[#131822] border border-emerald-500/25 rounded-2xl p-3.5">
          <p className="text-[11px] text-emerald-300">Total Successfully Paid</p>
          <p className="text-lg font-bold text-emerald-400 tabular-nums mt-1">
            {formatPkr(analytics.totalPaidPkr)}
          </p>
          <p className="text-[11px] text-slate-400 tabular-nums mt-0.5">
            {analytics.totalPaidDiamonds.toLocaleString()} 💎 · {analytics.paidCount} paid
          </p>
        </div>

        <div className="bg-[#131822] border border-amber-500/25 rounded-2xl p-3.5">
          <p className="text-[11px] text-amber-300">Pending Review Amount</p>
          <p className="text-lg font-bold text-amber-400 tabular-nums mt-1">
            {formatPkr(analytics.totalPendingPkr)}
          </p>
          <p className="text-[11px] text-slate-400 tabular-nums mt-0.5">
            {analytics.totalPendingDiamonds.toLocaleString()} 💎 · {analytics.pendingCount} pending
          </p>
        </div>

        <div className="bg-[#131822] border border-violet-500/25 rounded-2xl p-3.5">
          <p className="text-[11px] text-violet-300">Total Reserved (Unsettled)</p>
          <p className="text-lg font-bold text-violet-300 tabular-nums mt-1">
            {formatPkr(analytics.totalRemainingReservedPkr)}
          </p>
          <p className="text-[11px] text-slate-400 tabular-nums mt-0.5">
            {analytics.totalRemainingReservedDiamonds.toLocaleString()} 💎 ·{' '}
            {analytics.pendingCount + analytics.approvedCount + analytics.processingCount} open
          </p>
        </div>
      </div>

      {/* Status Breakdown Strip */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 text-center">
        {[
          { label: 'Pending', count: analytics.pendingCount, cls: 'text-amber-400' },
          { label: 'Approved', count: analytics.approvedCount, cls: 'text-sky-400' },
          { label: 'Processing', count: analytics.processingCount, cls: 'text-violet-300' },
          { label: 'Paid', count: analytics.paidCount, cls: 'text-emerald-400' },
          { label: 'Rejected', count: analytics.rejectedCount, cls: 'text-rose-400' },
          { label: 'Failed', count: analytics.failedCount, cls: 'text-red-400' },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-[#131822] border border-white/[0.07] rounded-xl py-2 px-1"
          >
            <p className={`text-sm font-bold tabular-nums ${item.cls}`}>{item.count}</p>
            <p className="text-[10px] text-slate-400">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Module Sub-Tabs */}
      <div className="grid grid-cols-3 gap-1.5 bg-[#131822] p-1 rounded-2xl border border-white/[0.08]">
        {[
          { id: 'requests' as SubTab, label: 'Requests', icon: Banknote },
          { id: 'users' as SubTab, label: 'User History', icon: Users },
          { id: 'audit' as SubTab, label: 'Payout Audit', icon: History },
        ].map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`h-10 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                active ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:bg-white/[0.04]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Search & Filters */}
      <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 space-y-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search username, user ID, request ID, account, ref..."
            className="w-full h-11 pl-9 pr-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
          />
        </div>

        {subTab === 'requests' && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | WithdrawalStatus)}
              className="h-10 px-2.5 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="processing">Processing</option>
              <option value="paid">Paid</option>
              <option value="rejected">Rejected</option>
              <option value="failed">Failed</option>
              <option value="cancelled">Cancelled</option>
            </select>

            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value as 'all' | WithdrawalMethod)}
              className="h-10 px-2.5 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
            >
              <option value="all">All Methods</option>
              <option value="jazzcash">JazzCash</option>
              <option value="easypaisa">EasyPaisa</option>
              <option value="bank_transfer">Bank Transfer</option>
            </select>

            <div className="relative flex items-center">
              <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                aria-label="From date"
                className="w-full h-10 pl-8 pr-2 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
              />
            </div>

            <div className="relative flex items-center">
              <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                aria-label="To date"
                className="w-full h-10 pl-8 pr-2 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
              />
            </div>
          </div>
        )}
      </div>

      {/* TAB 1: WITHDRAWAL REQUESTS */}
      {subTab === 'requests' && (
        <div className="space-y-2.5">
          {filteredWithdrawals.map((req) => {
            const meta = getWithdrawalStatusMeta(req.status);
            return (
              <div
                key={req.id}
                className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-semibold text-white truncate">
                        {req.displayName || req.username || 'User'}
                      </p>
                      <span className="inline-flex items-center gap-0.5 text-[10px] text-emerald-400 font-semibold">
                        <ShieldCheck className="w-3 h-3" /> KYC
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 truncate">
                      @{req.username || 'user'} · ID: {req.uniqueId || req.userId.slice(0, 8)} ·{' '}
                      <span className="font-mono">{req.id}</span>
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border shrink-0 ${meta.bgClass} ${meta.borderClass} ${meta.colorClass}`}
                  >
                    {meta.label}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-[#0B0E14] border border-white/[0.06] rounded-xl p-2.5">
                  <div>
                    <span className="text-[10px] text-slate-500 block">Payout Amount</span>
                    <span className="text-amber-300 font-bold tabular-nums">
                      {formatPkr(req.amountPkr)}
                    </span>{' '}
                    <span className="text-[10px] text-slate-400 tabular-nums">
                      ({req.amountDiamonds.toLocaleString()} 💎)
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Method & Account</span>
                    <span className="text-slate-200 font-medium">
                      {WITHDRAWAL_METHOD_LABELS[req.paymentMethod] || req.paymentMethod}
                    </span>{' '}
                    <span className="text-[10px] font-mono text-slate-400">
                      {req.maskedAccountNumber}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-400 tabular-nums">
                    {formatDateTime(req.createdAt, req.createdAtMs)}
                    {req.paymentReference ? ` · Ref: ${req.paymentReference}` : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => openModal(req)}
                    className="h-10 px-4 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Manage
                  </button>
                </div>
              </div>
            );
          })}

          {filteredWithdrawals.length === 0 && (
            <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-8 text-center space-y-2">
              <Wallet className="w-8 h-8 text-slate-500 mx-auto" />
              <p className="text-sm font-medium text-slate-300">No withdrawal requests match</p>
              <p className="text-xs text-slate-500">
                KYC-verified user withdrawal requests will appear here live.
              </p>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: PER-USER FINANCIAL SUMMARY */}
      {subTab === 'users' && (
        <div className="space-y-2.5">
          {userSummaries.map((u) => (
            <div
              key={u.userId}
              className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{u.displayName}</p>
                  <p className="text-[11px] text-slate-400 truncate">
                    @{u.username || 'user'} · ID: {u.uniqueId || u.userId.slice(0, 8)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery(u.userId);
                    setSubTab('requests');
                  }}
                  className="h-9 px-3 rounded-xl bg-white/[0.07] text-xs font-medium text-amber-300 shrink-0"
                >
                  View ({u.requestCount})
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2 bg-[#0B0E14] rounded-xl p-2.5 text-xs">
                <div>
                  <span className="text-[10px] text-slate-500 block">Paid Out</span>
                  <span className="font-bold text-emerald-400 tabular-nums">{formatPkr(u.paidPkr)}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Reserved</span>
                  <span className="font-bold text-amber-400 tabular-nums">{formatPkr(u.reservedPkr)}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Paid / Rej</span>
                  <span className="font-semibold text-slate-200 tabular-nums">
                    {u.paidCount} / {u.rejectedCount}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {userSummaries.length === 0 && (
            <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-8 text-center text-xs text-slate-400">
              No per-user withdrawal history available yet.
            </div>
          )}
        </div>
      )}

      {/* TAB 3: IMMUTABLE PAYOUT & AUDIT LOG */}
      {subTab === 'audit' && (
        <div className="space-y-3">
          {payments.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider px-1">
                Completed Payout Receipts ({payments.length})
              </h4>
              {payments.slice(0, 40).map((p) => (
                <div
                  key={p.id}
                  className="bg-[#131822] border border-emerald-500/20 rounded-2xl p-3 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-white">
                      {p.displayName} · {formatPkr(p.amountPkr)}
                    </span>
                    <span className="font-mono text-[10px] text-emerald-400">Ref: {p.paymentReference}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {WITHDRAWAL_METHOD_LABELS[p.paymentMethod] || p.paymentMethod} ({p.maskedAccountNumber}) ·
                    Paid by {p.paidByEmail} · {formatDateTime(p.paidAt, p.paidAtMs)}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">
              Withdrawal Audit Trail ({auditLogs.length})
            </h4>
            {auditLogs.slice(0, 60).map((log) => (
              <div
                key={log.id}
                className="bg-[#131822] border border-white/[0.07] rounded-2xl p-3 text-[11px] space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-white uppercase">
                    {log.action} · {formatPkr(log.amountPkr)}
                  </span>
                  <span className="text-slate-400 tabular-nums">
                    {formatDateTime(log.createdAt, log.createdAtMs)}
                  </span>
                </div>
                <p className="text-slate-300">
                  Req: <span className="font-mono">{log.requestId}</span> · {log.previousStatus} →{' '}
                  <strong className="text-amber-300">{log.newStatus}</strong>
                </p>
                {log.reason && <p className="text-slate-400">{log.reason}</p>}
                <p className="text-[10px] text-slate-500">
                  Actor: {log.actorEmail || log.actorUid} ({log.actorRole})
                  {log.paymentReference ? ` · Ref: ${log.paymentReference}` : ''}
                </p>
              </div>
            ))}
            {auditLogs.length === 0 && (
              <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-8 text-center text-xs text-slate-400">
                No audit events recorded yet.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Withdrawal Review & Payout Action Modal */}
      {selectedReq && (
        <div className="fixed inset-0 z-[140] bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full max-w-2xl max-h-[92vh] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-2xl flex flex-col overflow-hidden">
            <div className="shrink-0 px-4 py-3.5 border-b border-white/[0.08] flex items-center justify-between gap-3 bg-[#0B0E14]">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-amber-400 shrink-0" />
                  <h3 className="text-sm font-semibold text-white truncate">
                    Withdrawal {selectedReq.id}
                  </h3>
                </div>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">
                  {selectedReq.displayName} (@{selectedReq.username || 'user'}) · UID: {selectedReq.userId}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="w-9 h-9 rounded-xl bg-white/[0.06] text-slate-300 flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Payout Summary Card */}
              <div className="bg-[#0B0E14] border border-white/[0.08] rounded-2xl p-3.5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] text-slate-400">Net Payout Amount</p>
                    <p className="text-2xl font-bold text-amber-300 tabular-nums">
                      {formatPkr(selectedReq.amountPkr)}
                    </p>
                    <p className="text-xs text-slate-400 tabular-nums">
                      {selectedReq.amountDiamonds.toLocaleString()} Diamonds @ Rs.{' '}
                      {Number(selectedReq.ratePkrPerDiamond || 2.5).toFixed(2)} / 💎
                    </p>
                  </div>
                  {(() => {
                    const m = getWithdrawalStatusMeta(selectedReq.status);
                    return (
                      <span
                        className={`px-3 py-1 rounded-xl text-xs font-bold border ${m.bgClass} ${m.borderClass} ${m.colorClass}`}
                      >
                        {m.label}
                      </span>
                    );
                  })()}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-white/[0.07] text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 block">Payment Method</span>
                    <span className="text-white font-semibold">
                      {WITHDRAWAL_METHOD_LABELS[selectedReq.paymentMethod] || selectedReq.paymentMethod}
                    </span>
                    {selectedReq.bankName && (
                      <span className="block text-[11px] text-slate-300 mt-0.5">{selectedReq.bankName}</span>
                    )}
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Beneficiary Account Title</span>
                    <span className="text-white font-semibold">{selectedReq.accountTitle}</span>
                  </div>
                  <div className="sm:col-span-2 bg-[#131822] border border-white/[0.08] rounded-xl p-2.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[10px] text-slate-400 block">
                        Destination Account Number / IBAN (Super Admin Payout View)
                      </span>
                      <span className="font-mono text-sm font-bold text-emerald-300 break-all">
                        {selectedReq.accountNumber}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue('acct', selectedReq.accountNumber)}
                      className="h-9 px-3 rounded-lg bg-white/[0.07] text-slate-200 text-xs font-medium flex items-center gap-1 shrink-0"
                    >
                      {copiedKey === 'acct' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400 pt-2 border-t border-white/[0.06]">
                  <div>KYC Status at Request: <strong className="text-emerald-400">APPROVED</strong></div>
                  <div className="text-right tabular-nums">
                    Requested: {formatDateTime(selectedReq.createdAt, selectedReq.createdAtMs)}
                  </div>
                </div>
              </div>

              {/* Financial Action Controls */}
              {!isFinalized ? (
                <div className="bg-[#0B0E14] border border-white/[0.08] rounded-2xl p-3.5 space-y-3">
                  <h4 className="text-xs font-semibold text-white">Super Admin Payout Controls</h4>

                  <div className="space-y-1.5">
                    <label className="text-[11px] text-slate-400 block">
                      Payment Reference / Transaction ID (Required to Mark PAID)
                    </label>
                    <input
                      type="text"
                      value={paymentRefInput}
                      onChange={(e) => setPaymentRefInput(e.target.value)}
                      placeholder="e.g., TID-928374651 or Bank RRN"
                      className="w-full h-10 px-3 rounded-xl bg-[#131822] border border-white/[0.1] text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400/60"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] text-slate-400 block">
                      Rejection / Failure Reason (Required for Reject or Mark Failed)
                    </label>
                    <textarea
                      rows={2}
                      value={reasonInput}
                      onChange={(e) => setReasonInput(e.target.value)}
                      placeholder="e.g., Account title does not match verified CNIC name."
                      className="w-full px-3 py-2 rounded-xl bg-[#131822] border border-white/[0.1] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-rose-400/60"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] text-slate-400 block">Internal Admin Notes (Optional)</label>
                    <input
                      type="text"
                      value={adminNotesInput}
                      onChange={(e) => setAdminNotesInput(e.target.value)}
                      placeholder="Internal reconciliation note..."
                      className="w-full h-10 px-3 rounded-xl bg-[#131822] border border-white/[0.1] text-xs text-white placeholder:text-slate-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                    {selectedReq.status === 'pending' && (
                      <button
                        type="button"
                        disabled={actionBusy}
                        onClick={() => requestActionConfirm('approve')}
                        className="h-11 px-3 rounded-xl bg-sky-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Approve
                      </button>
                    )}

                    {(selectedReq.status === 'pending' || selectedReq.status === 'approved') && (
                      <button
                        type="button"
                        disabled={actionBusy}
                        onClick={() => requestActionConfirm('processing')}
                        className="h-11 px-3 rounded-xl bg-violet-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Processing
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={actionBusy}
                      onClick={() => requestActionConfirm('paid')}
                      className="h-11 px-3 rounded-xl bg-emerald-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50"
                    >
                      <Banknote className="w-4 h-4" />
                      Mark Paid
                    </button>

                    <button
                      type="button"
                      disabled={actionBusy}
                      onClick={() => requestActionConfirm('reject')}
                      className="h-11 px-3 rounded-xl bg-rose-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject & Refund
                    </button>

                    {(selectedReq.status === 'approved' || selectedReq.status === 'processing') && (
                      <button
                        type="button"
                        disabled={actionBusy}
                        onClick={() => requestActionConfirm('failed')}
                        className="h-11 px-3 rounded-xl bg-red-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50"
                      >
                        <AlertTriangle className="w-4 h-4" />
                        Mark Failed
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="bg-[#0B0E14] border border-white/[0.08] rounded-2xl p-3.5 text-xs space-y-1">
                  <p className="font-semibold text-white">
                    Request Finalized ({selectedReq.status.toUpperCase()})
                  </p>
                  {selectedReq.paymentReference && (
                    <p className="text-emerald-400 font-mono">
                      Payment Reference: {selectedReq.paymentReference}
                    </p>
                  )}
                  {(selectedReq.rejectionReason || selectedReq.failureReason) && (
                    <p className="text-rose-300">
                      Reason: {selectedReq.rejectionReason || selectedReq.failureReason}
                    </p>
                  )}
                  {selectedReq.reviewedByEmail && (
                    <p className="text-slate-400">
                      Processed by {selectedReq.reviewedByEmail} on{' '}
                      {formatDateTime(selectedReq.reviewedAt, selectedReq.reviewedAtMs)}
                    </p>
                  )}
                </div>
              )}

              {/* Request-specific Audit Trail */}
              <div className="bg-[#0B0E14] border border-white/[0.08] rounded-2xl p-3.5 space-y-2">
                <div className="flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5 text-slate-400" />
                  <h4 className="text-xs font-semibold text-slate-300">Request Audit History</h4>
                </div>
                {selectedRequestLogs.length === 0 ? (
                  <p className="text-[11px] text-slate-500">No audit entries for this request yet.</p>
                ) : (
                  <div className="space-y-1.5">
                    {selectedRequestLogs.map((log) => (
                      <div
                        key={log.id}
                        className="p-2.5 rounded-xl bg-[#131822] border border-white/[0.06] text-[11px] space-y-0.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-white uppercase">{log.action}</span>
                          <span className="text-slate-400 tabular-nums">
                            {formatDateTime(log.createdAt, log.createdAtMs)}
                          </span>
                        </div>
                        {log.reason && <p className="text-slate-300">{log.reason}</p>}
                        {log.paymentReference && (
                          <p className="text-emerald-400 font-mono">Ref: {log.paymentReference}</p>
                        )}
                        <p className="text-[10px] text-slate-500">
                          {log.actorEmail || log.actorUid} ({log.actorRole})
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Explicit Confirmation Dialog for Financial Actions */}
      {pendingAction && selectedReq && (
        <div className="fixed inset-0 z-[160] bg-black/80 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#131822] border border-white/15 rounded-2xl p-5 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-white">{confirmCopy[pendingAction].title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{confirmCopy[pendingAction].desc}</p>
                <div className="mt-2 p-2.5 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-[11px] space-y-0.5">
                  <p className="text-white font-semibold">
                    {formatPkr(selectedReq.amountPkr)} ({selectedReq.amountDiamonds.toLocaleString()} 💎)
                  </p>
                  <p className="text-slate-400">
                    {selectedReq.accountTitle} ·{' '}
                    {WITHDRAWAL_METHOD_LABELS[selectedReq.paymentMethod] || selectedReq.paymentMethod} (
                    {selectedReq.maskedAccountNumber})
                  </p>
                  {pendingAction === 'paid' && paymentRefInput.trim() && (
                    <p className="text-emerald-400 font-mono">Ref: {paymentRefInput.trim()}</p>
                  )}
                  {(pendingAction === 'reject' || pendingAction === 'failed') && reasonInput.trim() && (
                    <p className="text-rose-300">Reason: {reasonInput.trim()}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => setPendingAction(null)}
                className="h-11 px-4 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={actionBusy}
                onClick={executeConfirmedAction}
                className={`h-11 px-4 rounded-xl text-xs font-semibold disabled:opacity-50 ${confirmCopy[pendingAction].tone}`}
              >
                {actionBusy ? 'Processing...' : confirmCopy[pendingAction].cta}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
