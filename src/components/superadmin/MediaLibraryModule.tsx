import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Upload,
  Search,
  Trash2,
  RefreshCw,
  Eye,
  Check,
  X,
  Film,
  Image as ImageIcon,
  Sparkles,
  FileCode2,
  Copy,
  AlertTriangle,
  HardDrive,
} from 'lucide-react';
import {
  SuperAdminMediaAsset,
  cleanupUnusedSuperAdminMedia,
  deleteSuperAdminMedia,
  formatBytesCompact,
  listSuperAdminMedia,
  replaceSuperAdminMedia,
  uploadSuperAdminMedia,
} from '../../services/superAdminService';
import { ResolvedMediaImg, ResolvedMediaVideo } from '../common/ResolvedMedia';

interface MediaLibraryModuleProps {
  /** All URLs currently referenced across gifts, banners, frames, entry effects, store items */
  usedUrls: Set<string>;
  /** Optional picker mode when opened from Gift Editor / Banners / Frames / Entry Effects */
  pickerMode?: boolean;
  filterKind?: 'all' | 'thumbnail' | 'animation';
  onSelectAsset?: (asset: SuperAdminMediaAsset) => void;
  onClosePicker?: () => void;
  onToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

type FormatFilter = 'all' | 'png' | 'webm' | 'svg' | 'mp4' | 'unused';

export const MediaLibraryModule: React.FC<MediaLibraryModuleProps> = ({
  usedUrls,
  pickerMode = false,
  filterKind = 'all',
  onSelectAsset,
  onClosePicker,
  onToast,
}) => {
  const [assets, setAssets] = useState<SuperAdminMediaAsset[]>([]);
  const [totalBytes, setTotalBytes] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>(
    filterKind === 'thumbnail' ? 'png' : 'all'
  );
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploadingLabel, setUploadingLabel] = useState('');
  const [previewAsset, setPreviewAsset] = useState<SuperAdminMediaAsset | null>(null);
  const [replacingId, setReplacingId] = useState<string | null>(null);
  const [confirmDeleteAsset, setConfirmDeleteAsset] = useState<SuperAdminMediaAsset | null>(null);
  const [confirmCleanup, setConfirmCleanup] = useState(false);
  const [busyAction, setBusyAction] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const replaceInputRef = useRef<HTMLInputElement | null>(null);

  const loadAssets = async () => {
    setLoading(true);
    try {
      const res = await listSuperAdminMedia();
      setAssets(res.assets);
      setTotalBytes(res.totalBytes);
    } catch (err: any) {
      onToast(err?.message || 'Unable to load Media Library', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadAssets();
  }, []);

  const isAssetUsed = (asset: SuperAdminMediaAsset): boolean => {
    const clean = String(asset.url || '').split('?')[0];
    return usedUrls.has(asset.url) || usedUrls.has(clean);
  };

  const unusedManagedAssets = useMemo(
    () => assets.filter((a) => a.managed && !isAssetUsed(a)),
    [assets, usedUrls]
  );

  const filteredAssets = useMemo(() => {
    const q = search.trim().toLowerCase();
    return assets.filter((asset) => {
      if (filterKind === 'thumbnail' && !['png', 'webp', 'jpg', 'svg', 'svg_animated'].includes(asset.format)) {
        return false;
      }
      if (
        filterKind === 'animation' &&
        !['webm', 'svg', 'svg_animated', 'mp4', 'png', 'gif'].includes(asset.format)
      ) {
        return false;
      }
      if (formatFilter === 'unused') {
        if (!asset.managed || isAssetUsed(asset)) return false;
      } else if (formatFilter === 'svg') {
        if (asset.format !== 'svg' && asset.format !== 'svg_animated') return false;
      } else if (formatFilter !== 'all') {
        if (asset.baseFormat !== formatFilter && asset.format !== formatFilter) return false;
      }
      if (q) {
        const hay = `${asset.label} ${asset.originalName} ${asset.format} ${asset.purpose}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [assets, search, formatFilter, filterKind, usedUrls]);

  const handleUploadFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const fileList = Array.from(files);
    e.target.value = '';

    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      setUploadingLabel(`${file.name} (${i + 1}/${fileList.length})`);
      setUploadProgress(5);
      try {
        const res = await uploadSuperAdminMedia(
          file,
          { purpose: filterKind === 'thumbnail' ? 'thumbnail' : 'general', label: file.name },
          (pct) => setUploadProgress(pct)
        );
        onToast(
          `Uploaded ${file.name} (${res.format.toUpperCase()})`,
          'success'
        );
        if (pickerMode && onSelectAsset && fileList.length === 1) {
          onSelectAsset(res.asset);
        }
      } catch (err: any) {
        onToast(err?.message || `Failed to upload ${file.name}`, 'error');
      }
    }
    setUploadProgress(null);
    setUploadingLabel('');
    await loadAssets();
  };

  const handleReplaceTrigger = (asset: SuperAdminMediaAsset) => {
    if (!asset.managed) {
      onToast('Legacy assets are read-only here. Upload a new asset instead.', 'info');
      return;
    }
    setReplacingId(asset.id);
    replaceInputRef.current?.click();
  };

  const handleReplaceFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !replacingId) return;
    setUploadingLabel(`Replacing with ${file.name}...`);
    setUploadProgress(10);
    try {
      await replaceSuperAdminMedia(replacingId, file, (pct) => setUploadProgress(pct));
      onToast('Media asset replaced successfully.', 'success');
      await loadAssets();
    } catch (err: any) {
      onToast(err?.message || 'Failed to replace media file', 'error');
    } finally {
      setReplacingId(null);
      setUploadProgress(null);
      setUploadingLabel('');
    }
  };

  const handleDeleteAsset = async () => {
    if (!confirmDeleteAsset) return;
    setBusyAction(true);
    try {
      await deleteSuperAdminMedia(confirmDeleteAsset.id);
      onToast(`Deleted ${confirmDeleteAsset.label}`, 'success');
      setConfirmDeleteAsset(null);
      await loadAssets();
    } catch (err: any) {
      onToast(err?.message || 'Failed to delete asset', 'error');
    } finally {
      setBusyAction(false);
    }
  };

  const handleCleanupUnused = async () => {
    setBusyAction(true);
    try {
      const res = await cleanupUnusedSuperAdminMedia(Array.from(usedUrls));
      onToast(
        res.deletedCount > 0
          ? `Cleaned ${res.deletedCount} unused file(s), freed ${formatBytesCompact(res.freedBytes)}.`
          : 'No unused managed media files found.',
        'success'
      );
      setConfirmCleanup(false);
      await loadAssets();
    } catch (err: any) {
      onToast(err?.message || 'Cleanup failed', 'error');
    } finally {
      setBusyAction(false);
    }
  };

  const copyAssetUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      onToast('Asset URL copied.', 'info');
    } catch {
      onToast(url, 'info');
    }
  };

  const formatLabel = (fmt: string) => {
    if (fmt === 'svg_animated') return 'ANIM SVG';
    return fmt.toUpperCase();
  };

  return (
    <div className="space-y-4">
      {/* Hidden File Inputs */}
      <input
        ref={fileInputRef}
        type="file"
        multiple={!pickerMode}
        accept=".png,.webm,.svg,.mp4,.webp,.jpg,.jpeg,.gif,image/png,video/webm,image/svg+xml,video/mp4"
        onChange={handleUploadFiles}
        className="hidden"
      />
      <input
        ref={replaceInputRef}
        type="file"
        accept=".png,.webm,.svg,.mp4,.webp,.jpg,.jpeg,.gif"
        onChange={handleReplaceFile}
        className="hidden"
      />

      {/* Top Action & Stats Bar */}
      <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-white">
              {pickerMode ? 'Select or Upload Media Asset' : 'Centralized Media Library'}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5 tabular-nums">
              {assets.length} files · {formatBytesCompact(totalBytes)} · PNG, WebM, SVG, Animated SVG, MP4
            </p>
          </div>
          <div className="flex items-center gap-2">
            {pickerMode && onClosePicker && (
              <button
                type="button"
                onClick={onClosePicker}
                className="h-11 px-3 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-medium active:scale-95 transition"
              >
                Close
              </button>
            )}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploadProgress !== null}
              className="h-11 px-4 rounded-xl bg-amber-500 text-slate-950 font-semibold text-xs flex items-center gap-1.5 active:scale-95 transition disabled:opacity-50"
            >
              <Upload className="w-4 h-4" />
              Upload
            </button>
          </div>
        </div>

        {/* Upload Progress Bar */}
        {uploadProgress !== null && (
          <div className="bg-[#0B0E14] border border-amber-500/30 rounded-xl p-3 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-amber-300 truncate">{uploadingLabel}</span>
              <span className="text-white font-semibold tabular-nums">{uploadProgress}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-amber-400 transition-all duration-150"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Search & Cleanup Row */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search filename or format..."
              className="w-full h-11 pl-9 pr-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
            />
          </div>
          <button
            type="button"
            onClick={() => void loadAssets()}
            aria-label="Refresh media library"
            className="h-11 w-11 rounded-xl bg-[#0B0E14] border border-white/[0.08] flex items-center justify-center text-slate-300 active:scale-95 transition"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          {!pickerMode && unusedManagedAssets.length > 0 && (
            <button
              type="button"
              onClick={() => setConfirmCleanup(true)}
              className="h-11 px-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-medium flex items-center gap-1.5 active:scale-95 transition whitespace-nowrap"
            >
              <HardDrive className="w-3.5 h-3.5" />
              Clean ({unusedManagedAssets.length})
            </button>
          )}
        </div>

        {/* Format Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'png', label: 'PNG' },
              { id: 'webm', label: 'WebM' },
              { id: 'svg', label: 'SVG / Anim' },
              { id: 'mp4', label: 'MP4' },
              ...(!pickerMode ? [{ id: 'unused', label: `Unused (${unusedManagedAssets.length})` }] : []),
            ] as { id: FormatFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFormatFilter(tab.id)}
              className={`h-9 px-3 rounded-lg text-xs font-medium whitespace-nowrap transition ${
                formatFilter === tab.id
                  ? 'bg-amber-500 text-slate-950 font-semibold'
                  : 'bg-[#0B0E14] text-slate-300 border border-white/[0.07]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Asset Grid */}
      {loading ? (
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-44 rounded-2xl bg-[#131822] border border-white/[0.06] animate-pulse" />
          ))}
        </div>
      ) : filteredAssets.length === 0 ? (
        <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-8 text-center space-y-2">
          <ImageIcon className="w-8 h-8 text-slate-500 mx-auto" />
          <p className="text-sm font-medium text-slate-200">No matching media files</p>
          <p className="text-xs text-slate-400">
            Upload PNG thumbnails, transparent WebM, SVG / Animated SVG, or MP4 animations.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {filteredAssets.map((asset) => {
            const used = isAssetUsed(asset);
            const isVideo = asset.baseFormat === 'webm' || asset.baseFormat === 'mp4';
            return (
              <div
                key={asset.id}
                className="bg-[#131822] border border-white/[0.08] rounded-2xl overflow-hidden flex flex-col"
              >
                {/* Visual Preview Tile */}
                <div
                  onClick={() =>
                    pickerMode && onSelectAsset ? onSelectAsset(asset) : setPreviewAsset(asset)
                  }
                  className="relative h-28 bg-[#0B0E14] flex items-center justify-center overflow-hidden cursor-pointer"
                >
                  {isVideo ? (
                    <ResolvedMediaVideo
                      src={asset.url}
                      muted
                      loop
                      playsInline
                      autoPlay
                      className="w-full h-full object-contain"
                      fallback={<Film className="w-6 h-6 text-violet-400/70" />}
                    />
                  ) : (
                    <ResolvedMediaImg
                      src={asset.url}
                      alt={asset.label}
                      loading="lazy"
                      className="w-full h-full object-contain p-2"
                      fallback={<ImageIcon className="w-6 h-6 text-slate-500" />}
                    />
                  )}
                  <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/75 text-[10px] font-semibold text-amber-300 tracking-wide">
                    {formatLabel(asset.format)}
                  </span>
                  <span
                    className={`absolute top-2 right-2 px-1.5 py-0.5 rounded text-[10px] font-medium ${
                      used
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-slate-800/90 text-slate-400'
                    }`}
                  >
                    {used ? 'In Use' : 'Unused'}
                  </span>
                </div>

                {/* Metadata & Actions */}
                <div className="p-2.5 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-white truncate" title={asset.label}>
                      {asset.label}
                    </p>
                    <p className="text-[11px] text-slate-400 tabular-nums mt-0.5">
                      {formatBytesCompact(asset.fileSizeBytes)}
                      {asset.durationSec ? ` · ${asset.durationSec.toFixed(1)}s` : ''}
                    </p>
                  </div>

                  {pickerMode && onSelectAsset ? (
                    <button
                      type="button"
                      onClick={() => onSelectAsset(asset)}
                      className="w-full h-10 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center justify-center gap-1 active:scale-95 transition"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Use Asset
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPreviewAsset(asset)}
                        aria-label="Preview asset"
                        className="flex-1 h-9 rounded-lg bg-white/[0.06] text-slate-200 flex items-center justify-center active:scale-95 transition"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void copyAssetUrl(asset.url)}
                        aria-label="Copy asset URL"
                        className="flex-1 h-9 rounded-lg bg-white/[0.06] text-slate-200 flex items-center justify-center active:scale-95 transition"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      {asset.managed && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleReplaceTrigger(asset)}
                            aria-label="Replace file"
                            className="flex-1 h-9 rounded-lg bg-white/[0.06] text-amber-300 flex items-center justify-center active:scale-95 transition"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteAsset(asset)}
                            aria-label="Delete asset"
                            className="flex-1 h-9 rounded-lg bg-rose-500/15 text-rose-300 flex items-center justify-center active:scale-95 transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Live Preview Modal */}
      {previewAsset && (
        <div className="fixed inset-0 z-[140] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#131822] border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08]">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{previewAsset.label}</p>
                <p className="text-xs text-slate-400 tabular-nums">
                  {formatLabel(previewAsset.format)} · {formatBytesCompact(previewAsset.fileSizeBytes)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewAsset(null)}
                className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="h-72 bg-[#0B0E14] flex items-center justify-center p-4">
              {previewAsset.baseFormat === 'webm' || previewAsset.baseFormat === 'mp4' ? (
                <ResolvedMediaVideo
                  src={previewAsset.url}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="max-h-full max-w-full rounded-lg"
                  fallback={<Film className="w-8 h-8 text-violet-400/70" />}
                />
              ) : (
                <ResolvedMediaImg
                  src={previewAsset.url}
                  alt={previewAsset.label}
                  className="max-h-full max-w-full object-contain"
                  fallback={<ImageIcon className="w-8 h-8 text-slate-500" />}
                />
              )}
            </div>
            <div className="p-4 flex items-center justify-between gap-2 border-t border-white/[0.08]">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                {previewAsset.isAnimatedSvg ? (
                  <Sparkles className="w-4 h-4 text-amber-400" />
                ) : previewAsset.baseFormat === 'svg' ? (
                  <FileCode2 className="w-4 h-4 text-sky-400" />
                ) : previewAsset.kind === 'animation' ? (
                  <Film className="w-4 h-4 text-violet-400" />
                ) : (
                  <ImageIcon className="w-4 h-4 text-emerald-400" />
                )}
                <span>{previewAsset.hasAlpha ? 'Alpha transparency supported' : 'Standard opaque layer'}</span>
              </div>
              <button
                type="button"
                onClick={() => void copyAssetUrl(previewAsset.url)}
                className="h-10 px-3 rounded-xl bg-white/[0.08] text-xs font-medium text-white"
              >
                Copy URL
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Asset Confirm Modal */}
      {confirmDeleteAsset && (
        <div className="fixed inset-0 z-[150] bg-black/80 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#131822] border border-white/10 rounded-2xl p-5 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-white">Delete Media File?</h4>
                <p className="text-xs text-slate-400 mt-1">
                  "{confirmDeleteAsset.label}" will be permanently removed from Super Admin media storage.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteAsset(null)}
                className="h-11 px-4 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={busyAction}
                onClick={() => void handleDeleteAsset()}
                className="h-11 px-4 rounded-xl bg-rose-600 text-white text-xs font-semibold disabled:opacity-50"
              >
                {busyAction ? 'Deleting...' : 'Delete File'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cleanup Unused Confirm Modal */}
      {confirmCleanup && (
        <div className="fixed inset-0 z-[150] bg-black/80 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#131822] border border-white/10 rounded-2xl p-5 space-y-4">
            <div className="flex items-start gap-3">
              <HardDrive className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-white">Clean Up Unused Media?</h4>
                <p className="text-xs text-slate-400 mt-1">
                  This removes {unusedManagedAssets.length} Super Admin media file(s) that are not referenced by any gift, banner, frame, entry effect, or store item.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmCleanup(false)}
                className="h-11 px-4 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={busyAction}
                onClick={() => void handleCleanupUnused()}
                className="h-11 px-4 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold disabled:opacity-50"
              >
                {busyAction ? 'Cleaning...' : 'Clean Up Now'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
