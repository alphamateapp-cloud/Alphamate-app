export interface LevelConfig {
  level: number;
  totalCumulativeCoins: number;
  additionalCoins: number;
  tier:
    | 'Normal'
    | 'Bronze'
    | 'Silver'
    | 'Gold'
    | 'Platinum'
    | 'Sapphire'
    | 'Emerald'
    | 'Ruby'
    | 'Amethyst'
    | 'Diamond'
    | 'Master'
    | 'Legend';
  tierGroup: number; // 0 to 11
  tierName: string;
  tierBadge: string;
  tierColor: string;
  gradientBg: string;
  borderColor: string;
  unlockedVipTier?: number;
}

export interface LevelTierGroup {
  tierGroup: number;
  name: string;
  tagline: string;
  minLevel: number;
  maxLevel: number;
  badge: string;
  color: string;
  gradientBg: string;
  borderColor: string;
  perks: string;
}

/**
 * 12 Distinct Official Level Tier Groups (Levels 0 to 100):
 * - Level 0: Normal (Grey)
 * - Levels 1-9: Bronze (Bronze)
 * - Levels 10-19: Silver (Silver)
 * - Levels 20-29: Gold (Gold)
 * - Levels 30-39: Platinum (Platinum)
 * - Levels 40-49: Sapphire (Blue)
 * - Levels 50-59: Emerald (Green)
 * - Levels 60-69: Ruby (Red)
 * - Levels 70-79: Amethyst (Purple)
 * - Levels 80-89: Diamond (Ice Blue)
 * - Levels 90-99: Master (Gold + Purple)
 * - Level 100: Legend (Royal Gold + Purple)
 */
export const LEVEL_TIER_GROUPS: LevelTierGroup[] = [
  {
    tierGroup: 0,
    name: 'Normal',
    tagline: 'Standard Tier',
    minLevel: 0,
    maxLevel: 0,
    badge: '🛡️',
    color: '#94A3B8',
    gradientBg: 'from-[#334155] via-[#475569] to-[#1E293B]',
    borderColor: 'border-slate-500/50',
    perks: 'Default free lounge guest seat. Reach 50,000 coins spent to unlock Level 1 Bronze!',
  },
  {
    tierGroup: 1,
    name: 'Bronze',
    tagline: 'Bronze Elite',
    minLevel: 1,
    maxLevel: 9,
    badge: '🥉',
    color: '#CD7F32',
    gradientBg: 'from-[#8C5523] via-[#B46A34] to-[#593311]',
    borderColor: 'border-[#CD7F32]/80',
    perks: 'Bronze badge & chat nameplate. Unlocks VIP 1 at Level 8.',
  },
  {
    tierGroup: 2,
    name: 'Silver',
    tagline: 'Silver Knight',
    minLevel: 10,
    maxLevel: 19,
    badge: '🥈',
    color: '#E2E8F0',
    gradientBg: 'from-[#475569] via-[#94A3B8] to-[#334155]',
    borderColor: 'border-slate-200/90',
    perks: 'Silver metallic badge with laurels. VIP 2 at Lv.16.',
  },
  {
    tierGroup: 3,
    name: 'Gold',
    tagline: 'Golden Crown',
    minLevel: 20,
    maxLevel: 29,
    badge: '🥇',
    color: '#F59E0B',
    gradientBg: 'from-[#B45309] via-[#F59E0B] to-[#78350F]',
    borderColor: 'border-amber-300',
    perks: 'Radiant 24K gold winged badge. VIP 3 at Lv.24.',
  },
  {
    tierGroup: 4,
    name: 'Platinum',
    tagline: 'Platinum Sovereign',
    minLevel: 30,
    maxLevel: 39,
    badge: '💠',
    color: '#38BDF8',
    gradientBg: 'from-[#0369A1] via-[#0284C7] to-[#0C4A6E]',
    borderColor: 'border-sky-400',
    perks: 'Platinum crystal wings, VIP 4 at Lv.32.',
  },
  {
    tierGroup: 5,
    name: 'Sapphire',
    tagline: 'Sapphire Lord',
    minLevel: 40,
    maxLevel: 49,
    badge: '🔷',
    color: '#2563EB',
    gradientBg: 'from-[#1E3A8A] via-[#2563EB] to-[#172554]',
    borderColor: 'border-blue-400',
    perks: 'Royal blue sapphire faceted badge, VIP 5 at Lv.40 & VIP 6 at Lv.48.',
  },
  {
    tierGroup: 6,
    name: 'Emerald',
    tagline: 'Emerald Knight',
    minLevel: 50,
    maxLevel: 59,
    badge: '🟢',
    color: '#10B981',
    gradientBg: 'from-[#065F46] via-[#10B981] to-[#064E3B]',
    borderColor: 'border-emerald-300',
    perks: 'Vivid emerald green wings, VIP 7 at Lv.56.',
  },
  {
    tierGroup: 7,
    name: 'Ruby',
    tagline: 'Ruby Champion',
    minLevel: 60,
    maxLevel: 69,
    badge: '🔴',
    color: '#EF4444',
    gradientBg: 'from-[#991B1B] via-[#EF4444] to-[#7F1D1D]',
    borderColor: 'border-red-400',
    perks: 'Crimson ruby flame wings, VIP 8 at Lv.64.',
  },
  {
    tierGroup: 8,
    name: 'Amethyst',
    tagline: 'Amethyst Royal',
    minLevel: 70,
    maxLevel: 79,
    badge: '🔮',
    color: '#A855F7',
    gradientBg: 'from-[#581C87] via-[#9333EA] to-[#3B0764]',
    borderColor: 'border-purple-400',
    perks: 'Radiant amethyst violet crystal badge, VIP 9 at Lv.72.',
  },
  {
    tierGroup: 9,
    name: 'Diamond',
    tagline: 'Diamond Legend',
    minLevel: 80,
    maxLevel: 89,
    badge: '💎',
    color: '#67E8F9',
    gradientBg: 'from-[#0E7490] via-[#06B6D4] to-[#164E63]',
    borderColor: 'border-cyan-300',
    perks: 'Ice-blue diamond cut wings, VIP 10 at Lv.80 & VIP 11 at Lv.88.',
  },
  {
    tierGroup: 10,
    name: 'Master',
    tagline: 'Grand Master',
    minLevel: 90,
    maxLevel: 99,
    badge: '👑',
    color: '#F59E0B',
    gradientBg: 'from-[#581C87] via-[#A855F7] to-[#F59E0B]',
    borderColor: 'border-amber-300',
    perks: 'Imperial purple crowned master wings, VIP 12 at Lv.96.',
  },
  {
    tierGroup: 11,
    name: 'Legend',
    tagline: 'Ultimate Legend',
    minLevel: 100,
    maxLevel: 100,
    badge: '✨',
    color: '#EAB308',
    gradientBg: 'from-[#4C0519] via-[#A855F7] to-[#F59E0B]',
    borderColor: 'border-yellow-300',
    perks: 'Supreme Level 100 Legend badge with grand golden wings and triple crown.',
  },
];

// Helper to determine tier from exact level matching the chart:
export const getTierGroupForLevel = (lvl: number): LevelTierGroup => {
  if (lvl <= 0) return LEVEL_TIER_GROUPS[0]; // Normal
  if (lvl <= 9) return LEVEL_TIER_GROUPS[1]; // Bronze (1-9)
  if (lvl <= 19) return LEVEL_TIER_GROUPS[2]; // Silver (10-19)
  if (lvl <= 29) return LEVEL_TIER_GROUPS[3]; // Gold (20-29)
  if (lvl <= 39) return LEVEL_TIER_GROUPS[4]; // Platinum (30-39)
  if (lvl <= 49) return LEVEL_TIER_GROUPS[5]; // Sapphire (40-49)
  if (lvl <= 59) return LEVEL_TIER_GROUPS[6]; // Emerald (50-59)
  if (lvl <= 69) return LEVEL_TIER_GROUPS[7]; // Ruby (60-69)
  if (lvl <= 79) return LEVEL_TIER_GROUPS[8]; // Amethyst (70-79)
  if (lvl <= 89) return LEVEL_TIER_GROUPS[9]; // Diamond (80-89)
  if (lvl <= 99) return LEVEL_TIER_GROUPS[10]; // Master (90-99)
  return LEVEL_TIER_GROUPS[11]; // Legend (100)
};

// Check if a level unlocks a VIP tier (Every 8 levels: 8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88, 96)
export const getUnlockedVip = (lvl: number): number | undefined => {
  if (lvl > 0 && lvl % 8 === 0 && lvl <= 96) {
    return lvl / 8;
  }
  return undefined;
};

// Complete Level 0 to 100 Dataset (responsive progression starting at 100 coins for Level 1)
const RAW_LEVEL_0_TO_100: [number, number, number][] = [
  [0, 0, 0], // Starting level: 0 coins
  [1, 100, 100], // Level 1 unlocks right away at 100 coins gifted
  [2, 300, 200],
  [3, 600, 300],
  [4, 1000, 400],
  [5, 1500, 500],
  [6, 2500, 1000],
  [7, 4000, 1500],
  [8, 6000, 2000], // VIP 1
  [9, 8500, 2500],
  // 10: Tier Change to Bronze
  [10, 12000, 3500],
  [11, 16000, 4000],
  [12, 21000, 5000],
  [13, 27000, 6000],
  [14, 34000, 7000],
  [15, 42000, 8000],
  [16, 52000, 10000], // VIP 2
  [17, 64000, 12000],
  [18, 78000, 14000],
  [19, 94000, 16000],
  // 20: Tier Change to Silver
  [20, 115000, 21000],
  [21, 140000, 25000],
  [22, 170000, 30000],
  [23, 205000, 35000],
  [24, 245000, 40000], // VIP 3
  [25, 290000, 45000],
  [26, 340000, 50000],
  [27, 400000, 60000],
  [28, 470000, 70000],
  [29, 550000, 80000],
  // 30: Tier Change to Gold
  [30, 640000, 90000],
  [31, 740000, 100000],
  [32, 860000, 120000], // VIP 4
  [33, 1000000, 140000],
  [34, 1160000, 160000],
  [35, 1340000, 180000],
  [36, 1540000, 200000],
  [37, 1760000, 220000],
  [38, 2000000, 240000],
  [39, 2280000, 280000],
  // 40: Tier Change to Rose Gold
  [40, 2600000, 320000], // VIP 5
  [41, 2950000, 350000],
  [42, 3350000, 400000],
  [43, 3800000, 450000],
  [44, 4300000, 500000],
  [45, 4850000, 550000],
  [46, 5450000, 600000],
  [47, 6100000, 650000],
  [48, 6800000, 700000], // VIP 6
  [49, 7600000, 800000],
  // 50: Tier Change to Imperial Purple
  [50, 8500000, 900000],
  [51, 9500000, 1000000],
  [52, 10600000, 1100000],
  [53, 11800000, 1200000],
  [54, 13100000, 1300000],
  [55, 14500000, 1400000],
  [56, 16000000, 1500000], // VIP 7
  [57, 17700000, 1700000],
  [58, 19500000, 1800000],
  [59, 21500000, 2000000],
  // 60: Tier Change to Sapphire
  [60, 23700000, 2200000],
  [61, 26100000, 2400000],
  [62, 28700000, 2600000],
  [63, 31500000, 2800000],
  [64, 34500000, 3000000], // VIP 8
  [65, 37800000, 3300000],
  [66, 41400000, 3600000],
  [67, 45300000, 3900000],
  [68, 49500000, 4200000],
  [69, 54000000, 4500000],
  // 70: Tier Change to Emerald
  [70, 59000000, 5000000],
  [71, 64500000, 5500000],
  [72, 70500000, 6000000], // VIP 9
  [73, 77000000, 6500000],
  [74, 84000000, 7000000],
  [75, 91500000, 7500000],
  [76, 99500000, 8000000],
  [77, 108000000, 8500000],
  [78, 117000000, 9000000],
  [79, 127000000, 10000000],
  // 80: Tier Change to Ruby
  [80, 138000000, 11000000], // VIP 10
  [81, 150000000, 12000000],
  [82, 163000000, 13000000],
  [83, 177000000, 14000000],
  [84, 192000000, 15000000],
  [85, 208000000, 16000000],
  [86, 225000000, 17000000],
  [87, 243000000, 18000000],
  [88, 262000000, 19000000], // VIP 11
  [89, 282000000, 20000000],
  // 90: Tier Change to Supreme Emperor
  [90, 303000000, 21000000],
  [91, 325000000, 22000000],
  [92, 348000000, 23000000],
  [93, 372000000, 24000000],
  [94, 397000000, 25000000],
  [95, 423000000, 26000000],
  [96, 450000000, 27000000], // VIP 12
  [97, 462000000, 12000000],
  [98, 474000000, 12000000],
  [99, 487000000, 13000000],
  // 100: Legend
  [100, 500000000, 13000000],
];

export const ALL_LEVELS_0_TO_100: LevelConfig[] = RAW_LEVEL_0_TO_100.map(
  ([level, totalCumulativeCoins, additionalCoins]) => {
    const tierGroup = getTierGroupForLevel(level);
    return {
      level,
      totalCumulativeCoins,
      additionalCoins,
      tier: tierGroup.name as LevelConfig['tier'],
      tierGroup: tierGroup.tierGroup,
      tierName: tierGroup.name,
      tierBadge: tierGroup.badge,
      tierColor: tierGroup.color,
      gradientBg: tierGroup.gradientBg,
      borderColor: tierGroup.borderColor,
      unlockedVipTier: getUnlockedVip(level),
    };
  }
);

// Backward-compatible alias
export const ALL_LEVELS_1_TO_100 = ALL_LEVELS_0_TO_100;

// Format large numbers into human-readable compact labels (e.g. 50K, 1.4M, 2B)
export const formatCoinsCompact = (coins: number): string => {
  if (coins >= 1000000000) {
    return `${(coins / 1000000000).toFixed(coins % 1000000000 === 0 ? 0 : 2)}B`;
  }
  if (coins >= 1000000) {
    return `${(coins / 1000000).toFixed(coins % 1000000 === 0 ? 0 : 1)}M`;
  }
  if (coins >= 1000) {
    return `${(coins / 1000).toFixed(0)}K`;
  }
  return coins.toLocaleString();
};

// Retrieve config for a given level (0 to 100)
export const getLevelConfig = (lvl: number): LevelConfig => {
  const safeLvl = Math.max(0, Math.min(100, Math.floor(lvl || 0)));
  return ALL_LEVELS_0_TO_100[safeLvl];
};

// Next level config
export const getNextLevelConfig = (currentLvl: number): LevelConfig | null => {
  if (currentLvl >= 100) return null;
  return ALL_LEVELS_0_TO_100[Math.max(0, currentLvl) + 1];
};

// Information regarding the next VIP tier unlock
export const getNextVipUnlockInfo = (currentLevel: number, totalCoins: number = 0) => {
  const currentVipTier = Math.min(12, Math.floor(currentLevel / 8));
  const nextVipTier = currentVipTier < 12 ? currentVipTier + 1 : 12;
  const targetLevel = nextVipTier * 8;

  if (targetLevel > 96 || currentVipTier >= 12) {
    return {
      currentVipTier: 12,
      nextVipTier: 12,
      targetLevel: 96,
      requiredCoins: ALL_LEVELS_0_TO_100[96].totalCumulativeCoins,
      levelsRemaining: 0,
      coinsRemaining: 0,
      isMaxVip: true,
    };
  }

  const targetLevelConfig = ALL_LEVELS_0_TO_100[targetLevel];
  const requiredCoins = targetLevelConfig.totalCumulativeCoins;
  const currentLevelConfig = ALL_LEVELS_0_TO_100[Math.max(0, Math.min(100, Math.floor(currentLevel || 0)))];
  const estimatedUserCoins = Math.max(
    Math.max(0, Math.floor(Number(totalCoins) || 0)),
    currentLevelConfig.totalCumulativeCoins
  );
  const coinsRemaining = Math.max(0, requiredCoins - estimatedUserCoins);
  const levelsRemaining = Math.max(0, targetLevel - currentLevel);

  return {
    currentVipTier,
    nextVipTier,
    targetLevel,
    requiredCoins,
    levelsRemaining,
    coinsRemaining,
    isMaxVip: false,
  };
};

/**
 * Resolve the official Level (0..100) from cumulative gifted coins spent.
 * Uses the authoritative ALL_LEVELS_0_TO_100 cumulative threshold table.
 */
export const getLevelForTotalCoinsSpent = (totalSpent: number): number => {
  const safeSpent = Math.max(0, Math.floor(Number(totalSpent) || 0));
  let resolvedLevel = 0;
  for (let i = ALL_LEVELS_0_TO_100.length - 1; i >= 0; i--) {
    if (safeSpent >= ALL_LEVELS_0_TO_100[i].totalCumulativeCoins) {
      resolvedLevel = ALL_LEVELS_0_TO_100[i].level;
      break;
    }
  }
  return resolvedLevel;
};

/**
 * Resolve the official VIP tier (0..12) unlocked at a given level (every 8 levels up to Lv.96).
 */
export const getVipTierForLevel = (level: number): number => {
  const safeLevel = Math.max(0, Math.min(100, Math.floor(Number(level) || 0)));
  return Math.min(12, Math.floor(safeLevel / 8));
};

/**
 * Compute authoritative cumulative coins spent without losing legacy level/xp progress.
 */
export const getEffectiveCoinsSpent = (params: {
  totalCoinsSpent?: number;
  xp?: number;
  level?: number;
}): number => {
  const safeSpent = Math.max(0, Math.floor(Number(params.totalCoinsSpent ?? 0) || 0));
  const safeXp = Math.max(0, Math.floor(Number(params.xp ?? 0) || 0));
  const levelBaseCoins = getLevelConfig(params.level ?? 0).totalCumulativeCoins;
  return Math.max(safeSpent, safeXp, levelBaseCoins);
};

export interface LevelProgressStats {
  level: number;
  vipTierFromLevel: number;
  effectiveCoinsSpent: number;
  currentLevelBaseCoins: number;
  nextLevelTargetCoins: number;
  coinsIntoCurrentLevel: number;
  additionalCoinsForNextLevel: number;
  coinsRemainingForNextLevel: number;
  progressPercent: number;
  isMaxLevel: boolean;
}

export const getLevelProgressStats = (params: {
  totalCoinsSpent?: number;
  xp?: number;
  level?: number;
}): LevelProgressStats => {
  const effectiveCoinsSpent = getEffectiveCoinsSpent(params);
  const derivedLevel = getLevelForTotalCoinsSpent(effectiveCoinsSpent);
  const level = Math.max(
    Math.max(0, Math.min(100, Math.floor(Number(params.level ?? 0) || 0))),
    derivedLevel
  );
  const currentCfg = getLevelConfig(level);
  const nextCfg = getNextLevelConfig(level);

  if (!nextCfg) {
    return {
      level: 100,
      vipTierFromLevel: 12,
      effectiveCoinsSpent,
      currentLevelBaseCoins: currentCfg.totalCumulativeCoins,
      nextLevelTargetCoins: currentCfg.totalCumulativeCoins,
      coinsIntoCurrentLevel: 0,
      additionalCoinsForNextLevel: 0,
      coinsRemainingForNextLevel: 0,
      progressPercent: 100,
      isMaxLevel: true,
    };
  }

  const span = Math.max(1, nextCfg.totalCumulativeCoins - currentCfg.totalCumulativeCoins);
  const into = Math.max(0, Math.min(span, effectiveCoinsSpent - currentCfg.totalCumulativeCoins));
  const remaining = Math.max(0, nextCfg.totalCumulativeCoins - effectiveCoinsSpent);
  const progressPercent = Math.min(100, Math.max(0, Math.round((into / span) * 100)));

  return {
    level,
    vipTierFromLevel: getVipTierForLevel(level),
    effectiveCoinsSpent,
    currentLevelBaseCoins: currentCfg.totalCumulativeCoins,
    nextLevelTargetCoins: nextCfg.totalCumulativeCoins,
    coinsIntoCurrentLevel: into,
    additionalCoinsForNextLevel: span,
    coinsRemainingForNextLevel: remaining,
    progressPercent,
    isMaxLevel: false,
  };
};

export interface GiftProgressionResult {
  previousLevel: number;
  previousVipTier: number;
  previousTotalCoinsSpent: number;
  nextTotalCoinsSpent: number;
  nextXp: number;
  nextLevel: number;
  nextVipTier: number;
  nextLevelXp: number;
  leveledUp: boolean;
  vipUnlocked: boolean;
  progressPercent: number;
  coinsRemainingForNextLevel: number;
}

/**
 * Pure deterministic calculator invoked on every gift sent anywhere in Alpha Mate
 * (Party Rooms, Live Streams, Moments, PK Battles, Demo) so coins spent always advance
 * Level (0-100) and VIP (0-12) consistently across client UI and Firestore transactions.
 */
export const calculateGiftProgression = (params: {
  currentTotalCoinsSpent?: number;
  currentXp?: number;
  currentLevel?: number;
  currentVipTier?: number;
  coinsAdded: number;
}): GiftProgressionResult => {
  const safeCurrentLevel = Math.max(0, Math.min(100, Math.floor(Number(params.currentLevel ?? 0) || 0)));
  const safeCurrentVip = Math.max(0, Math.min(12, Math.floor(Number(params.currentVipTier ?? 0) || 0)));
  const safeCoinsAdded = Math.max(0, Math.floor(Number(params.coinsAdded) || 0));

  const previousTotalCoinsSpent = getEffectiveCoinsSpent({
    totalCoinsSpent: params.currentTotalCoinsSpent,
    xp: params.currentXp,
    level: safeCurrentLevel,
  });

  const nextTotalCoinsSpent = previousTotalCoinsSpent + safeCoinsAdded;
  const computedLevel = getLevelForTotalCoinsSpent(nextTotalCoinsSpent);
  const nextLevel = Math.max(safeCurrentLevel, computedLevel);
  const computedVipTier = getVipTierForLevel(nextLevel);
  const nextVipTier = Math.max(safeCurrentVip, computedVipTier);

  const stats = getLevelProgressStats({
    totalCoinsSpent: nextTotalCoinsSpent,
    xp: nextTotalCoinsSpent,
    level: nextLevel,
  });

  return {
    previousLevel: safeCurrentLevel,
    previousVipTier: safeCurrentVip,
    previousTotalCoinsSpent,
    nextTotalCoinsSpent,
    nextXp: nextTotalCoinsSpent,
    nextLevel,
    nextVipTier,
    nextLevelXp: stats.nextLevelTargetCoins,
    leveledUp: nextLevel > safeCurrentLevel,
    vipUnlocked: nextVipTier > safeCurrentVip,
    progressPercent: stats.progressPercent,
    coinsRemainingForNextLevel: stats.coinsRemainingForNextLevel,
  };
};

