import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Plus,
  Edit3,
  Trash2,
  Save,
  Upload,
  Check,
  X,
  Volume2,
  Sparkles,
  Sliders,
  ToggleLeft,
  ToggleRight,
  Crown,
  ShoppingBag,
  Radio,
  Video,
  Settings2,
  Layers,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';
import type { UnifiedGiftConfig } from '../../types';
import { APP_BUILD_NUMBER, APP_VERSION } from '../../utils/appVersion';
import { DEFAULT_PLAY_STORE_URL } from '../../services/appUpdateService';
import { LevelBadgeIcon } from '../brand/LevelBadgeIcon';
import { ResolvedMediaImg } from '../common/ResolvedMedia';
import {
  DEFAULT_VIP_LEVEL_STEP,
  LEVEL_TIER_GROUPS,
  LevelTierName,
  MAX_LEVEL,
  MAX_VIP_TIER,
  formatCoinsCompact,
  getDefaultLevelCoinsMap,
  getTierGroupForLevel,
} from '../../data/levelData';
import {
  DEFAULT_LEVEL_SYSTEM_SETTINGS,
  SuperAdminAppConfig,
  SuperAdminBadgeItem,
  SuperAdminBannerItem,
  SuperAdminEntryEffect,
  SuperAdminFeatureFlags,
  SuperAdminFrameItem,
  SuperAdminGiftCategory,
  SuperAdminLevelConfig,
  SuperAdminLevelSystemSettings,
  SuperAdminLiveRoomSettings,
  SuperAdminPartyRoomSettings,
  SuperAdminStoreItem,
  SuperAdminVipTier,
  removeSuperAdminDoc,
  saveAppConfig,
  saveFeatureFlags,
  saveLevelSystemSettings,
  saveLiveRoomSettings,
  savePartyRoomSettings,
  saveSuperAdminGift,
  uploadSuperAdminMedia,
  upsertSuperAdminDoc,
} from '../../services/superAdminService';

interface ToastFn {
  (message: string, type?: 'success' | 'error' | 'info'): void;
}

const SwitchRow: React.FC<{
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}> = ({ label, description, checked, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(!checked)}
    className="w-full min-h-[52px] flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl bg-[#0B0E14] border border-white/[0.07] text-left active:scale-[0.99] transition"
  >
    <div className="min-w-0">
      <p className="text-sm font-medium text-white">{label}</p>
      {description && <p className="text-[11px] text-slate-400 mt-0.5">{description}</p>}
    </div>
    {checked ? (
      <ToggleRight className="w-8 h-8 text-emerald-400 shrink-0" />
    ) : (
      <ToggleLeft className="w-8 h-8 text-slate-500 shrink-0" />
    )}
  </button>
);

const ConfirmDeleteDialog: React.FC<{
  title: string;
  detail: string;
  busy?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}> = ({ title, detail, busy, onCancel, onConfirm }) => (
  <div className="fixed inset-0 z-[150] bg-black/80 flex items-center justify-center p-4">
    <div className="w-full max-w-sm bg-[#131822] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
        <div>
          <h4 className="text-sm font-semibold text-white">{title}</h4>
          <p className="text-xs text-slate-400 mt-1">{detail}</p>
        </div>
      </div>
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="h-11 px-4 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-medium"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={onConfirm}
          className="h-11 px-4 rounded-xl bg-rose-600 text-white text-xs font-semibold disabled:opacity-50"
        >
          {busy ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  </div>
);

// ============================================================================
// 1. GIFT CATEGORIES MODULE
// ============================================================================

export const GiftCategoriesModule: React.FC<{
  categories: SuperAdminGiftCategory[];
  onToast: ToastFn;
}> = ({ categories, onToast }) => {
  const [editing, setEditing] = useState<SuperAdminGiftCategory | null>(null);
  const [deleting, setDeleting] = useState<SuperAdminGiftCategory | null>(null);
  const [saving, setSaving] = useState(false);

  const sorted = [...categories].sort((a, b) => (a.displayOrder ?? 50) - (b.displayOrder ?? 50));

  const openNew = () =>
    setEditing({
      id: `cat_${Date.now().toString(36)}`,
      name: '',
      icon: '🎁',
      description: '',
      displayOrder: sorted.length + 1,
      isActive: true,
    });

  const handleSave = async () => {
    if (!editing || !editing.name.trim()) {
      onToast('Category name is required.', 'error');
      return;
    }
    setSaving(true);
    try {
      await upsertSuperAdminDoc('gift_categories', { ...editing, name: editing.name.trim() }, 'gift_categories');
      onToast(`Category "${editing.name}" saved.`, 'success');
      setEditing(null);
    } catch (err: any) {
      onToast(err?.message || 'Failed to save category', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    setSaving(true);
    try {
      await removeSuperAdminDoc('gift_categories', deleting.id, 'gift_categories');
      onToast(`Deleted category "${deleting.name}".`, 'success');
      setDeleting(null);
    } catch (err: any) {
      onToast(err?.message || 'Delete failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-white">Gift Categories</h3>
          <p className="text-xs text-slate-400">Organize gifts shown in Live & Party Room trays.</p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="h-11 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          Add Category
        </button>
      </div>

      <div className="space-y-2">
        {sorted.map((cat) => (
          <div
            key={cat.id}
            className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[#0B0E14] border border-white/[0.08] flex items-center justify-center text-xl shrink-0">
                {cat.icon || '🎁'}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{cat.name}</p>
                <p className="text-xs text-slate-400 tabular-nums">
                  Order #{cat.displayOrder} · {cat.isActive ? 'Active' : 'Hidden'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  void upsertSuperAdminDoc('gift_categories', { ...cat, isActive: !cat.isActive }, 'gift_categories')
                    .then(() => onToast(`Category ${cat.isActive ? 'disabled' : 'enabled'}.`, 'success'))
                    .catch((err: any) => onToast(err?.message || 'Failed to update category', 'error'))
                }
                className={`h-10 px-2.5 rounded-xl text-[11px] font-semibold ${
                  cat.isActive ? 'bg-emerald-500/15 text-emerald-300' : 'bg-white/[0.06] text-slate-400'
                }`}
              >
                {cat.isActive ? 'Active' : 'Off'}
              </button>
              <button
                type="button"
                onClick={() => setEditing(cat)}
                className="w-10 h-10 rounded-xl bg-white/[0.06] text-slate-200 flex items-center justify-center"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setDeleting(cat)}
                className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-300 flex items-center justify-center"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-[140] bg-black/80 flex items-end sm:items-center justify-center overflow-hidden">
          <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 pb-8 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-semibold text-white">Gift Category</h4>
              <button type="button" onClick={() => setEditing(null)} className="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Icon</label>
                <input
                  value={editing.icon}
                  onChange={(e) => setEditing({ ...editing, icon: e.target.value })}
                  className="w-full h-11 px-2 text-center rounded-xl bg-[#0B0E14] border border-white/[0.08] text-lg text-white"
                />
              </div>
              <div className="col-span-3">
                <label className="block text-xs text-slate-400 mb-1">Name</label>
                <input
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  placeholder="e.g. Luxury"
                  className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Display Order</label>
                <input
                  type="number"
                  value={editing.displayOrder}
                  onChange={(e) => setEditing({ ...editing, displayOrder: Number(e.target.value) || 0 })}
                  className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Description</label>
                <input
                  value={editing.description || ''}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  placeholder="Short note"
                  className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white"
                />
              </div>
            </div>
            <SwitchRow
              label="Active in Gift Tray"
              checked={editing.isActive}
              onChange={(v) => setEditing({ ...editing, isActive: v })}
            />
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave()}
              className="w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Category'}
            </button>
          </div>
        </div>
      )}

      {deleting && (
        <ConfirmDeleteDialog
          title="Delete Gift Category?"
          detail={`Remove "${deleting.name}" from Gift Categories? Existing gifts will not be deleted.`}
          busy={saving}
          onCancel={() => setDeleting(null)}
          onConfirm={() => void handleDelete()}
        />
      )}
    </div>
  );
};

// ============================================================================
// 2. GIFT ANIMATIONS QUICK TUNING STUDIO
// ============================================================================

export const GiftAnimationsModule: React.FC<{
  gifts: UnifiedGiftConfig[];
  onOpenGiftEditor: (gift: UnifiedGiftConfig) => void;
  onToast: ToastFn;
}> = ({ gifts, onOpenGiftEditor, onToast }) => {
  const animatedGifts = gifts.filter(
    (g) => Boolean(g.optimizedFileUrl || g.animationUrl || g.originalFileUrl)
  );
  const [localEdits, setLocalEdits] = useState<
    Record<string, { opacity: number; volume: number; durationMs: number }>
  >({});
  const [savingId, setSavingId] = useState<string | null>(null);

  const getVals = (g: UnifiedGiftConfig) =>
    localEdits[g.id] || {
      opacity: g.opacity ?? 95,
      volume: g.volume ?? 100,
      durationMs: g.durationMs ?? 5000,
    };

  const patchLocal = (id: string, base: UnifiedGiftConfig, patch: Partial<{ opacity: number; volume: number; durationMs: number }>) => {
    setLocalEdits((prev) => ({
      ...prev,
      [id]: {
        opacity: prev[id]?.opacity ?? base.opacity ?? 95,
        volume: prev[id]?.volume ?? base.volume ?? 100,
        durationMs: prev[id]?.durationMs ?? base.durationMs ?? 5000,
        ...patch,
      },
    }));
  };

  const handleQuickSave = async (gift: UnifiedGiftConfig) => {
    const vals = getVals(gift);
    setSavingId(gift.id);
    try {
      await saveSuperAdminGift({
        ...gift,
        opacity: vals.opacity,
        volume: vals.volume,
        durationMs: vals.durationMs,
        enableSound: vals.volume > 0,
      });
      onToast(`Animation tuning saved for "${gift.name}".`, 'success');
    } catch (err: any) {
      onToast(err?.message || 'Failed to update animation', 'error');
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-semibold text-white">Gift Animations Control</h3>
        <p className="text-xs text-slate-400">
          Tune live opacity (0–100%), audio volume (0–100%), and duration for all animated gifts.
        </p>
      </div>

      {animatedGifts.length === 0 ? (
        <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-6 text-center text-xs text-slate-400">
          No animated gift assets yet. Add or edit a gift to attach WebM, SVG, Animated SVG, or MP4 animations.
        </div>
      ) : (
        <div className="space-y-3">
          {animatedGifts.map((g) => {
            const vals = getVals(g);
            return (
              <div
                key={g.id}
                className="bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-[#0B0E14] border border-white/[0.08] flex items-center justify-center overflow-hidden shrink-0">
                      {g.thumbnailUrl ? (
                        <ResolvedMediaImg
                          src={g.thumbnailUrl}
                          alt={g.name}
                          className="w-full h-full object-contain p-1"
                          fallback={<Sparkles className="w-5 h-5 text-amber-400" />}
                        />
                      ) : (
                        <Sparkles className="w-5 h-5 text-amber-400" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{g.name}</p>
                      <p className="text-[11px] text-slate-400 tabular-nums">
                        {g.format.toUpperCase()} · {g.coins.toLocaleString()} coins · {(vals.durationMs / 1000).toFixed(1)}s
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenGiftEditor(g)}
                    className="h-10 px-3 rounded-xl bg-white/[0.06] text-xs font-medium text-amber-300 shrink-0"
                  >
                    Preview / File
                  </button>
                </div>

                {/* Quick Sliders */}
                <div className="grid grid-cols-1 gap-2.5 pt-1">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-300 flex items-center gap-1">
                        <Sliders className="w-3 h-3 text-amber-400" /> Opacity
                      </span>
                      <span className="text-amber-300 font-semibold tabular-nums">{vals.opacity}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={vals.opacity}
                      onChange={(e) => patchLocal(g.id, g, { opacity: Number(e.target.value) })}
                      className="w-full accent-amber-500 h-1.5 bg-white/10 rounded-lg"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-300 flex items-center gap-1">
                        <Volume2 className="w-3 h-3 text-emerald-400" /> Volume
                      </span>
                      <span className="text-emerald-300 font-semibold tabular-nums">
                        {vals.volume === 0 ? 'Muted (0%)' : `${vals.volume}%`}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={vals.volume}
                      onChange={(e) => patchLocal(g.id, g, { volume: Number(e.target.value) })}
                      className="w-full accent-emerald-500 h-1.5 bg-white/10 rounded-lg"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>Duration(s):</span>
                    <input
                      type="number"
                      min={1.5}
                      max={60}
                      step={0.5}
                      value={Number((vals.durationMs / 1000).toFixed(1))}
                      onChange={(e) =>
                        patchLocal(g.id, g, {
                          durationMs: Math.round(Math.min(60, Math.max(1.5, Number(e.target.value) || 4)) * 1000),
                        })
                      }
                      className="w-20 h-9 px-2 rounded-lg bg-[#0B0E14] border border-white/[0.08] text-white tabular-nums text-xs"
                    />
                  </div>
                  <button
                    type="button"
                    disabled={savingId === g.id}
                    onClick={() => void handleQuickSave(g)}
                    className="h-10 px-4 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 disabled:opacity-50"
                  >
                    <Save className="w-3.5 h-3.5" />
                    {savingId === g.id ? 'Saving...' : 'Apply Live'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 3. ENTRY EFFECTS MODULE
// ============================================================================

export const EntryEffectsModule: React.FC<{
  items: SuperAdminEntryEffect[];
  onToast: ToastFn;
}> = ({ items, onToast }) => {
  const [editing, setEditing] = useState<SuperAdminEntryEffect | null>(null);
  const [deleting, setDeleting] = useState<SuperAdminEntryEffect | null>(null);
  const [uploadPct, setUploadPct] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const openNew = () =>
    setEditing({
      id: `entry_${Date.now().toString(36)}`,
      name: '',
      description: '',
      animationUrl: '',
      thumbnailUrl: '',
      format: 'webm',
      durationMs: 4500,
      opacity: 95,
      volume: 85,
      coinPrice: 5000,
      minVipLevel: 1,
      displayOrder: items.length + 1,
      isActive: true,
    });

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !editing) return;
    setUploadPct(10);
    try {
      const res = await uploadSuperAdminMedia(
        file,
        { purpose: 'entry_effect', label: editing.name || file.name },
        (p) => setUploadPct(p)
      );
      const fmt = (res.format === 'svg_animated' || res.format === 'svg' || res.format === 'webm' || res.format === 'mp4' || res.format === 'png'
        ? res.format
        : 'webm') as SuperAdminEntryEffect['format'];
      setEditing({ ...editing, animationUrl: res.fileUrl, format: fmt });
      onToast(`Uploaded ${res.format.toUpperCase()} entry effect.`, 'success');
    } catch (err: any) {
      onToast(err?.message || 'Upload failed', 'error');
    } finally {
      setUploadPct(null);
    }
  };

  const handleSave = async () => {
    if (!editing || !editing.name.trim()) {
      onToast('Entry Effect name is required.', 'error');
      return;
    }
    setSaving(true);
    try {
      await upsertSuperAdminDoc('entry_effects', { ...editing, name: editing.name.trim() }, 'entry_effects');
      onToast(`Entry effect "${editing.name}" saved.`, 'success');
      setEditing(null);
    } catch (err: any) {
      onToast(err?.message || 'Failed to save entry effect', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-white">Entry Effects</h3>
          <p className="text-xs text-slate-400">VIP & custom room entrance animations (WebM / SVG / MP4).</p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="h-11 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Add Effect
        </button>
      </div>

      {items.length === 0 ? (
        <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-6 text-center text-xs text-slate-400">
          No custom entry effects created yet. Tap "Add Effect" to publish one live.
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{item.name}</p>
                <p className="text-xs text-slate-400 tabular-nums">
                  {item.format.toUpperCase()} · {item.coinPrice.toLocaleString()} coins · VIP {item.minVipLevel}+ · Opacity {item.opacity}% · Vol {item.volume}%
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    void upsertSuperAdminDoc('entry_effects', { ...item, isActive: !item.isActive }, 'entry_effects')
                      .then(() => onToast(`Entry effect ${item.isActive ? 'disabled' : 'enabled'}.`, 'success'))
                      .catch((err: any) => onToast(err?.message || 'Failed to update entry effect', 'error'))
                  }
                  className={`h-9 px-2.5 rounded-lg text-[11px] font-semibold ${
                    item.isActive ? 'bg-emerald-500/15 text-emerald-300' : 'bg-white/[0.06] text-slate-400'
                  }`}
                >
                  {item.isActive ? 'Live' : 'Off'}
                </button>
                <button type="button" onClick={() => setEditing(item)} className="w-9 h-9 rounded-lg bg-white/[0.06] text-slate-200 flex items-center justify-center">
                  <Edit3 className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => setDeleting(item)} className="w-9 h-9 rounded-lg bg-rose-500/15 text-rose-300 flex items-center justify-center">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-[140] bg-black/80 flex items-end sm:items-center justify-center overflow-hidden">
          <input ref={fileRef} type="file" accept=".webm,.svg,.mp4,.png" onChange={handleUpload} className="hidden" />
          <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 pb-8 space-y-3.5">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-semibold text-white">Entry Effect</h4>
              <button type="button" onClick={() => setEditing(null)} className="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Name</label>
              <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} placeholder="Golden Dragon Ride" className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white" />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Coin Price</label>
                <input type="number" min={0} value={editing.coinPrice} onChange={(e) => setEditing({ ...editing, coinPrice: Math.max(0, Number(e.target.value) || 0) })} className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Min VIP Level</label>
                <input type="number" min={0} max={12} value={editing.minVipLevel} onChange={(e) => setEditing({ ...editing, minVipLevel: Math.max(0, Number(e.target.value) || 0) })} className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs text-slate-400">Animation Asset (WebM / SVG / MP4 / PNG)</label>
              <button type="button" onClick={() => fileRef.current?.click()} className="w-full h-11 rounded-xl bg-violet-500/20 border border-violet-500/35 text-violet-200 text-xs font-semibold flex items-center justify-center gap-1.5">
                <Upload className="w-4 h-4" />
                {uploadPct !== null ? `Uploading ${uploadPct}%` : editing.animationUrl ? 'Replace Animation File' : 'Upload Animation File'}
              </button>
              {editing.animationUrl && <p className="text-[11px] text-emerald-300 font-mono truncate">{editing.animationUrl}</p>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-[11px] text-slate-300 mb-1"><span>Opacity</span><span>{editing.opacity}%</span></div>
                <input type="range" min={0} max={100} value={editing.opacity} onChange={(e) => setEditing({ ...editing, opacity: Number(e.target.value) })} className="w-full accent-amber-500" />
              </div>
              <div>
                <div className="flex justify-between text-[11px] text-slate-300 mb-1"><span>Volume</span><span>{editing.volume}%</span></div>
                <input type="range" min={0} max={100} value={editing.volume} onChange={(e) => setEditing({ ...editing, volume: Number(e.target.value) })} className="w-full accent-emerald-500" />
              </div>
            </div>
            <SwitchRow label="Active" checked={editing.isActive} onChange={(v) => setEditing({ ...editing, isActive: v })} />
            <button type="button" disabled={saving} onClick={() => void handleSave()} className="w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm disabled:opacity-50">
              {saving ? 'Saving...' : 'Save Entry Effect'}
            </button>
          </div>
        </div>
      )}

      {deleting && (
        <ConfirmDeleteDialog
          title="Delete Entry Effect?"
          detail={`Delete "${deleting.name}" permanently?`}
          busy={saving}
          onCancel={() => setDeleting(null)}
          onConfirm={async () => {
            setSaving(true);
            try {
              await removeSuperAdminDoc('entry_effects', deleting.id, 'entry_effects');
              onToast('Entry effect deleted.', 'success');
              setDeleting(null);
            } catch (err: any) {
              onToast(err?.message || 'Failed to delete entry effect', 'error');
            } finally {
              setSaving(false);
            }
          }}
        />
      )}
    </div>
  );
};

// ============================================================================
// 4. FRAMES & DECORATIONS MODULE
// ============================================================================

export const FramesModule: React.FC<{
  items: SuperAdminFrameItem[];
  onToast: ToastFn;
}> = ({ items, onToast }) => {
  const [editing, setEditing] = useState<SuperAdminFrameItem | null>(null);
  const [deleting, setDeleting] = useState<SuperAdminFrameItem | null>(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const openNew = () =>
    setEditing({
      id: `frame_${Date.now().toString(36)}`,
      name: '',
      category: 'avatar_frame',
      imageUrl: '',
      coinPrice: 2000,
      durationDays: 30,
      minVipLevel: 0,
      displayOrder: items.length + 1,
      isActive: true,
    });

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !editing) return;
    try {
      const res = await uploadSuperAdminMedia(file, { purpose: 'frame', label: editing.name || file.name });
      setEditing({ ...editing, imageUrl: res.fileUrl });
      onToast('Frame artwork uploaded.', 'success');
    } catch (err: any) {
      onToast(err?.message || 'Upload failed', 'error');
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-white">Frames & Decorations</h3>
          <p className="text-xs text-slate-400">Avatar frames, seat rings, chat bubbles, and profile themes.</p>
        </div>
        <button type="button" onClick={openNew} className="h-11 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Add Frame
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2.5">
        {items.map((f) => (
          <div key={f.id} className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-xl bg-[#0B0E14] border border-white/[0.08] flex items-center justify-center overflow-hidden shrink-0">
                {f.imageUrl ? (
                  <ResolvedMediaImg
                    src={f.imageUrl}
                    alt={f.name}
                    className="w-full h-full object-contain p-1"
                    fallback={<Crown className="w-5 h-5 text-amber-400" />}
                  />
                ) : (
                  <Crown className="w-5 h-5 text-amber-400" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{f.name}</p>
                <p className="text-xs text-slate-400 tabular-nums">
                  {f.category.replace('_', ' ')} · {f.coinPrice.toLocaleString()} coins · {f.durationDays}d
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  void upsertSuperAdminDoc('vip_frames', { ...f, isActive: !f.isActive }, 'frames')
                    .then(() => onToast(`Frame ${f.isActive ? 'disabled' : 'enabled'}.`, 'success'))
                    .catch((err: any) => onToast(err?.message || 'Failed to update frame', 'error'))
                }
                className={`h-9 px-2.5 rounded-lg text-[11px] font-semibold ${f.isActive ? 'bg-emerald-500/15 text-emerald-300' : 'bg-white/[0.06] text-slate-400'}`}
              >
                {f.isActive ? 'Live' : 'Off'}
              </button>
              <button type="button" onClick={() => setEditing(f)} className="w-9 h-9 rounded-lg bg-white/[0.06] text-slate-200 flex items-center justify-center">
                <Edit3 className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => setDeleting(f)} className="w-9 h-9 rounded-lg bg-rose-500/15 text-rose-300 flex items-center justify-center">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-6 text-center text-xs text-slate-400">
            No custom frames saved yet. Add PNG or Animated SVG frames above.
          </div>
        )}
      </div>

      {editing && (
        <div className="fixed inset-0 z-[140] bg-black/80 flex items-end sm:items-center justify-center overflow-hidden">
          <input ref={fileRef} type="file" accept=".png,.svg,.webm,.webp" onChange={handleUpload} className="hidden" />
          <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 pb-8 space-y-3.5">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-semibold text-white">Frame / Decoration</h4>
              <button type="button" onClick={() => setEditing(null)} className="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300"><X className="w-4 h-4" /></button>
            </div>
            <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} placeholder="Frame Name (e.g. Royal Gold Halo)" className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white" />
            <select value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value as SuperAdminFrameItem['category'] })} className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white">
              <option value="avatar_frame">Avatar Frame</option>
              <option value="seat_decoration">Seat Decoration</option>
              <option value="chat_bubble">Chat Bubble</option>
              <option value="profile_theme">Profile Theme</option>
            </select>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Coin Price</label>
                <input type="number" min={0} value={editing.coinPrice} onChange={(e) => setEditing({ ...editing, coinPrice: Math.max(0, Number(e.target.value) || 0) })} className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Validity (Days)</label>
                <input type="number" min={1} value={editing.durationDays} onChange={(e) => setEditing({ ...editing, durationDays: Math.max(1, Number(e.target.value) || 7) })} className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums" />
              </div>
            </div>
            <button type="button" onClick={() => fileRef.current?.click()} className="w-full h-11 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-semibold flex items-center justify-center gap-1.5">
              <Upload className="w-4 h-4" /> {editing.imageUrl ? 'Replace Frame PNG/SVG' : 'Upload Frame PNG/SVG'}
            </button>
            <SwitchRow label="Active" checked={editing.isActive} onChange={(v) => setEditing({ ...editing, isActive: v })} />
            <button
              type="button"
              disabled={saving}
              onClick={async () => {
                if (!editing.name.trim()) return onToast('Frame name required.', 'error');
                setSaving(true);
                try {
                  await upsertSuperAdminDoc('vip_frames', { ...editing, name: editing.name.trim() }, 'frames');
                  onToast('Frame saved live.', 'success');
                  setEditing(null);
                } catch (err: any) {
                  onToast(err?.message || 'Failed to save frame', 'error');
                } finally {
                  setSaving(false);
                }
              }}
              className="w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm"
            >
              {saving ? 'Saving...' : 'Save Frame'}
            </button>
          </div>
        </div>
      )}

      {deleting && (
        <ConfirmDeleteDialog
          title="Delete Frame?"
          detail={`Delete "${deleting.name}" permanently?`}
          busy={saving}
          onCancel={() => setDeleting(null)}
          onConfirm={async () => {
            setSaving(true);
            try {
              await removeSuperAdminDoc('vip_frames', deleting.id, 'frames');
              onToast('Frame deleted.', 'success');
              setDeleting(null);
            } catch (err: any) {
              onToast(err?.message || 'Failed to delete frame', 'error');
            } finally {
              setSaving(false);
            }
          }}
        />
      )}
    </div>
  );
};

// ============================================================================
// 5. BADGES & LEVELS MODULE (LEVEL 0–50 LIVE COIN EDITOR + CUSTOM BADGES)
// ============================================================================

const LEVEL_NUMBERS_0_TO_50 = Array.from({ length: MAX_LEVEL + 1 }, (_, i) => i);

export const BadgesLevelsModule: React.FC<{
  badges: SuperAdminBadgeItem[];
  levels: SuperAdminLevelConfig[];
  levelSystemSettings: SuperAdminLevelSystemSettings;
  onToast: ToastFn;
}> = ({ badges, levelSystemSettings, onToast }) => {
  const [subTab, setSubTab] = useState<'levels' | 'badges'>('levels');
  const [editBadge, setEditBadge] = useState<SuperAdminBadgeItem | null>(null);
  const [saving, setSaving] = useState(false);

  // Live 0–50 Level System draft state
  const [tierFilter, setTierFilter] = useState<'ALL' | LevelTierName>('ALL');
  const [draftVipStep, setDraftVipStep] = useState<number>(
    levelSystemSettings?.vipLevelStep || DEFAULT_VIP_LEVEL_STEP
  );
  const [draftCoins, setDraftCoins] = useState<Record<string, string>>(() => {
    const defaults = getDefaultLevelCoinsMap();
    const initial: Record<string, string> = {};
    for (let lv = 0; lv <= MAX_LEVEL; lv++) {
      const k = String(lv);
      const val = levelSystemSettings?.levelCoins?.[k] ?? defaults[k] ?? 0;
      initial[k] = String(val);
    }
    return initial;
  });
  const [savingLevels, setSavingLevels] = useState(false);

  // Sync draft when Firestore settings change remotely
  useEffect(() => {
    const defaults = getDefaultLevelCoinsMap();
    setDraftVipStep(levelSystemSettings?.vipLevelStep || DEFAULT_VIP_LEVEL_STEP);
    const next: Record<string, string> = {};
    for (let lv = 0; lv <= MAX_LEVEL; lv++) {
      const k = String(lv);
      const val = levelSystemSettings?.levelCoins?.[k] ?? defaults[k] ?? 0;
      next[k] = String(val);
    }
    setDraftCoins(next);
  }, [levelSystemSettings]);

  const savedCoinsRef = useMemo(() => {
    const defaults = getDefaultLevelCoinsMap();
    const map: Record<string, number> = {};
    for (let lv = 0; lv <= MAX_LEVEL; lv++) {
      const k = String(lv);
      map[k] = Number(levelSystemSettings?.levelCoins?.[k] ?? defaults[k] ?? 0);
    }
    return map;
  }, [levelSystemSettings]);

  const dirtyCount = useMemo(() => {
    let count = 0;
    const savedStep = levelSystemSettings?.vipLevelStep || DEFAULT_VIP_LEVEL_STEP;
    if (draftVipStep !== savedStep) count++;
    for (let lv = 1; lv <= MAX_LEVEL; lv++) {
      const k = String(lv);
      const parsed = Math.max(0, Math.floor(Number(draftCoins[k] || 0)));
      if (parsed !== savedCoinsRef[k]) count++;
    }
    return count;
  }, [draftCoins, draftVipStep, levelSystemSettings?.vipLevelStep, savedCoinsRef]);

  const filteredLevelNumbers = useMemo(() => {
    if (tierFilter === 'ALL') return LEVEL_NUMBERS_0_TO_50;
    return LEVEL_NUMBERS_0_TO_50.filter((lv) => getTierGroupForLevel(lv).name === tierFilter);
  }, [tierFilter]);

  const handleSaveLevelSystem = async () => {
    setSavingLevels(true);
    try {
      const nextCoins: Record<string, number> = { '0': 0 };
      for (let lv = 1; lv <= MAX_LEVEL; lv++) {
        const k = String(lv);
        const parsed = Math.floor(Number(draftCoins[k]));
        if (!Number.isFinite(parsed) || parsed < 0) {
          onToast(`Invalid coin value at Level ${lv}.`, 'error');
          setSavingLevels(false);
          return;
        }
        nextCoins[k] = parsed;
      }
      const safeStep = Math.max(1, Math.min(10, Math.floor(draftVipStep || DEFAULT_VIP_LEVEL_STEP)));
      await saveLevelSystemSettings({
        maxLevel: MAX_LEVEL,
        vipLevelStep: safeStep,
        levelCoins: nextCoins,
      });
      onToast('Level 0–50 coin thresholds & VIP steps published live!', 'success');
    } catch (err: any) {
      onToast(err?.message || 'Failed to save Level System settings', 'error');
    } finally {
      setSavingLevels(false);
    }
  };

  const handleResetOfficialChart = () => {
    const defaults = DEFAULT_LEVEL_SYSTEM_SETTINGS.levelCoins;
    setDraftVipStep(DEFAULT_LEVEL_SYSTEM_SETTINGS.vipLevelStep);
    const next: Record<string, string> = {};
    for (let lv = 0; lv <= MAX_LEVEL; lv++) {
      next[String(lv)] = String(defaults[String(lv)] ?? 0);
    }
    setDraftCoins(next);
    onToast('Loaded Official 0–50 Chart into editor. Tap "Save All Live" to apply.', 'info');
  };

  return (
    <div className="space-y-3">
      {/* Sub-tab header */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 bg-[#131822] p-1 rounded-xl border border-white/[0.08]">
          <button
            type="button"
            onClick={() => setSubTab('levels')}
            className={`h-9 px-3.5 rounded-lg text-xs font-semibold ${
              subTab === 'levels' ? 'bg-amber-500 text-slate-950' : 'text-slate-300'
            }`}
          >
            Levels (0–{MAX_LEVEL})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('badges')}
            className={`h-9 px-3.5 rounded-lg text-xs font-semibold ${
              subTab === 'badges' ? 'bg-amber-500 text-slate-950' : 'text-slate-300'
            }`}
          >
            Badges ({badges.length})
          </button>
        </div>

        {subTab === 'badges' ? (
          <button
            type="button"
            onClick={() =>
              setEditBadge({
                id: `badge_${Date.now().toString(36)}`,
                name: '',
                icon: '🏅',
                badgeType: 'wealth',
                minLevel: 1,
                color: '#F59E0B',
                isActive: true,
              })
            }
            className="h-10 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Add Badge
          </button>
        ) : (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleResetOfficialChart}
              disabled={savingLevels}
              className="h-10 px-3 rounded-xl bg-white/[0.06] border border-white/[0.08] text-slate-200 text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition"
              title="Load official 0–50 coin chart values"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Official Chart
            </button>
            <button
              type="button"
              onClick={() => void handleSaveLevelSystem()}
              disabled={savingLevels || dirtyCount === 0}
              className="h-10 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold flex items-center gap-1.5 disabled:opacity-45 active:scale-95 transition"
            >
              <Save className="w-3.5 h-3.5" />
              {savingLevels ? 'Saving...' : dirtyCount > 0 ? `Save Live (${dirtyCount})` : 'Saved'}
            </button>
          </div>
        )}
      </div>

      {subTab === 'levels' ? (
        <div className="space-y-3">
          {/* Global Level 0–50 & VIP Unlock Step Card */}
          <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Crown className="w-4 h-4 text-amber-400" />
                  Live Level 0–{MAX_LEVEL} Coin &amp; VIP Control
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                  Edit the coin gifting threshold for any level (1–{MAX_LEVEL}) or change VIP unlock spacing. Saving applies live for all users immediately.
                </p>
              </div>
              {levelSystemSettings?.updatedAt && (
                <span className="shrink-0 text-[10px] text-slate-400 bg-white/[0.05] px-2 py-1 rounded-lg">
                  Updated {new Date(levelSystemSettings.updatedAt).toLocaleDateString()}
                </span>
              )}
            </div>

            {/* VIP Step Selector */}
            <div className="bg-[#0B0E14] border border-white/[0.07] rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div>
                <p className="text-xs font-semibold text-white">VIP Unlock Cadence ({MAX_VIP_TIER} VIPs)</p>
                <p className="text-[11px] text-amber-300/90 mt-0.5">
                  VIP 1 at Lv.{draftVipStep} → VIP {MAX_VIP_TIER} at Lv.{Math.min(MAX_LEVEL, draftVipStep * MAX_VIP_TIER)} (every {draftVipStep} levels)
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-slate-400">Every</span>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={draftVipStep}
                  onChange={(e) => {
                    const n = Math.max(1, Math.min(10, Math.floor(Number(e.target.value) || 1)));
                    setDraftVipStep(n);
                  }}
                  className="w-16 h-9 px-2.5 text-center rounded-lg bg-[#131822] border border-amber-400/35 text-sm font-bold text-amber-300 tabular-nums"
                />
                <span className="text-[11px] text-slate-400">levels</span>
              </div>
            </div>

            {/* Tier Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              <button
                type="button"
                onClick={() => setTierFilter('ALL')}
                className={`shrink-0 h-8 px-3 rounded-lg text-[11px] font-semibold border transition ${
                  tierFilter === 'ALL'
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : 'bg-[#0B0E14] text-slate-300 border-white/[0.08]'
                }`}
              >
                All (0–{MAX_LEVEL})
              </button>
              {LEVEL_TIER_GROUPS.map((tg) => (
                <button
                  key={tg.name}
                  type="button"
                  onClick={() => setTierFilter(tg.name)}
                  className={`shrink-0 h-8 px-3 rounded-lg text-[11px] font-semibold border transition ${
                    tierFilter === tg.name
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-[#0B0E14] text-slate-300 border-white/[0.08]'
                  }`}
                >
                  {tg.name} ({tg.minLevel === tg.maxLevel ? tg.minLevel : `${tg.minLevel}–${tg.maxLevel}`})
                </button>
              ))}
            </div>
          </div>

          {/* Editable Level 0–50 Rows */}
          <div className="space-y-1.5">
            {filteredLevelNumbers.map((lv) => {
              const key = String(lv);
              const tier = getTierGroupForLevel(lv);
              const rawVal = draftCoins[key] ?? '0';
              const numericVal = Math.max(0, Math.floor(Number(rawVal) || 0));
              const isDirty = lv > 0 && numericVal !== savedCoinsRef[key];
              const unlockedVip =
                lv > 0 && lv % draftVipStep === 0 && lv / draftVipStep <= MAX_VIP_TIER
                  ? lv / draftVipStep
                  : undefined;

              return (
                <div
                  key={lv}
                  className={`rounded-xl px-3 py-2.5 flex items-center justify-between gap-2.5 border transition ${
                    isDirty
                      ? 'bg-amber-500/[0.08] border-amber-400/45'
                      : 'bg-[#131822] border-white/[0.07]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="shrink-0">
                      <LevelBadgeIcon level={lv} size="sm" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-bold text-white tabular-nums">Lv.{lv}</span>
                        <span
                          className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md border"
                          style={{
                            color: tier.color,
                            borderColor: `${tier.color}44`,
                            backgroundColor: `${tier.color}16`,
                          }}
                        >
                          {tier.name}
                        </span>
                        {unlockedVip && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-400/35">
                            VIP {unlockedVip}
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-400 mt-0.5 tabular-nums">
                        {lv === 0 ? 'Starting level (fixed at 0)' : `${formatCoinsCompact(numericVal)} coins gifting`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {lv === 0 ? (
                      <div className="w-28 sm:w-36 h-9 px-3 rounded-lg bg-[#0B0E14]/60 border border-white/[0.06] flex items-center justify-end text-xs font-semibold text-slate-500 tabular-nums">
                        0
                      </div>
                    ) : (
                      <input
                        type="number"
                        min={0}
                        step={1}
                        value={rawVal}
                        onChange={(e) => {
                          const v = e.target.value;
                          setDraftCoins((prev) => ({ ...prev, [key]: v }));
                        }}
                        aria-label={`Level ${lv} Coins Gifting`}
                        className={`w-28 sm:w-36 h-9 px-2.5 text-right rounded-lg bg-[#0B0E14] border text-xs font-bold tabular-nums focus:outline-none focus:ring-1 focus:ring-amber-400 ${
                          isDirty
                            ? 'border-amber-400/70 text-amber-200'
                            : 'border-white/[0.1] text-white'
                        }`}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky-style bottom save banner when changes exist */}
          {dirtyCount > 0 && (
            <div className="sticky bottom-3 z-20 bg-[#131822]/95 backdrop-blur-md border border-amber-400/40 rounded-2xl p-3 flex items-center justify-between gap-3 shadow-2xl">
              <div className="min-w-0">
                <p className="text-xs font-bold text-amber-300">
                  {dirtyCount} unsaved level change{dirtyCount === 1 ? '' : 's'}
                </p>
                <p className="text-[10px] text-slate-400 truncate">
                  Publishes live to all users &amp; gift progression immediately
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleSaveLevelSystem()}
                disabled={savingLevels}
                className="shrink-0 h-10 px-4 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold flex items-center gap-1.5 disabled:opacity-50"
              >
                <Save className="w-3.5 h-3.5" />
                {savingLevels ? 'Saving...' : 'Save All Live'}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          {badges.map((b) => (
            <div key={b.id} className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#0B0E14] flex items-center justify-center text-lg" style={{ borderColor: b.color, borderWidth: 1 }}>
                  {b.icon || '🏅'}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{b.name}</p>
                  <p className="text-xs text-slate-400">
                    {b.badgeType.toUpperCase()} · Lv.{b.minLevel}+ · {b.isActive ? 'Active' : 'Off'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => setEditBadge(b)} className="w-9 h-9 rounded-lg bg-white/[0.06] text-slate-200 flex items-center justify-center"><Edit3 className="w-4 h-4" /></button>
                <button
                  type="button"
                  onClick={() =>
                    void removeSuperAdminDoc('badge_configs', b.id, 'badges')
                      .then(() => onToast('Badge removed.', 'success'))
                      .catch((err: any) => onToast(err?.message || 'Failed to delete badge', 'error'))
                  }
                  className="w-9 h-9 rounded-lg bg-rose-500/15 text-rose-300 flex items-center justify-center"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          {badges.length === 0 && (
            <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-6 text-center text-xs text-slate-400">
              No custom badges configured yet. Tap "Add Badge" to create one.
            </div>
          )}
        </div>
      )}

      {editBadge && (
        <div className="fixed inset-0 z-[140] bg-black/80 flex items-end sm:items-center justify-center overflow-hidden">
          <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 pb-8 space-y-3.5">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-semibold text-white">Configure Badge</h4>
              <button type="button" onClick={() => setEditBadge(null)} className="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300"><X className="w-4 h-4" /></button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              <input value={editBadge.icon} onChange={(e) => setEditBadge({ ...editBadge, icon: e.target.value })} className="h-11 text-center rounded-xl bg-[#0B0E14] border border-white/[0.08] text-lg text-white" />
              <input value={editBadge.name} onChange={(e) => setEditBadge({ ...editBadge, name: e.target.value })} placeholder="Badge Name" className="col-span-3 h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <select value={editBadge.badgeType} onChange={(e) => setEditBadge({ ...editBadge, badgeType: e.target.value as SuperAdminBadgeItem['badgeType'] })} className="h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white">
                <option value="wealth">Wealth</option>
                <option value="charm">Charm</option>
                <option value="vip">VIP</option>
                <option value="host">Host</option>
                <option value="event">Event</option>
                <option value="special">Special</option>
              </select>
              <input type="number" min={0} max={MAX_LEVEL} value={editBadge.minLevel} onChange={(e) => setEditBadge({ ...editBadge, minLevel: Math.max(0, Math.min(MAX_LEVEL, Number(e.target.value) || 0)) })} placeholder="Min Level" className="h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums" />
            </div>
            <SwitchRow label="Active" checked={editBadge.isActive} onChange={(v) => setEditBadge({ ...editBadge, isActive: v })} />
            <button
              type="button"
              disabled={saving}
              onClick={async () => {
                if (!editBadge.name.trim()) return onToast('Badge name required.', 'error');
                setSaving(true);
                try {
                  await upsertSuperAdminDoc('badge_configs', { ...editBadge, name: editBadge.name.trim() }, 'badges');
                  onToast('Badge saved.', 'success');
                  setEditBadge(null);
                } catch (err: any) {
                  onToast(err?.message || 'Failed to save badge', 'error');
                } finally {
                  setSaving(false);
                }
              }}
              className="w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Badge'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 6. VIP / SVIP SETTINGS MODULE
// ============================================================================

export const VipSvipModule: React.FC<{
  tiers: SuperAdminVipTier[];
  onToast: ToastFn;
}> = ({ tiers, onToast }) => {
  const [editing, setEditing] = useState<SuperAdminVipTier | null>(null);
  const [perksText, setPerksText] = useState('');
  const [saving, setSaving] = useState(false);

  const openEditor = (tier: SuperAdminVipTier) => {
    setEditing(tier);
    setPerksText((tier.perks || []).join('\n'));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-white">VIP / SVIP Settings</h3>
          <p className="text-xs text-slate-400">Configure tier pricing, badges, frames, and privileges.</p>
        </div>
        <button
          type="button"
          onClick={() =>
            openEditor({
              id: `vip_${Date.now().toString(36)}`,
              tierType: 'VIP',
              level: tiers.length + 1,
              name: `VIP ${tiers.length + 1}`,
              monthlyCoins: 10000,
              perks: ['Exclusive Avatar Frame', 'Priority Room Entry', 'Custom Entry Effect'],
              badgeColor: '#F59E0B',
              isActive: true,
            })
          }
          className="h-11 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Add Tier
        </button>
      </div>

      <div className="space-y-2">
        {[...tiers].sort((a, b) => a.level - b.level).map((t) => (
          <div key={t.id} className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                  {t.tierType} {t.level}
                </span>
                <p className="text-sm font-semibold text-white truncate">{t.name}</p>
              </div>
              <p className="text-xs text-slate-400 tabular-nums mt-1">
                {t.monthlyCoins.toLocaleString()} coins/mo · {(t.perks || []).length} perks
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button type="button" onClick={() => openEditor(t)} className="w-9 h-9 rounded-lg bg-white/[0.06] text-slate-200 flex items-center justify-center"><Edit3 className="w-4 h-4" /></button>
              <button
                type="button"
                onClick={() =>
                  void removeSuperAdminDoc('vip_tiers', t.id, 'vip_tiers')
                    .then(() => onToast('Tier deleted.', 'success'))
                    .catch((err: any) => onToast(err?.message || 'Failed to delete tier', 'error'))
                }
                className="w-9 h-9 rounded-lg bg-rose-500/15 text-rose-300 flex items-center justify-center"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
        {tiers.length === 0 && (
          <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-6 text-center text-xs text-slate-400">
            No custom VIP/SVIP tiers saved yet. Tap "Add Tier" to configure VIP & SVIP plans.
          </div>
        )}
      </div>

      {editing && (
        <div className="fixed inset-0 z-[140] bg-black/80 flex items-end sm:items-center justify-center overflow-hidden">
          <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 pb-8 space-y-3.5">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-semibold text-white">VIP / SVIP Tier</h4>
              <button type="button" onClick={() => setEditing(null)} className="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300"><X className="w-4 h-4" /></button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <select value={editing.tierType} onChange={(e) => setEditing({ ...editing, tierType: e.target.value as 'VIP' | 'SVIP' })} className="h-11 px-2.5 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white">
                <option value="VIP">VIP</option>
                <option value="SVIP">SVIP</option>
              </select>
              <input type="number" min={1} max={20} value={editing.level} onChange={(e) => setEditing({ ...editing, level: Math.max(1, Number(e.target.value) || 1) })} placeholder="Level" className="h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums" />
              <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} placeholder="Name" className="h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Monthly Coin Cost</label>
              <input type="number" min={100} value={editing.monthlyCoins} onChange={(e) => setEditing({ ...editing, monthlyCoins: Math.max(0, Number(e.target.value) || 0) })} className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Perks (one per line)</label>
              <textarea rows={3} value={perksText} onChange={(e) => setPerksText(e.target.value)} className="w-full p-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white" />
            </div>
            <SwitchRow label="Active" checked={editing.isActive} onChange={(v) => setEditing({ ...editing, isActive: v })} />
            <button
              type="button"
              disabled={saving}
              onClick={async () => {
                setSaving(true);
                try {
                  await upsertSuperAdminDoc(
                    'vip_tiers',
                    { ...editing, perks: perksText.split('\n').map((s) => s.trim()).filter(Boolean) },
                    'vip_tiers'
                  );
                  onToast(`${editing.name} saved live.`, 'success');
                  setEditing(null);
                } catch (err: any) {
                  onToast(err?.message || 'Failed to save VIP tier', 'error');
                } finally {
                  setSaving(false);
                }
              }}
              className="w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save VIP Tier'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 7. STORE MANAGEMENT MODULE
// ============================================================================

export const StoreManagementModule: React.FC<{
  items: SuperAdminStoreItem[];
  onToast: ToastFn;
}> = ({ items, onToast }) => {
  const [editing, setEditing] = useState<SuperAdminStoreItem | null>(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-white">Store Management</h3>
          <p className="text-xs text-slate-400">Manage Store frames, rides, bubbles, and featured items.</p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              id: `store_${Date.now().toString(36)}`,
              name: '',
              category: 'frames',
              thumbnailUrl: '',
              coinPrice: 1500,
              durationDays: 30,
              isFeatured: false,
              displayOrder: items.length + 1,
              isActive: true,
            })
          }
          className="h-11 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Add Item
        </button>
      </div>

      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id} className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-xl bg-[#0B0E14] border border-white/[0.08] flex items-center justify-center overflow-hidden shrink-0">
                {item.thumbnailUrl ? (
                  <ResolvedMediaImg
                    src={item.thumbnailUrl}
                    alt={item.name}
                    className="w-full h-full object-contain p-1"
                    fallback={<ShoppingBag className="w-5 h-5 text-amber-400" />}
                  />
                ) : (
                  <ShoppingBag className="w-5 h-5 text-amber-400" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{item.name}</p>
                <p className="text-xs text-slate-400 tabular-nums">
                  {item.category} · {item.coinPrice.toLocaleString()} coins · {item.durationDays}d
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  void upsertSuperAdminDoc('store_items', { ...item, isActive: !item.isActive }, 'store')
                    .then(() => onToast(`Store item ${item.isActive ? 'hidden' : 'published'}.`, 'success'))
                    .catch((err: any) => onToast(err?.message || 'Failed to update store item', 'error'))
                }
                className={`h-9 px-2.5 rounded-lg text-[11px] font-semibold ${item.isActive ? 'bg-emerald-500/15 text-emerald-300' : 'bg-white/[0.06] text-slate-400'}`}
              >
                {item.isActive ? 'Live' : 'Off'}
              </button>
              <button type="button" onClick={() => setEditing(item)} className="w-9 h-9 rounded-lg bg-white/[0.06] text-slate-200 flex items-center justify-center"><Edit3 className="w-4 h-4" /></button>
              <button
                type="button"
                onClick={() =>
                  void removeSuperAdminDoc('store_items', item.id, 'store')
                    .then(() => onToast('Store item removed.', 'success'))
                    .catch((err: any) => onToast(err?.message || 'Failed to delete store item', 'error'))
                }
                className="w-9 h-9 rounded-lg bg-rose-500/15 text-rose-300 flex items-center justify-center"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-6 text-center text-xs text-slate-400">
            No custom store items yet. Tap "Add Item" to publish directly to the in-app Store.
          </div>
        )}
      </div>

      {editing && (
        <div className="fixed inset-0 z-[140] bg-black/80 flex items-end sm:items-center justify-center overflow-hidden">
          <input
            ref={fileRef}
            type="file"
            accept=".png,.svg,.webm,.mp4,.webp"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = '';
              if (!file) return;
              try {
                const res = await uploadSuperAdminMedia(file, { purpose: 'store', label: editing.name || file.name });
                setEditing({ ...editing, thumbnailUrl: res.fileUrl });
                onToast('Store asset uploaded.', 'success');
              } catch (err: any) {
                onToast(err?.message || 'Upload failed', 'error');
              }
            }}
            className="hidden"
          />
          <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 pb-8 space-y-3.5">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-semibold text-white">Store Item</h4>
              <button type="button" onClick={() => setEditing(null)} className="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300"><X className="w-4 h-4" /></button>
            </div>
            <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} placeholder="Item Name" className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white" />
            <div className="grid grid-cols-3 gap-2">
              <select value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value as SuperAdminStoreItem['category'] })} className="h-11 px-2 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white">
                <option value="frames">Frames</option>
                <option value="entry_effects">Entry Effects</option>
                <option value="bubbles">Bubbles</option>
                <option value="rides">Rides</option>
                <option value="themes">Themes</option>
                <option value="special">Special</option>
              </select>
              <input type="number" min={1} value={editing.coinPrice} onChange={(e) => setEditing({ ...editing, coinPrice: Math.max(1, Number(e.target.value) || 1) })} placeholder="Coins" className="h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums" />
              <input type="number" min={1} value={editing.durationDays} onChange={(e) => setEditing({ ...editing, durationDays: Math.max(1, Number(e.target.value) || 7) })} placeholder="Days" className="h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums" />
            </div>
            <button type="button" onClick={() => fileRef.current?.click()} className="w-full h-11 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-semibold flex items-center justify-center gap-1.5">
              <Upload className="w-4 h-4" /> {editing.thumbnailUrl ? 'Replace Thumbnail' : 'Upload PNG / SVG Artwork'}
            </button>
            <SwitchRow label="Featured in Store" checked={editing.isFeatured} onChange={(v) => setEditing({ ...editing, isFeatured: v })} />
            <SwitchRow label="Active" checked={editing.isActive} onChange={(v) => setEditing({ ...editing, isActive: v })} />
            <button
              type="button"
              disabled={saving}
              onClick={async () => {
                if (!editing.name.trim()) return onToast('Item name required.', 'error');
                setSaving(true);
                try {
                  await upsertSuperAdminDoc('store_items', { ...editing, name: editing.name.trim() }, 'store');
                  onToast('Store item published.', 'success');
                  setEditing(null);
                } catch (err: any) {
                  onToast(err?.message || 'Failed to save store item', 'error');
                } finally {
                  setSaving(false);
                }
              }}
              className="w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Store Item'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 8. BANNERS & PROMOTIONAL CONTENT MODULE
// ============================================================================

export const BannersModule: React.FC<{
  banners: SuperAdminBannerItem[];
  onToast: ToastFn;
}> = ({ banners, onToast }) => {
  const [editing, setEditing] = useState<SuperAdminBannerItem | null>(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-white">Banners & Promo Content</h3>
          <p className="text-xs text-slate-400">Home, Party Lobby, Live Lobby & Store promotional banners.</p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              id: `banner_${Date.now().toString(36)}`,
              title: '',
              subtitle: '',
              imageUrl: '',
              placement: 'home_top',
              actionScreen: 'store',
              displayOrder: banners.length + 1,
              isActive: true,
            })
          }
          className="h-11 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Add Banner
        </button>
      </div>

      <div className="space-y-2.5">
        {banners.map((b) => (
          <div key={b.id} className="bg-[#131822] border border-white/[0.08] rounded-2xl overflow-hidden">
            {b.imageUrl && (
              <div className="h-28 bg-[#0B0E14] overflow-hidden">
                <ResolvedMediaImg src={b.imageUrl} alt={b.title} className="w-full h-full object-cover" />
              </div>
            )}
            <div className="p-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{b.title}</p>
                <p className="text-xs text-slate-400 truncate">
                  {b.placement.replace('_', ' ')} · Order #{b.displayOrder}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    void upsertSuperAdminDoc('banners', { ...b, isActive: !b.isActive }, 'banners')
                      .then(() => onToast(`Banner ${b.isActive ? 'hidden' : 'live'}.`, 'success'))
                      .catch((err: any) => onToast(err?.message || 'Failed to update banner', 'error'))
                  }
                  className={`h-9 px-2.5 rounded-lg text-[11px] font-semibold ${b.isActive ? 'bg-emerald-500/15 text-emerald-300' : 'bg-white/[0.06] text-slate-400'}`}
                >
                  {b.isActive ? 'Live' : 'Off'}
                </button>
                <button type="button" onClick={() => setEditing(b)} className="w-9 h-9 rounded-lg bg-white/[0.06] text-slate-200 flex items-center justify-center"><Edit3 className="w-4 h-4" /></button>
                <button
                  type="button"
                  onClick={() =>
                    void removeSuperAdminDoc('banners', b.id, 'banners')
                      .then(() => onToast('Banner deleted.', 'success'))
                      .catch((err: any) => onToast(err?.message || 'Failed to delete banner', 'error'))
                  }
                  className="w-9 h-9 rounded-lg bg-rose-500/15 text-rose-300 flex items-center justify-center"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
        {banners.length === 0 && (
          <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-6 text-center text-xs text-slate-400">
            No promotional banners active. Tap "Add Banner" to publish one live.
          </div>
        )}
      </div>

      {editing && (
        <div className="fixed inset-0 z-[140] bg-black/80 flex items-end sm:items-center justify-center overflow-hidden">
          <input
            ref={fileRef}
            type="file"
            accept=".png,.svg,.jpg,.jpeg,.webp"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = '';
              if (!file) return;
              try {
                const res = await uploadSuperAdminMedia(file, { purpose: 'banner', label: editing.title || file.name });
                setEditing({ ...editing, imageUrl: res.fileUrl });
                onToast('Banner image uploaded.', 'success');
              } catch (err: any) {
                onToast(err?.message || 'Upload failed', 'error');
              }
            }}
            className="hidden"
          />
          <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 pb-8 space-y-3.5">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-semibold text-white">Promotional Banner</h4>
              <button type="button" onClick={() => setEditing(null)} className="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300"><X className="w-4 h-4" /></button>
            </div>
            <input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} placeholder="Banner Headline" className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white" />
            <input value={editing.subtitle || ''} onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })} placeholder="Subtitle (optional)" className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white" />
            <div className="grid grid-cols-2 gap-2">
              <select value={editing.placement} onChange={(e) => setEditing({ ...editing, placement: e.target.value as SuperAdminBannerItem['placement'] })} className="h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white">
                <option value="home_top">Home Top</option>
                <option value="party_lobby">Party Lobby</option>
                <option value="live_lobby">Live Lobby</option>
                <option value="store_top">Store Top</option>
              </select>
              <input type="number" value={editing.displayOrder} onChange={(e) => setEditing({ ...editing, displayOrder: Number(e.target.value) || 0 })} placeholder="Order" className="h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums" />
            </div>
            <button type="button" onClick={() => fileRef.current?.click()} className="w-full h-11 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-semibold flex items-center justify-center gap-1.5">
              <Upload className="w-4 h-4" /> {editing.imageUrl ? 'Replace Banner Image' : 'Upload Banner PNG/JPG/SVG'}
            </button>
            <SwitchRow label="Active" checked={editing.isActive} onChange={(v) => setEditing({ ...editing, isActive: v })} />
            <button
              type="button"
              disabled={saving}
              onClick={async () => {
                if (!editing.title.trim()) return onToast('Banner title required.', 'error');
                setSaving(true);
                try {
                  await upsertSuperAdminDoc('banners', { ...editing, title: editing.title.trim() }, 'banners');
                  onToast('Banner published live.', 'success');
                  setEditing(null);
                } catch (err: any) {
                  onToast(err?.message || 'Failed to publish banner', 'error');
                } finally {
                  setSaving(false);
                }
              }}
              className="w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm disabled:opacity-50"
            >
              {saving ? 'Publishing...' : 'Publish Banner'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 9. PARTY ROOM SETTINGS MODULE
// ============================================================================

export const PartyRoomSettingsModule: React.FC<{
  settings: SuperAdminPartyRoomSettings;
  onToast: ToastFn;
}> = ({ settings, onToast }) => {
  const [draft, setDraft] = useState<SuperAdminPartyRoomSettings>(settings);
  const [saving, setSaving] = useState(false);

  React.useEffect(() => {
    setDraft(settings);
  }, [settings]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await savePartyRoomSettings(draft);
      onToast('Party Room settings saved & synced live.', 'success');
    } catch (err: any) {
      onToast(err?.message || 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-3">
      <div className="flex items-center gap-2">
        <Radio className="w-4 h-4 text-amber-400" />
        <h3 className="text-sm font-semibold text-white">Party Room Settings</h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-slate-400 mb-1">Max Seats</label>
          <input type="number" min={4} max={16} value={draft.maxSeats} onChange={(e) => setDraft({ ...draft, maxSeats: Math.max(4, Number(e.target.value) || 8) })} className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Default Seats</label>
          <input type="number" min={4} max={12} value={draft.defaultSeatCount} onChange={(e) => setDraft({ ...draft, defaultSeatCount: Math.max(4, Number(e.target.value) || 8) })} className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Min Level to Host</label>
          <input type="number" min={1} max={100} value={draft.minLevelToCreateRoom} onChange={(e) => setDraft({ ...draft, minLevelToCreateRoom: Math.max(1, Number(e.target.value) || 1) })} className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Auto-Close (mins)</label>
          <input type="number" min={1} max={120} value={draft.autoCloseInactiveMinutes} onChange={(e) => setDraft({ ...draft, autoCloseInactiveMinutes: Math.max(1, Number(e.target.value) || 15) })} className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums" />
        </div>
      </div>

      <div>
        <label className="block text-xs text-slate-400 mb-1">Room Welcome Notice</label>
        <textarea rows={2} value={draft.welcomeNotice} onChange={(e) => setDraft({ ...draft, welcomeNotice: e.target.value })} className="w-full p-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white" />
      </div>

      <SwitchRow label="Allow Private / Password Rooms" checked={draft.allowPrivateRooms} onChange={(v) => setDraft({ ...draft, allowPrivateRooms: v })} />
      <SwitchRow label="Allow Room Music Player" checked={draft.allowMusicPlayer} onChange={(v) => setDraft({ ...draft, allowMusicPlayer: v })} />
      <SwitchRow label="Allow Seat Emoji Reactions" checked={draft.allowSeatEmojis} onChange={(v) => setDraft({ ...draft, allowSeatEmojis: v })} />
      <SwitchRow label="Allow Custom Gallery Backgrounds" checked={draft.allowCustomBackgrounds} onChange={(v) => setDraft({ ...draft, allowCustomBackgrounds: v })} />
      <SwitchRow label="Enable Party Gift Animations" checked={draft.allowGiftAnimations} onChange={(v) => setDraft({ ...draft, allowGiftAnimations: v })} />

      <button type="button" disabled={saving} onClick={() => void handleSave()} className="w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50">
        <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Party Room Settings'}
      </button>
    </div>
  );
};

// ============================================================================
// 10. LIVE ROOM SETTINGS MODULE
// ============================================================================

export const LiveRoomSettingsModule: React.FC<{
  settings: SuperAdminLiveRoomSettings;
  onToast: ToastFn;
}> = ({ settings, onToast }) => {
  const [draft, setDraft] = useState<SuperAdminLiveRoomSettings>(settings);
  const [saving, setSaving] = useState(false);

  React.useEffect(() => {
    setDraft(settings);
  }, [settings]);

  return (
    <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-3">
      <div className="flex items-center gap-2">
        <Video className="w-4 h-4 text-amber-400" />
        <h3 className="text-sm font-semibold text-white">Live Room Settings</h3>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div>
          <label className="block text-xs text-slate-400 mb-1">PK Time (s)</label>
          <input type="number" min={60} max={1800} value={draft.defaultPkDurationSec} onChange={(e) => setDraft({ ...draft, defaultPkDurationSec: Math.max(60, Number(e.target.value) || 300) })} className="w-full h-11 px-2.5 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Min Level</label>
          <input type="number" min={1} max={100} value={draft.minLevelToGoLive} onChange={(e) => setDraft({ ...draft, minLevelToGoLive: Math.max(1, Number(e.target.value) || 1) })} className="w-full h-11 px-2.5 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Quality</label>
          <select value={draft.defaultVideoQuality} onChange={(e) => setDraft({ ...draft, defaultVideoQuality: e.target.value as '480p' | '720p' | '1080p' })} className="w-full h-11 px-2 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white">
            <option value="480p">480p</option>
            <option value="720p">720p HD</option>
            <option value="1080p">1080p FHD</option>
          </select>
        </div>
      </div>

      <SwitchRow label="Allow Solo Live Streaming" checked={draft.allowSoloLive} onChange={(v) => setDraft({ ...draft, allowSoloLive: v })} />
      <SwitchRow label="Allow 1v1 Co-Host Mode" checked={draft.allowCoHost1v1} onChange={(v) => setDraft({ ...draft, allowCoHost1v1: v })} />
      <SwitchRow label="Allow PK Battles" checked={draft.allowPkBattles} onChange={(v) => setDraft({ ...draft, allowPkBattles: v })} />
      <SwitchRow label="Enable Beauty Filters" checked={draft.beautyFiltersEnabled} onChange={(v) => setDraft({ ...draft, beautyFiltersEnabled: v })} />
      <SwitchRow label="Allow Live Gifts" checked={draft.allowLiveGifts} onChange={(v) => setDraft({ ...draft, allowLiveGifts: v })} />
      <SwitchRow label="Allow Live Chat" checked={draft.allowLiveChat} onChange={(v) => setDraft({ ...draft, allowLiveChat: v })} />

      <button
        type="button"
        disabled={saving}
        onClick={async () => {
          setSaving(true);
          try {
            await saveLiveRoomSettings(draft);
            onToast('Live Room settings saved & synced live.', 'success');
          } catch (err: any) {
            onToast(err?.message || 'Save failed', 'error');
          } finally {
            setSaving(false);
          }
        }}
        className="w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Live Room Settings'}
      </button>
    </div>
  );
};

// ============================================================================
// 11. APP CONFIGURATION MODULE
// ============================================================================

export const AppConfigModule: React.FC<{
  config: SuperAdminAppConfig;
  onToast: ToastFn;
}> = ({ config, onToast }) => {
  const [draft, setDraft] = useState<SuperAdminAppConfig>(config);
  const [saving, setSaving] = useState(false);

  React.useEffect(() => {
    setDraft(config);
  }, [config]);

  return (
    <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-3">
      <div className="flex items-center gap-2">
        <Settings2 className="w-4 h-4 text-amber-400" />
        <h3 className="text-sm font-semibold text-white">App Configuration</h3>
      </div>

      {/* Mandatory Play Store & Web Update Push Control */}
      <div className="rounded-2xl bg-[#0D1320] border border-emerald-500/25 p-3.5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>App Update &amp; Play Store Push</span>
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">
              Users below the required version immediately see the blocking Update window on any screen.
            </p>
          </div>
          <span className="px-2 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/25 text-[10px] font-bold text-emerald-300 shrink-0 tabular-nums">
            Live: v{APP_VERSION} (Build {APP_BUILD_NUMBER})
          </span>
        </div>

        <SwitchRow
          label="Mandatory Update Window Active"
          description="Immediately blocks older app versions until updated on Play Store or refreshed on Web"
          checked={draft.forceUpdateEnabled !== false}
          onChange={(v) => setDraft({ ...draft, forceUpdateEnabled: v })}
        />

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Required Min Version</label>
            <input
              value={draft.minSupportedVersion}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  minSupportedVersion: e.target.value,
                  latestVersion: e.target.value,
                })
              }
              placeholder="e.g. 1.5.3"
              className="w-full h-10 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Min Android Build Code</label>
            <input
              type="number"
              min={1}
              value={draft.minAndroidBuildCode ?? APP_BUILD_NUMBER}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  minAndroidBuildCode: Math.max(1, Number(e.target.value) || APP_BUILD_NUMBER),
                })
              }
              className="w-full h-10 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] text-slate-400 mb-1">Google Play Store URL</label>
          <input
            value={draft.playStoreUrl || DEFAULT_PLAY_STORE_URL}
            onChange={(e) => setDraft({ ...draft, playStoreUrl: e.target.value })}
            placeholder={DEFAULT_PLAY_STORE_URL}
            className="w-full h-10 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
          />
        </div>

        <div>
          <label className="block text-[11px] text-slate-400 mb-1">Update Window Title</label>
          <input
            value={draft.updateTitle || 'New Update Available'}
            onChange={(e) => setDraft({ ...draft, updateTitle: e.target.value })}
            className="w-full h-10 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
          />
        </div>

        <div>
          <label className="block text-[11px] text-slate-400 mb-1">Update Message</label>
          <textarea
            rows={2}
            value={draft.updateMessage || ''}
            onChange={(e) => setDraft({ ...draft, updateMessage: e.target.value })}
            placeholder="A new version of Alpha Mate is now available on Google Play Store..."
            className="w-full p-2.5 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
          />
        </div>

        <SwitchRow
          label="Auto-Enforce Android Update from Deployed Server Version"
          description="Turn on only if you deploy server code AFTER Google Play approves the new build"
          checked={Boolean(draft.autoEnforceAndroidServerVersion)}
          onChange={(v) => setDraft({ ...draft, autoEnforceAndroidServerVersion: v })}
        />

        <button
          type="button"
          disabled={saving}
          onClick={async () => {
            setSaving(true);
            try {
              const targetVer = String(draft.minSupportedVersion || APP_VERSION).trim() || APP_VERSION;
              const targetBuild = Math.max(1, Number(draft.minAndroidBuildCode || APP_BUILD_NUMBER));
              const pushedConfig: SuperAdminAppConfig = {
                ...draft,
                minSupportedVersion: targetVer,
                latestVersion: targetVer,
                minAndroidBuildCode: targetBuild,
                forceUpdateEnabled: true,
                playStoreUrl: (draft.playStoreUrl || DEFAULT_PLAY_STORE_URL).trim(),
                updatePushedAt: new Date().toISOString(),
              };
              setDraft(pushedConfig);
              await saveAppConfig(pushedConfig);
              onToast(`Update v${targetVer} (Build ${targetBuild}) pushed live to all users!`, 'success');
            } catch (err: any) {
              onToast(err?.message || 'Push failed', 'error');
            } finally {
              setSaving(false);
            }
          }}
          className="w-full h-11 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
        >
          <Upload className="w-4 h-4" />
          <span>{saving ? 'Pushing Update...' : 'Push Mandatory Update to All Users Now'}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="block text-xs text-slate-400 mb-1">App Display Name</label>
          <input value={draft.appName} onChange={(e) => setDraft({ ...draft, appName: e.target.value })} className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Support Email</label>
          <input value={draft.supportEmail} onChange={(e) => setDraft({ ...draft, supportEmail: e.target.value })} className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white" />
        </div>
      </div>

      <SwitchRow
        label="Global Announcement Banner"
        description="Display a live notice across active app screens"
        checked={draft.announcementActive}
        onChange={(v) => setDraft({ ...draft, announcementActive: v })}
      />
      <textarea
        rows={2}
        value={draft.globalAnnouncement}
        onChange={(e) => setDraft({ ...draft, globalAnnouncement: e.target.value })}
        placeholder="Announcement message for users..."
        className="w-full p-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
      />

      <SwitchRow
        label="Maintenance Mode"
        description="Temporarily pause live interactions with maintenance message"
        checked={draft.maintenanceMode}
        onChange={(v) => setDraft({ ...draft, maintenanceMode: v })}
      />
      {draft.maintenanceMode && (
        <textarea
          rows={2}
          value={draft.maintenanceMessage}
          onChange={(e) => setDraft({ ...draft, maintenanceMessage: e.target.value })}
          className="w-full p-3 rounded-xl bg-[#0B0E14] border border-rose-500/30 text-xs text-rose-200"
        />
      )}

      <div className="grid grid-cols-2 gap-3 pt-1">
        <div>
          <div className="flex justify-between text-[11px] text-slate-300 mb-1">
            <span>Default Gift Opacity</span>
            <span>{draft.giftDefaultOpacity}%</span>
          </div>
          <input type="range" min={0} max={100} value={draft.giftDefaultOpacity} onChange={(e) => setDraft({ ...draft, giftDefaultOpacity: Number(e.target.value) })} className="w-full accent-amber-500" />
        </div>
        <div>
          <div className="flex justify-between text-[11px] text-slate-300 mb-1">
            <span>Default Gift Volume</span>
            <span>{draft.giftDefaultVolume}%</span>
          </div>
          <input type="range" min={0} max={100} value={draft.giftDefaultVolume} onChange={(e) => setDraft({ ...draft, giftDefaultVolume: Number(e.target.value) })} className="w-full accent-emerald-500" />
        </div>
      </div>

      <button
        type="button"
        disabled={saving}
        onClick={async () => {
          setSaving(true);
          try {
            await saveAppConfig(draft);
            onToast('App Configuration saved & synced live.', 'success');
          } catch (err: any) {
            onToast(err?.message || 'Save failed', 'error');
          } finally {
            setSaving(false);
          }
        }}
        className="w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save App Configuration'}
      </button>
    </div>
  );
};

// ============================================================================
// 12. FEATURE MANAGEMENT MODULE
// ============================================================================

export const FeatureManagementModule: React.FC<{
  flags: SuperAdminFeatureFlags;
  onToast: ToastFn;
}> = ({ flags, onToast }) => {
  const [draft, setDraft] = useState<SuperAdminFeatureFlags>(flags);
  const [saving, setSaving] = useState(false);

  React.useEffect(() => {
    setDraft(flags);
  }, [flags]);

  const featureItems: { key: keyof SuperAdminFeatureFlags; label: string; desc: string }[] = [
    { key: 'liveStreaming', label: 'Live Streaming', desc: 'Enable solo and co-host live video rooms' },
    { key: 'partyRooms', label: 'Party Rooms', desc: 'Enable multi-seat audio & interactive party rooms' },
    { key: 'pkBattles', label: 'PK Battles', desc: 'Enable 1v1 live PK matches and scoring' },
    { key: 'momentsReels', label: 'Moments & Reels', desc: 'Enable short video & photo feeds' },
    { key: 'giftStore', label: 'In-App Store', desc: 'Enable frames, rides, and cosmetic store' },
    { key: 'giftAnimations', label: 'Gift Animations', desc: 'Play WebM, SVG, and MP4 gift animations in rooms' },
    { key: 'agencySystem', label: 'Agency System', desc: 'Enable host agencies and recruitment center' },
    { key: 'leaderboards', label: 'Rankings & Leaderboards', desc: 'Show live wealth, charm, and star charts' },
    { key: 'voiceChat', label: 'Real-Time Voice Engine', desc: 'Enable microphone & voice seat audio' },
  ];

  return (
    <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-3">
      <div className="flex items-center gap-2">
        <Layers className="w-4 h-4 text-amber-400" />
        <h3 className="text-sm font-semibold text-white">Feature Management</h3>
      </div>
      <p className="text-xs text-slate-400">
        Enable or disable app modules in real time without rebuilding or reinstalling the app.
      </p>

      <div className="space-y-2">
        {featureItems.map((item) => (
          <SwitchRow
            key={item.key}
            label={item.label}
            description={item.desc}
            checked={Boolean(draft[item.key])}
            onChange={(v) => setDraft((p) => ({ ...p, [item.key]: v }))}
          />
        ))}
      </div>

      <button
        type="button"
        disabled={saving}
        onClick={async () => {
          setSaving(true);
          try {
            await saveFeatureFlags(draft);
            onToast('Feature flags updated live.', 'success');
          } catch (err: any) {
            onToast(err?.message || 'Save failed', 'error');
          } finally {
            setSaving(false);
          }
        }}
        className="w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <Check className="w-4 h-4" /> {saving ? 'Publishing...' : 'Apply Feature Flags Live'}
      </button>
    </div>
  );
};
