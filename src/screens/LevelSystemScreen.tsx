import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { PullToRefresh } from '../components/common/PullToRefresh';
import { VIP_TIER_CONFIGS, VipAvatarFrame } from '../components/brand/VipAvatarFrame';
import {
  ALL_LEVELS_0_TO_50,
  LEVEL_TIER_GROUPS,
  MAX_LEVEL,
  LevelTierName,
  formatCoinsCompact,
  getActiveVipLevelStep,
  getLevelConfig,
  getLevelConfigVersion,
  getLevelProgressStats,
  getNextLevelConfig,
  getNextVipUnlockInfo,
  subscribeLevelConfigChanges,
} from '../data/levelData';
import {
  buildMergedLeaderboardList,
  getCurrentDayKey,
  getCurrentHourKey,
} from '../services/leaderboardService';
import {
  ArrowLeft,
  Crown,
  Sparkles,
  Check,
  Lock,
  ShoppingBag,
  Zap,
  Target,
  Coins,
  ArrowUpRight,
  LayoutGrid,
  Trophy,
  X,
} from 'lucide-react';
import { LevelBadgeIcon } from '../components/brand/LevelBadgeIcon';

export const LevelSystemScreen: React.FC = () => {
  const {
    currentUser,
    firebaseUser,
    realUsers,
    firestoreLeaderboardEntries,
    leaderboardMonthKey,
    leaderboardWeekKey,
    navigateBack,
    setCurrentScreen,
    updateUserProfile,
    refreshScope,
  } = useApp();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [selectedTab, setSelectedTab] = useState<'levels' | 'vips' | 'tiers' | 'leaderboard'>('levels');
  const [tierFilter, setTierFilter] = useState<'ALL' | LevelTierName>('ALL');
  const [activeLeaderboard, setActiveLeaderboard] = useState<'Daily' | 'Weekly' | 'AllTime'>('Daily');
  const [showChartModal, setShowChartModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [, setConfigVersion] = useState<number>(() => getLevelConfigVersion());

  useEffect(() => {
    return subscribeLevelConfigChanges(() => {
      setConfigVersion(getLevelConfigVersion());
    });
  }, []);

  const currentLevelRef = useRef<HTMLDivElement>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const vipStep = getActiveVipLevelStep();

  // Authoritative cumulative gifted-coin progression (Levels 0-50 & VIP 0-12)
  const levelStats = getLevelProgressStats({
    totalCoinsSpent: currentUser.totalCoinsSpent,
    xp: currentUser.xp,
    level: currentUser.level,
  });
  const currentLvlConfig = getLevelConfig(levelStats.level);
  const nextLvlConfig = getNextLevelConfig(levelStats.level);
  const nextVipInfo = getNextVipUnlockInfo(levelStats.level, levelStats.effectiveCoinsSpent);

  const coinsRemainingForNext = levelStats.coinsRemainingForNextLevel;
  const progressRatio = levelStats.isMaxLevel
    ? 100
    : levelStats.coinsIntoCurrentLevel > 0
    ? Math.max(2, levelStats.progressPercent)
    : 0;

  // Filtered levels for tab 1
  const filteredLevels = ALL_LEVELS_0_TO_50.filter((item) => {
    if (tierFilter === 'ALL') return true;
    return item.tier === tierFilter;
  });

  // Jump to current user level in the 0-50 list
  const scrollToMyLevel = () => {
    setTierFilter('ALL');
    setTimeout(() => {
      currentLevelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const maxLevelCoins = getLevelConfig(MAX_LEVEL).totalCumulativeCoins;

  const myUid = firebaseUser?.uid || currentUser.id;
  const { ranked: realRankedGifters, myRank: myLeaderboardRank, myEntry: myLeaderboardEntry } = useMemo(() => {
    const scope =
      activeLeaderboard === 'Daily'
        ? 'daily'
        : activeLeaderboard === 'Weekly'
        ? 'weekly'
        : 'global';
    return buildMergedLeaderboardList({
      firestoreEntries: firestoreLeaderboardEntries,
      currentUser,
      activeUid: myUid,
      allRealUsers: realUsers,
      monthKey: leaderboardMonthKey,
      currentWeekKey: leaderboardWeekKey,
      currentDayKey: getCurrentDayKey(),
      currentHourKey: getCurrentHourKey(),
      scope,
      role: 'gifters',
      metric: 'gifts',
      isCurrentMonth: true,
    });
  }, [
    activeLeaderboard,
    firestoreLeaderboardEntries,
    currentUser,
    myUid,
    realUsers,
    leaderboardMonthKey,
    leaderboardWeekKey,
  ]);

  const leaderboardUsers = useMemo(
    () =>
      realRankedGifters.map((entry) => ({
        uid: entry.uid,
        rank: entry.rank,
        name: entry.uid === myUid ? `${entry.displayName} (You)` : entry.displayName,
        isMe: entry.uid === myUid,
        level: entry.level,
        vipTier: entry.vipTier,
        coins: formatCoinsCompact(entry.displayGiftsCoins),
        tier: getLevelConfig(entry.level).tier,
      })),
    [realRankedGifters, myUid]
  );

  return (
    <div
      ref={scrollContainerRef}
      className="relative w-full h-full min-h-screen pb-32 bg-[#09070F] text-white overflow-y-auto"
    >
      <PullToRefresh
        scrollContainerRef={scrollContainerRef}
        label="Refreshing levels..."
        onRefresh={() => refreshScope('levels')}
      />

      {toastMessage && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#180E2C]/95 border border-[#A855F7]/40 text-white text-xs font-bold shadow-2xl backdrop-blur-md flex items-center gap-2 animate-bounce pointer-events-none">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header */}
      <div className="sticky top-0 z-30 w-full bg-[#09070F]/90 backdrop-blur-md border-b border-[#A855F7]/15 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={navigateBack}
            className="w-8 h-8 rounded-full bg-[#1A1133] flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-base font-black text-white flex items-center gap-1.5">
              <span>Levels 0 – {MAX_LEVEL} & 12 VIPs</span>
            </h1>
            <p className="text-[10px] text-zinc-400">
              Official Coin Target & VIP Unlock Every {vipStep} Levels
            </p>
          </div>
        </div>

        <button
          onClick={() => setCurrentScreen('store')}
          className="flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold shadow-md shadow-[#7928CA]/40 cursor-pointer hover:brightness-110 active:scale-95 transition-all"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Store</span>
        </button>
      </div>

      {/* SECTION 1: USER PROGRESSION CARD */}
      <div className="p-4">
        <div className="relative rounded-3xl p-4 sm:p-5 overflow-hidden bg-gradient-to-tr from-[#1E0F38] via-[#33175E] to-[#140A28] border border-[#A855F7]/30 shadow-2xl">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#EC4899]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#7928CA]/25 rounded-full blur-3xl pointer-events-none" />

          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3.5">
            <div className="flex items-center gap-3">
              <VipAvatarFrame
                avatarUrl={currentUser.avatar}
                vipTier={currentUser.vipTier}
                size="md"
                showCrownBadge={true}
              />
              <div>
                <span className="text-[10px] font-black text-amber-400 uppercase tracking-wider flex items-center gap-1">
                  <Crown className="w-3.5 h-3.5 fill-amber-400" />
                  <span>VIP {currentUser.vipTier} • {currentLvlConfig.tier} Tier {currentLvlConfig.tierBadge}</span>
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                  <span>Level {levelStats.level}</span>
                  <span className="text-xs sm:text-sm text-zinc-400 font-normal">/ {MAX_LEVEL}</span>
                </h2>
              </div>
            </div>

            <button
              onClick={scrollToMyLevel}
              className="self-start sm:self-auto px-3 py-1 rounded-xl bg-[#221340] border border-[#A855F7]/40 text-[#C084FC] hover:text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Target className="w-3.5 h-3.5 text-amber-400" />
              <span>Locate My Level</span>
            </button>
          </div>

          <div className="relative p-3 rounded-2xl bg-black/45 border border-white/10 mb-3 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400 flex items-center gap-1">
                <Coins className="w-3.5 h-3.5 text-amber-400" />
                <span>Total Coins Gifted:</span>
              </span>
              <span className="font-mono font-bold text-amber-300 tabular-nums">
                {levelStats.effectiveCoinsSpent.toLocaleString()} Coins
              </span>
            </div>

            {nextLvlConfig ? (
              <>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-300 flex items-center gap-1 font-semibold">
                    <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Next Level {nextLvlConfig.level} Target:</span>
                  </span>
                  <span className="font-mono font-extrabold text-white tabular-nums">
                    {nextLvlConfig.totalCumulativeCoins.toLocaleString()} Coins
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] pt-1 border-t border-white/5">
                  <span className="text-[#C084FC] font-bold">
                    Coins Needed for Level {nextLvlConfig.level}:
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30 tabular-nums">
                    {coinsRemainingForNext.toLocaleString()} Coins ({levelStats.progressPercent}%)
                  </span>
                </div>
              </>
            ) : (
              <div className="text-center text-xs text-amber-300 font-bold">
                👑 Final Level {MAX_LEVEL} Legend Reached! Supreme Prestige
              </div>
            )}
          </div>

          <div className="relative w-full h-3 rounded-full bg-black/60 overflow-hidden p-[1.5px] border border-white/10 mb-2">
            <div
              className="h-full bg-gradient-to-r from-[#7928CA] via-[#A855F7] to-[#EC4899] rounded-full transition-all duration-500 shadow-[0_0_12px_#A855F7]"
              style={{ width: `${progressRatio}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[10.5px] sm:text-[11px] text-zinc-300 font-medium">
            <span>Lv.{levelStats.level}</span>
            {nextVipInfo && !nextVipInfo.isMaxVip ? (
              <span className="text-amber-300 font-bold flex items-center gap-1">
                <Crown className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span>
                  Next VIP {nextVipInfo.nextVipTier} at Lv.{nextVipInfo.targetLevel} ({formatCoinsCompact(nextVipInfo.requiredCoins)} Coins)
                </span>
              </span>
            ) : (
              <span className="text-amber-300 font-bold">All 12 VIP Tiers Unlocked! 👑</span>
            )}
            <span>Lv.{MAX_LEVEL}</span>
          </div>
        </div>
      </div>

      {/* SECTION 2: SUB-NAVIGATION TABS */}
      <div className="px-4 mb-3">
        <div className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-[#140A26] border border-white/5 text-center">
          <button
            onClick={() => setSelectedTab('levels')}
            className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedTab === 'levels'
                ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            0 – {MAX_LEVEL}
          </button>
          <button
            onClick={() => setSelectedTab('vips')}
            className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedTab === 'vips'
                ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            12 VIPs
          </button>
          <button
            onClick={() => setSelectedTab('tiers')}
            className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedTab === 'tiers'
                ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            6 Tiers
          </button>
          <button
            onClick={() => setSelectedTab('leaderboard')}
            className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedTab === 'leaderboard'
                ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Rankings
          </button>
        </div>
      </div>

      {/* TAB 1: COMPLETE 0 TO 50 LEVELS ROADMAP */}
      {selectedTab === 'levels' && (
        <div className="px-4 space-y-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {(['ALL', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Master', 'Legend'] as const).map((tier) => (
              <button
                key={tier}
                onClick={() => setTierFilter(tier)}
                className={`px-3 py-1 rounded-full text-[10.5px] font-bold whitespace-nowrap cursor-pointer transition-all ${
                  tierFilter === tier
                    ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md'
                    : 'bg-[#160D2A] text-zinc-400 hover:text-white border border-white/5'
                }`}
              >
                {tier === 'ALL' ? `All (0–${MAX_LEVEL})` : tier}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-zinc-400 px-1">
            <span>Roadmap from Level 0 to {MAX_LEVEL}</span>
            <div className="flex items-center gap-2">
              <span className="text-amber-400 font-bold">{filteredLevels.length} Levels</span>
              <button
                onClick={() => setShowChartModal(true)}
                className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-bold flex items-center gap-1 cursor-pointer hover:bg-amber-500/30 active:scale-95 transition-all shadow-xs"
                title="View Full Official 0-50 Badge Chart"
              >
                <LayoutGrid className="w-3 h-3 text-amber-300" />
                <span>Badge Chart</span>
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {filteredLevels.map((lvl) => {
              const isCurrent = levelStats.level === lvl.level;
              const isCompleted = levelStats.level > lvl.level;
              const unlocksVip = lvl.unlockedVipTier;

              return (
                <div
                  key={lvl.level}
                  ref={isCurrent ? currentLevelRef : undefined}
                  className={`relative p-3.5 rounded-2xl border transition-all ${
                    isCurrent
                      ? 'bg-gradient-to-r from-[#2F1555] via-[#1B0B33] to-[#120824] border-[#EC4899] shadow-lg shadow-[#EC4899]/25 ring-2 ring-[#EC4899]/50'
                      : isCompleted
                      ? 'bg-[#140C26] border-white/10'
                      : 'bg-[#100820] border-white/5 opacity-80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="shrink-0">
                        <LevelBadgeIcon level={lvl.level} size="md" />
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-black text-white">
                            Level {lvl.level}
                          </span>
                          <span
                            className="px-1.5 py-0.2 rounded text-[9px] font-black border"
                            style={{
                              borderColor: `${lvl.tierColor}60`,
                              backgroundColor: `${lvl.tierColor}20`,
                              color: lvl.tierColor,
                            }}
                          >
                            {lvl.tierBadge} {lvl.tier}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-300 mt-0.5">
                          <span className="font-mono font-bold text-amber-300 tabular-nums">
                            💰 {lvl.totalCumulativeCoins.toLocaleString()} Coins
                          </span>
                          <span className="text-zinc-500">•</span>
                          <span className="text-zinc-400 text-[10px]">
                            {lvl.level === 0
                              ? 'Starting Rank (0 Coins)'
                              : lvl.level === MAX_LEVEL
                              ? 'Final Supreme Legend'
                              : `+${lvl.additionalCoins.toLocaleString()} from Lv.${lvl.level - 1}`}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {isCurrent ? (
                        <span className="px-2.5 py-1 rounded-full bg-[#EC4899] text-white text-[10px] font-black shadow-md flex items-center gap-1 animate-pulse">
                          <Zap className="w-3 h-3 fill-white" />
                          <span>CURRENT</span>
                        </span>
                      ) : isCompleted ? (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold flex items-center gap-1 border border-emerald-500/30">
                          <Check className="w-3 h-3" />
                          <span>PASSED</span>
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 text-[10px] font-bold flex items-center gap-1 border border-white/5">
                          <Lock className="w-3 h-3" />
                          <span>LOCKED</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* VIP Unlock Special Banner (Every 4 Levels: 4, 8, 12, ..., 48) */}
                  {unlocksVip && (
                    <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <Crown className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
                        <span className="text-[11px] font-extrabold text-amber-300 truncate">
                          Unlocks VIP {unlocksVip} Avatar Frame & Privileges!
                        </span>
                      </div>
                      <button
                        onClick={() => setSelectedTab('vips')}
                        className="text-[10px] text-[#C084FC] hover:text-white font-bold underline cursor-pointer shrink-0"
                      >
                        View VIP →
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: 12 VIP FRAMES & UNLOCK REQUIREMENTS (EVERY 4 LEVELS) */}
      {selectedTab === 'vips' && (
        <div className="px-4 space-y-3">
          <div className="flex items-center justify-between text-xs text-zinc-400 px-1">
            <span>Every {vipStep} levels permanently unlocks a luxury VIP frame (Lv.{vipStep} – Lv.{Math.min(MAX_LEVEL, vipStep * 12)})</span>
            <button
              onClick={() => setCurrentScreen('store')}
              className="text-[#EC4899] font-bold hover:underline cursor-pointer shrink-0 ml-2"
            >
              VIP Store →
            </button>
          </div>

          <div className="space-y-3">
            {VIP_TIER_CONFIGS.map((vip) => {
              const liveRequiredLevel = Math.min(MAX_LEVEL, vip.tier * vipStep);
              const liveRequiredCoins = getLevelConfig(liveRequiredLevel).totalCumulativeCoins;
              const isUnlocked = levelStats.level >= liveRequiredLevel || currentUser.vipTier >= vip.tier;
              const isEquipped = currentUser.vipTier === vip.tier;
              const levelsLeft = Math.max(0, liveRequiredLevel - levelStats.level);
              const coinsLeft = Math.max(0, liveRequiredCoins - levelStats.effectiveCoinsSpent);

              return (
                <div
                  key={vip.tier}
                  className={`p-4 rounded-3xl border transition-all ${
                    isEquipped
                      ? 'bg-gradient-to-r from-[#2F1455] via-[#1B0B33] to-[#120824] border-[#EC4899] shadow-xl shadow-[#EC4899]/25 ring-1 ring-[#EC4899]'
                      : isUnlocked
                      ? 'bg-[#150D2A] border-[#A855F7]/30'
                      : 'bg-[#100820] border-white/5 opacity-75'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <VipAvatarFrame
                        avatarUrl={currentUser.avatar}
                        vipTier={vip.tier}
                        size="md"
                        showCrownBadge={true}
                      />

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-black text-white">{vip.name}</h3>
                          <span
                            className="text-[10px] font-black px-2 py-0.2 rounded-full text-black shadow-xs"
                            style={{ backgroundColor: vip.crownColor }}
                          >
                            VIP {vip.tier}
                          </span>
                        </div>

                        <div className="text-[11px] text-zinc-300 mt-0.5 space-y-0.5">
                          <div className="flex items-center gap-1.5 font-bold text-amber-300">
                            <span>Unlocks at Level {liveRequiredLevel}</span>
                            <span>•</span>
                            <span className="font-mono font-extrabold tabular-nums">
                              {liveRequiredCoins.toLocaleString()} Coins
                            </span>
                          </div>
                          <p className="text-[10.5px] text-zinc-400 leading-snug">{vip.description}</p>
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0 flex flex-col items-end gap-1.5">
                      {isEquipped ? (
                        <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-[10px] font-black shadow-sm">
                          EQUIPPED
                        </span>
                      ) : isUnlocked ? (
                        <button
                          onClick={() => {
                            updateUserProfile({ vipTier: vip.tier });
                            showToast(`Equipped VIP ${vip.tier} Frame! 👑`);
                          }}
                          className="px-3 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-black cursor-pointer shadow-md transition-all active:scale-95"
                        >
                          Equip
                        </button>
                      ) : (
                        <div className="text-right">
                          <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 text-[9.5px] font-bold flex items-center gap-1 border border-white/5">
                            <Lock className="w-2.5 h-2.5" />
                            <span>Lv.{liveRequiredLevel} Required</span>
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {!isUnlocked && (
                    <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between text-[10.5px] text-zinc-400">
                      <span className="text-zinc-300">
                        Remaining: <span className="font-bold text-white">{levelsLeft} Levels</span> &{' '}
                        <span className="font-mono font-bold text-amber-400 tabular-nums">
                          {coinsLeft.toLocaleString()} Coins
                        </span>
                      </span>
                      <button
                        onClick={() => setCurrentScreen('store')}
                        className="text-[#C084FC] hover:text-white font-bold underline cursor-pointer"
                      >
                        Buy in Store ({vip.priceCoins.toLocaleString()} 💰)
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: 6 HONOR PRESTIGE TIERS (Levels 0 to 50) */}
      {selectedTab === 'tiers' && (
        <div className="px-4 space-y-3">
          <div className="flex items-center justify-between text-xs text-zinc-400 px-1">
            <span>Official 6 Honor Prestige Tiers</span>
            <span className="text-amber-400 font-bold">
              Final: Lv.{MAX_LEVEL} ({formatCoinsCompact(maxLevelCoins)} Coins)
            </span>
          </div>

          <div className="space-y-3">
            {LEVEL_TIER_GROUPS.map((tier) => {
              const isCurrent = levelStats.level >= tier.minLevel && levelStats.level <= tier.maxLevel;
              const isUnlocked = levelStats.level >= tier.minLevel;

              return (
                <div
                  key={tier.name}
                  className={`p-4 rounded-3xl border transition-all ${
                    isCurrent
                      ? 'bg-gradient-to-r from-[#2B1450] to-[#170A2E] border-[#EC4899] shadow-lg shadow-[#EC4899]/20 ring-1 ring-[#EC4899]/40'
                      : isUnlocked
                      ? 'bg-[#150D28] border-white/10'
                      : 'bg-[#100820] border-white/5 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="shrink-0">
                        <LevelBadgeIcon level={tier.minLevel} size="md" />
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-white flex items-center gap-1.5">
                          <span>{tier.name}</span>
                          <span className="text-xs text-zinc-400">({tier.tagline})</span>
                        </h3>
                        <span className="text-[11px] text-[#C084FC] font-semibold">
                          {tier.minLevel === tier.maxLevel
                            ? `Final Level ${tier.maxLevel}`
                            : `Levels ${tier.minLevel} – ${tier.maxLevel}`}
                        </span>
                      </div>
                    </div>

                    {isCurrent ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#EC4899] text-white text-[10px] font-black shadow-sm">
                        CURRENT TIER
                      </span>
                    ) : isUnlocked ? (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold flex items-center gap-1">
                        <Check className="w-3 h-3" /> UNLOCKED
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 text-[10px] font-bold flex items-center gap-1">
                        <Lock className="w-3 h-3" /> LOCKED
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-zinc-300 leading-snug mt-1">{tier.perks}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: HALL OF FAME LEADERBOARD */}
      {selectedTab === 'leaderboard' && (
        <div className="px-4 space-y-3">
          <div className="flex items-center justify-between p-1 rounded-2xl bg-[#140A26] border border-white/5">
            {(['Daily', 'Weekly', 'AllTime'] as const).map((period) => (
              <button
                key={period}
                onClick={() => setActiveLeaderboard(period)}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeLeaderboard === period
                    ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {period === 'AllTime' ? 'All Time' : period}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {leaderboardUsers.length === 0 ? (
              <div className="py-10 px-4 rounded-2xl bg-[#140C26] border border-white/10 text-center space-y-2">
                <Trophy className="w-8 h-8 text-amber-400/70 mx-auto" />
                <p className="text-xs font-bold text-white">No rankings yet</p>
                <p className="text-[11px] text-zinc-400">
                  Overall rankings are at 0. Send gifts in Live or Party to claim Rank #1!
                </p>
                <div className="pt-2 text-[11px] font-bold text-amber-300 tabular-nums">
                  Your Rank: {myLeaderboardRank ? `#${myLeaderboardRank}` : 'Unranked'} ·{' '}
                  {formatCoinsCompact(myLeaderboardEntry?.displayGiftsCoins || 0)} 💰
                </div>
              </div>
            ) : (
              leaderboardUsers.map((u) => (
                <div
                  key={u.uid}
                  className={`p-3 rounded-2xl border flex items-center justify-between ${
                    u.rank === 1
                      ? 'bg-gradient-to-r from-amber-950/40 via-[#1F103A] to-[#120824] border-amber-500/40 shadow-md'
                      : u.isMe
                      ? 'bg-[#2A1450]/40 border-[#A855F7]/40'
                      : 'bg-[#140C26] border-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-6 text-center font-black text-sm ${
                        u.rank === 1
                          ? 'text-amber-400'
                          : u.rank === 2
                          ? 'text-zinc-300'
                          : u.rank === 3
                          ? 'text-amber-600'
                          : 'text-zinc-500'
                      }`}
                    >
                      #{u.rank}
                    </span>
                    <LevelBadgeIcon level={u.level} size="sm" />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-white">{u.name}</span>
                        <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[8px] font-black border border-amber-500/30">
                          Lv.{u.level}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#C084FC] font-semibold">VIP {u.vipTier} • {u.tier}</span>
                    </div>
                  </div>

                  <span className="font-mono font-bold text-xs text-amber-300 tabular-nums">
                    {u.coins} 💰
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* LIVE OFFICIAL LEVEL 0–50 BADGE & COIN VISUAL CHART MODAL */}
      {showChartModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl max-h-[90vh] rounded-3xl bg-[#120B24] border border-[#A855F7]/40 shadow-2xl flex flex-col overflow-hidden">
            <div className="px-4 py-3 bg-[#1A1033] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4 text-amber-300" />
                <h3 className="text-sm font-black text-white">
                  Official Level Badge Chart (0 – {MAX_LEVEL})
                </h3>
              </div>
              <button
                onClick={() => setShowChartModal(false)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 overflow-y-auto space-y-4">
              {LEVEL_TIER_GROUPS.map((tier) => {
                const tierLevels = ALL_LEVELS_0_TO_50.filter(
                  (l) => l.level >= tier.minLevel && l.level <= tier.maxLevel
                );
                return (
                  <div
                    key={tier.name}
                    className="rounded-2xl bg-[#0B0716] border border-white/10 p-3 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{tier.badge}</span>
                        <span className="text-xs font-black text-white">{tier.name} Tier</span>
                        <span className="text-[10px] text-zinc-400 font-semibold">
                          ({tier.minLevel === tier.maxLevel ? `Lv.${tier.maxLevel}` : `Lv.${tier.minLevel}–${tier.maxLevel}`})
                        </span>
                      </div>
                      <span
                        className="text-[9px] font-black uppercase px-2 py-0.5 rounded-md border"
                        style={{
                          color: tier.color,
                          borderColor: `${tier.color}55`,
                          backgroundColor: `${tier.color}18`,
                        }}
                      >
                        {tier.tagline}
                      </span>
                    </div>

                    <div className="grid grid-cols-5 gap-2">
                      {tierLevels.map((lvl) => (
                        <div
                          key={lvl.level}
                          className={`rounded-xl p-1.5 flex flex-col items-center justify-center text-center border ${
                            lvl.level === MAX_LEVEL
                              ? 'col-span-5 bg-gradient-to-r from-[#2D1050] via-[#451565] to-[#2D1050] border-amber-400/60 py-2.5'
                              : 'bg-white/[0.03] border-white/[0.06]'
                          }`}
                        >
                          <LevelBadgeIcon
                            level={lvl.level}
                            size={lvl.level === MAX_LEVEL ? 'lg' : 'sm'}
                          />
                          <span className="text-[9.5px] font-black text-amber-300 tabular-nums mt-1">
                            {formatCoinsCompact(lvl.totalCumulativeCoins)}
                          </span>
                          {lvl.unlockedVipTier && (
                            <span className="mt-0.5 px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-200 text-[8px] font-black">
                              VIP {lvl.unlockedVipTier}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
