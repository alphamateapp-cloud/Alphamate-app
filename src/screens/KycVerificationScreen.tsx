import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Clock,
  FileCheck2,
  AlertTriangle,
  ShieldCheck,
  Upload,
  Loader2,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import {
  formatCnicInput,
  getKycStatusMeta,
  isValidCnic,
  KYC_TARGET_REVIEW_HOURS,
  submitUserKycRequest,
  subscribeToKycReviewsForUser,
  uploadPrivateKycDocument,
  fetchPrivateKycDocumentObjectUrl,
  UploadedPrivateKycDoc,
} from '../services/kycService';
import type { KycDocumentType, KycReviewRecord } from '../types';

interface DocSlotState {
  uploaded: UploadedPrivateKycDoc | null;
  previewUrl: string | null;
  uploading: boolean;
  error: string | null;
}

const EMPTY_SLOT: DocSlotState = {
  uploaded: null,
  previewUrl: null,
  uploading: false,
  error: null,
};

export const KycVerificationScreen: React.FC = () => {
  const { currentUser, userKyc, navigateBack, setCurrentScreen } = useApp();

  const effectiveStatus = userKyc?.status || currentUser.kycStatus || 'not_verified';
  const statusMeta = getKycStatusMeta(effectiveStatus);
  const canSubmitForm =
    effectiveStatus === 'not_verified' ||
    effectiveStatus === 'rejected' ||
    effectiveStatus === 'resubmission_required';

  const [fullLegalName, setFullLegalName] = useState(
    userKyc?.fullLegalName || currentUser.displayName || ''
  );
  const [cnicNumber, setCnicNumber] = useState(userKyc?.cnicNumber || '');
  const [dateOfBirth, setDateOfBirth] = useState(userKyc?.dateOfBirth || currentUser.dob || '');
  const [city, setCity] = useState(userKyc?.city || '');
  const [phoneNumber, setPhoneNumber] = useState(userKyc?.phoneNumber || '');
  const [address, setAddress] = useState(userKyc?.address || '');

  const [frontSlot, setFrontSlot] = useState<DocSlotState>(EMPTY_SLOT);
  const [backSlot, setBackSlot] = useState<DocSlotState>(EMPTY_SLOT);
  const [selfieSlot, setSelfieSlot] = useState<DocSlotState>(EMPTY_SLOT);

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [reviews, setReviews] = useState<KycReviewRecord[]>([]);
  const [submittedPreviews, setSubmittedPreviews] = useState<{
    front?: string;
    back?: string;
    selfie?: string;
  }>({});
  const [previewsLoading, setPreviewsLoading] = useState(false);
  const [previewReloadNonce, setPreviewReloadNonce] = useState(0);
  const [zoomedDoc, setZoomedDoc] = useState<{ label: string; url: string } | null>(null);

  const frontInputRef = useRef<HTMLInputElement | null>(null);
  const backInputRef = useRef<HTMLInputElement | null>(null);
  const selfieInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!currentUser?.id) return;
    return subscribeToKycReviewsForUser(currentUser.id, setReviews);
  }, [currentUser?.id]);

  // Load authenticated private document thumbnails for user's own submitted KYC record
  useEffect(() => {
    let active = true;
    const blobUrls: string[] = [];
    if (!userKyc || canSubmitForm) {
      setSubmittedPreviews({});
      setPreviewsLoading(false);
      return;
    }

    const loadOwnDocs = async () => {
      setPreviewsLoading(true);
      const next: { front?: string; back?: string; selfie?: string } = {};
      const entries: ReadonlyArray<readonly ['front' | 'back' | 'selfie', string | undefined, KycDocumentType]> = [
        ['front', userKyc.frontDocKey, 'cnic_front'],
        ['back', userKyc.backDocKey, 'cnic_back'],
        ['selfie', userKyc.selfieDocKey, 'selfie'],
      ];
      await Promise.all(
        entries.map(async ([key, docKey, docType]) => {
          if (!docKey) return;
          try {
            const url = await fetchPrivateKycDocumentObjectUrl(docKey, {
              userId: userKyc.userId || currentUser.id,
              requestId: userKyc.requestId,
              docType,
            });
            if (url.startsWith('blob:')) {
              if (!active) {
                URL.revokeObjectURL(url);
                return;
              }
              blobUrls.push(url);
            }
            if (active) next[key] = url;
          } catch {
            // keep slot empty so user sees clean fallback + reload option
          }
        })
      );
      if (active) {
        setSubmittedPreviews(next);
        setPreviewsLoading(false);
      }
    };

    void loadOwnDocs();
    return () => {
      active = false;
      blobUrls.forEach((u) => {
        try {
          URL.revokeObjectURL(u);
        } catch {
          // ignore
        }
      });
    };
  }, [
    userKyc?.userId,
    userKyc?.requestId,
    userKyc?.frontDocKey,
    userKyc?.backDocKey,
    userKyc?.selfieDocKey,
    canSubmitForm,
    previewReloadNonce,
    currentUser.id,
  ]);

  const handleFileUpload = async (
    file: File | undefined,
    docType: KycDocumentType,
    setSlot: React.Dispatch<React.SetStateAction<DocSlotState>>
  ) => {
    if (!file) return;
    setFormError(null);
    const localPreview = URL.createObjectURL(file);
    setSlot({ uploaded: null, previewUrl: localPreview, uploading: true, error: null });
    try {
      const uploaded = await uploadPrivateKycDocument(file, docType);
      setSlot({ uploaded, previewUrl: localPreview, uploading: false, error: null });
    } catch (err: any) {
      setSlot({
        uploaded: null,
        previewUrl: null,
        uploading: false,
        error: err?.message || 'Upload failed. Please try again.',
      });
    }
  };

  const handleSubmitKyc = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (fullLegalName.trim().length < 3) {
      setFormError('Please enter your complete legal name as printed on your CNIC.');
      return;
    }
    if (!isValidCnic(cnicNumber)) {
      setFormError('Please enter a valid 13-digit CNIC number (XXXXX-XXXXXXX-X).');
      return;
    }
    if (!frontSlot.uploaded || !backSlot.uploaded || !selfieSlot.uploaded) {
      setFormError('Please upload CNIC Front, CNIC Back, and Selfie Verification photo before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      await submitUserKycRequest({
        user: currentUser,
        fullLegalName: fullLegalName.trim(),
        cnicNumber,
        dateOfBirth,
        city,
        phoneNumber,
        address,
        frontDoc: frontSlot.uploaded,
        backDoc: backSlot.uploaded,
        selfieDoc: selfieSlot.uploaded,
      });
      setFormSuccess(
        'Your KYC verification has been submitted securely. Our verification team reviews requests within 24 hours.'
      );
      setFrontSlot(EMPTY_SLOT);
      setBackSlot(EMPTY_SLOT);
      setSelfieSlot(EMPTY_SLOT);
    } catch (err: any) {
      setFormError(err?.message || 'Could not submit KYC verification. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const renderUploadSlot = (
    title: string,
    hint: string,
    slot: DocSlotState,
    inputRef: React.RefObject<HTMLInputElement | null>,
    docType: KycDocumentType,
    setSlot: React.Dispatch<React.SetStateAction<DocSlotState>>,
    captureSelfie = false
  ) => (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-zinc-200">{title}</span>
        {slot.uploaded && (
          <span className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Uploaded securely
          </span>
        )}
      </div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={slot.uploading}
        className={`w-full rounded-xl border border-dashed transition-colors overflow-hidden cursor-pointer ${
          slot.uploaded
            ? 'border-emerald-500/45 bg-emerald-500/5'
            : slot.error
            ? 'border-rose-500/50 bg-rose-500/5'
            : 'border-white/15 bg-white/[0.03] hover:bg-white/[0.05]'
        }`}
      >
        {slot.previewUrl ? (
          <div className="relative h-36 w-full">
            <img src={slot.previewUrl} alt={title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
              {slot.uploading ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                  <Loader2 className="w-4 h-4 animate-spin" /> Encrypting & uploading...
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/70 text-xs font-semibold text-white">
                  <RefreshCw className="w-3.5 h-3.5" /> Replace Photo
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className="py-6 px-4 flex flex-col items-center justify-center text-center gap-1.5">
            {slot.uploading ? (
              <Loader2 className="w-6 h-6 text-violet-400 animate-spin" />
            ) : captureSelfie ? (
              <Camera className="w-6 h-6 text-violet-400" />
            ) : (
              <Upload className="w-6 h-6 text-violet-400" />
            )}
            <span className="text-xs font-semibold text-white">Tap to upload {title}</span>
            <span className="text-[11px] text-zinc-400">{hint}</span>
          </div>
        )}
      </button>
      {slot.error && <p className="text-[11px] text-rose-400">{slot.error}</p>}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture={captureSelfie ? 'user' : undefined}
        onChange={(e) => {
          void handleFileUpload(e.target.files?.[0], docType, setSlot);
          e.target.value = '';
        }}
        className="hidden"
      />
    </div>
  );

  return (
    <div className="w-full h-full min-h-0 flex flex-col bg-[#09070F] text-white">
      <header className="shrink-0 sticky top-0 z-20 bg-[#09070F]/95 backdrop-blur-md border-b border-white/[0.07] px-3 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={navigateBack}
            aria-label="Go back"
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/[0.07] cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[17px] font-bold tracking-tight">KYC Verification</h1>
        </div>
        <span
          className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider border ${statusMeta.bgClass} ${statusMeta.borderClass} ${statusMeta.colorClass}`}
        >
          {statusMeta.label}
        </span>
      </header>

      <div className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-5 pb-12">
        {/* Status Summary Card */}
        <div className={`p-4 rounded-2xl border ${statusMeta.bgClass} ${statusMeta.borderClass} space-y-2.5`}>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-black/25 flex items-center justify-center shrink-0">
              {effectiveStatus === 'approved' ? (
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              ) : effectiveStatus === 'pending' ? (
                <Clock className="w-5 h-5 text-amber-400" />
              ) : effectiveStatus === 'rejected' || effectiveStatus === 'resubmission_required' ? (
                <XCircle className="w-5 h-5 text-rose-400" />
              ) : (
                <FileCheck2 className="w-5 h-5 text-zinc-300" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className={`text-sm font-bold ${statusMeta.colorClass}`}>
                {effectiveStatus === 'approved' && 'Identity Verified — Official Badge Active'}
                {effectiveStatus === 'pending' && 'Verification Under Super Admin Review'}
                {effectiveStatus === 'rejected' && 'KYC Verification Rejected'}
                {effectiveStatus === 'resubmission_required' && 'Resubmission Required'}
                {effectiveStatus === 'not_verified' && 'Complete KYC Identity Verification'}
              </p>
              <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                {effectiveStatus === 'approved' &&
                  'Your identity has been verified by Alpha Mate Super Admin. Your Official Verified Badge is active across the platform and withdrawals are unlocked.'}
                {effectiveStatus === 'pending' &&
                  `Your documents were received securely and are awaiting manual review by Alpha Mate Super Admin. Target review time: up to ${KYC_TARGET_REVIEW_HOURS} hours.`}
                {effectiveStatus === 'rejected' &&
                  'Your previous submission could not be approved. Review the reason below and submit updated documents.'}
                {effectiveStatus === 'resubmission_required' &&
                  'Additional clarity is required on your submitted documents. Please review the note below and resubmit.'}
                {effectiveStatus === 'not_verified' &&
                  'Verify your identity with your CNIC and selfie to earn the Official Alpha Mate Verified Badge and unlock wallet withdrawals.'}
              </p>
            </div>
          </div>

          {(effectiveStatus === 'rejected' || effectiveStatus === 'resubmission_required') &&
            (userKyc?.rejectionReason || currentUser.kycRejectionReason) && (
              <div className="p-3 rounded-xl bg-black/30 border border-rose-500/30 text-xs text-rose-200 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-rose-300">Review Reason: </span>
                  {userKyc?.rejectionReason || currentUser.kycRejectionReason}
                </div>
              </div>
            )}

          {effectiveStatus === 'approved' && (
            <div className="pt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCurrentScreen('withdrawal')}
                className="px-4 h-10 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
              >
                Go to Withdrawals
              </button>
            </div>
          )}
        </div>

        {/* Submitted Details Overview when Pending or Approved */}
        {!canSubmitForm && userKyc && (
          <div className="rounded-2xl bg-[#120D22] border border-white/[0.08] overflow-hidden">
            <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Submitted Identity Record
              </span>
              <span className="text-[11px] font-mono text-zinc-500">{userKyc.requestId}</span>
            </div>
            <div className="divide-y divide-white/[0.06] text-xs">
              <div className="px-4 py-3 flex justify-between gap-3">
                <span className="text-zinc-400">Full Legal Name</span>
                <span className="font-semibold text-white text-right">{userKyc.fullLegalName}</span>
              </div>
              <div className="px-4 py-3 flex justify-between gap-3">
                <span className="text-zinc-400">CNIC Number</span>
                <span className="font-mono text-white">{userKyc.maskedCnic}</span>
              </div>
              <div className="px-4 py-3 flex justify-between gap-3">
                <span className="text-zinc-400">Submitted At</span>
                <span className="text-zinc-200">
                  {new Date(userKyc.submittedAt).toLocaleString()}
                </span>
              </div>
              {userKyc.reviewedAt && (
                <div className="px-4 py-3 flex justify-between gap-3">
                  <span className="text-zinc-400">Reviewed At</span>
                  <span className="text-zinc-200">
                    {new Date(userKyc.reviewedAt).toLocaleString()}
                  </span>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-white/[0.06] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-zinc-300">Uploaded Documents</span>
                <button
                  type="button"
                  onClick={() => setPreviewReloadNonce((n) => n + 1)}
                  className="text-[11px] font-medium text-violet-400 hover:text-violet-300 flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className={`w-3 h-3 ${previewsLoading ? 'animate-spin' : ''}`} />
                  Reload
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {(
                  [
                    ['CNIC Front', submittedPreviews.front],
                    ['CNIC Back', submittedPreviews.back],
                    ['Selfie', submittedPreviews.selfie],
                  ] as const
                ).map(([label, src]) => (
                  <div key={label} className="space-y-1">
                    <div className="aspect-[4/3] rounded-lg overflow-hidden bg-black/40 border border-white/10">
                      {src ? (
                        <button
                          type="button"
                          onClick={() => setZoomedDoc({ label, url: src })}
                          className="w-full h-full block cursor-zoom-in"
                        >
                          <img src={src} alt={label} className="w-full h-full object-cover" />
                        </button>
                      ) : previewsLoading ? (
                        <div className="w-full h-full flex items-center justify-center">
                          <Loader2 className="w-4 h-4 text-violet-400 animate-spin" />
                        </div>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-zinc-500 px-1 text-center">
                          Unavailable
                        </div>
                      )}
                    </div>
                    <p className="text-[10px] text-zinc-400 text-center">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {zoomedDoc && (
          <div
            className="fixed inset-0 z-[150] bg-black/90 flex flex-col items-center justify-center p-4"
            onClick={() => setZoomedDoc(null)}
          >
            <div className="w-full max-w-md flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-white">{zoomedDoc.label}</span>
              <button
                type="button"
                onClick={() => setZoomedDoc(null)}
                className="px-3 py-1.5 rounded-lg bg-white/10 text-xs font-semibold text-white cursor-pointer"
              >
                Close
              </button>
            </div>
            <img
              src={zoomedDoc.url}
              alt={zoomedDoc.label}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[80vh] max-w-full object-contain rounded-xl border border-white/15"
            />
          </div>
        )}

        {/* KYC Submission / Resubmission Form */}
        {canSubmitForm && (
          <form
            onSubmit={handleSubmitKyc}
            className="rounded-2xl bg-[#120D22] border border-white/[0.08] p-4 space-y-4"
          >
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-white">
                {effectiveStatus === 'not_verified' ? 'Submit KYC Documents' : 'Resubmit KYC Documents'}
              </h2>
              <p className="text-xs text-zinc-400">
                All documents are stored privately and accessible only to you and authorized Super Admin reviewers.
              </p>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-300">
                  Full Legal Name (as on CNIC) *
                </label>
                <input
                  type="text"
                  value={fullLegalName}
                  onChange={(e) => setFullLegalName(e.target.value)}
                  placeholder="Enter full legal name"
                  required
                  className="w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-300">
                  CNIC Number (XXXXX-XXXXXXX-X) *
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={cnicNumber}
                  onChange={(e) => setCnicNumber(formatCnicInput(e.target.value))}
                  placeholder="35202-1234567-1"
                  maxLength={15}
                  required
                  className="w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm font-mono text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-400">Date of Birth</label>
                  <input
                    type="date"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-400">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g., Lahore"
                    className="w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-400">Phone Number (Optional)</label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="03XX-XXXXXXX"
                  className="w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-400">Residential Address (Optional)</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Street / Area"
                  className="w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-2 space-y-4 border-t border-white/[0.06]">
              {renderUploadSlot(
                'CNIC Front Photo *',
                'Clear photo showing all 4 corners of the front side',
                frontSlot,
                frontInputRef,
                'cnic_front',
                setFrontSlot
              )}
              {renderUploadSlot(
                'CNIC Back Photo *',
                'Clear photo showing the back side and barcode',
                backSlot,
                backInputRef,
                'cnic_back',
                setBackSlot
              )}
              {renderUploadSlot(
                'Selfie / Identity Verification Photo *',
                'Well-lit selfie holding your CNIC next to your face',
                selfieSlot,
                selfieInputRef,
                'selfie',
                setSelfieSlot,
                true
              )}
            </div>

            {formError && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/35 text-xs text-rose-200 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            {formSuccess && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-xs text-emerald-200 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{formSuccess}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={
                submitting ||
                frontSlot.uploading ||
                backSlot.uploading ||
                selfieSlot.uploading
              }
              className="w-full h-12 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-sm font-bold shadow-lg shadow-purple-900/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {submitting
                  ? 'Submitting Verification...'
                  : effectiveStatus === 'not_verified'
                  ? 'Submit KYC Verification'
                  : 'Resubmit KYC Verification'}
              </span>
            </button>

            <p className="text-[11px] text-zinc-500 text-center">
              Target review time: up to {KYC_TARGET_REVIEW_HOURS} hours. Approval is performed strictly by Alpha Mate Super Admin.
            </p>
          </form>
        )}

        {/* Verification Status History */}
        {reviews.length > 0 && (
          <div className="rounded-2xl bg-[#120D22] border border-white/[0.08] overflow-hidden">
            <div className="px-4 py-3 border-b border-white/[0.06]">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Verification History
              </h3>
            </div>
            <div className="divide-y divide-white/[0.06]">
              {reviews.map((rev) => (
                <div key={rev.id} className="px-4 py-3 flex items-start justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <p className="font-semibold text-white capitalize">
                      {rev.action.replace(/_/g, ' ')}
                    </p>
                    {rev.reason && (
                      <p className="text-zinc-400 mt-0.5 leading-snug">{rev.reason}</p>
                    )}
                  </div>
                  <span className="text-[11px] text-zinc-500 shrink-0">
                    {new Date(rev.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
