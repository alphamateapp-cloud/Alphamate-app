export const MAX_LEVEL = 50;
export const DEFAULT_VIP_LEVEL_STEP = 4;
export const MAX_VIP_TIER = 12;

export type LevelTierName =
  | 'Bronze'
  | 'Silver'
  | 'Gold'
  | 'Platinum'
  | 'Master'
  | 'Legend';

export interface LevelConfig {
  level: number;
  totalCumulativeCoins: number;
  additionalCoins: number;
  tier: LevelTierName;
  tierGroup: number; // 0 to 5
  tierName: string;
  tierBadge: string;
  tierColor: string;
  gradientBg: string;
  borderColor: string;
  unlockedVipTier?: number;
}

export interface LevelTierGroup {
  tierGroup: number;
  name: LevelTierName;
  tagline: string;
  minLevel: number;
  maxLevel: number;
  badge: string;
  color: string;
  gradientBg: string;
  borderColor: string;
  perks: string;
}

export interface RuntimeLevelSystemOverride {
  vipLevelStep?: number;
  levelCoins?: Record<string, number> | number[];
}

/**
 * 6 Distinct Official Level Tier Groups (Levels 0 to 50):
 * - Levels 0-9:   Bronze   (Warm Bronze metallic wings & shield)
 * - Levels 10-19: Silver   (Gleaming Sterling Silver wings & laurels)
 * - Levels 20-29: Gold     (Radiant 24K Gold winged shield)
 * - Levels 30-39: Platinum (Ice-Blue Platinum crystal wings)
 * - Levels 40-49: Master   (Imperial Amethyst & Gold crowned wings)
 * - Level 50:     Legend   (Final Supreme Royal Gold & Purple triple-crown emblem)
 */
export const LEVEL_TIER_GROUPS: LevelTierGroup[] = [
  {
    tierGroup: 0,
    name: 'Bronze',
    tagline: 'Bronze Starter & Elite',
    minLevel: 0,
    maxLevel: 9,
    badge: '🥉',
    color: '#CD7F32',
    gradientBg: 'from-[#8C5523] via-[#B46A34] to-[#593311]',
    borderColor: 'border-[#CD7F32]/80',
    perks: 'Warm metallic Bronze wings & shield (Levels 0–9). Unlocks VIP 1 at Lv.4 & VIP 2 at Lv.8.',
  },
  {
    tierGroup: 1,
    name: 'Silver',
    tagline: 'Silver Knight',
    minLevel: 10,
    maxLevel: 19,
    badge: '🥈',
    color: '#E2E8F0',
    gradientBg: 'from-[#475569] via-[#94A3B8] to-[#334155]',
    borderColor: 'border-slate-200/90',
    perks: 'Sterling Silver winged insignia (Levels 10–19). Unlocks VIP 3 at Lv.12 & VIP 4 at Lv.16.',
  },
  {
    tierGroup: 2,
    name: 'Gold',
    tagline: 'Golden Sovereign',
    minLevel: 20,
    maxLevel: 29,
    badge: '🥇',
    color: '#F59E0B',
    gradientBg: 'from-[#B45309] via-[#F59E0B] to-[#78350F]',
    borderColor: 'border-amber-300',
    perks: 'Radiant 24K Gold winged badge (Levels 20–29). Unlocks VIP 5 at Lv.20, VIP 6 at Lv.24 & VIP 7 at Lv.28.',
  },
  {
    tierGroup: 3,
    name: 'Platinum',
    tagline: 'Platinum Diamond',
    minLevel: 30,
    maxLevel: 39,
    badge: '💠',
    color: '#38BDF8',
    gradientBg: 'from-[#0369A1] via-[#0284C7] to-[#0C4A6E]',
    borderColor: 'border-sky-400',
    perks: 'Crystal Ice-Blue Platinum wings (Levels 30–39). Unlocks VIP 8 at Lv.32 & VIP 9 at Lv.36.',
  },
  {
    tierGroup: 4,
    name: 'Master',
    tagline: 'Imperial Master',
    minLevel: 40,
    maxLevel: 49,
    badge: '👑',
    color: '#A855F7',
    gradientBg: 'from-[#581C87] via-[#A855F7] to-[#F59E0B]',
    borderColor: 'border-purple-400',
    perks: 'Royal crowned Amethyst & Gold wings (Levels 40–49). Unlocks VIP 10 at Lv.40, VIP 11 at Lv.44 & VIP 12 at Lv.48.',
  },
  {
    tierGroup: 5,
    name: 'Legend',
    tagline: 'Final Level 50 Legend',
    minLevel: 50,
    maxLevel: 50,
    badge: '✨',
    color: '#FBBF24',
    gradientBg: 'from-[#4C0519] via-[#A855F7] to-[#F59E0B]',
    borderColor: 'border-yellow-300',
    perks: 'Final Level 50 Supreme Legend emblem with grand golden wings, triple royal crown & diamond pedestal.',
  },
];

/**
 * Official Mate Live Profile ID Level Chart (Levels 0 to 50 — Coins Gifting)
 */
export const DEFAULT_LEVEL_0_TO_50_COINS: readonly number[] = [
  0,        // Lv.0
  1,        // Lv.1
  10,       // Lv.2
  30,       // Lv.3
  80,       // Lv.4  (VIP 1)
  100,      // Lv.5
  130,      // Lv.6
  230,      // Lv.7
  350,      // Lv.8  (VIP 2)
  450,      // Lv.9
  500,      // Lv.10 (Silver Tier)
  750,      // Lv.11
  1150,     // Lv.12 (VIP 3)
  1850,     // Lv.13
  2750,     // Lv.14
  2700,     // Lv.15
  4000,     // Lv.16 (VIP 4)
  8700,     // Lv.17
  12500,    // Lv.18
  18000,    // Lv.19
  26000,    // Lv.20 (Gold Tier & VIP 5)
  38500,    // Lv.21
  53500,    // Lv.22
  74000,    // Lv.23
  100000,   // Lv.24 (VIP 6)
  140000,   // Lv.25
  195000,   // Lv.26
  260000,   // Lv.27
  356000,   // Lv.28 (VIP 7)
  477000,   // Lv.29
  635000,   // Lv.30 (Platinum Tier)
  844000,   // Lv.31
  1118000,  // Lv.32 (VIP 8)
  1468000,  // Lv.33
  1919000,  // Lv.34
  2400000,  // Lv.35
  3229000,  // Lv.36 (VIP 9)
  4170000,  // Lv.37
  5428000,  // Lv.38
  6888000,  // Lv.39
  8750000,  // Lv.40 (Master Tier & VIP 10)
  11250000, // Lv.41
  14000000, // Lv.42
  17500000, // Lv.43
  22200000, // Lv.44 (VIP 11)
  29900000, // Lv.45
  37000000, // Lv.46
  47000000, // Lv.47
  67000000, // Lv.48 (VIP 12)
  79000000, // Lv.49
  99900000, // Lv.50 (Final Legend Tier)
];

// Helper to determine tier from exact level (0-9 Bronze, 10-19 Silver, 20-29 Gold, 30-39 Platinum, 40-49 Master, 50 Legend)
export const getTierGroupForLevel = (lvl: number): LevelTierGroup => {
  const safeLvl = Math.max(0, Math.min(MAX_LEVEL, Math.floor(Number(lvl) || 0)));
  if (safeLvl <= 9) return LEVEL_TIER_GROUPS[0]; // Bronze (0-9)
  if (safeLvl <= 19) return LEVEL_TIER_GROUPS[1]; // Silver (10-19)
  if (safeLvl <= 29) return LEVEL_TIER_GROUPS[2]; // Gold (20-29)
  if (safeLvl <= 39) return LEVEL_TIER_GROUPS[3]; // Platinum (30-39)
  if (safeLvl <= 49) return LEVEL_TIER_GROUPS[4]; // Master (40-49)
  return LEVEL_TIER_GROUPS[5]; // Legend (50)
};

// Mutable runtime level state (updated live from Firestore `app_settings/level_system`)
let activeVipLevelStep = DEFAULT_VIP_LEVEL_STEP;
let runtimeVersion = 0;
const levelConfigListeners = new Set<() => void>();

export const getActiveVipLevelStep = (): number => activeVipLevelStep;

export const getLevelConfigVersion = (): number => runtimeVersion;

export const subscribeLevelConfigChanges = (listener: () => void): (() => void) => {
  levelConfigListeners.add(listener);
  return () => {
    levelConfigListeners.delete(listener);
  };
};

// Check if a level unlocks a VIP tier (Every 4 levels by default: 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48)
export const getUnlockedVip = (lvl: number): number | undefined => {
  const step = Math.max(1, Math.min(10, Math.floor(activeVipLevelStep || DEFAULT_VIP_LEVEL_STEP)));
  const maxVipUnlockLevel = step * MAX_VIP_TIER;
  if (lvl > 0 && lvl % step === 0 && lvl <= Math.min(MAX_LEVEL, maxVipUnlockLevel)) {
    const tier = lvl / step;
    if (tier >= 1 && tier <= MAX_VIP_TIER) return tier;
  }
  return undefined;
};

const buildLevelTable = (coinsByLevel: readonly number[]): LevelConfig[] => {
  const result: LevelConfig[] = [];
  for (let level = 0; level <= MAX_LEVEL; level++) {
    const totalCumulativeCoins =
      level === 0
        ? 0
        : Math.max(
            0,
            Math.floor(
              Number.isFinite(Number(coinsByLevel[level]))
                ? Number(coinsByLevel[level])
                : DEFAULT_LEVEL_0_TO_50_COINS[level]
            )
          );
    const prevCoins = level > 0 ? result[level - 1].totalCumulativeCoins : 0;
    const additionalCoins = level === 0 ? 0 : Math.max(0, totalCumulativeCoins - prevCoins);
    const tierGroup = getTierGroupForLevel(level);
    result.push({
      level,
      totalCumulativeCoins,
      additionalCoins,
      tier: tierGroup.name,
      tierGroup: tierGroup.tierGroup,
      tierName: tierGroup.name,
      tierBadge: tierGroup.badge,
      tierColor: tierGroup.color,
      gradientBg: tierGroup.gradientBg,
      borderColor: tierGroup.borderColor,
      unlockedVipTier: getUnlockedVip(level),
    });
  }
  return result;
};

export const ALL_LEVELS_0_TO_50: LevelConfig[] = buildLevelTable(DEFAULT_LEVEL_0_TO_50_COINS);

// Backward-compatible aliases pointing to the live 0-50 array
export const ALL_LEVELS_0_TO_100 = ALL_LEVELS_0_TO_50;
export const ALL_LEVELS_1_TO_100 = ALL_LEVELS_0_TO_50;

export const getAllLevels = (): LevelConfig[] => ALL_LEVELS_0_TO_50;

export const getDefaultLevelCoinsMap = (): Record<string, number> => {
  const map: Record<string, number> = {};
  for (let i = 0; i <= MAX_LEVEL; i++) {
    map[String(i)] = DEFAULT_LEVEL_0_TO_50_COINS[i];
  }
  return map;
};

/**
 * Applies live Admin-edited level coin thresholds & VIP step across the entire app
 * (mutating the shared ALL_LEVELS_0_TO_50 array in place so every existing reference
 * and Firestore gift calculation uses the updated values immediately).
 */
export const applyRuntimeLevelSystemConfig = (override?: RuntimeLevelSystemOverride | null): void => {
  const nextStep =
    override && Number.isFinite(Number(override.vipLevelStep))
      ? Math.max(1, Math.min(10, Math.floor(Number(override.vipLevelStep))))
      : DEFAULT_VIP_LEVEL_STEP;
  activeVipLevelStep = nextStep;

  const nextCoins: number[] = [];
  for (let i = 0; i <= MAX_LEVEL; i++) {
    if (i === 0) {
      nextCoins.push(0);
      continue;
    }
    let candidate: unknown;
    if (Array.isArray(override?.levelCoins)) {
      candidate = override?.levelCoins[i];
    } else if (override?.levelCoins && typeof override.levelCoins === 'object') {
      candidate = override.levelCoins[String(i)];
    }
    const parsed = Number(candidate);
    if (candidate !== undefined && candidate !== null && Number.isFinite(parsed) && parsed >= 0) {
      nextCoins.push(Math.floor(parsed));
    } else {
      nextCoins.push(DEFAULT_LEVEL_0_TO_50_COINS[i]);
    }
  }

  const rebuilt = buildLevelTable(nextCoins);
  ALL_LEVELS_0_TO_50.splice(0, ALL_LEVELS_0_TO_50.length, ...rebuilt);
  runtimeVersion += 1;
  levelConfigListeners.forEach((fn) => {
    try {
      fn();
    } catch {
      // ignore listener errors
    }
  });
};

// Format large numbers into human-readable compact labels (e.g. 50K, 1.4M, 99.9M)
export const formatCoinsCompact = (coins: number): string => {
  if (coins >= 1000000000) {
    return `${(coins / 1000000000).toFixed(coins % 1000000000 === 0 ? 0 : 2)}B`;
  }
  if (coins >= 1000000) {
    return `${(coins / 1000000).toFixed(coins % 1000000 === 0 ? 0 : 1)}M`;
  }
  if (coins >= 1000) {
    const kVal = coins / 1000;
    return `${kVal % 1 === 0 ? kVal.toFixed(0) : kVal.toFixed(1)}K`;
  }
  return coins.toLocaleString();
};

// Retrieve config for a given level (0 to 50)
export const getLevelConfig = (lvl: number): LevelConfig => {
  const safeLvl = Math.max(0, Math.min(MAX_LEVEL, Math.floor(Number(lvl) || 0)));
  return ALL_LEVELS_0_TO_50[safeLvl];
};

// Next level config
export const getNextLevelConfig = (currentLvl: number): LevelConfig | null => {
  const safeLvl = Math.max(0, Math.min(MAX_LEVEL, Math.floor(Number(currentLvl) || 0)));
  if (safeLvl >= MAX_LEVEL) return null;
  return ALL_LEVELS_0_TO_50[safeLvl + 1];
};

/**
 * Resolve the official VIP tier (0..12) unlocked at a given level (default: every 4 levels up to Lv.48).
 */
export const getVipTierForLevel = (level: number): number => {
  const safeLevel = Math.max(0, Math.min(MAX_LEVEL, Math.floor(Number(level) || 0)));
  const step = Math.max(1, Math.min(10, Math.floor(activeVipLevelStep || DEFAULT_VIP_LEVEL_STEP)));
  return Math.min(MAX_VIP_TIER, Math.floor(safeLevel / step));
};

// Information regarding the next VIP tier unlock
export const getNextVipUnlockInfo = (currentLevel: number, totalCoins: number = 0) => {
  const step = Math.max(1, Math.min(10, Math.floor(activeVipLevelStep || DEFAULT_VIP_LEVEL_STEP)));
  const safeLevel = Math.max(0, Math.min(MAX_LEVEL, Math.floor(Number(currentLevel) || 0)));
  const currentVipTier = Math.min(MAX_VIP_TIER, Math.floor(safeLevel / step));
  const nextVipTier = currentVipTier < MAX_VIP_TIER ? currentVipTier + 1 : MAX_VIP_TIER;
  const targetLevel = Math.min(MAX_LEVEL, nextVipTier * step);
  const maxVipLevel = Math.min(MAX_LEVEL, MAX_VIP_TIER * step);

  if (currentVipTier >= MAX_VIP_TIER || safeLevel >= maxVipLevel) {
    return {
      currentVipTier: MAX_VIP_TIER,
      nextVipTier: MAX_VIP_TIER,
      targetLevel: maxVipLevel,
      requiredCoins: ALL_LEVELS_0_TO_50[maxVipLevel].totalCumulativeCoins,
      levelsRemaining: 0,
      coinsRemaining: 0,
      isMaxVip: true,
    };
  }

  const targetLevelConfig = ALL_LEVELS_0_TO_50[targetLevel];
  const requiredCoins = targetLevelConfig.totalCumulativeCoins;
  const currentLevelConfig = ALL_LEVELS_0_TO_50[safeLevel];
  const estimatedUserCoins = Math.max(
    Math.max(0, Math.floor(Number(totalCoins) || 0)),
    currentLevelConfig.totalCumulativeCoins
  );
  const coinsRemaining = Math.max(0, requiredCoins - estimatedUserCoins);
  const levelsRemaining = Math.max(0, targetLevel - safeLevel);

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
 * Resolve the official Level (0..50) from cumulative gifted coins spent.
 * Walks ascending 1..50 so even custom/non-monotonic admin edits progress predictably.
 */
export const getLevelForTotalCoinsSpent = (totalSpent: number): number => {
  const safeSpent = Math.max(0, Math.floor(Number(totalSpent) || 0));
  let resolvedLevel = 0;
  for (let i = 1; i < ALL_LEVELS_0_TO_50.length; i++) {
    if (safeSpent >= ALL_LEVELS_0_TO_50[i].totalCumulativeCoins) {
      resolvedLevel = ALL_LEVELS_0_TO_50[i].level;
    } else {
      break;
    }
  }
  return resolvedLevel;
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
  const clampedStoredLevel = Math.max(0, Math.min(MAX_LEVEL, Math.floor(Number(params.level ?? 0) || 0)));
  const level = Math.max(clampedStoredLevel, derivedLevel);
  const currentCfg = getLevelConfig(level);
  const nextCfg = getNextLevelConfig(level);

  if (!nextCfg) {
    return {
      level: MAX_LEVEL,
      vipTierFromLevel: MAX_VIP_TIER,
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
 * (Party Rooms, Live Streams, Moments, PK Battles) so coins spent always advance
 * Level (0-50) and VIP (0-12, every 4 levels) consistently across client UI and Firestore.
 */
export const calculateGiftProgression = (params: {
  currentTotalCoinsSpent?: number;
  currentXp?: number;
  currentLevel?: number;
  currentVipTier?: number;
  coinsAdded: number;
}): GiftProgressionResult => {
  const safeCurrentLevel = Math.max(0, Math.min(MAX_LEVEL, Math.floor(Number(params.currentLevel ?? 0) || 0)));
  const safeCurrentVip = Math.max(0, Math.min(MAX_VIP_TIER, Math.floor(Number(params.currentVipTier ?? 0) || 0)));
  const safeCoinsAdded = Math.max(0, Math.floor(Number(params.coinsAdded) || 0));

  const previousTotalCoinsSpent = getEffectiveCoinsSpent({
    totalCoinsSpent: params.currentTotalCoinsSpent,
    xp: params.currentXp,
    level: safeCurrentLevel,
  });

  const nextTotalCoinsSpent = previousTotalCoinsSpent + safeCoinsAdded;
  const computedLevel = getLevelForTotalCoinsSpent(nextTotalCoinsSpent);
  const nextLevel = Math.min(MAX_LEVEL, Math.max(safeCurrentLevel, computedLevel));
  const computedVipTier = getVipTierForLevel(nextLevel);
  const nextVipTier = Math.min(MAX_VIP_TIER, Math.max(safeCurrentVip, computedVipTier));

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
