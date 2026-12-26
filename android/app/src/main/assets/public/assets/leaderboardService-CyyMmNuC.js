import { r as __exportAll } from "./rolldown-runtime-DQp2zzRu.js";
import { Dt as doc, Et as collection, _t as query, ft as onSnapshot, lt as getDocs, pt as orderBy, ut as limit } from "./vendor-firebase-UUq_qwwi.js";
import { F as handleSnapshotListenerError, N as handleBackgroundWriteError, V as isFirestoreQuotaExceeded, _ as db, a as OperationType, d as auth, lt as runSerializedTransactionWithRetry, xn as sanitizeAvatarString } from "./firebase-CLsra1_k.js";
// src/services/leaderboardService.ts
var leaderboardService_exports = /* @__PURE__ */ __exportAll({
	recordLeaderboardGiftReceived: () => recordLeaderboardGiftReceived,
	recordLeaderboardGiftSent: () => recordLeaderboardGiftSent
});
var LEADERBOARD_RESET_EPOCH_MS = Date.UTC(2026, 11, 24, 5, 0, 0);
var LEGACY_STORAGE_PREFIX = "alphamate_leaderboard_v1_";
var STORAGE_PREFIX = `alphamate_leaderboard_v2_r1_`;
var VALID_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;
function stripLeaderboardResetSuffix(monthKey) {
	return String(monthKey || "").replace(/-r\d+$/, "");
}
function toLeaderboardStorageMonthKey(monthKey) {
	const base = stripLeaderboardResetSuffix(monthKey);
	if (!base || false) return base;
	return `${base}-r1`;
}
function isPreResetLeaderboardMonth(monthKey) {
	const base = stripLeaderboardResetSuffix(monthKey);
	return Boolean(base && base < "2026-12");
}
function getCurrentMonthKey(date = /* @__PURE__ */ new Date()) {
	return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}
function getPreviousMonthKey(date = /* @__PURE__ */ new Date()) {
	return getCurrentMonthKey(new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() - 1, 1)));
}
/**
* ISO 8601 week key in UTC, e.g. "2026-W46"
*/
function getCurrentWeekKey(date = /* @__PURE__ */ new Date()) {
	const tmp = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
	const dayNum = tmp.getUTCDay() || 7;
	tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
	const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
	const weekNo = Math.ceil(((tmp.getTime() - yearStart.getTime()) / 864e5 + 1) / 7);
	return `${tmp.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}
function getCurrentDayKey(date = /* @__PURE__ */ new Date()) {
	return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}
function formatDayLabel(dayKey) {
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dayKey);
	if (!match) return "Today (UTC)";
	return new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))).toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		timeZone: "UTC"
	});
}
function getCountdownUntilDayReset(now = /* @__PURE__ */ new Date()) {
	const nextDay = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0, 0);
	const diffMs = Math.max(0, nextDay - now.getTime());
	const totalMinutes = Math.floor(diffMs / 6e4);
	const hours = Math.floor(totalMinutes / 60);
	const minutes = totalMinutes % 60;
	return {
		hours,
		minutes,
		formatted: `${hours}h ${String(minutes).padStart(2, "0")}m`
	};
}
function getCurrentHourKey(date = /* @__PURE__ */ new Date()) {
	return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}-H${String(date.getUTCHours()).padStart(2, "0")}`;
}
function formatHourLabel(hourKey) {
	const match = /^(\d{4})-(\d{2})-(\d{2})-H(\d{2})$/.exec(hourKey);
	if (!match) return "Current Hour";
	return `Hour ${match[4]}:00 UTC`;
}
function getCountdownUntilHourReset(now = /* @__PURE__ */ new Date()) {
	const nextHour = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), now.getUTCHours() + 1, 0, 0, 0);
	const diffMs = Math.max(0, nextHour - now.getTime());
	const totalSeconds = Math.floor(diffMs / 1e3);
	const minutes = Math.floor(totalSeconds / 60);
	const seconds = totalSeconds % 60;
	return {
		minutes,
		seconds,
		formatted: `${minutes}m ${String(seconds).padStart(2, "0")}s`
	};
}
function formatMonthLabel(monthKey) {
	const [yStr, mStr] = stripLeaderboardResetSuffix(monthKey).split("-");
	const y = Number(yStr);
	const m = Number(mStr);
	if (!y || !m) return monthKey;
	return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-US", {
		month: "short",
		year: "numeric",
		timeZone: "UTC"
	});
}
function formatWeekLabel(weekKey) {
	const match = /^(\d{4})-W(\d{2})$/.exec(weekKey);
	if (!match) return weekKey;
	return `Week ${Number(match[2])} · ${match[1]}`;
}
function getCountdownUntilMonthReset(now = /* @__PURE__ */ new Date()) {
	const nextMonthStart = Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1, 0, 0, 0, 0);
	const diffMs = Math.max(0, nextMonthStart - now.getTime());
	const totalMinutes = Math.floor(diffMs / 6e4);
	const days = Math.floor(totalMinutes / 1440);
	const hours = Math.floor(totalMinutes % 1440 / 60);
	const minutes = totalMinutes % 60;
	return {
		days,
		hours,
		minutes,
		formatted: days > 0 ? `${days}d ${hours}h` : `${hours}h ${minutes}m`
	};
}
function getCountdownUntilWeekReset(now = /* @__PURE__ */ new Date()) {
	const day = now.getUTCDay();
	const daysUntilMonday = day === 0 ? 1 : 8 - day;
	const nextMonday = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + daysUntilMonday, 0, 0, 0, 0);
	const diffMs = Math.max(0, nextMonday - now.getTime());
	const totalMinutes = Math.floor(diffMs / 6e4);
	const days = Math.floor(totalMinutes / 1440);
	const hours = Math.floor(totalMinutes % 1440 / 60);
	const minutes = totalMinutes % 60;
	return {
		days,
		hours,
		minutes,
		formatted: days > 0 ? `${days}d ${hours}h` : `${hours}h ${minutes}m`
	};
}
function computeLeaderboardScore(giftCoins, timeSpentMinutes) {
	return Math.max(0, Math.round(Number(giftCoins) || 0)) + Math.max(0, Math.round(Number(timeSpentMinutes) || 0)) * 25;
}
function pruneExpiredLocalLeaderboardMonths(activeMonthKey, previousMonthKey) {
	if (typeof window === "undefined") return;
	try {
		const keepKeys = /* @__PURE__ */ new Set([`${STORAGE_PREFIX}${activeMonthKey}`, ...isPreResetLeaderboardMonth(previousMonthKey) ? [] : [`${STORAGE_PREFIX}${previousMonthKey}`]]);
		const keysToRemove = [];
		for (let i = 0; i < localStorage.length; i += 1) {
			const k = localStorage.key(i);
			if (k && (k.startsWith(LEGACY_STORAGE_PREFIX) || k.startsWith("alphamate_leaderboard_") && !keepKeys.has(k))) keysToRemove.push(k);
		}
		keysToRemove.forEach((k) => localStorage.removeItem(k));
	} catch {}
}
function loadLocalLeaderboardOverrides(monthKey) {
	if (typeof window === "undefined") return {};
	try {
		const raw = localStorage.getItem(`${STORAGE_PREFIX}${monthKey}`);
		if (!raw) return {};
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}
function saveLocalLeaderboardOverrides(monthKey, map) {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(`${STORAGE_PREFIX}${monthKey}`, JSON.stringify(map));
	} catch {}
}
function applyLocalLeaderboardGift(params) {
	const monthKey = params.monthKey || getCurrentMonthKey();
	const weekKey = params.weekKey || getCurrentWeekKey();
	const hourKey = params.hourKey || getCurrentHourKey();
	const uid = String(params.recipientId || "").trim();
	const safeGiftCoins = Math.max(0, Math.round(params.giftCoins));
	const safeHostDiamonds = Math.max(0, Math.round(params.hostDiamonds));
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	const nowMs = Date.now();
	const map = loadLocalLeaderboardOverrides(monthKey);
	if (uid) {
		const existing = map[uid];
		const isSameWeek = existing?.weekKey === weekKey;
		const isSameHour = existing?.hourKey === hourKey;
		const nextGiftCoins = (existing?.receivedGiftCoins || 0) + safeGiftCoins;
		const nextDiamonds = (existing?.receivedDiamonds || 0) + safeHostDiamonds;
		const nextGiftsCount = (existing?.giftsCount || 0) + 1;
		const nextMinutes = existing?.timeSpentMinutes || 0;
		const nextWeeklyCoins = (isSameWeek ? existing?.weeklyGiftCoins || 0 : 0) + safeGiftCoins;
		const nextWeeklyDiamonds = (isSameWeek ? existing?.weeklyDiamonds || 0 : 0) + safeHostDiamonds;
		const nextWeeklyCount = (isSameWeek ? existing?.weeklyGiftsCount || 0 : 0) + 1;
		const nextWeeklyMinutes = isSameWeek ? existing?.weeklyTimeSpentMinutes || 0 : 0;
		const nextHourlyCoins = (isSameHour ? existing?.hourlyGiftCoins || 0 : 0) + safeGiftCoins;
		const nextHourlyDiamonds = (isSameHour ? existing?.hourlyDiamonds || 0 : 0) + safeHostDiamonds;
		const nextHourlyCount = (isSameHour ? existing?.hourlyGiftsCount || 0 : 0) + 1;
		map[uid] = {
			...existing,
			uid,
			uniqueId: params.recipientUniqueId || existing?.uniqueId || `AM_${uid.slice(0, 6).toUpperCase()}`,
			displayName: params.recipientName || existing?.displayName || "Alpha Host",
			username: params.recipientUsername || existing?.username || "alpha_host",
			avatar: sanitizeAvatarString(params.recipientAvatar || existing?.avatar || ""),
			countryFlag: params.recipientCountryFlag || existing?.countryFlag || "🇵🇰",
			level: params.recipientLevel ?? existing?.level ?? 1,
			vipTier: params.recipientVipTier ?? existing?.vipTier ?? 0,
			monthKey,
			weekKey,
			hourKey,
			receivedGiftCoins: nextGiftCoins,
			receivedDiamonds: nextDiamonds,
			giftsCount: nextGiftsCount,
			timeSpentMinutes: nextMinutes,
			score: computeLeaderboardScore(nextGiftCoins, nextMinutes),
			weeklyGiftCoins: nextWeeklyCoins,
			weeklyDiamonds: nextWeeklyDiamonds,
			weeklyGiftsCount: nextWeeklyCount,
			weeklyTimeSpentMinutes: nextWeeklyMinutes,
			weeklyScore: computeLeaderboardScore(nextWeeklyCoins, nextWeeklyMinutes),
			hourlyGiftCoins: nextHourlyCoins,
			hourlyDiamonds: nextHourlyDiamonds,
			hourlyGiftsCount: nextHourlyCount,
			sentGiftCoins: existing?.sentGiftCoins || 0,
			sentGiftsCount: existing?.sentGiftsCount || 0,
			weeklySentGiftCoins: isSameWeek ? existing?.weeklySentGiftCoins || 0 : 0,
			weeklySentGiftsCount: isSameWeek ? existing?.weeklySentGiftsCount || 0 : 0,
			hourlySentGiftCoins: isSameHour ? existing?.hourlySentGiftCoins || 0 : 0,
			hourlySentGiftsCount: isSameHour ? existing?.hourlySentGiftsCount || 0 : 0,
			equippedBadgeIds: existing?.equippedBadgeIds,
			isRealUser: true,
			updatedAt: nowIso,
			updatedAtMs: nowMs
		};
	}
	const senderUid = String(params.senderId || "").trim();
	if (senderUid && safeGiftCoins > 0) {
		const existingSender = map[senderUid];
		const isSameWeek = existingSender?.weekKey === weekKey;
		const isSameHour = existingSender?.hourKey === hourKey;
		map[senderUid] = {
			...existingSender,
			uid: senderUid,
			uniqueId: params.senderUniqueId || existingSender?.uniqueId || `AM_${senderUid.slice(0, 6).toUpperCase()}`,
			displayName: params.senderName || existingSender?.displayName || "Alpha Gifter",
			username: params.senderUsername || existingSender?.username || "alpha_gifter",
			avatar: sanitizeAvatarString(params.senderAvatar || existingSender?.avatar || ""),
			countryFlag: params.senderCountryFlag || existingSender?.countryFlag || "🇵🇰",
			level: params.senderLevel ?? existingSender?.level ?? 1,
			vipTier: params.senderVipTier ?? existingSender?.vipTier ?? 0,
			monthKey,
			weekKey,
			hourKey,
			receivedGiftCoins: existingSender?.receivedGiftCoins || 0,
			receivedDiamonds: existingSender?.receivedDiamonds || 0,
			giftsCount: existingSender?.giftsCount || 0,
			timeSpentMinutes: existingSender?.timeSpentMinutes || 0,
			score: existingSender?.score || 0,
			weeklyGiftCoins: isSameWeek ? existingSender?.weeklyGiftCoins || 0 : 0,
			weeklyDiamonds: isSameWeek ? existingSender?.weeklyDiamonds || 0 : 0,
			weeklyGiftsCount: isSameWeek ? existingSender?.weeklyGiftsCount || 0 : 0,
			weeklyTimeSpentMinutes: isSameWeek ? existingSender?.weeklyTimeSpentMinutes || 0 : 0,
			weeklyScore: isSameWeek ? existingSender?.weeklyScore || 0 : 0,
			hourlyGiftCoins: isSameHour ? existingSender?.hourlyGiftCoins || 0 : 0,
			hourlyDiamonds: isSameHour ? existingSender?.hourlyDiamonds || 0 : 0,
			hourlyGiftsCount: isSameHour ? existingSender?.hourlyGiftsCount || 0 : 0,
			sentGiftCoins: (existingSender?.sentGiftCoins || 0) + safeGiftCoins,
			sentGiftsCount: (existingSender?.sentGiftsCount || 0) + 1,
			weeklySentGiftCoins: (isSameWeek ? existingSender?.weeklySentGiftCoins || 0 : 0) + safeGiftCoins,
			weeklySentGiftsCount: (isSameWeek ? existingSender?.weeklySentGiftsCount || 0 : 0) + 1,
			hourlySentGiftCoins: (isSameHour ? existingSender?.hourlySentGiftCoins || 0 : 0) + safeGiftCoins,
			hourlySentGiftsCount: (isSameHour ? existingSender?.hourlySentGiftsCount || 0 : 0) + 1,
			equippedBadgeIds: existingSender?.equippedBadgeIds,
			isRealUser: true,
			updatedAt: nowIso,
			updatedAtMs: nowMs
		};
	}
	saveLocalLeaderboardOverrides(monthKey, map);
	return map;
}
function applyLocalLeaderboardTime(user, deltaMinutes, monthKey = getCurrentMonthKey(), weekKey = getCurrentWeekKey()) {
	const uid = String(auth.currentUser?.uid || user.id || "").trim();
	if (!uid) return loadLocalLeaderboardOverrides(monthKey);
	const addMins = Math.max(0, Math.round(deltaMinutes));
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	const nowMs = Date.now();
	const map = loadLocalLeaderboardOverrides(monthKey);
	const existing = map[uid];
	const isSameWeek = existing?.weekKey === weekKey;
	const giftCoins = existing?.receivedGiftCoins || 0;
	const diamonds = existing?.receivedDiamonds || 0;
	const giftsCount = existing?.giftsCount || 0;
	const nextMinutes = (existing?.timeSpentMinutes || 0) + addMins;
	const weeklyCoins = isSameWeek ? existing?.weeklyGiftCoins || 0 : 0;
	const weeklyDiamonds = isSameWeek ? existing?.weeklyDiamonds || 0 : 0;
	const weeklyCount = isSameWeek ? existing?.weeklyGiftsCount || 0 : 0;
	const nextWeeklyMinutes = (isSameWeek ? existing?.weeklyTimeSpentMinutes || 0 : 0) + addMins;
	map[uid] = {
		uid,
		uniqueId: user.uniqueId || existing?.uniqueId || "AM_000001",
		displayName: user.displayName || existing?.displayName || "Alpha Creator",
		username: user.username || existing?.username || "alpha_creator",
		avatar: sanitizeAvatarString(user.avatar || existing?.avatar || ""),
		countryFlag: user.countryFlag || existing?.countryFlag || "🇵🇰",
		level: Number(user.level || existing?.level || 1),
		vipTier: Number(user.vipTier || existing?.vipTier || 0),
		monthKey,
		weekKey,
		receivedGiftCoins: giftCoins,
		receivedDiamonds: diamonds,
		giftsCount,
		timeSpentMinutes: nextMinutes,
		score: computeLeaderboardScore(giftCoins, nextMinutes),
		weeklyGiftCoins: weeklyCoins,
		weeklyDiamonds,
		weeklyGiftsCount: weeklyCount,
		weeklyTimeSpentMinutes: nextWeeklyMinutes,
		weeklyScore: computeLeaderboardScore(weeklyCoins, nextWeeklyMinutes),
		equippedBadgeIds: Array.isArray(user.equippedBadgeIds) ? user.equippedBadgeIds.slice(0, 3) : existing?.equippedBadgeIds,
		isRealUser: true,
		updatedAt: nowIso,
		updatedAtMs: nowMs
	};
	saveLocalLeaderboardOverrides(monthKey, map);
	return map;
}
function mapDocToLeaderboardEntry(docId, d, monthKey) {
	return {
		uid: String(d.uid || docId),
		uniqueId: String(d.uniqueId || ""),
		displayName: String(d.displayName || "Alpha User"),
		username: String(d.username || "alpha"),
		avatar: String(d.avatar || ""),
		countryFlag: d.countryFlag ? String(d.countryFlag) : "🇵🇰",
		level: Math.max(0, Number(d.level ?? 0)),
		vipTier: Math.max(0, Number(d.vipTier ?? 0)),
		monthKey: String(d.monthKey || monthKey),
		weekKey: String(d.weekKey || getCurrentWeekKey()),
		dayKey: d.dayKey ? String(d.dayKey) : void 0,
		hourKey: d.hourKey ? String(d.hourKey) : void 0,
		receivedGiftCoins: Number(d.receivedGiftCoins || 0),
		receivedDiamonds: Number(d.receivedDiamonds || 0),
		giftsCount: Number(d.giftsCount || 0),
		timeSpentMinutes: Number(d.timeSpentMinutes || 0),
		score: Number(d.score || 0),
		weeklyGiftCoins: Number(d.weeklyGiftCoins || 0),
		weeklyDiamonds: Number(d.weeklyDiamonds || 0),
		weeklyGiftsCount: Number(d.weeklyGiftsCount || 0),
		weeklyTimeSpentMinutes: Number(d.weeklyTimeSpentMinutes || 0),
		weeklyScore: Number(d.weeklyScore || 0),
		dailyGiftCoins: Number(d.dailyGiftCoins || 0),
		dailyDiamonds: Number(d.dailyDiamonds || 0),
		dailyGiftsCount: Number(d.dailyGiftsCount || 0),
		hourlyGiftCoins: Number(d.hourlyGiftCoins || 0),
		hourlyDiamonds: Number(d.hourlyDiamonds || 0),
		hourlyGiftsCount: Number(d.hourlyGiftsCount || 0),
		sentGiftCoins: Number(d.sentGiftCoins || 0),
		sentGiftsCount: Number(d.sentGiftsCount || 0),
		weeklySentGiftCoins: Number(d.weeklySentGiftCoins || 0),
		weeklySentGiftsCount: Number(d.weeklySentGiftsCount || 0),
		dailySentGiftCoins: Number(d.dailySentGiftCoins || 0),
		dailySentGiftsCount: Number(d.dailySentGiftsCount || 0),
		hourlySentGiftCoins: Number(d.hourlySentGiftCoins || 0),
		hourlySentGiftsCount: Number(d.hourlySentGiftsCount || 0),
		isLive: Boolean(d.isLive),
		equippedBadgeIds: Array.isArray(d.equippedBadgeIds) ? d.equippedBadgeIds : [],
		isRealUser: true,
		updatedAt: String(d.updatedAt || (/* @__PURE__ */ new Date()).toISOString()),
		updatedAtMs: Number(d.updatedAtMs || 0)
	};
}
/**
* Dual real-time Firestore subscription covering BOTH Top 100 Hosts (receivedGiftCoins)
* and Top 100 Gifters (sentGiftCoins) so every user sees the exact same live rankings.
*/
function subscribeToMonthlyLeaderboard(monthKey, onUpdate, limitCount = 100) {
	if (!auth.currentUser?.uid || isPreResetLeaderboardMonth(monthKey)) {
		onUpdate([]);
		return () => {};
	}
	const safeLimit = Math.min(100, Math.max(10, Math.floor(limitCount)));
	const storageMonthKey = toLeaderboardStorageMonthKey(monthKey);
	const path = `leaderboardMonths/${storageMonthKey}/entries`;
	const entriesCol = collection(db, "leaderboardMonths", storageMonthKey, "entries");
	const hostsQuery = query(entriesCol, orderBy("receivedGiftCoins", "desc"), limit(safeLimit));
	const giftersQuery = query(entriesCol, orderBy("sentGiftCoins", "desc"), limit(safeLimit));
	let hostEntries = [];
	let gifterEntries = [];
	const emitMerged = () => {
		const merged = /* @__PURE__ */ new Map();
		for (const item of hostEntries) merged.set(item.uid, item);
		for (const item of gifterEntries) {
			const prev = merged.get(item.uid);
			if (!prev || (item.updatedAtMs || 0) >= (prev.updatedAtMs || 0)) merged.set(item.uid, item);
		}
		onUpdate(Array.from(merged.values()));
	};
	const unsubHosts = onSnapshot(hostsQuery, (snapshot) => {
		hostEntries = snapshot.docs.map((docSnap) => mapDocToLeaderboardEntry(docSnap.id, docSnap.data(), monthKey));
		emitMerged();
	}, (error) => {
		handleSnapshotListenerError(error, OperationType.LIST, path);
	});
	const unsubGifters = onSnapshot(giftersQuery, (snapshot) => {
		gifterEntries = snapshot.docs.map((docSnap) => mapDocToLeaderboardEntry(docSnap.id, docSnap.data(), monthKey));
		emitMerged();
	}, (error) => {
		handleSnapshotListenerError(error, OperationType.LIST, path);
	});
	return () => {
		unsubHosts();
		unsubGifters();
	};
}
async function fetchMonthlyLeaderboardOnce(monthKey, limitCount = 100) {
	if (!auth.currentUser?.uid || isPreResetLeaderboardMonth(monthKey)) return [];
	const safeLimit = Math.min(100, Math.max(10, Math.floor(limitCount)));
	const storageMonthKey = toLeaderboardStorageMonthKey(monthKey);
	const path = `leaderboardMonths/${storageMonthKey}/entries`;
	try {
		const entriesCol = collection(db, "leaderboardMonths", storageMonthKey, "entries");
		const [hostsSnap, giftersSnap] = await Promise.all([getDocs(query(entriesCol, orderBy("receivedGiftCoins", "desc"), limit(safeLimit))), getDocs(query(entriesCol, orderBy("sentGiftCoins", "desc"), limit(safeLimit)))]);
		const merged = /* @__PURE__ */ new Map();
		hostsSnap.docs.forEach((docSnap) => {
			const entry = mapDocToLeaderboardEntry(docSnap.id, docSnap.data(), monthKey);
			merged.set(entry.uid, entry);
		});
		giftersSnap.docs.forEach((docSnap) => {
			const entry = mapDocToLeaderboardEntry(docSnap.id, docSnap.data(), monthKey);
			const prev = merged.get(entry.uid);
			if (!prev || (entry.updatedAtMs || 0) >= (prev.updatedAtMs || 0)) merged.set(entry.uid, entry);
		});
		return Array.from(merged.values());
	} catch (error) {
		console.warn(`Could not fetch leaderboard history for ${path}:`, error);
		return [];
	}
}
async function recordLeaderboardGiftReceived(params) {
	if (!auth.currentUser?.uid || isFirestoreQuotaExceeded()) return;
	const recipientId = String(params.recipientId || "").trim();
	if (!recipientId || !VALID_ID_RE.test(recipientId)) return;
	const giftCoins = Math.max(1, Math.round(Number(params.giftCoins) || 0));
	const hostDiamonds = Math.max(0, Math.round(Number(params.hostDiamonds) || 0));
	const monthKey = toLeaderboardStorageMonthKey(getCurrentMonthKey());
	const weekKey = getCurrentWeekKey();
	const dayKey = getCurrentDayKey();
	const hourKey = getCurrentHourKey();
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	const entryRef = doc(db, "leaderboardMonths", monthKey, "entries", recipientId);
	const path = `leaderboardMonths/${monthKey}/entries/${recipientId}`;
	try {
		await runSerializedTransactionWithRetry(`lb_${monthKey}_${recipientId}`, async (tx) => {
			const snap = await tx.get(entryRef);
			if (snap.exists()) {
				const d = snap.data();
				const isSameWeek = d.weekKey === weekKey;
				const isSameDay = d.dayKey === dayKey;
				const isSameHour = d.hourKey === hourKey;
				const nextCoins = Number(d.receivedGiftCoins || 0) + giftCoins;
				const nextDiamonds = Number(d.receivedDiamonds || 0) + hostDiamonds;
				const nextCount = Number(d.giftsCount || 0) + 1;
				const existingMins = Number(d.timeSpentMinutes || 0);
				const nextWeeklyCoins = (isSameWeek ? Number(d.weeklyGiftCoins || 0) : 0) + giftCoins;
				const nextWeeklyDiamonds = (isSameWeek ? Number(d.weeklyDiamonds || 0) : 0) + hostDiamonds;
				const nextWeeklyCount = (isSameWeek ? Number(d.weeklyGiftsCount || 0) : 0) + 1;
				const existingWeeklyMins = isSameWeek ? Number(d.weeklyTimeSpentMinutes || 0) : 0;
				const nextDailyCoins = (isSameDay ? Number(d.dailyGiftCoins || 0) : 0) + giftCoins;
				const nextDailyDiamonds = (isSameDay ? Number(d.dailyDiamonds || 0) : 0) + hostDiamonds;
				const nextDailyCount = (isSameDay ? Number(d.dailyGiftsCount || 0) : 0) + 1;
				const nextHourlyCoins = (isSameHour ? Number(d.hourlyGiftCoins || 0) : 0) + giftCoins;
				const nextHourlyDiamonds = (isSameHour ? Number(d.hourlyDiamonds || 0) : 0) + hostDiamonds;
				const nextHourlyCount = (isSameHour ? Number(d.hourlyGiftsCount || 0) : 0) + 1;
				tx.update(entryRef, {
					displayName: String(params.recipientName || d.displayName || "Alpha Host").slice(0, 128),
					avatar: sanitizeAvatarString(params.recipientAvatar || d.avatar || ""),
					weekKey,
					dayKey,
					hourKey,
					receivedGiftCoins: nextCoins,
					receivedDiamonds: nextDiamonds,
					giftsCount: nextCount,
					score: computeLeaderboardScore(nextCoins, existingMins),
					weeklyGiftCoins: nextWeeklyCoins,
					weeklyDiamonds: nextWeeklyDiamonds,
					weeklyGiftsCount: nextWeeklyCount,
					weeklyScore: computeLeaderboardScore(nextWeeklyCoins, existingWeeklyMins),
					dailyGiftCoins: nextDailyCoins,
					dailyDiamonds: nextDailyDiamonds,
					dailyGiftsCount: nextDailyCount,
					hourlyGiftCoins: nextHourlyCoins,
					hourlyDiamonds: nextHourlyDiamonds,
					hourlyGiftsCount: nextHourlyCount,
					updatedAt: nowIso,
					updatedAtMs: nowMs
				});
			} else tx.set(entryRef, {
				uid: recipientId,
				uniqueId: `AM_${recipientId.slice(0, 6).toUpperCase()}`,
				displayName: String(params.recipientName || "Alpha Host").slice(0, 128),
				username: "alpha_host",
				avatar: sanitizeAvatarString(params.recipientAvatar || ""),
				countryFlag: "🇵🇰",
				level: 0,
				vipTier: 0,
				monthKey,
				weekKey,
				dayKey,
				hourKey,
				receivedGiftCoins: giftCoins,
				receivedDiamonds: hostDiamonds,
				giftsCount: 1,
				timeSpentMinutes: 0,
				score: computeLeaderboardScore(giftCoins, 0),
				weeklyGiftCoins: giftCoins,
				weeklyDiamonds: hostDiamonds,
				weeklyGiftsCount: 1,
				weeklyTimeSpentMinutes: 0,
				weeklyScore: computeLeaderboardScore(giftCoins, 0),
				dailyGiftCoins: giftCoins,
				dailyDiamonds: hostDiamonds,
				dailyGiftsCount: 1,
				hourlyGiftCoins: giftCoins,
				hourlyDiamonds: hostDiamonds,
				hourlyGiftsCount: 1,
				sentGiftCoins: 0,
				sentGiftsCount: 0,
				weeklySentGiftCoins: 0,
				weeklySentGiftsCount: 0,
				dailySentGiftCoins: 0,
				dailySentGiftsCount: 0,
				hourlySentGiftCoins: 0,
				hourlySentGiftsCount: 0,
				isRealUser: true,
				updatedAt: nowIso,
				updatedAtMs: nowMs
			});
		});
	} catch (error) {
		handleBackgroundWriteError(error, OperationType.WRITE, path);
	}
}
async function recordLeaderboardGiftSent(params) {
	if (!auth.currentUser?.uid || isFirestoreQuotaExceeded()) return;
	const senderId = String(params.senderId || auth.currentUser.uid).trim();
	if (!senderId || !VALID_ID_RE.test(senderId)) return;
	const giftCoins = Math.max(1, Math.round(Number(params.giftCoins) || 0));
	const monthKey = toLeaderboardStorageMonthKey(getCurrentMonthKey());
	const weekKey = getCurrentWeekKey();
	const dayKey = getCurrentDayKey();
	const hourKey = getCurrentHourKey();
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	const entryRef = doc(db, "leaderboardMonths", monthKey, "entries", senderId);
	const path = `leaderboardMonths/${monthKey}/entries/${senderId}`;
	try {
		await runSerializedTransactionWithRetry(`lb_${monthKey}_${senderId}`, async (tx) => {
			const snap = await tx.get(entryRef);
			if (snap.exists()) {
				const d = snap.data();
				const isSameWeek = d.weekKey === weekKey;
				const isSameDay = d.dayKey === dayKey;
				const isSameHour = d.hourKey === hourKey;
				tx.update(entryRef, {
					displayName: String(params.senderName || d.displayName || "Alpha Gifter").slice(0, 128),
					avatar: sanitizeAvatarString(params.senderAvatar || d.avatar || ""),
					weekKey,
					dayKey,
					hourKey,
					sentGiftCoins: Number(d.sentGiftCoins || 0) + giftCoins,
					sentGiftsCount: Number(d.sentGiftsCount || 0) + 1,
					weeklySentGiftCoins: (isSameWeek ? Number(d.weeklySentGiftCoins || 0) : 0) + giftCoins,
					weeklySentGiftsCount: (isSameWeek ? Number(d.weeklySentGiftsCount || 0) : 0) + 1,
					dailySentGiftCoins: (isSameDay ? Number(d.dailySentGiftCoins || 0) : 0) + giftCoins,
					dailySentGiftsCount: (isSameDay ? Number(d.dailySentGiftsCount || 0) : 0) + 1,
					hourlySentGiftCoins: (isSameHour ? Number(d.hourlySentGiftCoins || 0) : 0) + giftCoins,
					hourlySentGiftsCount: (isSameHour ? Number(d.hourlySentGiftsCount || 0) : 0) + 1,
					updatedAt: nowIso,
					updatedAtMs: nowMs
				});
			} else tx.set(entryRef, {
				uid: senderId,
				uniqueId: `AM_${senderId.slice(0, 6).toUpperCase()}`,
				displayName: String(params.senderName || "Alpha Gifter").slice(0, 128),
				username: "alpha_gifter",
				avatar: sanitizeAvatarString(params.senderAvatar || ""),
				countryFlag: "🇵🇰",
				level: 0,
				vipTier: 0,
				monthKey,
				weekKey,
				dayKey,
				hourKey,
				receivedGiftCoins: 0,
				receivedDiamonds: 0,
				giftsCount: 0,
				timeSpentMinutes: 0,
				score: 0,
				weeklyGiftCoins: 0,
				weeklyDiamonds: 0,
				weeklyGiftsCount: 0,
				weeklyTimeSpentMinutes: 0,
				weeklyScore: 0,
				dailyGiftCoins: 0,
				dailyDiamonds: 0,
				dailyGiftsCount: 0,
				hourlyGiftCoins: 0,
				hourlyDiamonds: 0,
				hourlyGiftsCount: 0,
				sentGiftCoins: giftCoins,
				sentGiftsCount: 1,
				weeklySentGiftCoins: giftCoins,
				weeklySentGiftsCount: 1,
				dailySentGiftCoins: giftCoins,
				dailySentGiftsCount: 1,
				hourlySentGiftCoins: giftCoins,
				hourlySentGiftsCount: 1,
				isRealUser: true,
				updatedAt: nowIso,
				updatedAtMs: nowMs
			});
		});
	} catch (error) {
		handleBackgroundWriteError(error, OperationType.WRITE, path);
	}
}
async function syncUserTimeSpentToLeaderboard(user, deltaMinutes) {
	const uid = auth.currentUser?.uid;
	if (!uid || !VALID_ID_RE.test(uid) || isFirestoreQuotaExceeded()) return;
	const addMins = Math.max(0, Math.round(Number(deltaMinutes) || 0));
	const monthKey = toLeaderboardStorageMonthKey(getCurrentMonthKey());
	const weekKey = getCurrentWeekKey();
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	const entryRef = doc(db, "leaderboardMonths", monthKey, "entries", uid);
	const path = `leaderboardMonths/${monthKey}/entries/${uid}`;
	try {
		await runSerializedTransactionWithRetry(`lb_${monthKey}_${uid}`, async (tx) => {
			const snap = await tx.get(entryRef);
			if (snap.exists()) {
				const d = snap.data();
				const isSameWeek = d.weekKey === weekKey;
				const coins = Number(d.receivedGiftCoins || 0);
				const diamonds = Number(d.receivedDiamonds || 0);
				const giftsCount = Number(d.giftsCount || 0);
				const nextMins = Math.min(5e4, Number(d.timeSpentMinutes || 0) + addMins);
				const weeklyCoins = isSameWeek ? Number(d.weeklyGiftCoins || 0) : 0;
				const weeklyDiamonds = isSameWeek ? Number(d.weeklyDiamonds || 0) : 0;
				const weeklyCount = isSameWeek ? Number(d.weeklyGiftsCount || 0) : 0;
				const nextWeeklyMins = Math.min(11e3, (isSameWeek ? Number(d.weeklyTimeSpentMinutes || 0) : 0) + addMins);
				tx.update(entryRef, {
					uniqueId: String(user.uniqueId || d.uniqueId || "AM_000001").slice(0, 64),
					displayName: String(user.displayName || d.displayName || "Alpha User").slice(0, 128),
					username: String(user.username || d.username || "alpha").slice(0, 64),
					avatar: sanitizeAvatarString(user.avatar || d.avatar || ""),
					countryFlag: String(user.countryFlag || d.countryFlag || "🇵🇰").slice(0, 16),
					level: Math.max(1, Number(user.level || d.level || 1)),
					vipTier: Math.max(0, Number(user.vipTier || d.vipTier || 0)),
					weekKey,
					receivedGiftCoins: coins,
					receivedDiamonds: diamonds,
					giftsCount,
					timeSpentMinutes: nextMins,
					score: computeLeaderboardScore(coins, nextMins),
					weeklyGiftCoins: weeklyCoins,
					weeklyDiamonds,
					weeklyGiftsCount: weeklyCount,
					weeklyTimeSpentMinutes: nextWeeklyMins,
					weeklyScore: computeLeaderboardScore(weeklyCoins, nextWeeklyMins),
					equippedBadgeIds: Array.isArray(user.equippedBadgeIds) ? user.equippedBadgeIds.slice(0, 3) : Array.isArray(d.equippedBadgeIds) ? d.equippedBadgeIds.slice(0, 3) : [],
					isRealUser: true,
					updatedAt: nowIso,
					updatedAtMs: nowMs
				});
			} else {
				const clampedMins = Math.min(5e4, addMins);
				const clampedWeeklyMins = Math.min(11e3, addMins);
				tx.set(entryRef, {
					uid,
					uniqueId: String(user.uniqueId || "AM_000001").slice(0, 64),
					displayName: String(user.displayName || "Alpha User").slice(0, 128),
					username: String(user.username || "alpha").slice(0, 64),
					avatar: sanitizeAvatarString(user.avatar || ""),
					countryFlag: String(user.countryFlag || "🇵🇰").slice(0, 16),
					level: Math.max(1, Number(user.level || 1)),
					vipTier: Math.max(0, Number(user.vipTier || 0)),
					monthKey,
					weekKey,
					receivedGiftCoins: 0,
					receivedDiamonds: 0,
					giftsCount: 0,
					timeSpentMinutes: clampedMins,
					score: computeLeaderboardScore(0, clampedMins),
					weeklyGiftCoins: 0,
					weeklyDiamonds: 0,
					weeklyGiftsCount: 0,
					weeklyTimeSpentMinutes: clampedWeeklyMins,
					weeklyScore: computeLeaderboardScore(0, clampedWeeklyMins),
					equippedBadgeIds: Array.isArray(user.equippedBadgeIds) ? user.equippedBadgeIds.slice(0, 3) : [],
					isRealUser: true,
					updatedAt: nowIso,
					updatedAtMs: nowMs
				});
			}
		});
	} catch (error) {
		handleBackgroundWriteError(error, OperationType.WRITE, path);
	}
}
/**
* Authoritative Real-Time Global Ranking Engine (Top 100).
* Uses Firestore `leaderboardMonths/{monthKey}/entries` as the SINGLE source of truth
* so EVERY user across Party Rooms, Live Streams, Home, and Profile sees the EXACT SAME
* real-time rankings (#1 to #100) for Hourly, Daily, Weekly, and Monthly (Hosts & Gifters).
*/
function buildMergedLeaderboardList(options) {
	const { firestoreEntries, currentUser, activeUid, allRealUsers = [], monthKey, currentWeekKey, currentDayKey = getCurrentDayKey(), currentHourKey = getCurrentHourKey(), scope, role = "hosts", isCurrentMonth } = options;
	const profileByUid = /* @__PURE__ */ new Map();
	if (Array.isArray(allRealUsers)) {
		for (const u of allRealUsers) if (u?.id) profileByUid.set(u.id, u);
	}
	const resolvedMyUid = String(activeUid || currentUser.id || "").trim();
	if (resolvedMyUid) profileByUid.set(resolvedMyUid, currentUser);
	const byUid = /* @__PURE__ */ new Map();
	if (!isPreResetLeaderboardMonth(monthKey)) for (const fsItem of firestoreEntries || []) {
		if (!fsItem?.uid || fsItem.uid.startsWith("lb_member_")) continue;
		if (Number(fsItem.updatedAtMs || 0) > 0 && Number(fsItem.updatedAtMs || 0) < LEADERBOARD_RESET_EPOCH_MS) continue;
		const prev = byUid.get(fsItem.uid);
		if (!prev || (fsItem.updatedAtMs || 0) >= (prev.updatedAtMs || 0)) {
			const profile = profileByUid.get(fsItem.uid);
			byUid.set(fsItem.uid, {
				...fsItem,
				displayName: profile?.displayName && profile.displayName.trim() || fsItem.displayName || "Alpha User",
				username: profile?.username && profile.username.trim() || fsItem.username || "alpha",
				uniqueId: profile?.uniqueId || fsItem.uniqueId || `AM_${fsItem.uid.slice(0, 6).toUpperCase()}`,
				avatar: sanitizeAvatarString(profile?.avatar || fsItem.avatar || ""),
				countryFlag: profile?.countryFlag || fsItem.countryFlag || "🇵🇰",
				level: typeof profile?.level === "number" ? Math.max(0, profile.level) : Math.max(0, Number(fsItem.level || 0)),
				vipTier: typeof profile?.vipTier === "number" ? Math.max(0, profile.vipTier) : Math.max(0, Number(fsItem.vipTier || 0)),
				equippedBadgeIds: Array.isArray(profile?.equippedBadgeIds) && profile.equippedBadgeIds.length > 0 ? profile.equippedBadgeIds.slice(0, 3) : Array.isArray(fsItem.equippedBadgeIds) ? fsItem.equippedBadgeIds.slice(0, 3) : [],
				isRealUser: true
			});
		}
	}
	const candidates = [];
	for (const entry of byUid.values()) {
		const weeklyActive = !isCurrentMonth || entry.weekKey === currentWeekKey;
		const dailyActive = !isCurrentMonth || entry.dayKey === currentDayKey;
		const hourlyActive = !isCurrentMonth || entry.hourKey === currentHourKey;
		let displayGiftsCoins = 0;
		let displayDiamonds = 0;
		let displayTimeMinutes = 0;
		if (role === "gifters") {
			if (scope === "hourly") displayGiftsCoins = hourlyActive ? Number(entry.hourlySentGiftCoins || 0) : 0;
			else if (scope === "daily") displayGiftsCoins = dailyActive ? Number(entry.dailySentGiftCoins || 0) : 0;
			else if (scope === "weekly") displayGiftsCoins = weeklyActive ? Number(entry.weeklySentGiftCoins || 0) : 0;
			else displayGiftsCoins = Number(entry.sentGiftCoins || 0);
			displayDiamonds = 0;
			displayTimeMinutes = 0;
		} else {
			if (scope === "hourly") {
				displayGiftsCoins = hourlyActive ? Number(entry.hourlyGiftCoins || 0) : 0;
				displayDiamonds = hourlyActive ? Number(entry.hourlyDiamonds || 0) : 0;
			} else if (scope === "daily") {
				displayGiftsCoins = dailyActive ? Number(entry.dailyGiftCoins || 0) : 0;
				displayDiamonds = dailyActive ? Number(entry.dailyDiamonds || 0) : 0;
			} else if (scope === "weekly") {
				displayGiftsCoins = weeklyActive ? Number(entry.weeklyGiftCoins || 0) : 0;
				displayDiamonds = weeklyActive ? Number(entry.weeklyDiamonds || 0) : 0;
			} else {
				displayGiftsCoins = Number(entry.receivedGiftCoins || 0);
				displayDiamonds = Number(entry.receivedDiamonds || 0);
			}
			displayTimeMinutes = scope === "weekly" ? weeklyActive ? Number(entry.weeklyTimeSpentMinutes || 0) : 0 : scope === "global" ? Number(entry.timeSpentMinutes || 0) : 0;
		}
		if (displayGiftsCoins <= 0) continue;
		candidates.push({
			...entry,
			rank: 0,
			displayGiftsCoins,
			displayDiamonds,
			displayTimeMinutes,
			displayScore: displayGiftsCoins
		});
	}
	candidates.sort((a, b) => {
		if (b.displayGiftsCoins !== a.displayGiftsCoins) return b.displayGiftsCoins - a.displayGiftsCoins;
		if (b.displayDiamonds !== a.displayDiamonds) return b.displayDiamonds - a.displayDiamonds;
		if ((a.updatedAtMs || 0) !== (b.updatedAtMs || 0)) return (a.updatedAtMs || 0) - (b.updatedAtMs || 0);
		return a.uid.localeCompare(b.uid);
	});
	const top100 = candidates.slice(0, 100);
	let myRank = null;
	let myEntry = null;
	const ranked = top100.map((entry, idx) => {
		const withRank = {
			...entry,
			rank: idx + 1
		};
		if (resolvedMyUid && (entry.uid === resolvedMyUid || entry.uid === currentUser.id)) {
			myRank = idx + 1;
			myEntry = withRank;
		}
		return withRank;
	});
	if (!myEntry && isCurrentMonth && resolvedMyUid) {
		const fullIdx = candidates.findIndex((e) => e.uid === resolvedMyUid || e.uid === currentUser.id);
		if (fullIdx >= 0) {
			myRank = fullIdx + 1;
			myEntry = {
				...candidates[fullIdx],
				rank: fullIdx + 1
			};
		} else myEntry = {
			uid: resolvedMyUid,
			uniqueId: currentUser.uniqueId || `AM_${resolvedMyUid.slice(0, 6).toUpperCase()}`,
			displayName: currentUser.displayName || "You",
			username: currentUser.username || "you",
			avatar: sanitizeAvatarString(currentUser.avatar || ""),
			countryFlag: currentUser.countryFlag || "🇵🇰",
			level: Number(currentUser.level || 0),
			vipTier: Number(currentUser.vipTier || 0),
			monthKey,
			weekKey: currentWeekKey,
			dayKey: currentDayKey,
			hourKey: currentHourKey,
			receivedGiftCoins: 0,
			receivedDiamonds: 0,
			giftsCount: 0,
			timeSpentMinutes: 0,
			score: 0,
			weeklyGiftCoins: 0,
			weeklyDiamonds: 0,
			weeklyGiftsCount: 0,
			weeklyTimeSpentMinutes: 0,
			weeklyScore: 0,
			dailyGiftCoins: 0,
			dailyDiamonds: 0,
			dailyGiftsCount: 0,
			hourlyGiftCoins: 0,
			hourlyDiamonds: 0,
			hourlyGiftsCount: 0,
			sentGiftCoins: 0,
			sentGiftsCount: 0,
			weeklySentGiftCoins: 0,
			weeklySentGiftsCount: 0,
			dailySentGiftCoins: 0,
			dailySentGiftsCount: 0,
			hourlySentGiftCoins: 0,
			hourlySentGiftsCount: 0,
			equippedBadgeIds: Array.isArray(currentUser.equippedBadgeIds) ? currentUser.equippedBadgeIds.slice(0, 3) : [],
			isRealUser: true,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
			updatedAtMs: 0,
			rank: 0,
			displayGiftsCoins: 0,
			displayDiamonds: 0,
			displayTimeMinutes: 0,
			displayScore: 0
		};
	}
	return {
		ranked,
		totalUsers: ranked.length,
		myRank,
		myEntry
	};
}
export { syncUserTimeSpentToLeaderboard as C, subscribeToMonthlyLeaderboard as S, getCurrentWeekKey as _, fetchMonthlyLeaderboardOnce as a, loadLocalLeaderboardOverrides as b, formatMonthLabel as c, getCountdownUntilHourReset as d, getCountdownUntilMonthReset as f, getCurrentMonthKey as g, getCurrentHourKey as h, buildMergedLeaderboardList as i, formatWeekLabel as l, getCurrentDayKey as m, applyLocalLeaderboardGift as n, formatDayLabel as o, getCountdownUntilWeekReset as p, applyLocalLeaderboardTime as r, formatHourLabel as s, LEADERBOARD_RESET_EPOCH_MS as t, getCountdownUntilDayReset as u, getPreviousMonthKey as v, toLeaderboardStorageMonthKey as w, pruneExpiredLocalLeaderboardMonths as x, leaderboardService_exports as y };
