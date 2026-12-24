import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  ShieldCheck,
  ShieldAlert,
  Clock,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Eye,
  X,
  ZoomIn,
  FileWarning,
  Ban,
  Calendar,
  UserCheck,
  AlertTriangle,
  History,
} from 'lucide-react';
import type { KycReviewRecord, KycStatus, UserKycRecord } from '../../types';
import {
  fetchPrivateKycDocumentObjectUrl,
  getKycStatusMeta,
  maskCnic,
  reviewKycRequestAsSuperAdmin,
  subscribeToKycReviewsForUser,
} from '../../services/kycService';

interface KycManagementModuleProps {
  kycRequests: UserKycRecord[];
  onToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

type KycActionType = 'approve' | 'reject' | 'resubmission_required' | 'revoke';

interface LoadedDocState {
  url: string | null;
  loading: boolean;
  error: string | null;
}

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

export const KycManagementModule: React.FC<KycManagementModuleProps> = ({
  kycRequests,
  onToast,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | KycStatus>('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  // Selected KYC review modal
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const selectedKyc = useMemo(
    () => kycRequests.find((r) => r.userId === selectedUid) || null,
    [kycRequests, selectedUid]
  );

  // Private document blob states
  const [frontDoc, setFrontDoc] = useState<LoadedDocState>({ url: null, loading: false, error: null });
  const [backDoc, setBackDoc] = useState<LoadedDocState>({ url: null, loading: false, error: null });
  const [selfieDoc, setSelfieDoc] = useState<LoadedDocState>({ url: null, loading: false, error: null });
  const [docReloadNonce, setDocReloadNonce] = useState(0);
  const [zoomedImage, setZoomedImage] = useState<{ label: string; url: string } | null>(null);

  // Review history for selected user
  const [reviewHistory, setReviewHistory] = useState<KycReviewRecord[]>([]);

  // Action controls & confirmation dialog
  const [reasonText, setReasonText] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  const [pendingConfirmAction, setPendingConfirmAction] = useState<KycActionType | null>(null);
  const [actionBusy, setActionBusy] = useState(false);

  // Stats computed from real Firestore records
  const stats = useMemo(() => {
    let pending = 0;
    let approved = 0;
    let rejected = 0;
    let resubmission = 0;
    for (const r of kycRequests) {
      if (r.status === 'pending') pending += 1;
      else if (r.status === 'approved') approved += 1;
      else if (r.status === 'rejected') rejected += 1;
      else if (r.status === 'resubmission_required') resubmission += 1;
    }
    return {
      total: kycRequests.length,
      pending,
      approved,
      rejected,
      resubmission,
    };
  }, [kycRequests]);

  const filteredRequests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return kycRequests.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (!isWithinDateRange(r.submittedAtMs || r.updatedAtMs, fromDate, toDate)) return false;
      if (q) {
        const hay = `${r.displayName || ''} ${r.username || ''} ${r.uniqueId || ''} ${r.userId || ''} ${
          r.fullLegalName || ''
        } ${r.maskedCnic || ''} ${r.cnicNumber || ''} ${r.email || ''} ${r.requestId || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [kycRequests, searchQuery, statusFilter, fromDate, toDate]);

  // Subscribe to review history when a request is opened
  useEffect(() => {
    if (!selectedKyc?.userId) {
      setReviewHistory([]);
      return;
    }
    const unsub = subscribeToKycReviewsForUser(selectedKyc.userId, setReviewHistory);
    return () => unsub();
  }, [selectedKyc?.userId]);

  // Load private KYC images securely from durable private Firestore storage (with server fallback)
  useEffect(() => {
    if (!selectedKyc) {
      setFrontDoc({ url: null, loading: false, error: null });
      setBackDoc({ url: null, loading: false, error: null });
      setSelfieDoc({ url: null, loading: false, error: null });
      return;
    }

    let cancelled = false;
    const createdBlobUrls: string[] = [];

    const loadOne = async (
      docKey: string | undefined,
      docType: 'cnic_front' | 'cnic_back' | 'selfie',
      setter: React.Dispatch<React.SetStateAction<LoadedDocState>>
    ) => {
      if (!docKey) {
        setter({ url: null, loading: false, error: 'Document missing' });
        return;
      }
      setter({ url: null, loading: true, error: null });
      try {
        const imageUrl = await fetchPrivateKycDocumentObjectUrl(docKey, {
          userId: selectedKyc.userId,
          requestId: selectedKyc.requestId,
          docType,
        });
        if (cancelled) {
          if (imageUrl.startsWith('blob:')) URL.revokeObjectURL(imageUrl);
          return;
        }
        if (imageUrl.startsWith('blob:')) {
          createdBlobUrls.push(imageUrl);
        }
        setter({ url: imageUrl, loading: false, error: null });
      } catch (err: any) {
        if (!cancelled) {
          setter({
            url: null,
            loading: false,
            error: err?.message || 'Unable to load private document',
          });
        }
      }
    };

    void loadOne(selectedKyc.frontDocKey, 'cnic_front', setFrontDoc);
    void loadOne(selectedKyc.backDocKey, 'cnic_back', setBackDoc);
    void loadOne(selectedKyc.selfieDocKey, 'selfie', setSelfieDoc);

    return () => {
      cancelled = true;
      createdBlobUrls.forEach((u) => {
        try {
          URL.revokeObjectURL(u);
        } catch {
          // ignore
        }
      });
    };
  }, [
    selectedKyc?.userId,
    selectedKyc?.requestId,
    selectedKyc?.frontDocKey,
    selectedKyc?.backDocKey,
    selectedKyc?.selfieDocKey,
    docReloadNonce,
  ]);

  const openReviewModal = (record: UserKycRecord) => {
    setSelectedUid(record.userId);
    setReasonText(record.rejectionReason || '');
    setAdminNotes(record.adminNotes || '');
    setPendingConfirmAction(null);
    setZoomedImage(null);
  };

  const closeReviewModal = () => {
    setSelectedUid(null);
    setPendingConfirmAction(null);
    setZoomedImage(null);
  };

  const requestActionConfirmation = (action: KycActionType) => {
    const trimmedReason = reasonText.trim();
    if ((action === 'reject' || action === 'resubmission_required' || action === 'revoke') && trimmedReason.length < 4) {
      onToast('Please enter a clear reason (at least 4 characters) before continuing.', 'error');
      return;
    }
    setPendingConfirmAction(action);
  };

  const executeConfirmedAction = async () => {
    if (!selectedKyc || !pendingConfirmAction) return;
    setActionBusy(true);
    try {
      await reviewKycRequestAsSuperAdmin({
        targetUid: selectedKyc.userId,
        action: pendingConfirmAction,
        reason: reasonText.trim(),
        adminNotes: adminNotes.trim(),
      });

      const labelMap: Record<KycActionType, string> = {
        approve: 'KYC Approved · Official Verified Badge activated & withdrawals unlocked.',
        reject: 'KYC Rejected · User notified with reason.',
        resubmission_required: 'Resubmission Requested · User notified to upload clearer documents.',
        revoke: 'KYC Revoked · Verified Badge removed & withdrawals disabled.',
      };
      onToast(labelMap[pendingConfirmAction], 'success');
      setPendingConfirmAction(null);
    } catch (err: any) {
      onToast(err?.message || 'Unable to process KYC review action.', 'error');
    } finally {
      setActionBusy(false);
    }
  };

  const actionMeta: Record<KycActionType, { title: string; desc: string; buttonLabel: string; tone: string }> = {
    approve: {
      title: 'Approve KYC Verification?',
      desc: 'This immediately activates the Official Verified Badge on the user profile and unlocks withdrawal access.',
      buttonLabel: 'Confirm Approve',
      tone: 'bg-emerald-600 text-white',
    },
    reject: {
      title: 'Reject KYC Verification?',
      desc: 'The user will receive your rejection reason and can resubmit new documents.',
      buttonLabel: 'Confirm Reject',
      tone: 'bg-rose-600 text-white',
    },
    resubmission_required: {
      title: 'Request Document Resubmission?',
      desc: 'The user will be notified with your instructions and prompted to upload clear documents again.',
      buttonLabel: 'Confirm Resubmission Request',
      tone: 'bg-orange-500 text-slate-950',
    },
    revoke: {
      title: 'Revoke Approved KYC?',
      desc: 'This immediately removes the Official Verified Badge and blocks new withdrawals until the user completes KYC again.',
      buttonLabel: 'Confirm Revoke',
      tone: 'bg-red-600 text-white',
    },
  };

  return (
    <div className="space-y-4">
      {/* Live KYC Statistics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3">
          <p className="text-[11px] text-slate-400">Total KYC</p>
          <p className="text-xl font-bold text-white tabular-nums mt-0.5">{stats.total}</p>
        </div>
        <div className="bg-[#131822] border border-amber-500/25 rounded-2xl p-3">
          <p className="text-[11px] text-amber-300">Pending</p>
          <p className="text-xl font-bold text-amber-400 tabular-nums mt-0.5">{stats.pending}</p>
        </div>
        <div className="bg-[#131822] border border-emerald-500/25 rounded-2xl p-3">
          <p className="text-[11px] text-emerald-300">Approved</p>
          <p className="text-xl font-bold text-emerald-400 tabular-nums mt-0.5">{stats.approved}</p>
        </div>
        <div className="bg-[#131822] border border-rose-500/25 rounded-2xl p-3">
          <p className="text-[11px] text-rose-300">Rejected</p>
          <p className="text-xl font-bold text-rose-400 tabular-nums mt-0.5">{stats.rejected}</p>
        </div>
        <div className="bg-[#131822] border border-orange-500/25 rounded-2xl p-3 col-span-2 sm:col-span-1">
          <p className="text-[11px] text-orange-300">Resubmit Req.</p>
          <p className="text-xl font-bold text-orange-400 tabular-nums mt-0.5">{stats.resubmission}</p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 space-y-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search username, user ID, legal name, CNIC..."
            className="w-full h-11 pl-9 pr-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | KycStatus)}
            className="h-10 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
          >
            <option value="all">All Statuses ({stats.total})</option>
            <option value="pending">Pending ({stats.pending})</option>
            <option value="approved">Approved ({stats.approved})</option>
            <option value="resubmission_required">Resubmission Required ({stats.resubmission})</option>
            <option value="rejected">Rejected ({stats.rejected})</option>
            <option value="not_verified">Revoked / Not Verified</option>
          </select>

          <div className="relative flex items-center">
            <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              aria-label="From date"
              className="w-full h-10 pl-8 pr-2 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
            />
          </div>

          <div className="relative flex items-center">
            <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              aria-label="To date"
              className="w-full h-10 pl-8 pr-2 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
            />
          </div>
        </div>

        {(searchQuery || statusFilter !== 'all' || fromDate || toDate) && (
          <div className="flex items-center justify-between pt-1">
            <span className="text-[11px] text-slate-400 tabular-nums">
              Showing {filteredRequests.length} of {kycRequests.length} records
            </span>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('all');
                setFromDate('');
                setToDate('');
              }}
              className="text-[11px] font-semibold text-amber-400 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* KYC Requests List */}
      <div className="space-y-2.5">
        {filteredRequests.map((req) => {
          const meta = getKycStatusMeta(req.status);
          return (
            <div
              key={req.userId}
              className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#0B0E14] border border-white/10 overflow-hidden shrink-0 flex items-center justify-center">
                    {req.avatar ? (
                      <img src={req.avatar} alt={req.displayName} className="w-full h-full object-cover" />
                    ) : (
                      <UserCheck className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">
                      {req.fullLegalName || req.displayName || 'Unnamed User'}
                    </p>
                    <p className="text-xs text-slate-400 truncate">
                      @{req.username || 'user'} · ID: {req.uniqueId || req.userId.slice(0, 8)}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border shrink-0 ${meta.bgClass} ${meta.borderClass} ${meta.colorClass}`}
                >
                  {meta.label}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs bg-[#0B0E14] border border-white/[0.06] rounded-xl p-2.5">
                <div>
                  <span className="text-[10px] text-slate-500 block">Masked CNIC</span>
                  <span className="font-mono text-slate-200 tabular-nums">
                    {req.maskedCnic || maskCnic(req.cnicNumber)}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Submitted</span>
                  <span className="text-slate-200 tabular-nums">
                    {formatDateTime(req.submittedAt, req.submittedAtMs)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="text-[11px] text-slate-400 truncate">
                  {req.submissionCount && req.submissionCount > 1
                    ? `Attempt #${req.submissionCount}`
                    : 'First submission'}
                  {req.reviewedByEmail ? ` · Reviewed by ${req.reviewedByEmail}` : ''}
                </div>
                <button
                  type="button"
                  onClick={() => openReviewModal(req)}
                  className="h-10 px-4 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition shrink-0"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Review KYC
                </button>
              </div>
            </div>
          );
        })}

        {filteredRequests.length === 0 && (
          <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-8 text-center space-y-2">
            <ShieldCheck className="w-8 h-8 text-slate-500 mx-auto" />
            <p className="text-sm font-medium text-slate-300">No KYC requests found</p>
            <p className="text-xs text-slate-500">
              Submitted user identity verifications will appear here in real time.
            </p>
          </div>
        )}
      </div>

      {/* Secure KYC Review Modal */}
      {selectedKyc && (
        <div className="fixed inset-0 z-[140] bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full max-w-2xl max-h-[92vh] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-2xl flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="shrink-0 px-4 py-3.5 border-b border-white/[0.08] flex items-center justify-between gap-3 bg-[#0B0E14]">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                  <h3 className="text-sm font-semibold text-white truncate">
                    KYC Verification Review · {selectedKyc.fullLegalName}
                  </h3>
                </div>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">
                  @{selectedKyc.username || 'user'} · UID: {selectedKyc.userId}
                </p>
              </div>
              <button
                type="button"
                onClick={closeReviewModal}
                aria-label="Close review modal"
                className="w-9 h-9 rounded-xl bg-white/[0.06] text-slate-300 flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Applicant Metadata */}
              <div className="bg-[#0B0E14] border border-white/[0.08] rounded-2xl p-3.5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-300">Applicant Details</span>
                  {(() => {
                    const m = getKycStatusMeta(selectedKyc.status);
                    return (
                      <span
                        className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold border ${m.bgClass} ${m.borderClass} ${m.colorClass}`}
                      >
                        {m.label}
                      </span>
                    );
                  })()}
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 block">Full Legal Name</span>
                    <span className="text-white font-medium">{selectedKyc.fullLegalName || '—'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">CNIC Number</span>
                    <span className="font-mono text-amber-300 font-semibold tabular-nums">
                      {selectedKyc.cnicNumber || selectedKyc.maskedCnic || '—'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Account Email</span>
                    <span className="text-slate-200 break-all">{selectedKyc.email || '—'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Phone / City</span>
                    <span className="text-slate-200">
                      {[selectedKyc.phoneNumber, selectedKyc.city].filter(Boolean).join(' · ') || '—'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Date of Birth</span>
                    <span className="text-slate-200 tabular-nums">{selectedKyc.dateOfBirth || '—'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Submitted At</span>
                    <span className="text-slate-200 tabular-nums">
                      {formatDateTime(selectedKyc.submittedAt, selectedKyc.submittedAtMs)}
                    </span>
                  </div>
                </div>
                {selectedKyc.address && (
                  <div className="text-xs pt-2 border-t border-white/[0.06]">
                    <span className="text-[10px] text-slate-500 block">Address</span>
                    <span className="text-slate-200">{selectedKyc.address}</span>
                  </div>
                )}
              </div>

              {/* Private Identity Documents */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold text-slate-300">
                    Private Identity Documents (Encrypted Session Fetch)
                  </h4>
                  <button
                    type="button"
                    onClick={() => setDocReloadNonce((n) => n + 1)}
                    className="text-[11px] text-amber-400 flex items-center gap-1 font-medium"
                  >
                    <RefreshCw className="w-3 h-3" /> Reload
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {(
                    [
                      { label: 'CNIC Front', state: frontDoc },
                      { label: 'CNIC Back', state: backDoc },
                      { label: 'Live Selfie', state: selfieDoc },
                    ] as const
                  ).map((item) => (
                    <div
                      key={item.label}
                      className="bg-[#0B0E14] border border-white/[0.08] rounded-xl overflow-hidden flex flex-col"
                    >
                      <div className="px-2.5 py-2 border-b border-white/[0.06] flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-slate-200">{item.label}</span>
                        {item.state.url && (
                          <button
                            type="button"
                            onClick={() => setZoomedImage({ label: item.label, url: item.state.url! })}
                            className="text-[10px] text-amber-400 flex items-center gap-1"
                          >
                            <ZoomIn className="w-3 h-3" /> Zoom
                          </button>
                        )}
                      </div>
                      <div className="h-40 flex items-center justify-center bg-black/50 p-2">
                        {item.state.loading ? (
                          <span className="text-[11px] text-slate-400 animate-pulse">Loading secure image...</span>
                        ) : item.state.error ? (
                          <div className="text-center space-y-1 px-2">
                            <FileWarning className="w-5 h-5 text-rose-400 mx-auto" />
                            <p className="text-[10px] text-rose-300">{item.state.error}</p>
                          </div>
                        ) : item.state.url ? (
                          <img
                            src={item.state.url}
                            alt={item.label}
                            onClick={() => setZoomedImage({ label: item.label, url: item.state.url! })}
                            className="max-h-full max-w-full object-contain rounded cursor-zoom-in"
                          />
                        ) : (
                          <span className="text-[11px] text-slate-500">Not uploaded</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Super Admin Decision Panel */}
              <div className="bg-[#0B0E14] border border-white/[0.08] rounded-2xl p-3.5 space-y-3">
                <h4 className="text-xs font-semibold text-white">Super Admin Verification Decision</h4>

                <div className="space-y-1.5">
                  <label className="text-[11px] text-slate-400 block">
                    User-Facing Reason (Required for Reject / Resubmission / Revoke)
                  </label>
                  <textarea
                    rows={2}
                    value={reasonText}
                    onChange={(e) => setReasonText(e.target.value)}
                    placeholder="e.g., CNIC front photo is blurry or corners are cropped. Please upload a clear photo."
                    className="w-full px-3 py-2 rounded-xl bg-[#131822] border border-white/[0.1] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] text-slate-400 block">Internal Admin Notes (Optional)</label>
                  <input
                    type="text"
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    placeholder="Internal audit remark..."
                    className="w-full h-10 px-3 rounded-xl bg-[#131822] border border-white/[0.1] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  {selectedKyc.status !== 'approved' && (
                    <button
                      type="button"
                      disabled={actionBusy}
                      onClick={() => requestActionConfirmation('approve')}
                      className="h-11 px-3 rounded-xl bg-emerald-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Approve
                    </button>
                  )}

                  {selectedKyc.status !== 'approved' && (
                    <button
                      type="button"
                      disabled={actionBusy}
                      onClick={() => requestActionConfirmation('resubmission_required')}
                      className="h-11 px-3 rounded-xl bg-orange-500 text-slate-950 text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Resubmit
                    </button>
                  )}

                  {selectedKyc.status !== 'approved' && (
                    <button
                      type="button"
                      disabled={actionBusy}
                      onClick={() => requestActionConfirmation('reject')}
                      className="h-11 px-3 rounded-xl bg-rose-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                  )}

                  {selectedKyc.status === 'approved' && (
                    <button
                      type="button"
                      disabled={actionBusy}
                      onClick={() => requestActionConfirmation('revoke')}
                      className="h-11 px-3 rounded-xl bg-red-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 col-span-2 disabled:opacity-50"
                    >
                      <Ban className="w-4 h-4" />
                      Revoke Verification
                    </button>
                  )}
                </div>
              </div>

              {/* Review History Timeline */}
              <div className="bg-[#0B0E14] border border-white/[0.08] rounded-2xl p-3.5 space-y-2.5">
                <div className="flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5 text-slate-400" />
                  <h4 className="text-xs font-semibold text-slate-300">KYC Review Audit Trail</h4>
                </div>
                {reviewHistory.length === 0 ? (
                  <p className="text-[11px] text-slate-500">No review events recorded yet.</p>
                ) : (
                  <div className="space-y-2">
                    {reviewHistory.map((item) => (
                      <div
                        key={item.id}
                        className="p-2.5 rounded-xl bg-[#131822] border border-white/[0.06] text-[11px] space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-white uppercase">
                            {item.action.replace(/_/g, ' ')}
                          </span>
                          <span className="text-slate-400 tabular-nums">
                            {formatDateTime(item.createdAt, item.createdAtMs)}
                          </span>
                        </div>
                        <p className="text-slate-300">{item.reason || '—'}</p>
                        <p className="text-[10px] text-slate-500">
                          Actor: {item.actorEmail || item.actorUid} ({item.actorRole})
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

      {/* Confirmation Dialog */}
      {pendingConfirmAction && selectedKyc && (
        <div className="fixed inset-0 z-[160] bg-black/80 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#131822] border border-white/15 rounded-2xl p-5 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-white">
                  {actionMeta[pendingConfirmAction].title}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {actionMeta[pendingConfirmAction].desc}
                </p>
                <p className="text-[11px] text-slate-400 pt-1">
                  User: <strong className="text-white">{selectedKyc.fullLegalName}</strong> (
                  {selectedKyc.maskedCnic || maskCnic(selectedKyc.cnicNumber)})
                </p>
                {reasonText.trim() && (
                  <p className="text-[11px] text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded-lg p-2 mt-1">
                    Reason: {reasonText.trim()}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => setPendingConfirmAction(null)}
                className="h-11 px-4 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={actionBusy}
                onClick={executeConfirmedAction}
                className={`h-11 px-4 rounded-xl text-xs font-semibold disabled:opacity-50 ${actionMeta[pendingConfirmAction].tone}`}
              >
                {actionBusy ? 'Saving...' : actionMeta[pendingConfirmAction].buttonLabel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full-Size Image Zoom Lightbox */}
      {zoomedImage && (
        <div
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 z-[170] bg-black/95 flex flex-col items-center justify-center p-4"
        >
          <div className="w-full max-w-3xl flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-white">{zoomedImage.label}</span>
            <button
              type="button"
              onClick={() => setZoomedImage(null)}
              className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <img
            src={zoomedImage.url}
            alt={zoomedImage.label}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] max-w-full object-contain rounded-xl border border-white/15"
          />
        </div>
      )}
    </div>
  );
};
