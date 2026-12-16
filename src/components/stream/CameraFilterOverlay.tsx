import React, { useState } from 'react';
import {
  Sparkles,
  Sliders,
  X,
  Check,
  Eye,
  RotateCcw,
  Sun,
  Wand2,
  ZoomIn,
  Move,
  ScanFace,
  Aperture,
} from 'lucide-react';
import {
  DEFAULT_LIVE_BEAUTY_CONFIG,
  LIVE_BEAUTY_PRESETS,
  isBeautyConfigActive,
  type BeautyPresetId,
  type LiveBeautyConfig,
} from '../../services/liveBeautyEngine';

export type FilterPresetId = BeautyPresetId;

interface CameraFilterOverlayProps {
  config: LiveBeautyConfig;
  isOverlayOpen: boolean;
  initialTab?: 'beauty' | 'zoom';
  isComparingOriginal?: boolean;
  onChangeConfig: (next: LiveBeautyConfig) => void;
  onCompareOriginalChange?: (comparing: boolean) => void;
  onOpenDrawer?: () => void;
  onClose: () => void;
}

type SliderKey =
  | 'skinSmooth'
  | 'skinBrighten'
  | 'clarity'
  | 'studioLight'
  | 'naturalRadiance'
  | 'faceContour';

const BEAUTY_SLIDERS: Array<{
  key: SliderKey;
  label: string;
  hint: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { key: 'skinSmooth', label: 'Skin Smooth', hint: 'Poreless silky skin, sharp eyes', icon: Sparkles },
  { key: 'skinBrighten', label: 'Natural Brighten', hint: 'True-tone clean glow (no tint)', icon: Sun },
  { key: 'clarity', label: 'HD Eye Clarity', hint: 'Crisp eyes, lashes & hair detail', icon: Aperture },
  { key: 'studioLight', label: 'Studio Light', hint: 'Soft ring-light shadow fill', icon: Wand2 },
  { key: 'naturalRadiance', label: 'Soft Radiance', hint: 'Fresh healthy skin finish', icon: Sliders },
  { key: 'faceContour', label: 'Face Contour', hint: 'Subtle V-line optical slim', icon: ScanFace },
];

const QUICK_ZOOM_LEVELS = [1.0, 1.3, 1.6, 2.0, 2.5];

/**
 * TikTok / Snapchat-style Real-Time GPU Beauty Engine & Camera Zoom Studio Drawer.
 * - Default is 100% Normal straight camera (no color tint, no zoom).
 * - Uses a clear upper viewport while open so the Host can inspect live skin smoothing & framing in HD.
 */
export const CameraFilterOverlay: React.FC<CameraFilterOverlayProps> = ({
  config,
  isOverlayOpen,
  initialTab = 'beauty',
  isComparingOriginal = false,
  onChangeConfig,
  onCompareOriginalChange,
  onOpenDrawer,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'beauty' | 'zoom'>(initialTab);
  const [activeSliderKey, setActiveSliderKey] = useState<SliderKey>('skinSmooth');

  React.useEffect(() => {
    if (isOverlayOpen) {
      setActiveTab(initialTab);
    }
  }, [isOverlayOpen, initialTab]);

  const activePreset =
    LIVE_BEAUTY_PRESETS.find((p) => p.id === config.presetId) || LIVE_BEAUTY_PRESETS[0];
  const hasAnyEnhancement = isBeautyConfigActive(config);
  const hasZoom = config.zoom > 1.01;

  const handleSelectPreset = (presetId: BeautyPresetId) => {
    const preset = LIVE_BEAUTY_PRESETS.find((p) => p.id === presetId) || LIVE_BEAUTY_PRESETS[0];
    onChangeConfig({
      ...config,
      presetId: preset.id,
      ...preset.values,
    });
  };

  const handleResetBeauty = () => {
    onChangeConfig({
      ...DEFAULT_LIVE_BEAUTY_CONFIG,
      zoom: config.zoom,
      panX: config.panX,
      panY: config.panY,
      fitMode: config.fitMode,
    });
  };

  const handleResetZoom = () => {
    onChangeConfig({
      ...config,
      zoom: 1.0,
      panX: 0,
      panY: 0,
      fitMode: 'wide',
    });
  };

  const currentSliderMeta =
    BEAUTY_SLIDERS.find((s) => s.key === activeSliderKey) || BEAUTY_SLIDERS[0];

  return (
    <>
      {/* Subtle Active Beauty / Zoom Status Chip (only when enabled, never on Normal default) */}
      {hasAnyEnhancement && !isOverlayOpen && (
        <div className="absolute top-16 left-3 z-20 pointer-events-auto">
          <button
            type="button"
            onClick={onOpenDrawer}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10px] font-bold text-white shadow-lg cursor-pointer hover:bg-black/70 active:scale-95 transition-all"
          >
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>{activePreset.id !== 'normal' ? activePreset.name : 'Beauty'}</span>
            {config.skinSmooth > 0 && (
              <span className="text-zinc-300 font-mono">{config.skinSmooth}%</span>
            )}
            {hasZoom && (
              <span className="px-1.5 py-0.2 rounded-full bg-white/15 text-cyan-200 font-mono">
                {config.zoom.toFixed(1)}x
              </span>
            )}
          </button>
        </div>
      )}

      {/* Interactive Beauty & Camera Zoom Studio Drawer */}
      {isOverlayOpen && (
        <div className="fixed inset-0 z-[75] flex flex-col justify-end pointer-events-auto">
          {/* Clear unobstructed top preview area so Host sees their real face while tuning */}
          <div className="flex-1 bg-black/15" onClick={onClose} />

          <div
            className="w-full max-w-md mx-auto rounded-t-3xl bg-[#110C1F]/92 backdrop-blur-xl border-t border-white/15 px-4 pt-3.5 pb-[max(1.25rem,var(--app-safe-bottom,0px))] shadow-[0_-12px_40px_rgba(0,0,0,0.6)] select-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header + Tabs */}
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex items-center gap-1.5 bg-white/8 p-1 rounded-xl border border-white/10">
                <button
                  type="button"
                  onClick={() => setActiveTab('beauty')}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-extrabold flex items-center gap-1.5 cursor-pointer transition-all ${
                    activeTab === 'beauty'
                      ? 'bg-gradient-to-r from-amber-400 to-pink-500 text-black shadow'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Beauty Engine</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('zoom')}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-extrabold flex items-center gap-1.5 cursor-pointer transition-all ${
                    activeTab === 'zoom'
                      ? 'bg-gradient-to-r from-cyan-400 to-purple-500 text-black shadow'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Zoom {hasZoom ? `${config.zoom.toFixed(1)}x` : ''}</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                {activeTab === 'beauty' && hasAnyEnhancement && onCompareOriginalChange && (
                  <button
                    type="button"
                    onPointerDown={() => onCompareOriginalChange(true)}
                    onPointerUp={() => onCompareOriginalChange(false)}
                    onPointerLeave={() => onCompareOriginalChange(false)}
                    onPointerCancel={() => onCompareOriginalChange(false)}
                    title="Hold to compare Original camera"
                    className={`px-2.5 py-1.5 rounded-full text-[10px] font-bold flex items-center gap-1 border cursor-pointer transition-all ${
                      isComparingOriginal
                        ? 'bg-amber-400 text-black border-amber-300'
                        : 'bg-white/10 text-zinc-200 border-white/15 hover:bg-white/15'
                    }`}
                  >
                    <Eye className="w-3 h-3" />
                    <span>{isComparingOriginal ? 'Original' : 'Compare'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={activeTab === 'beauty' ? handleResetBeauty : handleResetZoom}
                  title="Reset"
                  className="px-2.5 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-[10px] font-bold text-zinc-200 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-7.5 h-7.5 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {activeTab === 'beauty' ? (
              <div className="pt-3 space-y-3.5">
                {/* 1. Curated Natural Beauty Presets */}
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
                  {LIVE_BEAUTY_PRESETS.map((preset) => {
                    const isSelected = config.presetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectPreset(preset.id)}
                        className="flex flex-col items-center gap-1 shrink-0 cursor-pointer focus:outline-none"
                      >
                        <div
                          className={`relative w-14 h-14 rounded-2xl p-[2px] transition-all ${
                            isSelected
                              ? 'bg-gradient-to-tr from-amber-400 via-pink-500 to-cyan-400 scale-105 shadow-lg shadow-pink-500/30'
                              : 'bg-white/15 hover:bg-white/25'
                          }`}
                        >
                          <div
                            className="w-full h-full rounded-[14px] flex flex-col items-center justify-center relative overflow-hidden"
                            style={{ background: preset.swatch }}
                          >
                            {isSelected && (
                              <span className="w-4.5 h-4.5 rounded-full bg-black/75 border border-white/60 flex items-center justify-center">
                                <Check className="w-2.5 h-2.5 text-amber-300 stroke-[3]" />
                              </span>
                            )}
                            {preset.id === 'normal' && !isSelected && (
                              <span className="text-[9px] font-black text-zinc-300 tracking-tight">
                                OFF
                              </span>
                            )}
                          </div>
                        </div>
                        <span
                          className={`text-[10px] font-bold transition-colors ${
                            isSelected ? 'text-amber-300' : 'text-zinc-300'
                          }`}
                        >
                          {preset.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* 2. Fine-Tune Attribute Selector Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
                  {BEAUTY_SLIDERS.map((slider) => {
                    const Icon = slider.icon;
                    const val = config[slider.key];
                    const isSelected = activeSliderKey === slider.key;
                    return (
                      <button
                        key={slider.key}
                        type="button"
                        onClick={() => setActiveSliderKey(slider.key)}
                        className={`px-2.5 py-1.5 rounded-xl border text-[10.5px] font-bold flex items-center gap-1.5 shrink-0 cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-white text-black border-white shadow'
                            : val > 0
                            ? 'bg-amber-400/15 text-amber-200 border-amber-400/40'
                            : 'bg-white/6 text-zinc-300 border-white/10 hover:bg-white/12'
                        }`}
                      >
                        <Icon className="w-3 h-3" />
                        <span>{slider.label}</span>
                        {val > 0 && (
                          <span
                            className={`text-[9.5px] font-mono font-black ${
                              isSelected ? 'text-pink-600' : 'text-amber-300'
                            }`}
                          >
                            {val}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* 3. Active Fine-Tune Slider */}
                <div className="p-3 rounded-2xl bg-white/6 border border-white/10">
                  <div className="flex items-center justify-between mb-1.5">
                    <div>
                      <span className="text-xs font-extrabold text-white">
                        {currentSliderMeta.label}
                      </span>
                      <span className="ml-2 text-[10px] text-zinc-400">
                        {currentSliderMeta.hint}
                      </span>
                    </div>
                    <span className="text-xs font-mono font-black text-amber-300 tabular-nums">
                      {config[activeSliderKey]}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={config[activeSliderKey]}
                    onChange={(e) => {
                      const nextVal = Number(e.target.value);
                      onChangeConfig({
                        ...config,
                        [activeSliderKey]: nextVal,
                      });
                    }}
                    className="w-full h-2 bg-white/15 rounded-lg appearance-none cursor-pointer accent-amber-400"
                  />
                  <div className="mt-1.5 flex items-center justify-between text-[9.5px] text-zinc-400">
                    <span>0% Natural</span>
                    <span>50% Balanced</span>
                    <span>100% Max Smooth</span>
                  </div>
                </div>
              </div>
            ) : (
              /* TAB 2: MANUAL CAMERA ZOOM & FRAMING ADJUSTMENT */
              <div className="pt-3.5 space-y-3">
                {/* Camera Frame Mode: Wide Normal (Zero Crop-Zoom) vs Full Fill */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onChangeConfig({ ...config, fitMode: 'wide' })}
                    className={`py-2 px-3 rounded-xl text-[11px] font-extrabold border cursor-pointer transition-all ${
                      config.fitMode === 'wide'
                        ? 'bg-cyan-400 text-black border-cyan-300 shadow'
                        : 'bg-white/6 text-zinc-300 border-white/10 hover:bg-white/12'
                    }`}
                  >
                    Wide Normal (No Zoom)
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeConfig({ ...config, fitMode: 'fill' })}
                    className={`py-2 px-3 rounded-xl text-[11px] font-extrabold border cursor-pointer transition-all ${
                      config.fitMode === 'fill'
                        ? 'bg-purple-500 text-white border-purple-400 shadow'
                        : 'bg-white/6 text-zinc-300 border-white/10 hover:bg-white/12'
                    }`}
                  >
                    Full Screen Fill
                  </button>
                </div>

                <div className="p-3 rounded-2xl bg-white/6 border border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <ZoomIn className="w-4 h-4 text-cyan-300" />
                      <span className="text-xs font-extrabold text-white">Camera Zoom</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 text-[11px] font-mono font-black tabular-nums">
                      {config.zoom.toFixed(2)}x
                    </span>
                  </div>

                  <input
                    type="range"
                    min={1.0}
                    max={3.0}
                    step={0.05}
                    value={config.zoom}
                    onChange={(e) => {
                      const nextZoom = Number(e.target.value);
                      onChangeConfig({
                        ...config,
                        zoom: nextZoom,
                        panX: nextZoom <= 1.01 ? 0 : config.panX,
                        panY: nextZoom <= 1.01 ? 0 : config.panY,
                      });
                    }}
                    className="w-full h-2 bg-white/15 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />

                  <div className="grid grid-cols-5 gap-1.5">
                    {QUICK_ZOOM_LEVELS.map((z) => {
                      const active = Math.abs(config.zoom - z) < 0.06;
                      return (
                        <button
                          key={z}
                          type="button"
                          onClick={() =>
                            onChangeConfig({
                              ...config,
                              zoom: z,
                              panX: z <= 1.01 ? 0 : config.panX,
                              panY: z <= 1.01 ? 0 : config.panY,
                            })
                          }
                          className={`py-1.5 rounded-xl text-[10.5px] font-black cursor-pointer transition-all ${
                            active
                              ? 'bg-cyan-400 text-black shadow'
                              : 'bg-white/8 text-zinc-200 hover:bg-white/15 border border-white/10'
                          }`}
                        >
                          {z === 1.0 ? '1.0x' : `${z.toFixed(1)}x`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Framing / Position Adjustment (adjust where the zoomed frame points) */}
                <div className="p-3 rounded-2xl bg-white/6 border border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Move className="w-3.5 h-3.5 text-purple-300" />
                      <span className="text-xs font-extrabold text-white">
                        Adjust Zoom Position
                      </span>
                    </div>
                    {!hasZoom && (
                      <span className="text-[10px] text-zinc-400">Zoom above 1.0x to move</span>
                    )}
                  </div>

                  <div className={hasZoom ? 'space-y-2' : 'space-y-2 opacity-40 pointer-events-none'}>
                    <div>
                      <div className="flex items-center justify-between text-[10px] text-zinc-300 mb-1">
                        <span>Left ↔ Right</span>
                        <span className="font-mono">{Math.round(config.panX * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min={-1}
                        max={1}
                        step={0.05}
                        value={config.panX}
                        onChange={(e) =>
                          onChangeConfig({ ...config, panX: Number(e.target.value) })
                        }
                        className="w-full h-1.5 bg-white/15 rounded-lg appearance-none cursor-pointer accent-purple-400"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-[10px] text-zinc-300 mb-1">
                        <span>Down ↕ Up</span>
                        <span className="font-mono">{Math.round(config.panY * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min={-1}
                        max={1}
                        step={0.05}
                        value={config.panY}
                        onChange={(e) =>
                          onChangeConfig({ ...config, panY: Number(e.target.value) })
                        }
                        className="w-full h-1.5 bg-white/15 rounded-lg appearance-none cursor-pointer accent-purple-400"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
