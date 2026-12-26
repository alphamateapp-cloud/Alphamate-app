import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Gift } from '../../types';
import { GiftIconImage } from './GiftBoxMedia';

export const FLOATING_COMBO_MAX = 100;
export const FLOATING_COMBO_WINDOW_MS = 5000;

export interface FloatingComboSession {
  sessionKey: string;
  gift: Gift;
  comboCount: number;
  unitTapCost: number;
  recipientLabel: string;
  lastTapAtMs: number;
  durationMs: number;
}

interface FloatingGiftComboButtonProps {
  session: FloatingComboSession | null;
  coins: number;
  onComboTap: () => void;
  onExpire: () => void;
  bottomOffsetClassName?: string;
}

export const FloatingGiftComboButton: React.FC<FloatingGiftComboButtonProps> = ({
  session,
  coins,
  onComboTap,
  onExpire,
  bottomOffsetClassName = 'bottom-[calc(var(--app-safe-bottom,0px)+84px)]',
}) => {
  const [progress, setProgress] = useState(1);
  const [bumpTick, setBumpTick] = useState(0);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    if (!session) return;
    setBumpTick((t) => t + 1);
  }, [session?.comboCount, session?.lastTapAtMs]);

  useEffect(() => {
    if (!session) {
      setProgress(0);
      return;
    }

    const isMaxed = session.comboCount >= FLOATING_COMBO_MAX;
    const totalMs = isMaxed ? 1600 : Math.max(1500, session.durationMs || FLOATING_COMBO_WINDOW_MS);
    const startMs = session.lastTapAtMs;
    let rafId = 0;
    let expired = false;

    const tick = () => {
      const elapsed = Date.now() - startMs;
      const remaining = Math.max(0, 1 - elapsed / totalMs);
      setProgress(remaining);
      if (remaining <= 0) {
        if (!expired) {
          expired = true;
          onExpireRef.current();
        }
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    setProgress(1);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [session?.sessionKey, session?.lastTapAtMs, session?.comboCount, session?.durationMs]);

  if (!session) return null;

  const isMaxed = session.comboCount >= FLOATING_COMBO_MAX;
  const canAffordNext = !isMaxed && (session.unitTapCost <= 0 || coins >= session.unitTapCost);
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  const tierRingClass =
    session.comboCount >= 50
      ? 'from-amber-300 via-orange-500 to-rose-600'
      : session.comboCount >= 10
      ? 'from-fuchsia-500 via-rose-500 to-amber-400'
      : 'from-[#FF2A85] via-[#FF5E3A] to-[#FFB800]';

  return (
    <div
      data-no-ptr="true"
      onClick={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      className={`fixed right-3.5 ${bottomOffsetClassName} z-40 flex flex-col items-center select-none pointer-events-auto`}
    >
      {/* Floating Live Combo Multiplier Badge */}
      <div
        key={`combo-badge-${bumpTick}`}
        className={`mb-1.5 px-2.5 py-0.5 rounded-full font-black tracking-tight shadow-lg border flex items-center gap-1 transition-transform duration-150 ${
          isMaxed
            ? 'bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-500 text-black border-white/80 text-xs scale-110'
            : session.comboCount >= 10
            ? 'bg-gradient-to-r from-rose-500 via-orange-500 to-amber-400 text-white border-amber-200/70 text-xs scale-105'
            : 'bg-black/80 text-amber-300 border-pink-400/60 text-xs'
        }`}
      >
        <span className="italic tabular-nums">
          {isMaxed ? `MAX ×${FLOATING_COMBO_MAX}` : `×${session.comboCount}`}
        </span>
        {!isMaxed && (
          <span className="text-[9px] font-bold text-white/75 tabular-nums">
            /{FLOATING_COMBO_MAX}
          </span>
        )}
      </div>

      {/* Circular TikTok-Style Combo Button with Animated Countdown Ring */}
      <div className="relative w-[90px] h-[90px] flex items-center justify-center">
        {/* Subtle outer glow */}
        <div
          className={`absolute inset-1 rounded-full bg-gradient-to-br ${tierRingClass} opacity-45 blur-md pointer-events-none`}
        />

        {/* SVG Circular Countdown Ring */}
        <svg
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          viewBox="0 0 90 90"
        >
          <defs>
            <linearGradient id="alphaComboRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE066" />
              <stop offset="50%" stopColor="#FF4D8D" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          <circle
            cx="45"
            cy="45"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="4.5"
          />
          <circle
            cx="45"
            cy="45"
            r={radius}
            fill="none"
            stroke="url(#alphaComboRingGrad)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>

        {/* Main Tactile Circular Tap Target */}
        <button
          type="button"
          onClick={onComboTap}
          disabled={isMaxed}
          aria-label={`Send combo ${session.gift.name} (${session.comboCount} of ${FLOATING_COMBO_MAX})`}
          className={`relative w-[76px] h-[76px] rounded-full bg-gradient-to-br ${tierRingClass} shadow-[0_8px_24px_rgba(255,42,133,0.55)] border-2 border-white/85 flex flex-col items-center justify-center cursor-pointer active:scale-90 transition-transform duration-100 ${
            !canAffordNext && !isMaxed ? 'opacity-70 saturate-50' : ''
          }`}
        >
          <GiftIconImage
            gift={session.gift}
            className="w-8 h-8 object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
            emojiClassName="text-2xl leading-none drop-shadow"
          />
          <span className="mt-0.5 text-[11px] font-black tracking-[0.09em] text-white uppercase leading-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">
            {isMaxed ? 'MAX!' : 'COMBO'}
          </span>
          <span className="mt-0.5 text-[9px] font-extrabold text-amber-100 leading-none tabular-nums drop-shadow">
            🪙 {session.unitTapCost.toLocaleString()}
          </span>
        </button>

        {/* Subtle Dismiss Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onExpire();
          }}
          aria-label="Close combo button"
          className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-black/80 border border-white/30 text-white/85 flex items-center justify-center shadow active:scale-90 cursor-pointer"
        >
          <X className="w-3 h-3" />
        </button>
      </div>

      {/* Compact Recipient / Gift Hint */}
      {session.recipientLabel && (
        <div className="mt-1 max-w-[104px] px-2 py-0.5 rounded-full bg-black/70 border border-white/15 text-[9px] font-semibold text-white/90 truncate text-center">
          {session.recipientLabel}
        </div>
      )}
    </div>
  );
};
