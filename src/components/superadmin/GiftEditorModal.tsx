import React, { useMemo, useRef, useState } from 'react';
import {
  X,
  Upload,
  FolderOpen,
  Play,
  Square,
  Volume2,
  VolumeX,
  Eye,
  Save,
  Lock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import type {
  AdvancedGiftFormat,
  GiftDisplayMode,
  UnifiedGiftConfig,
} from '../../types';
import {
  UNIFIED_GIFT_SCHEMA_VERSION,
  unifiedGiftToGift,
} from '../../services/giftAnimationEngine';
import {
  SuperAdminGiftCategory,
  SuperAdminMediaAsset,
  saveSuperAdminGift,
  uploadSuperAdminMedia,
} from '../../services/superAdminService';
import { UniversalGiftPlayer, UniversalGiftEvent } from '../live/UniversalGiftPlayer';
import { MediaLibraryModule } from './MediaLibraryModule';
import { audioManager } from '../../services/audioManager';

interface GiftEditorModalProps {
  /** Existing gift to edit, or null to create a brand-new gift */
  editingGift: UnifiedGiftConfig | null;
  categories: SuperAdminGiftCategory[];
  usedUrls: Set<string>;
  onSaved: (saved: UnifiedGiftConfig) => void;
  onClose: () => void;
  onToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const DEFAULT_NEW_GIFT = (defaultCategory: string): UnifiedGiftConfig => {
  const now = Date.now();
  const iso = new Date(now).toISOString();
  return {
    id: `gift_sa_${now.toString(36)}`,
    schemaVersion: UNIFIED_GIFT_SCHEMA_VERSION,
    giftKind: 'animated',
    name: '',
    description: '',
    category: defaultCategory || 'Popular',
    coins: 99,
    tier: 'common',
    icon: '🎁',
    thumbnailUrl: '',
    previewImageUrl: '',
    originalFileUrl: '',
    optimizedFileUrl: '',
    animationUrl: '',
    format: 'webm',
    animationType: 'sparkle',
    displayMode: 'transparent',
    transparencyStatus: 'unknown',
    opacity: 95,
    volume: 100,
    durationMs: 5000,
    loop: false,
    playbackSpeed: 1,
    position: 'fullscreen',
    scale: 1,
    priority: 50,
    displayOrder: 50,
    enableParticles: true,
    enableSound: true,
    edgeFeather: false,
    blendMode: 'normal',
    status: 'published',
    isActive: true,
    show: true,
    conversionStatus: 'not_needed',
    createdAt: iso,
    createdAtMs: now,
    updatedAt: iso,
    updatedAtMs: now,
  };
};

function mapMediaFormatToGiftFormat(rawFmt: string): AdvancedGiftFormat {
  const f = String(rawFmt || '').toLowerCase();
  if (f === 'svg_animated' || f === 'svg') return 'svg';
  if (f === 'webm') return 'webm';
  if (f === 'mp4') return 'mp4';
  if (f === 'png') return 'png';
  if (f === 'gif') return 'gif';
  if (f === 'svga') return 'svga';
  return 'webm';
}

export const GiftEditorModal: React.FC<GiftEditorModalProps> = ({
  editingGift,
  categories,
  usedUrls,
  onSaved,
  onClose,
  onToast,
}) => {
  const isEditing = Boolean(editingGift);
  const defaultCat = categories[0]?.name || 'Popular';
  const [draft, setDraft] = useState<UnifiedGiftConfig>(() =>
    editingGift
      ? {
          ...editingGift,
          opacity: editingGift.opacity ?? 95,
          volume: editingGift.volume ?? 100,
          displayOrder: editingGift.displayOrder ?? editingGift.priority ?? 50,
        }
      : DEFAULT_NEW_GIFT(defaultCat)
  );

  const [thumbUploadPct, setThumbUploadPct] = useState<number | null>(null);
  const [animUploadPct, setAnimUploadPct] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [pickerTarget, setPickerTarget] = useState<'thumbnail' | 'animation' | null>(null);

  // Live Interactive Preview State
  const [previewPlaying, setPreviewPlaying] = useState(false);
  const [previewMuted, setPreviewMuted] = useState(false);
  const [previewNonce, setPreviewNonce] = useState(1);

  const thumbInputRef = useRef<HTMLInputElement | null>(null);
  const animInputRef = useRef<HTMLInputElement | null>(null);

  const activeAnimUrl = draft.optimizedFileUrl || draft.animationUrl || draft.originalFileUrl || '';
  const hasAnimationAsset = Boolean(activeAnimUrl);

  const previewEvent = useMemo<UniversalGiftEvent | null>(() => {
    if (!previewPlaying || !hasAnimationAsset) return null;
    const runtimeGift = unifiedGiftToGift({
      ...draft,
      giftKind: 'animated',
      animationUrl: activeAnimUrl,
      optimizedFileUrl: activeAnimUrl,
      originalFileUrl: activeAnimUrl,
      status: 'published',
      isActive: true,
    });
    return {
      id: `preview_${draft.id}_${previewNonce}`,
      gift: runtimeGift,
      senderName: 'Super Admin',
      recipientName: 'Live Preview',
      comboCount: 1,
      quantity: 1,
      timestamp: Date.now(),
    };
  }, [previewPlaying, hasAnimationAsset, draft, activeAnimUrl, previewNonce]);

  const handleUploadThumbnail = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadError(null);
    setThumbUploadPct(5);
    try {
      const res = await uploadSuperAdminMedia(
        file,
        { purpose: 'thumbnail', label: `${draft.name || 'Gift'} Thumbnail` },
        (pct) => setThumbUploadPct(pct)
      );
      setDraft((prev) => ({
        ...prev,
        thumbnailUrl: res.fileUrl,
        previewImageUrl: res.fileUrl,
        thumbnailAssetId: res.asset.id,
      }));
      onToast('PNG thumbnail uploaded.', 'success');
    } catch (err: any) {
      setUploadError(err?.message || 'Thumbnail upload failed.');
      onToast(err?.message || 'Thumbnail upload failed.', 'error');
    } finally {
      setThumbUploadPct(null);
    }
  };

  const handleUploadAnimation = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadError(null);
    setAnimUploadPct(5);
    try {
      const res = await uploadSuperAdminMedia(
        file,
        { purpose: 'animation', label: `${draft.name || 'Gift'} Animation` },
        (pct) => setAnimUploadPct(pct)
      );
      const nextFormat = mapMediaFormatToGiftFormat(res.format);
      const detectedDurationMs = res.analysis?.durationSec
        ? Math.min(60_000, Math.max(1500, Math.round(res.analysis.durationSec * 1000)))
        : draft.durationMs;
      const alphaVerified =
        nextFormat === 'svg' ||
        nextFormat === 'png' ||
        res.analysis?.hasAlpha === true;

      setDraft((prev) => ({
        ...prev,
        giftKind: 'animated',
        format: nextFormat,
        animationUrl: res.fileUrl,
        optimizedFileUrl: res.fileUrl,
        originalFileUrl: res.fileUrl,
        animationAssetId: res.asset.id,
        durationMs: detectedDurationMs,
        transparencyStatus: alphaVerified ? 'alpha_verified' : 'opaque_no_alpha',
        displayMode: alphaVerified ? 'transparent' : prev.displayMode,
        analysis: res.analysis || prev.analysis,
      }));
      setPreviewPlaying(true);
      setPreviewNonce((n) => n + 1);
      onToast(`Uploaded ${res.format.toUpperCase()} animation.`, 'success');
    } catch (err: any) {
      setUploadError(err?.message || 'Animation upload failed.');
      onToast(err?.message || 'Animation upload failed.', 'error');
    } finally {
      setAnimUploadPct(null);
    }
  };

  const handlePickedAsset = (asset: SuperAdminMediaAsset) => {
    if (pickerTarget === 'thumbnail') {
      setDraft((prev) => ({
        ...prev,
        thumbnailUrl: asset.url,
        previewImageUrl: asset.url,
        thumbnailAssetId: asset.id,
      }));
    } else if (pickerTarget === 'animation') {
      const nextFormat = mapMediaFormatToGiftFormat(asset.format);
      setDraft((prev) => ({
        ...prev,
        giftKind: 'animated',
        format: nextFormat,
        animationUrl: asset.url,
        optimizedFileUrl: asset.url,
        originalFileUrl: asset.url,
        animationAssetId: asset.id,
        transparencyStatus:
          nextFormat === 'svg' || nextFormat === 'png' || asset.hasAlpha
            ? 'alpha_verified'
            : 'opaque_no_alpha',
      }));
      setPreviewPlaying(true);
      setPreviewNonce((n) => n + 1);
    }
    setPickerTarget(null);
  };

  const handleTestSound = () => {
    const vol = Math.min(1, Math.max(0, (draft.volume ?? 100) / 100));
    if (vol <= 0.001) {
      onToast('Volume is set to 0% (Muted). Raise the volume slider to test sound.', 'info');
      return;
    }
    try {
      void audioManager.playGiftSfx(draft.coins >= 5000 ? 'dragon' : draft.coins >= 500 ? 'crown' : 'sparkle', {
        volume: vol,
      });
    } catch {
      // Audio context unlocked on next tap
    }
  };

  const handleSave = async () => {
    if (!draft.name.trim()) {
      setUploadError('Please enter a Gift Name.');
      return;
    }
    const safeCoins = Math.floor(Number(draft.coins));
    if (!Number.isFinite(safeCoins) || safeCoins < 1) {
      setUploadError('Coin Price must be at least 1 coin.');
      return;
    }
    setSaving(true);
    setUploadError(null);
    try {
      const hasAnim = Boolean(draft.optimizedFileUrl || draft.animationUrl || draft.originalFileUrl);
      const saved = await saveSuperAdminGift({
        ...draft,
        name: draft.name.trim(),
        coins: safeCoins,
        giftKind: hasAnim ? 'animated' : 'static',
        enableSound: (draft.volume ?? 100) > 0,
        isActive: draft.status === 'published',
        show: draft.status === 'published',
      });
      onToast(`Gift "${saved.name}" saved & synced live.`, 'success');
      onSaved(saved);
    } catch (err: any) {
      const msg = err?.message || 'Unable to save gift.';
      setUploadError(msg);
      onToast(msg, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[130] bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center overflow-hidden">
      <div className="w-full max-w-lg h-[92dvh] max-h-[92dvh] sm:h-[90dvh] sm:max-h-[90dvh] min-h-0 bg-[#0B0E14] border-t sm:border border-white/10 rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden">
        {/* Hidden File Inputs */}
        <input
          ref={thumbInputRef}
          type="file"
          accept=".png,.webp,.svg,image/png,image/webp,image/svg+xml"
          onChange={handleUploadThumbnail}
          className="hidden"
        />
        <input
          ref={animInputRef}
          type="file"
          accept=".webm,.svg,.mp4,.png,.gif,video/webm,image/svg+xml,video/mp4,image/png"
          onChange={handleUploadAnimation}
          className="hidden"
        />

        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 py-3.5 bg-[#131822] border-b border-white/[0.08] shrink-0">
          <div>
            <h2 className="text-base font-semibold text-white">
              {isEditing ? 'Edit Gift' : 'Create New Gift'}
            </h2>
            <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
              {isEditing && <Lock className="w-3 h-3 text-amber-400" />}
              ID: <span className="font-mono text-slate-300">{draft.id}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gift editor"
            className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Editor Body */}
        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] p-4 pb-8 space-y-4">
          {uploadError && (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-start gap-2 text-xs text-rose-200">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
              <span>{uploadError}</span>
            </div>
          )}

          {/* LIVE INTERACTIVE PREVIEW STAGE */}
          <div className="bg-[#131822] border border-white/[0.08] rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/[0.06]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                <Eye className="w-4 h-4 text-amber-400" />
                Live Room Preview
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleTestSound}
                  className="h-8 px-2.5 rounded-lg bg-white/[0.06] text-[11px] text-slate-200 flex items-center gap-1 active:scale-95 transition"
                >
                  <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                  Test SFX
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMuted((m) => !m)}
                  className="h-8 w-8 rounded-lg bg-white/[0.06] flex items-center justify-center text-slate-200"
                  aria-label={previewMuted ? 'Unmute preview' : 'Mute preview'}
                >
                  {previewMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
                </button>
                <button
                  type="button"
                  disabled={!hasAnimationAsset}
                  onClick={() => {
                    if (previewPlaying) {
                      setPreviewPlaying(false);
                    } else {
                      setPreviewPlaying(true);
                      setPreviewNonce((n) => n + 1);
                    }
                  }}
                  className="h-8 px-3 rounded-lg bg-amber-500 text-slate-950 text-[11px] font-semibold flex items-center gap-1 disabled:opacity-40"
                >
                  {previewPlaying ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {previewPlaying ? 'Stop' : 'Play'}
                </button>
              </div>
            </div>

            {/* Simulated Live / Party Room Backdrop so Opacity 0-100% is clearly visible */}
            <div className="relative h-56 bg-[radial-gradient(circle_at_30%_20%,#2d1b4e,transparent_60%),radial-gradient(circle_at_75%_80%,#133b5c,transparent_55%),#070a10] overflow-hidden flex items-center justify-center">
              {/* Simulated seat circles in background to test transparency & opacity */}
              <div className="absolute inset-x-6 bottom-5 grid grid-cols-4 gap-3 opacity-55 pointer-events-none">
                {[1, 2, 3, 4].map((seat) => (
                  <div key={seat} className="flex flex-col items-center gap-1">
                    <div className="w-10 h-10 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-[10px] text-white/80">
                      S{seat}
                    </div>
                  </div>
                ))}
              </div>

              {previewPlaying && previewEvent ? (
                <UniversalGiftPlayer
                  event={previewEvent}
                  layer="both"
                  previewLoopOverride={true}
                  forceMuted={previewMuted}
                  voiceSafeAudio={false}
                  overrideConfig={{
                    opacity: draft.opacity,
                    volume: draft.volume,
                    durationMs: draft.durationMs,
                    displayMode: draft.displayMode,
                    format: draft.format,
                  }}
                />
              ) : draft.thumbnailUrl ? (
                <div className="flex flex-col items-center gap-2 z-10">
                  <img
                    src={draft.thumbnailUrl}
                    alt={draft.name || 'Preview'}
                    className="w-24 h-24 object-contain drop-shadow-xl"
                    style={{ opacity: (draft.opacity ?? 95) / 100 }}
                  />
                  <span className="text-[11px] text-slate-300 bg-black/50 px-2.5 py-1 rounded-lg">
                    {hasAnimationAsset ? 'Tap Play to test live animation & sound' : 'Thumbnail preview (static gift)'}
                  </span>
                </div>
              ) : (
                <div className="text-center space-y-1 z-10">
                  <Sparkles className="w-7 h-7 text-amber-400/70 mx-auto" />
                  <p className="text-xs text-slate-400">Upload PNG thumbnail or WebM/SVG/MP4 animation</p>
                </div>
              )}

              {/* Live Telemetry Overlay */}
              <div className="absolute top-2 left-2.5 px-2 py-1 rounded-md bg-black/65 text-[10px] text-slate-200 tabular-nums pointer-events-none z-20">
                Opacity {draft.opacity ?? 95}% · Vol {draft.volume ?? 100}% · {((draft.durationMs || 5000) / 1000).toFixed(1)}s
              </div>
            </div>
          </div>

          {/* BASIC GIFT DETAILS */}
          <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-3">
            <div className="grid grid-cols-1 gap-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Gift Name</label>
                <input
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Royal Phoenix"
                  className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-amber-500/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Category</label>
                  <select
                    value={draft.category}
                    onChange={(e) => setDraft((p) => ({ ...p, category: e.target.value }))}
                    className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-amber-500/50"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.icon} {cat.name}
                      </option>
                    ))}
                    {!categories.some((c) => c.name === draft.category) && (
                      <option value={draft.category}>{draft.category}</option>
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Coin Price</label>
                  <input
                    type="number"
                    min={1}
                    max={100000000}
                    value={draft.coins}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, coins: Math.max(1, Number(e.target.value) || 1) }))
                    }
                    className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums focus:outline-none focus:border-amber-500/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Display Order</label>
                  <input
                    type="number"
                    min={0}
                    max={10000}
                    value={draft.displayOrder ?? 50}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        displayOrder: Math.max(0, Number(e.target.value) || 0),
                        priority: Math.min(100, Math.max(1, Number(e.target.value) || 50)),
                      }))
                    }
                    className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums focus:outline-none focus:border-amber-500/50"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Status</label>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((p) => {
                        const nextPub = p.status !== 'published';
                        return {
                          ...p,
                          status: nextPub ? 'published' : 'disabled',
                          isActive: nextPub,
                          show: nextPub,
                        };
                      })
                    }
                    className={`w-full h-11 px-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition ${
                      draft.status === 'published'
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                        : 'bg-slate-800/80 border-white/10 text-slate-400'
                    }`}
                  >
                    <span>{draft.status === 'published' ? 'Active (Live)' : 'Inactive (Hidden)'}</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* MEDIA UPLOADS: PNG THUMBNAIL + WEBM / SVG / MP4 ANIMATION */}
          <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-4">
            {/* Thumbnail Row */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-white">Gift Thumbnail (PNG / SVG)</label>
                {draft.thumbnailUrl && (
                  <button
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, thumbnailUrl: '', previewImageUrl: '' }))}
                    className="text-[11px] text-rose-400"
                  >
                    Clear
                  </button>
                )}
              </div>
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-xl bg-[#0B0E14] border border-white/[0.08] flex items-center justify-center shrink-0 overflow-hidden">
                  {draft.thumbnailUrl ? (
                    <img src={draft.thumbnailUrl} alt="Thumbnail" className="w-full h-full object-contain p-1" />
                  ) : (
                    <span className="text-2xl">{draft.icon || '🎁'}</span>
                  )}
                </div>
                <div className="flex-1 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => thumbInputRef.current?.click()}
                    disabled={thumbUploadPct !== null}
                    className="flex-1 h-11 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    {thumbUploadPct !== null ? `${thumbUploadPct}%` : 'Upload PNG'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPickerTarget('thumbnail')}
                    className="h-11 px-3 rounded-xl bg-white/[0.06] text-slate-200 text-xs font-medium flex items-center gap-1.5"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                    Library
                  </button>
                </div>
              </div>
              {thumbUploadPct !== null && (
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-amber-400 transition-all" style={{ width: `${thumbUploadPct}%` }} />
                </div>
              )}
            </div>

            {/* Animation File Row */}
            <div className="space-y-2 pt-2 border-t border-white/[0.06]">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-white">
                  Animation File (WebM / SVG / Animated SVG / MP4 / PNG)
                </label>
                {hasAnimationAsset && (
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewPlaying(false);
                      setDraft((p) => ({
                        ...p,
                        giftKind: 'static',
                        animationUrl: '',
                        optimizedFileUrl: '',
                        originalFileUrl: '',
                      }));
                    }}
                    className="text-[11px] text-rose-400"
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => animInputRef.current?.click()}
                  disabled={animUploadPct !== null}
                  className="flex-1 h-11 rounded-xl bg-violet-500/20 border border-violet-500/35 text-violet-200 text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {animUploadPct !== null ? `Uploading ${animUploadPct}%` : 'Upload WebM / SVG / MP4'}
                </button>
                <button
                  type="button"
                  onClick={() => setPickerTarget('animation')}
                  className="h-11 px-3 rounded-xl bg-white/[0.06] text-slate-200 text-xs font-medium flex items-center gap-1.5"
                >
                  <FolderOpen className="w-3.5 h-3.5" />
                  Library
                </button>
              </div>
              {animUploadPct !== null && (
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-violet-400 transition-all" style={{ width: `${animUploadPct}%` }} />
                </div>
              )}
              {hasAnimationAsset && (
                <p className="text-[11px] text-emerald-300/90 truncate font-mono">
                  {draft.format.toUpperCase()} · {activeAnimUrl}
                </p>
              )}
            </div>
          </div>

          {/* OPACITY, VOLUME, DURATION & DISPLAY MODE CONTROLS */}
          <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-4">
            {/* Opacity Slider (0% - 100%) */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-white">Animation Opacity</span>
                <span className="font-semibold text-amber-400 tabular-nums">{draft.opacity ?? 95}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={draft.opacity ?? 95}
                onChange={(e) => setDraft((p) => ({ ...p, opacity: Number(e.target.value) }))}
                className="w-full accent-amber-500 h-2 bg-white/10 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 tabular-nums">
                <span>0% (Invisible)</span>
                <span>50%</span>
                <span>100% (Full Solid)</span>
              </div>
            </div>

            {/* Volume Slider (0% - 100%) */}
            <div className="space-y-1.5 pt-2 border-t border-white/[0.06]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-white">Animation Audio Volume</span>
                <span className="font-semibold text-emerald-400 tabular-nums">
                  {(draft.volume ?? 100) === 0 ? '0% (Muted)' : `${draft.volume ?? 100}%`}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={draft.volume ?? 100}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setDraft((p) => ({ ...p, volume: v, enableSound: v > 0 }));
                }}
                className="w-full accent-emerald-500 h-2 bg-white/10 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 tabular-nums">
                <span>0% (Muted)</span>
                <span>50%</span>
                <span>100% (Full Audio)</span>
              </div>
            </div>

            {/* Duration & Display Mode */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/[0.06]">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Duration (seconds)</label>
                <input
                  type="number"
                  min={1.5}
                  max={60}
                  step={0.5}
                  value={Number(((draft.durationMs || 5000) / 1000).toFixed(1))}
                  onChange={(e) => {
                    const sec = Math.min(60, Math.max(1.5, Number(e.target.value) || 4));
                    setDraft((p) => ({ ...p, durationMs: Math.round(sec * 1000) }));
                  }}
                  className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums focus:outline-none focus:border-amber-500/50"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Overlay Layer Mode</label>
                <select
                  value={draft.displayMode}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, displayMode: e.target.value as GiftDisplayMode }))
                  }
                  className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-amber-500/50"
                >
                  <option value="transparent">Transparent Floating</option>
                  <option value="semi_transparent">Semi-Transparent</option>
                  <option value="overlay_background">Behind Seats Overlay</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer Actions */}
        <div className="px-4 py-3 bg-[#131822] border-t border-white/[0.08] flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="h-12 px-5 rounded-xl bg-white/[0.06] text-slate-300 text-sm font-medium"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={saving || thumbUploadPct !== null || animUploadPct !== null}
            onClick={() => void handleSave()}
            className="flex-1 h-12 rounded-xl bg-amber-500 text-slate-950 text-sm font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Publishing...' : isEditing ? 'Save Changes Live' : 'Publish New Gift'}
          </button>
        </div>
      </div>

      {/* Media Library Picker Overlay */}
      {pickerTarget && (
        <div className="fixed inset-0 z-[145] bg-black/90 flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-hidden">
          <div className="w-full max-w-lg h-[88dvh] max-h-[88dvh] min-h-0 bg-[#0B0E14] border border-white/10 rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden">
            <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] p-4 pb-8">
              <MediaLibraryModule
                usedUrls={usedUrls}
                pickerMode={true}
                filterKind={pickerTarget}
                onSelectAsset={handlePickedAsset}
                onClosePicker={() => setPickerTarget(null)}
                onToast={onToast}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
