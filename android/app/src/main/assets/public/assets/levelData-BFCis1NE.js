/**
* 6 Distinct Official Level Tier Groups (Levels 0 to 50):
* - Levels 0-9:   Bronze   (Warm Bronze metallic wings & shield)
* - Levels 10-19: Silver   (Gleaming Sterling Silver wings & laurels)
* - Levels 20-29: Gold     (Radiant 24K Gold winged shield)
* - Levels 30-39: Platinum (Ice-Blue Platinum crystal wings)
* - Levels 40-49: Master   (Imperial Amethyst & Gold crowned wings)
* - Level 50:     Legend   (Final Supreme Royal Gold & Purple triple-crown emblem)
*/
var LEVEL_TIER_GROUPS = [
	{
		tierGroup: 0,
		name: "Bronze",
		tagline: "Bronze Starter & Elite",
		minLevel: 0,
		maxLevel: 9,
		badge: "🥉",
		color: "#CD7F32",
		gradientBg: "from-[#8C5523] via-[#B46A34] to-[#593311]",
		borderColor: "border-[#CD7F32]/80",
		perks: "Warm metallic Bronze wings & shield (Levels 0–9). Unlocks VIP 1 at Lv.4 & VIP 2 at Lv.8."
	},
	{
		tierGroup: 1,
		name: "Silver",
		tagline: "Silver Knight",
		minLevel: 10,
		maxLevel: 19,
		badge: "🥈",
		color: "#E2E8F0",
		gradientBg: "from-[#475569] via-[#94A3B8] to-[#334155]",
		borderColor: "border-slate-200/90",
		perks: "Sterling Silver winged insignia (Levels 10–19). Unlocks VIP 3 at Lv.12 & VIP 4 at Lv.16."
	},
	{
		tierGroup: 2,
		name: "Gold",
		tagline: "Golden Sovereign",
		minLevel: 20,
		maxLevel: 29,
		badge: "🥇",
		color: "#F59E0B",
		gradientBg: "from-[#B45309] via-[#F59E0B] to-[#78350F]",
		borderColor: "border-amber-300",
		perks: "Radiant 24K Gold winged badge (Levels 20–29). Unlocks VIP 5 at Lv.20, VIP 6 at Lv.24 & VIP 7 at Lv.28."
	},
	{
		tierGroup: 3,
		name: "Platinum",
		tagline: "Platinum Diamond",
		minLevel: 30,
		maxLevel: 39,
		badge: "💠",
		color: "#38BDF8",
		gradientBg: "from-[#0369A1] via-[#0284C7] to-[#0C4A6E]",
		borderColor: "border-sky-400",
		perks: "Crystal Ice-Blue Platinum wings (Levels 30–39). Unlocks VIP 8 at Lv.32 & VIP 9 at Lv.36."
	},
	{
		tierGroup: 4,
		name: "Master",
		tagline: "Imperial Master",
		minLevel: 40,
		maxLevel: 49,
		badge: "👑",
		color: "#A855F7",
		gradientBg: "from-[#581C87] via-[#A855F7] to-[#F59E0B]",
		borderColor: "border-purple-400",
		perks: "Royal crowned Amethyst & Gold wings (Levels 40–49). Unlocks VIP 10 at Lv.40, VIP 11 at Lv.44 & VIP 12 at Lv.48."
	},
	{
		tierGroup: 5,
		name: "Legend",
		tagline: "Final Level 50 Legend",
		minLevel: 50,
		maxLevel: 50,
		badge: "✨",
		color: "#FBBF24",
		gradientBg: "from-[#4C0519] via-[#A855F7] to-[#F59E0B]",
		borderColor: "border-yellow-300",
		perks: "Final Level 50 Supreme Legend emblem with grand golden wings, triple royal crown & diamond pedestal."
	}
];
/**
* Official Mate Live Profile ID Level Chart (Levels 0 to 50 — Coins Gifting)
*/
var DEFAULT_LEVEL_0_TO_50_COINS = [
	0,
	1,
	10,
	30,
	80,
	100,
	130,
	230,
	350,
	450,
	500,
	750,
	1150,
	1850,
	2750,
	2700,
	4e3,
	8700,
	12500,
	18e3,
	26e3,
	38500,
	53500,
	74e3,
	1e5,
	14e4,
	195e3,
	26e4,
	356e3,
	477e3,
	635e3,
	844e3,
	1118e3,
	1468e3,
	1919e3,
	24e5,
	3229e3,
	417e4,
	5428e3,
	6888e3,
	875e4,
	1125e4,
	14e6,
	175e5,
	222e5,
	299e5,
	37e6,
	47e6,
	67e6,
	79e6,
	999e5
];
var getTierGroupForLevel = (lvl) => {
	const safeLvl = Math.max(0, Math.min(50, Math.floor(Number(lvl) || 0)));
	if (safeLvl <= 9) return LEVEL_TIER_GROUPS[0];
	if (safeLvl <= 19) return LEVEL_TIER_GROUPS[1];
	if (safeLvl <= 29) return LEVEL_TIER_GROUPS[2];
	if (safeLvl <= 39) return LEVEL_TIER_GROUPS[3];
	if (safeLvl <= 49) return LEVEL_TIER_GROUPS[4];
	return LEVEL_TIER_GROUPS[5];
};
var activeVipLevelStep = 4;
var runtimeVersion = 0;
var levelConfigListeners = /* @__PURE__ */ new Set();
var getActiveVipLevelStep = () => activeVipLevelStep;
var getLevelConfigVersion = () => runtimeVersion;
var subscribeLevelConfigChanges = (listener) => {
	levelConfigListeners.add(listener);
	return () => {
		levelConfigListeners.delete(listener);
	};
};
var getUnlockedVip = (lvl) => {
	const step = Math.max(1, Math.min(10, Math.floor(activeVipLevelStep || 4)));
	const maxVipUnlockLevel = step * 12;
	if (lvl > 0 && lvl % step === 0 && lvl <= Math.min(50, maxVipUnlockLevel)) {
		const tier = lvl / step;
		if (tier >= 1 && tier <= 12) return tier;
	}
};
var buildLevelTable = (coinsByLevel) => {
	const result = [];
	for (let level = 0; level <= 50; level++) {
		const totalCumulativeCoins = level === 0 ? 0 : Math.max(0, Math.floor(Number.isFinite(Number(coinsByLevel[level])) ? Number(coinsByLevel[level]) : DEFAULT_LEVEL_0_TO_50_COINS[level]));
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
			unlockedVipTier: getUnlockedVip(level)
		});
	}
	return result;
};
var ALL_LEVELS_0_TO_50 = buildLevelTable(DEFAULT_LEVEL_0_TO_50_COINS);
var getDefaultLevelCoinsMap = () => {
	const map = {};
	for (let i = 0; i <= 50; i++) map[String(i)] = DEFAULT_LEVEL_0_TO_50_COINS[i];
	return map;
};
/**
* Applies live Admin-edited level coin thresholds & VIP step across the entire app
* (mutating the shared ALL_LEVELS_0_TO_50 array in place so every existing reference
* and Firestore gift calculation uses the updated values immediately).
*/
var applyRuntimeLevelSystemConfig = (override) => {
	activeVipLevelStep = override && Number.isFinite(Number(override.vipLevelStep)) ? Math.max(1, Math.min(10, Math.floor(Number(override.vipLevelStep)))) : 4;
	const nextCoins = [];
	for (let i = 0; i <= 50; i++) {
		if (i === 0) {
			nextCoins.push(0);
			continue;
		}
		let candidate;
		if (Array.isArray(override?.levelCoins)) candidate = override?.levelCoins[i];
		else if (override?.levelCoins && typeof override.levelCoins === "object") candidate = override.levelCoins[String(i)];
		const parsed = Number(candidate);
		if (candidate !== void 0 && candidate !== null && Number.isFinite(parsed) && parsed >= 0) nextCoins.push(Math.floor(parsed));
		else nextCoins.push(DEFAULT_LEVEL_0_TO_50_COINS[i]);
	}
	const rebuilt = buildLevelTable(nextCoins);
	ALL_LEVELS_0_TO_50.splice(0, ALL_LEVELS_0_TO_50.length, ...rebuilt);
	runtimeVersion += 1;
	levelConfigListeners.forEach((fn) => {
		try {
			fn();
		} catch {}
	});
};
var formatCoinsCompact = (coins) => {
	if (coins >= 1e9) return `${(coins / 1e9).toFixed(coins % 1e9 === 0 ? 0 : 2)}B`;
	if (coins >= 1e6) return `${(coins / 1e6).toFixed(coins % 1e6 === 0 ? 0 : 1)}M`;
	if (coins >= 1e3) {
		const kVal = coins / 1e3;
		return `${kVal % 1 === 0 ? kVal.toFixed(0) : kVal.toFixed(1)}K`;
	}
	return coins.toLocaleString();
};
var getLevelConfig = (lvl) => {
	return ALL_LEVELS_0_TO_50[Math.max(0, Math.min(50, Math.floor(Number(lvl) || 0)))];
};
var getNextLevelConfig = (currentLvl) => {
	const safeLvl = Math.max(0, Math.min(50, Math.floor(Number(currentLvl) || 0)));
	if (safeLvl >= 50) return null;
	return ALL_LEVELS_0_TO_50[safeLvl + 1];
};
/**
* Resolve the official VIP tier (0..12) unlocked at a given level (default: every 4 levels up to Lv.48).
*/
var getVipTierForLevel = (level) => {
	const safeLevel = Math.max(0, Math.min(50, Math.floor(Number(level) || 0)));
	return Math.min(12, Math.floor(safeLevel / Math.max(1, Math.min(10, Math.floor(activeVipLevelStep || 4)))));
};
var getNextVipUnlockInfo = (currentLevel, totalCoins = 0) => {
	const step = Math.max(1, Math.min(10, Math.floor(activeVipLevelStep || 4)));
	const safeLevel = Math.max(0, Math.min(50, Math.floor(Number(currentLevel) || 0)));
	const currentVipTier = Math.min(12, Math.floor(safeLevel / step));
	const nextVipTier = currentVipTier < 12 ? currentVipTier + 1 : 12;
	const targetLevel = Math.min(50, nextVipTier * step);
	const maxVipLevel = Math.min(50, 12 * step);
	if (currentVipTier >= 12 || safeLevel >= maxVipLevel) return {
		currentVipTier: 12,
		nextVipTier: 12,
		targetLevel: maxVipLevel,
		requiredCoins: ALL_LEVELS_0_TO_50[maxVipLevel].totalCumulativeCoins,
		levelsRemaining: 0,
		coinsRemaining: 0,
		isMaxVip: true
	};
	const requiredCoins = ALL_LEVELS_0_TO_50[targetLevel].totalCumulativeCoins;
	const currentLevelConfig = ALL_LEVELS_0_TO_50[safeLevel];
	const estimatedUserCoins = Math.max(Math.max(0, Math.floor(Number(totalCoins) || 0)), currentLevelConfig.totalCumulativeCoins);
	const coinsRemaining = Math.max(0, requiredCoins - estimatedUserCoins);
	return {
		currentVipTier,
		nextVipTier,
		targetLevel,
		requiredCoins,
		levelsRemaining: Math.max(0, targetLevel - safeLevel),
		coinsRemaining,
		isMaxVip: false
	};
};
/**
* Resolve the official Level (0..50) from cumulative gifted coins spent.
* Walks ascending 1..50 so even custom/non-monotonic admin edits progress predictably.
*/
var getLevelForTotalCoinsSpent = (totalSpent) => {
	const safeSpent = Math.max(0, Math.floor(Number(totalSpent) || 0));
	let resolvedLevel = 0;
	for (let i = 1; i < ALL_LEVELS_0_TO_50.length; i++) if (safeSpent >= ALL_LEVELS_0_TO_50[i].totalCumulativeCoins) resolvedLevel = ALL_LEVELS_0_TO_50[i].level;
	else break;
	return resolvedLevel;
};
/**
* Compute authoritative cumulative coins spent without losing legacy level/xp progress.
*/
var getEffectiveCoinsSpent = (params) => {
	const safeSpent = Math.max(0, Math.floor(Number(params.totalCoinsSpent ?? 0) || 0));
	const safeXp = Math.max(0, Math.floor(Number(params.xp ?? 0) || 0));
	const levelBaseCoins = getLevelConfig(params.level ?? 0).totalCumulativeCoins;
	return Math.max(safeSpent, safeXp, levelBaseCoins);
};
var getLevelProgressStats = (params) => {
	const effectiveCoinsSpent = getEffectiveCoinsSpent(params);
	const derivedLevel = getLevelForTotalCoinsSpent(effectiveCoinsSpent);
	const clampedStoredLevel = Math.max(0, Math.min(50, Math.floor(Number(params.level ?? 0) || 0)));
	const level = Math.max(clampedStoredLevel, derivedLevel);
	const currentCfg = getLevelConfig(level);
	const nextCfg = getNextLevelConfig(level);
	if (!nextCfg) return {
		level: 50,
		vipTierFromLevel: 12,
		effectiveCoinsSpent,
		currentLevelBaseCoins: currentCfg.totalCumulativeCoins,
		nextLevelTargetCoins: currentCfg.totalCumulativeCoins,
		coinsIntoCurrentLevel: 0,
		additionalCoinsForNextLevel: 0,
		coinsRemainingForNextLevel: 0,
		progressPercent: 100,
		isMaxLevel: true
	};
	const span = Math.max(1, nextCfg.totalCumulativeCoins - currentCfg.totalCumulativeCoins);
	const into = Math.max(0, Math.min(span, effectiveCoinsSpent - currentCfg.totalCumulativeCoins));
	const remaining = Math.max(0, nextCfg.totalCumulativeCoins - effectiveCoinsSpent);
	const progressPercent = Math.min(100, Math.max(0, Math.round(into / span * 100)));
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
		isMaxLevel: false
	};
};
/**
* Pure deterministic calculator invoked on every gift sent anywhere in Alpha Mate
* (Party Rooms, Live Streams, Moments, PK Battles) so coins spent always advance
* Level (0-50) and VIP (0-12, every 4 levels) consistently across client UI and Firestore.
*/
var calculateGiftProgression = (params) => {
	const safeCurrentLevel = Math.max(0, Math.min(50, Math.floor(Number(params.currentLevel ?? 0) || 0)));
	const safeCurrentVip = Math.max(0, Math.min(12, Math.floor(Number(params.currentVipTier ?? 0) || 0)));
	const safeCoinsAdded = Math.max(0, Math.floor(Number(params.coinsAdded) || 0));
	const previousTotalCoinsSpent = getEffectiveCoinsSpent({
		totalCoinsSpent: params.currentTotalCoinsSpent,
		xp: params.currentXp,
		level: safeCurrentLevel
	});
	const nextTotalCoinsSpent = previousTotalCoinsSpent + safeCoinsAdded;
	const computedLevel = getLevelForTotalCoinsSpent(nextTotalCoinsSpent);
	const nextLevel = Math.min(50, Math.max(safeCurrentLevel, computedLevel));
	const computedVipTier = getVipTierForLevel(nextLevel);
	const nextVipTier = Math.min(12, Math.max(safeCurrentVip, computedVipTier));
	const stats = getLevelProgressStats({
		totalCoinsSpent: nextTotalCoinsSpent,
		xp: nextTotalCoinsSpent,
		level: nextLevel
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
		coinsRemainingForNextLevel: stats.coinsRemainingForNextLevel
	};
};
export { formatCoinsCompact as a, getEffectiveCoinsSpent as c, getLevelProgressStats as d, getNextLevelConfig as f, subscribeLevelConfigChanges as h, calculateGiftProgression as i, getLevelConfig as l, getTierGroupForLevel as m, LEVEL_TIER_GROUPS as n, getActiveVipLevelStep as o, getNextVipUnlockInfo as p, applyRuntimeLevelSystemConfig as r, getDefaultLevelCoinsMap as s, ALL_LEVELS_0_TO_50 as t, getLevelConfigVersion as u };
