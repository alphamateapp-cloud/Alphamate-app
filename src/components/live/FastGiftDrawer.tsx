import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Check, Crown, Flame, Gift as GiftIcon, Layers, ListOrdered, Sparkles, Users, X } from 'lucide-react';
import { Gift } from '../../types';
import { GiftCacheBadge, GiftCacheBar, GiftIconImage } from './GiftBoxMedia';
import { DEFAULT_AVATAR_URL, safeImageSrc } from '../../utils/imageHd';
import {
  getGiftMediaCacheSnapshot,
  getGiftPrimaryAnimationUrl,
  isGiftAnimationCached,
  subscribeGiftMediaCache,
  syncAdminGiftsCache,
  warmGiftForInstantPlayback,
} from '../../services/giftMediaCache';

export type GiftPlaybackMode = 'all' | 'sequential';

export interface FastGiftRecipient {
  id: string;
  displayName: string;
  avatar: string;
  seatLabel: string;
  isHost?: boolean;
  vipTier?: number;
}

interface FastGiftCardProps {
  gift: Gift;
  isSelected: boolean;
  isCached: boolean;
  isDownloading: boolean;
  isFailed: boolean;
  showTierBadges?: boolean;
  onSelect: (gift: Gift) => void;
}

const FastGiftCard: React.FC<FastGiftCardProps> = React.memo(
  ({ gift, isSelected, isCached, isDownloading, isFailed, showTierBadges = false, onSelect }) => {
    const isTestGift = Boolean(gift.isTestGift || gift.advancedConfig?.isTestGift);
    const isAdvanced = Boolean(gift.advancedConfig);
    const cost = gift.costInCoins ?? gift.coins;
    const isMythic = showTierBadges && !isTestGift && cost >= 19999;
    const isEpic = showTierBadges && !isTestGift && cost >= 1999 && !isMythic;

    return (
      <div
        className={`relative rounded-2xl select-none ${
          isSelected
            ? 'bg-[#2C164F] border-2 border-[#EC4899]'
            : isTestGift
            ? 'bg-[#14253B] border border-cyan-400/45'
            : 'bg-[#1D1438] border border-white/10'
        }`}
        style={{ contain: 'layout style' }}
      >
        <button
          type="button"
          onClick={() => onSelect(gift)}
          className="w-full h-full rounded-2xl p-2 flex flex-col items-center justify-center text-center cursor-pointer"
        >
          {isTestGift && (
            <span className="absolute -top-1.5 -right-1 px-1.5 rounded bg-cyan-600 text-[7px] font-black text-white">
              TEST
            </span>
          )}
          {!isTestGift && isAdvanced && (
            <span className="absolute -top-1.5 -left-1 px-1 rounded bg-emerald-600 text-[6.5px] font-black text-white uppercase">
              {gift.advancedConfig?.format}
            </span>
          )}
          {isMythic && (
            <span className="absolute -top-1.5 -right-1 px-1 rounded bg-red-600 text-[7px] font-black text-white">
              MYTHIC
            </span>
          )}
          {isEpic && (
            <span className="absolute -top-1.5 -right-1 px-1 rounded bg-purple-600 text-[7px] font-black text-white">
              VIP
            </span>
          )}
          <GiftIconImage
            gift={gift}
            className="w-10 h-10 object-contain mb-1"
            emojiClassName="text-2xl mb-1"
          />
          <span className="text-[10px] font-bold text-white truncate w-full">{gift.name}</span>
          <span className="text-[10px] text-amber-400 font-semibold mt-0.5 tabular-nums">
            {cost.toLocaleString()}
          </span>
        </button>
        <GiftCacheBadge
          gift={gift}
          cachedOverride={isCached}
          downloadingOverride={isDownloading}
          failedOverride={isFailed}
        />
      </div>
    );
  }
);

export interface FastGiftSendOptions {
  keepDrawerOpen?: boolean;
  comboCount?: number;
}

interface FastGiftDrawerProps {
  isOpen: boolean;
  mode: 'party' | 'live';
  gifts: Gift[];
  selectedGift: Gift | null;
  coins: number;
  recipientLabel?: string;
  seatedRecipients?: FastGiftRecipient[];
  selectedRecipientIds?: string[];
  onToggleRecipient?: (userId: string) => void;
  onToggleSelectAll?: () => void;
  quantityMultiplier?: number;
  playbackMode?: GiftPlaybackMode;
  onChangePlaybackMode?: (mode: GiftPlaybackMode) => void;
  onSelectGift: (gift: Gift) => void;
  onSelectQuantity?: (qty: number) => void;
  onSend: (options?: FastGiftSendOptions) => void;
  onClose: () => void;
  onRecharge: () => void;
  onOpenLuckyDraw?: () => void;
}

const LIVE_QUANTITIES = [1, 5, 10, 66, 99, 188, 520] as const;
const COMBO_WINDOW_MS = 4500;

/**
 * High-performance isolated Gift Drawer component.
 * - Completely decoupled from high-frequency Party Room / Live Stream re-renders via React.memo.
 * - Marked `data-no-ptr="true"` and stops touch bubbling so PullToRefresh NEVER blocks or slows scroll.
 * - In Party Room mode, features a Seated Multi-Recipient DP Bar with Select All & live total cost.
 * - Includes smooth continuous Combo sending with live xN counter without closing the Gift Box.
 */
const FastGiftDrawerInner: React.FC<FastGiftDrawerProps> = ({
  isOpen,
  mode,
  gifts,
  selectedGift,
  coins,
  recipientLabel,
  seatedRecipients,
  selectedRecipientIds,
  onToggleRecipient,
  onToggleSelectAll,
  quantityMultiplier = 1,
  playbackMode = 'sequential',
  onChangePlaybackMode,
  onSelectGift,
  onSelectQuantity,
  onSend,
  onClose,
  onRecharge,
  onOpenLuckyDraw,
}) => {
  const [cacheSnapshot, setCacheSnapshot] = useState(() => getGiftMediaCacheSnapshot());
  const [priceSortOrder, setPriceSortOrder] = useState<'default' | 'desc' | 'asc'>('desc');
  const [comboCount, setComboCount] = useState<number>(0);
  const [comboGiftId, setComboGiftId] = useState<string | null>(null);
  const comboResetTimerRef = useRef<number | null>(null);
  const giftGridRef = useRef<HTMLDivElement | null>(null);

  const sortedGifts = useMemo(() => {
    if (priceSortOrder === 'default') return gifts;
    return [...gifts].sort((a, b) => {
      const costA = Number(a.costInCoins ?? a.coins ?? 0);
      const costB = Number(b.costInCoins ?? b.coins ?? 0);
      if (costA !== costB) {
        return priceSortOrder === 'desc' ? costB - costA : costA - costB;
      }
      return String(a.name || '').localeCompare(String(b.name || ''));
    });
  }, [gifts, priceSortOrder]);

  const handleToggleSortOrder = (nextOrder: 'desc' | 'asc') => {
    setPriceSortOrder(nextOrder);
    if (giftGridRef.current) {
      giftGridRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Always invoke latest parent callbacks without breaking React.memo isolation during scroll
  const callbacksRef = React.useRef({
    onSelectGift,
    onSelectQuantity,
    onSend,
    onClose,
    onRecharge,
    onOpenLuckyDraw,
    onChangePlaybackMode,
    onToggleRecipient,
    onToggleSelectAll,
  });
  callbacksRef.current = {
    onSelectGift,
    onSelectQuantity,
    onSend,
    onClose,
    onRecharge,
    onOpenLuckyDraw,
    onChangePlaybackMode,
    onToggleRecipient,
    onToggleSelectAll,
  };

  const resetComboSession = React.useCallback(() => {
    if (comboResetTimerRef.current !== null) {
      window.clearTimeout(comboResetTimerRef.current);
      comboResetTimerRef.current = null;
    }
    setComboCount(0);
    setComboGiftId(null);
  }, []);

  const handleSelectGift = React.useCallback(
    (g: Gift) => {
      if (g.id !== comboGiftId) {
        resetComboSession();
      }
      warmGiftForInstantPlayback(g);
      callbacksRef.current.onSelectGift(g);
    },
    [comboGiftId, resetComboSession]
  );

  useEffect(() => {
    if (!isOpen) {
      resetComboSession();
      return;
    }
    setCacheSnapshot(getGiftMediaCacheSnapshot());
    if (selectedGift) {
      warmGiftForInstantPlayback(selectedGift);
    }
    sortedGifts.slice(0, 6).forEach((g) => warmGiftForInstantPlayback(g));
    if (gifts.length > 0) {
      void syncAdminGiftsCache(gifts);
    }
    return subscribeGiftMediaCache(() => {
      setCacheSnapshot(getGiftMediaCacheSnapshot());
    });
  }, [isOpen, resetComboSession, selectedGift, sortedGifts, gifts]);

  useEffect(() => {
    return () => {
      if (comboResetTimerRef.current !== null) {
        window.clearTimeout(comboResetTimerRef.current);
      }
    };
  }, []);

  if (!isOpen) return null;

  const hasMultiSelectRecipients =
    Array.isArray(seatedRecipients) &&
    (mode === 'party' || seatedRecipients.length > 0);
  const availableRecipients = hasMultiSelectRecipients ? seatedRecipients || [] : [];
  const selectedIdSet = new Set(
    hasMultiSelectRecipients
      ? (selectedRecipientIds || []).filter((id) => availableRecipients.some((r) => r.id === id))
      : []
  );
  const selectedRecipientsList = hasMultiSelectRecipients
    ? availableRecipients.filter((r) => selectedIdSet.has(r.id))
    : [];
  const selectedCount = selectedRecipientsList.length;
  const allRecipientsSelected =
    availableRecipients.length > 0 && selectedCount === availableRecipients.length;

  const activeGift = selectedGift || sortedGifts[0] || null;
  const unitCost = activeGift ? activeGift.costInCoins ?? activeGift.coins : 0;
  const effectiveQty = mode === 'live' ? Math.max(1, quantityMultiplier) : 1;
  const effectiveRecipientCount = hasMultiSelectRecipients ? selectedCount : 1;
  const effectiveMultiplier = effectiveQty * effectiveRecipientCount;
  const totalCost = unitCost * effectiveMultiplier;
  const hasValidRecipient =
    Boolean(activeGift) && (!hasMultiSelectRecipients || selectedCount > 0 || Boolean(recipientLabel));
  const canAfford = Boolean(activeGift) && hasValidRecipient && (totalCost > 0 ? coins >= totalCost : coins >= unitCost);

  const selectedSummaryText = hasMultiSelectRecipients
    ? selectedCount === 0
      ? recipientLabel || 'Select recipients'
      : selectedCount === 1
      ? selectedRecipientsList[0].displayName
      : allRecipientsSelected && selectedCount > 2
      ? `All (${selectedCount})`
      : `${selectedCount} recipients`
    : recipientLabel || '';

  const handleComboSendTap = () => {
    if (!activeGift) return;
    const nextCombo = comboGiftId === activeGift.id ? comboCount + 1 : 1;
    setComboGiftId(activeGift.id);
    setComboCount(nextCombo);
    if (comboResetTimerRef.current !== null) {
      window.clearTimeout(comboResetTimerRef.current);
    }
    comboResetTimerRef.current = window.setTimeout(() => {
      setComboCount(0);
      setComboGiftId(null);
      comboResetTimerRef.current = null;
    }, COMBO_WINDOW_MS);

    callbacksRef.current.onSend({ keepDrawerOpen: true, comboCount: nextCombo });
  };

  return (
    <div
      data-no-ptr="true"
      onClick={() => callbacksRef.current.onClose()}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      className="fixed inset-0 z-50 bg-black/65 flex flex-col justify-end"
    >
      <div
        data-no-ptr="true"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md mx-auto rounded-t-3xl bg-[#160E2C] border-t border-[#A855F7]/30 p-4 pb-[max(1rem,var(--app-safe-bottom,0px))] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-2.5 border-b border-[#A855F7]/15 gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            {mode === 'live' && <GiftIcon className="w-4 h-4 text-amber-400 shrink-0" />}
            <span className="text-sm font-bold text-white truncate">
              {mode === 'party' ? 'Party Room Gifts' : 'Send Virtual Gift'}
            </span>
            {mode === 'party' ? (
              <span className="text-xs text-amber-400 font-bold shrink-0 tabular-nums">
                💰 {coins.toLocaleString()}
              </span>
            ) : recipientLabel ? (
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-900/60 border border-purple-500/40 text-purple-200 truncate max-w-[100px]">
                {recipientLabel}
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* Two Compact Price Sort Arrows: High -> Low (↓) & Low -> High (↑) */}
            <div
              className="flex items-center rounded-full bg-white/5 border border-white/15 p-0.5"
              role="group"
              aria-label="Sort gifts by price"
            >
              <button
                type="button"
                onClick={() => handleToggleSortOrder('desc')}
                title="High to Low (Most Expensive First)"
                aria-label="Sort High to Low"
                aria-pressed={priceSortOrder === 'desc'}
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                  priceSortOrder === 'desc'
                    ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-sm'
                    : 'text-zinc-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleToggleSortOrder('asc')}
                title="Low to High (Cheapest First)"
                aria-label="Sort Low to High"
                aria-pressed={priceSortOrder === 'asc'}
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                  priceSortOrder === 'asc'
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-sm'
                    : 'text-zinc-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>

            {mode === 'live' && (
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 border border-amber-400/30">
                <span className="text-[11px] text-amber-400 font-black tabular-nums">
                  💰 {coins.toLocaleString()}
                </span>
              </div>
            )}
            {mode === 'live' && onOpenLuckyDraw && (
              <button
                type="button"
                onClick={() => callbacksRef.current.onOpenLuckyDraw?.()}
                className="px-2 py-1 rounded-full bg-gradient-to-r from-amber-400 to-[#EC4899] text-black font-black text-[10px] cursor-pointer flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3 text-amber-950" />
                <span>Lucky</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => callbacksRef.current.onRecharge()}
              className="px-2.5 py-1 rounded-full bg-[#7928CA] text-white text-[10px] font-bold cursor-pointer"
            >
              + Recharge
            </button>
            <button
              type="button"
              onClick={() => callbacksRef.current.onClose()}
              aria-label="Close Gift Drawer"
              className="w-7 h-7 rounded-full bg-white/10 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Seated Multi-Recipient Selector Bar (Party Room & Solo Live Multi-Guest Mode) */}
        {hasMultiSelectRecipients && (
          <div className="mt-2.5 mb-1.5 rounded-2xl bg-[#1D1338] border border-[#A855F7]/25 px-2.5 py-2">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <Users className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                <span className="text-[10.5px] font-bold text-zinc-200 truncate">
                  Send to:
                </span>
                <span className="text-[10px] font-extrabold text-amber-300 truncate">
                  {selectedCount === 0
                    ? 'Tap users below'
                    : selectedCount === 1
                    ? selectedRecipientsList[0].displayName
                    : `${selectedCount} ${mode === 'live' ? 'participants' : 'seated users'}`}
                </span>
              </div>

              {Boolean(onToggleSelectAll) && (
                <button
                  type="button"
                  disabled={availableRecipients.length === 0}
                  onClick={() => callbacksRef.current.onToggleSelectAll?.()}
                  aria-pressed={allRecipientsSelected}
                  className={`px-2.5 py-1 rounded-xl text-[10px] font-extrabold flex items-center gap-1 transition-all cursor-pointer shrink-0 disabled:opacity-40 ${
                    allRecipientsSelected
                      ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-sm ring-1 ring-pink-300/60'
                      : 'bg-white/10 text-zinc-100 hover:bg-white/15 border border-white/15'
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full flex items-center justify-center border ${
                      allRecipientsSelected
                        ? 'bg-white text-[#7928CA] border-white'
                        : 'border-white/50 text-transparent'
                    }`}
                  >
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                  <span>{allRecipientsSelected ? `All (${availableRecipients.length})` : 'Select All'}</span>
                </button>
              )}
            </div>

            {availableRecipients.length === 0 ? (
              <div className="text-[10.5px] text-zinc-400 py-1.5 text-center">
                No seated users available right now
              </div>
            ) : (
              <div
                data-no-ptr="true"
                className="flex items-center gap-2 overflow-x-auto scrollbar-none py-0.5 touch-pan-x"
              >
                {availableRecipients.map((recipient) => {
                  const isChecked = selectedIdSet.has(recipient.id);
                  return (
                    <button
                      key={recipient.id}
                      type="button"
                      onClick={() => callbacksRef.current.onToggleRecipient?.(recipient.id)}
                      aria-pressed={isChecked}
                      title={`${recipient.displayName} (${recipient.seatLabel})`}
                      className="flex flex-col items-center gap-0.5 shrink-0 w-[52px] cursor-pointer group active:scale-95 transition-transform"
                    >
                      <div className="relative">
                        <div
                          className={`w-9 h-9 rounded-full p-[1.5px] transition-all ${
                            isChecked
                              ? 'bg-gradient-to-tr from-[#EC4899] via-amber-400 to-[#A855F7] shadow-[0_0_10px_rgba(236,72,153,0.55)]'
                              : 'bg-white/20 opacity-75 group-hover:opacity-100'
                          }`}
                        >
                          <img
                            src={safeImageSrc(recipient.avatar, DEFAULT_AVATAR_URL)}
                            alt={recipient.displayName}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              const img = e.currentTarget;
                              if (img.dataset.fallbackApplied === '1') return;
                              img.dataset.fallbackApplied = '1';
                              img.src = DEFAULT_AVATAR_URL;
                            }}
                            className="w-full h-full rounded-full object-cover bg-[#120826]"
                          />
                        </div>

                        {/* Host Crown Indicator */}
                        {recipient.isHost && (
                          <span className="absolute -top-1 -left-1 w-3.5 h-3.5 rounded-full bg-amber-400 text-black flex items-center justify-center border border-[#160E2C] shadow-sm">
                            <Crown className="w-2 h-2 fill-current" />
                          </span>
                        )}

                        {/* Selection Checkbox Badge */}
                        <span
                          className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center border transition-all ${
                            isChecked
                              ? 'bg-emerald-500 text-black border-[#160E2C] shadow-sm'
                              : 'bg-[#120826]/90 text-transparent border-white/45'
                          }`}
                        >
                          <Check className="w-2.5 h-2.5 stroke-[3.2]" />
                        </span>
                      </div>

                      <span
                        className={`text-[9.5px] leading-tight truncate w-full text-center ${
                          isChecked ? 'text-white font-bold' : 'text-zinc-400 font-medium'
                        }`}
                      >
                        {recipient.displayName.split(' ')[0]}
                      </span>
                      <span className="text-[8px] leading-none text-purple-300/80 truncate w-full text-center">
                        {recipient.seatLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {mode === 'live' && onChangePlaybackMode && !hasMultiSelectRecipients && (
            <div className="mt-2.5 mb-1.5 flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-2xl bg-[#1D1338] border border-[#A855F7]/25">
              <span className="text-[10.5px] font-bold text-zinc-300 shrink-0">Playback:</span>
              <div className="grid grid-cols-2 gap-1.5 flex-1">
                <button
                  type="button"
                  onClick={() => callbacksRef.current.onChangePlaybackMode?.('all')}
                  aria-pressed={playbackMode === 'all'}
                  className={`h-7 px-2.5 rounded-xl text-[10.5px] font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    playbackMode === 'all'
                      ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-sm'
                      : 'bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5 shrink-0" />
                  <span>Play All</span>
                </button>
                <button
                  type="button"
                  onClick={() => callbacksRef.current.onChangePlaybackMode?.('sequential')}
                  aria-pressed={playbackMode === 'sequential'}
                  className={`h-7 px-2.5 rounded-xl text-[10.5px] font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    playbackMode === 'sequential'
                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-black shadow-sm'
                      : 'bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <ListOrdered className="w-3.5 h-3.5 shrink-0" />
                  <span>Play One by One</span>
                </button>
              </div>
            </div>
        )}

        {/* On-device Gift Animation Cache Bar */}
        {sortedGifts.length > 0 && <GiftCacheBar gifts={sortedGifts} />}

        {/* Ultra-Fast Native GPU-Accelerated Scroll Grid */}
        {sortedGifts.length === 0 ? (
          <div className="py-10 px-4 text-center flex flex-col items-center justify-center min-h-[176px]">
            <div className="w-12 h-12 rounded-2xl bg-[#1D1438] border border-white/10 flex items-center justify-center mb-2.5">
              <GiftIcon className="w-6 h-6 text-purple-300" />
            </div>
            <p className="text-xs font-bold text-white">No Gifts Available Yet</p>
            <p className="text-[11px] text-zinc-400 mt-1 max-w-[240px]">
              New gifts added by Admin will appear here automatically.
            </p>
          </div>
        ) : (
          <div
            ref={giftGridRef}
            data-no-ptr="true"
            className="grid grid-cols-4 gap-2 py-2.5 max-h-[38vh] min-h-[176px] overflow-y-auto overscroll-contain touch-pan-y"
            style={{
              WebkitOverflowScrolling: 'touch',
              willChange: 'scroll-position',
              contain: 'layout style',
            }}
          >
            {sortedGifts.map((g) => {
              const animUrl = getGiftPrimaryAnimationUrl(g);
              return (
                <FastGiftCard
                  key={g.id}
                  gift={g}
                  isSelected={activeGift?.id === g.id}
                  isCached={Boolean(animUrl && (cacheSnapshot.cachedUrls.has(animUrl) || isGiftAnimationCached(g)))}
                  isDownloading={Boolean(animUrl && cacheSnapshot.downloadingUrls.has(animUrl))}
                  isFailed={Boolean(
                    animUrl &&
                      cacheSnapshot.failedUrls.has(animUrl) &&
                      !cacheSnapshot.cachedUrls.has(animUrl) &&
                      !cacheSnapshot.downloadingUrls.has(animUrl)
                  )}
                  showTierBadges={mode === 'live'}
                  onSelect={handleSelectGift}
                />
              );
            })}
          </div>
        )}

        {/* Quantity Multiplier Bar (Live Stream mode) */}
        {mode === 'live' && onSelectQuantity && activeGift && (
          <div className="pt-2 pb-2 border-t border-[#A855F7]/15 flex items-center justify-between gap-1.5">
            <span className="text-[11px] font-bold text-zinc-400 shrink-0">Quantity:</span>
            <div className="flex items-center gap-1 overflow-x-auto py-0.5">
              {LIVE_QUANTITIES.map((num) => {
                const isActive = quantityMultiplier === num;
                return (
                  <button
                    type="button"
                    key={num}
                    onClick={() => callbacksRef.current.onSelectQuantity?.(num)}
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-black cursor-pointer shrink-0 ${
                      isActive
                        ? 'bg-gradient-to-r from-amber-400 to-pink-500 text-black'
                        : 'bg-[#221642] text-zinc-300 border border-white/5'
                    }`}
                  >
                    x{num}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Selected Gift Footer with Exact Multi-Recipient Total Cost + Send & Combo */}
        {activeGift && (
          <div className="flex items-center justify-between pt-2 border-t border-[#A855F7]/15 gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <GiftIconImage
                gift={activeGift}
                className="w-8 h-8 object-contain rounded-lg shrink-0"
                emojiClassName="text-xl shrink-0"
              />
              <div className="min-w-0">
                <div className="text-xs font-bold text-white truncate">{activeGift.name}</div>
                <div className="text-[10px] text-amber-300 font-semibold tabular-nums truncate">
                  {hasMultiSelectRecipients && selectedCount > 1
                    ? effectiveQty > 1
                      ? `${selectedCount} × ${effectiveQty} × ${unitCost.toLocaleString()} = ${totalCost.toLocaleString()} 💰`
                      : `${selectedCount} × ${unitCost.toLocaleString()} = ${totalCost.toLocaleString()} 💰`
                    : `${(totalCost > 0 ? totalCost : unitCost).toLocaleString()} 💰`}
                  {selectedSummaryText ? ` • ${selectedSummaryText}` : ''}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {/* Continuous Combo Button: Tap repeatedly to fire smooth combo sequences without closing drawer */}
              <button
                type="button"
                onClick={handleComboSendTap}
                disabled={!canAfford}
                className={`px-3 py-2.5 rounded-xl font-black text-xs shadow-lg active:scale-90 transition-transform cursor-pointer flex items-center gap-1 shrink-0 disabled:opacity-45 disabled:cursor-not-allowed ${
                  comboCount > 0 && comboGiftId === activeGift.id
                    ? 'bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-black ring-2 ring-amber-200/80'
                    : 'bg-gradient-to-r from-amber-500 to-orange-500 text-black'
                }`}
                title="Tap repeatedly to send a continuous Combo without closing Gift Box"
              >
                <Flame className="w-3.5 h-3.5 fill-current shrink-0" />
                <span className="tabular-nums">
                  {comboCount > 0 && comboGiftId === activeGift.id ? `Combo x${comboCount}` : 'Combo'}
                </span>
              </button>

              <button
                type="button"
                disabled={!hasValidRecipient}
                onClick={() => {
                  resetComboSession();
                  callbacksRef.current.onSend({ keepDrawerOpen: false, comboCount: 1 });
                }}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white font-bold text-xs shadow-lg active:scale-95 cursor-pointer shrink-0 disabled:opacity-45 disabled:cursor-not-allowed"
              >
                {hasMultiSelectRecipients && selectedCount > 1
                  ? `Send (${selectedCount})`
                  : 'Send'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function areRecipientListsEqual(a?: FastGiftRecipient[], b?: FastGiftRecipient[]): boolean {
  if (a === b) return true;
  if (!a || !b || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (
      a[i].id !== b[i].id ||
      a[i].avatar !== b[i].avatar ||
      a[i].displayName !== b[i].displayName ||
      a[i].seatLabel !== b[i].seatLabel
    ) {
      return false;
    }
  }
  return true;
}

function areStringArraysEqual(a?: string[], b?: string[]): boolean {
  if (a === b) return true;
  if (!a || !b || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

export const FastGiftDrawer = React.memo(FastGiftDrawerInner, (prev, next) => {
  if (!prev.isOpen && !next.isOpen) return true;
  return (
    prev.isOpen === next.isOpen &&
    prev.mode === next.mode &&
    prev.gifts === next.gifts &&
    prev.selectedGift?.id === next.selectedGift?.id &&
    prev.coins === next.coins &&
    prev.recipientLabel === next.recipientLabel &&
    prev.quantityMultiplier === next.quantityMultiplier &&
    prev.playbackMode === next.playbackMode &&
    areRecipientListsEqual(prev.seatedRecipients, next.seatedRecipients) &&
    areStringArraysEqual(prev.selectedRecipientIds, next.selectedRecipientIds)
  );
});
