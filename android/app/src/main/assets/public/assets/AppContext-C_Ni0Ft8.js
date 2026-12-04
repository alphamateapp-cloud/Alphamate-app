const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vendor-agora-s_PzoQ8w.js","assets/rolldown-runtime-DQp2zzRu.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { ar as require_react } from "./vendor-icons-MMNcn8JO.js";
import { t as smartNetworkService } from "./smartNetworkService-DeSlzr5_.js";
import { $ as doc, B as orderBy, I as getDocs, J as where, K as setDoc, L as limit, M as deleteDoc, N as getDoc, Q as collection, W as query, X as arrayRemove, Y as writeBatch, Z as arrayUnion, _ as onIdTokenChanged, g as onAuthStateChanged, i as uploadBytes, it as serverTimestamp, j as addDoc, n as getStorage, nt as increment, o as httpsCallable, q as updateDoc, r as ref, t as getDownloadURL, z as onSnapshot } from "./vendor-firebase-C0sFCUbC.js";
import { $ as isFirebaseUserVerified, $t as transferAgencyCoinsAtomicInFirestore, A as checkUsernameAvailabilityFirestore, An as sanitizeAvatarString, At as subscribeToAgencyHostMembers, B as fetchLiveStreamFromServer, Bt as subscribeToLiveStreams, Cn as parseAdminModerationState, Ct as signInWithGoogle, Dn as resolveUserGreenTickVerified, Dt as submitHostAgencyRequestToFirestore, E as adminAllocateAgencyCoinsInFirestore, En as resolveUserBlueTickVerified, F as deleteLiveStreamFromFirestore, Ft as subscribeToApprovedAgencies, G as getCanonicalPartyRoomId, H as findRealUserInFirestore, I as deletePartyRoomFromFirestore, J as handleFirestoreError, Jt as subscribeToUserWalletTransactions, K as getUserProfileFromFirestore, Kt as subscribeToUserNotifications, L as exchangeDiamondsToCoinsFirestore, Lt as subscribeToGiftTransactions, M as clearFirestoreQuotaExceeded, Mt as subscribeToAgencyTransactions, N as consumeGoogleRedirectResult, Nt as subscribeToAllAgencyApplications, O as adminReviewAgencyApplicationInFirestore, On as subscribeToUserAdminActionCollections, Ot as submitPermanentDeletionRequestFirestore, P as db, Pt as subscribeToAllHostAgencyRequests, Q as isDiscoveryCardExpired, R as executeSixtyFortyGiftTransaction, S as HOST_LEFT_AUTO_CLOSE_MS, Sn as mergeAndDeduplicateNotifications, St as signInWithFirebaseCustomToken, Tt as submitAgencyApplicationToFirestore, U as functions, Ut as subscribeToMyHostAgencyRequests, V as fetchPartyRoomFromServer, Vt as subscribeToMyAgencyApplications, Wt as subscribeToPartyRooms, X as hasFirebasePasswordProvider, Xt as syncPartyRoomToFirestore, Y as handleSnapshotListenerError, Yt as syncLiveStreamToFirestore, Z as hydrateFirebaseUserOnDefaultAuth, Zt as syncUserProfileToFirestore, _ as pruneExpiredLocalLeaderboardMonths, _n as resolveCanonicalAgencyBalance, _t as sendFirestoreNotification, an as updateUserNotificationPreferencesFirestore, at as linkOrSetUserPassword, bt as serializeFirebaseUserBlob, cn as calculateGiftProgression, ct as markFirestoreNotificationRead, dt as recoverAccountLifecycleFirestore, en as updateApprovedAgencySettingsInFirestore, et as isFirestoreQuotaExceeded, fn as getLevelProgressStats, ft as recoverFirestoreNetwork, g as loadLocalLeaderboardOverrides, gn as buildIdempotentTxId, gt as reviewHostAgencyRequestInFirestore, h as getPreviousMonthKey, ht as resendVerificationEmail, i as fetchMonthlyLeaderboardOnce, in as updatePartyRoomSeat, j as clearDefaultAuthCurrentUser, jt as subscribeToAgencyOwnerHostRequests, k as auth, lt as notifyFirestoreQuotaExceeded, m as getCurrentWeekKey, mt as reloadCurrentFirebaseUser, n as applyLocalLeaderboardTime, nn as updatePartyRoomFields, nt as isLegacyErrorCardId, ot as logoutUser, p as getCurrentMonthKey, pt as registerWithEmail, q as handleBackgroundWriteError, qt as subscribeToUserProfile, r as buildMergedLeaderboardList, st as markAllFirestoreNotificationsRead, t as applyLocalLeaderboardGift, tt as isFirestoreQuotaExceededError, un as getEffectiveCoinsSpent, ut as purgeStaleHostCardsInFirestore, v as subscribeToMonthlyLeaderboard, vn as buildProfileTransitionNotifications, w as OperationType, wn as parseFirestoreTimestampMs, wt as submitAccountDeactivationFirestore, xn as markAdminActionItemRead, xt as signInWithEmail, y as syncUserTimeSpentToLeaderboard, z as fetchBroadcastRecipientIds } from "./leaderboardService-C8-V9OA5.js";
import { a as __vitePreload, i as PushNotifications, l as registerPlugin, o as Capacitor, s as CapacitorHttp } from "./vendor-capacitor-BGfyiHk1.js";
import { r as require_jsx_runtime } from "./vendor-motion-atvQFIgH.js";
// src/utils/imageHd.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/**
* Adaptive High-Definition & WebP/AVIF Image Utility for Alpha Mate.
* - Automatically negotiates WebP/AVIF where supported.
* - Adapts dimensions and compression quality using SmartNetworkService (real RTT/throughput/packet-loss).
* - Provides compressed thumbnail generation for cards, avatars, and lists.
* - Guarantees an empty string ("") is never passed to an <img>, <video>, or <audio> src/poster attribute.
*/
var cachedSupportsWebp = null;
function supportsWebP() {
	if (cachedSupportsWebp !== null) return cachedSupportsWebp;
	if (typeof document === "undefined") {
		cachedSupportsWebp = true;
		return true;
	}
	try {
		const canvas = document.createElement("canvas");
		if (canvas.getContext && canvas.getContext("2d")) {
			cachedSupportsWebp = canvas.toDataURL("image/webp").startsWith("data:image/webp");
			return cachedSupportsWebp;
		}
	} catch {}
	cachedSupportsWebp = true;
	return true;
}
var DEFAULT_AVATAR_URL = "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png";
/**
* Returns a trimmed, non-empty image/media URL or the provided fallback (or undefined).
*/
function safeImageSrc(url, fallback) {
	if (typeof url === "string") {
		const trimmed = url.trim();
		if (trimmed.length > 0) return trimmed;
	}
	if (typeof fallback === "string") {
		const trimmedFallback = fallback.trim();
		if (trimmedFallback.length > 0) return trimmedFallback;
	}
}
function rewriteCdnImageUrl(clean, targetWidth, quality) {
	if (clean.includes("images.unsplash.com")) try {
		const parsed = new URL(clean);
		parsed.searchParams.set("auto", "format");
		parsed.searchParams.set("fit", "crop");
		parsed.searchParams.set("w", String(targetWidth));
		parsed.searchParams.set("q", String(quality));
		if (supportsWebP() && !parsed.searchParams.has("fm")) parsed.searchParams.set("fm", "webp");
		return parsed.toString();
	} catch {
		return clean;
	}
	if (clean.includes("res.cloudinary.com") && clean.includes("/upload/") && !clean.includes("f_auto")) return clean.replace("/upload/", `/upload/f_auto,q_${quality},w_${targetWidth},c_limit/`);
	if (clean.includes("googleusercontent.com") && /=s\d+/i.test(clean)) {
		const avatarCap = Math.min(targetWidth, 256);
		return clean.replace(/=s\d+(-c)?/i, `=s${avatarCap}$1`);
	}
	if (supportsWebP()) {
		if (clean === "/alpha-mate-logo-emblem.png") return "/alpha-mate-logo-emblem.webp";
		if (clean === "/alpha-mate-logo-full.png") return "/alpha-mate-logo-full.webp";
	}
	return clean;
}
function getHdImageUrl(url, fallback) {
	const clean = safeImageSrc(url, fallback);
	if (!clean) return void 0;
	const policy = smartNetworkService.getPolicy();
	return rewriteCdnImageUrl(clean, policy.imageMaxWidth, policy.imageQuality);
}
/**
* Returns a compressed, network-adaptive thumbnail URL for list items, avatars, and grid cards.
*/
function getThumbnailImageUrl(url, fallback, maxWidthOverride) {
	const clean = safeImageSrc(url, fallback);
	if (!clean) return void 0;
	const policy = smartNetworkService.getPolicy();
	return rewriteCdnImageUrl(clean, maxWidthOverride ? Math.min(maxWidthOverride, policy.thumbnailWidth) : policy.thumbnailWidth, policy.thumbnailQuality);
}
// src/data/alphaMateAnimatedGifts.ts
/**
* Alpha Mate Official Animated Gift Catalog (10 existing + 18 added gifts) (Source of Truth: gift_manifest.json / gift_price_list.csv).
* - PNG files are used exclusively as static Gift Box thumbnails (`thumbnailUrl` / `previewImageUrl`).
* - WEBM files are used as the full-screen moving animations when sent in Live & Party rooms.
* - Configured with `displayMode: 'semi_transparent'`, `opacity: 82`, `edgeFeather: true`,
*   `position: 'fullscreen'`, and `loop: false` so room seats & background stay visible with soft
*   blurred/dissolved edges and zero rectangular borders.
* - All durations & stream specs are verified via ffprobe against the deployed public assets.
*/
var PACK_CREATED_AT_ISO = "2026-11-24T06:00:00.000Z";
var PACK_CREATED_AT_MS = 17954136e5;
var ALPHA_MATE_10_GIFT_SEEDS = [
	{
		id: "gift_6337",
		name: "Stardust Heart",
		coins: 3e3,
		packTier: "Small",
		category: "Romantic",
		icon: "💖",
		description: "Shimmering stardust heart burst with semi-transparent soft-edge blending.",
		animationType: "heart",
		priority: 10,
		webmPath: "/assets/aistudio/stardust_heart_421f2759.webm",
		pngPath: "/assets/aistudio/stardust_heart_caf19caf.png",
		durationSec: 9.5,
		durationMs: 9498,
		width: 480,
		height: 848,
		fps: 25,
		hasAudio: true,
		audioCodec: "vorbis",
		fileSizeBytes: 1150375
	},
	{
		id: "gift_6383",
		name: "Love You Letter",
		coins: 3e3,
		packTier: "Small",
		category: "Romantic",
		icon: "💌",
		description: "Floating golden love letter reveal with soft edge-blurred room overlay.",
		animationType: "heart",
		priority: 11,
		webmPath: "/assets/aistudio/love_you_letter_7e9a1d92.webm",
		pngPath: "/assets/aistudio/love_you_letter_45223e2c.png",
		durationSec: 6.03,
		durationMs: 6033,
		width: 480,
		height: 848,
		fps: 30,
		hasAudio: false,
		audioCodec: null,
		fileSizeBytes: 263201
	},
	{
		id: "gift_5645",
		name: "Twin Moon Candles",
		coins: 5e3,
		packTier: "Small",
		category: "Romantic",
		icon: "🕯️",
		description: "Twin moonlit candles glowing gently across the live party room.",
		animationType: "sparkle",
		priority: 12,
		webmPath: "/assets/aistudio/twin_moon_candles_7cbda702.webm",
		pngPath: "/assets/aistudio/twin_moon_candles_42e2e705.png",
		durationSec: 10.01,
		durationMs: 10009,
		width: 480,
		height: 848,
		fps: 24,
		hasAudio: true,
		audioCodec: "vorbis",
		fileSizeBytes: 463932
	},
	{
		id: "gift_6367",
		name: "Sunset Promise",
		coins: 5e3,
		packTier: "Small",
		category: "Romantic",
		icon: "🌅",
		description: "Golden sunset horizon promise with seamless semi-transparent edges.",
		animationType: "heart",
		priority: 13,
		webmPath: "/assets/aistudio/sunset_promise_a3d1bfb8.webm",
		pngPath: "/assets/aistudio/sunset_promise_d18a08d3.png",
		durationSec: 10.17,
		durationMs: 10172,
		width: 720,
		height: 1280,
		fps: 30,
		hasAudio: true,
		audioCodec: "vorbis",
		fileSizeBytes: 907010
	},
	{
		id: "gift_6334",
		name: "Divine Touch",
		coins: 8e3,
		packTier: "Medium",
		category: "VIP & Special",
		icon: "✨",
		description: "Celestial divine touch aura illuminating the live stage.",
		animationType: "sparkle",
		priority: 14,
		webmPath: "/assets/aistudio/divine_touch_5b6e53b3.webm",
		pngPath: "/assets/aistudio/divine_touch_f9f773d6.png",
		durationSec: 6.06,
		durationMs: 6062,
		width: 480,
		height: 848,
		fps: 24,
		hasAudio: true,
		audioCodec: "vorbis",
		fileSizeBytes: 313785
	},
	{
		id: "gift_5648",
		name: "Eternal Flame Heart",
		coins: 1e4,
		packTier: "Medium",
		category: "VIP & Special",
		icon: "🔥",
		description: "Blazing eternal flame heart with full-screen edge-feathered glow.",
		animationType: "heart",
		priority: 15,
		webmPath: "/assets/aistudio/eternal_flame_heart_24b518e9.webm",
		pngPath: "/assets/aistudio/eternal_flame_heart_eab57ee7.png",
		durationSec: 6.02,
		durationMs: 6015,
		width: 480,
		height: 848,
		fps: 24,
		hasAudio: true,
		audioCodec: "vorbis",
		fileSizeBytes: 339425
	},
	{
		id: "gift_6347",
		name: "Royal Proposal",
		coins: 15e3,
		packTier: "Large",
		category: "Luxury",
		icon: "💍",
		description: "Grand royal proposal spectacle merging seamlessly into the live room.",
		animationType: "ring",
		priority: 16,
		webmPath: "/assets/aistudio/royal_proposal_5e20f862.webm",
		pngPath: "/assets/aistudio/royal_proposal_95e30b36.png",
		durationSec: 6.11,
		durationMs: 6108,
		width: 480,
		height: 848,
		fps: 24,
		hasAudio: true,
		audioCodec: "vorbis",
		fileSizeBytes: 268036
	},
	{
		id: "gift_6373",
		name: "White Tiger",
		coins: 15e3,
		packTier: "Large",
		category: "Luxury",
		icon: "🐅",
		description: "Majestic white tiger entrance leaping across the semi-transparent stage.",
		animationType: "dragon",
		priority: 17,
		webmPath: "/assets/aistudio/white_tiger_e7b4022b.webm",
		pngPath: "/assets/aistudio/white_tiger_d7c0e46d.png",
		durationSec: 8.57,
		durationMs: 8570,
		width: 480,
		height: 848,
		fps: 30,
		hasAudio: true,
		audioCodec: "vorbis",
		fileSizeBytes: 483190
	},
	{
		id: "gift_5848",
		name: "Mountain Wolf",
		coins: 15e3,
		packTier: "Large",
		category: "Luxury",
		icon: "🐺",
		description: "Alpha mountain wolf spirit howling across the live room.",
		animationType: "dragon",
		priority: 18,
		webmPath: "/assets/aistudio/mountain_wolf_6563afd7.webm",
		pngPath: "/assets/aistudio/mountain_wolf_7a12f7ce.png",
		durationSec: 10.15,
		durationMs: 10149,
		width: 720,
		height: 1280,
		fps: 30,
		hasAudio: true,
		audioCodec: "vorbis",
		fileSizeBytes: 700473
	},
	{
		id: "gift_6354",
		name: "Celebration Airship",
		coins: 2e4,
		packTier: "Large",
		category: "Luxury",
		icon: "🎈",
		description: "Royal celebration airship soaring across the entire room with festive lights.",
		animationType: "rocket",
		priority: 19,
		webmPath: "/assets/aistudio/celebration_airship_fca57eba.webm",
		pngPath: "/assets/aistudio/celebration_airship_6161978b.png",
		durationSec: 10.01,
		durationMs: 10009,
		width: 480,
		height: 848,
		fps: 24,
		hasAudio: true,
		audioCodec: "vorbis",
		fileSizeBytes: 626218
	},
	{
		id: "gift_alpha_11562",
		name: "Phoenix Ascension",
		coins: 1e4,
		packTier: "Large",
		category: "VIP & Special",
		icon: "🔥",
		description: "A majestic phoenix rising in golden flames.",
		animationType: "dragon",
		priority: 20,
		webmPath: "/assets/gifts/alphamate_18/11562.webm",
		pngPath: "/assets/gifts/alphamate_18/11562.png",
		durationSec: 11.24,
		durationMs: 11244,
		width: 720,
		height: 1280,
		fps: 30,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 3669822
	},
	{
		id: "gift_alpha_10653",
		name: "Ice Dragon",
		coins: 1e4,
		packTier: "Large",
		category: "Luxury",
		icon: "🐉",
		description: "An icy dragon emerges through a frozen ocean.",
		animationType: "dragon",
		priority: 21,
		webmPath: "/assets/gifts/alphamate_18/10653.webm",
		pngPath: "/assets/gifts/alphamate_18/10653.png",
		durationSec: 10.09,
		durationMs: 10089,
		width: 720,
		height: 1280,
		fps: 30,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 10573860
	},
	{
		id: "gift_alpha_10648",
		name: "Royal Lion",
		coins: 1e4,
		packTier: "Large",
		category: "Luxury",
		icon: "🦁",
		description: "A powerful royal lion entrance.",
		animationType: "crown",
		priority: 22,
		webmPath: "/assets/gifts/alphamate_18/10648.webm",
		pngPath: "/assets/gifts/alphamate_18/10648.png",
		durationSec: 10.12,
		durationMs: 10120,
		width: 720,
		height: 1280,
		fps: 24,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 14991999
	},
	{
		id: "gift_alpha_10622",
		name: "Unicorn Princess",
		coins: 1e4,
		packTier: "Large",
		category: "Fantasy",
		icon: "🦄",
		description: "A magical unicorn and princess fantasy scene.",
		animationType: "sparkle",
		priority: 23,
		webmPath: "/assets/gifts/alphamate_18/10622.webm",
		pngPath: "/assets/gifts/alphamate_18/10622.png",
		durationSec: 5.85,
		durationMs: 5853,
		width: 720,
		height: 1280,
		fps: 60,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 8278496
	},
	{
		id: "gift_alpha_10592",
		name: "Blue Yeti",
		coins: 1e4,
		packTier: "Large",
		category: "Cute",
		icon: "🧸",
		description: "A cute blue yeti character gift.",
		animationType: "sparkle",
		priority: 24,
		webmPath: "/assets/gifts/alphamate_18/10592.webm",
		pngPath: "/assets/gifts/alphamate_18/10592.png",
		durationSec: 10.06,
		durationMs: 10057,
		width: 720,
		height: 1280,
		fps: 24,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 1309038
	},
	{
		id: "gift_alpha_10586",
		name: "Teddy Bear",
		coins: 1e4,
		packTier: "Large",
		category: "Cute",
		icon: "🧸",
		description: "A sweet teddy bear surprise.",
		animationType: "heart",
		priority: 25,
		webmPath: "/assets/gifts/alphamate_18/10586.webm",
		pngPath: "/assets/gifts/alphamate_18/10586.png",
		durationSec: 9.92,
		durationMs: 9924,
		width: 720,
		height: 1280,
		fps: 30,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 1756901
	},
	{
		id: "gift_alpha_10577",
		name: "Rainbow Unicorn",
		coins: 1e4,
		packTier: "Large",
		category: "Fantasy",
		icon: "🌈",
		description: "A colorful rainbow unicorn celebration.",
		animationType: "sparkle",
		priority: 26,
		webmPath: "/assets/gifts/alphamate_18/10577.webm",
		pngPath: "/assets/gifts/alphamate_18/10577.png",
		durationSec: 5.67,
		durationMs: 5667,
		width: 720,
		height: 1280,
		fps: 24,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 6254142
	},
	{
		id: "gift_alpha_10583",
		name: "Warrior Guardian",
		coins: 1e4,
		packTier: "Large",
		category: "Luxury",
		icon: "🛡️",
		description: "A powerful armored guardian appears.",
		animationType: "dragon",
		priority: 27,
		webmPath: "/assets/gifts/alphamate_18/10583.webm",
		pngPath: "/assets/gifts/alphamate_18/10583.png",
		durationSec: 3.1,
		durationMs: 3100,
		width: 720,
		height: 1280,
		fps: 30,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 1327530
	},
	{
		id: "gift_alpha_10604",
		name: "Golden Tiger",
		coins: 1e4,
		packTier: "Large",
		category: "Luxury",
		icon: "🐅",
		description: "A golden tiger makes a grand entrance.",
		animationType: "dragon",
		priority: 28,
		webmPath: "/assets/gifts/alphamate_18/10604.webm",
		pngPath: "/assets/gifts/alphamate_18/10604.png",
		durationSec: 10.07,
		durationMs: 10066,
		width: 720,
		height: 1280,
		fps: 30,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 6399702
	},
	{
		id: "gift_alpha_10615",
		name: "Lightning Whale",
		coins: 1e4,
		packTier: "Large",
		category: "Fantasy",
		icon: "🐋",
		description: "A whale leaps through a dramatic lightning sky.",
		animationType: "rocket",
		priority: 29,
		webmPath: "/assets/gifts/alphamate_18/10615.webm",
		pngPath: "/assets/gifts/alphamate_18/10615.png",
		durationSec: 12.11,
		durationMs: 12107,
		width: 720,
		height: 1280,
		fps: 30,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 5681100
	},
	{
		id: "gift_alpha_9649",
		name: "Love Fountain",
		coins: 1e4,
		packTier: "Large",
		category: "Romantic",
		icon: "💖",
		description: "A glowing romantic heart fountain.",
		animationType: "heart",
		priority: 30,
		webmPath: "/assets/gifts/alphamate_18/9649.webm",
		pngPath: "/assets/gifts/alphamate_18/9649.png",
		durationSec: 11.32,
		durationMs: 11317,
		width: 720,
		height: 1280,
		fps: 25,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 10120327
	},
	{
		id: "gift_alpha_9643",
		name: "Diamond Proposal",
		coins: 1e4,
		packTier: "Large",
		category: "Romantic",
		icon: "💍",
		description: "A sparkling diamond proposal animation.",
		animationType: "ring",
		priority: 31,
		webmPath: "/assets/gifts/alphamate_18/9643.webm",
		pngPath: "/assets/gifts/alphamate_18/9643.png",
		durationSec: 6.04,
		durationMs: 6045,
		width: 720,
		height: 1280,
		fps: 24,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 2838176
	},
	{
		id: "gift_alpha_9646",
		name: "Royal Peacock",
		coins: 1e4,
		packTier: "Large",
		category: "Luxury",
		icon: "🦚",
		description: "A majestic peacock spreads its colorful feathers.",
		animationType: "crown",
		priority: 32,
		webmPath: "/assets/gifts/alphamate_18/9646.webm",
		pngPath: "/assets/gifts/alphamate_18/9646.png",
		durationSec: 10.03,
		durationMs: 10034,
		width: 720,
		height: 1280,
		fps: 24,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 5658379
	},
	{
		id: "gift_alpha_9640",
		name: "Royal Purple Car",
		coins: 1e4,
		packTier: "Large",
		category: "Luxury",
		icon: "🚘",
		description: "A luxury purple sports car reveal.",
		animationType: "car",
		priority: 33,
		webmPath: "/assets/gifts/alphamate_18/9640.webm",
		pngPath: "/assets/gifts/alphamate_18/9640.png",
		durationSec: 10.03,
		durationMs: 10034,
		width: 720,
		height: 1280,
		fps: 24,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 3140066
	},
	{
		id: "gift_alpha_9655",
		name: "Royal Helicopter",
		coins: 1e4,
		packTier: "Large",
		category: "Luxury",
		icon: "🚁",
		description: "A luxury helicopter entrance.",
		animationType: "rocket",
		priority: 34,
		webmPath: "/assets/gifts/alphamate_18/9655.webm",
		pngPath: "/assets/gifts/alphamate_18/9655.png",
		durationSec: 10.03,
		durationMs: 10034,
		width: 720,
		height: 1280,
		fps: 24,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 4260061
	},
	{
		id: "gift_alpha_9652",
		name: "Golden Couple Dance",
		coins: 1e4,
		packTier: "Large",
		category: "Romantic",
		icon: "💃",
		description: "A golden couple performs an elegant dance.",
		animationType: "heart",
		priority: 35,
		webmPath: "/assets/gifts/alphamate_18/9652.webm",
		pngPath: "/assets/gifts/alphamate_18/9652.png",
		durationSec: 6.12,
		durationMs: 6116,
		width: 720,
		height: 1280,
		fps: 25,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 2455232
	},
	{
		id: "gift_alpha_9658",
		name: "Neon Dance Duo",
		coins: 1e4,
		packTier: "Large",
		category: "Party",
		icon: "✨",
		description: "A glowing neon dance duo performance.",
		animationType: "sparkle",
		priority: 36,
		webmPath: "/assets/gifts/alphamate_18/9658.webm",
		pngPath: "/assets/gifts/alphamate_18/9658.png",
		durationSec: 5.25,
		durationMs: 5255,
		width: 720,
		height: 1280,
		fps: 20,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 3498771
	},
	{
		id: "gift_alpha_10580",
		name: "Fantasy Battle Stage",
		coins: 1e4,
		packTier: "Large",
		category: "Gaming",
		icon: "⚔️",
		description: "A dramatic fantasy battle stage animation.",
		animationType: "dragon",
		priority: 37,
		webmPath: "/assets/gifts/alphamate_18/10580.webm",
		pngPath: "/assets/gifts/alphamate_18/10580.png",
		durationSec: 13.69,
		durationMs: 13685,
		width: 720,
		height: 1280,
		fps: 30,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0)",
		fileSizeBytes: 4049530
	}
];
function computeTierFromCoins(coins) {
	if (coins >= 2e4) return "mythic";
	if (coins >= 5e3) return "legendary";
	if (coins >= 1e3) return "epic";
	if (coins >= 100) return "rare";
	return "common";
}
var ALPHA_MATE_10_ANIMATED_GIFTS = ALPHA_MATE_10_GIFT_SEEDS.map((seed) => ({
	id: seed.id,
	schemaVersion: 2,
	giftKind: "animated",
	name: seed.name,
	description: seed.description,
	category: seed.category,
	coins: seed.coins,
	tier: computeTierFromCoins(seed.coins),
	icon: seed.icon,
	thumbnailUrl: seed.pngPath,
	previewImageUrl: seed.pngPath,
	originalFileUrl: seed.webmPath,
	optimizedFileUrl: seed.webmPath,
	animationUrl: seed.webmPath,
	format: "webm",
	animationType: seed.animationType,
	displayMode: "semi_transparent",
	transparencyStatus: "opaque_no_alpha",
	opacity: 82,
	durationMs: seed.durationMs,
	loop: false,
	playbackSpeed: 1,
	position: "fullscreen",
	scale: 1,
	priority: seed.priority,
	enableParticles: true,
	enableSound: true,
	edgeFeather: true,
	blendMode: "normal",
	status: "published",
	isActive: true,
	show: true,
	conversionStatus: "not_needed",
	conversionMessage: `Alpha Mate Official Animated Gift Catalog (${seed.packTier} Tier • ${seed.codec || "vp8"} WebM ${seed.width}x${seed.height} @ ${seed.fps}fps, ${seed.durationSec}s) — Semi-Transparent Soft-Edge Merge enabled.`,
	analysis: {
		format: "webm",
		container: "matroska,webm",
		codec: seed.codec || "vp8",
		pixFmt: "yuv420p",
		width: seed.width,
		height: seed.height,
		fps: seed.fps,
		durationSec: seed.durationSec,
		fileSizeBytes: seed.fileSizeBytes,
		hasAlpha: false,
		hasAudio: seed.hasAudio,
		audioCodec: seed.audioCodec,
		transparencyStatus: "opaque_no_alpha",
		recommendedMode: "semi_transparent",
		androidWebViewCompatible: true,
		warnings: []
	},
	isTestGift: false,
	createdAt: PACK_CREATED_AT_ISO,
	createdAtMs: PACK_CREATED_AT_MS + seed.priority * 1e3,
	updatedAt: PACK_CREATED_AT_ISO,
	updatedAtMs: PACK_CREATED_AT_MS + seed.priority * 1e3,
	createdBy: "alpha_mate_official_animated_gift_pack",
	sourceCollection: "default",
	needsSchemaSync: true
}));
var ALPHA_MATE_10_GIFT_BY_ID = new Map(ALPHA_MATE_10_ANIMATED_GIFTS.map((gift) => [gift.id, gift]));
// src/services/giftAnimationEngine.ts
var OFFICIAL_ADMIN_EMAIL = "alphamateapp@gmail.com";
var alphaMate10SyncAttemptedForUid = null;
var alphaMate10SyncInFlight = false;
var UNIFIED_GIFTS_COLLECTION = "gifts";
var LEGACY_ADVANCED_GIFTS_COLLECTION = "advancedGifts";
var VALID_ANIMATION_TYPES = [
	"sparkle",
	"heart",
	"car",
	"rocket",
	"crown",
	"dragon",
	"yacht",
	"ring"
];
var FORMAT_ALIASES = {
	svga: "svga",
	"video/svga": "svga",
	"application/svga": "svga",
	webm: "webm",
	"video/webm": "webm",
	mp4: "mp4",
	"video/mp4": "mp4",
	mov: "mov",
	"video/quicktime": "mov",
	svg: "svg",
	"image/svg+xml": "svg",
	gif: "gif",
	"image/gif": "gif"
};
function isHttpOrAssetUrl(value) {
	if (typeof value !== "string") return false;
	const trimmed = value.trim();
	if (!trimmed) return false;
	if (/^[a-zA-Z]:[\\/]/.test(trimmed) || trimmed.startsWith("file://") || trimmed.startsWith("/Users/") || trimmed.startsWith("/home/") || trimmed.startsWith("/var/") || trimmed.startsWith("/tmp/")) return false;
	return trimmed.startsWith("https://") || trimmed.startsWith("http://") || trimmed.startsWith("/") || trimmed.startsWith("data:image/");
}
/**
* Normalizes deployed `/assets/aistudio/...` URLs:
* - For runtime playback & IndexedDB pre-caching, resolves same-origin `/assets/aistudio/...`
*   so switching between dev/preview/production domains never causes CORS errors.
*/
function normalizeDeployedAssetRuntimeUrl(url) {
	if (!url) return "";
	const match = url.match(/^https?:\/\/[^/]+(\/assets\/aistudio\/.+)$/i);
	if (match && match[1]) return match[1];
	return url;
}
/**
* Resolves a relative deployed `/assets/...` path to a full public HTTPS URL when persisting
* to Firestore from an HTTPS deployment. Never returns local computer paths.
*/
function toFirestorePublicAssetUrl(url, preferAbsoluteHttps = false) {
	const trimmed = String(url || "").trim();
	if (!trimmed || !isHttpOrAssetUrl(trimmed)) return "";
	if (preferAbsoluteHttps && trimmed.startsWith("/") && typeof window !== "undefined" && typeof window.location?.origin === "string" && /^https:\/\//i.test(window.location.origin)) return `${window.location.origin}${trimmed}`.slice(0, 2048);
	return trimmed.slice(0, 2048);
}
function isStaticRasterImageUrl(url) {
	let clean = url;
	try {
		clean = decodeURIComponent(url.split("?")[0] || url).toLowerCase();
	} catch {
		clean = (url.split("?")[0] || url).toLowerCase();
	}
	return /\.(png|jpe?g|webp|bmp|ico|avif)$/.test(clean) || url.startsWith("data:image/png") || url.startsWith("data:image/jpeg") || url.startsWith("data:image/webp");
}
function inferAnimationFormatFromUrl(url) {
	if (!url) return void 0;
	let decoded = url;
	try {
		decoded = decodeURIComponent(url);
	} catch {
		decoded = url;
	}
	const cleanPath = decoded.split("?")[0].toLowerCase();
	if (cleanPath.endsWith(".webm") || cleanPath.includes(".webm/")) return "webm";
	if (cleanPath.endsWith(".svga") || cleanPath.includes(".svga/")) return "svga";
	if (cleanPath.endsWith(".mp4") || cleanPath.includes(".mp4/")) return "mp4";
	if (cleanPath.endsWith(".mov") || cleanPath.includes(".mov/")) return "mov";
	if (cleanPath.endsWith(".gif") || cleanPath.includes(".gif/")) return "gif";
	if (cleanPath.endsWith(".svg") || cleanPath.includes(".svg/")) return "svg";
}
function pickFirstValidUrl(candidates, excludeStaticImages = false) {
	for (const candidate of candidates) {
		if (!isHttpOrAssetUrl(candidate)) continue;
		const trimmed = normalizeDeployedAssetRuntimeUrl(candidate.trim());
		if (excludeStaticImages && isStaticRasterImageUrl(trimmed)) continue;
		return trimmed;
	}
	return "";
}
function sanitizeEmojiIcon(rawIcon, fallback = "🎁") {
	if (typeof rawIcon !== "string") return fallback;
	const trimmed = rawIcon.trim();
	if (!trimmed || isHttpOrAssetUrl(rawIcon)) return fallback;
	return trimmed.slice(0, 16);
}
function computeGiftTier(coins) {
	if (coins >= 2e4) return "mythic";
	if (coins >= 5e3) return "legendary";
	if (coins >= 1e3) return "epic";
	if (coins >= 100) return "rare";
	return "common";
}
function timestampToIsoAndMs(value, fallbackMs) {
	if (value && typeof value.toDate === "function") {
		const d = value.toDate();
		return {
			iso: d.toISOString(),
			ms: d.getTime()
		};
	}
	if (typeof value === "string" && value.trim()) {
		const parsed = Date.parse(value);
		if (Number.isFinite(parsed)) return {
			iso: new Date(parsed).toISOString(),
			ms: parsed
		};
	}
	if (typeof value === "number" && Number.isFinite(value) && value > 0) return {
		iso: new Date(value).toISOString(),
		ms: value
	};
	return {
		iso: new Date(fallbackMs).toISOString(),
		ms: fallbackMs
	};
}
function normalizeStatusValue(raw) {
	const rawStr = String(raw.status || "").toLowerCase().trim();
	if (rawStr === "draft") return "draft";
	if (rawStr === "processing") return "processing";
	if (rawStr === "disabled" || rawStr === "paused" || rawStr === "inactive" || rawStr === "hidden") return "disabled";
	if (raw.show === false || raw.isActive === false) return "disabled";
	return "published";
}
var ALPHA_MATE_TEST_GIFT_ID = "test_gift_alpha_mate_10000";
var UPLOADED_TEST_WEBM_URL = "/assets/aistudio/alpha_mate_gift_5666_a950c836.webm";
var SAMPLE_TRANSPARENT_SVG_URL = "/assets/gifts/sample_alpha_crown.svg";
/**
* Default clearly-marked 10,000-coin Test Gift bound directly to the uploaded WebM asset.
*/
var DEFAULT_ALPHA_MATE_TEST_GIFT_CONFIG = {
	id: ALPHA_MATE_TEST_GIFT_ID,
	schemaVersion: 2,
	giftKind: "animated",
	name: "Alpha Mate Test Gift",
	description: "TEST GIFT (10,000 Coins) — Full-screen edge-feathered WebM animation that merges seamlessly into the live room with zero rectangular borders.",
	category: "Test & Showcase",
	coins: 1e4,
	tier: "legendary",
	icon: "🎬",
	thumbnailUrl: SAMPLE_TRANSPARENT_SVG_URL,
	previewImageUrl: SAMPLE_TRANSPARENT_SVG_URL,
	originalFileUrl: UPLOADED_TEST_WEBM_URL,
	optimizedFileUrl: UPLOADED_TEST_WEBM_URL,
	animationUrl: UPLOADED_TEST_WEBM_URL,
	format: "webm",
	animationType: "dragon",
	displayMode: "semi_transparent",
	transparencyStatus: "opaque_no_alpha",
	opacity: 90,
	durationMs: 10080,
	loop: false,
	playbackSpeed: 1,
	position: "fullscreen",
	scale: 1,
	priority: 1,
	enableParticles: true,
	enableSound: true,
	edgeFeather: true,
	blendMode: "normal",
	status: "published",
	isActive: true,
	show: true,
	conversionStatus: "not_needed",
	conversionMessage: "Real uploaded WebM (VP9 + Opus, 478x850, 24fps, 10.08s) verified with ffprobe — Seamless Edge-Merge enabled.",
	analysis: {
		format: "webm",
		container: "matroska,webm",
		codec: "vp9 (Profile 0)",
		pixFmt: "yuv420p",
		width: 478,
		height: 850,
		fps: 24,
		durationSec: 10.08,
		fileSizeBytes: 1797309,
		hasAlpha: false,
		hasAudio: true,
		audioCodec: "opus",
		transparencyStatus: "opaque_no_alpha",
		recommendedMode: "semi_transparent",
		androidWebViewCompatible: true,
		warnings: ["Verified via ffprobe: codec VP9 (Profile 0), 478x850 @ 24fps, Opus stereo audio, pixel format yuv420p (no embedded alpha channel / alpha_mode=0).", "In Transparent Mode, opaque yuv420p frames cannot drop their background automatically — switch between Transparent, Semi-Transparent, and Overlay/Background modes to verify behavior, or upload a VP9 Alpha (yuva420p) WebM / SVG for true alpha cutouts."]
	},
	isTestGift: true,
	createdAt: "2026-01-01T00:00:00.000Z",
	createdAtMs: 17356896e5,
	updatedAt: "2026-01-01T00:00:00.000Z",
	updatedAtMs: 17356896e5,
	createdBy: "system_test_catalog",
	sourceCollection: "default",
	needsSchemaSync: true
};
/**
* Single authoritative normalizer for BOTH static sticker gifts and animated gifts
* across canonical `/gifts` (v2 & legacy) and legacy `/advancedGifts` documents.
*/
function normalizeUnifiedGiftDoc(id, raw, sourceCollection = "gifts") {
	const coins = Math.max(1, Math.min(1e7, Math.floor(Number(raw.coins ?? raw.costInCoins ?? raw.price ?? 100) || 100)));
	const animationType = VALID_ANIMATION_TYPES.includes(raw.animationType) ? raw.animationType : coins >= 1e4 ? "dragon" : coins >= 1e3 ? "crown" : "sparkle";
	const rawFormat = String(raw.format || raw.animationFormat || raw.mediaType || raw.fileType || "").toLowerCase().trim();
	const rawIconIsUrl = isHttpOrAssetUrl(raw.icon) ? raw.icon.trim() : "";
	const pngThumbnailUrl = pickFirstValidUrl([
		raw.thumbnailUrl,
		raw.previewImageUrl,
		raw.iconUrl,
		raw.imageUrl,
		raw.pngUrl,
		raw.iconImageUrl,
		raw.iconImage,
		raw.staticIconUrl,
		raw.cardImageUrl,
		raw.previewUrl,
		raw.thumbnail,
		raw.image,
		raw.photoUrl,
		raw.photoURL,
		raw.coverUrl,
		rawIconIsUrl,
		rawFormat === "png" || rawFormat === "static" ? raw.assetUrl : "",
		rawFormat === "png" || rawFormat === "static" ? raw.fileUrl : ""
	]);
	const animationAssetUrl = pickFirstValidUrl([
		raw.optimizedFileUrl,
		raw.animationUrl,
		raw.webmUrl,
		raw.videoUrl,
		raw.svgaUrl,
		raw.mp4Url,
		raw.movUrl,
		raw.animationFileUrl,
		raw.animationAssetUrl,
		raw.effectUrl,
		raw.giftVideoUrl,
		raw.mediaUrl,
		raw.assetUrl,
		raw.downloadUrl,
		raw.fileUrl,
		raw.originalFileUrl
	], true);
	const inferredFromUrl = inferAnimationFormatFromUrl(animationAssetUrl);
	const explicitAnimatedFormat = FORMAT_ALIASES[rawFormat] || inferredFromUrl || (animationAssetUrl && (rawFormat === "video" || rawFormat === "animation") ? "webm" : void 0) || (animationAssetUrl && !isStaticRasterImageUrl(animationAssetUrl) ? "webm" : void 0);
	const giftKind = raw.giftKind === "static" && !animationAssetUrl ? "static" : animationAssetUrl && explicitAnimatedFormat ? "animated" : "static";
	const format = explicitAnimatedFormat || "webm";
	const isVideoLike = giftKind === "animated" && (format === "webm" || format === "mp4" || format === "mov");
	const rawDurationMs = Number(raw.durationMs);
	const rawDurationSec = Number(raw.duration ?? raw.analysis?.durationSec);
	const durationValue = Number.isFinite(rawDurationMs) && rawDurationMs > 0 ? rawDurationMs : Number.isFinite(rawDurationSec) && rawDurationSec > 0 ? rawDurationSec * 1e3 : isVideoLike ? 1e4 : 4e3;
	const durationMs = Math.min(6e4, Math.max(1500, Math.round(durationValue)));
	const modeRaw = String(raw.displayMode || raw.animationMode || "").toLowerCase();
	const displayMode = modeRaw === "overlay_background" || modeRaw.includes("overlay") || modeRaw.includes("background") ? "overlay_background" : modeRaw === "transparent" || modeRaw.includes("transparent") && !modeRaw.includes("semi") ? "transparent" : giftKind === "animated" && (format === "svga" || format === "svg") ? "transparent" : "semi_transparent";
	const transparencyStatus = raw.transparencyStatus === "alpha_verified" || raw.transparencyStatus === "alpha_limited_gif" || raw.transparencyStatus === "opaque_no_alpha" ? raw.transparencyStatus : giftKind === "animated" && (format === "svga" || format === "svg") ? "alpha_verified" : giftKind === "animated" ? "opaque_no_alpha" : "unknown";
	const opacity = Math.min(100, Math.max(10, Math.round(Number(raw.opacity ?? 92) || 92)));
	const playbackSpeed = Math.min(2, Math.max(.5, Number(raw.playbackSpeed ?? 1) || 1));
	const scale = Math.min(1.5, Math.max(.4, Number(raw.scale ?? 1) || 1));
	const priority = Math.min(100, Math.max(1, Math.round(Number(raw.priority ?? raw.order ?? 50) || 50)));
	const status = normalizeStatusValue(raw);
	const isActive = status === "published";
	const fallbackNow = Date.now();
	const createdTs = timestampToIsoAndMs(raw.createdAt ?? raw.createdAtMs, Number(raw.createdAtMs) || fallbackNow);
	const updatedTs = timestampToIsoAndMs(raw.updatedAt ?? raw.updatedAtMs, Number(raw.updatedAtMs) || createdTs.ms);
	const edgeFeather = typeof raw.edgeFeather === "boolean" ? raw.edgeFeather : isVideoLike && transparencyStatus !== "alpha_verified";
	const blendMode = raw.blendMode === "screen" || raw.blendMode === "lighten" ? raw.blendMode : "normal";
	const needsSchemaSync = sourceCollection !== "gifts" || Number(raw.schemaVersion) !== 2 || raw.giftKind !== "static" && raw.giftKind !== "animated" || typeof raw.priority !== "number" || typeof raw.isActive !== "boolean" || typeof raw.show !== "boolean" || typeof raw.createdAtMs !== "number" || typeof raw.updatedAtMs !== "number" || ![
		"draft",
		"processing",
		"published",
		"disabled",
		"Active",
		"Paused"
	].includes(String(raw.status || ""));
	return {
		id,
		schemaVersion: Number(raw.schemaVersion) || 1,
		giftKind,
		name: String(raw.name || "Unnamed Gift").trim().slice(0, 100) || "Unnamed Gift",
		description: String(raw.description || "").slice(0, 500),
		category: String(raw.category || (giftKind === "animated" ? "VIP & Special" : "Stickers")).trim().slice(0, 64) || "General",
		coins,
		tier: computeGiftTier(coins),
		icon: sanitizeEmojiIcon(raw.icon, giftKind === "animated" ? "🎬" : "🎁"),
		thumbnailUrl: pngThumbnailUrl || void 0,
		previewImageUrl: pngThumbnailUrl || void 0,
		originalFileUrl: giftKind === "animated" ? String(raw.originalFileUrl || animationAssetUrl) : "",
		optimizedFileUrl: giftKind === "animated" && typeof raw.optimizedFileUrl === "string" && raw.optimizedFileUrl.trim() ? raw.optimizedFileUrl.trim() : giftKind === "animated" ? animationAssetUrl : void 0,
		animationUrl: giftKind === "animated" ? animationAssetUrl : "",
		format,
		animationType,
		displayMode,
		transparencyStatus,
		opacity,
		durationMs,
		loop: Boolean(raw.loop),
		playbackSpeed,
		position: raw.position === "top" || raw.position === "bottom" || raw.position === "center" ? raw.position : "fullscreen",
		scale,
		priority,
		enableParticles: raw.enableParticles !== false,
		enableSound: raw.enableSound !== false,
		edgeFeather,
		blendMode,
		status,
		isActive,
		show: isActive,
		conversionStatus: raw.conversionStatus === "pending" || raw.conversionStatus === "converting" || raw.conversionStatus === "completed" || raw.conversionStatus === "failed" || raw.conversionStatus === "unsupported" ? raw.conversionStatus : "not_needed",
		conversionMessage: typeof raw.conversionMessage === "string" ? raw.conversionMessage.slice(0, 500) : void 0,
		analysis: raw.analysis && typeof raw.analysis === "object" ? raw.analysis : void 0,
		isTestGift: Boolean(raw.isTestGift || id === "test_gift_alpha_mate_10000"),
		createdAt: createdTs.iso,
		createdAtMs: createdTs.ms,
		updatedAt: updatedTs.iso,
		updatedAtMs: updatedTs.ms,
		createdBy: typeof raw.createdBy === "string" ? raw.createdBy.slice(0, 128) : void 0,
		sourceCollection,
		needsSchemaSync
	};
}
/**
* Converts a UnifiedGiftConfig (static OR animated) into the runtime `Gift` model
* consumed by PartyRoomsScreen, LiveStreamScreen, MomentsScreen, and GiftAnimationOverlay.
*/
function unifiedGiftToGift(config) {
	const coins = Math.max(1, Math.floor(config.coins));
	const tier = config.tier || computeGiftTier(coins);
	const playableAnimUrl = config.optimizedFileUrl || config.animationUrl || config.originalFileUrl || "";
	const isAnimated = (config.giftKind ?? (playableAnimUrl ? "animated" : "static")) === "animated" && Boolean(playableAnimUrl);
	return {
		id: config.id,
		name: config.name,
		icon: config.icon || (isAnimated ? config.format === "svg" ? "✨" : config.format === "gif" ? "🎞️" : "🎬" : "🎁"),
		coins,
		costInCoins: coins,
		animationType: config.animationType || (coins >= 1e4 ? "dragon" : coins >= 1e3 ? "crown" : "sparkle"),
		thumbnailUrl: config.thumbnailUrl || config.previewImageUrl || void 0,
		tier,
		durationMs: config.durationMs,
		triggersScreenShake: coins >= 5e3,
		description: config.description || "",
		priority: config.priority,
		isTestGift: Boolean(config.isTestGift),
		advancedConfig: isAnimated ? config : void 0,
		adminCatalog: true,
		catalogVisible: config.status === "published"
	};
}
/** Backward-compatible alias for components importing `advancedGiftConfigToGift`. */
var advancedGiftConfigToGift = unifiedGiftToGift;
function computeSyncStats(gifts) {
	let animatedCount = 0;
	let staticCount = 0;
	let publishedCount = 0;
	let draftOrPausedCount = 0;
	let legacyCount = 0;
	let unindexedCount = 0;
	for (const g of gifts) {
		if (g.giftKind === "animated" && Boolean(g.optimizedFileUrl || g.animationUrl || g.originalFileUrl)) animatedCount += 1;
		else staticCount += 1;
		if (g.status === "published") publishedCount += 1;
		else draftOrPausedCount += 1;
		if (g.sourceCollection === "advancedGifts") legacyCount += 1;
		if (g.needsSchemaSync && g.sourceCollection !== "default") unindexedCount += 1;
	}
	return {
		total: gifts.length,
		animatedCount,
		staticCount,
		publishedCount,
		draftOrPausedCount,
		legacyCount,
		unindexedCount
	};
}
function sortUnifiedGifts(list) {
	return [...list].sort((a, b) => {
		if (a.isTestGift && !b.isTestGift) return -1;
		if (!a.isTestGift && b.isTestGift) return 1;
		const pDiff = (a.priority || 50) - (b.priority || 50);
		if (pDiff !== 0) return pDiff;
		return (b.createdAtMs || 0) - (a.createdAtMs || 0);
	});
}
/**
* Idempotent background Firestore sync for the official Alpha Mate animated gift catalog.
* - Runs automatically when Official Admin (`alphamateapp@gmail.com`) is authenticated —
*   no need to open the Admin Panel.
* - Writes ONLY missing 10-gift docs (or upgrades pre-v2 static stubs matching those 10 IDs).
* - Preserves ALL unrelated existing gifts and NEVER overwrites already-published v2 Admin edits.
*/
async function syncAlphaMate10GiftsToFirestoreIfAdmin(canonicalById) {
	const currentUser = auth.currentUser;
	const email = currentUser?.email?.toLowerCase() || "";
	if (!currentUser || email !== OFFICIAL_ADMIN_EMAIL || currentUser.emailVerified !== true) return {
		syncedCount: 0,
		skipped: true
	};
	if (alphaMate10SyncInFlight || alphaMate10SyncAttemptedForUid === currentUser.uid) return {
		syncedCount: 0,
		skipped: true
	};
	const existingMap = canonicalById || /* @__PURE__ */ new Map();
	const toWrite = ALPHA_MATE_10_ANIMATED_GIFTS.filter((packGift) => {
		const existing = existingMap.get(packGift.id);
		if (!existing) return true;
		if ((existing.schemaVersion ?? 1) < 2 || existing.giftKind !== "animated") return existing.status === "published";
		return false;
	});
	if (toWrite.length === 0) {
		alphaMate10SyncAttemptedForUid = currentUser.uid;
		return {
			syncedCount: 0,
			skipped: false
		};
	}
	alphaMate10SyncInFlight = true;
	try {
		const batch = writeBatch(db);
		for (const packGift of toWrite) {
			const { safeId, payload } = buildUnifiedGiftFirestorePayload(packGift, {
				useActiveStatusLabel: true,
				resolveAbsoluteHttpsUrls: true
			});
			batch.set(doc(db, UNIFIED_GIFTS_COLLECTION, safeId), payload, { merge: false });
		}
		batch.set(doc(db, "gift_catalog_meta", "default_seed"), {
			initialized: true,
			schemaVersion: 2,
			alphaMateAnimatedPackImportedAt: (/* @__PURE__ */ new Date()).toISOString(),
			alphaMateAnimatedPackCount: ALPHA_MATE_10_ANIMATED_GIFTS.length,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		}, { merge: true });
		await batch.commit();
		alphaMate10SyncAttemptedForUid = currentUser.uid;
		return {
			syncedCount: toWrite.length,
			skipped: false
		};
	} catch (error) {
		console.warn("[UnifiedGiftCatalog] Auto-sync of official animated gifts skipped:", error);
		return {
			syncedCount: 0,
			skipped: true
		};
	} finally {
		alphaMate10SyncInFlight = false;
	}
}
/**
* SINGLE UNIFIED REAL-TIME GIFT CATALOG SUBSCRIPTION (`/gifts` canonical collection).
* - Subscribes to EVERY document in `/gifts` (both static and animated) without filtering out
*   pre-v2 docs missing `priority`, guaranteeing 100% visibility in Admin Catalog.
* - Always merges the official Alpha Mate animated gift catalog (`ALPHA_MATE_10_ANIMATED_GIFTS`, including 18 newly added gifts)
*   so all official PNG thumbnails & WEBM animations work immediately in Live & Party rooms
*   without depending on the Admin panel, while preserving every existing gift.
* - Performs a one-time read-only discovery check against deprecated `/advancedGifts` so any
*   unmigrated animated gifts remain visible until Admin runs one-click schema unification.
*/
function subscribeToUnifiedGiftCatalog(onUpdate, onError) {
	let canonicalById = /* @__PURE__ */ new Map();
	let legacyById = /* @__PURE__ */ new Map();
	let catalogReady = false;
	let explicitlyInitialized = false;
	let disposed = false;
	let deferredAdminSyncTimer;
	const scheduleAdminPackSync = () => {
		if (disposed || !catalogReady) return;
		if (deferredAdminSyncTimer !== void 0) clearTimeout(deferredAdminSyncTimer);
		deferredAdminSyncTimer = setTimeout(() => {
			deferredAdminSyncTimer = void 0;
			if (disposed || !catalogReady) return;
			syncAlphaMate10GiftsToFirestoreIfAdmin(canonicalById);
		}, 2500);
	};
	const emit = () => {
		if (disposed) return;
		const merged = /* @__PURE__ */ new Map();
		for (const packGift of ALPHA_MATE_10_ANIMATED_GIFTS) merged.set(packGift.id, packGift);
		legacyById.forEach((legacyDoc, id) => {
			if (!merged.has(id) || legacyDoc.giftKind === "animated") merged.set(id, legacyDoc);
		});
		canonicalById.forEach((docItem, id) => {
			const legacyMatch = legacyById.get(id);
			const officialPackMatch = ALPHA_MATE_10_GIFT_BY_ID.get(id);
			if (officialPackMatch && ((docItem.schemaVersion ?? 1) < 2 || docItem.giftKind !== "animated") && docItem.status === "published") merged.set(id, {
				...officialPackMatch,
				name: docItem.name || officialPackMatch.name,
				coins: officialPackMatch.coins,
				needsSchemaSync: true
			});
			else if (legacyMatch && docItem.giftKind === "static" && docItem.needsSchemaSync && legacyMatch.giftKind === "animated") merged.set(id, {
				...legacyMatch,
				name: docItem.name || legacyMatch.name,
				coins: docItem.coins || legacyMatch.coins,
				thumbnailUrl: docItem.thumbnailUrl || legacyMatch.thumbnailUrl,
				previewImageUrl: docItem.thumbnailUrl || legacyMatch.previewImageUrl,
				status: docItem.status,
				isActive: docItem.isActive,
				show: docItem.show,
				needsSchemaSync: true
			});
			else merged.set(id, docItem);
		});
		if (!merged.has("test_gift_alpha_mate_10000")) merged.set(ALPHA_MATE_TEST_GIFT_ID, DEFAULT_ALPHA_MATE_TEST_GIFT_CONFIG);
		const sorted = sortUnifiedGifts(Array.from(merged.values()));
		preloadGiftAnimationAssets(sorted, 14);
		onUpdate({
			gifts: sorted,
			initialized: explicitlyInitialized || catalogReady && canonicalById.size > 0,
			stats: computeSyncStats(sorted)
		});
		if (catalogReady) scheduleAdminPackSync();
	};
	emit();
	let unsubscribeCatalog = null;
	let unsubscribeMeta = null;
	let activeUid = null;
	let retriedAfterTokenRefresh = false;
	const detachFirestoreListeners = () => {
		unsubscribeCatalog?.();
		unsubscribeCatalog = null;
		unsubscribeMeta?.();
		unsubscribeMeta = null;
	};
	const attachFirestoreListeners = () => {
		if (disposed || !auth.currentUser) return;
		detachFirestoreListeners();
		unsubscribeCatalog = onSnapshot(collection(db, UNIFIED_GIFTS_COLLECTION), (snapshot) => {
			if (disposed) return;
			const next = /* @__PURE__ */ new Map();
			snapshot.forEach((docSnap) => {
				const data = docSnap.data();
				if (!data) return;
				next.set(docSnap.id, normalizeUnifiedGiftDoc(docSnap.id, data, "gifts"));
			});
			canonicalById = next;
			catalogReady = true;
			emit();
		}, (error) => {
			if (disposed) return;
			if (error?.code === "permission-denied") {
				const currentUser = auth.currentUser;
				if (!currentUser) {
					detachFirestoreListeners();
					return;
				}
				if (!retriedAfterTokenRefresh) {
					retriedAfterTokenRefresh = true;
					currentUser.getIdToken(true).then(() => {
						if (!disposed && auth.currentUser) attachFirestoreListeners();
					}).catch(() => {
						if (!disposed) emit();
					});
					return;
				}
			}
			console.warn("[UnifiedGiftCatalog] /gifts listener warning:", error?.message || error);
			onError?.(error instanceof Error ? error : new Error(String(error)));
			emit();
		});
		unsubscribeMeta = onSnapshot(doc(db, "gift_catalog_meta", "default_seed"), (snapshot) => {
			if (disposed) return;
			explicitlyInitialized = snapshot.exists() && snapshot.data()?.initialized === true;
			emit();
		}, () => {});
		getDocs(collection(db, LEGACY_ADVANCED_GIFTS_COLLECTION)).then((snap) => {
			if (disposed || snap.empty) return;
			const nextLegacy = /* @__PURE__ */ new Map();
			snap.forEach((docSnap) => {
				const data = docSnap.data();
				if (!data) return;
				nextLegacy.set(docSnap.id, normalizeUnifiedGiftDoc(docSnap.id, data, "advancedGifts"));
			});
			legacyById = nextLegacy;
			emit();
		}).catch(() => {});
	};
	const unsubscribeAuthSync = auth.onAuthStateChanged((user) => {
		if (disposed) return;
		if (!user) {
			activeUid = null;
			retriedAfterTokenRefresh = false;
			detachFirestoreListeners();
			emit();
			return;
		}
		if (activeUid !== user.uid || !unsubscribeCatalog) {
			activeUid = user.uid;
			retriedAfterTokenRefresh = false;
			attachFirestoreListeners();
		}
		if (catalogReady) scheduleAdminPackSync();
	});
	if (auth.currentUser) {
		activeUid = auth.currentUser.uid;
		attachFirestoreListeners();
	}
	return () => {
		disposed = true;
		if (deferredAdminSyncTimer !== void 0) {
			clearTimeout(deferredAdminSyncTimer);
			deferredAdminSyncTimer = void 0;
		}
		detachFirestoreListeners();
		unsubscribeAuthSync();
	};
}
function detectDeviceGiftCapabilities() {
	if (typeof document === "undefined") return {
		webmVp9: true,
		webmVp8: true,
		svgaAnimation: true,
		mp4H264: true,
		movQuickTime: false,
		svgAnimation: true,
		gifAnimation: true,
		isAndroidWebView: false
	};
	const video = document.createElement("video");
	const ua = typeof navigator !== "undefined" ? navigator.userAgent || "" : "";
	const isAndroidWebView = /Android/i.test(ua) && (/; wv\)/i.test(ua) || /Capacitor/i.test(ua));
	return {
		webmVp9: Boolean(video.canPlayType("video/webm; codecs=\"vp9, opus\"") || video.canPlayType("video/webm; codecs=\"vp9\"")),
		webmVp8: Boolean(video.canPlayType("video/webm; codecs=\"vp8\"")),
		svgaAnimation: typeof HTMLCanvasElement !== "undefined",
		mp4H264: Boolean(video.canPlayType("video/mp4; codecs=\"avc1.42E01E\"")),
		movQuickTime: Boolean(video.canPlayType("video/quicktime")),
		svgAnimation: true,
		gifAnimation: true,
		isAndroidWebView
	};
}
/**
* Lightweight preloader cache for frequently used published gift animations & thumbnails.
*/
var preloadedAssetUrls = /* @__PURE__ */ new Set();
function preloadGiftAnimationAssets(configs, maxPreload = 14) {
	if (typeof document === "undefined" || typeof window === "undefined") return;
	const published = configs.filter((g) => g.status === "published").sort((a, b) => (a.priority || 50) - (b.priority || 50)).slice(0, maxPreload);
	for (const gift of published) {
		if (gift.thumbnailUrl && !preloadedAssetUrls.has(gift.thumbnailUrl)) {
			preloadedAssetUrls.add(gift.thumbnailUrl);
			const thumb = new Image();
			thumb.decoding = "async";
			thumb.src = gift.thumbnailUrl;
		}
		const url = gift.optimizedFileUrl || gift.animationUrl;
		if (!url || preloadedAssetUrls.has(url)) continue;
		if (gift.format === "svg" || gift.format === "gif") {
			preloadedAssetUrls.add(url);
			const img = new Image();
			img.decoding = "async";
			img.src = url;
		}
	}
}
/**
* Resolves the best playable URL for a given UnifiedGiftConfig on the current device.
*/
function resolvePlayableGiftUrl(config) {
	if (config.optimizedFileUrl && config.conversionStatus === "completed") {
		const ext = config.optimizedFileUrl.toLowerCase().split("?")[0];
		const effectiveFormat = ext.endsWith(".webm") ? "webm" : ext.endsWith(".svga") ? "svga" : ext.endsWith(".mp4") ? "mp4" : config.format;
		return {
			url: config.optimizedFileUrl,
			effectiveFormat,
			usedOptimized: true
		};
	}
	const rawUrl = config.animationUrl || config.originalFileUrl;
	return {
		url: rawUrl,
		effectiveFormat: rawUrl.toLowerCase().split("?")[0].endsWith(".svga") ? "svga" : config.format,
		usedOptimized: false
	};
}
/**
* Strip undefined values recursively before writing to Firestore.
*/
function stripUndefinedDeep(input) {
	if (Array.isArray(input)) return input.map((v) => stripUndefinedDeep(v));
	if (input && typeof input === "object") {
		const out = {};
		for (const [k, v] of Object.entries(input)) if (v !== void 0) out[k] = stripUndefinedDeep(v);
		return out;
	}
	return input;
}
function sanitizeSafeGiftId(rawId) {
	return String(rawId || "").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) || `gift_${Date.now().toString(36)}`;
}
/**
* Constructs a strictly validated, schema-v2 Firestore payload matching `firebase-blueprint.json`
* (`UnifiedGift`) and `firestore.rules` (`isValidUnifiedGift`) for BOTH static and animated gifts.
*/
function buildUnifiedGiftFirestorePayload(config, options) {
	const safeId = sanitizeSafeGiftId(config.id);
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	const preferAbsoluteHttps = Boolean(options?.resolveAbsoluteHttpsUrls);
	const rawAnimUrl = toFirestorePublicAssetUrl(config.optimizedFileUrl || config.animationUrl || config.originalFileUrl || "", preferAbsoluteHttps);
	const giftKind = !(config.giftKind === "static") && Boolean(rawAnimUrl) ? "animated" : "static";
	const safeCoins = Math.max(1, Math.min(1e7, Math.floor(Number(config.coins) || 100)));
	const safePriority = Math.max(1, Math.min(100, Math.round(Number(config.priority) || 50)));
	const safeDurationMs = Math.min(6e4, Math.max(1500, Math.round(Number(config.durationMs) || (giftKind === "animated" ? 1e4 : 4e3))));
	const safeOpacity = Math.min(100, Math.max(10, Math.round(Number(config.opacity ?? 92) || 92)));
	const safePlaybackSpeed = Math.min(2, Math.max(.5, Number(config.playbackSpeed ?? 1) || 1));
	const safeScale = Math.min(1.5, Math.max(.4, Number(config.scale ?? 1) || 1));
	const safeStatus = [
		"draft",
		"processing",
		"published",
		"disabled"
	].includes(config.status) ? config.status : "published";
	const isActive = safeStatus === "published";
	const persistedStatus = options?.useActiveStatusLabel ? isActive ? "Active" : "Paused" : safeStatus;
	const tier = computeGiftTier(safeCoins);
	const safeThumb = toFirestorePublicAssetUrl(config.thumbnailUrl || config.previewImageUrl || "", preferAbsoluteHttps);
	const safeAnimFormat = inferAnimationFormatFromUrl(rawAnimUrl) || ([
		"webm",
		"svga",
		"mov",
		"mp4",
		"svg",
		"gif"
	].includes(config.format) ? config.format : "webm");
	const safeAnimType = VALID_ANIMATION_TYPES.includes(config.animationType) ? config.animationType : safeCoins >= 1e4 ? "dragon" : safeCoins >= 1e3 ? "crown" : "sparkle";
	const safeCategory = String(config.category || (giftKind === "animated" ? "VIP & Special" : "Stickers")).trim().slice(0, 64) || "General";
	const safeName = String(config.name || "Gift").trim().slice(0, 100) || "Gift";
	const safeDescription = String(config.description || "").slice(0, 500);
	const safeIcon = sanitizeEmojiIcon(config.icon, giftKind === "animated" ? "🎬" : "🎁").slice(0, 32);
	const createdTs = timestampToIsoAndMs(config.createdAt || config.createdAtMs, config.createdAtMs || nowMs);
	const createdBy = String(config.createdBy || auth.currentUser?.uid || "official_admin").slice(0, 128);
	const resolvedOriginalAnimUrl = giftKind === "animated" ? toFirestorePublicAssetUrl(config.originalFileUrl || rawAnimUrl, preferAbsoluteHttps) : "";
	const resolvedOptimizedAnimUrl = giftKind === "animated" ? toFirestorePublicAssetUrl(config.optimizedFileUrl || rawAnimUrl, preferAbsoluteHttps) : "";
	const payload = stripUndefinedDeep({
		id: safeId,
		schemaVersion: 2,
		giftKind,
		name: safeName,
		description: safeDescription,
		category: safeCategory,
		coins: safeCoins,
		costInCoins: safeCoins,
		price: safeCoins,
		tier,
		icon: safeIcon,
		thumbnailUrl: safeThumb,
		previewImageUrl: safeThumb,
		iconUrl: safeThumb,
		imageUrl: safeThumb,
		format: giftKind === "animated" ? safeAnimFormat : "static",
		animationFormat: giftKind === "animated" ? safeAnimFormat : "static",
		animationType: safeAnimType,
		originalFileUrl: resolvedOriginalAnimUrl,
		optimizedFileUrl: resolvedOptimizedAnimUrl,
		animationUrl: giftKind === "animated" ? rawAnimUrl : "",
		videoUrl: giftKind === "animated" && (safeAnimFormat === "webm" || safeAnimFormat === "mp4" || safeAnimFormat === "mov") ? rawAnimUrl : void 0,
		webmUrl: giftKind === "animated" && safeAnimFormat === "webm" ? rawAnimUrl : void 0,
		svgaUrl: giftKind === "animated" && safeAnimFormat === "svga" ? rawAnimUrl : void 0,
		displayMode: [
			"transparent",
			"semi_transparent",
			"overlay_background"
		].includes(config.displayMode) ? config.displayMode : "semi_transparent",
		transparencyStatus: [
			"alpha_verified",
			"alpha_limited_gif",
			"opaque_no_alpha",
			"unknown"
		].includes(config.transparencyStatus) ? config.transparencyStatus : "unknown",
		opacity: safeOpacity,
		durationMs: safeDurationMs,
		loop: Boolean(config.loop),
		playbackSpeed: safePlaybackSpeed,
		position: [
			"center",
			"top",
			"bottom",
			"fullscreen"
		].includes(config.position) ? config.position : "fullscreen",
		scale: safeScale,
		priority: safePriority,
		order: safePriority,
		enableParticles: config.enableParticles !== false,
		enableSound: config.enableSound !== false,
		edgeFeather: Boolean(config.edgeFeather),
		blendMode: config.blendMode === "screen" || config.blendMode === "lighten" ? config.blendMode : "normal",
		status: persistedStatus,
		isActive,
		show: isActive,
		conversionStatus: [
			"not_needed",
			"pending",
			"converting",
			"completed",
			"failed",
			"unsupported"
		].includes(config.conversionStatus) ? config.conversionStatus : "not_needed",
		conversionMessage: config.conversionMessage ? String(config.conversionMessage).slice(0, 500) : void 0,
		analysis: giftKind === "animated" && config.analysis ? config.analysis : void 0,
		isTestGift: Boolean(config.isTestGift || safeId === "test_gift_alpha_mate_10000"),
		createdAt: createdTs.iso,
		createdAtMs: createdTs.ms,
		updatedAt: nowIso,
		updatedAtMs: nowMs,
		createdBy
	});
	return {
		safeId,
		payload,
		normalizedClientConfig: {
			...normalizeUnifiedGiftDoc(safeId, payload, "gifts"),
			needsSchemaSync: false,
			sourceCollection: "gifts"
		}
	};
}
/**
* Writes a gift (static OR animated) exclusively into the single canonical `/gifts/{id}` collection
* using the unified v2 schema, and removes any legacy `/advancedGifts/{id}` duplicate if present.
*/
async function saveUnifiedGiftToFirestore(config) {
	const { safeId, payload, normalizedClientConfig } = buildUnifiedGiftFirestorePayload(config);
	try {
		await setDoc(doc(db, UNIFIED_GIFTS_COLLECTION, safeId), payload, { merge: false });
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, `${UNIFIED_GIFTS_COLLECTION}/${safeId}`);
	}
	try {
		await deleteDoc(doc(db, LEGACY_ADVANCED_GIFTS_COLLECTION, safeId));
	} catch {}
	return normalizedClientConfig;
}
/**
* Deletes a gift from `/gifts/{id}` (and cleans up any deprecated `/advancedGifts/{id}` copy).
*/
async function deleteUnifiedGiftFromFirestore(giftId) {
	const safeId = sanitizeSafeGiftId(giftId);
	const errors = [];
	try {
		await deleteDoc(doc(db, UNIFIED_GIFTS_COLLECTION, safeId));
	} catch (error) {
		if (error?.code !== "not-found") errors.push(error);
	}
	try {
		await deleteDoc(doc(db, LEGACY_ADVANCED_GIFTS_COLLECTION, safeId));
	} catch (error) {
		if (error?.code !== "not-found") errors.push(error);
	}
	if (errors.length === 2) handleFirestoreError(errors[0], OperationType.DELETE, `${UNIFIED_GIFTS_COLLECTION}/${safeId}`);
}
/**
* One-click Admin migration & schema indexing utility:
* Upgrades all legacy `/advancedGifts` documents and pre-v2 `/gifts` documents into the single
* canonical schema-v2 `/gifts/{id}` collection with all indexed fields populated, removes legacy
* duplicates from `/advancedGifts`, and updates `gift_catalog_meta/default_seed`.
*/
async function migrateLegacyGiftsToUnifiedCatalog(items) {
	const targets = items.filter((item) => item.needsSchemaSync);
	if (targets.length === 0) return {
		migratedCount: 0,
		normalizedCount: 0,
		cleanedLegacyCount: 0
	};
	let migratedCount = 0;
	let normalizedCount = 0;
	let cleanedLegacyCount = 0;
	const CHUNK_SIZE = 150;
	for (let i = 0; i < targets.length; i += CHUNK_SIZE) {
		const chunk = targets.slice(i, i + CHUNK_SIZE);
		const batch = writeBatch(db);
		for (const item of chunk) {
			const { safeId, payload } = buildUnifiedGiftFirestorePayload(item);
			batch.set(doc(db, UNIFIED_GIFTS_COLLECTION, safeId), payload, { merge: false });
			if (item.sourceCollection === "advancedGifts") {
				batch.delete(doc(db, LEGACY_ADVANCED_GIFTS_COLLECTION, safeId));
				migratedCount += 1;
				cleanedLegacyCount += 1;
			} else normalizedCount += 1;
		}
		if (i + CHUNK_SIZE >= targets.length) batch.set(doc(db, "gift_catalog_meta", "default_seed"), {
			initialized: true,
			schemaVersion: 2,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		}, { merge: true });
		try {
			await batch.commit();
		} catch (error) {
			handleFirestoreError(error, OperationType.WRITE, UNIFIED_GIFTS_COLLECTION);
		}
	}
	return {
		migratedCount,
		normalizedCount,
		cleanedLegacyCount
	};
}
async function getBearerHeaders() {
	const token = await auth.currentUser?.getIdToken().catch(() => null);
	return token ? { Authorization: `Bearer ${token}` } : {};
}
async function uploadAdminGiftFile(file, uploadKind = "animation") {
	const authHeaders = await getBearerHeaders();
	const res = await fetch("/api/admin/gifts/upload", {
		method: "POST",
		headers: {
			...authHeaders,
			"Content-Type": file.type || "application/octet-stream",
			"X-File-Name": file.name,
			"X-Upload-Kind": uploadKind
		},
		body: file
	});
	const data = await res.json().catch(() => ({}));
	if (!res.ok || !data?.success) return {
		success: false,
		error: data?.error || `Upload failed (${res.status})`
	};
	return data;
}
async function probeAdminLocalGiftFile(fileUrl) {
	const authHeaders = await getBearerHeaders();
	const res = await fetch("/api/admin/gifts/probe-local", {
		method: "POST",
		headers: {
			...authHeaders,
			"Content-Type": "application/json"
		},
		body: JSON.stringify({ fileUrl })
	});
	const data = await res.json().catch(() => ({}));
	if (!res.ok || !data?.success) return {
		success: false,
		error: data?.error || `Probe failed (${res.status})`
	};
	return data;
}
async function convertAdminGiftToWebm(sourceFileUrl) {
	const authHeaders = await getBearerHeaders();
	const res = await fetch("/api/admin/gifts/convert", {
		method: "POST",
		headers: {
			...authHeaders,
			"Content-Type": "application/json"
		},
		body: JSON.stringify({ sourceFileUrl })
	});
	const data = await res.json().catch(() => ({}));
	if (!res.ok || !data?.success) return {
		success: false,
		conversionStatus: "failed",
		error: data?.error || `Conversion failed (${res.status})`
	};
	return data;
}
async function validateGiftSendOnServer(params) {
	try {
		const authHeaders = await getBearerHeaders();
		if (!authHeaders.Authorization) return { success: true };
		const res = await fetch("/api/gifts/validate-send", {
			method: "POST",
			headers: {
				...authHeaders,
				"Content-Type": "application/json"
			},
			body: JSON.stringify(params)
		});
		const data = await res.json().catch(() => ({}));
		if (!res.ok || !data?.success) return {
			success: false,
			error: data?.error || "Gift validation rejected by server."
		};
		return { success: true };
	} catch {
		return { success: true };
	}
}
// src/utils/giftSoundEffects.ts
/**
* Alpha Mate Live - Virtual Gift Synthesized Sound Effects
* Native Web Audio API synthesizer for zero-latency, realistic celebration sounds
* without needing external audio files.
*/
var GiftSoundEngine = class {
	constructor() {
		this.ctx = null;
		this.compressor = null;
		this.masterGain = null;
		this.noiseBuffer = null;
		this.isMuted = false;
		this.unlocked = false;
		this.listenersAttached = false;
		this.externalCtx = null;
		this.externalOutput = null;
		if (typeof window !== "undefined") {
			try {
				const saved = localStorage.getItem("am_gift_sfx_muted");
				this.isMuted = saved === "true";
			} catch {}
			this.attachGlobalUnlockListeners();
		}
	}
	attachGlobalUnlockListeners() {
		if (typeof window === "undefined" || this.listenersAttached) return;
		this.listenersAttached = true;
		const handleGesture = () => {
			this.unlock();
		};
		const handleVisibility = () => {
			if (document.visibilityState === "visible" && this.ctx && this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
		};
		window.addEventListener("pointerdown", handleGesture, {
			capture: true,
			passive: true
		});
		window.addEventListener("touchstart", handleGesture, {
			capture: true,
			passive: true
		});
		window.addEventListener("click", handleGesture, {
			capture: true,
			passive: true
		});
		window.addEventListener("keydown", handleGesture, {
			capture: true,
			passive: true
		});
		document.addEventListener("visibilitychange", handleVisibility);
	}
	async unlock() {
		const ctx = this.getAudioContext();
		if (!ctx) return false;
		try {
			if (ctx.state === "suspended") await Promise.race([ctx.resume(), new Promise((resolve) => setTimeout(resolve, 180))]);
			if (!this.unlocked && ctx.state === "running") {
				const silentBuf = ctx.createBuffer(1, 1, ctx.sampleRate || 44100);
				const src = ctx.createBufferSource();
				src.buffer = silentBuf;
				src.connect(ctx.destination);
				src.start(0);
				this.unlocked = true;
			}
			return ctx.state === "running";
		} catch {
			return false;
		}
	}
	getIsMuted() {
		return this.isMuted;
	}
	toggleMute() {
		this.isMuted = !this.isMuted;
		if (typeof window !== "undefined") try {
			localStorage.setItem("am_gift_sfx_muted", String(this.isMuted));
		} catch {}
		return this.isMuted;
	}
	setMuted(muted) {
		this.isMuted = muted;
		if (typeof window !== "undefined") try {
			localStorage.setItem("am_gift_sfx_muted", String(this.isMuted));
		} catch {}
	}
	/**
	* Shares the primary unlocked AudioContext & output node from GiftAudioManager
	* so the app maintains ONE unified Web Audio graph across every room & gift cue.
	*/
	bindExternalAudioGraph(ctx, outputNode) {
		this.externalCtx = ctx;
		this.externalOutput = outputNode;
		this.unlocked = ctx.state === "running";
	}
	getAudioContext() {
		if (typeof window === "undefined") return null;
		if (this.externalCtx && this.externalCtx.state !== "closed") return this.externalCtx;
		try {
			if (!this.ctx || this.ctx.state === "closed") {
				const AudioCtx = window.AudioContext || window.webkitAudioContext;
				if (AudioCtx) {
					this.ctx = new AudioCtx();
					this.compressor = null;
					this.masterGain = null;
				}
			}
			if (this.ctx && (!this.compressor || !this.masterGain)) {
				const comp = this.ctx.createDynamicsCompressor();
				comp.threshold.setValueAtTime(-12, this.ctx.currentTime);
				comp.knee.setValueAtTime(16, this.ctx.currentTime);
				comp.ratio.setValueAtTime(5, this.ctx.currentTime);
				comp.connect(this.ctx.destination);
				const gain = this.ctx.createGain();
				gain.gain.setValueAtTime(1.65, this.ctx.currentTime);
				gain.connect(comp);
				this.compressor = comp;
				this.masterGain = gain;
			}
			return this.ctx;
		} catch {
			return null;
		}
	}
	async ensureRunningContext(volumeScale = 1) {
		const ctx = this.getAudioContext();
		if (!ctx) return null;
		try {
			if (ctx.state === "suspended") await Promise.race([ctx.resume(), new Promise((resolve) => setTimeout(resolve, 320))]);
			if (ctx.state !== "running") return null;
			if (!this.externalCtx && this.masterGain) {
				const clamped = Math.max(.2, Math.min(2.2, volumeScale * 1.65));
				this.masterGain.gain.setValueAtTime(clamped, ctx.currentTime);
			}
			return ctx;
		} catch {
			return ctx.state === "running" ? ctx : null;
		}
	}
	getOutputNode(ctx) {
		if (this.externalCtx === ctx && this.externalOutput) return this.externalOutput;
		return this.masterGain || this.compressor || ctx.destination;
	}
	playFilteredNoise(ctx, opts) {
		if (!this.noiseBuffer) {
			const length = Math.floor(ctx.sampleRate * 1.5);
			const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
			const data = buffer.getChannelData(0);
			for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
			this.noiseBuffer = buffer;
		}
		const src = ctx.createBufferSource();
		src.buffer = this.noiseBuffer;
		const filter = ctx.createBiquadFilter();
		filter.type = opts.filterType;
		filter.frequency.setValueAtTime(opts.startFreq, opts.startTime);
		filter.frequency.exponentialRampToValueAtTime(Math.max(40, opts.endFreq), opts.startTime + opts.duration);
		const gain = ctx.createGain();
		gain.gain.setValueAtTime(.001, opts.startTime);
		gain.gain.linearRampToValueAtTime(opts.peakGain, opts.startTime + Math.min(.12, opts.duration * .25));
		gain.gain.exponentialRampToValueAtTime(.001, opts.startTime + opts.duration);
		src.connect(filter);
		filter.connect(gain);
		gain.connect(this.getOutputNode(ctx));
		src.start(opts.startTime);
		src.stop(opts.startTime + opts.duration + .05);
	}
	play(animationType, volumeScale = 1) {
		if (this.isMuted) return;
		const runCue = (ctx) => {
			if (!ctx || this.isMuted || ctx.state !== "running") return;
			const cueBoost = ctx.createGain();
			const clampedBoost = Math.max(.25, Math.min(2.2, volumeScale * 1.75));
			cueBoost.gain.setValueAtTime(clampedBoost, ctx.currentTime);
			cueBoost.connect(this.getOutputNode(ctx));
			const prevExternal = this.externalOutput;
			const prevMaster = this.masterGain;
			if (this.externalCtx === ctx) this.externalOutput = cueBoost;
			else this.masterGain = cueBoost;
			try {
				switch (animationType) {
					case "heart":
						this.playHarpChime(ctx, [
							523.25,
							659.25,
							783.99,
							1046.5
						]);
						break;
					case "sparkle":
						this.playSparkleBells(ctx);
						break;
					case "ring":
						this.playDiamondChime(ctx);
						break;
					case "crown":
						this.playRoyalFanfare(ctx);
						break;
					case "car":
						this.playSupercarRev(ctx);
						break;
					case "yacht":
						this.playYachtCelebration(ctx);
						break;
					case "rocket":
						this.playRocketLaunch(ctx);
						break;
					case "dragon":
						this.playDragonRoar(ctx);
						break;
					default: this.playHarpChime(ctx, [
						440,
						554.37,
						659.25,
						880
					]);
				}
			} catch {} finally {
				if (this.externalCtx === ctx) this.externalOutput = prevExternal;
				else this.masterGain = prevMaster;
				window.setTimeout(() => {
					try {
						cueBoost.disconnect();
					} catch {}
				}, 2600);
			}
		};
		const existingCtx = this.getAudioContext();
		if (existingCtx && existingCtx.state === "running") {
			runCue(existingCtx);
			return;
		}
		this.ensureRunningContext(volumeScale).then((ctx) => {
			if (ctx) runCue(ctx);
		});
	}
	playComboSound(multiplier, volumeScale = 1) {
		if (this.isMuted) return;
		this.ensureRunningContext(volumeScale).then((ctx) => {
			if (!ctx || this.isMuted) return;
			try {
				const now = ctx.currentTime;
				const osc = ctx.createOscillator();
				const gain = ctx.createGain();
				const baseFreq = 400 + Math.min(multiplier * 50, 1200);
				osc.type = "triangle";
				osc.frequency.setValueAtTime(baseFreq, now);
				osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.5, now + .12);
				gain.gain.setValueAtTime(.2, now);
				gain.gain.exponentialRampToValueAtTime(.001, now + .15);
				osc.connect(gain);
				gain.connect(this.getOutputNode(ctx));
				osc.start(now);
				osc.stop(now + .16);
			} catch {}
		});
	}
	playHarpChime(ctx, freqs) {
		const now = ctx.currentTime;
		freqs.forEach((freq, index) => {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			const startTime = now + index * .08;
			osc.type = "sine";
			osc.frequency.setValueAtTime(freq, startTime);
			gain.gain.setValueAtTime(0, startTime);
			gain.gain.linearRampToValueAtTime(.18, startTime + .02);
			gain.gain.exponentialRampToValueAtTime(.001, startTime + .6);
			osc.connect(gain);
			gain.connect(this.getOutputNode(ctx));
			osc.start(startTime);
			osc.stop(startTime + .65);
		});
	}
	playSparkleBells(ctx) {
		const now = ctx.currentTime;
		[
			659.25,
			880,
			1046.5,
			1318.51,
			1567.98
		].forEach((f, i) => {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			const startTime = now + i * .06;
			osc.type = "triangle";
			osc.frequency.setValueAtTime(f, startTime);
			gain.gain.setValueAtTime(.15, startTime);
			gain.gain.exponentialRampToValueAtTime(.001, startTime + .45);
			osc.connect(gain);
			gain.connect(this.getOutputNode(ctx));
			osc.start(startTime);
			osc.stop(startTime + .5);
		});
	}
	playDiamondChime(ctx) {
		const now = ctx.currentTime;
		[
			739.99,
			932.33,
			1108.73,
			1479.98
		].forEach((f, i) => {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			const startTime = now + i * .07;
			osc.type = "sine";
			osc.frequency.setValueAtTime(f, startTime);
			gain.gain.setValueAtTime(.16, startTime);
			gain.gain.exponentialRampToValueAtTime(.001, startTime + .8);
			osc.connect(gain);
			gain.connect(this.getOutputNode(ctx));
			osc.start(startTime);
			osc.stop(startTime + .85);
		});
	}
	playRoyalFanfare(ctx) {
		const now = ctx.currentTime;
		[
			{
				f: 261.63,
				t: 0,
				d: .15
			},
			{
				f: 392,
				t: .15,
				d: .15
			},
			{
				f: 523.25,
				t: .3,
				d: .2
			},
			{
				f: 659.25,
				t: .45,
				d: .2
			},
			{
				f: 783.99,
				t: .6,
				d: .7
			},
			{
				f: 1046.5,
				t: .6,
				d: .7
			}
		].forEach((item) => {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			const startTime = now + item.t;
			osc.type = "sawtooth";
			osc.frequency.setValueAtTime(item.f, startTime);
			gain.gain.setValueAtTime(.12, startTime);
			gain.gain.exponentialRampToValueAtTime(.001, startTime + item.d);
			osc.connect(gain);
			gain.connect(this.getOutputNode(ctx));
			osc.start(startTime);
			osc.stop(startTime + item.d + .05);
		});
	}
	playSupercarRev(ctx) {
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "sawtooth";
		osc.frequency.setValueAtTime(90, now);
		osc.frequency.exponentialRampToValueAtTime(420, now + .5);
		osc.frequency.exponentialRampToValueAtTime(220, now + 1.2);
		gain.gain.setValueAtTime(.05, now);
		gain.gain.linearRampToValueAtTime(.2, now + .4);
		gain.gain.exponentialRampToValueAtTime(.001, now + 1.3);
		osc.connect(gain);
		gain.connect(this.getOutputNode(ctx));
		osc.start(now);
		osc.stop(now + 1.35);
		const turboOsc = ctx.createOscillator();
		const turboGain = ctx.createGain();
		turboOsc.type = "sine";
		turboOsc.frequency.setValueAtTime(1200, now + .2);
		turboOsc.frequency.exponentialRampToValueAtTime(3200, now + .6);
		turboGain.gain.setValueAtTime(.06, now + .2);
		turboGain.gain.exponentialRampToValueAtTime(.001, now + .7);
		turboOsc.connect(turboGain);
		turboGain.connect(this.getOutputNode(ctx));
		turboOsc.start(now + .2);
		turboOsc.stop(now + .75);
		this.playFilteredNoise(ctx, {
			startTime: now,
			duration: 1.15,
			filterType: "bandpass",
			startFreq: 260,
			endFreq: 950,
			peakGain: .14
		});
	}
	playYachtCelebration(ctx) {
		const now = ctx.currentTime;
		[329.63, 440].forEach((f) => {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(f, now);
			gain.gain.setValueAtTime(.12, now);
			gain.gain.exponentialRampToValueAtTime(.001, now + .9);
			osc.connect(gain);
			gain.connect(this.getOutputNode(ctx));
			osc.start(now);
			osc.stop(now + .95);
		});
		[.35, .7].forEach((delay) => {
			const popOsc = ctx.createOscillator();
			const popGain = ctx.createGain();
			popOsc.type = "triangle";
			popOsc.frequency.setValueAtTime(600, now + delay);
			popOsc.frequency.exponentialRampToValueAtTime(100, now + delay + .2);
			popGain.gain.setValueAtTime(.15, now + delay);
			popGain.gain.exponentialRampToValueAtTime(.001, now + delay + .22);
			popOsc.connect(popGain);
			popGain.connect(this.getOutputNode(ctx));
			popOsc.start(now + delay);
			popOsc.stop(now + delay + .25);
		});
	}
	playRocketLaunch(ctx) {
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "triangle";
		osc.frequency.setValueAtTime(80, now);
		osc.frequency.exponentialRampToValueAtTime(1100, now + 1.4);
		gain.gain.setValueAtTime(.1, now);
		gain.gain.linearRampToValueAtTime(.22, now + .6);
		gain.gain.exponentialRampToValueAtTime(.001, now + 1.5);
		osc.connect(gain);
		gain.connect(this.getOutputNode(ctx));
		osc.start(now);
		osc.stop(now + 1.55);
		this.playFilteredNoise(ctx, {
			startTime: now,
			duration: 1.35,
			filterType: "lowpass",
			startFreq: 240,
			endFreq: 1600,
			peakGain: .16
		});
	}
	playDragonRoar(ctx) {
		const now = ctx.currentTime;
		const subOsc = ctx.createOscillator();
		const subGain = ctx.createGain();
		subOsc.type = "sawtooth";
		subOsc.frequency.setValueAtTime(150, now);
		subOsc.frequency.exponentialRampToValueAtTime(50, now + 1.2);
		subGain.gain.setValueAtTime(.18, now);
		subGain.gain.exponentialRampToValueAtTime(.001, now + 1.3);
		subOsc.connect(subGain);
		subGain.connect(this.getOutputNode(ctx));
		subOsc.start(now);
		subOsc.stop(now + 1.35);
		this.playFilteredNoise(ctx, {
			startTime: now + .08,
			duration: 1.2,
			filterType: "bandpass",
			startFreq: 700,
			endFreq: 220,
			peakGain: .16
		});
		[
			440,
			660,
			880,
			1320
		].forEach((f, idx) => {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			const st = now + .2 + idx * .1;
			osc.type = "sine";
			osc.frequency.setValueAtTime(f, st);
			gain.gain.setValueAtTime(.12, st);
			gain.gain.exponentialRampToValueAtTime(.001, st + .6);
			osc.connect(gain);
			gain.connect(this.getOutputNode(ctx));
			osc.start(st);
			osc.stop(st + .65);
		});
	}
	/**
	* Synthesized VIP Party Room Entrance Fanfare
	* Three prestige acoustic tiers:
	* - VIP 3–5 (Gold/Platinum): Luminous ascending royal harp chime
	* - VIP 6–8 (Imperial Gem): Rich harmonic chord + crystalline chime cascade
	* - VIP 9–12 (Sovereign Emperor): Grand warm chord bloom + celestial arpeggio shimmer
	*/
	playVipEntryFanfare(vipTier) {
		if (this.isMuted) return;
		this.ensureRunningContext(.9).then((ctx) => {
			if (!ctx || this.isMuted) return;
			try {
				const now = ctx.currentTime;
				const tier = Math.max(1, Math.min(12, Math.floor(Number(vipTier) || 3)));
				if (tier >= 9) {
					this.playFilteredNoise(ctx, {
						startTime: now,
						duration: .45,
						filterType: "bandpass",
						startFreq: 600,
						endFreq: 2400,
						peakGain: .06
					});
					[
						220,
						329.63,
						440
					].forEach((freq) => {
						const osc = ctx.createOscillator();
						const gain = ctx.createGain();
						const filter = ctx.createBiquadFilter();
						osc.type = "triangle";
						osc.frequency.setValueAtTime(freq, now);
						filter.type = "lowpass";
						filter.frequency.setValueAtTime(1400, now);
						filter.frequency.exponentialRampToValueAtTime(2600, now + .55);
						gain.gain.setValueAtTime(.001, now);
						gain.gain.linearRampToValueAtTime(.085, now + .12);
						gain.gain.exponentialRampToValueAtTime(.001, now + 1.35);
						osc.connect(filter);
						filter.connect(gain);
						gain.connect(this.getOutputNode(ctx));
						osc.start(now);
						osc.stop(now + 1.4);
					});
					[
						554.37,
						659.25,
						880,
						1108.73,
						1318.51
					].forEach((freq, idx) => {
						const osc = ctx.createOscillator();
						const gain = ctx.createGain();
						const st = now + .1 + idx * .085;
						osc.type = "sine";
						osc.frequency.setValueAtTime(freq, st);
						gain.gain.setValueAtTime(.001, st);
						gain.gain.linearRampToValueAtTime(.11, st + .02);
						gain.gain.exponentialRampToValueAtTime(.001, st + .85);
						osc.connect(gain);
						gain.connect(this.getOutputNode(ctx));
						osc.start(st);
						osc.stop(st + .9);
					});
				} else if (tier >= 6) {
					this.playFilteredNoise(ctx, {
						startTime: now,
						duration: .35,
						filterType: "highpass",
						startFreq: 900,
						endFreq: 2800,
						peakGain: .045
					});
					[293.66, 440].forEach((freq) => {
						const osc = ctx.createOscillator();
						const gain = ctx.createGain();
						osc.type = "triangle";
						osc.frequency.setValueAtTime(freq, now);
						gain.gain.setValueAtTime(.001, now);
						gain.gain.linearRampToValueAtTime(.07, now + .09);
						gain.gain.exponentialRampToValueAtTime(.001, now + 1.05);
						osc.connect(gain);
						gain.connect(this.getOutputNode(ctx));
						osc.start(now);
						osc.stop(now + 1.1);
					});
					[
						587.33,
						739.99,
						880,
						1174.66
					].forEach((freq, idx) => {
						const osc = ctx.createOscillator();
						const gain = ctx.createGain();
						const st = now + .08 + idx * .08;
						osc.type = "sine";
						osc.frequency.setValueAtTime(freq, st);
						gain.gain.setValueAtTime(.001, st);
						gain.gain.linearRampToValueAtTime(.1, st + .018);
						gain.gain.exponentialRampToValueAtTime(.001, st + .7);
						osc.connect(gain);
						gain.connect(this.getOutputNode(ctx));
						osc.start(st);
						osc.stop(st + .75);
					});
				} else [
					523.25,
					659.25,
					783.99,
					1046.5
				].forEach((freq, idx) => {
					const osc = ctx.createOscillator();
					const gain = ctx.createGain();
					const st = now + idx * .075;
					osc.type = "sine";
					osc.frequency.setValueAtTime(freq, st);
					gain.gain.setValueAtTime(.001, st);
					gain.gain.linearRampToValueAtTime(.095, st + .015);
					gain.gain.exponentialRampToValueAtTime(.001, st + .62);
					osc.connect(gain);
					gain.connect(this.getOutputNode(ctx));
					osc.start(st);
					osc.stop(st + .65);
				});
			} catch {}
		});
	}
	/**
	* Subtle, tactile 'pop-in' glass-bubble UI sound effect triggered whenever
	* a user takes an empty seat in a Party Room.
	* Layered soft upward pitch-pop sine body + gentle lowpass-filtered crystal overtone.
	*/
	playSeatPopIn(volumeScale = .72) {
		if (this.isMuted) return;
		const triggerPop = (ctx) => {
			if (!ctx || this.isMuted || ctx.state !== "running") return;
			try {
				const now = ctx.currentTime;
				const level = Math.max(.15, Math.min(1.2, volumeScale));
				const cueGain = ctx.createGain();
				cueGain.gain.setValueAtTime(level, now);
				cueGain.connect(this.getOutputNode(ctx));
				const popOsc = ctx.createOscillator();
				const popEnv = ctx.createGain();
				popOsc.type = "sine";
				popOsc.frequency.setValueAtTime(290, now);
				popOsc.frequency.exponentialRampToValueAtTime(640, now + .055);
				popOsc.frequency.exponentialRampToValueAtTime(540, now + .115);
				popEnv.gain.setValueAtTime(8e-4, now);
				popEnv.gain.linearRampToValueAtTime(.24, now + .01);
				popEnv.gain.exponentialRampToValueAtTime(8e-4, now + .13);
				popOsc.connect(popEnv);
				popEnv.connect(cueGain);
				popOsc.start(now);
				popOsc.stop(now + .145);
				const shimmerOsc = ctx.createOscillator();
				const shimmerFilter = ctx.createBiquadFilter();
				const shimmerEnv = ctx.createGain();
				const shimmerStart = now + .018;
				shimmerOsc.type = "triangle";
				shimmerOsc.frequency.setValueAtTime(1046.5, shimmerStart);
				shimmerOsc.frequency.exponentialRampToValueAtTime(1318.51, shimmerStart + .075);
				shimmerFilter.type = "lowpass";
				shimmerFilter.frequency.setValueAtTime(3200, shimmerStart);
				shimmerEnv.gain.setValueAtTime(8e-4, shimmerStart);
				shimmerEnv.gain.linearRampToValueAtTime(.085, shimmerStart + .012);
				shimmerEnv.gain.exponentialRampToValueAtTime(8e-4, shimmerStart + .115);
				shimmerOsc.connect(shimmerFilter);
				shimmerFilter.connect(shimmerEnv);
				shimmerEnv.connect(cueGain);
				shimmerOsc.start(shimmerStart);
				shimmerOsc.stop(shimmerStart + .13);
				window.setTimeout(() => {
					try {
						popOsc.disconnect();
						popEnv.disconnect();
						shimmerOsc.disconnect();
						shimmerFilter.disconnect();
						shimmerEnv.disconnect();
						cueGain.disconnect();
					} catch {}
				}, 260);
			} catch {}
		};
		const existingCtx = this.getAudioContext();
		if (existingCtx && existingCtx.state === "running") {
			triggerPop(existingCtx);
			return;
		}
		this.ensureRunningContext(volumeScale).then((ctx) => {
			if (ctx) triggerPop(ctx);
		});
	}
};
var giftSoundEngine = new GiftSoundEngine();
// src/services/audioManager.ts
var MUTE_STORAGE_KEY = "am_gift_sfx_muted";
var VOLUME_STORAGE_KEY = "am_gift_sfx_volume";
var COMBO_SFX_ASSET_PATH = "/audio/gift-combo.mp3";
var VIP_ENTRY_SFX_PATHS = [
	"/audio/vip-entry-gold.mp3",
	"/audio/vip-entry-imperial.mp3",
	"/audio/vip-entry-sovereign.mp3"
];
/**
* Canonical mapping between gift animation triggers and external SFX asset paths.
* High-quality MP3 assets placed in `public/audio/` are preloaded and played cleanly;
* if an asset is not yet hosted, the Web Audio synthesizer fallback handles playback seamlessly.
*/
var GIFT_SFX_ASSET_MAP = {
	sparkle: {
		assetPath: "/audio/gift-sparkle.mp3",
		fallbackAnimationType: "sparkle",
		defaultVolume: .8,
		allowComboPitchShift: true
	},
	heart: {
		assetPath: "/audio/gift-heart.mp3",
		fallbackAnimationType: "heart",
		defaultVolume: .85,
		allowComboPitchShift: true
	},
	ring: {
		assetPath: "/audio/gift-diamond-ring.mp3",
		fallbackAnimationType: "ring",
		defaultVolume: .9
	},
	crown: {
		assetPath: "/audio/gift-crown.mp3",
		fallbackAnimationType: "crown",
		defaultVolume: .95
	},
	car: {
		assetPath: "/audio/gift-supercar.mp3",
		fallbackAnimationType: "car",
		defaultVolume: 1
	},
	yacht: {
		assetPath: "/audio/gift-yacht.mp3",
		fallbackAnimationType: "yacht",
		defaultVolume: .95
	},
	rocket: {
		assetPath: "/audio/gift-rocket.mp3",
		fallbackAnimationType: "rocket",
		defaultVolume: 1
	},
	dragon: {
		assetPath: "/audio/gift-dragon.mp3",
		fallbackAnimationType: "dragon",
		defaultVolume: 1
	}
};
/**
* Optional gift-ID level overrides for named virtual gifts.
*/
var GIFT_ID_SFX_ASSET_MAP = {
	gift_rose: "/audio/gift-rose.mp3",
	gift_ice_cream: "/audio/gift-gelato.mp3",
	gift_heart: "/audio/gift-heart.mp3",
	gift_ring: "/audio/gift-diamond-ring.mp3",
	gift_crown: "/audio/gift-crown.mp3",
	gift_car: "/audio/gift-supercar.mp3",
	gift_yacht: "/audio/gift-yacht.mp3",
	gift_rocket: "/audio/gift-rocket.mp3",
	gift_dragon: "/audio/gift-dragon.mp3"
};
var NOOP = () => {};
var MAX_DECODED_BUFFER_CACHE = 48;
var GiftAudioManager = class {
	constructor() {
		this.ctx = null;
		this.masterGain = null;
		this.compressor = null;
		this.bufferCache = /* @__PURE__ */ new Map();
		this.inflightLoads = /* @__PURE__ */ new Map();
		this.activeSources = /* @__PURE__ */ new Set();
		this.customTriggerOverrides = /* @__PURE__ */ new Map();
		this.muteListeners = /* @__PURE__ */ new Set();
		this.isMuted = false;
		this.masterVolume = .95;
		this.unlocked = false;
		this.listenersAttached = false;
		if (typeof window !== "undefined") {
			try {
				this.isMuted = localStorage.getItem(MUTE_STORAGE_KEY) === "true";
				const savedVol = Number(localStorage.getItem(VOLUME_STORAGE_KEY));
				if (!Number.isNaN(savedVol) && savedVol >= 0 && savedVol <= 1) this.masterVolume = savedVol;
			} catch {}
			giftSoundEngine.setMuted(this.isMuted);
			this.attachGlobalUnlockListeners();
		}
	}
	attachGlobalUnlockListeners() {
		if (typeof window === "undefined" || this.listenersAttached) return;
		this.listenersAttached = true;
		const handleGesture = () => {
			this.unlock();
		};
		const handleVisibility = () => {
			if (document.visibilityState === "visible" && this.ctx && this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
		};
		window.addEventListener("pointerdown", handleGesture, {
			capture: true,
			passive: true
		});
		window.addEventListener("touchstart", handleGesture, {
			capture: true,
			passive: true
		});
		window.addEventListener("click", handleGesture, {
			capture: true,
			passive: true
		});
		window.addEventListener("keydown", handleGesture, {
			capture: true,
			passive: true
		});
		document.addEventListener("visibilitychange", handleVisibility);
	}
	async unlock() {
		const graph = this.ensureAudioGraph();
		const synthUnlock = giftSoundEngine.unlock();
		if (!graph) {
			await synthUnlock;
			return false;
		}
		try {
			if (graph.ctx.state === "suspended") await Promise.race([graph.ctx.resume(), new Promise((resolve) => setTimeout(resolve, 180))]);
			if (!this.unlocked && graph.ctx.state === "running") {
				const silentBuf = graph.ctx.createBuffer(1, 1, graph.ctx.sampleRate || 44100);
				const src = graph.ctx.createBufferSource();
				src.buffer = silentBuf;
				src.connect(graph.ctx.destination);
				src.start(0);
				this.unlocked = true;
			}
			await synthUnlock;
			return graph.ctx.state === "running";
		} catch {
			await synthUnlock;
			return false;
		}
	}
	isContextRunning() {
		return Boolean(this.ctx && this.ctx.state === "running");
	}
	ensureAudioGraph() {
		if (typeof window === "undefined") return null;
		try {
			if (!this.ctx || this.ctx.state === "closed") {
				const AudioCtx = window.AudioContext || window.webkitAudioContext;
				if (!AudioCtx) return null;
				this.ctx = new AudioCtx();
				this.compressor = null;
				this.masterGain = null;
			}
			if (!this.compressor || !this.masterGain) {
				const compressor = this.ctx.createDynamicsCompressor();
				compressor.threshold.setValueAtTime(-12, this.ctx.currentTime);
				compressor.knee.setValueAtTime(16, this.ctx.currentTime);
				compressor.ratio.setValueAtTime(5, this.ctx.currentTime);
				compressor.attack.setValueAtTime(.005, this.ctx.currentTime);
				compressor.release.setValueAtTime(.18, this.ctx.currentTime);
				const gain = this.ctx.createGain();
				gain.gain.setValueAtTime(this.isMuted ? 0 : this.masterVolume, this.ctx.currentTime);
				gain.connect(compressor);
				compressor.connect(this.ctx.destination);
				this.compressor = compressor;
				this.masterGain = gain;
			}
			giftSoundEngine.bindExternalAudioGraph(this.ctx, this.masterGain);
			return {
				ctx: this.ctx,
				masterGain: this.masterGain
			};
		} catch {
			return null;
		}
	}
	async ensureRunningGraph(timeoutMs = 220) {
		const graph = this.ensureAudioGraph();
		if (!graph) return null;
		if (graph.ctx.state === "suspended") try {
			await Promise.race([graph.ctx.resume(), new Promise((resolve) => setTimeout(resolve, timeoutMs))]);
		} catch {}
		return graph;
	}
	cacheDecodedBuffer(key, buffer) {
		this.bufferCache.delete(key);
		this.bufferCache.set(key, {
			status: "decoded",
			buffer
		});
		let decodedCount = 0;
		for (const entry of this.bufferCache.values()) if (entry.status === "decoded") decodedCount += 1;
		if (decodedCount > MAX_DECODED_BUFFER_CACHE) {
			for (const [k, v] of this.bufferCache.entries()) if (v.status === "decoded") {
				this.bufferCache.delete(k);
				decodedCount -= 1;
				if (decodedCount <= MAX_DECODED_BUFFER_CACHE) break;
			}
		}
	}
	getIsMuted() {
		return this.isMuted;
	}
	setMuted(muted) {
		this.isMuted = Boolean(muted);
		giftSoundEngine.setMuted(this.isMuted);
		if (this.masterGain && this.ctx) this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : this.masterVolume, this.ctx.currentTime, .02);
		if (this.isMuted) this.stopAll();
		if (typeof window !== "undefined") try {
			localStorage.setItem(MUTE_STORAGE_KEY, String(this.isMuted));
		} catch {}
		this.muteListeners.forEach((cb) => {
			try {
				cb(this.isMuted);
			} catch {}
		});
	}
	toggleMute() {
		this.setMuted(!this.isMuted);
		return this.isMuted;
	}
	subscribeMute(listener) {
		this.muteListeners.add(listener);
		return () => {
			this.muteListeners.delete(listener);
		};
	}
	getVolume() {
		return this.masterVolume;
	}
	setVolume(volume) {
		const clamped = Math.max(0, Math.min(1, Number(volume) || 0));
		this.masterVolume = clamped;
		if (this.masterGain && this.ctx && !this.isMuted) this.masterGain.gain.setTargetAtTime(clamped, this.ctx.currentTime, .02);
		if (typeof window !== "undefined") try {
			localStorage.setItem(VOLUME_STORAGE_KEY, String(clamped));
		} catch {}
	}
	registerAssetMapping(trigger, assetPath) {
		if (!trigger || !assetPath) return;
		if (this.customTriggerOverrides.get(trigger) === assetPath) return;
		this.customTriggerOverrides.set(trigger, assetPath);
		this.bufferCache.delete(assetPath);
	}
	getAnimationMap() {
		return { ...GIFT_SFX_ASSET_MAP };
	}
	resolveTriggerConfig(giftOrTrigger, giftIdOverride) {
		const isGiftObject = typeof giftOrTrigger === "object" && giftOrTrigger !== null;
		const rawTrigger = isGiftObject ? giftOrTrigger.animationType : String(giftOrTrigger || "");
		const giftId = giftIdOverride || (isGiftObject ? giftOrTrigger.id : rawTrigger.startsWith("gift_") ? rawTrigger : void 0);
		const normalizedAnim = rawTrigger in GIFT_SFX_ASSET_MAP ? rawTrigger : {
			"animate-supercar": "car",
			"animate-rocket-launch": "rocket",
			"animate-dragon-fly": "dragon",
			"animate-yacht": "yacht",
			"animate-crown-drop": "crown",
			"animate-ring-levitate": "ring",
			"animate-petal": "heart",
			"animate-shockwave": "sparkle",
			"animate-float-heart": "sparkle",
			"animate-combo-pop": "sparkle"
		}[rawTrigger] || (giftId ? {
			gift_rose: "sparkle",
			gift_ice_cream: "sparkle",
			gift_heart: "heart",
			gift_ring: "ring",
			gift_crown: "crown",
			gift_car: "car",
			gift_yacht: "yacht",
			gift_rocket: "rocket",
			gift_dragon: "dragon"
		}[giftId] : void 0) || "sparkle";
		const cueConfig = GIFT_SFX_ASSET_MAP[normalizedAnim];
		const candidatePaths = [];
		if (giftId && this.customTriggerOverrides.has(giftId)) candidatePaths.push(this.customTriggerOverrides.get(giftId));
		if (rawTrigger && this.customTriggerOverrides.has(rawTrigger)) candidatePaths.push(this.customTriggerOverrides.get(rawTrigger));
		if (isGiftObject && typeof giftOrTrigger.audioAssetPath === "string" && giftOrTrigger.audioAssetPath.trim()) candidatePaths.push(giftOrTrigger.audioAssetPath.trim());
		if (isGiftObject && typeof giftOrTrigger.animationClassName === "string" && this.customTriggerOverrides.has(giftOrTrigger.animationClassName)) candidatePaths.push(this.customTriggerOverrides.get(giftOrTrigger.animationClassName));
		if (this.customTriggerOverrides.has(normalizedAnim)) candidatePaths.push(this.customTriggerOverrides.get(normalizedAnim));
		if (giftId && GIFT_ID_SFX_ASSET_MAP[giftId]) candidatePaths.push(GIFT_ID_SFX_ASSET_MAP[giftId]);
		candidatePaths.push(cueConfig.assetPath);
		return {
			animationType: normalizedAnim,
			candidatePaths: Array.from(new Set(candidatePaths)),
			cueConfig
		};
	}
	getAssetPath(giftOrTrigger, giftIdOverride) {
		return this.resolveTriggerConfig(giftOrTrigger, giftIdOverride).candidatePaths[0];
	}
	hasDecodedBuffer(cacheKey) {
		return this.bufferCache.get(cacheKey)?.status === "decoded";
	}
	getBufferStats() {
		let decodedCount = 0;
		let missingCount = 0;
		for (const entry of this.bufferCache.values()) if (entry.status === "decoded") decodedCount += 1;
		else missingCount += 1;
		return {
			decodedCount,
			missingCount
		};
	}
	async loadAndDecodeAssetDetailed(assetPath, options = {}) {
		const cacheKey = options.cacheKey || assetPath;
		const cached = this.bufferCache.get(cacheKey);
		if (cached) return cached.status === "decoded" ? { buffer: cached.buffer } : {
			buffer: null,
			reason: "no_audio"
		};
		if (options.signal?.aborted) return {
			buffer: null,
			reason: "timeout"
		};
		const existingInflight = this.inflightLoads.get(cacheKey);
		if (existingInflight) return existingInflight;
		const graph = this.ensureAudioGraph();
		if (!graph || typeof fetch === "undefined") return {
			buffer: null,
			reason: "fetch_failed"
		};
		const isBlobUrl = assetPath.startsWith("blob:");
		const isVideoContainer = /\.(webm|mp4|mov)(\?|$)/i.test(cacheKey);
		const timeoutMs = options.fetchTimeoutMs ?? (isBlobUrl ? 8e3 : isVideoContainer ? 6500 : 3200);
		const cacheMissingOnNetworkError = options.cacheMissingOnNetworkError ?? !isVideoContainer;
		const loadPromise = (async () => {
			let timerId = null;
			const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
			let timedOut = false;
			let externallyAborted = false;
			const onExternalAbort = () => {
				externallyAborted = true;
				controller?.abort();
			};
			if (options.signal) {
				if (options.signal.aborted) return {
					buffer: null,
					reason: "timeout"
				};
				options.signal.addEventListener("abort", onExternalAbort, { once: true });
			}
			try {
				if (controller && timeoutMs > 0) timerId = setTimeout(() => {
					timedOut = true;
					controller.abort();
				}, timeoutMs);
				const res = await fetch(assetPath, {
					cache: isBlobUrl ? "no-store" : "force-cache",
					signal: controller?.signal
				});
				if (!res.ok) {
					if (cacheMissingOnNetworkError && res.status === 404) this.bufferCache.set(cacheKey, { status: "missing" });
					return {
						buffer: null,
						reason: "fetch_failed"
					};
				}
				const contentType = (res.headers.get("content-type") || "").toLowerCase();
				if (contentType.includes("text/html") || contentType.includes("application/json")) {
					this.bufferCache.set(cacheKey, { status: "missing" });
					return {
						buffer: null,
						reason: "no_audio"
					};
				}
				const arrayBuffer = await res.arrayBuffer();
				if (timerId) {
					clearTimeout(timerId);
					timerId = null;
				}
				if (externallyAborted || options.signal?.aborted) return {
					buffer: null,
					reason: "timeout"
				};
				if (arrayBuffer.byteLength < 64) {
					this.bufferCache.set(cacheKey, { status: "missing" });
					return {
						buffer: null,
						reason: "no_audio"
					};
				}
				try {
					const decoded = await graph.ctx.decodeAudioData(arrayBuffer.slice(0));
					if (!decoded || decoded.duration <= .02) {
						this.bufferCache.set(cacheKey, { status: "missing" });
						return {
							buffer: null,
							reason: "no_audio"
						};
					}
					this.cacheDecodedBuffer(cacheKey, decoded);
					return { buffer: decoded };
				} catch {
					if (!isVideoContainer) this.bufferCache.set(cacheKey, { status: "missing" });
					return {
						buffer: null,
						reason: "no_audio"
					};
				}
			} catch {
				if (timedOut || externallyAborted) return {
					buffer: null,
					reason: "timeout"
				};
				if (cacheMissingOnNetworkError) this.bufferCache.set(cacheKey, { status: "missing" });
				return {
					buffer: null,
					reason: "fetch_failed"
				};
			} finally {
				if (timerId) clearTimeout(timerId);
				if (options.signal) options.signal.removeEventListener("abort", onExternalAbort);
				this.inflightLoads.delete(cacheKey);
			}
		})();
		this.inflightLoads.set(cacheKey, loadPromise);
		return loadPromise;
	}
	async loadAndDecodeAsset(assetPath, signal) {
		return (await this.loadAndDecodeAssetDetailed(assetPath, { signal })).buffer;
	}
	async preloadGiftSfx(triggers, options = {}) {
		const keys = triggers && triggers.length > 0 ? triggers : Object.keys(GIFT_SFX_ASSET_MAP);
		const paths = new Set(keys.map((k) => GIFT_SFX_ASSET_MAP[k].assetPath));
		if (!triggers || triggers.length === 0) {
			Object.values(GIFT_ID_SFX_ASSET_MAP).forEach((p) => paths.add(p));
			this.customTriggerOverrides.forEach((p) => paths.add(p));
		}
		paths.add(COMBO_SFX_ASSET_PATH);
		if (options.includeVipEntry !== false) VIP_ENTRY_SFX_PATHS.forEach((p) => paths.add(p));
		if (options.extraPaths) options.extraPaths.forEach((p) => {
			if (typeof p === "string" && p.trim()) paths.add(p.trim());
		});
		const pathList = Array.from(paths).filter((p) => {
			if (p.startsWith("/audio/") && !this.hasDecodedBuffer(p)) {
				this.bufferCache.set(p, { status: "missing" });
				return false;
			}
			return true;
		});
		const total = pathList.length;
		if (total === 0) return {
			decoded: 0,
			total: 0
		};
		const concurrency = Math.max(1, Math.min(6, options.concurrency ?? 4));
		let cursor = 0;
		let done = 0;
		let decoded = 0;
		const worker = async () => {
			while (cursor < pathList.length) {
				if (options.signal?.aborted) return;
				const nextPath = pathList[cursor++];
				if (await this.loadAndDecodeAsset(nextPath, options.signal)) decoded += 1;
				done += 1;
				options.onItemComplete?.(done, total);
			}
		};
		await Promise.all(Array.from({ length: Math.min(concurrency, total) }, () => worker()));
		return {
			decoded,
			total
		};
	}
	async preloadMediaAudioTrack(mediaUrl, options = {}) {
		if (!mediaUrl || options.signal?.aborted) return false;
		const cacheKey = options.cacheKey || mediaUrl;
		const existing = this.bufferCache.get(cacheKey);
		if (existing) return existing.status === "decoded";
		const res = await this.loadAndDecodeAssetDetailed(mediaUrl, {
			cacheKey,
			fetchTimeoutMs: options.fetchTimeoutMs ?? (mediaUrl.startsWith("blob:") ? 8e3 : 4500),
			cacheMissingOnNetworkError: false,
			signal: options.signal
		});
		return Boolean(res.buffer);
	}
	async preloadMediaAudioTracks(entries, options = {}) {
		const deduped = [];
		const seen = /* @__PURE__ */ new Set();
		for (const item of entries) {
			if (!item?.url) continue;
			const key = item.cacheKey || item.url;
			if (seen.has(key)) continue;
			seen.add(key);
			deduped.push({
				url: item.url,
				cacheKey: key
			});
		}
		const total = deduped.length;
		if (total === 0) return {
			decoded: 0,
			skipped: 0,
			failed: 0
		};
		const concurrency = Math.max(1, Math.min(4, options.concurrency ?? 2));
		let cursor = 0;
		let done = 0;
		let decoded = 0;
		let skipped = 0;
		let failed = 0;
		const worker = async () => {
			while (cursor < deduped.length) {
				if (options.signal?.aborted) return;
				const entry = deduped[cursor++];
				const existing = this.bufferCache.get(entry.cacheKey);
				if (existing) {
					if (existing.status === "decoded") decoded += 1;
					else skipped += 1;
					done += 1;
					options.onItemComplete?.(done, total);
					continue;
				}
				if (await this.preloadMediaAudioTrack(entry.url, {
					cacheKey: entry.cacheKey,
					signal: options.signal
				})) decoded += 1;
				else failed += 1;
				done += 1;
				options.onItemComplete?.(done, total);
			}
		};
		await Promise.all(Array.from({ length: Math.min(concurrency, total) }, () => worker()));
		return {
			decoded,
			skipped,
			failed
		};
	}
	async preloadAll() {
		await this.preloadGiftSfx();
	}
	startDecodedBuffer(graph, buffer, volume, playbackRate = 1, offsetSec = 0) {
		try {
			const safeOffset = Math.max(0, offsetSec);
			if (safeOffset >= Math.max(.05, buffer.duration - .05)) return null;
			const source = graph.ctx.createBufferSource();
			source.buffer = buffer;
			source.playbackRate.setValueAtTime(Math.max(.5, Math.min(2, playbackRate)), graph.ctx.currentTime);
			const cueGain = graph.ctx.createGain();
			cueGain.gain.setValueAtTime(Math.max(0, Math.min(1.5, volume)), graph.ctx.currentTime);
			source.connect(cueGain);
			cueGain.connect(graph.masterGain);
			let stopped = false;
			const cleanup = () => {
				if (stopped) return;
				stopped = true;
				this.activeSources.delete(source);
				try {
					source.stop();
				} catch {}
				try {
					source.disconnect();
					cueGain.disconnect();
				} catch {}
			};
			this.activeSources.add(source);
			source.onended = () => {
				stopped = true;
				this.activeSources.delete(source);
				try {
					source.disconnect();
					cueGain.disconnect();
				} catch {}
			};
			source.start(0, safeOffset);
			return cleanup;
		} catch {
			return null;
		}
	}
	/**
	* Voice-Safe Embedded Media Audio Player:
	* Demuxes & decodes the embedded audio track from WebM / MP4 / MOV gift videos through
	* Web Audio API so EVERY user (sender + passive remote listeners) hears crystal-clear
	* gift sound alongside live Agora Party Voice — with ZERO Android AudioFocus loss and
	* ZERO <video> autoplay NotAllowedError!
	*/
	async playMediaAudioTrack(mediaUrl, options = {}) {
		if (this.isMuted || !mediaUrl) return {
			played: false,
			reason: "muted",
			stop: NOOP
		};
		if (!await this.ensureRunningGraph(240)) return {
			played: false,
			reason: "context_unavailable",
			stop: NOOP
		};
		const decodedRes = await this.loadAndDecodeAssetDetailed(mediaUrl, {
			cacheKey: options.cacheKey || mediaUrl,
			fetchTimeoutMs: options.fetchTimeoutMs ?? (mediaUrl.startsWith("blob:") ? 8e3 : 2800),
			cacheMissingOnNetworkError: false
		});
		if (this.isMuted) return {
			played: false,
			reason: "muted",
			stop: NOOP
		};
		if (!decodedRes.buffer) return {
			played: false,
			reason: decodedRes.reason || "no_audio",
			stop: NOOP
		};
		const activeGraph = await this.ensureRunningGraph(140);
		if (!activeGraph || this.isMuted) return {
			played: false,
			reason: this.isMuted ? "muted" : "context_unavailable",
			stop: NOOP
		};
		const offsetSec = Math.max(0, Number(options.getOffsetSec?.() ?? 0) || 0);
		const volume = typeof options.volume === "number" ? options.volume : .78;
		const playbackRate = typeof options.playbackRate === "number" ? options.playbackRate : 1;
		const stopHandle = this.startDecodedBuffer(activeGraph, decodedRes.buffer, volume, playbackRate, offsetSec);
		if (!stopHandle) return {
			played: false,
			reason: "context_unavailable",
			stop: NOOP
		};
		return {
			played: true,
			stop: stopHandle
		};
	}
	async playGiftSfx(giftOrTrigger, options = {}) {
		if (this.isMuted) return "muted";
		const { animationType, candidatePaths, cueConfig } = this.resolveTriggerConfig(giftOrTrigger, options.giftId);
		const comboCount = Number(options.comboCount || 1);
		const effectiveVolume = typeof options.volume === "number" ? options.volume : cueConfig.defaultVolume;
		const computedPlaybackRate = options.playbackRate ?? (cueConfig.allowComboPitchShift && comboCount > 1 ? 1 + Math.min(comboCount - 1, 10) * .03 : 1);
		const graph = await this.ensureRunningGraph(260);
		let playedFromAsset = false;
		if (graph && !this.isMuted) for (const path of candidatePaths) {
			const cached = this.bufferCache.get(path);
			if (cached?.status === "missing") continue;
			if (path.startsWith("/audio/") && cached?.status !== "decoded") {
				this.bufferCache.set(path, { status: "missing" });
				continue;
			}
			const buffer = cached?.status === "decoded" ? cached.buffer : await this.loadAndDecodeAsset(path);
			if (this.isMuted) return "muted";
			if (buffer && this.startDecodedBuffer(graph, buffer, effectiveVolume, computedPlaybackRate)) {
				playedFromAsset = true;
				break;
			}
		}
		if (!playedFromAsset && !this.isMuted) giftSoundEngine.play(animationType, effectiveVolume);
		if (comboCount > 1 && !options.skipComboSfx && !this.isMuted) this.playComboSfx(comboCount);
		return playedFromAsset ? "asset" : "synth";
	}
	async playComboSfx(multiplier) {
		if (this.isMuted) return "muted";
		const rate = 1 + Math.min(Math.max(multiplier - 1, 0), 14) * .04;
		const cached = this.bufferCache.get(COMBO_SFX_ASSET_PATH);
		const graph = await this.ensureRunningGraph(180);
		if (graph && cached?.status !== "missing") {
			const buffer = cached?.status === "decoded" ? cached.buffer : await this.loadAndDecodeAsset(COMBO_SFX_ASSET_PATH);
			if (this.isMuted) return "muted";
			if (buffer && this.startDecodedBuffer(graph, buffer, .75, rate)) return "asset";
		}
		giftSoundEngine.playComboSound(multiplier);
		return "synth";
	}
	async playVipEntrySfx(vipTier) {
		if (this.isMuted) return "muted";
		const tier = Math.max(1, Math.min(12, Math.floor(Number(vipTier) || 3)));
		const assetPath = tier >= 9 ? "/audio/vip-entry-sovereign.mp3" : tier >= 6 ? "/audio/vip-entry-imperial.mp3" : "/audio/vip-entry-gold.mp3";
		const cached = this.bufferCache.get(assetPath);
		const graph = await this.ensureRunningGraph(200);
		if (graph && cached?.status !== "missing") {
			const buffer = cached?.status === "decoded" ? cached.buffer : await this.loadAndDecodeAsset(assetPath);
			if (this.isMuted) return "muted";
			if (buffer && this.startDecodedBuffer(graph, buffer, .85, 1)) return "asset";
		}
		giftSoundEngine.playVipEntryFanfare(tier);
		return "synth";
	}
	async playSeatPopIn(options = {}) {
		if (this.isMuted) return "muted";
		if (!await this.ensureRunningGraph(180) || this.isMuted) return this.isMuted ? "muted" : "unavailable";
		const volume = typeof options.volume === "number" ? options.volume : .72;
		giftSoundEngine.playSeatPopIn(volume);
		return "synth";
	}
	stopAll() {
		this.activeSources.forEach((source) => {
			try {
				source.stop();
				source.disconnect();
			} catch {}
		});
		this.activeSources.clear();
	}
};
var audioManager = new GiftAudioManager();
// src/services/virtual-gift-database.ts
/**
* Generates a self-contained, zero-latency SVG badge data URI for a virtual gift thumbnail.
* Works reliably offline, in web preview, and inside Android Capacitor WebView without 404s.
*/
function createGiftThumbnailDataUri(palette) {
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">
  <defs>
    <radialGradient id="glow" cx="50%" cy="44%" r="52%">
      <stop offset="0%" stop-color="${palette.glow}" stop-opacity="0.58"/>
      <stop offset="65%" stop-color="${palette.bgStart}" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="${palette.bgEnd}" stop-opacity="1"/>
    </radialGradient>
    <linearGradient id="rim" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette.ring}" stop-opacity="0.95"/>
      <stop offset="50%" stop-color="#ffffff" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="${palette.glow}" stop-opacity="0.9"/>
    </linearGradient>
  </defs>
  <rect x="6" y="6" width="116" height="116" rx="30" fill="url(#glow)" stroke="url(#rim)" stroke-width="3.5"/>
  <circle cx="64" cy="58" r="36" fill="${palette.glow}" fill-opacity="0.22"/>
  <circle cx="96" cy="28" r="3" fill="#ffffff" fill-opacity="0.75"/>
  <circle cx="30" cy="34" r="2.2" fill="#ffffff" fill-opacity="0.55"/>
  <text x="64" y="76" font-size="56" text-anchor="middle" dominant-baseline="middle">${palette.icon}</text>
</svg>`;
	return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
/**
* Canonical catalog of all available virtual gifts with exact `src/index.css` animation classes,
* thumbnail image URLs, coin costs, and audio asset paths linked to `audioManager`.
*/
var INITIAL_VIRTUAL_GIFT_CATALOG = [
	{
		id: "gift_rose",
		name: "Red Rose",
		icon: "🌹",
		coins: 10,
		costInCoins: 10,
		animationType: "sparkle",
		animationClassName: "animate-combo-pop",
		secondaryAnimationClassNames: ["animate-shockwave", "animate-float-heart"],
		comboAnimationClassName: "animate-combo-pop",
		screenShakeClassName: null,
		thumbnailUrl: createGiftThumbnailDataUri({
			bgStart: "#3B0A26",
			bgEnd: "#16071A",
			glow: "#F43F5E",
			ring: "#FB7185",
			icon: "🌹"
		}),
		thumbnailAssetPath: "/assets/gifts/gift-rose.svg",
		audioAssetPath: "/audio/gift-rose.mp3",
		triggerAudioAssetPath: GIFT_SFX_ASSET_MAP.sparkle.assetPath,
		comboAudioAssetPath: COMBO_SFX_ASSET_PATH,
		defaultAudioVolume: GIFT_SFX_ASSET_MAP.sparkle.defaultVolume,
		tier: "common",
		durationMs: 1900,
		isBannerOnly: true,
		triggersScreenShake: false,
		description: "A fresh scented rose for your favorite host"
	},
	{
		id: "gift_ice_cream",
		name: "Sweet Gelato",
		icon: "🍦",
		coins: 50,
		costInCoins: 50,
		animationType: "sparkle",
		animationClassName: "animate-combo-pop",
		secondaryAnimationClassNames: ["animate-shockwave", "animate-float-heart"],
		comboAnimationClassName: "animate-combo-pop",
		screenShakeClassName: null,
		thumbnailUrl: createGiftThumbnailDataUri({
			bgStart: "#2D1446",
			bgEnd: "#130924",
			glow: "#EC4899",
			ring: "#F9A8D4",
			icon: "🍦"
		}),
		thumbnailAssetPath: "/assets/gifts/gift-gelato.svg",
		audioAssetPath: "/audio/gift-gelato.mp3",
		triggerAudioAssetPath: GIFT_SFX_ASSET_MAP.sparkle.assetPath,
		comboAudioAssetPath: COMBO_SFX_ASSET_PATH,
		defaultAudioVolume: GIFT_SFX_ASSET_MAP.sparkle.defaultVolume,
		tier: "common",
		durationMs: 2e3,
		isBannerOnly: true,
		triggersScreenShake: false,
		description: "Refreshing treat to brighten up the chat"
	},
	{
		id: "gift_heart",
		name: "Heart Sparkle",
		icon: "💖",
		coins: 100,
		costInCoins: 100,
		animationType: "heart",
		animationClassName: "animate-combo-pop",
		secondaryAnimationClassNames: ["animate-petal"],
		comboAnimationClassName: "animate-combo-pop",
		screenShakeClassName: null,
		thumbnailUrl: createGiftThumbnailDataUri({
			bgStart: "#430D39",
			bgEnd: "#190722",
			glow: "#EC4899",
			ring: "#F472B6",
			icon: "💖"
		}),
		thumbnailAssetPath: "/assets/gifts/gift-heart.svg",
		audioAssetPath: "/audio/gift-heart.mp3",
		triggerAudioAssetPath: GIFT_SFX_ASSET_MAP.heart.assetPath,
		comboAudioAssetPath: COMBO_SFX_ASSET_PATH,
		defaultAudioVolume: GIFT_SFX_ASSET_MAP.heart.defaultVolume,
		tier: "rare",
		durationMs: 2e3,
		isBannerOnly: true,
		triggersScreenShake: false,
		description: "Animated pulse of affection and loyalty"
	},
	{
		id: "gift_ring",
		name: "Diamond Ring",
		icon: "💍",
		coins: 520,
		costInCoins: 520,
		animationType: "ring",
		animationClassName: "animate-ring-levitate",
		secondaryAnimationClassNames: [],
		comboAnimationClassName: "animate-combo-pop",
		screenShakeClassName: null,
		thumbnailUrl: createGiftThumbnailDataUri({
			bgStart: "#0B2B45",
			bgEnd: "#071426",
			glow: "#22D3EE",
			ring: "#67E8F9",
			icon: "💍"
		}),
		thumbnailAssetPath: "/assets/gifts/gift-diamond-ring.svg",
		audioAssetPath: "/audio/gift-diamond-ring.mp3",
		triggerAudioAssetPath: GIFT_SFX_ASSET_MAP.ring.assetPath,
		comboAudioAssetPath: COMBO_SFX_ASSET_PATH,
		defaultAudioVolume: GIFT_SFX_ASSET_MAP.ring.defaultVolume,
		tier: "rare",
		durationMs: 7100,
		isBannerOnly: false,
		triggersScreenShake: false,
		description: "Sparkling engagement diamond of prestige"
	},
	{
		id: "gift_crown",
		name: "Alpha Crown",
		icon: "👑",
		coins: 1999,
		costInCoins: 1999,
		animationType: "crown",
		animationClassName: "animate-crown-drop",
		secondaryAnimationClassNames: ["animate-gift-shake"],
		comboAnimationClassName: "animate-combo-pop",
		screenShakeClassName: "animate-gift-shake",
		thumbnailUrl: createGiftThumbnailDataUri({
			bgStart: "#422808",
			bgEnd: "#1B1005",
			glow: "#F59E0B",
			ring: "#FDE047",
			icon: "👑"
		}),
		thumbnailAssetPath: "/assets/gifts/gift-crown.svg",
		audioAssetPath: "/audio/gift-crown.mp3",
		triggerAudioAssetPath: GIFT_SFX_ASSET_MAP.crown.assetPath,
		comboAudioAssetPath: COMBO_SFX_ASSET_PATH,
		defaultAudioVolume: GIFT_SFX_ASSET_MAP.crown.defaultVolume,
		tier: "epic",
		durationMs: 7200,
		isBannerOnly: false,
		triggersScreenShake: true,
		description: "Royal imperial crown of honor"
	},
	{
		id: "gift_car",
		name: "Cyber Supercar",
		icon: "🏎️",
		coins: 4999,
		costInCoins: 4999,
		animationType: "car",
		animationClassName: "animate-supercar",
		secondaryAnimationClassNames: ["animate-gift-shake"],
		comboAnimationClassName: "animate-combo-pop",
		screenShakeClassName: "animate-gift-shake",
		thumbnailUrl: createGiftThumbnailDataUri({
			bgStart: "#2A0F4D",
			bgEnd: "#110724",
			glow: "#A855F7",
			ring: "#C084FC",
			icon: "🏎️"
		}),
		thumbnailAssetPath: "/assets/gifts/gift-supercar.svg",
		audioAssetPath: "/audio/gift-supercar.mp3",
		triggerAudioAssetPath: GIFT_SFX_ASSET_MAP.car.assetPath,
		comboAudioAssetPath: COMBO_SFX_ASSET_PATH,
		defaultAudioVolume: GIFT_SFX_ASSET_MAP.car.defaultVolume,
		tier: "epic",
		durationMs: 7300,
		isBannerOnly: false,
		triggersScreenShake: true,
		description: "Twin-turbo neon supercar road takeover"
	},
	{
		id: "gift_yacht",
		name: "Royal Yacht",
		icon: "🛥️",
		coins: 9999,
		costInCoins: 9999,
		animationType: "yacht",
		animationClassName: "animate-yacht",
		secondaryAnimationClassNames: [],
		comboAnimationClassName: "animate-combo-pop",
		screenShakeClassName: null,
		thumbnailUrl: createGiftThumbnailDataUri({
			bgStart: "#082E3F",
			bgEnd: "#051522",
			glow: "#06B6D4",
			ring: "#38BDF8",
			icon: "🛥️"
		}),
		thumbnailAssetPath: "/assets/gifts/gift-yacht.svg",
		audioAssetPath: "/audio/gift-yacht.mp3",
		triggerAudioAssetPath: GIFT_SFX_ASSET_MAP.yacht.assetPath,
		comboAudioAssetPath: COMBO_SFX_ASSET_PATH,
		defaultAudioVolume: GIFT_SFX_ASSET_MAP.yacht.defaultVolume,
		tier: "legendary",
		durationMs: 7400,
		isBannerOnly: false,
		triggersScreenShake: false,
		description: "Cruise the private neon sea in luxury"
	},
	{
		id: "gift_rocket",
		name: "Galaxy Rocket",
		icon: "🚀",
		coins: 19999,
		costInCoins: 19999,
		animationType: "rocket",
		animationClassName: "animate-rocket-launch",
		secondaryAnimationClassNames: ["animate-gift-shake"],
		comboAnimationClassName: "animate-combo-pop",
		screenShakeClassName: "animate-gift-shake",
		thumbnailUrl: createGiftThumbnailDataUri({
			bgStart: "#3A150B",
			bgEnd: "#140824",
			glow: "#F97316",
			ring: "#FB923C",
			icon: "🚀"
		}),
		thumbnailAssetPath: "/assets/gifts/gift-rocket.svg",
		audioAssetPath: "/audio/gift-rocket.mp3",
		triggerAudioAssetPath: GIFT_SFX_ASSET_MAP.rocket.assetPath,
		comboAudioAssetPath: COMBO_SFX_ASSET_PATH,
		defaultAudioVolume: GIFT_SFX_ASSET_MAP.rocket.defaultVolume,
		tier: "mythic",
		durationMs: 7500,
		isBannerOnly: false,
		triggersScreenShake: true,
		description: "Blast off across the cosmos with orbital sparks"
	},
	{
		id: "gift_dragon",
		name: "Mythic Dragon",
		icon: "🐉",
		coins: 49999,
		costInCoins: 49999,
		animationType: "dragon",
		animationClassName: "animate-dragon-fly",
		secondaryAnimationClassNames: ["animate-gift-shake"],
		comboAnimationClassName: "animate-combo-pop",
		screenShakeClassName: "animate-gift-shake",
		thumbnailUrl: createGiftThumbnailDataUri({
			bgStart: "#470B12",
			bgEnd: "#1A060B",
			glow: "#EF4444",
			ring: "#FBBF24",
			icon: "🐉"
		}),
		thumbnailAssetPath: "/assets/gifts/gift-dragon.svg",
		audioAssetPath: "/audio/gift-dragon.mp3",
		triggerAudioAssetPath: GIFT_SFX_ASSET_MAP.dragon.assetPath,
		comboAudioAssetPath: COMBO_SFX_ASSET_PATH,
		defaultAudioVolume: GIFT_SFX_ASSET_MAP.dragon.defaultVolume,
		tier: "mythic",
		durationMs: 7600,
		isBannerOnly: false,
		triggersScreenShake: true,
		description: "Imperial fire-breathing mythical dragon screen takeover!"
	}
];
/**
* Default animation class mapping from `GiftAnimationType` to `src/index.css` keyframes
* for resolving ad-hoc or legacy persisted gifts that only carry `animationType`.
*/
var ANIMATION_TYPE_TO_CSS_CLASS_MAP = {
	sparkle: {
		primary: "animate-combo-pop",
		secondary: ["animate-shockwave", "animate-float-heart"],
		triggersScreenShake: false
	},
	heart: {
		primary: "animate-combo-pop",
		secondary: ["animate-petal"],
		triggersScreenShake: false
	},
	ring: {
		primary: "animate-ring-levitate",
		secondary: [],
		triggersScreenShake: false
	},
	crown: {
		primary: "animate-crown-drop",
		secondary: ["animate-gift-shake"],
		triggersScreenShake: true
	},
	car: {
		primary: "animate-supercar",
		secondary: ["animate-gift-shake"],
		triggersScreenShake: true
	},
	yacht: {
		primary: "animate-yacht",
		secondary: [],
		triggersScreenShake: false
	},
	rocket: {
		primary: "animate-rocket-launch",
		secondary: ["animate-gift-shake"],
		triggersScreenShake: true
	},
	dragon: {
		primary: "animate-dragon-fly",
		secondary: ["animate-gift-shake"],
		triggersScreenShake: true
	}
};
function inferRarityTierFromCoins(coins) {
	if (coins >= 19999) return "mythic";
	if (coins >= 9999) return "legendary";
	if (coins >= 1999) return "epic";
	if (coins >= 100) return "rare";
	return "common";
}
var VirtualGiftDatabaseService = class {
	constructor(initialCatalog) {
		this.giftMap = /* @__PURE__ */ new Map();
		for (const record of initialCatalog) this.giftMap.set(record.id, { ...record });
		this.syncAudioManagerMappings();
	}
	/**
	* Registers every gift's ID, primary CSS animation class, and animation trigger
	* with `audioManager` so gift playback always resolves the exact `/audio/*.mp3` asset.
	*/
	syncAudioManagerMappings() {
		const dedicatedCssClasses = /* @__PURE__ */ new Set([
			"animate-supercar",
			"animate-rocket-launch",
			"animate-dragon-fly",
			"animate-yacht",
			"animate-crown-drop",
			"animate-ring-levitate"
		]);
		for (const gift of this.giftMap.values()) {
			audioManager.registerAssetMapping(gift.id, gift.audioAssetPath);
			if (dedicatedCssClasses.has(gift.animationClassName)) audioManager.registerAssetMapping(gift.animationClassName, gift.audioAssetPath);
		}
	}
	/**
	* Returns all available virtual gifts sorted ascending by coin cost.
	*/
	getAllGifts() {
		return Array.from(this.giftMap.values()).sort((a, b) => a.costInCoins - b.costInCoins);
	}
	/**
	* Looks up a virtual gift by its unique ID (e.g., `'gift_car'`).
	*/
	getGiftById(id) {
		if (!id) return void 0;
		return this.giftMap.get(id);
	}
	/**
	* Finds a virtual gift matching an exact coin cost (used when reconstructing history events).
	*/
	getGiftByCost(costInCoins) {
		for (const gift of this.giftMap.values()) if (gift.costInCoins === costInCoins || gift.coins === costInCoins) return gift;
	}
	/**
	* Filters virtual gifts by `animationType` trigger (e.g., `'car'`, `'dragon'`).
	*/
	getGiftsByAnimationType(animationType) {
		return this.getAllGifts().filter((g) => g.animationType === animationType);
	}
	/**
	* Filters virtual gifts that use a specific CSS animation class from `src/index.css`
	* either as their primary animation or secondary particle/shake effect.
	*/
	getGiftsByAnimationClass(animationClassName) {
		return this.getAllGifts().filter((g) => g.animationClassName === animationClassName || g.secondaryAnimationClassNames.includes(animationClassName) || g.comboAnimationClassName === animationClassName || g.screenShakeClassName === animationClassName);
	}
	/**
	* Filters virtual gifts by rarity tier (`common`, `rare`, `epic`, `legendary`, `mythic`).
	*/
	getGiftsByTier(tier) {
		return this.getAllGifts().filter((g) => g.tier === tier);
	}
	/**
	* Returns all virtual gifts affordable within the user's current coin balance.
	*/
	getAffordableGifts(coinBalance) {
		const safeBalance = Math.max(0, Number(coinBalance) || 0);
		return this.getAllGifts().filter((g) => g.costInCoins <= safeBalance);
	}
	/**
	* Registers or updates a gift record at runtime and links its audio asset path with `audioManager`.
	*/
	registerGift(record) {
		const normalizedCoins = Math.max(0, Number(record.costInCoins ?? record.coins) || 0);
		const normalized = {
			...record,
			coins: normalizedCoins,
			costInCoins: normalizedCoins
		};
		this.giftMap.set(normalized.id, normalized);
		audioManager.registerAssetMapping(normalized.id, normalized.audioAssetPath);
	}
	/**
	* Resolves a complete `VirtualGiftRecord` from either a gift ID string or a partial/legacy `Gift` object.
	* Ensures callers (`GiftAnimationOverlay`, gift drawers, chat history) always get valid CSS class names,
	* thumbnail URLs, coin costs, and audio asset paths.
	*/
	resolveGiftMetadata(giftOrId) {
		if (typeof giftOrId === "string") {
			const byId = this.getGiftById(giftOrId);
			if (byId) return byId;
			return this.getAllGifts()[0];
		}
		const existing = this.getGiftById(giftOrId.id);
		if (existing) {
			const coins = Number(giftOrId.costInCoins ?? giftOrId.coins ?? existing.costInCoins);
			const isBannerOnly = coins <= 100;
			const rawDuration = Number(giftOrId.durationMs || existing.durationMs) || (isBannerOnly ? 2e3 : 7400);
			const clampedDuration = isBannerOnly ? Math.min(2800, Math.max(1500, rawDuration)) : Math.min(7800, Math.max(7e3, rawDuration));
			return {
				...existing,
				...giftOrId,
				coins,
				costInCoins: coins,
				animationClassName: giftOrId.animationClassName || existing.animationClassName,
				secondaryAnimationClassNames: giftOrId.secondaryAnimationClassNames || existing.secondaryAnimationClassNames,
				thumbnailUrl: giftOrId.thumbnailUrl || existing.thumbnailUrl,
				audioAssetPath: giftOrId.audioAssetPath || existing.audioAssetPath,
				tier: giftOrId.tier || existing.tier,
				durationMs: clampedDuration,
				isBannerOnly,
				triggersScreenShake: isBannerOnly ? false : typeof giftOrId.triggersScreenShake === "boolean" ? giftOrId.triggersScreenShake : existing.triggersScreenShake
			};
		}
		const animType = giftOrId.animationType in ANIMATION_TYPE_TO_CSS_CLASS_MAP ? giftOrId.animationType : "sparkle";
		const cssConfig = ANIMATION_TYPE_TO_CSS_CLASS_MAP[animType];
		const cueConfig = GIFT_SFX_ASSET_MAP[animType];
		const coins = Math.max(0, Number(giftOrId.costInCoins ?? giftOrId.coins) || 10);
		const isBannerOnly = coins <= 100;
		const triggersShake = isBannerOnly ? false : typeof giftOrId.triggersScreenShake === "boolean" ? giftOrId.triggersScreenShake : cssConfig.triggersScreenShake;
		const rawDuration = Number(giftOrId.durationMs) || (isBannerOnly ? 2e3 : coins >= 49999 ? 7600 : coins >= 19999 ? 7500 : 7200);
		const clampedDuration = isBannerOnly ? Math.min(2800, Math.max(1500, rawDuration)) : Math.min(7800, Math.max(7e3, rawDuration));
		return {
			id: giftOrId.id || `gift_custom_${animType}`,
			name: giftOrId.name || "Virtual Gift",
			icon: giftOrId.icon || "🎁",
			coins,
			costInCoins: coins,
			animationType: animType,
			animationClassName: giftOrId.animationClassName || cssConfig.primary,
			secondaryAnimationClassNames: giftOrId.secondaryAnimationClassNames || cssConfig.secondary,
			comboAnimationClassName: "animate-combo-pop",
			screenShakeClassName: triggersShake ? "animate-gift-shake" : null,
			thumbnailUrl: giftOrId.thumbnailUrl || createGiftThumbnailDataUri({
				bgStart: "#2A114B",
				bgEnd: "#110722",
				glow: "#EC4899",
				ring: "#A855F7",
				icon: giftOrId.icon || "🎁"
			}),
			thumbnailAssetPath: `/assets/gifts/${giftOrId.id || "custom-gift"}.svg`,
			audioAssetPath: giftOrId.audioAssetPath || audioManager.getAssetPath(giftOrId),
			triggerAudioAssetPath: cueConfig.assetPath,
			comboAudioAssetPath: COMBO_SFX_ASSET_PATH,
			defaultAudioVolume: cueConfig.defaultVolume,
			tier: giftOrId.tier || inferRarityTierFromCoins(coins),
			durationMs: clampedDuration,
			isBannerOnly,
			triggersScreenShake: triggersShake,
			description: giftOrId.description || "Special virtual gift"
		};
	}
	/**
	* Returns the primary `/audio/*.mp3` asset path associated with a gift or gift ID.
	*/
	getGiftAudioAssetPath(giftOrId) {
		return this.resolveGiftMetadata(giftOrId).audioAssetPath;
	}
	/**
	* Plays the high-quality SFX associated with a gift by resolving its metadata
	* from the database and delegating playback to `audioManager`.
	*/
	playGiftAudio(giftOrId, options = {}) {
		const metadata = this.resolveGiftMetadata(giftOrId);
		return audioManager.playGiftSfx(metadata, {
			giftId: metadata.id,
			volume: options.volume ?? metadata.defaultAudioVolume,
			...options
		});
	}
	/**
	* Preloads all gift SFX assets registered in `virtualGiftDatabase` and `audioManager`.
	*/
	preloadAllGiftAudio() {
		this.syncAudioManagerMappings();
		return audioManager.preloadAll();
	}
};
var virtualGiftDatabase = new VirtualGiftDatabaseService(INITIAL_VIRTUAL_GIFT_CATALOG);
virtualGiftDatabase.getAllGifts();
var getAllVirtualGifts = () => virtualGiftDatabase.getAllGifts();
// src/data/mockData.ts
var CURRENT_USER = {
	id: "user_me_01",
	uniqueId: "AM_100001",
	username: "AlphaUser",
	displayName: "Alpha Member",
	avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
	bio: "Welcome to Alpha Mate Live & Party! 🌟",
	followersCount: 0,
	followingCount: 0,
	likesCount: 0,
	level: 0,
	xp: 0,
	nextLevelXp: 5e4,
	vipTier: 0,
	coins: 0,
	diamonds: 0,
	isVerified: false,
	familyCrew: "Alpha Mate",
	isHost: true,
	friendsCount: 0,
	visitorsCount: 0,
	gender: "male",
	age: 22,
	country: "United States",
	countryFlag: "🇺🇸",
	heldDiamonds: 0,
	activeFrame: "golden_dragon",
	activeHonorTitle: "[VICTOR]"
};
var VIRTUAL_GIFTS = getAllVirtualGifts();
var MOCK_CONVERSATIONS = [];
var MOCK_VIDEOS = [];
var MOCK_TRANSACTIONS = [];
var MOCK_FRIEND_STORIES = [];
// src/services/agencySyncService.ts
/**
* Normalizes agency type strings written by Super Admin or existing Alpha Mate portals.
* Keeps Coin Seller Agency and Host Agency strictly separated.
*/
function normalizeAgencyType(doc) {
	if (!doc || typeof doc !== "object") return null;
	const candidates = [
		doc.type,
		doc.agencyType,
		doc.agency_type,
		doc.category,
		doc.roleType
	];
	for (const candidate of candidates) {
		if (typeof candidate !== "string") continue;
		const cleaned = candidate.trim().toLowerCase().replace(/[\s_-]+/g, " ");
		if (!cleaned) continue;
		if (cleaned === "coin seller" || cleaned === "coin seller agency" || cleaned === "coinseller" || cleaned === "coinseller agency" || cleaned === "coin merchant" || cleaned === "coin agency" || cleaned === "merchant") return "coin_seller";
		if (cleaned === "host agency" || cleaned === "host" || cleaned === "hostagency" || cleaned === "talent agency" || cleaned === "host talent agency") return "host_agency";
	}
	return null;
}
/**
* Strictly determines whether an agency document is Active.
* Hold, On Hold, Suspended, Inactive, Pending, Rejected, or disabled flags never qualify as Active.
*/
function normalizeAgencyStatus(doc) {
	if (!doc || typeof doc !== "object") return "inactive";
	if (doc.isSuspended === true || doc.suspended === true || doc.isBanned === true || doc.isDeleted === true) return "suspended";
	if (doc.onHold === true || doc.isOnHold === true || doc.hold === true) return "hold";
	if (doc.isActive === false || doc.enabled === false) return "inactive";
	const rawStatus = String(doc.status ?? doc.agencyStatus ?? doc.state ?? "").trim().toLowerCase().replace(/[\s_-]+/g, " ");
	if (rawStatus === "active" || rawStatus === "activated" || rawStatus === "approved active") return "active";
	if (rawStatus === "suspended" || rawStatus === "banned" || rawStatus === "blocked" || rawStatus === "revoked") return "suspended";
	if (rawStatus === "hold" || rawStatus === "on hold" || rawStatus === "paused") return "hold";
	return "inactive";
}
/**
* Formats and validates an international WhatsApp phone number for wa.me links.
* Returns isValid: false when empty or fewer than 8 digits so WhatsApp CTA can be hidden/disabled.
*/
function normalizeWhatsAppNumber(raw, displayFallback) {
	const source = typeof raw === "string" && raw.trim() ? raw.trim() : typeof displayFallback === "string" ? displayFallback.trim() : "";
	if (!source) return {
		e164Digits: "",
		display: "",
		isValid: false
	};
	let digits = source.replace(/[^0-9+]/g, "");
	if (digits.startsWith("+")) digits = digits.slice(1);
	else if (digits.startsWith("00")) digits = digits.slice(2);
	digits = digits.replace(/[^0-9]/g, "");
	const isValid = digits.length >= 8 && digits.length <= 15 && !/^0+$/.test(digits);
	const display = typeof displayFallback === "string" && displayFallback.trim() ? displayFallback.trim() : isValid ? `+${digits}` : source;
	return {
		e164Digits: isValid ? digits : "",
		display: isValid ? display : "",
		isValid
	};
}
function buildWhatsAppUrl(rawNumber, message) {
	const info = normalizeWhatsAppNumber(rawNumber);
	if (!info.isValid || !info.e164Digits) return null;
	const encoded = encodeURIComponent(message);
	return `https://wa.me/${info.e164Digits}?text=${encoded}`;
}
function openExternalWhatsApp(url) {
	if (!url) return;
	try {
		const anchor = document.createElement("a");
		anchor.href = url;
		anchor.target = "_blank";
		anchor.rel = "noopener noreferrer";
		document.body.appendChild(anchor);
		anchor.click();
		document.body.removeChild(anchor);
	} catch {
		window.location.href = url;
	}
}
function normalizeRequestStatus(raw) {
	const value = String(raw || "").trim().toLowerCase();
	if (value === "approved" || value === "active" || value === "accepted") return "approved";
	if (value === "rejected" || value === "declined" || value === "denied" || value === "cancelled") return "rejected";
	return "pending";
}
function firstNonEmptyString(...values) {
	for (const val of values) if (typeof val === "string" && val.trim().length > 0) return val.trim();
	return "";
}
function deriveShortTag(name, code) {
	const fromCode = code.replace(/^AM[-_]?[A-Z]{2}[-_]?/i, "").replace(/[^A-Za-z0-9]/g, "");
	if (fromCode.length >= 2 && fromCode.length <= 6) return fromCode.toUpperCase();
	return name.replace(/[^A-Za-z0-9]/g, "").slice(0, 5).toUpperCase() || "HOST";
}
/**
* Normalizes any Firestore `/agencies/{agencyId}` document from either Super Admin or Alpha Mate portal
* into one canonical structure using `agencyId`.
*/
function normalizeOfficialAgencyDoc(doc) {
	if (!doc || typeof doc !== "object") return null;
	const type = normalizeAgencyType(doc);
	if (!type) return null;
	const status = normalizeAgencyStatus(doc);
	const agencyId = firstNonEmptyString(doc.agencyId, doc.id);
	if (!agencyId) return null;
	const agencyName = firstNonEmptyString(doc.agencyName, doc.name, doc.title, type === "coin_seller" ? "Official Coin Seller Agency" : "Official Host Agency");
	const agencyCode = firstNonEmptyString(doc.agencyCode, doc.code, doc.referenceCode, agencyId.slice(0, 12).toUpperCase());
	const agencyTag = firstNonEmptyString(doc.agencyTag, doc.tag, deriveShortTag(agencyName, agencyCode)).slice(0, 12);
	const logo = firstNonEmptyString(doc.logo, doc.logoUrl, doc.logoURL, doc.photoURL, doc.profileImage, doc.profileImageUrl, doc.avatar, doc.imageUrl, doc.image);
	const ownerUserId = firstNonEmptyString(doc.ownerUserId, doc.ownerId, doc.ownerUid, doc.managerUserId, doc.managerId, doc.managerUid, doc.representativeUserId, doc.representativeUid, doc.userId, doc.uid);
	const ownerName = firstNonEmptyString(doc.ownerName, doc.managerName, doc.ownerDisplayName, doc.representativeName, doc.contactName, doc.owner?.displayName, doc.owner?.name);
	const ownerUniqueId = firstNonEmptyString(doc.ownerUniqueId, doc.ownerAlphaId, doc.owner?.uniqueId);
	const ownerAvatar = firstNonEmptyString(doc.ownerAvatar, doc.ownerPhotoURL, doc.owner?.avatar, doc.owner?.photoURL);
	const rawWa = firstNonEmptyString(doc.whatsappNumber, doc.whatsapp, doc.whatsappPhone, doc.whatsAppNumber, doc.whatsApp, doc.contactWhatsapp, doc.phoneNumber, doc.phone, doc.contactNumber);
	const waInfo = normalizeWhatsAppNumber(rawWa, firstNonEmptyString(doc.whatsappDisplay, rawWa));
	const totalHosts = Math.max(0, Number(doc.totalHosts ?? doc.assignedHostsCount ?? doc.totalAssignedHosts ?? doc.hostsCount ?? doc.activeHostsCount ?? doc.hostCount ?? doc.memberCount ?? 0) || 0);
	const createdAtMs = parseFirestoreTimestampMs(doc.createdAtMs) ?? parseFirestoreTimestampMs(doc.createdAt) ?? parseFirestoreTimestampMs(doc.activatedAt) ?? parseFirestoreTimestampMs(doc.updatedAt) ?? 0;
	const paymentMethods = Array.isArray(doc.paymentMethods) ? doc.paymentMethods.filter((m) => typeof m === "string" && m.trim()).map((m) => m.trim()) : [];
	const rates = Array.isArray(doc.rates) ? doc.rates.filter((r) => r && typeof r === "object" && Number(r.amount) > 0).map((r) => ({
		amount: Number(r.amount) || 0,
		bonus: Number(r.bonus) || 0,
		price: String(r.price || "")
	})) : [];
	return {
		agencyId,
		type,
		status,
		agencyName,
		agencyCode,
		agencyTag,
		tagColor: firstNonEmptyString(doc.tagColor, "#F59E0B"),
		logo,
		badge: firstNonEmptyString(doc.badge, type === "coin_seller" ? "Official Coin Seller Agency" : "Official Host Agency"),
		ownerUserId,
		ownerName,
		ownerUniqueId,
		ownerAvatar,
		whatsappNumber: waInfo.e164Digits ? `+${waInfo.e164Digits}` : "",
		whatsappDisplay: waInfo.display,
		hasValidWhatsApp: waInfo.isValid,
		agencyBalance: resolveCanonicalAgencyBalance(doc),
		isPinSet: Boolean(doc.isPinSet),
		defaultCommissionRate: Math.max(0, Math.min(80, Number(doc.defaultCommissionRate ?? doc.commissionRate ?? 15) || 15)),
		minWeeklyHours: Math.max(0, Number(doc.minWeeklyHours ?? 15) || 15),
		slogan: firstNonEmptyString(doc.slogan, doc.description, doc.bio, type === "coin_seller" ? "Officially activated Alpha Mate Coin Seller Agency." : "Officially activated Alpha Mate Host Agency."),
		isOfficial: doc.isOfficial !== false,
		totalHosts,
		paymentMethods,
		rates,
		createdAtMs,
		raw: doc
	};
}
/**
* Normalizes a Firestore `/agency_requests/{requestId}` document written by the app or Super Admin.
*/
function normalizeHostAgencyRequestDoc(doc) {
	if (!doc || typeof doc !== "object") return null;
	const id = firstNonEmptyString(doc.id, doc.requestId);
	const applicantUid = firstNonEmptyString(doc.applicantUid, doc.userId, doc.applicantUserId, doc.uid, doc.userDocId);
	const agencyId = firstNonEmptyString(doc.agencyId, doc.targetAgencyId);
	if (!id || !applicantUid || !agencyId) return null;
	const createdAtMs = parseFirestoreTimestampMs(doc.createdAtMs) ?? parseFirestoreTimestampMs(doc.createdAt) ?? parseFirestoreTimestampMs(doc.appliedAt) ?? parseFirestoreTimestampMs(doc.submittedAt) ?? parseFirestoreTimestampMs(doc.timestamp) ?? Date.now();
	const createdAtIso = new Date(createdAtMs).toISOString();
	const appliedDate = firstNonEmptyString(doc.appliedDate, new Date(createdAtMs).toLocaleDateString(void 0, {
		month: "short",
		day: "numeric",
		year: "numeric"
	}));
	const reviewedMs = parseFirestoreTimestampMs(doc.reviewedAt);
	return {
		id,
		applicantUid,
		userId: applicantUid,
		userDocId: firstNonEmptyString(doc.userDocId, applicantUid),
		uniqueId: firstNonEmptyString(doc.uniqueId, doc.applicantUniqueId, applicantUid.slice(0, 10)),
		displayName: firstNonEmptyString(doc.displayName, doc.applicantName, "Alpha Mate Creator"),
		username: firstNonEmptyString(doc.username, doc.applicantUsername, "creator"),
		avatar: firstNonEmptyString(doc.avatar, doc.applicantAvatar),
		level: Math.max(0, Number(doc.level ?? doc.applicantLevel ?? 1) || 1),
		agencyId,
		agencyName: firstNonEmptyString(doc.agencyName, doc.targetAgencyName, "Official Host Agency"),
		agencyCode: firstNonEmptyString(doc.agencyCode, doc.code),
		agencyTag: firstNonEmptyString(doc.agencyTag, doc.tag),
		agencyOwnerId: firstNonEmptyString(doc.agencyOwnerId, doc.ownerUserId, doc.ownerId),
		agencyType: firstNonEmptyString(doc.agencyType, doc.requestedAgencyType, "Host Agency"),
		whatsapp: firstNonEmptyString(doc.whatsapp, doc.whatsappNumber, doc.phoneNumber),
		experience: firstNonEmptyString(doc.experience, doc.note, "Host Agency joining request"),
		expectedHours: Math.max(0, Number(doc.expectedHours ?? 15) || 15),
		appliedDate,
		createdAt: createdAtIso,
		createdAtMs,
		reviewedAt: reviewedMs ? new Date(reviewedMs).toISOString() : void 0,
		reviewedBy: firstNonEmptyString(doc.reviewedBy, doc.adminName) || void 0,
		rejectionReason: firstNonEmptyString(doc.rejectionReason, doc.rejectReason, doc.reason, doc.adminNote) || void 0,
		status: normalizeRequestStatus(doc.status)
	};
}
/**
* Resolves the signed-in user's real-time Host Agency membership strictly from Firestore user profile
* and Super Admin-reviewed `agency_requests`. Pending or Rejected requests NEVER activate membership.
*/
function resolveUserHostAgencyMembership(user, myHostRequests, activeHostAgencies) {
	const sortedRequests = [...myHostRequests].sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
	const pendingRequest = sortedRequests.find((r) => r.status === "pending") || null;
	const latestApprovedRequest = sortedRequests.find((r) => r.status === "approved") || null;
	const latestRejectedRequest = sortedRequests.find((r) => r.status === "rejected") || null;
	const rawUserStatus = String(user.hostAgencyStatus || "").trim().toLowerCase();
	const isExplicitlyRejectedOrRemoved = rawUserStatus === "rejected" || rawUserStatus === "removed" || rawUserStatus === "revoked" || rawUserStatus === "suspended" || rawUserStatus === "inactive" || rawUserStatus === "none";
	const isExplicitlyPending = rawUserStatus === "pending" || rawUserStatus === "requested";
	const hasApprovedUserFields = Boolean(user.agencyId) && !isExplicitlyRejectedOrRemoved && !isExplicitlyPending && (rawUserStatus === "active" || rawUserStatus === "approved" || user.isAgencyHost === true || Boolean(user.agencyName) || Boolean(user.agencyTag));
	const hasApprovedRequestWithoutNewerPendingOrReject = Boolean(latestApprovedRequest) && !isExplicitlyRejectedOrRemoved && !isExplicitlyPending && (!latestRejectedRequest || (latestApprovedRequest.createdAtMs || 0) >= (latestRejectedRequest.createdAtMs || 0));
	if (hasApprovedUserFields || hasApprovedRequestWithoutNewerPendingOrReject) {
		const resolvedAgencyId = user.agencyId || latestApprovedRequest?.agencyId || "";
		const matchedAgency = activeHostAgencies.find((a) => a.agencyId === resolvedAgencyId) || null;
		const agencyName = user.agencyName || matchedAgency?.agencyName || latestApprovedRequest?.agencyName || "Official Host Agency";
		const agencyCode = user.agencyCode || matchedAgency?.agencyCode || latestApprovedRequest?.agencyCode || resolvedAgencyId;
		const agencyTag = user.agencyTag || matchedAgency?.agencyTag || latestApprovedRequest?.agencyTag || deriveShortTag(agencyName, agencyCode);
		const ownerUserId = user.agencyOwnerId || matchedAgency?.ownerUserId || latestApprovedRequest?.agencyOwnerId || "";
		const ownerName = user.agencyOwnerName || matchedAgency?.ownerName || "Agency Owner";
		const waInfo = normalizeWhatsAppNumber(matchedAgency?.whatsappNumber, matchedAgency?.whatsappDisplay);
		return {
			isActiveMember: true,
			status: "active",
			agencyId: resolvedAgencyId,
			agencyName,
			agencyCode,
			agencyTag,
			agencyLogo: matchedAgency?.logo || "",
			ownerUserId,
			ownerName,
			whatsappNumber: waInfo.e164Digits ? `+${waInfo.e164Digits}` : "",
			whatsappDisplay: waInfo.display,
			hasValidWhatsApp: waInfo.isValid,
			joinedAt: user.agencyJoinedAt || latestApprovedRequest?.reviewedAt || latestApprovedRequest?.appliedDate,
			pendingRequest,
			latestRejectedRequest,
			matchedAgency
		};
	}
	if (pendingRequest || isExplicitlyPending) return {
		isActiveMember: false,
		status: "pending",
		agencyId: pendingRequest?.agencyId || "",
		agencyName: pendingRequest?.agencyName || "",
		agencyCode: pendingRequest?.agencyCode || "",
		agencyTag: pendingRequest?.agencyTag || "",
		agencyLogo: "",
		ownerUserId: pendingRequest?.agencyOwnerId || "",
		ownerName: "",
		whatsappNumber: "",
		whatsappDisplay: "",
		hasValidWhatsApp: false,
		pendingRequest,
		latestRejectedRequest,
		matchedAgency: null
	};
	if (latestRejectedRequest || rawUserStatus === "rejected") return {
		isActiveMember: false,
		status: "rejected",
		agencyId: "",
		agencyName: latestRejectedRequest?.agencyName || "",
		agencyCode: latestRejectedRequest?.agencyCode || "",
		agencyTag: "",
		agencyLogo: "",
		ownerUserId: "",
		ownerName: "",
		whatsappNumber: "",
		whatsappDisplay: "",
		hasValidWhatsApp: false,
		pendingRequest: null,
		latestRejectedRequest,
		matchedAgency: null
	};
	return {
		isActiveMember: false,
		status: "none",
		agencyId: "",
		agencyName: "",
		agencyCode: "",
		agencyTag: "",
		agencyLogo: "",
		ownerUserId: "",
		ownerName: "",
		whatsappNumber: "",
		whatsappDisplay: "",
		hasValidWhatsApp: false,
		pendingRequest: null,
		latestRejectedRequest: null,
		matchedAgency: null
	};
}
// src/services/reelsService.ts
/**
* Alpha Mate Reels Service
* Integrates Cloudflare R2 video storage via Worker API and Cloud Firestore
*/
var ENV_WORKER_URL = "".trim().replace(/\/$/, "");
var ENV_RAILWAY_URL = "".trim().replace(/\/$/, "") || "https://api.alphamate.app";
var WORKER_API_BASE = ENV_WORKER_URL || "https://alpha-mate-reels-api.alphamateapp.workers.dev";
var MAX_VIDEO_SIZE_BYTES = 104857600;
var R2_MEDIA_DOMAIN = "".trim().replace(/\/$/, "") || "https://media.alphamate.app";
var SUPPORTED_VIDEO_FORMATS = [
	"video/mp4",
	"video/webm",
	"video/quicktime",
	"video/x-m4v",
	"video/x-matroska"
];
function isNativeCapacitorRuntime() {
	if (typeof window === "undefined") return false;
	if (window.Capacitor?.isNativePlatform?.()) return true;
	return window.location.protocol === "capacitor:" || window.location.protocol === "file:";
}
function getReelUploadEndpoints() {
	const directWorkerUrl = `${WORKER_API_BASE}/upload`;
	const railwayProxyUrl = ENV_RAILWAY_URL && /^https?:\/\//i.test(ENV_RAILWAY_URL) ? `${ENV_RAILWAY_URL}/api/reels/upload` : null;
	if (isNativeCapacitorRuntime()) return [...railwayProxyUrl ? [railwayProxyUrl] : [], directWorkerUrl];
	const host = typeof window !== "undefined" ? window.location.hostname.toLowerCase() : "";
	const isCustomDirectDomain = host === "alphamate.app" || host === "www.alphamate.app";
	const sameOriginProxyUrl = "/api/reels/upload";
	if (isCustomDirectDomain) return [directWorkerUrl, sameOriginProxyUrl];
	return [
		sameOriginProxyUrl,
		...railwayProxyUrl && railwayProxyUrl !== `${window?.location?.origin}/api/reels/upload` ? [railwayProxyUrl] : [],
		directWorkerUrl
	];
}
function getReelDeleteEndpoints(videoKey) {
	const encodedKey = encodeURIComponent(videoKey);
	const directWorkerUrl = `${WORKER_API_BASE}/reels/${encodedKey}`;
	const sameOriginProxyUrl = `/api/reels/${encodedKey}`;
	const railwayProxyUrl = ENV_RAILWAY_URL && /^https?:\/\//i.test(ENV_RAILWAY_URL) ? `${ENV_RAILWAY_URL}/api/reels/${encodedKey}` : null;
	if (isNativeCapacitorRuntime()) return [...railwayProxyUrl ? [railwayProxyUrl] : [], directWorkerUrl];
	const host = typeof window !== "undefined" ? window.location.hostname.toLowerCase() : "";
	if (host === "alphamate.app" || host === "www.alphamate.app") return [directWorkerUrl, sameOriginProxyUrl];
	return [
		sameOriginProxyUrl,
		...railwayProxyUrl ? [railwayProxyUrl] : [],
		directWorkerUrl
	];
}
function normalizeVideoMimeType(file, mimeType) {
	const baseMime = (mimeType || file?.type || "").split(";")[0].trim().toLowerCase();
	if (SUPPORTED_VIDEO_FORMATS.includes(baseMime)) return mimeType && mimeType.toLowerCase().startsWith(baseMime) ? mimeType : baseMime;
	const fileName = (file?.name || "").toLowerCase();
	if (fileName.endsWith(".webm")) return "video/webm";
	if (fileName.endsWith(".mov")) return "video/quicktime";
	if (fileName.endsWith(".m4v")) return "video/x-m4v";
	if (fileName.endsWith(".mkv")) return "video/x-matroska";
	if (fileName.endsWith(".3gp") || baseMime === "video/3gpp" || baseMime === "video/3gpp2" || baseMime.startsWith("video/") || baseMime === "" || baseMime === "application/octet-stream") return "video/mp4";
	return baseMime;
}
/**
* Get a fresh Firebase ID token for authenticated API requests
*/
async function getFreshIdToken() {
	const currentUser = auth.currentUser;
	if (!currentUser) throw new Error("You must be signed in with Firebase to perform this action.");
	return await currentUser.getIdToken(true);
}
/**
* Validate video file size and format before initiating upload
*/
function validateVideoFile(file, mimeType) {
	if (!file) return {
		valid: false,
		error: "No video file provided."
	};
	if (file.size === 0) return {
		valid: false,
		error: "Selected video file is empty."
	};
	if (file.size > 104857600) return {
		valid: false,
		error: `Video size (${(file.size / 1048576).toFixed(1)} MB) exceeds maximum allowed limit of 100 MB.`
	};
	const normalizedMime = normalizeVideoMimeType(file, mimeType).split(";")[0].trim().toLowerCase();
	if (!(normalizedMime.startsWith("video/") || SUPPORTED_VIDEO_FORMATS.includes(normalizedMime))) return {
		valid: false,
		error: `Unsupported video format (${mimeType}). Supported formats: MP4, WebM, MOV.`
	};
	return { valid: true };
}
var RetryableUploadEndpointError = class extends Error {
	constructor(message) {
		super(message);
		this.name = "RetryableUploadEndpointError";
	}
};
var CHUNK_UPLOAD_THRESHOLD_BYTES = 2097152;
var UPLOAD_CHUNK_SIZE_BYTES = 4194304;
function sendSingleXhrRequest(uploadUrl, payload, extraHeaders, idToken, timeoutMs, onLoadedBytes) {
	return new Promise((resolve, reject) => {
		const xhr = new XMLHttpRequest();
		xhr.open("POST", uploadUrl, true);
		xhr.timeout = timeoutMs;
		xhr.setRequestHeader("Authorization", `Bearer ${idToken}`);
		for (const [k, v] of Object.entries(extraHeaders)) xhr.setRequestHeader(k, v);
		if (xhr.upload && onLoadedBytes) xhr.upload.onprogress = (event) => {
			if (event.lengthComputable && event.total > 0) onLoadedBytes(event.loaded, event.total);
		};
		xhr.onload = () => {
			resolve({
				status: xhr.status,
				responseText: xhr.responseText
			});
		};
		xhr.onerror = () => {
			reject(new RetryableUploadEndpointError("Network or CORS error while reaching video upload endpoint."));
		};
		xhr.ontimeout = () => {
			reject(/* @__PURE__ */ new Error("Upload timed out. Video could not be uploaded within time limit."));
		};
		xhr.send(payload);
	});
}
function normalizeR2UploadPayload(payload, fallbackContentType = "video/mp4") {
	if (!payload || typeof payload !== "object") return null;
	const candidate = payload.result && typeof payload.result === "object" ? payload.result : payload.data && typeof payload.data === "object" ? payload.data : payload;
	let videoUrl = String(candidate.videoUrl || candidate.url || payload.videoUrl || payload.url || "").trim();
	let videoKey = String(candidate.videoKey || candidate.key || candidate.objectKey || candidate.video_key || payload.videoKey || payload.key || payload.objectKey || "").trim();
	if (!videoKey && videoUrl) try {
		videoKey = new URL(videoUrl).pathname.replace(/^\/+/, "");
	} catch {}
	if (!videoKey) return null;
	if (!videoUrl) videoUrl = `${R2_MEDIA_DOMAIN}/${videoKey.replace(/^\/+/, "")}`;
	return {
		success: true,
		videoKey,
		videoUrl,
		size: Number(candidate.size ?? payload.size ?? 0),
		contentType: String(candidate.contentType || payload.contentType || fallbackContentType),
		uid: String(candidate.uid || payload.uid || auth.currentUser?.uid || ""),
		createdAt: String(candidate.createdAt || payload.createdAt || (/* @__PURE__ */ new Date()).toISOString())
	};
}
function parseUploadResponse(status, responseText, fallbackContentType = "video/mp4") {
	let responseJson = null;
	try {
		responseJson = JSON.parse(responseText);
	} catch {}
	if (status >= 200 && status < 300) {
		const normalized = normalizeR2UploadPayload(responseJson, fallbackContentType);
		if (normalized) return normalized;
		throw new RetryableUploadEndpointError(responseJson?.error || `Incomplete upload response from Reels API (HTTP ${status})`);
	}
	if (status === 403 || status === 404 || status === 405 || status === 502 || status === 503) throw new RetryableUploadEndpointError(responseJson?.error || `Upload endpoint unavailable (${status})`);
	if (status === 401) throw new Error("Firebase authentication failed or session expired. Please re-login.");
	if (status === 413) throw new Error("Server-side check: Video exceeds the 100 MB file size limit.");
	if (status === 415) throw new Error(`Reels API rejected format: ${responseJson?.error || "Unsupported video format."}`);
	if (status === 504) throw new Error("Server timed out while transferring video to Cloudflare R2. Please retry.");
	throw new Error(responseJson?.error || `Upload failed with HTTP status ${status}`);
}
async function sendVideoViaXhr(uploadUrl, file, contentType, idToken, onProgress) {
	const { status, responseText } = await sendSingleXhrRequest(uploadUrl, file, { "Content-Type": contentType }, idToken, 3e5, (loaded, total) => {
		const percent = Math.min(99, Math.round(loaded / total * 100));
		onProgress?.(percent);
	});
	const result = parseUploadResponse(status, responseText, contentType);
	onProgress?.(100);
	return result;
}
async function uploadViaChunkedProxy(proxyUploadUrl, file, contentType, idToken, onProgress) {
	const basePrefix = proxyUploadUrl.replace(/\/upload$/, "");
	const chunkUrl = `${basePrefix}/upload-chunk`;
	const completeUrl = `${basePrefix}/upload-complete`;
	const uploadId = `reel_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
	const totalChunks = Math.ceil(file.size / UPLOAD_CHUNK_SIZE_BYTES);
	let uploadedBaseBytes = 0;
	for (let chunkIndex = 0; chunkIndex < totalChunks; chunkIndex += 1) {
		const start = chunkIndex * UPLOAD_CHUNK_SIZE_BYTES;
		const end = Math.min(file.size, start + UPLOAD_CHUNK_SIZE_BYTES);
		const rawChunkSlice = file.slice(start, end);
		let chunkPayload = rawChunkSlice;
		try {
			const chunkBuffer = await rawChunkSlice.arrayBuffer();
			chunkPayload = new Blob([chunkBuffer], { type: "application/octet-stream" });
		} catch {
			chunkPayload = rawChunkSlice;
		}
		let attempt = 0;
		while (true) {
			attempt += 1;
			try {
				const { status, responseText } = await sendSingleXhrRequest(chunkUrl, chunkPayload, {
					"Content-Type": "application/octet-stream",
					"X-Upload-Id": uploadId,
					"X-Chunk-Index": String(chunkIndex)
				}, idToken, 12e4, (loaded) => {
					const overall = uploadedBaseBytes + loaded;
					const pct = Math.min(88, Math.round(overall / file.size * 88));
					onProgress?.(pct);
				});
				if (status === 404 || status === 405) throw new RetryableUploadEndpointError("Chunked upload route not supported on this endpoint");
				if (status === 401) throw new Error("Firebase authentication failed or session expired. Please re-login.");
				if (status === 413) throw new Error("Server-side check: Video exceeds the 100 MB file size limit.");
				if (status < 200 || status >= 300) {
					const parsed = (() => {
						try {
							return JSON.parse(responseText);
						} catch {
							return null;
						}
					})();
					throw new Error(parsed?.error || `Chunk ${chunkIndex + 1} failed (${status})`);
				}
				break;
			} catch (err) {
				if (err instanceof RetryableUploadEndpointError && attempt === 1) throw err;
				if (err?.message?.includes("authentication failed") || err?.message?.includes("exceeds the 100 MB") || attempt >= 3) throw err;
				await new Promise((r) => setTimeout(r, 700 * attempt));
			}
		}
		uploadedBaseBytes += rawChunkSlice.size;
		onProgress?.(Math.min(89, Math.round(uploadedBaseBytes / file.size * 88)));
	}
	onProgress?.(90);
	const completeUrlPayload = JSON.stringify({
		uploadId,
		totalChunks,
		contentType
	});
	let completeRes = null;
	let completeErr = null;
	for (let attempt = 1; attempt <= 3; attempt += 1) try {
		completeRes = await fetch(completeUrl, {
			method: "POST",
			headers: {
				Authorization: `Bearer ${idToken}`,
				"Content-Type": "application/json"
			},
			body: completeUrlPayload
		});
		completeErr = null;
		break;
	} catch (err) {
		completeErr = err;
		if (attempt < 3) await new Promise((r) => setTimeout(r, 800 * attempt));
	}
	if (!completeRes) throw new RetryableUploadEndpointError(completeErr?.message || "Unable to trigger upload completion on server.");
	const completeText = await completeRes.text();
	let completeJson = null;
	try {
		completeJson = JSON.parse(completeText);
	} catch {
		completeJson = null;
	}
	if (completeRes.status !== 202 && !completeJson?.asyncJob) {
		const result = parseUploadResponse(completeRes.status, completeText, contentType);
		onProgress?.(100);
		return result;
	}
	const jobId = String(completeJson?.jobId || uploadId);
	const statusUrl = `${basePrefix}/upload-status/${encodeURIComponent(jobId)}`;
	const pollDeadline = Date.now() + 33e4;
	let consecutivePollFailures = 0;
	while (Date.now() < pollDeadline) {
		await new Promise((r) => setTimeout(r, 1200));
		let statusRes;
		try {
			statusRes = await fetch(statusUrl, {
				method: "GET",
				headers: { Authorization: `Bearer ${idToken}` }
			});
			consecutivePollFailures = 0;
		} catch (pollErr) {
			consecutivePollFailures += 1;
			if (consecutivePollFailures >= 8) throw new Error(pollErr?.message || "Lost connection while finalizing video upload.");
			continue;
		}
		const statusJson = await statusRes.json().catch(() => null);
		if (!statusRes.ok && statusRes.status === 404) throw new Error("Upload session expired while transferring to Cloudflare R2. Please retry.");
		if (statusJson?.status === "uploading") {
			const total = Number(statusJson.totalBytes) || file.size;
			const sent = Number(statusJson.bytesTransferred) || 0;
			const ratio = total > 0 ? Math.min(1, sent / total) : 0;
			onProgress?.(Math.min(99, 90 + Math.round(ratio * 9)));
			continue;
		}
		if (statusJson?.status === "completed") {
			const normalized = normalizeR2UploadPayload(statusJson?.result ?? statusJson, contentType);
			if (normalized) {
				onProgress?.(100);
				return normalized;
			}
			throw new RetryableUploadEndpointError("Upload completed on server without returning a valid video key.");
		}
		if (statusJson?.status === "failed") return parseUploadResponse(Number(statusJson.statusCode) || 502, JSON.stringify({ error: statusJson.error || "Cloudflare R2 upload failed." }), contentType);
	}
	throw new Error("Video finalization timed out while transferring to Cloudflare R2. Please retry.");
}
/**
* Upload raw video bytes to Cloudflare R2 (via same-origin proxy or Cloudflare Worker)
* Uses XMLHttpRequest for genuine upload progress tracking with chunked proxy & CORS-safe fallback.
*/
async function uploadVideoToR2(file, mimeType, onProgress) {
	const validation = validateVideoFile(file, mimeType);
	if (!validation.valid) throw new Error(validation.error);
	const safeContentType = normalizeVideoMimeType(file, mimeType);
	const idToken = await getFreshIdToken();
	const endpoints = getReelUploadEndpoints();
	let lastError = null;
	for (const endpoint of endpoints) {
		const isProxyEndpoint = endpoint.endsWith("/api/reels/upload");
		try {
			if (isProxyEndpoint && file.size > CHUNK_UPLOAD_THRESHOLD_BYTES) try {
				return await uploadViaChunkedProxy(endpoint, file, safeContentType, idToken, onProgress);
			} catch (chunkErr) {
				if (chunkErr instanceof RetryableUploadEndpointError) return await sendVideoViaXhr(endpoint, file, safeContentType, idToken, onProgress);
				throw chunkErr;
			}
			return await sendVideoViaXhr(endpoint, file, safeContentType, idToken, onProgress);
		} catch (err) {
			if (err instanceof RetryableUploadEndpointError) {
				lastError = err;
				continue;
			}
			throw err;
		}
	}
	throw new Error(lastError?.message || "Unable to upload video to Cloudflare R2 right now. Please check your connection and retry.");
}
/**
* Delete a video object from Cloudflare R2 via Worker DELETE endpoint or proxy
*/
async function deleteVideoFromR2(videoKey) {
	if (!videoKey) return false;
	const idToken = await getFreshIdToken();
	const endpoints = getReelDeleteEndpoints(videoKey);
	let lastError = null;
	for (const endpoint of endpoints) try {
		const response = await fetch(endpoint, {
			method: "DELETE",
			headers: { Authorization: `Bearer ${idToken}` }
		});
		if (response.status === 404 || response.status === 405 || response.status === 502) {
			lastError = /* @__PURE__ */ new Error(`Delete endpoint unavailable (${response.status})`);
			continue;
		}
		if (!response.ok) {
			const errorData = await response.json().catch(() => ({}));
			throw new Error(errorData?.error || `Failed to delete video from R2 (HTTP ${response.status})`);
		}
		return !!(await response.json().catch(() => ({ success: true }))).success;
	} catch (err) {
		lastError = err instanceof Error ? err : new Error(String(err));
	}
	if (lastError) throw lastError;
	return false;
}
/**
* Save Reel metadata to Cloud Firestore with Orphan Cleanup Guarantee
*/
async function saveReelMetadataToFirestore(r2Result, input) {
	const currentUser = auth.currentUser;
	if (!currentUser) throw new Error("User is not authenticated");
	const rawThumb = (input.thumbnailUrl || input.creator.avatar || currentUser.photoURL || "").trim();
	const safeThumbnailUrl = rawThumb && rawThumb.length <= 2048 ? rawThumb : currentUser.photoURL && currentUser.photoURL.length <= 2048 ? currentUser.photoURL : "";
	const safeCreatorAvatar = input.creator.avatar && input.creator.avatar.length <= 2048 ? input.creator.avatar : currentUser.photoURL && currentUser.photoURL.length <= 2048 ? currentUser.photoURL : "";
	const normalizedVisibility = input.visibility === "private" || input.visibility === "friends" ? input.visibility : "public";
	const path = "reels";
	const reelDocData = {
		uid: currentUser.uid,
		videoKey: String(r2Result.videoKey).slice(0, 256),
		videoUrl: String(r2Result.videoUrl).slice(0, 1024),
		title: (input.title.trim() || "Alpha Moment").slice(0, 256),
		caption: input.caption.trim().slice(0, 2e3),
		tags: (input.tags || []).slice(0, 15),
		...safeThumbnailUrl ? { thumbnailUrl: safeThumbnailUrl } : {},
		createdAt: serverTimestamp(),
		updatedAt: serverTimestamp(),
		likesCount: 0,
		commentsCount: 0,
		viewsCount: 0,
		sharesCount: 0,
		visibility: normalizedVisibility,
		status: "active",
		creator: {
			id: currentUser.uid,
			uniqueId: input.creator.uniqueId || currentUser.uid.slice(0, 8),
			displayName: input.creator.displayName || currentUser.displayName || "Alpha Creator",
			username: input.creator.username || "creator",
			avatar: safeCreatorAvatar,
			level: Number(input.creator.level ?? 0),
			vipTier: Number(input.creator.vipTier ?? 0),
			isVerified: !!input.creator.isVerified,
			isAccountVerified: !!input.creator.isAccountVerified
		}
	};
	try {
		return (await addDoc(collection(db, "reels"), reelDocData)).id;
	} catch (error) {
		console.error("Firestore reel save failed, initiating orphan cleanup in R2...", error);
		await deleteVideoFromR2(r2Result.videoKey).catch((cleanupErr) => {
			console.warn("Failed to cleanup orphaned R2 video:", cleanupErr);
		});
		handleFirestoreError(error, OperationType.CREATE, path);
	}
}
/**
* Complete Reel Publish Pipeline:
* 1. Validates inputs
* 2. Uploads raw video to Cloudflare R2
* 3. Saves verified metadata in Firestore
* 4. Cleans up orphaned R2 object if Firestore write fails
*/
async function publishReel(input) {
	const r2Result = await uploadVideoToR2(input.videoFile, input.mimeType, input.onProgress);
	return {
		reelId: await saveReelMetadataToFirestore(r2Result, input),
		videoUrl: r2Result.videoUrl
	};
}
/**
* Permanently Delete a Reel:
* Deletes both the R2 video object and the Firestore document
*/
async function deleteReel(reelId, videoKey) {
	if (!auth.currentUser) throw new Error("User is not authenticated");
	if (videoKey) try {
		await deleteVideoFromR2(videoKey);
	} catch (r2Err) {
		console.warn("R2 deletion warning:", r2Err);
	}
	const path = `reels/${reelId}`;
	try {
		await deleteDoc(doc(db, "reels", reelId));
	} catch (error) {
		handleFirestoreError(error, OperationType.DELETE, path);
	}
}
/**
* Real-time subscription to active public reels from Firestore
*/
function subscribeToActiveReels(onUpdate, limitCount = 50) {
	const path = "reels";
	const reelsQuery = query(collection(db, "reels"), where("status", "==", "active"), where("visibility", "==", "public"), orderBy("createdAt", "desc"), limit(limitCount));
	return onSnapshot(reelsQuery, (snapshot) => {
		onUpdate(snapshot.docs.map((docSnap) => {
			const data = docSnap.data();
			return {
				id: docSnap.id,
				uid: data.uid || "",
				videoKey: data.videoKey || "",
				videoUrl: data.videoUrl || "",
				caption: data.caption || "",
				title: data.title || "",
				tags: data.tags || [],
				thumbnailUrl: data.thumbnailUrl || "",
				createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : data.createdAt || "",
				updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate().toISOString() : data.updatedAt || "",
				likesCount: Math.max(0, Number(data.likesCount) || 0),
				commentsCount: Math.max(0, Number(data.commentsCount) || 0),
				viewsCount: Math.max(0, Number(data.viewsCount) || 0),
				sharesCount: Math.max(0, Number(data.sharesCount) || 0),
				musicTitle: typeof data.musicTitle === "string" ? data.musicTitle : void 0,
				musicArtist: typeof data.musicArtist === "string" ? data.musicArtist : void 0,
				visibility: data.visibility || "public",
				status: data.status || "active",
				creator: data.creator || {
					id: data.uid,
					displayName: "Alpha Creator",
					username: "creator",
					avatar: ""
				}
			};
		}));
	}, (error) => {
		console.warn("Reels real-time listener error:", error);
		handleSnapshotListenerError(error, OperationType.LIST, path);
	});
}
/**
* Real-time subscription to a specific creator's public active reels so profile totals
* (Likes, Comments, Views) stay live even if the creator's videos are older than the global feed window.
*/
function subscribeToCreatorReels(creatorUid, onUpdate) {
	if (!creatorUid) {
		onUpdate([]);
		return () => {};
	}
	const path = "reels";
	const creatorQuery = query(collection(db, "reels"), where("uid", "==", creatorUid), where("status", "==", "active"), where("visibility", "==", "public"));
	return onSnapshot(creatorQuery, (snapshot) => {
		onUpdate(snapshot.docs.map((docSnap) => {
			const data = docSnap.data();
			return {
				id: docSnap.id,
				uid: data.uid || creatorUid,
				videoKey: data.videoKey || "",
				videoUrl: data.videoUrl || "",
				caption: data.caption || "",
				title: data.title || "",
				tags: data.tags || [],
				thumbnailUrl: data.thumbnailUrl || "",
				createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : data.createdAt || "",
				updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate().toISOString() : data.updatedAt || "",
				likesCount: Math.max(0, Number(data.likesCount) || 0),
				commentsCount: Math.max(0, Number(data.commentsCount) || 0),
				viewsCount: Math.max(0, Number(data.viewsCount) || 0),
				sharesCount: Math.max(0, Number(data.sharesCount) || 0),
				musicTitle: typeof data.musicTitle === "string" ? data.musicTitle : void 0,
				musicArtist: typeof data.musicArtist === "string" ? data.musicArtist : void 0,
				visibility: data.visibility || "public",
				status: data.status || "active",
				creator: data.creator || {
					id: data.uid || creatorUid,
					displayName: "Alpha Creator",
					username: "creator",
					avatar: ""
				}
			};
		}));
	}, (error) => {
		console.warn("Creator reels real-time listener error:", error);
		handleSnapshotListenerError(error, OperationType.LIST, path);
	});
}
/**
* Increment views count on reel playback
*/
async function incrementReelViews(reelId) {
	if (!reelId || reelId.startsWith("vid_")) return;
	try {
		await updateDoc(doc(db, "reels", reelId), { viewsCount: increment(1) });
	} catch {}
}
/**
* Increment shares count on reel share
*/
async function incrementReelShares(reelId) {
	if (!reelId || reelId.startsWith("vid_")) return;
	try {
		await updateDoc(doc(db, "reels", reelId), { sharesCount: increment(1) });
	} catch {}
}
/**
* Like / Unlike a Reel in Firestore.
* `willLike === true` increments likesCount by +1; `willLike === false` decrements by -1.
*/
async function toggleReelLike(reelId, willLike) {
	if (!reelId || reelId.startsWith("vid_")) return;
	try {
		await updateDoc(doc(db, "reels", reelId), { likesCount: increment(willLike ? 1 : -1) });
	} catch (error) {
		console.warn("Failed to toggle reel like in Firestore:", error);
	}
}
/**
* Post comment on a Reel
*/
async function addReelComment(reelId, text, user) {
	if (!reelId || !text.trim()) return;
	const currentUser = auth.currentUser;
	if (!currentUser) throw new Error("Must be signed in to comment");
	const commentData = {
		uid: currentUser.uid,
		user: user.displayName,
		avatar: user.avatar,
		text: text.trim(),
		createdAt: serverTimestamp()
	};
	await addDoc(collection(db, "reels", reelId, "comments"), commentData);
	await updateDoc(doc(db, "reels", reelId), { commentsCount: increment(1) }).catch(() => {});
}
/**
* Subscribe to comments for a specific Reel
*/
function subscribeToReelComments(reelId, onUpdate) {
	const commentsQuery = query(collection(db, "reels", reelId, "comments"), orderBy("createdAt", "desc"), limit(50));
	return onSnapshot(commentsQuery, (snapshot) => {
		onUpdate(snapshot.docs.map((docSnap) => {
			const d = docSnap.data();
			let timeStr = "Just now";
			if (d.createdAt?.toDate) {
				const diffMs = Date.now() - d.createdAt.toDate().getTime();
				const mins = Math.floor(diffMs / 6e4);
				if (mins < 1) timeStr = "Just now";
				else if (mins < 60) timeStr = `${mins}m ago`;
				else timeStr = `${Math.floor(mins / 60)}h ago`;
			}
			return {
				id: docSnap.id,
				user: d.user || "User",
				avatar: d.avatar,
				text: d.text || "",
				time: timeStr
			};
		}));
	}, (err) => {
		console.warn("Comments listener error:", err);
	});
}
// src/services/realtimeSocket.ts
var PRODUCTION_API_URL = "https://api.alphamate.app";
var RECONNECT_BASE_MS = 800;
var RECONNECT_MAX_MS = 12e3;
var HEARTBEAT_MS = 15e3;
var ZOMBIE_SOCKET_TIMEOUT_MS = 38e3;
var CONNECT_HANDSHAKE_TIMEOUT_MS = 12e3;
var OUTBOX_TTL_MS = 6e4;
function resolveBackendHttpBase() {
	"".trim();
	return PRODUCTION_API_URL;
}
function buildWebSocketUrl(idToken) {
	return `${resolveBackendHttpBase().replace(/^https:\/\//i, "wss://").replace(/^http:\/\//i, "ws://")}/ws?token=${encodeURIComponent(idToken)}&batch=1&seq=1`;
}
var RealtimeSocketService = class {
	constructor() {
		this.ws = null;
		this.isAuthed = false;
		this.supportsServerBatching = false;
		this.supportsServerSequencing = false;
		this.maxServerBatchSize = 40;
		this.isConnecting = false;
		this.manuallyDisconnected = false;
		this.reconnectAttempts = 0;
		this.reconnectTimer = null;
		this.pingTimer = null;
		this.connectTimeoutTimer = null;
		this.lastServerActivityAt = 0;
		this.networkListenersBound = false;
		this.activeJoinedRoom = null;
		this.lastRoomSeqByKey = /* @__PURE__ */ new Map();
		this.pendingOutbox = [];
		this.discoveryListeners = /* @__PURE__ */ new Set();
		this.roomListeners = /* @__PURE__ */ new Map();
		this.roomBatchListeners = /* @__PURE__ */ new Map();
		this.bindNetworkRecoveryListeners();
	}
	isServerBatchingSupported() {
		return this.supportsServerBatching;
	}
	isServerSequencingSupported() {
		return this.supportsServerSequencing;
	}
	updateRoomLastSeq(roomType, roomId, seq) {
		if (!roomId || !Number.isFinite(seq) || seq < 0) return;
		this.lastRoomSeqByKey.set(`${roomType}:${roomId}`, Math.floor(seq));
	}
	bindNetworkRecoveryListeners() {
		if (this.networkListenersBound || typeof window === "undefined") return;
		this.networkListenersBound = true;
		const recoverNow = () => {
			if (this.manuallyDisconnected || !auth.currentUser) return;
			if (typeof navigator !== "undefined" && navigator.onLine === false) return;
			const isZombie = this.ws && this.ws.readyState === WebSocket.OPEN && this.lastServerActivityAt > 0 && Date.now() - this.lastServerActivityAt > ZOMBIE_SOCKET_TIMEOUT_MS;
			if (!this.ws || this.ws.readyState !== WebSocket.OPEN || !this.isAuthed || isZombie) this.forceReconnect();
			else this.sendRaw({ type: "ping" });
		};
		window.addEventListener("online", recoverNow);
		window.addEventListener("pageshow", recoverNow);
		if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => {
			if (document.visibilityState === "visible") recoverNow();
		});
	}
	ensureConnected() {
		if (typeof window === "undefined" || typeof WebSocket === "undefined") return;
		if (!auth.currentUser) return;
		this.bindNetworkRecoveryListeners();
		this.manuallyDisconnected = false;
		if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) return;
		this.connectInternal().catch(() => {});
	}
	disconnect() {
		this.manuallyDisconnected = true;
		this.activeJoinedRoom = null;
		this.lastRoomSeqByKey.clear();
		this.pendingOutbox = [];
		this.clearTimers();
		if (this.ws) {
			try {
				this.ws.onopen = null;
				this.ws.onmessage = null;
				this.ws.onerror = null;
				this.ws.onclose = null;
				this.ws.close();
			} catch {}
			this.ws = null;
		}
		this.isAuthed = false;
		this.supportsServerBatching = false;
		this.supportsServerSequencing = false;
		this.isConnecting = false;
	}
	async forceReconnect() {
		if (typeof window === "undefined" || typeof WebSocket === "undefined") return;
		if (!auth.currentUser) return;
		this.manuallyDisconnected = false;
		this.reconnectAttempts = 0;
		this.clearTimers();
		if (this.ws) {
			try {
				this.ws.onopen = null;
				this.ws.onmessage = null;
				this.ws.onerror = null;
				this.ws.onclose = null;
				this.ws.close();
			} catch {}
			this.ws = null;
		}
		this.isAuthed = false;
		this.supportsServerBatching = false;
		this.supportsServerSequencing = false;
		this.isConnecting = false;
		await this.connectInternal().catch(() => {});
	}
	clearTimers() {
		if (this.reconnectTimer) {
			clearTimeout(this.reconnectTimer);
			this.reconnectTimer = null;
		}
		if (this.pingTimer) {
			clearInterval(this.pingTimer);
			this.pingTimer = null;
		}
		if (this.connectTimeoutTimer) {
			clearTimeout(this.connectTimeoutTimer);
			this.connectTimeoutTimer = null;
		}
	}
	async connectInternal() {
		if (this.isConnecting || this.manuallyDisconnected) return;
		if (typeof navigator !== "undefined" && navigator.onLine === false) {
			this.scheduleReconnect();
			return;
		}
		const user = auth.currentUser;
		if (!user) return;
		this.isConnecting = true;
		try {
			const idToken = await user.getIdToken();
			if (this.manuallyDisconnected || !auth.currentUser) {
				this.isConnecting = false;
				return;
			}
			const url = buildWebSocketUrl(idToken);
			const socket = new WebSocket(url);
			this.ws = socket;
			this.isAuthed = false;
			this.supportsServerBatching = false;
			this.supportsServerSequencing = false;
			if (this.connectTimeoutTimer) clearTimeout(this.connectTimeoutTimer);
			this.connectTimeoutTimer = setTimeout(() => {
				this.connectTimeoutTimer = null;
				if (this.ws === socket && socket.readyState === WebSocket.CONNECTING) {
					this.isConnecting = false;
					try {
						socket.close();
					} catch {}
					if (!this.manuallyDisconnected && auth.currentUser) this.scheduleReconnect();
				}
			}, CONNECT_HANDSHAKE_TIMEOUT_MS);
			socket.onopen = () => {
				if (this.connectTimeoutTimer) {
					clearTimeout(this.connectTimeoutTimer);
					this.connectTimeoutTimer = null;
				}
				this.isConnecting = false;
				this.reconnectAttempts = 0;
				this.lastServerActivityAt = Date.now();
				this.startPingLoop();
			};
			socket.onmessage = (event) => {
				this.lastServerActivityAt = Date.now();
				this.handleIncomingMessage(event.data);
			};
			socket.onerror = () => {};
			socket.onclose = () => {
				if (this.connectTimeoutTimer) {
					clearTimeout(this.connectTimeoutTimer);
					this.connectTimeoutTimer = null;
				}
				this.isConnecting = false;
				this.isAuthed = false;
				this.supportsServerBatching = false;
				this.supportsServerSequencing = false;
				if (this.ws === socket) this.ws = null;
				if (this.pingTimer) {
					clearInterval(this.pingTimer);
					this.pingTimer = null;
				}
				if (!this.manuallyDisconnected && auth.currentUser) this.scheduleReconnect();
			};
		} catch {
			this.isConnecting = false;
			if (!this.manuallyDisconnected && auth.currentUser) this.scheduleReconnect();
		}
	}
	scheduleReconnect() {
		if (this.reconnectTimer || this.manuallyDisconnected) return;
		const baseDelay = Math.min(RECONNECT_MAX_MS, RECONNECT_BASE_MS * Math.pow(1.6, Math.min(this.reconnectAttempts, 6)));
		const delay = Math.round(baseDelay + Math.random() * 450);
		this.reconnectAttempts += 1;
		this.reconnectTimer = setTimeout(() => {
			this.reconnectTimer = null;
			if (!this.manuallyDisconnected && auth.currentUser) this.connectInternal().catch(() => {});
		}, delay);
	}
	startPingLoop() {
		if (this.pingTimer) clearInterval(this.pingTimer);
		this.pingTimer = setInterval(() => {
			if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
			if (this.lastServerActivityAt > 0 && Date.now() - this.lastServerActivityAt > ZOMBIE_SOCKET_TIMEOUT_MS) {
				this.forceReconnect();
				return;
			}
			this.sendRaw({ type: "ping" });
		}, HEARTBEAT_MS);
	}
	sendRaw(payload) {
		if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
		try {
			this.ws.send(JSON.stringify(payload));
		} catch {}
	}
	sendAuthed(payload) {
		if (!auth.currentUser) return;
		this.ensureConnected();
		if (this.ws && this.ws.readyState === WebSocket.OPEN && this.isAuthed) {
			this.sendRaw(payload);
			return;
		}
		const now = Date.now();
		this.pendingOutbox = this.pendingOutbox.filter((item) => now - item.queuedAtMs < OUTBOX_TTL_MS);
		if (this.pendingOutbox.length < 80) this.pendingOutbox.push({
			payload,
			queuedAtMs: now
		});
	}
	/**
	* Sends multiple real-time socket events grouped into a single `ws:batch` WebSocket packet
	* when supported by the server, falling back transparently to individual frames on older servers.
	*/
	sendBatch(events) {
		if (!auth.currentUser || !Array.isArray(events) || events.length === 0) return {
			packetCount: 0,
			eventCount: 0,
			batched: false
		};
		const validEvents = events.filter((ev) => ev && typeof ev.type === "string");
		if (validEvents.length === 0) return {
			packetCount: 0,
			eventCount: 0,
			batched: false
		};
		if (validEvents.length === 1) {
			this.sendAuthed(validEvents[0]);
			return {
				packetCount: 1,
				eventCount: 1,
				batched: false
			};
		}
		this.ensureConnected();
		if (this.ws && this.ws.readyState === WebSocket.OPEN && this.isAuthed) {
			if (this.supportsServerBatching) {
				const chunkSize = Math.max(10, Math.min(50, this.maxServerBatchSize));
				let packets = 0;
				for (let i = 0; i < validEvents.length; i += chunkSize) {
					const slice = validEvents.slice(i, i + chunkSize);
					if (slice.length === 1) this.sendRaw(slice[0]);
					else this.sendRaw({
						type: "ws:batch",
						events: slice
					});
					packets += 1;
				}
				return {
					packetCount: packets,
					eventCount: validEvents.length,
					batched: true
				};
			}
			for (const ev of validEvents) this.sendRaw(ev);
			return {
				packetCount: validEvents.length,
				eventCount: validEvents.length,
				batched: false
			};
		}
		const now = Date.now();
		this.pendingOutbox = this.pendingOutbox.filter((item) => now - item.queuedAtMs < OUTBOX_TTL_MS);
		for (const ev of validEvents) if (this.pendingOutbox.length < 80) this.pendingOutbox.push({
			payload: ev,
			queuedAtMs: now
		});
		return {
			packetCount: 0,
			eventCount: validEvents.length,
			batched: false
		};
	}
	/**
	* Requests missing sequenced packets `[fromSeq..toSeq]` from the server's room replay buffer.
	*/
	requestRoomSync(roomType, roomId, fromSeq, toSeq, lastSeq, roomSessionId) {
		if (!roomId || !this.ws || this.ws.readyState !== WebSocket.OPEN || !this.isAuthed) return false;
		this.sendRaw({
			type: "room:sync_request",
			roomType,
			roomId,
			fromSeq: Math.max(1, Math.floor(fromSeq)),
			toSeq: Math.max(1, Math.floor(toSeq)),
			...typeof lastSeq === "number" && Number.isFinite(lastSeq) ? { lastSeq: Math.floor(lastSeq) } : {},
			...roomSessionId ? { roomSessionId } : {}
		});
		return true;
	}
	flushOutbox() {
		if (!this.ws || this.ws.readyState !== WebSocket.OPEN || !this.isAuthed) return;
		const outbound = [];
		if (this.activeJoinedRoom) {
			const roomKey = `${this.activeJoinedRoom.roomType}:${this.activeJoinedRoom.roomId}`;
			const knownSeq = this.lastRoomSeqByKey.get(roomKey);
			outbound.push({
				type: "room:join",
				roomType: this.activeJoinedRoom.roomType,
				roomId: this.activeJoinedRoom.roomId,
				profile: this.activeJoinedRoom.profile,
				...typeof this.activeJoinedRoom.initialHeartCount === "number" ? { initialHeartCount: this.activeJoinedRoom.initialHeartCount } : {},
				...this.activeJoinedRoom.roomSessionId ? { roomSessionId: this.activeJoinedRoom.roomSessionId } : {},
				...typeof knownSeq === "number" && knownSeq >= 0 ? { lastSeq: knownSeq } : {}
			});
		}
		const now = Date.now();
		const queue = this.pendingOutbox.splice(0, this.pendingOutbox.length);
		for (const item of queue) if (now - item.queuedAtMs < OUTBOX_TTL_MS) outbound.push(item.payload);
		if (outbound.length === 0) return;
		if (outbound.length === 1 || !this.supportsServerBatching) {
			for (const payload of outbound) this.sendRaw(payload);
			return;
		}
		const chunkSize = Math.max(10, Math.min(50, this.maxServerBatchSize));
		for (let i = 0; i < outbound.length; i += chunkSize) {
			const slice = outbound.slice(i, i + chunkSize);
			if (slice.length === 1) this.sendRaw(slice[0]);
			else this.sendRaw({
				type: "ws:batch",
				events: slice
			});
		}
	}
	dispatchRoomEvents(roomType, roomId, events) {
		if (!roomId || events.length === 0) return;
		const key = `${roomType}:${roomId}`;
		const batchListeners = this.roomBatchListeners.get(key);
		if (batchListeners && batchListeners.size > 0) batchListeners.forEach((cb) => {
			try {
				cb(events);
			} catch {}
		});
		const singleListeners = this.roomListeners.get(key);
		if (singleListeners && singleListeners.size > 0) for (const ev of events) {
			if (ev.type === "room:ack") continue;
			if (ev.type === "room:sync_response") {
				if (ev.snapshotRequired && typeof ev.heartCount === "number") {
					const synthInit = {
						type: "room:state_init",
						roomType,
						roomId,
						roomSessionId: ev.roomSessionId,
						seq: ev.currentSeq,
						heartCount: ev.heartCount,
						viewers: Array.isArray(ev.viewers) ? ev.viewers : [],
						count: Number(ev.count) || (Array.isArray(ev.viewers) ? ev.viewers.length : 0)
					};
					singleListeners.forEach((cb) => {
						try {
							cb(synthInit);
						} catch {}
					});
				}
				if (Array.isArray(ev.events)) for (const recovered of ev.events) {
					if (!recovered || recovered.type === "room:ack" || recovered.type === "room:sync_response") continue;
					singleListeners.forEach((cb) => {
						try {
							cb(recovered);
						} catch {}
					});
				}
				continue;
			}
			singleListeners.forEach((cb) => {
				try {
					cb(ev);
				} catch {}
			});
		}
	}
	isDispatchableRoomEvent(item) {
		return Boolean(item && (item.type === "room:state_init" || item.type === "room:viewers" || item.type === "room:heart" || item.type === "room:signal" || item.type === "room:ack" || item.type === "room:sync_response"));
	}
	processParsedMessage(msg) {
		if (!msg || typeof msg.type !== "string") return;
		if (msg.type === "pong") return;
		if (msg.type === "auth:ok") {
			this.isAuthed = true;
			this.supportsServerBatching = Boolean(msg.capabilities?.batching);
			this.supportsServerSequencing = Boolean(msg.capabilities?.sequencing);
			const serverMax = Number(msg.capabilities?.maxBatchSize);
			if (Number.isFinite(serverMax) && serverMax >= 10) this.maxServerBatchSize = Math.min(50, Math.floor(serverMax));
			this.emitDiscovery({
				type: "discovery:snapshot",
				liveStreams: Array.isArray(msg.liveStreams) ? msg.liveStreams : [],
				partyRooms: Array.isArray(msg.partyRooms) ? msg.partyRooms : []
			});
			this.flushOutbox();
			return;
		}
		if (msg.type === "ws:batch" && Array.isArray(msg.events)) {
			for (const sub of msg.events) if (sub && typeof sub === "object" && sub.type !== "ws:batch") this.processParsedMessage(sub);
			return;
		}
		if (msg.type === "room:batch" && Array.isArray(msg.events)) {
			const roomType = msg.roomType === "live" || msg.roomType === "party" ? msg.roomType : null;
			const roomId = typeof msg.roomId === "string" ? msg.roomId : "";
			if (!roomType || !roomId) return;
			const normalizedEvents = [];
			for (const item of msg.events) if (this.isDispatchableRoomEvent(item)) normalizedEvents.push(item);
			if (normalizedEvents.length > 0) this.dispatchRoomEvents(roomType, roomId, normalizedEvents);
			return;
		}
		if (msg.type === "discovery:snapshot" || msg.type === "live:upsert" || msg.type === "live:remove" || msg.type === "party:upsert" || msg.type === "party:remove") {
			this.emitDiscovery(msg);
			return;
		}
		if (this.isDispatchableRoomEvent(msg)) {
			const roomType = msg.roomType === "live" || msg.roomType === "party" ? msg.roomType : null;
			const roomId = typeof msg.roomId === "string" ? msg.roomId : "";
			if (!roomType || !roomId) return;
			this.dispatchRoomEvents(roomType, roomId, [msg]);
		}
	}
	handleIncomingMessage(rawData) {
		let msg;
		try {
			msg = JSON.parse(String(rawData));
		} catch {
			return;
		}
		this.processParsedMessage(msg);
	}
	emitDiscovery(event) {
		this.discoveryListeners.forEach((cb) => {
			try {
				cb(event);
			} catch {}
		});
	}
	onDiscoveryUpdate(cb) {
		this.discoveryListeners.add(cb);
		this.ensureConnected();
		if (this.ws && this.ws.readyState === WebSocket.OPEN && this.isAuthed) this.sendRaw({ type: "discovery:get" });
		return () => {
			this.discoveryListeners.delete(cb);
		};
	}
	announceLiveStream(stream) {
		if (!stream?.id) return;
		this.sendAuthed({
			type: "live:upsert",
			stream
		});
	}
	removeLiveStream(streamId) {
		if (!streamId) return;
		this.sendAuthed({
			type: "live:remove",
			streamId
		});
	}
	announcePartyRoom(room) {
		if (!room?.id) return;
		this.sendAuthed({
			type: "party:upsert",
			room
		});
	}
	removePartyRoom(roomId) {
		if (!roomId) return;
		this.sendAuthed({
			type: "party:remove",
			roomId
		});
	}
	joinRoom(roomType, roomId, profile, initialHeartCount, roomSessionId) {
		if (!roomId) return;
		this.activeJoinedRoom = {
			roomType,
			roomId,
			profile,
			initialHeartCount,
			roomSessionId
		};
		this.lastRoomSeqByKey.delete(`${roomType}:${roomId}`);
		this.sendAuthed({
			type: "room:join",
			roomType,
			roomId,
			profile,
			...typeof initialHeartCount === "number" ? { initialHeartCount } : {},
			...roomSessionId ? { roomSessionId } : {}
		});
	}
	leaveRoom(roomType, roomId) {
		if (!roomId) return;
		this.lastRoomSeqByKey.delete(`${roomType}:${roomId}`);
		if (this.activeJoinedRoom?.roomType === roomType && this.activeJoinedRoom?.roomId === roomId) this.activeJoinedRoom = null;
		if (this.ws && this.ws.readyState === WebSocket.OPEN && this.isAuthed) this.sendRaw({
			type: "room:leave",
			roomType,
			roomId
		});
	}
	sendHeartTap(roomType, roomId, roomSessionId, count = 1) {
		if (!roomId) return;
		const safeCount = Number.isFinite(count) && count > 1 ? Math.min(25, Math.floor(count)) : 1;
		this.sendAuthed({
			type: "room:heart",
			roomType,
			roomId,
			...roomSessionId ? { roomSessionId } : {},
			...safeCount > 1 ? { count: safeCount } : {}
		});
	}
	sendRoomSignal(roomType, roomId, signal) {
		if (!roomId) return;
		this.sendAuthed({
			type: "room:signal",
			roomType,
			roomId,
			signal
		});
	}
	onRoomEvent(roomType, roomId, cb) {
		const key = `${roomType}:${roomId}`;
		let set = this.roomListeners.get(key);
		if (!set) {
			set = /* @__PURE__ */ new Set();
			this.roomListeners.set(key, set);
		}
		set.add(cb);
		return () => {
			const current = this.roomListeners.get(key);
			if (current) {
				current.delete(cb);
				if (current.size === 0) this.roomListeners.delete(key);
			}
		};
	}
	onRoomBatch(roomType, roomId, cb) {
		const key = `${roomType}:${roomId}`;
		let set = this.roomBatchListeners.get(key);
		if (!set) {
			set = /* @__PURE__ */ new Set();
			this.roomBatchListeners.set(key, set);
		}
		set.add(cb);
		return () => {
			const current = this.roomBatchListeners.get(key);
			if (current) {
				current.delete(cb);
				if (current.size === 0) this.roomBatchListeners.delete(key);
			}
		};
	}
};
var realtimeSocket = new RealtimeSocketService();
// src/services/audioFilter.ts
var VOICE_FILTER_PRESETS = [
	{
		id: "normal",
		label: "Original Voice",
		shortLabel: "Normal",
		emoji: "🎙️",
		description: "Natural clear microphone audio",
		accentGradient: "from-zinc-600 to-zinc-700"
	},
	{
		id: "robot",
		label: "Robot",
		shortLabel: "Robot",
		emoji: "🤖",
		description: "Metallic ring-modulated sci-fi vocoder",
		accentGradient: "from-cyan-500 to-blue-600",
		tag: "Popular"
	},
	{
		id: "chipmunk",
		label: "Chipmunk",
		shortLabel: "Chipmunk",
		emoji: "🐿️",
		description: "Playful high-pitch (+8 semitones) shift",
		accentGradient: "from-amber-400 to-pink-500",
		tag: "Fun"
	},
	{
		id: "deep_echo",
		label: "Deep Echo",
		shortLabel: "Deep Echo",
		emoji: "🌌",
		description: "Deep bass pitch with dramatic hall echo",
		accentGradient: "from-violet-600 to-fuchsia-700",
		tag: "New"
	},
	{
		id: "echo",
		label: "Concert Echo",
		shortLabel: "Echo",
		emoji: "🏔️",
		description: "Lush arena reflection & vocal delay",
		accentGradient: "from-purple-500 to-indigo-600"
	},
	{
		id: "deep",
		label: "Deep Titan",
		shortLabel: "Deep",
		emoji: "🗿",
		description: "Rich low-pitch (-5 semitones) bass voice",
		accentGradient: "from-rose-600 to-purple-800"
	},
	{
		id: "studio",
		label: "Studio Crisp",
		shortLabel: "Studio",
		emoji: "🎧",
		description: "Broadcast EQ presence & vocal warmth",
		accentGradient: "from-emerald-500 to-teal-600"
	}
];
var DEFAULT_SAMPLE_RATE = 48e3;
var AudioFilter = class {
	constructor() {
		this.ctx = null;
		this.sourceNode = null;
		this.destinationNode = null;
		this.masterGainNode = null;
		this.monitorGainNode = null;
		this.analyserNode = null;
		this.analyserData = null;
		this.processedStream = null;
		this.activeInputStream = null;
		this.previewOwnedStream = null;
		this.cleanupNodes = [];
		this.activePreset = "normal";
		this.isMuted = false;
		this.localMonitorEnabled = false;
		this.listeners = /* @__PURE__ */ new Set();
	}
	getPreset() {
		return this.activePreset;
	}
	getPresetMeta(id = this.activePreset) {
		return VOICE_FILTER_PRESETS.find((p) => p.id === id) || VOICE_FILTER_PRESETS[0];
	}
	subscribe(listener) {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}
	notifyListeners() {
		this.listeners.forEach((cb) => {
			try {
				cb(this.activePreset);
			} catch {}
		});
	}
	setPreset(preset) {
		const normalized = VOICE_FILTER_PRESETS.some((p) => p.id === preset) ? preset : "normal";
		if (this.activePreset === normalized) return this.activePreset;
		this.activePreset = normalized;
		this.notifyListeners();
		return this.activePreset;
	}
	setMuted(muted) {
		this.isMuted = Boolean(muted);
		if (this.processedStream) this.processedStream.getAudioTracks().forEach((track) => {
			track.enabled = !this.isMuted;
		});
	}
	isLocalMonitorActive() {
		return this.localMonitorEnabled;
	}
	/**
	* Returns a normalized 0..1 live microphone/processed audio level for UI metering.
	*/
	getLiveAudioLevel() {
		if (!this.analyserNode || !this.analyserData) return 0;
		try {
			this.analyserNode.getByteTimeDomainData(this.analyserData);
			let sumSquares = 0;
			for (let i = 0; i < this.analyserData.length; i++) {
				const normalized = (this.analyserData[i] - 128) / 128;
				sumSquares += normalized * normalized;
			}
			const rms = Math.sqrt(sumSquares / this.analyserData.length);
			return Math.min(1, rms * 3.4);
		} catch {
			return 0;
		}
	}
	/**
	* Enables or disables local headphone/speaker preview monitoring so the user can hear
	* their own modulated voice in real time. Automatically opens a temporary mic stream
	* if no live broadcast input stream is attached yet.
	*/
	async setLocalMonitor(enabled) {
		this.localMonitorEnabled = Boolean(enabled);
		if (!this.localMonitorEnabled) {
			if (this.monitorGainNode && this.ctx) this.monitorGainNode.gain.setTargetAtTime(0, this.ctx.currentTime, .02);
			if (this.previewOwnedStream) {
				const owned = this.previewOwnedStream;
				this.previewOwnedStream = null;
				if (this.activeInputStream === owned) {
					this.teardownGraph(true);
					this.activeInputStream = null;
				}
				owned.getTracks().forEach((t) => {
					try {
						t.stop();
					} catch {}
				});
			}
			return false;
		}
		if (this.monitorGainNode && this.ctx) {
			if (this.ctx.state === "suspended") await this.ctx.resume().catch(() => {});
			this.monitorGainNode.gain.setTargetAtTime(.82, this.ctx.currentTime, .03);
			return true;
		}
		if (this.activeInputStream) {
			await this.attachInputStream(this.activeInputStream, {
				preset: this.activePreset,
				isMuted: false,
				forceGraph: true
			});
			return true;
		}
		if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
			this.localMonitorEnabled = false;
			throw new Error("Microphone preview is not supported on this device.");
		}
		const previewStream = await navigator.mediaDevices.getUserMedia({ audio: {
			echoCancellation: true,
			noiseSuppression: true,
			autoGainControl: true
		} });
		this.previewOwnedStream = previewStream;
		await this.attachInputStream(previewStream, {
			preset: this.activePreset,
			isMuted: false,
			forceGraph: true
		});
		return true;
	}
	async ensureContext() {
		if (typeof window === "undefined") return null;
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return null;
		if (!this.ctx || this.ctx.state === "closed") this.ctx = new AudioCtx({
			latencyHint: "interactive",
			sampleRate: DEFAULT_SAMPLE_RATE
		});
		if (this.ctx.state === "suspended") await this.ctx.resume().catch(() => {});
		return this.ctx;
	}
	teardownGraph(stopOutputTracks) {
		this.cleanupNodes.forEach((fn) => {
			try {
				fn();
			} catch {}
		});
		this.cleanupNodes = [];
		if (this.sourceNode) {
			try {
				this.sourceNode.disconnect();
			} catch {}
			this.sourceNode = null;
		}
		if (this.destinationNode) {
			try {
				this.destinationNode.disconnect();
			} catch {}
			this.destinationNode = null;
		}
		if (this.masterGainNode) {
			try {
				this.masterGainNode.disconnect();
			} catch {}
			this.masterGainNode = null;
		}
		if (this.monitorGainNode) {
			try {
				this.monitorGainNode.disconnect();
			} catch {}
			this.monitorGainNode = null;
		}
		if (this.analyserNode) {
			try {
				this.analyserNode.disconnect();
			} catch {}
			this.analyserNode = null;
			this.analyserData = null;
		}
		if (stopOutputTracks && this.processedStream) {
			this.processedStream.getTracks().forEach((t) => {
				try {
					t.stop();
				} catch {}
			});
			this.processedStream = null;
		}
	}
	/**
	* Connects a raw microphone MediaStream through the currently selected Web Audio modulation graph.
	* When preset is 'normal' and local monitoring is off, returns the raw MediaStream with zero extra latency.
	*/
	async attachInputStream(rawMicStream, options) {
		if (options?.preset) this.setPreset(options.preset);
		if (typeof options?.isMuted === "boolean") this.isMuted = options.isMuted;
		if (this.previewOwnedStream && rawMicStream !== this.previewOwnedStream) {
			this.previewOwnedStream.getTracks().forEach((t) => {
				try {
					t.stop();
				} catch {}
			});
			this.previewOwnedStream = null;
		}
		this.activeInputStream = rawMicStream;
		if (this.activePreset === "normal" && !options?.forceGraph && !this.localMonitorEnabled) {
			this.teardownGraph(true);
			rawMicStream.getAudioTracks().forEach((t) => {
				t.enabled = !this.isMuted;
			});
			return rawMicStream;
		}
		const ctx = await this.ensureContext();
		if (!ctx) return rawMicStream;
		rawMicStream.getAudioTracks().forEach((t) => {
			t.enabled = !this.isMuted;
		});
		this.teardownGraph(true);
		try {
			const source = ctx.createMediaStreamSource(rawMicStream);
			const destination = ctx.createMediaStreamDestination();
			const masterCompressor = ctx.createDynamicsCompressor();
			masterCompressor.threshold.setValueAtTime(-16, ctx.currentTime);
			masterCompressor.knee.setValueAtTime(16, ctx.currentTime);
			masterCompressor.ratio.setValueAtTime(5, ctx.currentTime);
			masterCompressor.attack.setValueAtTime(.004, ctx.currentTime);
			masterCompressor.release.setValueAtTime(.16, ctx.currentTime);
			const masterGain = ctx.createGain();
			masterGain.gain.setValueAtTime(1, ctx.currentTime);
			const analyser = ctx.createAnalyser();
			analyser.fftSize = 256;
			analyser.smoothingTimeConstant = .72;
			const monitorGain = ctx.createGain();
			monitorGain.gain.setValueAtTime(this.localMonitorEnabled ? .82 : 0, ctx.currentTime);
			masterCompressor.connect(masterGain);
			masterGain.connect(analyser);
			masterGain.connect(destination);
			masterGain.connect(monitorGain);
			monitorGain.connect(ctx.destination);
			this.cleanupNodes.push(() => {
				masterCompressor.disconnect();
				masterGain.disconnect();
				analyser.disconnect();
				monitorGain.disconnect();
			});
			switch (this.activePreset) {
				case "robot":
					this.buildRobotChain(ctx, source, masterCompressor);
					break;
				case "chipmunk":
					this.buildPitchShiftChain(ctx, source, masterCompressor, 1.56, {
						formantHz: 2400,
						formantGainDb: 5,
						highpassHz: 180
					});
					break;
				case "deep_echo":
					this.buildDeepEchoChain(ctx, source, masterCompressor);
					break;
				case "deep":
					this.buildPitchShiftChain(ctx, source, masterCompressor, .74, {
						formantHz: 165,
						formantGainDb: 6,
						highpassHz: 60,
						lowpassHz: 4200
					});
					break;
				case "echo":
					this.buildEchoChain(ctx, source, masterCompressor);
					break;
				case "studio":
					this.buildStudioChain(ctx, source, masterCompressor);
					break;
				default: source.connect(masterCompressor);
			}
			this.sourceNode = source;
			this.destinationNode = destination;
			this.masterGainNode = masterGain;
			this.monitorGainNode = monitorGain;
			this.analyserNode = analyser;
			this.analyserData = new Uint8Array(analyser.fftSize);
			this.processedStream = destination.stream;
			this.processedStream.getAudioTracks().forEach((track) => {
				track.enabled = !this.isMuted;
			});
			return this.processedStream;
		} catch (err) {
			console.warn("[AudioFilter] Failed to initialize Web Audio filter graph; falling back to raw mic:", err);
			this.teardownGraph(true);
			return rawMicStream;
		}
	}
	async updateStreamPreset(preset, rawMicStream, options) {
		this.setPreset(preset);
		const input = rawMicStream || this.activeInputStream;
		if (!input) return null;
		return this.attachInputStream(input, {
			preset,
			isMuted: options?.isMuted,
			forceGraph: this.localMonitorEnabled
		});
	}
	/**
	* Deep Echo Voice:
	* Chains the real-time deep pitch-down shifter (0.76x, rich bass warmth) into a spacious
	* damped cavern echo network (125ms early reflection + 275ms feedback echo).
	*/
	buildDeepEchoChain(ctx, input, output) {
		const pitchBus = ctx.createGain();
		pitchBus.gain.setValueAtTime(1.05, ctx.currentTime);
		this.buildPitchShiftChain(ctx, input, pitchBus, .76, {
			formantHz: 170,
			formantGainDb: 5.5,
			highpassHz: 65,
			lowpassHz: 3800
		});
		this.buildEchoChain(ctx, pitchBus, output, {
			earlyDelaySec: .125,
			earlyGainValue: .34,
			echoDelaySec: .275,
			feedbackValue: .46,
			wetGainValue: .58,
			dampingHz: 2100
		});
		this.cleanupNodes.push(() => {
			pitchBus.disconnect();
		});
	}
	/**
	* Robot Voice:
	* High-pass cleanup + resonant bandpass + metallic ring modulation (52Hz sine carrier)
	* + tight 14ms comb delay for futuristic vocoder sheen.
	*/
	buildRobotChain(ctx, input, output) {
		const now = ctx.currentTime;
		const highpass = ctx.createBiquadFilter();
		highpass.type = "highpass";
		highpass.frequency.setValueAtTime(140, now);
		const bandpass = ctx.createBiquadFilter();
		bandpass.type = "bandpass";
		bandpass.frequency.setValueAtTime(1050, now);
		bandpass.Q.setValueAtTime(1.4, now);
		const ringModGain = ctx.createGain();
		ringModGain.gain.setValueAtTime(.55, now);
		const carrierOsc = ctx.createOscillator();
		carrierOsc.type = "sine";
		carrierOsc.frequency.setValueAtTime(52, now);
		const carrierDepth = ctx.createGain();
		carrierDepth.gain.setValueAtTime(.45, now);
		carrierOsc.connect(carrierDepth);
		carrierDepth.connect(ringModGain.gain);
		carrierOsc.start(now);
		const combDelay = ctx.createDelay(.1);
		combDelay.delayTime.setValueAtTime(.014, now);
		const combFeedback = ctx.createGain();
		combFeedback.gain.setValueAtTime(.32, now);
		const wetMix = ctx.createGain();
		wetMix.gain.setValueAtTime(.45, now);
		const dryMix = ctx.createGain();
		dryMix.gain.setValueAtTime(.95, now);
		input.connect(highpass);
		highpass.connect(bandpass);
		bandpass.connect(ringModGain);
		ringModGain.connect(dryMix);
		dryMix.connect(output);
		ringModGain.connect(combDelay);
		combDelay.connect(combFeedback);
		combFeedback.connect(combDelay);
		combDelay.connect(wetMix);
		wetMix.connect(output);
		this.cleanupNodes.push(() => {
			try {
				carrierOsc.stop();
			} catch {}
			carrierOsc.disconnect();
			carrierDepth.disconnect();
			highpass.disconnect();
			bandpass.disconnect();
			ringModGain.disconnect();
			combDelay.disconnect();
			combFeedback.disconnect();
			wetMix.disconnect();
			dryMix.disconnect();
		});
	}
	/**
	* Real-time Dual-Tap Granular Doppler Pitch Shifter (audio-thread native):
	* Runs purely on AudioContext nodes using two 180°-offset DelayNodes modulated by sample-accurate
	* ramp & Hann-window control buffers so pitch shifts cleanly without AudioWorklet CSP or click artifacts.
	*/
	buildPitchShiftChain(ctx, input, output, pitchRatio, eq) {
		const now = ctx.currentTime;
		const windowSec = .055;
		const shiftRateHz = Math.abs(1 - pitchRatio) / windowSec;
		const shiftUp = pitchRatio >= 1;
		const bufferSamples = 2048;
		const sampleRate = ctx.sampleRate;
		const createCycleBuffer = (offset, isGainWindow) => {
			const buf = ctx.createBuffer(1, bufferSamples, sampleRate);
			const data = buf.getChannelData(0);
			for (let i = 0; i < bufferSamples; i++) {
				const phase = (i / bufferSamples + offset) % 1;
				if (isGainWindow) data[i] = Math.sin(Math.PI * phase);
				else data[i] = (shiftUp ? 1 - phase : phase) * windowSec;
			}
			return buf;
		};
		const playbackRate = shiftRateHz * bufferSamples / sampleRate;
		const hp = ctx.createBiquadFilter();
		hp.type = "highpass";
		hp.frequency.setValueAtTime(eq.highpassHz, now);
		const formantPeak = ctx.createBiquadFilter();
		formantPeak.type = "peaking";
		formantPeak.frequency.setValueAtTime(eq.formantHz, now);
		formantPeak.Q.setValueAtTime(1.1, now);
		formantPeak.gain.setValueAtTime(eq.formantGainDb, now);
		const sumGain = ctx.createGain();
		sumGain.gain.setValueAtTime(.9, now);
		let outNode = formantPeak;
		let lp = null;
		if (eq.lowpassHz) {
			lp = ctx.createBiquadFilter();
			lp.type = "lowpass";
			lp.frequency.setValueAtTime(eq.lowpassHz, now);
			formantPeak.connect(lp);
			outNode = lp;
		}
		outNode.connect(output);
		input.connect(hp);
		sumGain.connect(formantPeak);
		const tapSources = [];
		const tapDelays = [];
		const tapGains = [];
		[0, .5].forEach((phaseOffset) => {
			const delayNode = ctx.createDelay(.2);
			delayNode.delayTime.setValueAtTime(0, now);
			const tapGain = ctx.createGain();
			tapGain.gain.setValueAtTime(0, now);
			const delayCtrlSrc = ctx.createBufferSource();
			delayCtrlSrc.buffer = createCycleBuffer(phaseOffset, false);
			delayCtrlSrc.loop = true;
			delayCtrlSrc.playbackRate.setValueAtTime(playbackRate, now);
			const gainCtrlSrc = ctx.createBufferSource();
			gainCtrlSrc.buffer = createCycleBuffer(phaseOffset, true);
			gainCtrlSrc.loop = true;
			gainCtrlSrc.playbackRate.setValueAtTime(playbackRate, now);
			delayCtrlSrc.connect(delayNode.delayTime);
			gainCtrlSrc.connect(tapGain.gain);
			hp.connect(delayNode);
			delayNode.connect(tapGain);
			tapGain.connect(sumGain);
			delayCtrlSrc.start(now);
			gainCtrlSrc.start(now);
			tapSources.push(delayCtrlSrc, gainCtrlSrc);
			tapDelays.push(delayNode);
			tapGains.push(tapGain);
		});
		this.cleanupNodes.push(() => {
			tapSources.forEach((src) => {
				try {
					src.stop();
				} catch {}
				src.disconnect();
			});
			tapDelays.forEach((d) => d.disconnect());
			tapGains.forEach((g) => g.disconnect());
			hp.disconnect();
			sumGain.disconnect();
			formantPeak.disconnect();
			if (lp) lp.disconnect();
		});
	}
	/**
	* Echo / Hall Reflection Network:
	* Crisp dry voice mixed with early reflection and damped hall feedback delay.
	*/
	buildEchoChain(ctx, input, output, params) {
		const now = ctx.currentTime;
		const highpass = ctx.createBiquadFilter();
		highpass.type = "highpass";
		highpass.frequency.setValueAtTime(95, now);
		const dryGain = ctx.createGain();
		dryGain.gain.setValueAtTime(.95, now);
		const earlyDelay = ctx.createDelay(.5);
		earlyDelay.delayTime.setValueAtTime(params?.earlyDelaySec ?? .115, now);
		const earlyGain = ctx.createGain();
		earlyGain.gain.setValueAtTime(params?.earlyGainValue ?? .28, now);
		const echoDelay = ctx.createDelay(1);
		echoDelay.delayTime.setValueAtTime(params?.echoDelaySec ?? .24, now);
		const feedbackDamping = ctx.createBiquadFilter();
		feedbackDamping.type = "lowpass";
		feedbackDamping.frequency.setValueAtTime(params?.dampingHz ?? 2400, now);
		const feedbackGain = ctx.createGain();
		feedbackGain.gain.setValueAtTime(params?.feedbackValue ?? .42, now);
		const wetGain = ctx.createGain();
		wetGain.gain.setValueAtTime(params?.wetGainValue ?? .5, now);
		input.connect(highpass);
		highpass.connect(dryGain);
		dryGain.connect(output);
		highpass.connect(earlyDelay);
		earlyDelay.connect(earlyGain);
		earlyGain.connect(output);
		highpass.connect(echoDelay);
		echoDelay.connect(feedbackDamping);
		feedbackDamping.connect(feedbackGain);
		feedbackGain.connect(echoDelay);
		feedbackDamping.connect(wetGain);
		wetGain.connect(output);
		this.cleanupNodes.push(() => {
			highpass.disconnect();
			dryGain.disconnect();
			earlyDelay.disconnect();
			earlyGain.disconnect();
			echoDelay.disconnect();
			feedbackDamping.disconnect();
			feedbackGain.disconnect();
			wetGain.disconnect();
		});
	}
	/**
	* Studio Crisp:
	* Rumble high-pass (90Hz), warm low-mid boost (220Hz), and vocal presence boost (3.2kHz).
	*/
	buildStudioChain(ctx, input, output) {
		const now = ctx.currentTime;
		const hp = ctx.createBiquadFilter();
		hp.type = "highpass";
		hp.frequency.setValueAtTime(90, now);
		const warmth = ctx.createBiquadFilter();
		warmth.type = "peaking";
		warmth.frequency.setValueAtTime(220, now);
		warmth.Q.setValueAtTime(1, now);
		warmth.gain.setValueAtTime(3, now);
		const presence = ctx.createBiquadFilter();
		presence.type = "peaking";
		presence.frequency.setValueAtTime(3200, now);
		presence.Q.setValueAtTime(1.2, now);
		presence.gain.setValueAtTime(4, now);
		input.connect(hp);
		hp.connect(warmth);
		warmth.connect(presence);
		presence.connect(output);
		this.cleanupNodes.push(() => {
			hp.disconnect();
			warmth.disconnect();
			presence.disconnect();
		});
	}
	dispose(resetPreset = false) {
		this.localMonitorEnabled = false;
		this.teardownGraph(true);
		if (this.previewOwnedStream) {
			this.previewOwnedStream.getTracks().forEach((t) => {
				try {
					t.stop();
				} catch {}
			});
			this.previewOwnedStream = null;
		}
		this.activeInputStream = null;
		if (resetPreset) {
			this.activePreset = "normal";
			this.notifyListeners();
		}
		if (this.ctx && this.ctx.state !== "closed") try {
			this.ctx.close();
		} catch {}
		this.ctx = null;
	}
};
var audioFilter = new AudioFilter();
// src/services/webrtcService.ts
/**
* Cloudflare Realtime SFU + Cloudflare TURN WebRTC Engine for Alpha Mate.
* Implements authentic hardware media capture, Railway-proxied Cloudflare Realtime SFU
* pub/sub sessions, SDP renegotiation, ICE TURN relay, heartbeat/lifecycle cleanup,
* and Voice Activity Analysis for Solo Live Streaming and Multi-Seat Party Voice Rooms.
*
* STRICT PRODUCTION GUARANTEES:
* - Zero fake video, zero synthetic audio oscillators, zero empty MediaStream fallbacks.
* - Viewer local camera & microphone are NEVER captured or used as remote fallback.
* - Cloudflare SFU & TURN secrets remain strictly server-side on Railway.
*/
var _RealtimeSfuStreamingEngine;
var DEFAULT_ICE_SERVERS = [
	{ urls: "stun:stun.cloudflare.com:3478" },
	{ urls: "stun:stun.l.google.com:19302" },
	{ urls: "stun:stun1.l.google.com:19302" }
];
var PARTY_HEARTBEAT_INTERVAL_MS = 8e3;
var RECONNECT_GRACE_MS = 2500;
var MAX_RECONNECT_ATTEMPTS$1 = 8;
var LIVE_HEARTBEAT_INTERVAL_MS = 8e3;
var RealtimeSfuStreamingEngine = class RealtimeSfuStreamingEngine {
	constructor() {
		this.localStream = null;
		this.peerConnections = /* @__PURE__ */ new Map();
		this.remoteStreams = /* @__PURE__ */ new Map();
		this.audioContext = null;
		this.analyser = null;
		this.isMuted = false;
		this.isVideoPaused = false;
		this.facingMode = "user";
		this.broadcastStates = /* @__PURE__ */ new Map();
		this.stateListeners = /* @__PURE__ */ new Map();
		this.hostSfuSessions = /* @__PURE__ */ new Map();
		this.viewerSfuSessions = /* @__PURE__ */ new Map();
		this.partySfuSessions = /* @__PURE__ */ new Map();
		this.partyRoomCallbacks = /* @__PURE__ */ new Map();
		this.sessionQueues = /* @__PURE__ */ new Map();
		this.reconnectTimers = /* @__PURE__ */ new Map();
		this.reconnectInFlight = /* @__PURE__ */ new Map();
		this.reconnectAttempts = /* @__PURE__ */ new Map();
		this.hostHeartbeatTimers = /* @__PURE__ */ new Map();
		this.customIceServers = [...DEFAULT_ICE_SERVERS];
		this.cachedTurnServers = [];
		this.turnExpiresAt = 0;
		this.hasCloudflareTurn = false;
		this.sfuConfiguredUntil = 0;
		this.sfuConfigCheckInFlight = null;
		this.preferSameOriginProxy = false;
		this.preferSameOriginProxy = this.isAiStudioPreviewHost();
		if (typeof window !== "undefined") {
			window.addEventListener("online", () => {
				this.autoReconnectAllDisconnected();
			});
			if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => {
				if (document.visibilityState === "visible") this.autoReconnectAllDisconnected();
			});
		}
	}
	isAiStudioPreviewHost() {
		if (Capacitor.isNativePlatform() || typeof window === "undefined") return false;
		const host = (window.location?.hostname || "").toLowerCase();
		return /^ais-(dev|pre)-/i.test(host) && host.endsWith(".run.app");
	}
	canFallbackToSameOrigin(attemptedBase) {
		if (Capacitor.isNativePlatform() || typeof window === "undefined") return false;
		const origin = window.location?.origin || "";
		const host = (window.location?.hostname || "").toLowerCase();
		if (!origin || !attemptedBase || origin === attemptedBase) return false;
		if (host === "alphamate.app" || host === "www.alphamate.app" || host === "api.alphamate.app") return false;
		return window.location.protocol === "http:" || window.location.protocol === "https:";
	}
	getCandidateApiBases() {
		const remoteBase = this.getBackendApiBase();
		if (this.preferSameOriginProxy && !Capacitor.isNativePlatform()) return ["", remoteBase];
		if (this.canFallbackToSameOrigin(remoteBase)) return [remoteBase, ""];
		return [remoteBase];
	}
	isValidCustomBackendUrl(rawUrl) {
		if (!rawUrl || rawUrl.includes("YOUR-RAILWAY-DOMAIN") || !/^https?:\/\//i.test(rawUrl)) return false;
		try {
			const host = new URL(rawUrl).hostname.toLowerCase();
			if (host === "localhost" || host === "127.0.0.1" || host === "alphamate.app" || host === "www.alphamate.app") return false;
			return true;
		} catch {
			return false;
		}
	}
	hasConfiguredRailwayUrl() {
		const envUrl = "".trim();
		return this.isValidCustomBackendUrl(envUrl);
	}
	getBackendApiBase() {
		const envUrl = "".trim();
		if (this.isValidCustomBackendUrl(envUrl)) return envUrl.replace(/\/$/, "");
		return RealtimeSfuStreamingEngine.PRODUCTION_API_URL;
	}
	getResolvedBackendApiBase() {
		if (this.preferSameOriginProxy && typeof window !== "undefined" && !Capacitor.isNativePlatform()) return window.location.origin;
		return this.getBackendApiBase();
	}
	async getFirebaseIdToken(forceRefresh = false) {
		const user = auth.currentUser;
		if (!user) throw new Error("Please sign in with your account before starting live video or party voice.");
		return user.getIdToken(forceRefresh);
	}
	formatNetworkFetchError(base, cause) {
		const target = base || RealtimeSfuStreamingEngine.PRODUCTION_API_URL;
		let detail = "";
		if (cause instanceof Error) {
			if (cause.name === "AbortError") detail = " (request timed out)";
			else if (cause.message && cause.message !== "Failed to fetch") detail = ` (${cause.message})`;
		}
		const msg = `Unable to reach the Live SFU backend at ${target}${detail}. Verify your internet connection and that the backend server is online.`;
		const err = new Error(msg);
		err.code = "SFU_BACKEND_UNREACHABLE";
		return err;
	}
	async fetchWithTimeout(url, init, timeoutMs) {
		if (init.keepalive || typeof AbortController === "undefined" || timeoutMs <= 0) return fetch(url, init);
		const controller = new AbortController();
		const timer = setTimeout(() => controller.abort(), timeoutMs);
		try {
			return await fetch(url, {
				...init,
				signal: controller.signal
			});
		} finally {
			clearTimeout(timer);
		}
	}
	isRetryableGatewayStatus(status, errorCode) {
		if (errorCode === "SFU_NOT_CONFIGURED" || errorCode === "TURN_NOT_CONFIGURED") return false;
		return status === 429 || status === 502 || status === 503 || status === 504 || status >= 520;
	}
	async delayMs(ms) {
		await new Promise((resolve) => setTimeout(resolve, ms));
	}
	async sfuFetch(path, method, body, keepalive = false) {
		const candidateBases = this.getCandidateApiBases();
		const execOnce = async (base, forceTokenRefresh) => {
			const url = `${base}${path}`;
			const headers = {
				Authorization: `Bearer ${await this.getFirebaseIdToken(forceTokenRefresh)}`,
				Accept: "application/json"
			};
			const init = {
				method,
				headers,
				keepalive,
				mode: base ? "cors" : "same-origin",
				cache: "no-store"
			};
			if (body !== void 0 && method !== "GET") {
				headers["Content-Type"] = "application/json";
				init.body = JSON.stringify(body);
			}
			let responseStatus = 0;
			let contentType = "";
			let rawText = "";
			let data = {};
			try {
				const response = await this.fetchWithTimeout(url, init, 14e3);
				responseStatus = response.status;
				contentType = response.headers.get("content-type") || "";
				rawText = await response.text().catch(() => "");
			} catch (networkErr) {
				if (Capacitor.isNativePlatform() && !keepalive) try {
					const nativeRes = await CapacitorHttp.request({
						url,
						method,
						headers,
						...body !== void 0 && method !== "GET" ? { data: body } : {},
						connectTimeout: 14e3,
						readTimeout: 14e3
					});
					responseStatus = Number(nativeRes.status || 0);
					const resData = nativeRes.data;
					if (resData && typeof resData === "object") {
						data = resData;
						contentType = "application/json";
						rawText = JSON.stringify(resData);
					} else if (typeof resData === "string") {
						rawText = resData;
						contentType = resData.trim().startsWith("{") ? "application/json" : "text/plain";
					}
				} catch (nativeErr) {
					console.warn(`[WebRTC SFU] Native HTTP error calling ${method} ${url}:`, nativeErr);
					throw this.formatNetworkFetchError(base, nativeErr);
				}
				else {
					console.warn(`[WebRTC SFU] Network error calling ${method} ${url}:`, networkErr);
					throw this.formatNetworkFetchError(base || this.getResolvedBackendApiBase(), networkErr);
				}
			}
			if (rawText && !Object.keys(data).length) try {
				data = JSON.parse(rawText);
			} catch {
				if (!contentType.includes("application/json")) {
					if (this.isRetryableGatewayStatus(responseStatus)) {
						const err = /* @__PURE__ */ new Error(`SFU backend gateway at ${base || this.getResolvedBackendApiBase()} temporarily unavailable (${responseStatus}).`);
						err.status = responseStatus;
						err.code = "SFU_BACKEND_UNREACHABLE";
						throw err;
					}
					const msg = this.hasConfiguredRailwayUrl() ? `Backend API at ${base || this.getResolvedBackendApiBase()} returned non-JSON (${responseStatus}) for ${path}. Verify Railway is running the Express API (npm start).` : `No Express/SFU API server on this host (${responseStatus} HTML). Set VITE_RAILWAY_API_URL to your deployed Railway backend.`;
					const err = new Error(msg);
					err.status = responseStatus;
					err.code = "SFU_NOT_CONFIGURED";
					throw err;
				}
				const err = /* @__PURE__ */ new Error(`Invalid JSON response from SFU backend (${responseStatus}).`);
				err.status = responseStatus;
				throw err;
			}
			return {
				response: {
					ok: responseStatus >= 200 && responseStatus < 300,
					status: responseStatus
				},
				data
			};
		};
		const maxAttemptsPerBase = keepalive ? 1 : 2;
		let lastError = null;
		for (let baseIdx = 0; baseIdx < candidateBases.length; baseIdx++) {
			const base = candidateBases[baseIdx];
			for (let attempt = 0; attempt < maxAttemptsPerBase; attempt++) try {
				let { response, data } = await execOnce(base, false);
				if (response.status === 401 && !keepalive) ({response, data} = await execOnce(base, true));
				if (!response.ok || data?.success === false) {
					const msg = data?.error || `SFU request failed (${response.status})`;
					const err = new Error(msg);
					err.status = response.status;
					if (data?.code) err.code = data.code;
					if (!keepalive && attempt < maxAttemptsPerBase - 1 && this.isRetryableGatewayStatus(response.status, data?.code)) {
						lastError = err;
						await this.delayMs(250 * (attempt + 1));
						continue;
					}
					throw err;
				}
				if (base === "" && !Capacitor.isNativePlatform()) this.preferSameOriginProxy = true;
				return data;
			} catch (err) {
				lastError = err;
				const isUnreachableOrMissing = err?.code === "SFU_BACKEND_UNREACHABLE" || err?.code === "SFU_NOT_CONFIGURED";
				if (baseIdx < candidateBases.length - 1 && isUnreachableOrMissing) break;
				if (!keepalive && attempt < maxAttemptsPerBase - 1 && (err?.code === "SFU_BACKEND_UNREACHABLE" || this.isRetryableGatewayStatus(Number(err?.status || 0), err?.code))) {
					await this.delayMs(350 * (attempt + 1));
					continue;
				}
				throw err;
			}
		}
		throw lastError || this.formatNetworkFetchError(this.getBackendApiBase(), null);
	}
	async checkBackendHealth() {
		const candidateBases = this.getCandidateApiBases();
		let lastError = null;
		for (let baseIdx = 0; baseIdx < candidateBases.length; baseIdx++) {
			const base = candidateBases[baseIdx];
			const maxAttempts = baseIdx < candidateBases.length - 1 ? 1 : 2;
			for (let attempt = 0; attempt < maxAttempts; attempt++) {
				let response;
				try {
					response = await this.fetchWithTimeout(`${base}/api/health`, {
						method: "GET",
						headers: { Accept: "application/json" },
						mode: base ? "cors" : "same-origin",
						cache: "no-store"
					}, 12e3);
				} catch (networkErr) {
					lastError = networkErr;
					if (attempt < maxAttempts - 1) {
						await this.delayMs(350 * (attempt + 1));
						continue;
					}
					if (baseIdx < candidateBases.length - 1) break;
					throw this.formatNetworkFetchError(base || this.getResolvedBackendApiBase(), networkErr);
				}
				const contentType = response.headers.get("content-type") || "";
				const rawText = await response.text().catch(() => "");
				let data = null;
				if (rawText) try {
					data = JSON.parse(rawText);
				} catch {
					data = null;
				}
				if (!data || !contentType.includes("application/json")) {
					if (this.isRetryableGatewayStatus(response.status) && attempt < maxAttempts - 1) {
						await this.delayMs(350 * (attempt + 1));
						continue;
					}
					if (baseIdx < candidateBases.length - 1) break;
					const resolvedDisplay = base || this.getResolvedBackendApiBase();
					const msg = this.hasConfiguredRailwayUrl() ? `Backend API at ${resolvedDisplay} returned non-JSON (${response.status}) for /api/health. Ensure Railway is running the Express API (npm start).` : `This build is serving static frontend files without an SFU API server (${response.status}). Set VITE_RAILWAY_API_URL to your Railway backend URL and rebuild.`;
					const err = new Error(msg);
					err.status = response.status;
					err.code = "SFU_NOT_CONFIGURED";
					throw err;
				}
				if (this.isRetryableGatewayStatus(response.status) && attempt < maxAttempts - 1) {
					await this.delayMs(350 * (attempt + 1));
					continue;
				}
				if (base === "" && !Capacitor.isNativePlatform()) this.preferSameOriginProxy = true;
				return {
					ok: Boolean(response.ok && data?.success),
					firebaseConfigured: Boolean(data?.firebaseConfigured),
					turnConfigured: Boolean(data?.turnConfigured),
					sfuConfigured: Boolean(data?.sfuConfigured)
				};
			}
		}
		throw this.formatNetworkFetchError(this.getBackendApiBase(), lastError);
	}
	async ensureSfuBackendConfigured() {
		if (Date.now() < this.sfuConfiguredUntil) return;
		if (this.sfuConfigCheckInFlight) return this.sfuConfigCheckInFlight;
		this.sfuConfigCheckInFlight = (async () => {
			try {
				if (!(await this.checkBackendHealth()).sfuConfigured) {
					const err = /* @__PURE__ */ new Error("Cloudflare Realtime SFU is not configured on the backend server. Set REALTIME_SFU_APP_ID and REALTIME_SFU_BEARER_TOKEN on Railway (or the active backend) and set VITE_RAILWAY_API_URL.");
					err.status = 503;
					err.code = "SFU_NOT_CONFIGURED";
					throw err;
				}
				this.sfuConfiguredUntil = Date.now() + 3e5;
			} catch (err) {
				if (err?.code === "SFU_NOT_CONFIGURED") throw err;
				console.warn("[WebRTC SFU] /api/health probe timed out or failed; proceeding to SFU session:", err?.message || err);
			} finally {
				this.sfuConfigCheckInFlight = null;
			}
		})();
		return this.sfuConfigCheckInFlight;
	}
	enqueueSessionOp(sessionKey, task) {
		const next = (this.sessionQueues.get(sessionKey) || Promise.resolve()).catch(() => void 0).then(task);
		const tail = next.catch(() => void 0).finally(() => {
			if (this.sessionQueues.get(sessionKey) === tail) this.sessionQueues.delete(sessionKey);
		});
		this.sessionQueues.set(sessionKey, tail);
		return next;
	}
	async fetchCloudflareTurnCredentials(forceRefresh = false) {
		const now = Date.now();
		if (!forceRefresh && this.cachedTurnServers.length > 0 && now < this.turnExpiresAt) return this.cachedTurnServers;
		if (auth.currentUser) {
			const candidateBases = this.getCandidateApiBases();
			for (const base of candidateBases) {
				let shouldTryNextBase = false;
				for (let attempt = 0; attempt < 2; attempt++) try {
					const idToken = await auth.currentUser.getIdToken(forceRefresh || attempt > 0);
					const response = await this.fetchWithTimeout(`${base}/api/webrtc/turn-credentials`, {
						method: "GET",
						headers: {
							Authorization: `Bearer ${idToken}`,
							Accept: "application/json"
						},
						mode: base ? "cors" : "same-origin",
						cache: "no-store"
					}, 5e3);
					const contentType = response.headers.get("content-type") || "";
					const data = contentType.includes("application/json") ? await response.json().catch(() => ({})) : {};
					if (response.ok && data?.success && Array.isArray(data.iceServers) && data.iceServers.length) {
						if (data.iceServers.some((server) => (typeof server.urls === "string" ? [server.urls] : server.urls || []).some((url) => url.startsWith("turn:") || url.startsWith("turns:")))) {
							if (base === "" && !Capacitor.isNativePlatform()) this.preferSameOriginProxy = true;
							this.cachedTurnServers = data.iceServers;
							this.turnExpiresAt = now + Math.max(300, Number(data.ttl) || 3600) * 1e3 - 6e4;
							this.customIceServers = data.iceServers;
							this.hasCloudflareTurn = true;
							return data.iceServers;
						}
					}
					if (!contentType.includes("application/json")) shouldTryNextBase = true;
					break;
				} catch (error) {
					if (attempt === 0 && candidateBases.length === 1) {
						await this.delayMs(250);
						continue;
					}
					shouldTryNextBase = true;
					if (base === candidateBases[candidateBases.length - 1]) console.warn("[WebRTC] Railway TURN credential request failed:", error);
				}
				if (!shouldTryNextBase) break;
			}
		}
		return this.getIceServers();
	}
	setIceServers(servers) {
		this.customIceServers = servers;
		this.hasCloudflareTurn = servers.some((s) => typeof s.urls === "string" && s.urls.includes("turn:") || Array.isArray(s.urls) && s.urls.some((u) => u.includes("turn:")));
	}
	getIceServers() {
		return this.customIceServers.length > 0 ? this.customIceServers : DEFAULT_ICE_SERVERS;
	}
	getRtcConfiguration() {
		return {
			iceServers: this.getIceServers(),
			iceTransportPolicy: "all",
			bundlePolicy: "max-bundle",
			rtcpMuxPolicy: "require",
			iceCandidatePoolSize: 2
		};
	}
	isCloudflareTurnActive() {
		return this.hasCloudflareTurn;
	}
	waitForIceGatheringComplete(pc, maxWaitMs = 1200) {
		if (pc.iceGatheringState === "complete") return Promise.resolve();
		return new Promise((resolve) => {
			let settled = false;
			let candidateSettleTimer = null;
			const done = () => {
				if (settled) return;
				settled = true;
				clearTimeout(hardTimer);
				if (candidateSettleTimer) clearTimeout(candidateSettleTimer);
				pc.removeEventListener("icegatheringstatechange", onStateChange);
				pc.removeEventListener("icecandidate", onCandidate);
				resolve();
			};
			const onStateChange = () => {
				if (pc.iceGatheringState === "complete") done();
			};
			const onCandidate = (e) => {
				if (!e.candidate) {
					done();
					return;
				}
				const candStr = e.candidate.candidate || "";
				if ((candStr.includes(" typ srflx ") || candStr.includes(" typ relay ")) && !candidateSettleTimer) candidateSettleTimer = setTimeout(done, 180);
			};
			const hardTimer = setTimeout(done, maxWaitMs);
			pc.addEventListener("icegatheringstatechange", onStateChange);
			pc.addEventListener("icecandidate", onCandidate);
		});
	}
	waitForPeerConnected(pc, timeoutMs = 15e3) {
		if (pc.connectionState === "connected" || pc.iceConnectionState === "connected" || pc.iceConnectionState === "completed") return Promise.resolve();
		return new Promise((resolve, reject) => {
			let settled = false;
			const cleanup = () => {
				clearTimeout(timer);
				pc.removeEventListener("connectionstatechange", check);
				pc.removeEventListener("iceconnectionstatechange", check);
			};
			const fail = (reason) => {
				if (settled) return;
				settled = true;
				cleanup();
				reject(new Error(reason));
			};
			const succeed = () => {
				if (settled) return;
				settled = true;
				cleanup();
				resolve();
			};
			const check = () => {
				if (pc.connectionState === "connected" || pc.iceConnectionState === "connected" || pc.iceConnectionState === "completed") succeed();
				else if (pc.connectionState === "failed" || pc.connectionState === "closed" || pc.iceConnectionState === "failed") fail(`WebRTC peer connection failed (${pc.connectionState || pc.iceConnectionState}).`);
			};
			const timer = setTimeout(() => {
				fail("WebRTC SFU connection timed out. Please verify network & Cloudflare TURN/SFU settings.");
			}, timeoutMs);
			pc.addEventListener("connectionstatechange", check);
			pc.addEventListener("iceconnectionstatechange", check);
			check();
		});
	}
	async createSfuSession() {
		const res = await this.sfuFetch("/api/sfu/sessions", "POST", {});
		if (!res.sessionId) throw new Error("Cloudflare SFU did not return a sessionId.");
		return res.sessionId;
	}
	async requestPartyRoomSessionToken(roomId, wantPublish) {
		for (let attempt = 0; attempt < 2; attempt++) try {
			const res = await this.sfuFetch(`/api/sfu/party/rooms/${encodeURIComponent(roomId)}/token`, "POST", { wantPublish });
			if (Array.isArray(res.iceServers) && res.iceServers.length > 0) {
				if (res.iceServers.some((server) => (typeof server.urls === "string" ? [server.urls] : server.urls || []).some((u) => u.startsWith("turn:") || u.startsWith("turns:")))) {
					this.cachedTurnServers = res.iceServers;
					this.turnExpiresAt = (res.expiresAt || Date.now() + 36e5) - 6e4;
					this.setIceServers(res.iceServers);
				}
			}
			if (res.sfuSessionId) return {
				sfuSessionId: res.sfuSessionId,
				role: res.role || (wantPublish ? "guest" : "viewer"),
				canPublish: Boolean(res.canPublish)
			};
			break;
		} catch (err) {
			if (err?.status === 401 || err?.status === 403 || err?.code === "SFU_NOT_CONFIGURED") throw err;
			if (attempt === 0) {
				await this.delayMs(200);
				continue;
			}
			console.warn("[Party SFU] Role token endpoint unavailable, falling back to /api/sfu/sessions:", err?.message || err);
		}
		return {
			sfuSessionId: await this.createSfuSession(),
			role: wantPublish ? "speaker" : "viewer",
			canPublish: wantPublish
		};
	}
	async publishTracksOnSession(sessionId, pc, tracksWithNames, stream) {
		return this.enqueueSessionOp(sessionId, async () => {
			const addedTransceivers = [];
			for (const item of tracksWithNames) {
				const transceiver = pc.addTransceiver(item.track, {
					direction: "sendonly",
					streams: [stream]
				});
				if (item.track.kind === "audio") try {
					const audioCodecs = RTCRtpSender.getCapabilities?.("audio")?.codecs || [];
					const opus = audioCodecs.filter((codec) => codec.mimeType.toLowerCase() === "audio/opus");
					const otherAudio = audioCodecs.filter((codec) => codec.mimeType.toLowerCase() !== "audio/opus");
					if (opus.length && "setCodecPreferences" in transceiver) transceiver.setCodecPreferences([...opus, ...otherAudio]);
					const policy = smartNetworkService.getPolicy();
					const params = transceiver.sender.getParameters();
					params.encodings = params.encodings?.length ? params.encodings : [{}];
					params.encodings[0].maxBitrate = policy.voicePriorityMode === "ultra_low_bandwidth" ? 2e4 : policy.voicePriorityMode === "low_bandwidth" ? 24e3 : 32e3;
					params.encodings[0].priority = "high";
					params.encodings[0].networkPriority = "high";
					await transceiver.sender.setParameters(params);
				} catch (codecErr) {
					console.warn("[WebRTC] Audio codec preference/bitrate tuning unavailable; using browser defaults.", codecErr);
				}
				else if (item.track.kind === "video") try {
					const policy = smartNetworkService.getPolicy();
					const params = transceiver.sender.getParameters();
					params.encodings = params.encodings?.length ? params.encodings : [{}];
					params.encodings[0].maxBitrate = Math.max(18e4, policy.liveVideoMaxBitrateKbps * 1e3);
					params.encodings[0].maxFramerate = Math.max(12, policy.liveVideoMaxFramerate || 24);
					if (policy.liveVideoScaleDownBy > 1) params.encodings[0].scaleResolutionDownBy = policy.liveVideoScaleDownBy;
					params.degradationPreference = "maintain-framerate";
					await transceiver.sender.setParameters(params);
				} catch (videoTuneErr) {
					console.warn("[WebRTC] Adaptive video tuning unavailable; using browser defaults.", videoTuneErr);
				}
				addedTransceivers.push({
					transceiver,
					trackName: item.trackName,
					kind: item.track.kind === "audio" ? "audio" : "video"
				});
			}
			const offer = await pc.createOffer();
			await pc.setLocalDescription(offer);
			await this.waitForIceGatheringComplete(pc, 1200);
			const sfuTracksPayload = addedTransceivers.map((entry) => {
				if (!entry.transceiver.mid) throw new Error(`Unable to resolve SDP mid for local track ${entry.trackName}.`);
				return {
					location: "local",
					mid: entry.transceiver.mid,
					trackName: entry.trackName
				};
			});
			const trackResp = await this.sfuFetch(`/api/sfu/sessions/${encodeURIComponent(sessionId)}/tracks`, "POST", {
				sessionDescription: {
					type: pc.localDescription.type,
					sdp: pc.localDescription.sdp
				},
				tracks: sfuTracksPayload
			});
			if (trackResp.sessionDescription?.sdp) {
				await pc.setRemoteDescription(new RTCSessionDescription(trackResp.sessionDescription));
				if (trackResp.requiresImmediateRenegotiation && trackResp.sessionDescription.type === "offer") {
					const answer = await pc.createAnswer();
					await pc.setLocalDescription(answer);
					await this.waitForIceGatheringComplete(pc, 1e3);
					await this.sfuFetch(`/api/sfu/sessions/${encodeURIComponent(sessionId)}/renegotiate`, "PUT", { sessionDescription: {
						type: pc.localDescription.type,
						sdp: pc.localDescription.sdp
					} });
				}
			}
			return addedTransceivers.map((entry) => ({
				trackName: entry.trackName,
				mid: entry.transceiver.mid || "",
				kind: entry.kind
			}));
		});
	}
	extractSdpMids(sdp) {
		if (!sdp) return [];
		const mids = [];
		const sections = sdp.split(/\r?\nm=/).slice(1);
		for (const sec of sections) {
			const match = sec.match(/^[^\r\n]*[\s\S]*?\r?\na=mid:([^\r\n]+)/);
			if (match?.[1]) mids.push(match[1].trim());
		}
		return mids;
	}
	async subscribeTracksOnSession(sessionId, pc, remoteTracks, context, onAssignedMids) {
		return this.enqueueSessionOp(sessionId, async () => {
			const existingMids = new Set(pc.getTransceivers().map((t) => t.mid).filter((m) => Boolean(m)));
			const resp = await this.sfuFetch(`/api/sfu/sessions/${encodeURIComponent(sessionId)}/tracks`, "POST", {
				tracks: remoteTracks.map((t) => ({
					location: "remote",
					sessionId: t.publisherSessionId,
					trackName: t.trackName
				})),
				...context || {}
			});
			const sdpNewMids = resp.sessionDescription?.sdp ? this.extractSdpMids(resp.sessionDescription.sdp).filter((m) => !existingMids.has(m)) : [];
			let fallbackCursor = 0;
			const assigned = (resp.tracks || []).map((t, idx) => {
				let resolvedMid = t.mid ? String(t.mid).trim() : "";
				if (!resolvedMid && fallbackCursor < sdpNewMids.length) resolvedMid = sdpNewMids[fallbackCursor++];
				return {
					mid: resolvedMid,
					trackName: String(t.trackName || remoteTracks[idx]?.trackName || ""),
					publisherSessionId: String(t.sessionId || remoteTracks[idx]?.publisherSessionId || ""),
					peerId: remoteTracks.find((rt) => rt.trackName === t.trackName && (!t.sessionId || rt.publisherSessionId === t.sessionId))?.peerId || remoteTracks[idx]?.peerId
				};
			});
			if (onAssignedMids) onAssignedMids(assigned);
			if (resp.sessionDescription?.sdp) {
				await pc.setRemoteDescription(new RTCSessionDescription(resp.sessionDescription));
				if (resp.requiresImmediateRenegotiation || resp.sessionDescription.type === "offer") {
					const answer = await pc.createAnswer();
					await pc.setLocalDescription(answer);
					await this.waitForIceGatheringComplete(pc, 1200);
					await this.sfuFetch(`/api/sfu/sessions/${encodeURIComponent(sessionId)}/renegotiate`, "PUT", { sessionDescription: {
						type: pc.localDescription.type,
						sdp: pc.localDescription.sdp
					} });
				}
			}
			return assigned;
		});
	}
	async closeTracksOnSession(sessionId, pc, mids, force = false) {
		const validMids = mids.filter((m) => typeof m === "string" && m.trim().length > 0);
		if (!validMids.length) return;
		return this.enqueueSessionOp(sessionId, async () => {
			if (pc.signalingState === "closed") {
				await this.sfuFetch(`/api/sfu/sessions/${encodeURIComponent(sessionId)}/tracks/close`, "PUT", {
					tracks: validMids.map((mid) => ({ mid })),
					force: true
				}).catch(() => {});
				return;
			}
			if (!force) {
				for (const mid of validMids) {
					const transceiver = pc.getTransceivers().find((t) => t.mid === mid);
					if (transceiver) try {
						transceiver.stop();
					} catch {}
				}
				const offer = await pc.createOffer();
				await pc.setLocalDescription(offer);
				await this.waitForIceGatheringComplete(pc, 800);
				const resp = await this.sfuFetch(`/api/sfu/sessions/${encodeURIComponent(sessionId)}/tracks/close`, "PUT", {
					tracks: validMids.map((mid) => ({ mid })),
					sessionDescription: {
						type: pc.localDescription.type,
						sdp: pc.localDescription.sdp
					},
					force: false
				}).catch(() => null);
				if (resp?.sessionDescription?.sdp) await pc.setRemoteDescription(new RTCSessionDescription(resp.sessionDescription)).catch(() => {});
			} else await this.sfuFetch(`/api/sfu/sessions/${encodeURIComponent(sessionId)}/tracks/close`, "PUT", {
				tracks: validMids.map((mid) => ({ mid })),
				force: true
			}).catch(() => {});
		});
	}
	async deleteSfuSession(sessionId, keepalive = false) {
		if (!sessionId) return;
		await this.sfuFetch(`/api/sfu/sessions/${encodeURIComponent(sessionId)}`, "DELETE", void 0, keepalive).catch(() => {});
	}
	async requestMediaWithTimeout(constraints, timeoutMs, label) {
		let timedOut = false;
		let timer;
		const request = navigator.mediaDevices.getUserMedia(constraints).then((stream) => {
			if (timedOut) {
				stream.getTracks().forEach((track) => track.stop());
				throw new Error(`${label} request completed after its timeout.`);
			}
			return stream;
		});
		const timeout = new Promise((_, reject) => {
			timer = setTimeout(() => {
				timedOut = true;
				reject(/* @__PURE__ */ new Error(`${label} request timed out.`));
			}, timeoutMs);
		});
		try {
			return await Promise.race([request, timeout]);
		} finally {
			if (timer) clearTimeout(timer);
		}
	}
	isMediaPermissionError(err) {
		const name = String(err?.name || "");
		const msg = String(err?.message || err || "").toLowerCase();
		return name === "NotAllowedError" || name === "PermissionDeniedError" || name === "SecurityError" || msg.includes("permission denied") || msg.includes("permission dismissed") || msg.includes("not allowed");
	}
	isMediaNotFoundError(err) {
		const name = String(err?.name || "");
		const msg = String(err?.message || err || "").toLowerCase();
		return name === "NotFoundError" || name === "DevicesNotFoundError" || msg.includes("requested device not found");
	}
	createTypedMediaError(code, message) {
		const error = new Error(message);
		error.code = code;
		return error;
	}
	async getLocalMediaStream(facing = "user", withAudio = true) {
		this.facingMode = facing;
		this.stopLocalMediaStream();
		if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) throw this.createTypedMediaError("MEDIA_UNAVAILABLE", "Camera and microphone are unavailable in this browser context. Open the app over HTTPS with media permissions enabled.");
		const constraints = {
			video: {
				facingMode: { ideal: facing },
				width: {
					ideal: 1280,
					max: 1920
				},
				height: {
					ideal: 720,
					max: 1080
				},
				frameRate: {
					ideal: 30,
					max: 60
				}
			},
			audio: withAudio ? {
				echoCancellation: true,
				noiseSuppression: true,
				autoGainControl: true
			} : false
		};
		try {
			const stream = await this.requestMediaWithTimeout(constraints, 12e3, "Camera and microphone");
			this.localStream = stream;
			if (this.isVideoPaused) stream.getVideoTracks().forEach((t) => t.enabled = false);
			if (this.isMuted) stream.getAudioTracks().forEach((t) => t.enabled = false);
			if (withAudio) this.initAudioAnalyser(stream);
			return stream;
		} catch (err) {
			const primaryWasPermissionDenied = this.isMediaPermissionError(err);
			if (!primaryWasPermissionDenied) try {
				const basicStream = await this.requestMediaWithTimeout({
					video: true,
					audio: withAudio
				}, 8e3, "Camera and microphone");
				this.localStream = basicStream;
				if (this.isVideoPaused) basicStream.getVideoTracks().forEach((t) => t.enabled = false);
				if (this.isMuted) basicStream.getAudioTracks().forEach((t) => t.enabled = false);
				if (withAudio) this.initAudioAnalyser(basicStream);
				return basicStream;
			} catch {}
			let audioDenied = false;
			let videoDenied = false;
			if (withAudio) try {
				const audioOnlyStream = await this.requestMediaWithTimeout({
					audio: {
						echoCancellation: true,
						noiseSuppression: true,
						autoGainControl: true
					},
					video: false
				}, 8e3, "Microphone");
				this.localStream = audioOnlyStream;
				if (this.isMuted) audioOnlyStream.getAudioTracks().forEach((t) => t.enabled = false);
				this.initAudioAnalyser(audioOnlyStream);
				return audioOnlyStream;
			} catch (audioErr) {
				audioDenied = this.isMediaPermissionError(audioErr);
				if (!audioDenied) console.warn("[Media capture] Microphone-only fallback unavailable:", audioErr?.message || audioErr);
			}
			try {
				const videoOnlyStream = await this.requestMediaWithTimeout({
					video: true,
					audio: false
				}, 8e3, "Camera");
				this.localStream = videoOnlyStream;
				if (this.isVideoPaused) videoOnlyStream.getVideoTracks().forEach((t) => t.enabled = false);
				return videoOnlyStream;
			} catch (videoErr) {
				videoDenied = this.isMediaPermissionError(videoErr);
				if (primaryWasPermissionDenied || audioDenied || videoDenied) throw this.createTypedMediaError("MEDIA_PERMISSION_DENIED", "Camera and microphone access was denied. Please allow Camera & Microphone permissions in your browser or device settings, then tap Retry.");
				if (this.isMediaNotFoundError(err) || this.isMediaNotFoundError(videoErr)) throw this.createTypedMediaError("MEDIA_DEVICE_NOT_FOUND", "No camera or microphone was detected on this device. Connect a camera or microphone and tap Retry.");
				throw videoErr;
			}
		}
	}
	/**
	* Flip camera: if an active host SFU session exists, seamlessly replaces the
	* outbound video track via RTCRtpSender.replaceTrack so viewers stay connected.
	*/
	async flipCamera(activeStreamId) {
		const nextFacing = this.facingMode === "user" ? "environment" : "user";
		const hostSession = activeStreamId ? this.hostSfuSessions.get(activeStreamId) : void 0;
		if (hostSession && hostSession.pc.connectionState !== "closed") {
			this.facingMode = nextFacing;
			const newVideoTrack = (await navigator.mediaDevices.getUserMedia({
				video: {
					facingMode: { ideal: nextFacing },
					width: {
						ideal: 1280,
						max: 1920
					},
					height: {
						ideal: 720,
						max: 1080
					},
					frameRate: {
						ideal: 30,
						max: 60
					}
				},
				audio: false
			})).getVideoTracks()[0];
			if (!newVideoTrack) throw new Error("Could not capture video track from rotated camera.");
			newVideoTrack.enabled = hostSession.isVideoOn;
			const videoSender = hostSession.pc.getSenders().find((s) => s.track?.kind === "video");
			if (videoSender) await videoSender.replaceTrack(newVideoTrack);
			hostSession.stream.getVideoTracks().forEach((oldTrack) => {
				hostSession.stream.removeTrack(oldTrack);
				try {
					oldTrack.stop();
				} catch {}
			});
			hostSession.stream.addTrack(newVideoTrack);
			this.localStream = hostSession.stream;
			return hostSession.stream;
		}
		return this.getLocalMediaStream(nextFacing, !this.isMuted);
	}
	getFacingMode() {
		return this.facingMode;
	}
	stopLocalMediaStream() {
		if (this.localStream) {
			this.localStream.getTracks().forEach((track) => {
				try {
					track.stop();
				} catch {}
			});
			this.localStream = null;
		}
		this.stopAudioAnalyser();
	}
	toggleMicrophone(enabled) {
		const partyAudioTracks = Array.from(this.partySfuSessions.values()).flatMap((s) => [
			...s.rawLocalStream?.getAudioTracks() || [],
			...s.localStream?.getAudioTracks() || [],
			...s.pubPc ? s.pubPc.getSenders().map((sender) => sender.track).filter((t) => Boolean(t && t.kind === "audio")) : []
		]);
		const localAudioTracks = this.localStream?.getAudioTracks() || [];
		const allTracks = Array.from(/* @__PURE__ */ new Set([...localAudioTracks, ...partyAudioTracks]));
		if (!allTracks.length && this.partySfuSessions.size === 0) return false;
		const nextEnabled = enabled !== void 0 ? enabled : allTracks.length > 0 ? !allTracks.some((t) => t.enabled) : !this.isMuted;
		this.isMuted = !nextEnabled;
		audioFilter.setMuted(!nextEnabled);
		allTracks.forEach((t) => {
			t.enabled = nextEnabled;
		});
		this.partySfuSessions.forEach((session) => {
			session.isMuted = !nextEnabled;
			if (!nextEnabled) session.isSpeaking = false;
			if (session.isPublishing && auth.currentUser?.uid && !isFirestoreQuotaExceeded()) updateDoc(doc(db, "partyRooms", session.roomId, "voiceParticipants", auth.currentUser.uid), {
				isMuted: !nextEnabled,
				...nextEnabled ? {} : { isSpeaking: false },
				lastSeenAt: serverTimestamp(),
				lastSeenAtMs: Date.now()
			}).catch((err) => {
				if (isFirestoreQuotaExceededError(err)) notifyFirestoreQuotaExceeded();
			});
		});
		return nextEnabled;
	}
	toggleVideo(enabled) {
		if (!this.localStream) return false;
		const videoTrack = this.localStream.getVideoTracks()[0];
		if (videoTrack) {
			this.isVideoPaused = enabled !== void 0 ? !enabled : !videoTrack.enabled;
			videoTrack.enabled = !this.isVideoPaused;
			return !this.isVideoPaused;
		}
		return false;
	}
	clearReconnectState(sessionKey, resetAttempts = true) {
		const timer = this.reconnectTimers.get(sessionKey);
		if (timer) {
			clearTimeout(timer);
			this.reconnectTimers.delete(sessionKey);
		}
		if (resetAttempts) this.reconnectAttempts.delete(sessionKey);
	}
	monitorPeerConnection(sessionKey, pc, opts) {
		const evaluateState = () => {
			if (!opts.isSessionActive()) {
				this.clearReconnectState(sessionKey);
				return;
			}
			const connState = pc.connectionState;
			const iceState = pc.iceConnectionState;
			if (connState === "connected" || iceState === "connected" || iceState === "completed") {
				this.clearReconnectState(sessionKey, true);
				opts.onStateChange?.("connected");
				return;
			}
			if (connState === "disconnected" || iceState === "disconnected") {
				opts.onStateChange?.("disconnected");
				this.scheduleAutoReconnect(sessionKey, pc, RECONNECT_GRACE_MS, opts);
				return;
			}
			if (connState === "failed" || iceState === "failed") this.scheduleAutoReconnect(sessionKey, pc, 500, opts);
		};
		pc.onconnectionstatechange = evaluateState;
		pc.oniceconnectionstatechange = evaluateState;
	}
	scheduleAutoReconnect(sessionKey, pc, delayMs, opts) {
		if (!opts.isSessionActive()) return;
		if (this.reconnectTimers.has(sessionKey) || this.reconnectInFlight.has(sessionKey)) return;
		const timer = setTimeout(() => {
			this.reconnectTimers.delete(sessionKey);
			if (!opts.isSessionActive()) return;
			if (pc.connectionState === "connected" || pc.iceConnectionState === "connected" || pc.iceConnectionState === "completed") {
				this.clearReconnectState(sessionKey, true);
				opts.onStateChange?.("connected");
				return;
			}
			this.runAutoReconnectWithBackoff(sessionKey, opts).catch(() => {});
		}, delayMs);
		this.reconnectTimers.set(sessionKey, timer);
	}
	async runAutoReconnectWithBackoff(sessionKey, opts) {
		const existingFlight = this.reconnectInFlight.get(sessionKey);
		if (existingFlight) return existingFlight;
		const runner = (async () => {
			try {
				const attempt = (this.reconnectAttempts.get(sessionKey) || 0) + 1;
				this.reconnectAttempts.set(sessionKey, attempt);
				if (!opts.isSessionActive()) return false;
				opts.onStateChange?.("connecting");
				try {
					if (await opts.onReconnectNeeded()) {
						this.clearReconnectState(sessionKey, true);
						return true;
					}
				} catch (err) {
					console.warn(`[WebRTC SFU] Auto-reconnect attempt ${attempt} failed for ${sessionKey}:`, err);
				}
				if (!opts.isSessionActive()) return false;
				if (attempt < MAX_RECONNECT_ATTEMPTS$1) {
					const nextDelay = Math.min(8e3, RECONNECT_GRACE_MS * attempt);
					const retryTimer = setTimeout(() => {
						this.reconnectTimers.delete(sessionKey);
						if (opts.isSessionActive()) this.runAutoReconnectWithBackoff(sessionKey, opts).catch(() => {});
					}, nextDelay);
					this.reconnectTimers.set(sessionKey, retryTimer);
					return false;
				}
				this.reconnectAttempts.delete(sessionKey);
				opts.onStateChange?.("failed");
				return false;
			} finally {
				this.reconnectInFlight.delete(sessionKey);
			}
		})();
		this.reconnectInFlight.set(sessionKey, runner);
		return runner;
	}
	autoReconnectAllDisconnected() {
		this.hostSfuSessions.forEach((s, streamId) => {
			if (!s.isClosed && (s.pc.connectionState === "disconnected" || s.pc.connectionState === "failed" || s.pc.iceConnectionState === "disconnected" || s.pc.iceConnectionState === "failed")) this.autoReconnect("host", streamId).catch(() => {});
		});
		this.viewerSfuSessions.forEach((s, streamId) => {
			if (!s.isClosed && (s.pc.connectionState === "disconnected" || s.pc.connectionState === "failed" || s.pc.iceConnectionState === "disconnected" || s.pc.iceConnectionState === "failed")) this.autoReconnect("viewer", streamId).catch(() => {});
		});
		this.partySfuSessions.forEach((s, roomId) => {
			const subBroken = s.subPc.connectionState === "disconnected" || s.subPc.connectionState === "failed" || s.subPc.iceConnectionState === "disconnected" || s.subPc.iceConnectionState === "failed";
			const pubBroken = s.pubPc && (s.pubPc.connectionState === "disconnected" || s.pubPc.connectionState === "failed" || s.pubPc.iceConnectionState === "disconnected" || s.pubPc.iceConnectionState === "failed");
			if (!s.isClosed && (subBroken || pubBroken)) this.autoReconnect("party", roomId).catch(() => {});
		});
	}
	/**
	* Public auto-reconnect entrypoint that re-establishes an active SFU session
	* (Host, Viewer, or Party Room) after a transient disconnection or network switch.
	*/
	async autoReconnect(targetType, id) {
		if (targetType === "host") return this.reconnectHostBroadcast(id);
		if (targetType === "viewer") return this.reconnectViewerBroadcast(id);
		return this.reconnectPartyVoice(id);
	}
	async reconnectHostBroadcast(streamId) {
		const existing = this.hostSfuSessions.get(streamId);
		if (!existing || existing.isClosed) return false;
		const sessionKey = `host:${streamId}`;
		console.info(`[Solo Live Host] Re-establishing Cloudflare SFU session for ${streamId}...`);
		try {
			await this.getFirebaseIdToken(true);
			await this.fetchCloudflareTurnCredentials(true).catch(() => {});
		} catch {
			return false;
		}
		if (existing.isClosed || this.hostSfuSessions.get(streamId) !== existing) return false;
		let stream = existing.stream;
		if (!stream.getTracks().some((t) => t.readyState === "live")) try {
			stream = await this.getLocalMediaStream(existing.facing, true);
		} catch (err) {
			console.error("[Solo Live Host] Failed to re-acquire camera/mic during reconnect:", err);
			return false;
		}
		const videoTrack = stream.getVideoTracks()[0];
		const audioTrack = stream.getAudioTracks()[0];
		if (!videoTrack && !audioTrack) return false;
		if (videoTrack) videoTrack.enabled = existing.isVideoOn;
		if (audioTrack) audioTrack.enabled = existing.isMicOn;
		let newSfuSessionId = "";
		let newPc = null;
		try {
			newSfuSessionId = await this.createSfuSession();
			newPc = new RTCPeerConnection(this.getRtcConfiguration());
			const suffix = Date.now().toString(36);
			const tracksToPublish = [];
			if (videoTrack) tracksToPublish.push({
				track: videoTrack,
				trackName: `${streamId}-video-${suffix}`
			});
			if (audioTrack) tracksToPublish.push({
				track: audioTrack,
				trackName: `${streamId}-audio-${suffix}`
			});
			const publishedTracks = await this.publishTracksOnSession(newSfuSessionId, newPc, tracksToPublish, stream);
			await this.waitForPeerConnected(newPc, 15e3);
			if (existing.isClosed || this.hostSfuSessions.get(streamId) !== existing) {
				newPc.close();
				await this.deleteSfuSession(newSfuSessionId);
				return false;
			}
			const oldPc = existing.pc;
			const oldSfuSessionId = existing.sfuSessionId;
			const updatedSession = {
				...existing,
				sfuSessionId: newSfuSessionId,
				pc: newPc,
				stream,
				publishedTracks
			};
			this.hostSfuSessions.set(streamId, updatedSession);
			this.monitorPeerConnection(sessionKey, newPc, {
				isSessionActive: () => !updatedSession.isClosed && this.hostSfuSessions.get(streamId) === updatedSession,
				onStateChange: updatedSession.onConnectionStateChange,
				onReconnectNeeded: () => this.reconnectHostBroadcast(streamId)
			});
			oldPc.onconnectionstatechange = null;
			oldPc.oniceconnectionstatechange = null;
			try {
				oldPc.close();
			} catch {}
			this.deleteSfuSession(oldSfuSessionId).catch(() => {});
			const nowMs = Date.now();
			await updateDoc(doc(db, "liveStreams", streamId), {
				sfuSessionId: newSfuSessionId,
				publishedTracks,
				isVideoOn: updatedSession.isVideoOn,
				isMicOn: updatedSession.isMicOn,
				lastHeartbeat: serverTimestamp(),
				lastHeartbeatMs: nowMs,
				lastSeenAt: serverTimestamp(),
				lastSeenAtMs: nowMs,
				updatedAt: new Date(nowMs).toISOString()
			}).catch(() => {});
			updatedSession.onReconnected?.({
				stream,
				sfuSessionId: newSfuSessionId,
				publishedTracks
			});
			updatedSession.onConnectionStateChange?.("connected");
			return true;
		} catch (err) {
			if (newPc) try {
				newPc.close();
			} catch {}
			if (newSfuSessionId) await this.deleteSfuSession(newSfuSessionId);
			console.warn("[Solo Live Host] SFU reconnect failed:", err);
			return false;
		}
	}
	async reconnectViewerBroadcast(streamId) {
		const existing = this.viewerSfuSessions.get(streamId);
		if (!existing || existing.isClosed) return false;
		const sessionKey = `viewer:${streamId}`;
		console.info(`[Solo Live Viewer] Re-establishing Cloudflare SFU session for ${streamId}...`);
		try {
			await this.getFirebaseIdToken(true);
			await this.fetchCloudflareTurnCredentials(true).catch(() => {});
		} catch {
			return false;
		}
		if (existing.isClosed || this.viewerSfuSessions.get(streamId) !== existing) return false;
		let hostSfuSessionId = existing.hostSfuSessionId;
		let publishedTracks = existing.publishedTracks;
		let isVideoOn = existing.isVideoOn;
		let isMicOn = existing.isMicOn;
		try {
			const snap = await getDoc(doc(db, "liveStreams", streamId));
			if (!snap.exists() || snap.data()?.isActive === false) return false;
			const data = snap.data();
			if (typeof data.sfuSessionId === "string" && data.sfuSessionId) hostSfuSessionId = data.sfuSessionId;
			if (Array.isArray(data.publishedTracks) && data.publishedTracks.length > 0) publishedTracks = data.publishedTracks.filter((t) => Boolean(t?.trackName));
			isVideoOn = data.isVideoOn !== false;
			isMicOn = data.isMicOn !== false;
		} catch {}
		if (!hostSfuSessionId || !publishedTracks.length) return false;
		let newViewerSessionId = "";
		let newPc = null;
		const remoteStream = new MediaStream();
		try {
			newViewerSessionId = await this.createSfuSession();
			newPc = new RTCPeerConnection(this.getRtcConfiguration());
			let tracksReceived = 0;
			let resolveTrackWaiter = null;
			const firstTrackPromise = new Promise((resolve) => {
				resolveTrackWaiter = resolve;
			});
			newPc.ontrack = (event) => {
				const track = event.track;
				if (!track) return;
				if (!remoteStream.getTracks().some((t) => t.id === track.id)) remoteStream.addTrack(track);
				tracksReceived += 1;
				resolveTrackWaiter?.();
			};
			const assigned = await this.subscribeTracksOnSession(newViewerSessionId, newPc, publishedTracks.map((t) => ({
				publisherSessionId: hostSfuSessionId,
				trackName: t.trackName
			})), {
				contextType: "live",
				contextId: streamId
			});
			await Promise.all([this.waitForPeerConnected(newPc, 15e3), Promise.race([firstTrackPromise, new Promise((_, reject) => setTimeout(() => {
				if (tracksReceived === 0) reject(/* @__PURE__ */ new Error("No live audio/video tracks arrived after SFU reconnect."));
				else resolveTrackWaiter?.();
			}, 12e3))])]);
			if (existing.isClosed || this.viewerSfuSessions.get(streamId) !== existing) {
				newPc.close();
				await this.deleteSfuSession(newViewerSessionId);
				return false;
			}
			const oldPc = existing.pc;
			const oldSfuSessionId = existing.sfuSessionId;
			const oldStream = existing.remoteStream;
			const updatedSession = {
				...existing,
				sfuSessionId: newViewerSessionId,
				hostSfuSessionId,
				publishedTracks,
				pc: newPc,
				remoteStream,
				subscribedMids: assigned.map((a) => a.mid).filter(Boolean),
				isVideoOn,
				isMicOn
			};
			this.viewerSfuSessions.set(streamId, updatedSession);
			this.monitorPeerConnection(sessionKey, newPc, {
				isSessionActive: () => !updatedSession.isClosed && this.viewerSfuSessions.get(streamId) === updatedSession,
				onStateChange: updatedSession.onConnectionStateChange,
				onReconnectNeeded: () => this.reconnectViewerBroadcast(streamId)
			});
			oldPc.onconnectionstatechange = null;
			oldPc.oniceconnectionstatechange = null;
			try {
				oldPc.close();
			} catch {}
			oldStream.getTracks().forEach((t) => {
				try {
					t.stop();
				} catch {}
			});
			this.deleteSfuSession(oldSfuSessionId).catch(() => {});
			this.setBroadcastState(streamId, {
				isVideoOn,
				isMicOn
			});
			updatedSession.onStreamReconnected?.(remoteStream);
			updatedSession.onConnectionStateChange?.("connected");
			return true;
		} catch (err) {
			if (newPc) try {
				newPc.close();
			} catch {}
			if (newViewerSessionId) await this.deleteSfuSession(newViewerSessionId);
			console.warn("[Solo Live Viewer] SFU reconnect failed:", err);
			return false;
		}
	}
	reconnectPartyVoice(roomId) {
		return this.enqueueSessionOp(`party-lifecycle:${roomId}`, () => this._reconnectPartyVoiceInternal(roomId));
	}
	async _reconnectPartyVoiceInternal(roomId) {
		const existing = this.partySfuSessions.get(roomId);
		if (!existing || existing.isClosed) return false;
		console.info(`[Party SFU] Re-establishing Cloudflare SFU session for room ${roomId}...`);
		try {
			await this.getFirebaseIdToken(true);
			await this.fetchCloudflareTurnCredentials(true).catch(() => {});
		} catch {
			return false;
		}
		if (existing.isClosed || this.partySfuSessions.get(roomId) !== existing) return false;
		const userId = existing.userId;
		const wasPublishing = existing.isPublishing;
		const wasMuted = existing.isMuted;
		let newSubSessionId = "";
		let newSubPc = null;
		let newPubSessionId = "";
		let newPubPc = null;
		let newSession = null;
		try {
			newSubSessionId = (await this.requestPartyRoomSessionToken(roomId, false)).sfuSessionId;
			newSubPc = new RTCPeerConnection(this.getRtcConfiguration());
			newSession = {
				roomId,
				userId,
				profile: existing.profile,
				joinedAtMs: existing.joinedAtMs,
				subSfuSessionId: newSubSessionId,
				subPc: newSubPc,
				pubSfuSessionId: null,
				pubPc: null,
				rawLocalStream: null,
				localStream: null,
				localTrackName: null,
				localMid: null,
				isPublishing: false,
				isMuted: wasPublishing ? wasMuted : true,
				isSpeaking: false,
				isClosed: false,
				subConnectingSinceMs: Date.now(),
				pubConnectingSinceMs: Date.now(),
				reconcileFailCount: 0,
				unsubscribeParticipants: null,
				heartbeatTimer: null,
				reconcileRetryTimer: null,
				subscribedByPeerKey: /* @__PURE__ */ new Map(),
				pendingMidToPeer: /* @__PURE__ */ new Map(),
				latestDesiredPeers: /* @__PURE__ */ new Map(),
				activeRemoteStreams: /* @__PURE__ */ new Map(),
				onError: existing.onError,
				onConnectionStateChange: existing.onConnectionStateChange,
				onParticipantsChange: existing.onParticipantsChange
			};
			this.attachPartyTrackHandlers(newSession, newSubPc);
			if (wasPublishing) {
				newPubSessionId = (await this.requestPartyRoomSessionToken(roomId, true)).sfuSessionId;
				newPubPc = new RTCPeerConnection(this.getRtcConfiguration());
				const liveAudioTrack = existing.localStream?.getAudioTracks().find((t) => t.readyState === "live");
				if (liveAudioTrack && existing.localStream) {
					liveAudioTrack.enabled = !wasMuted;
					const trackName = `party-${roomId}-${userId}-${Date.now().toString(36)}`;
					const published = await this.publishTracksOnSession(newPubSessionId, newPubPc, [{
						track: liveAudioTrack,
						trackName
					}], existing.localStream);
					newSession.pubSfuSessionId = newPubSessionId;
					newSession.pubPc = newPubPc;
					newSession.rawLocalStream = existing.rawLocalStream || existing.localStream;
					newSession.localStream = existing.localStream;
					newSession.localTrackName = trackName;
					newSession.localMid = published[0]?.mid || null;
					newSession.isPublishing = true;
					newSession.isMuted = wasMuted;
					this.isMuted = wasMuted;
					await this.waitForPeerConnected(newPubPc, 15e3);
					this.attachPartyPubMonitor(newSession, newPubPc);
				} else {
					newPubPc.close();
					await this.deleteSfuSession(newPubSessionId);
					newPubPc = null;
					newPubSessionId = "";
					await this.publishPartyLocalMic(newSession, wasMuted);
				}
			}
			if (existing.isClosed || this.partySfuSessions.get(roomId) !== existing) {
				if (newSession.rawLocalStream && newSession.rawLocalStream !== existing.rawLocalStream) newSession.rawLocalStream.getTracks().forEach((t) => t.stop());
				if (newSession.localStream && newSession.localStream !== existing.localStream && newSession.localStream !== newSession.rawLocalStream) newSession.localStream.getTracks().forEach((t) => t.stop());
				newSubPc.close();
				await this.deleteSfuSession(newSubSessionId);
				if (newSession.pubPc) newSession.pubPc.close();
				if (newSession.pubSfuSessionId) await this.deleteSfuSession(newSession.pubSfuSessionId);
				return false;
			}
			this.partySfuSessions.set(roomId, newSession);
			this.monitorPeerConnection(`party:${roomId}`, newSubPc, {
				isSessionActive: () => !newSession.isClosed && this.partySfuSessions.get(roomId) === newSession,
				onStateChange: (state) => {
					if (state === "connecting") newSession.subConnectingSinceMs = Date.now();
					newSession?.onConnectionStateChange?.(state);
				},
				onReconnectNeeded: () => this.reconnectPartyVoice(roomId)
			});
			await this.writePartyParticipantPresence(newSession);
			this.startPartyHeartbeat(newSession);
			this.attachPartyParticipantsListener(newSession);
			existing.isClosed = true;
			existing.subPc.onconnectionstatechange = null;
			existing.subPc.oniceconnectionstatechange = null;
			if (existing.pubPc) {
				existing.pubPc.onconnectionstatechange = null;
				existing.pubPc.oniceconnectionstatechange = null;
			}
			if (existing.heartbeatTimer) {
				clearInterval(existing.heartbeatTimer);
				existing.heartbeatTimer = null;
			}
			if (existing.reconcileRetryTimer) {
				clearTimeout(existing.reconcileRetryTimer);
				existing.reconcileRetryTimer = null;
			}
			if (existing.unsubscribeParticipants) {
				existing.unsubscribeParticipants();
				existing.unsubscribeParticipants = null;
			}
			if (existing.rawLocalStream && existing.rawLocalStream !== newSession.rawLocalStream) existing.rawLocalStream.getTracks().forEach((t) => {
				try {
					t.stop();
				} catch {}
			});
			if (existing.localStream && existing.localStream !== newSession.localStream && existing.localStream !== existing.rawLocalStream) existing.localStream.getTracks().forEach((t) => {
				try {
					t.stop();
				} catch {}
			});
			try {
				existing.subPc.close();
			} catch {}
			if (existing.pubPc) try {
				existing.pubPc.close();
			} catch {}
			this.deleteSfuSession(existing.subSfuSessionId).catch(() => {});
			if (existing.pubSfuSessionId) this.deleteSfuSession(existing.pubSfuSessionId).catch(() => {});
			if (wasPublishing) newSession.onConnectionStateChange?.("connected");
			else this.waitForPeerConnected(newSubPc, 15e3).then(() => {
				if (!newSession?.isClosed) newSession?.onConnectionStateChange?.("connected");
			}).catch(() => {});
			return true;
		} catch (err) {
			if (newSession?.rawLocalStream && newSession.rawLocalStream !== existing.rawLocalStream) newSession.rawLocalStream.getTracks().forEach((t) => {
				try {
					t.stop();
				} catch {}
			});
			if (newSession?.localStream && newSession.localStream !== existing.localStream && newSession.localStream !== newSession.rawLocalStream) newSession.localStream.getTracks().forEach((t) => {
				try {
					t.stop();
				} catch {}
			});
			if (newSubPc) try {
				newSubPc.close();
			} catch {}
			if (newSubSessionId) await this.deleteSfuSession(newSubSessionId);
			if (newSession?.pubPc && newSession.pubPc !== newPubPc) try {
				newSession.pubPc.close();
			} catch {}
			else if (newPubPc) try {
				newPubPc.close();
			} catch {}
			if (newSession?.pubSfuSessionId && newSession.pubSfuSessionId !== newPubSessionId) await this.deleteSfuSession(newSession.pubSfuSessionId);
			else if (newPubSessionId) await this.deleteSfuSession(newPubSessionId);
			console.warn("[Party SFU] Reconnect failed:", err);
			return false;
		}
	}
	startSoloLiveHost(params) {
		return this.enqueueSessionOp(`host-lifecycle:${params.streamId}`, () => this._startSoloLiveHostInternal(params));
	}
	async _startSoloLiveHostInternal(params) {
		const { streamId, hostId, facing = "user", isVideoOn = true, isMicOn = true, onConnectionStateChange, onReconnected, onPublishedEarly } = params;
		await this._stopHostBroadcastInternal(streamId);
		this.isVideoPaused = !isVideoOn;
		this.isMuted = !isMicOn;
		await this.getFirebaseIdToken();
		let stream = null;
		let sfuSessionId = "";
		let pc = null;
		try {
			stream = (await Promise.all([
				this.getLocalMediaStream(facing, true),
				this.ensureSfuBackendConfigured(),
				this.fetchCloudflareTurnCredentials().catch(() => [])
			]))[0];
			const videoTrack = stream.getVideoTracks()[0];
			const audioTrack = stream.getAudioTracks()[0];
			if (!videoTrack && !audioTrack) throw new Error("Camera and microphone tracks were not available.");
			if (videoTrack) videoTrack.enabled = isVideoOn;
			if (audioTrack) audioTrack.enabled = isMicOn;
			let publishedTracks = [];
			for (let publishAttempt = 0; publishAttempt < 2; publishAttempt++) try {
				sfuSessionId = await this.createSfuSession();
				pc = new RTCPeerConnection(this.getRtcConfiguration());
				const suffix = `${Date.now().toString(36)}${publishAttempt > 0 ? "r" : ""}`;
				const tracksToPublish = [];
				if (videoTrack) tracksToPublish.push({
					track: videoTrack,
					trackName: `${streamId}-video-${suffix}`
				});
				if (audioTrack) tracksToPublish.push({
					track: audioTrack,
					trackName: `${streamId}-audio-${suffix}`
				});
				publishedTracks = await this.publishTracksOnSession(sfuSessionId, pc, tracksToPublish, stream);
				if (onPublishedEarly) try {
					onPublishedEarly({
						stream,
						sfuSessionId,
						publishedTracks
					});
				} catch {}
				await this.waitForPeerConnected(pc, 15e3);
				break;
			} catch (attemptErr) {
				if (pc) {
					try {
						pc.close();
					} catch {}
					pc = null;
				}
				if (sfuSessionId) {
					await this.deleteSfuSession(sfuSessionId);
					sfuSessionId = "";
				}
				const isTransientSfuFailure = attemptErr?.code === "SFU_BACKEND_UNREACHABLE" || this.isRetryableGatewayStatus(Number(attemptErr?.status || 0), attemptErr?.code);
				if (publishAttempt === 0 && isTransientSfuFailure) {
					await this.delayMs(400);
					continue;
				}
				throw attemptErr;
			}
			if (!pc || !sfuSessionId) throw new Error("Unable to establish Live SFU peer connection.");
			const sessionObj = {
				streamId,
				hostId,
				sfuSessionId,
				pc,
				stream,
				publishedTracks,
				facing,
				isVideoOn,
				isMicOn,
				isClosed: false,
				onConnectionStateChange,
				onReconnected
			};
			this.hostSfuSessions.set(streamId, sessionObj);
			this.monitorPeerConnection(`host:${streamId}`, pc, {
				isSessionActive: () => !sessionObj.isClosed && this.hostSfuSessions.get(streamId) === sessionObj,
				onStateChange: onConnectionStateChange,
				onReconnectNeeded: () => this.reconnectHostBroadcast(streamId)
			});
			this.setBroadcastState(streamId, {
				isVideoOn,
				isMicOn
			});
			this.startLiveStreamHeartbeat(streamId);
			return {
				stream,
				sfuSessionId,
				publishedTracks
			};
		} catch (err) {
			if (pc) try {
				pc.close();
			} catch {}
			if (sfuSessionId) await this.deleteSfuSession(sfuSessionId);
			if (stream) {
				stream.getTracks().forEach((t) => {
					try {
						t.stop();
					} catch {}
				});
				if (this.localStream === stream) this.localStream = null;
			}
			throw err;
		}
	}
	async adaptHostMediaBitrate(streamId) {
		const session = this.hostSfuSessions.get(streamId);
		if (!session || session.isClosed || session.pc.connectionState === "closed") return;
		try {
			const stats = await this.getHostNetworkLatencyStats(streamId);
			smartNetworkService.reportWebRtcQuality({
				rttMs: stats.rttMs,
				packetLossPct: stats.packetLossPct
			});
			const policy = smartNetworkService.getPolicy();
			for (const sender of session.pc.getSenders()) {
				const track = sender.track;
				if (!track) continue;
				const params = sender.getParameters();
				if (!params.encodings || params.encodings.length === 0) params.encodings = [{}];
				if (track.kind === "video") {
					const targetBitrate = Math.max(16e4, policy.liveVideoMaxBitrateKbps * 1e3);
					const targetFps = Math.max(12, policy.liveVideoMaxFramerate || 24);
					const targetScale = Math.max(1, policy.liveVideoScaleDownBy || 1);
					if (params.encodings[0].maxBitrate !== targetBitrate || params.encodings[0].maxFramerate !== targetFps || params.encodings[0].scaleResolutionDownBy !== targetScale) {
						params.encodings[0].maxBitrate = targetBitrate;
						params.encodings[0].maxFramerate = targetFps;
						params.encodings[0].scaleResolutionDownBy = targetScale;
						params.degradationPreference = "maintain-framerate";
						await sender.setParameters(params).catch(() => {});
					}
				} else if (track.kind === "audio") {
					const targetAudioBitrate = policy.voicePriorityMode === "ultra_low_bandwidth" ? 2e4 : policy.voicePriorityMode === "low_bandwidth" ? 24e3 : 32e3;
					if (params.encodings[0].maxBitrate !== targetAudioBitrate) {
						params.encodings[0].maxBitrate = targetAudioBitrate;
						params.encodings[0].priority = "high";
						params.encodings[0].networkPriority = "high";
						await sender.setParameters(params).catch(() => {});
					}
				}
			}
		} catch {}
	}
	startLiveStreamHeartbeat(streamId) {
		if (!streamId) return;
		this.stopLiveStreamHeartbeat(streamId);
		const timer = setInterval(() => {
			const session = this.hostSfuSessions.get(streamId);
			if (!session || session.isClosed) {
				this.stopLiveStreamHeartbeat(streamId);
				return;
			}
			this.sendLiveStreamHeartbeat(streamId).catch(() => {});
			this.adaptHostMediaBitrate(streamId);
		}, LIVE_HEARTBEAT_INTERVAL_MS);
		this.hostHeartbeatTimers.set(streamId, timer);
	}
	stopLiveStreamHeartbeat(streamId) {
		const timer = this.hostHeartbeatTimers.get(streamId);
		if (timer) {
			clearInterval(timer);
			this.hostHeartbeatTimers.delete(streamId);
		}
	}
	async sendLiveStreamHeartbeat(streamId) {
		if (!streamId || !auth.currentUser || isFirestoreQuotaExceeded()) return;
		const session = this.hostSfuSessions.get(streamId);
		if (!session || session.isClosed) return;
		const nowMs = Date.now();
		try {
			await updateDoc(doc(db, "liveStreams", streamId), {
				lastHeartbeat: serverTimestamp(),
				lastHeartbeatMs: nowMs,
				lastSeenAt: serverTimestamp(),
				lastSeenAtMs: nowMs,
				updatedAt: new Date(nowMs).toISOString()
			});
		} catch (err) {
			if (err?.code === "not-found") return;
			if (isFirestoreQuotaExceededError(err)) {
				notifyFirestoreQuotaExceeded();
				return;
			}
			console.warn(`[WebRTC SFU] Live heartbeat update failed for ${streamId}:`, err);
		}
	}
	setHostCameraState(streamId, isVideoOn) {
		this.isVideoPaused = !isVideoOn;
		this.toggleVideo(isVideoOn);
		const hostSession = this.hostSfuSessions.get(streamId);
		if (hostSession) {
			hostSession.isVideoOn = isVideoOn;
			hostSession.stream.getVideoTracks().forEach((t) => t.enabled = isVideoOn);
		}
		const prev = this.getBroadcastState(streamId);
		this.setBroadcastState(streamId, {
			isVideoOn,
			isMicOn: prev.isMicOn
		});
	}
	setHostMicState(streamId, isMicOn) {
		this.isMuted = !isMicOn;
		this.toggleMicrophone(isMicOn);
		const hostSession = this.hostSfuSessions.get(streamId);
		if (hostSession) {
			hostSession.isMicOn = isMicOn;
			hostSession.stream.getAudioTracks().forEach((t) => t.enabled = isMicOn);
		}
		const prev = this.getBroadcastState(streamId);
		this.setBroadcastState(streamId, {
			isVideoOn: prev.isVideoOn,
			isMicOn
		});
	}
	async getHostNetworkLatencyStats(streamId) {
		const hostSession = this.hostSfuSessions.get(streamId);
		if (!hostSession || hostSession.isClosed) return {
			rttMs: null,
			packetLossPct: null,
			connectionState: "idle"
		};
		const pc = hostSession.pc;
		const connectionState = String(pc.connectionState || pc.iceConnectionState || "unknown");
		if (pc.connectionState === "closed") return {
			rttMs: null,
			packetLossPct: null,
			connectionState: "closed"
		};
		try {
			const stats = await pc.getStats();
			let candidateRttMs = null;
			let remoteRttMs = null;
			let totalLost = 0;
			let totalReceived = 0;
			let maxFractionLost = null;
			stats.forEach((report) => {
				if (report.type === "candidate-pair" && (report.nominated || report.state === "succeeded") && typeof report.currentRoundTripTime === "number" && Number.isFinite(report.currentRoundTripTime)) candidateRttMs = Math.round(report.currentRoundTripTime * 1e3);
				if (report.type === "remote-inbound-rtp") {
					if (typeof report.roundTripTime === "number" && Number.isFinite(report.roundTripTime)) remoteRttMs = Math.round(report.roundTripTime * 1e3);
					if (typeof report.fractionLost === "number" && Number.isFinite(report.fractionLost)) {
						const pct = Math.max(0, Math.min(100, report.fractionLost * 100));
						maxFractionLost = maxFractionLost === null ? pct : Math.max(maxFractionLost, pct);
					}
					if (typeof report.packetsLost === "number") totalLost += Math.max(0, report.packetsLost);
					if (typeof report.packetsReceived === "number") totalReceived += Math.max(0, report.packetsReceived);
				}
			});
			const rttMs = candidateRttMs ?? remoteRttMs;
			const computedLoss = totalLost + totalReceived > 0 ? Math.round(totalLost / (totalLost + totalReceived) * 1e3) / 10 : null;
			return {
				rttMs,
				packetLossPct: maxFractionLost !== null ? Math.round(maxFractionLost * 10) / 10 : computedLoss,
				connectionState
			};
		} catch {
			return {
				rttMs: null,
				packetLossPct: null,
				connectionState
			};
		}
	}
	stopHostBroadcast(streamId, keepalive = false) {
		if (keepalive) return this._stopHostBroadcastInternal(streamId, true);
		return this.enqueueSessionOp(`host-lifecycle:${streamId}`, () => this._stopHostBroadcastInternal(streamId, false));
	}
	async _stopHostBroadcastInternal(streamId, keepalive = false) {
		this.stopLiveStreamHeartbeat(streamId);
		this.clearReconnectState(`host:${streamId}`, true);
		const hostSession = this.hostSfuSessions.get(streamId);
		this.hostSfuSessions.delete(streamId);
		this.stopLocalMediaStream();
		if (hostSession) {
			hostSession.isClosed = true;
			hostSession.pc.onconnectionstatechange = null;
			hostSession.pc.oniceconnectionstatechange = null;
			try {
				hostSession.stream.getTracks().forEach((t) => t.stop());
			} catch {}
			try {
				hostSession.pc.close();
			} catch {}
			await this.deleteSfuSession(hostSession.sfuSessionId, keepalive);
		}
	}
	/**
	* Subscribe as a remote viewer via Cloudflare Realtime SFU.
	* NEVER captures local camera/mic. NEVER falls back to local host stream.
	* NEVER resolves with an empty placeholder MediaStream.
	*/
	async subscribeToRemoteBroadcast(streamId, _hostUser, options, onStateUpdate) {
		this.stopLocalMediaStream();
		await this.unsubscribeFromRemoteBroadcast(streamId);
		if (onStateUpdate) this.onBroadcastStateChange(streamId, onStateUpdate);
		const hostSfuSessionId = options?.sfuSessionId;
		const publishedTracks = Array.isArray(options?.publishedTracks) ? options.publishedTracks.filter((t) => Boolean(t?.trackName)) : [];
		if (!hostSfuSessionId || publishedTracks.length === 0) throw new Error("This broadcast does not have an active Cloudflare SFU media stream.");
		await this.getFirebaseIdToken();
		await Promise.all([this.ensureSfuBackendConfigured(), this.fetchCloudflareTurnCredentials().catch(() => [])]);
		const viewerSessionId = await this.createSfuSession();
		const pc = new RTCPeerConnection(this.getRtcConfiguration());
		const remoteStream = new MediaStream();
		let tracksReceived = 0;
		const expectedTrackCount = Math.min(2, publishedTracks.length);
		let resolveTrackWaiter = null;
		let firstTrackSettleTimer = null;
		const firstTrackPromise = new Promise((resolve) => {
			resolveTrackWaiter = resolve;
		});
		pc.ontrack = (event) => {
			const track = event.track;
			if (!track) return;
			track.enabled = true;
			if (!remoteStream.getTracks().some((t) => t.id === track.id)) remoteStream.addTrack(track);
			tracksReceived += 1;
			options.onTrackAdded?.(track, remoteStream);
			if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("alphamate-live-remote-track", { detail: {
				streamId,
				stream: remoteStream,
				track
			} }));
			if (remoteStream.getTracks().length >= expectedTrackCount) {
				if (firstTrackSettleTimer) {
					clearTimeout(firstTrackSettleTimer);
					firstTrackSettleTimer = null;
				}
				resolveTrackWaiter?.();
			} else if (!firstTrackSettleTimer) firstTrackSettleTimer = setTimeout(() => {
				firstTrackSettleTimer = null;
				resolveTrackWaiter?.();
			}, 1200);
		};
		try {
			const assigned = await this.subscribeTracksOnSession(viewerSessionId, pc, publishedTracks.map((t) => ({
				publisherSessionId: hostSfuSessionId,
				trackName: t.trackName
			})), {
				contextType: "live",
				contextId: streamId
			});
			await Promise.all([this.waitForPeerConnected(pc, 15e3), Promise.race([firstTrackPromise, new Promise((_, reject) => setTimeout(() => {
				if (tracksReceived === 0) reject(/* @__PURE__ */ new Error("No live audio/video tracks arrived from Cloudflare SFU."));
				else resolveTrackWaiter?.();
			}, 12e3))])]);
			if (firstTrackSettleTimer) {
				clearTimeout(firstTrackSettleTimer);
				firstTrackSettleTimer = null;
			}
			if (remoteStream.getTracks().length === 0) throw new Error("Remote media stream contained zero active tracks.");
			const initialState = {
				isVideoOn: options.isVideoOn !== false,
				isMicOn: options.isMicOn !== false
			};
			const viewerSessionObj = {
				streamId,
				sfuSessionId: viewerSessionId,
				hostSfuSessionId,
				publishedTracks,
				pc,
				remoteStream,
				subscribedMids: assigned.map((a) => a.mid).filter(Boolean),
				isVideoOn: initialState.isVideoOn,
				isMicOn: initialState.isMicOn,
				isClosed: false,
				onConnectionStateChange: options.onConnectionStateChange,
				onStreamReconnected: options.onStreamReconnected
			};
			this.viewerSfuSessions.set(streamId, viewerSessionObj);
			this.monitorPeerConnection(`viewer:${streamId}`, pc, {
				isSessionActive: () => !viewerSessionObj.isClosed && this.viewerSfuSessions.get(streamId) === viewerSessionObj,
				onStateChange: options.onConnectionStateChange,
				onReconnectNeeded: () => this.reconnectViewerBroadcast(streamId)
			});
			this.setBroadcastState(streamId, initialState);
			return {
				stream: remoteStream,
				isVideoOn: initialState.isVideoOn,
				isMicOn: initialState.isMicOn,
				viewerSessionId
			};
		} catch (err) {
			try {
				pc.close();
			} catch {}
			await this.deleteSfuSession(viewerSessionId);
			throw err;
		}
	}
	async unsubscribeFromRemoteBroadcast(streamId, keepalive = false) {
		this.clearReconnectState(`viewer:${streamId}`, true);
		const session = this.viewerSfuSessions.get(streamId);
		this.viewerSfuSessions.delete(streamId);
		if (session) {
			session.isClosed = true;
			session.pc.onconnectionstatechange = null;
			session.pc.oniceconnectionstatechange = null;
			session.remoteStream.getTracks().forEach((t) => {
				try {
					t.stop();
				} catch {}
			});
			try {
				session.pc.close();
			} catch {}
			await this.deleteSfuSession(session.sfuSessionId, keepalive);
		}
		this.remoteStreams.delete(streamId);
	}
	getBroadcastState(streamId) {
		return this.broadcastStates.get(streamId) || {
			isVideoOn: true,
			isMicOn: true
		};
	}
	onBroadcastStateChange(streamId, listener) {
		if (!this.stateListeners.has(streamId)) this.stateListeners.set(streamId, /* @__PURE__ */ new Set());
		this.stateListeners.get(streamId).add(listener);
		listener(this.getBroadcastState(streamId));
		return () => {
			const set = this.stateListeners.get(streamId);
			if (set) {
				set.delete(listener);
				if (set.size === 0) this.stateListeners.delete(streamId);
			}
		};
	}
	setBroadcastState(streamId, state) {
		this.broadcastStates.set(streamId, state);
		const listeners = this.stateListeners.get(streamId);
		if (listeners) listeners.forEach((fn) => {
			try {
				fn(state);
			} catch {}
		});
	}
	hasActivePartySession(roomId) {
		const s = this.partySfuSessions.get(roomId);
		return Boolean(s && !s.isClosed && s.subPc.connectionState !== "closed" && s.subPc.connectionState !== "failed");
	}
	getActivePartyRemoteStreams(roomId) {
		const session = this.partySfuSessions.get(roomId);
		if (!session || session.isClosed) return [];
		return Array.from(session.activeRemoteStreams.entries()).map(([peerId, stream]) => ({
			peerId,
			stream
		}));
	}
	async getPartyRemoteAudioActivity(roomId) {
		const speakingPeers = /* @__PURE__ */ new Set();
		const session = this.partySfuSessions.get(roomId);
		if (!session || session.isClosed || session.subPc.connectionState === "closed") return speakingPeers;
		try {
			const receivers = session.subPc.getReceivers();
			for (const receiver of receivers) {
				if (!receiver.track || receiver.track.kind !== "audio" || receiver.track.readyState !== "live") continue;
				const mid = session.subPc.getTransceivers().find((t) => t.receiver === receiver)?.mid || "";
				const peerId = mid ? session.pendingMidToPeer.get(mid) : void 0;
				if (!peerId) continue;
				if (typeof receiver.getSynchronizationSources === "function") {
					if ((receiver.getSynchronizationSources() || []).some((src) => typeof src?.audioLevel === "number" && src.audioLevel > .015)) {
						speakingPeers.add(peerId);
						continue;
					}
				}
				(await receiver.getStats().catch(() => null))?.forEach((report) => {
					if (report.type === "inbound-rtp" && report.kind === "audio") {
						if (Number(report.audioLevel || 0) > .015) speakingPeers.add(peerId);
					}
				});
			}
		} catch {}
		return speakingPeers;
	}
	startPartyVoice(roomId, userId, isMuted = false, listenOnly = false, callbacks) {
		if (callbacks) this.partyRoomCallbacks.set(roomId, callbacks);
		return this.enqueueSessionOp(`party-lifecycle:${roomId}`, () => this._startPartyVoiceInternal(roomId, userId, isMuted, listenOnly, callbacks));
	}
	dispatchPartyRemoteStream(roomId, peerId, stream) {
		if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("alphamate-party-remote-stream", { detail: {
			roomId,
			peerId,
			stream
		} }));
	}
	resolvePeerIdForTrack(session, pc, mid, receiver) {
		if (mid && session.pendingMidToPeer.has(mid)) return session.pendingMidToPeer.get(mid);
		if (receiver) {
			const transceiver = pc.getTransceivers().find((t) => t.receiver === receiver);
			if (transceiver?.mid && session.pendingMidToPeer.has(transceiver.mid)) return session.pendingMidToPeer.get(transceiver.mid);
		}
		const unattachedSubs = Array.from(session.subscribedByPeerKey.values()).filter((sub) => sub.stream.getTracks().length === 0);
		if (unattachedSubs.length === 1) return unattachedSubs[0].peerId;
	}
	ensureCanonicalRemoteAudioStream(session, peerId, track, mid) {
		const currentUid = auth.currentUser?.uid;
		if (!peerId || peerId === session.userId || currentUid && peerId === currentUid) return null;
		track.enabled = true;
		const existingStream = session.activeRemoteStreams.get(peerId);
		if (existingStream) {
			if (existingStream.getAudioTracks().some((t) => t.id === track.id)) {
				for (const [, sub] of session.subscribedByPeerKey.entries()) if (sub.peerId === peerId && (sub.mid === mid || !sub.mid)) {
					sub.mid = mid || sub.mid;
					sub.stream = existingStream;
				}
				return existingStream;
			}
			existingStream.getAudioTracks().forEach((oldTrack) => {
				if (oldTrack.readyState === "ended") try {
					existingStream.removeTrack(oldTrack);
				} catch {}
			});
			existingStream.addTrack(track);
			for (const [, sub] of session.subscribedByPeerKey.entries()) if (sub.peerId === peerId && (sub.mid === mid || !sub.mid)) {
				sub.mid = mid || sub.mid;
				sub.stream = existingStream;
			}
			this.dispatchPartyRemoteStream(session.roomId, peerId, existingStream);
			return existingStream;
		}
		const stream = new MediaStream([track]);
		session.activeRemoteStreams.set(peerId, stream);
		for (const [, sub] of session.subscribedByPeerKey.entries()) if (sub.peerId === peerId && (sub.mid === mid || !sub.mid || sub.stream.getTracks().length === 0)) {
			sub.mid = mid || sub.mid;
			sub.stream = stream;
		}
		this.dispatchPartyRemoteStream(session.roomId, peerId, stream);
		return stream;
	}
	attachPartyTrackHandlers(session, subPc) {
		subPc.ontrack = (event) => {
			if (session.isClosed || !event.track) return;
			const resolvedMid = event.transceiver?.mid || subPc.getTransceivers().find((t) => t.receiver === event.receiver)?.mid || "";
			const peerId = this.resolvePeerIdForTrack(session, subPc, resolvedMid, event.receiver);
			if (!peerId) {
				console.warn("[Party SFU] Received track before mid->peer mapping was ready:", {
					roomId: session.roomId,
					mid: resolvedMid,
					kind: event.track.kind
				});
				return;
			}
			this.ensureCanonicalRemoteAudioStream(session, peerId, event.track, resolvedMid);
			console.info("[Party SFU] Remote audio track attached:", {
				roomId: session.roomId,
				peerId,
				mid: resolvedMid,
				readyState: event.track.readyState,
				muted: event.track.muted,
				iceConnectionState: subPc.iceConnectionState
			});
			event.track.onunmute = () => {
				if (session.isClosed) return;
				this.ensureCanonicalRemoteAudioStream(session, peerId, event.track, resolvedMid);
			};
		};
	}
	attachPartyPubMonitor(session, pubPc) {
		this.monitorPeerConnection(`party-pub:${session.roomId}`, pubPc, {
			isSessionActive: () => !session.isClosed && this.partySfuSessions.get(session.roomId) === session && session.pubPc === pubPc,
			onStateChange: (state) => {
				if (state === "connecting") session.pubConnectingSinceMs = Date.now();
				if (state === "connected") session.onConnectionStateChange?.("connected");
				else if (state === "disconnected" || state === "failed") session.onConnectionStateChange?.(state);
			},
			onReconnectNeeded: () => this.reconnectPartyPublisher(session.roomId)
		});
	}
	reconnectPartyPublisher(roomId) {
		return this.enqueueSessionOp(`party-lifecycle:${roomId}`, async () => {
			const session = this.partySfuSessions.get(roomId);
			if (!session || session.isClosed || !session.isPublishing) return false;
			try {
				await this.getFirebaseIdToken(true);
				await this.fetchCloudflareTurnCredentials(true).catch(() => {});
				await this.publishPartyLocalMic(session, session.isMuted);
				await this.writePartyParticipantPresence(session);
				return true;
			} catch (err) {
				console.warn("[Party SFU] Publisher reconnect failed:", err);
				return false;
			}
		});
	}
	startPartyHeartbeat(session) {
		if (session.heartbeatTimer) clearInterval(session.heartbeatTimer);
		session.heartbeatTimer = setInterval(() => {
			if (session.isClosed) return;
			this.writePartyParticipantPresence(session).catch(() => {});
			if (session.latestDesiredPeers.size > 0) {
				if (Array.from(session.latestDesiredPeers.keys()).some((k) => !session.subscribedByPeerKey.has(k))) this.reconcilePartySubscriptions(session).catch(() => {});
			}
			if (session.subscribedByPeerKey.size > 0 && (session.subPc.connectionState === "failed" || session.subPc.iceConnectionState === "failed" || session.subPc.connectionState === "connecting" && Date.now() - session.subConnectingSinceMs > 18e3)) {
				session.subConnectingSinceMs = Date.now();
				this.reconnectPartyVoice(session.roomId).catch(() => {});
			}
			if (session.isPublishing && session.pubPc && (session.pubPc.connectionState === "failed" || session.pubPc.iceConnectionState === "failed" || session.pubPc.connectionState === "connecting" && Date.now() - session.pubConnectingSinceMs > 18e3)) {
				session.pubConnectingSinceMs = Date.now();
				this.reconnectPartyPublisher(session.roomId).catch(() => {});
			}
		}, PARTY_HEARTBEAT_INTERVAL_MS);
	}
	attachPartyParticipantsListener(session) {
		if (session.unsubscribeParticipants) {
			session.unsubscribeParticipants();
			session.unsubscribeParticipants = null;
		}
		const participantsRef = collection(db, "partyRooms", session.roomId, "voiceParticipants");
		const unsubSnapshot = onSnapshot(participantsRef, (snapshot) => {
			if (session.isClosed) return;
			const desiredPeers = /* @__PURE__ */ new Map();
			const activeParticipantsByUid = /* @__PURE__ */ new Map();
			const now = Date.now();
			const currentUid = auth.currentUser?.uid;
			snapshot.docs.forEach((docSnap) => {
				const peerId = docSnap.id;
				const data = docSnap.data();
				const lastSeenMs = typeof data?.lastSeenAt?.toMillis === "function" ? data.lastSeenAt.toMillis() : typeof data?.lastSeenAtMs === "number" ? data.lastSeenAtMs : now;
				if (!(now - lastSeenMs <= 15e3) && peerId !== session.userId) return;
				activeParticipantsByUid.set(peerId, {
					userId: peerId,
					uniqueId: String(data?.uniqueId || peerId),
					displayName: String(data?.displayName || "Guest"),
					avatar: String(data?.avatar || ""),
					level: Number(data?.level) || 1,
					vipTier: Number(data?.vipTier) || 0,
					countryFlag: data?.countryFlag ? String(data.countryFlag) : void 0,
					isHost: Boolean(data?.isHost),
					joinedAtMs: Number(data?.joinedAtMs) || lastSeenMs,
					sfuSessionId: String(data?.sfuSessionId || ""),
					trackName: typeof data?.trackName === "string" ? data.trackName : null,
					mid: typeof data?.mid === "string" ? data.mid : null,
					isPublishing: Boolean(data?.isPublishing),
					listenOnly: Boolean(data?.listenOnly),
					isMuted: data?.isMuted !== false,
					isSpeaking: Boolean(data?.isSpeaking) && data?.isMuted === false,
					lastSeenAtMs: lastSeenMs
				});
				if (peerId === session.userId || currentUid && peerId === currentUid) return;
				if (data?.isPublishing === true && !data?.listenOnly && typeof data?.sfuSessionId === "string" && data.sfuSessionId && data.sfuSessionId !== session.pubSfuSessionId && data.sfuSessionId !== session.subSfuSessionId && typeof data?.trackName === "string" && data.trackName) {
					const peerKey = `${peerId}::${data.sfuSessionId}::${data.trackName}`;
					desiredPeers.set(peerKey, {
						peerId,
						publisherSessionId: data.sfuSessionId,
						trackName: data.trackName
					});
				}
			});
			session.latestDesiredPeers = desiredPeers;
			session.onParticipantsChange?.(Array.from(activeParticipantsByUid.values()));
			this.reconcilePartySubscriptions(session).catch((err) => {
				console.warn("[Party SFU] Subscription reconciliation error:", err);
				if (err?.status === 403 || session.reconcileFailCount >= 2) session.onError?.(err instanceof Error ? err : new Error(String(err)));
			});
		}, (error) => {
			if (error?.code === "permission-denied" && !auth.currentUser) {
				console.warn("[Party SFU] Participants listener detached after sign-out.");
				return;
			}
			console.error("[Party SFU] Participants listener error:", error);
			session.onError?.(error);
		});
		const unsubSignal = realtimeSocket.onRoomEvent("party", session.roomId, (event) => {
			if (session.isClosed) return;
			if (event.type === "room:signal" && event.signal?.type === "voice_updated") {
				const { peerId, sfuSessionId, trackName, isPublishing } = event.signal;
				if (peerId && peerId !== session.userId && peerId !== auth.currentUser?.uid) {
					if (isPublishing && sfuSessionId && trackName) {
						const peerKey = `${peerId}::${sfuSessionId}::${trackName}`;
						if (!session.latestDesiredPeers.has(peerKey)) session.latestDesiredPeers.set(peerKey, {
							peerId,
							publisherSessionId: sfuSessionId,
							trackName
						});
					}
					this.reconcilePartySubscriptions(session).catch(() => {});
				}
			}
		});
		session.unsubscribeParticipants = () => {
			unsubSnapshot();
			unsubSignal();
		};
	}
	async _startPartyVoiceInternal(roomId, userId, isMuted = false, listenOnly = false, callbacks) {
		const resolvedCallbacks = callbacks || this.partyRoomCallbacks.get(roomId);
		const existing = this.partySfuSessions.get(roomId);
		if (existing && !existing.isClosed && existing.userId === userId && existing.subPc.connectionState !== "closed" && existing.subPc.connectionState !== "failed") {
			if (resolvedCallbacks?.profile) existing.profile = {
				...existing.profile,
				...resolvedCallbacks.profile
			};
			if (resolvedCallbacks?.onError) existing.onError = resolvedCallbacks.onError;
			if (resolvedCallbacks?.onConnectionStateChange) existing.onConnectionStateChange = resolvedCallbacks.onConnectionStateChange;
			if (resolvedCallbacks?.onParticipantsChange) existing.onParticipantsChange = resolvedCallbacks.onParticipantsChange;
			return this._setPartySpeakingModeInternal(roomId, userId, !listenOnly, isMuted);
		}
		await this._stopPartyVoiceInternal(roomId, false, false);
		await this.getFirebaseIdToken();
		await Promise.all([this.ensureSfuBackendConfigured(), this.fetchCloudflareTurnCredentials().catch(() => [])]);
		const subSfuSessionId = (await this.requestPartyRoomSessionToken(roomId, false)).sfuSessionId;
		const subPc = new RTCPeerConnection(this.getRtcConfiguration());
		const session = {
			roomId,
			userId,
			profile: resolvedCallbacks?.profile || {},
			joinedAtMs: Date.now(),
			subSfuSessionId,
			subPc,
			pubSfuSessionId: null,
			pubPc: null,
			rawLocalStream: null,
			localStream: null,
			localTrackName: null,
			localMid: null,
			isPublishing: false,
			isMuted: listenOnly ? true : isMuted,
			isSpeaking: false,
			isClosed: false,
			subConnectingSinceMs: Date.now(),
			pubConnectingSinceMs: Date.now(),
			reconcileFailCount: 0,
			unsubscribeParticipants: null,
			heartbeatTimer: null,
			reconcileRetryTimer: null,
			subscribedByPeerKey: /* @__PURE__ */ new Map(),
			pendingMidToPeer: /* @__PURE__ */ new Map(),
			latestDesiredPeers: /* @__PURE__ */ new Map(),
			activeRemoteStreams: /* @__PURE__ */ new Map(),
			onError: resolvedCallbacks?.onError,
			onConnectionStateChange: resolvedCallbacks?.onConnectionStateChange,
			onParticipantsChange: resolvedCallbacks?.onParticipantsChange
		};
		this.partySfuSessions.set(roomId, session);
		this.attachPartyTrackHandlers(session, subPc);
		this.monitorPeerConnection(`party:${roomId}`, subPc, {
			isSessionActive: () => !session.isClosed && this.partySfuSessions.get(roomId) === session,
			onStateChange: (state) => {
				if (state === "connecting") session.subConnectingSinceMs = Date.now();
				session.onConnectionStateChange?.(state);
			},
			onReconnectNeeded: () => this.reconnectPartyVoice(roomId)
		});
		try {
			if (!listenOnly) await this.publishPartyLocalMic(session, isMuted);
			await this.writePartyParticipantPresence(session);
			this.startPartyHeartbeat(session);
			this.attachPartyParticipantsListener(session);
			return session.localStream;
		} catch (err) {
			await this._stopPartyVoiceInternal(roomId, false, false);
			throw err;
		}
	}
	updatePartySpeakingIndicator(roomId, isSpeaking) {
		const session = this.partySfuSessions.get(roomId);
		if (!session || session.isClosed) return;
		const effectiveSpeaking = Boolean(isSpeaking && session.isPublishing && !session.isMuted);
		if (session.isSpeaking === effectiveSpeaking) return;
		session.isSpeaking = effectiveSpeaking;
		const uid = auth.currentUser?.uid || session.userId;
		if (!uid || isFirestoreQuotaExceeded()) return;
		updateDoc(doc(db, "partyRooms", roomId, "voiceParticipants", uid), {
			isSpeaking: effectiveSpeaking,
			lastSeenAt: serverTimestamp(),
			lastSeenAtMs: Date.now()
		}).catch((err) => {
			if (isFirestoreQuotaExceededError(err)) notifyFirestoreQuotaExceeded();
		});
	}
	setPartySpeakingMode(roomId, userId, canSpeak, isMuted, profile) {
		if (profile) {
			const prev = this.partyRoomCallbacks.get(roomId) || {};
			this.partyRoomCallbacks.set(roomId, {
				...prev,
				profile
			});
		}
		return this.enqueueSessionOp(`party-lifecycle:${roomId}`, () => this._setPartySpeakingModeInternal(roomId, userId, canSpeak, isMuted, profile));
	}
	async _setPartySpeakingModeInternal(roomId, userId, canSpeak, isMuted, profile) {
		const session = this.partySfuSessions.get(roomId);
		if (!session || session.isClosed || session.userId !== userId) {
			const savedCallbacks = this.partyRoomCallbacks.get(roomId) || {};
			return this._startPartyVoiceInternal(roomId, userId, isMuted, !canSpeak, {
				...savedCallbacks,
				...profile ? { profile } : {}
			});
		}
		if (profile) session.profile = {
			...session.profile,
			...profile
		};
		if (canSpeak && !session.isPublishing) {
			await this.publishPartyLocalMic(session, isMuted);
			await this.writePartyParticipantPresence(session);
			return session.localStream;
		}
		if (!canSpeak && session.isPublishing) {
			session.isSpeaking = false;
			await this.unpublishPartyLocalMic(session);
			await this.writePartyParticipantPresence(session);
			return null;
		}
		if (canSpeak && session.isPublishing) {
			const hardwareStream = session.rawLocalStream || session.localStream;
			if (!Boolean(hardwareStream?.getAudioTracks().some((t) => t.readyState === "live")) && session.pubPc) try {
				const newRawStream = await navigator.mediaDevices.getUserMedia({
					audio: {
						echoCancellation: true,
						noiseSuppression: true,
						autoGainControl: true,
						channelCount: 1
					},
					video: false
				});
				const processedStream = await audioFilter.attachInputStream(newRawStream, { isMuted });
				const newTrack = processedStream.getAudioTracks()[0] || newRawStream.getAudioTracks()[0];
				if (newTrack) {
					newTrack.enabled = !isMuted;
					const audioSender = session.pubPc.getSenders().find((s) => s.track?.kind === "audio" || !s.track);
					if (audioSender) await audioSender.replaceTrack(newTrack);
					if (session.rawLocalStream && session.rawLocalStream !== newRawStream) session.rawLocalStream.getTracks().forEach((t) => {
						try {
							t.stop();
						} catch {}
					});
					if (session.localStream && session.localStream !== session.rawLocalStream && session.localStream !== processedStream) session.localStream.getTracks().forEach((t) => {
						try {
							t.stop();
						} catch {}
					});
					session.rawLocalStream = newRawStream;
					session.localStream = processedStream;
					this.initAudioAnalyser(newRawStream);
				}
			} catch (err) {
				console.warn("[Party SFU] Failed to re-acquire ended mic track:", err);
			}
			this.isMuted = isMuted;
			session.isMuted = isMuted;
			audioFilter.setMuted(isMuted);
			if (isMuted) session.isSpeaking = false;
			session.rawLocalStream?.getAudioTracks().forEach((t) => {
				t.enabled = !isMuted;
			});
			session.localStream?.getAudioTracks().forEach((t) => {
				t.enabled = !isMuted;
			});
			session.pubPc?.getSenders().forEach((sender) => {
				if (sender.track?.kind === "audio") sender.track.enabled = !isMuted;
			});
			await this.writePartyParticipantPresence(session);
		}
		return session.localStream;
	}
	getPartyVoiceFilter() {
		return audioFilter.getPreset();
	}
	async setPartyVoiceFilter(roomId, presetId) {
		const appliedPreset = audioFilter.setPreset(presetId);
		const session = this.partySfuSessions.get(roomId);
		if (!session || session.isClosed || !session.isPublishing || !session.rawLocalStream || !session.pubPc) return appliedPreset;
		try {
			const nextStream = await audioFilter.attachInputStream(session.rawLocalStream, {
				preset: appliedPreset,
				isMuted: session.isMuted
			});
			const nextTrack = nextStream.getAudioTracks()[0] || session.rawLocalStream.getAudioTracks()[0];
			if (nextTrack) {
				nextTrack.enabled = !session.isMuted;
				const audioSender = session.pubPc.getSenders().find((s) => s.track?.kind === "audio" || !s.track);
				if (audioSender) await audioSender.replaceTrack(nextTrack);
				session.localStream = nextStream;
			}
		} catch (err) {
			console.warn("[Party SFU] Failed to switch real-time voice filter:", err);
		}
		return appliedPreset;
	}
	async cleanupPartyPublisher(session, keepalive = false) {
		this.clearReconnectState(`party-pub:${session.roomId}`, true);
		const oldPubPc = session.pubPc;
		const oldPubSessionId = session.pubSfuSessionId;
		session.pubPc = null;
		session.pubSfuSessionId = null;
		if (oldPubPc) {
			oldPubPc.onconnectionstatechange = null;
			oldPubPc.oniceconnectionstatechange = null;
			try {
				oldPubPc.close();
			} catch {}
		}
		if (oldPubSessionId) await this.deleteSfuSession(oldPubSessionId, keepalive);
	}
	async publishPartyLocalMic(session, isMuted) {
		await this.cleanupPartyPublisher(session);
		const rawStream = await navigator.mediaDevices.getUserMedia({
			audio: {
				echoCancellation: true,
				noiseSuppression: true,
				autoGainControl: true,
				channelCount: 1
			},
			video: false
		});
		const stream = await audioFilter.attachInputStream(rawStream, { isMuted });
		stream.getAudioTracks().forEach((t) => {
			t.enabled = !isMuted;
		});
		const audioTrack = stream.getAudioTracks()[0] || rawStream.getAudioTracks()[0];
		if (!audioTrack) {
			rawStream.getTracks().forEach((t) => t.stop());
			stream.getTracks().forEach((t) => t.stop());
			throw new Error("Microphone track unavailable.");
		}
		let pubSfuSessionId = "";
		let pubPc = null;
		const trackName = `party-${session.roomId}-${session.userId}-${Date.now().toString(36)}`;
		try {
			pubSfuSessionId = (await this.requestPartyRoomSessionToken(session.roomId, true)).sfuSessionId;
			pubPc = new RTCPeerConnection(this.getRtcConfiguration());
			session.pubConnectingSinceMs = Date.now();
			const published = await this.publishTracksOnSession(pubSfuSessionId, pubPc, [{
				track: audioTrack,
				trackName
			}], stream);
			session.pubSfuSessionId = pubSfuSessionId;
			session.pubPc = pubPc;
			session.rawLocalStream = rawStream;
			session.localStream = stream;
			session.localTrackName = trackName;
			session.localMid = published[0]?.mid || null;
			session.isPublishing = true;
			session.isMuted = isMuted;
			session.isSpeaking = false;
			this.isMuted = isMuted;
			this.initAudioAnalyser(rawStream);
			this.attachPartyPubMonitor(session, pubPc);
			realtimeSocket.sendRoomSignal("party", session.roomId, {
				type: "voice_updated",
				peerId: session.userId,
				sfuSessionId: pubSfuSessionId,
				trackName,
				isPublishing: true
			});
			await this.writePartyParticipantPresence(session);
			await this.waitForPeerConnected(pubPc, 15e3);
			console.info("[Party SFU] Local mic published & ICE connected to Cloudflare SFU:", {
				roomId: session.roomId,
				pubSfuSessionId,
				trackName,
				mid: session.localMid,
				muted: isMuted,
				voiceFilter: audioFilter.getPreset(),
				readyState: audioTrack.readyState,
				iceConnectionState: pubPc.iceConnectionState
			});
		} catch (err) {
			rawStream.getTracks().forEach((t) => {
				try {
					t.stop();
				} catch {}
			});
			if (stream !== rawStream) stream.getTracks().forEach((t) => {
				try {
					t.stop();
				} catch {}
			});
			if (session.rawLocalStream === rawStream) session.rawLocalStream = null;
			if (session.localStream === stream) session.localStream = null;
			session.localTrackName = null;
			session.localMid = null;
			session.isPublishing = false;
			this.stopAudioAnalyser();
			if (pubPc) {
				pubPc.onconnectionstatechange = null;
				pubPc.oniceconnectionstatechange = null;
				try {
					pubPc.close();
				} catch {}
			}
			if (session.pubPc === pubPc) session.pubPc = null;
			if (pubSfuSessionId) await this.deleteSfuSession(pubSfuSessionId);
			if (session.pubSfuSessionId === pubSfuSessionId) session.pubSfuSessionId = null;
			throw err;
		}
	}
	async unpublishPartyLocalMic(session) {
		if (session.rawLocalStream) session.rawLocalStream.getTracks().forEach((t) => {
			try {
				t.stop();
			} catch {}
		});
		if (session.localStream && session.localStream !== session.rawLocalStream) session.localStream.getTracks().forEach((t) => {
			try {
				t.stop();
			} catch {}
		});
		session.rawLocalStream = null;
		session.localStream = null;
		session.localTrackName = null;
		session.localMid = null;
		session.isPublishing = false;
		session.isMuted = true;
		session.isSpeaking = false;
		this.stopAudioAnalyser();
		audioFilter.dispose(false);
		await this.cleanupPartyPublisher(session);
	}
	async writePartyParticipantPresence(session) {
		if (session.isClosed || isFirestoreQuotaExceeded()) return;
		const uid = auth.currentUser?.uid;
		if (!uid) return;
		const profile = session.profile || {};
		const activeSfuSessionId = session.isPublishing && session.pubSfuSessionId ? session.pubSfuSessionId : session.subSfuSessionId;
		const payload = {
			userId: uid,
			uniqueId: profile.uniqueId || uid,
			displayName: profile.displayName || "Alpha User",
			avatar: profile.avatar || "",
			level: Number(profile.level) || 1,
			vipTier: Number(profile.vipTier) || 0,
			...profile.countryFlag ? { countryFlag: profile.countryFlag } : {},
			isHost: Boolean(profile.isHost),
			joinedAtMs: session.joinedAtMs,
			sfuSessionId: activeSfuSessionId,
			trackName: session.isPublishing ? session.localTrackName : null,
			mid: session.isPublishing ? session.localMid : null,
			isPublishing: session.isPublishing,
			listenOnly: !session.isPublishing,
			isMuted: session.isPublishing ? session.isMuted : true,
			isSpeaking: session.isPublishing && !session.isMuted ? session.isSpeaking : false,
			lastSeenAt: serverTimestamp(),
			lastSeenAtMs: Date.now()
		};
		try {
			await setDoc(doc(db, "partyRooms", session.roomId, "voiceParticipants", uid), payload, { merge: true });
		} catch (err) {
			if (isFirestoreQuotaExceededError(err)) {
				notifyFirestoreQuotaExceeded();
				return;
			}
			console.warn(`[WebRTC SFU] Party presence write failed for ${session.roomId}:`, err);
		}
	}
	reconcilePartySubscriptions(session) {
		return this.enqueueSessionOp(`party-reconcile:${session.subSfuSessionId}`, async () => {
			if (session.isClosed || session.subPc.signalingState === "closed") return;
			const desiredPeers = session.latestDesiredPeers;
			const removedKeys = [];
			const midsToClose = [];
			const activePeersAfterCleanup = /* @__PURE__ */ new Set();
			for (const [, info] of desiredPeers.entries()) activePeersAfterCleanup.add(info.peerId);
			for (const [peerKey, existing] of session.subscribedByPeerKey.entries()) if (!desiredPeers.has(peerKey)) {
				removedKeys.push(peerKey);
				if (existing.mid) {
					midsToClose.push(existing.mid);
					session.pendingMidToPeer.delete(existing.mid);
				}
				if (!activePeersAfterCleanup.has(existing.peerId)) {
					session.activeRemoteStreams.delete(existing.peerId);
					if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("alphamate-party-remote-stream-removed", { detail: {
						roomId: session.roomId,
						peerId: existing.peerId
					} }));
				}
			}
			removedKeys.forEach((k) => session.subscribedByPeerKey.delete(k));
			if (midsToClose.length > 0) await this.closeTracksOnSession(session.subSfuSessionId, session.subPc, midsToClose, false);
			const toSubscribe = [];
			for (const [peerKey, info] of desiredPeers.entries()) if (!session.subscribedByPeerKey.has(peerKey)) toSubscribe.push({
				peerKey,
				...info
			});
			if (toSubscribe.length === 0) {
				session.reconcileFailCount = 0;
				return;
			}
			session.subConnectingSinceMs = Date.now();
			try {
				const assigned = await this.subscribeTracksOnSession(session.subSfuSessionId, session.subPc, toSubscribe.map((item) => ({
					publisherSessionId: item.publisherSessionId,
					trackName: item.trackName,
					peerId: item.peerId
				})), {
					contextType: "party",
					contextId: session.roomId,
					speakerPeerIds: Array.from(new Set(toSubscribe.map((i) => i.peerId)))
				}, (mappedTracks) => {
					for (const mt of mappedTracks) if (mt.mid && mt.peerId) session.pendingMidToPeer.set(mt.mid, mt.peerId);
				});
				toSubscribe.forEach((item, idx) => {
					const mid = (assigned.find((a) => a.trackName === item.trackName && a.publisherSessionId === item.publisherSessionId) || assigned[idx])?.mid || "";
					if (mid) session.pendingMidToPeer.set(mid, item.peerId);
					const existingCanonical = session.activeRemoteStreams.get(item.peerId);
					session.subscribedByPeerKey.set(item.peerKey, {
						peerId: item.peerId,
						publisherSessionId: item.publisherSessionId,
						trackName: item.trackName,
						mid,
						stream: existingCanonical || new MediaStream()
					});
				});
				session.subPc.getReceivers().forEach((receiver) => {
					const mid = session.subPc.getTransceivers().find((t) => t.receiver === receiver)?.mid;
					if (!mid || !receiver.track || receiver.track.readyState !== "live") return;
					const peerId = session.pendingMidToPeer.get(mid);
					if (!peerId) return;
					this.ensureCanonicalRemoteAudioStream(session, peerId, receiver.track, mid);
				});
				session.reconcileFailCount = 0;
				this.waitForPeerConnected(session.subPc, 15e3).then(() => {
					if (!session.isClosed) session.onConnectionStateChange?.("connected");
				}).catch((iceErr) => {
					console.warn("[Party SFU] Subscriber ICE confirmation failed:", iceErr?.message || iceErr);
				});
			} catch (err) {
				session.reconcileFailCount += 1;
				if (!session.isClosed && !session.reconcileRetryTimer) session.reconcileRetryTimer = setTimeout(() => {
					session.reconcileRetryTimer = null;
					if (!session.isClosed) this.reconcilePartySubscriptions(session).catch(() => {});
				}, 2200);
				throw err;
			}
		});
	}
	stopPartyVoice(roomId, keepalive = false) {
		if (keepalive) return this._stopPartyVoiceInternal(roomId, true, true);
		return this.enqueueSessionOp(`party-lifecycle:${roomId}`, () => this._stopPartyVoiceInternal(roomId, false, true));
	}
	async _stopPartyVoiceInternal(roomId, keepalive = false, clearCallbacks = true) {
		this.clearReconnectState(`party:${roomId}`, true);
		this.clearReconnectState(`party-pub:${roomId}`, true);
		if (clearCallbacks) this.partyRoomCallbacks.delete(roomId);
		const session = this.partySfuSessions.get(roomId);
		this.partySfuSessions.delete(roomId);
		if (session) {
			session.isClosed = true;
			session.subPc.onconnectionstatechange = null;
			session.subPc.oniceconnectionstatechange = null;
			if (session.pubPc) {
				session.pubPc.onconnectionstatechange = null;
				session.pubPc.oniceconnectionstatechange = null;
			}
			if (session.heartbeatTimer) {
				clearInterval(session.heartbeatTimer);
				session.heartbeatTimer = null;
			}
			if (session.reconcileRetryTimer) {
				clearTimeout(session.reconcileRetryTimer);
				session.reconcileRetryTimer = null;
			}
			if (session.unsubscribeParticipants) {
				session.unsubscribeParticipants();
				session.unsubscribeParticipants = null;
			}
			session.activeRemoteStreams.clear();
			if (session.rawLocalStream) session.rawLocalStream.getTracks().forEach((t) => {
				try {
					t.stop();
				} catch {}
			});
			if (session.localStream && session.localStream !== session.rawLocalStream) session.localStream.getTracks().forEach((t) => {
				try {
					t.stop();
				} catch {}
			});
			this.stopAudioAnalyser();
			if (clearCallbacks) audioFilter.dispose(true);
			try {
				session.subPc.close();
			} catch {}
			if (session.pubPc) try {
				session.pubPc.close();
			} catch {}
			await Promise.all([this.deleteSfuSession(session.subSfuSessionId, keepalive), session.pubSfuSessionId ? this.deleteSfuSession(session.pubSfuSessionId, keepalive) : Promise.resolve()]);
		}
		const uid = auth.currentUser?.uid;
		if (uid) await deleteDoc(doc(db, "partyRooms", roomId, "voiceParticipants", uid)).catch(() => {});
	}
	initAudioAnalyser(stream) {
		this.stopAudioAnalyser();
		try {
			const AudioCtx = window.AudioContext || window.webkitAudioContext;
			if (!AudioCtx) return;
			this.audioContext = new AudioCtx();
			if (this.audioContext.state === "suspended") this.audioContext.resume().catch(() => {});
			const source = this.audioContext.createMediaStreamSource(stream);
			this.analyser = this.audioContext.createAnalyser();
			this.analyser.fftSize = 256;
			this.analyser.smoothingTimeConstant = .4;
			source.connect(this.analyser);
		} catch {}
	}
	stopAudioAnalyser() {
		if (this.audioContext && this.audioContext.state !== "closed") try {
			this.audioContext.close().catch(() => {});
		} catch {}
		this.audioContext = null;
		this.analyser = null;
	}
	getSpeakingVolume() {
		if (!this.analyser || this.isMuted) return 0;
		const dataArray = new Uint8Array(this.analyser.frequencyBinCount);
		this.analyser.getByteFrequencyData(dataArray);
		let sum = 0;
		for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
		const average = sum / dataArray.length;
		return Math.min(100, Math.round(average / 128 * 100));
	}
	closePeerConnection(peerId) {
		const pc = this.peerConnections.get(peerId);
		if (pc) {
			try {
				pc.close();
			} catch {}
			this.peerConnections.delete(peerId);
		}
		this.remoteStreams.delete(peerId);
	}
};
_RealtimeSfuStreamingEngine = RealtimeSfuStreamingEngine;
_RealtimeSfuStreamingEngine.PRODUCTION_API_URL = "https://api.alphamate.app";
var p2pStreamingEngine = new RealtimeSfuStreamingEngine();
// src/services/agoraPartyNative.ts
var NativeAgoraParty = registerPlugin("AgoraParty");
var agoraPartyNative = {
	isAvailable: () => Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android",
	initialize: (appId) => NativeAgoraParty.initialize({ appId }),
	join: (channel, token, uid, publish) => NativeAgoraParty.join({
		channel,
		token,
		uid,
		publish
	}),
	setMuted: (muted) => NativeAgoraParty.setMuted({ muted }),
	setCanPublish: (enabled) => NativeAgoraParty.setCanPublish({ enabled }),
	renewToken: (token) => NativeAgoraParty.renewToken({ token }),
	setSpeaker: (enabled) => NativeAgoraParty.setSpeaker({ enabled }),
	setVoiceEffect: (preset) => NativeAgoraParty.setVoiceEffect({ preset }),
	leave: () => NativeAgoraParty.leave(),
	destroy: () => NativeAgoraParty.destroy(),
	addListener: NativeAgoraParty.addListener.bind(NativeAgoraParty)
};
// src/services/agoraPartyEngine.ts
var MAX_RECONNECT_ATTEMPTS = 12;
var TOKEN_FETCH_TIMEOUT_MS = 15e3;
var SPEAKING_HOLD_MS = 450;
var NATIVE_SPEAKING_VOLUME_THRESHOLD = 28;
var WEB_SPEAKING_VOLUME_THRESHOLD = 8;
/**
* Dedicated Party-Room-only Agora RTC transport engine.
* - Android native APK runs on `AgoraPartyPlugin` (`io.agora.rtc:full-sdk:4.7.0`).
* - Web browsers/preview fallback dynamically to `agora-rtc-sdk-ng` on the same channel & UID.
* - Solo Live & Solo PK remain exclusively on WebRTC (`webrtcService.ts`).
*/
var AgoraPartyEngine = class {
	notifyAudioTrackListeners() {
		this.audioTrackListeners.forEach((listener) => {
			try {
				listener();
			} catch {}
		});
	}
	subscribeAudioTracks(listener) {
		this.audioTrackListeners.add(listener);
		return () => {
			this.audioTrackListeners.delete(listener);
		};
	}
	constructor() {
		this.roomId = null;
		this.userId = null;
		this.muted = true;
		this.canPublish = false;
		this.listenOnly = true;
		this.speakerEnabled = true;
		this.localVolume = 0;
		this.localSpeakingUntilMs = 0;
		this.listeners = [];
		this.callbacks = {};
		this.currentOptions = {};
		this.profileByAgoraUid = /* @__PURE__ */ new Map();
		this.remoteUsers = /* @__PURE__ */ new Map();
		this.remoteMutedByUid = /* @__PURE__ */ new Map();
		this.remoteSpeakingUntilMs = /* @__PURE__ */ new Map();
		this.remoteVolumeByUid = /* @__PURE__ */ new Map();
		this.audioTrackListeners = /* @__PURE__ */ new Set();
		this.lastEmittedLocalSpeaking = false;
		this.speakingSweepTimer = null;
		this.manualStop = false;
		this.opQueue = Promise.resolve();
		this.reconnectTimer = null;
		this.reconnectAttempt = 0;
		this.inflightTokenRefresh = null;
		this.activeVoicePreset = "normal";
		this.networkStats = {
			txQuality: 0,
			rxQuality: 0,
			rttMs: null,
			connectionState: "idle",
			updatedAtMs: 0
		};
		this.webClient = null;
		this.webLocalAudioTrack = null;
		this.webRawMicStream = null;
		this.webJoined = false;
		this.webSessionToken = 0;
		this.webReconnectingWatchdog = null;
		this.webRemoteAudioTracks = /* @__PURE__ */ new Map();
		this.networkListenersBound = false;
		this.bindNetworkRecoveryListeners();
	}
	bindNetworkRecoveryListeners() {
		if (this.networkListenersBound || typeof window === "undefined") return;
		this.networkListenersBound = true;
		const triggerRecoveryIfDisconnected = (reason) => {
			if (this.manualStop || !this.roomId || !this.userId) return;
			if (typeof navigator !== "undefined" && navigator.onLine === false) return;
			const state = String(this.networkStats.connectionState || "").toLowerCase();
			if (state === "failed" || state === "disconnected" || state === "reconnecting") {
				this.clearReconnectTimer();
				this.reconnectAttempt = 0;
				this.scheduleReconnect(reason);
			}
		};
		window.addEventListener("online", () => {
			triggerRecoveryIfDisconnected("Network restored — reconnecting Party Voice");
		});
		if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => {
			if (document.visibilityState === "visible") triggerRecoveryIfDisconnected("App resumed — verifying Party Voice connection");
		});
	}
	enqueueOp(fn) {
		const run = this.opQueue.then(fn, fn);
		this.opQueue = run.then(() => void 0, () => void 0);
		return run;
	}
	getResolvedApiBase() {
		const configuredBase = String("").trim();
		if (/^https?:\/\//i.test(configuredBase)) return configuredBase.replace(/\/$/, "");
		if (Capacitor.isNativePlatform()) return "https://api.alphamate.app";
		if (typeof window !== "undefined") {
			const host = window.location.hostname || "";
			if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".run.app") || host.endsWith(".alphamate.app")) return window.location.origin.replace(/\/$/, "");
		}
		return "https://api.alphamate.app";
	}
	toAgoraUid(firebaseUid) {
		const raw = String(firebaseUid || "anon");
		let hash = 2166136261;
		for (let i = 0; i < raw.length; i++) {
			hash ^= raw.charCodeAt(i);
			hash = Math.imul(hash, 16777619);
		}
		return hash & 2147483647 || 1;
	}
	async fetchPartyToken(roomId, wantPublish, forceRefreshIdToken = false) {
		const user = auth.currentUser;
		if (!user) throw Object.assign(/* @__PURE__ */ new Error("Sign in is required before joining Party voice."), {
			code: "AUTH_REQUIRED",
			nonRetryable: true
		});
		const primaryBase = this.getResolvedApiBase();
		const fallbackBase = "https://api.alphamate.app";
		const candidateBases = !Capacitor.isNativePlatform() && primaryBase !== fallbackBase ? [primaryBase, fallbackBase] : [primaryBase];
		const attemptRequest = async (baseUrl, idToken) => {
			const abortController = typeof AbortController !== "undefined" ? new AbortController() : null;
			const timeoutHandle = abortController ? setTimeout(() => abortController.abort(), TOKEN_FETCH_TIMEOUT_MS) : null;
			try {
				const response = await fetch(`${baseUrl}/api/agora/party/rooms/${encodeURIComponent(roomId)}/token`, {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						Authorization: `Bearer ${idToken}`
					},
					body: JSON.stringify({
						wantPublish,
						mode: !wantPublish ? "pk_listen" : "party"
					}),
					signal: abortController?.signal
				});
				const rawText = await response.text().catch(() => "");
				let payload = {};
				if (rawText) try {
					payload = JSON.parse(rawText);
				} catch {
					payload = {};
				}
				return {
					response,
					payload
				};
			} catch (networkErr) {
				const isTimeout = networkErr?.name === "AbortError";
				throw Object.assign(/* @__PURE__ */ new Error(isTimeout ? "Party Voice server timed out. Retrying connection…" : `Unable to reach Party Voice server (${networkErr?.message || "network offline"}).`), {
					code: "AGORA_BACKEND_UNREACHABLE",
					status: 0,
					nonRetryable: false
				});
			} finally {
				if (timeoutHandle) clearTimeout(timeoutHandle);
			}
		};
		let currentIdToken = await user.getIdToken(forceRefreshIdToken);
		let didForceRefreshToken = forceRefreshIdToken;
		let didRetryRoomLookup = false;
		let lastError = null;
		for (let baseIdx = 0; baseIdx < candidateBases.length; baseIdx++) {
			const baseUrl = candidateBases[baseIdx];
			for (let attempt = 0; attempt < 2; attempt++) try {
				const { response, payload } = await attemptRequest(baseUrl, currentIdToken);
				if (response.ok && payload?.success && payload?.token && payload?.appId) return payload;
				if (response.status === 401 && !didForceRefreshToken) {
					didForceRefreshToken = true;
					currentIdToken = await user.getIdToken(true);
					continue;
				}
				const rawCode = String(payload?.code || "");
				if ((response.status === 404 || rawCode === "ROOM_NOT_FOUND") && !didRetryRoomLookup) {
					didRetryRoomLookup = true;
					await new Promise((r) => setTimeout(r, 750));
					continue;
				}
				const isTransientServer = response.status >= 500 || response.status === 429 || !payload?.error;
				const code = rawCode || (isTransientServer ? "AGORA_BACKEND_UNREACHABLE" : "AGORA_TOKEN_FAILED");
				const nonRetryable = response.status === 401 && didForceRefreshToken || response.status === 403 || response.status === 404 || code === "AGORA_NOT_CONFIGURED" || code === "USER_RESTRICTED" || code === "ROOM_NOT_FOUND";
				const errMessage = payload?.error || (response.status ? `Party Voice token request failed (HTTP ${response.status}). Retrying…` : "Unable to obtain Agora Party token.");
				lastError = Object.assign(new Error(errMessage), {
					code,
					status: response.status,
					nonRetryable
				});
				if (nonRetryable) throw lastError;
				if (attempt === 0) await new Promise((r) => setTimeout(r, 650));
			} catch (err) {
				lastError = err;
				if (err?.nonRetryable) throw err;
				if (attempt === 0) await new Promise((r) => setTimeout(r, 650));
			}
		}
		throw lastError || Object.assign(/* @__PURE__ */ new Error("Party Voice server is temporarily unavailable. Tap Retry."), {
			code: "AGORA_BACKEND_UNREACHABLE",
			nonRetryable: false
		});
	}
	syncRoomParticipants(roomId, profiles) {
		if (!roomId || this.roomId !== roomId) return;
		let changed = false;
		for (const profile of profiles || []) {
			if (!profile?.userId) continue;
			const numericUid = this.toAgoraUid(profile.userId);
			this.profileByAgoraUid.set(numericUid, profile);
			const existing = this.remoteUsers.get(numericUid);
			if (existing) {
				const nextDisplayName = profile.displayName || existing.displayName;
				const nextAvatar = profile.avatar || existing.avatar;
				const nextIsHost = Boolean(profile.isHost);
				if (existing.userId !== profile.userId || existing.displayName !== nextDisplayName || existing.avatar !== nextAvatar || existing.isHost !== nextIsHost) {
					existing.userId = profile.userId;
					existing.uniqueId = profile.uniqueId || profile.userId;
					existing.displayName = nextDisplayName;
					existing.avatar = nextAvatar;
					existing.level = Number(profile.level ?? existing.level ?? 1);
					existing.vipTier = Number(profile.vipTier ?? existing.vipTier ?? 1);
					existing.countryFlag = profile.countryFlag || existing.countryFlag;
					existing.isHost = nextIsHost;
					changed = true;
				}
			}
		}
		if (changed) this.emitParticipants();
	}
	emitParticipants() {
		this.callbacks.onParticipantsChange?.(Array.from(this.remoteUsers.values()));
		this.emitSpeakingSnapshot();
	}
	emitSpeakingSnapshot() {
		const now = Date.now();
		const localSpeaking = this.isLocalSpeaking(now);
		this.lastEmittedLocalSpeaking = localSpeaking;
		const remoteSpeakingIds = /* @__PURE__ */ new Set();
		this.remoteUsers.forEach((presence) => {
			if (presence.isSpeaking && !presence.isMuted && presence.userId) remoteSpeakingIds.add(presence.userId);
		});
		this.callbacks.onSpeakingChange?.(localSpeaking, remoteSpeakingIds);
	}
	buildRemotePresence(numericUid, roomId) {
		const now = Date.now();
		const profile = this.profileByAgoraUid.get(numericUid);
		const id = profile?.userId || String(numericUid);
		const isKnownMuted = this.remoteMutedByUid.get(numericUid) ?? false;
		return {
			userId: id,
			uniqueId: profile?.uniqueId || id,
			displayName: profile?.displayName || "Party Member",
			avatar: profile?.avatar || "",
			level: Number(profile?.level ?? 1),
			vipTier: Number(profile?.vipTier ?? 1),
			countryFlag: profile?.countryFlag,
			isHost: Boolean(profile?.isHost),
			joinedAtMs: now,
			sfuSessionId: `agora:${roomId}`,
			trackName: "audio",
			mid: null,
			isPublishing: true,
			listenOnly: false,
			isMuted: isKnownMuted,
			isSpeaking: false,
			lastSeenAtMs: now
		};
	}
	clearSpeakingTimersAndState() {
		if (this.speakingSweepTimer) {
			clearInterval(this.speakingSweepTimer);
			this.speakingSweepTimer = null;
		}
		this.localVolume = 0;
		this.localSpeakingUntilMs = 0;
		this.lastEmittedLocalSpeaking = false;
		this.remoteSpeakingUntilMs.clear();
	}
	startSpeakingSweep() {
		if (this.speakingSweepTimer) clearInterval(this.speakingSweepTimer);
		this.speakingSweepTimer = setInterval(() => {
			const now = Date.now();
			let remoteChanged = false;
			this.remoteUsers.forEach((presence, uid) => {
				const holdUntil = this.remoteSpeakingUntilMs.get(uid) || 0;
				const shouldSpeak = !presence.isMuted && holdUntil > now;
				if (presence.isSpeaking !== shouldSpeak) {
					presence.isSpeaking = shouldSpeak;
					presence.lastSeenAtMs = now;
					remoteChanged = true;
				}
			});
			const localChanged = this.isLocalSpeaking(now) !== this.lastEmittedLocalSpeaking;
			if (remoteChanged) this.emitParticipants();
			else if (localChanged) this.emitSpeakingSnapshot();
		}, 240);
	}
	clearReconnectTimer() {
		if (this.reconnectTimer) {
			clearTimeout(this.reconnectTimer);
			this.reconnectTimer = null;
		}
	}
	clearWebReconnectingWatchdog() {
		if (this.webReconnectingWatchdog) {
			clearTimeout(this.webReconnectingWatchdog);
			this.webReconnectingWatchdog = null;
		}
	}
	async teardownWebClient(clientRef) {
		if (!clientRef) return;
		try {
			clientRef.removeAllListeners?.();
		} catch {}
		try {
			if (clientRef.connectionState !== "DISCONNECTED") await clientRef.leave();
		} catch {}
	}
	async renewSessionToken(roomId, forceJoinFallback = false) {
		if (this.manualStop || this.roomId !== roomId) return;
		if (!this.inflightTokenRefresh) this.inflightTokenRefresh = (async () => {
			try {
				const payload = await this.fetchPartyToken(roomId, this.canPublish && !this.listenOnly, true);
				if (this.manualStop || this.roomId !== roomId) return null;
				if (agoraPartyNative.isAvailable()) await agoraPartyNative.renewToken(payload.token);
				else if (this.webClient && this.webJoined) await this.webClient.renewToken(payload.token);
				return payload.token;
			} catch (err) {
				if (forceJoinFallback && !this.manualStop && this.roomId === roomId) this.scheduleReconnect("Token expired and renewal failed");
				return null;
			} finally {
				this.inflightTokenRefresh = null;
			}
		})();
		return this.inflightTokenRefresh;
	}
	scheduleReconnect(reason) {
		if (this.manualStop || !this.roomId || !this.userId) return;
		if (this.reconnectTimer) return;
		const nextAttempt = this.reconnectAttempt + 1;
		if (nextAttempt > MAX_RECONNECT_ATTEMPTS) {
			this.callbacks.onConnectionStateChange?.("failed", {
				attempt: this.reconnectAttempt,
				maxAttempts: MAX_RECONNECT_ATTEMPTS,
				reason
			});
			return;
		}
		this.reconnectAttempt = nextAttempt;
		const delayMs = Math.min(2e4, 1500 * Math.pow(2, nextAttempt - 1)) + Math.floor(Math.random() * 450);
		this.callbacks.onConnectionStateChange?.("reconnecting", {
			attempt: nextAttempt,
			maxAttempts: MAX_RECONNECT_ATTEMPTS,
			reason
		});
		const targetRoomId = this.roomId;
		const targetUserId = this.userId;
		const targetMuted = this.muted;
		const targetListenOnly = this.listenOnly;
		const targetOptions = { ...this.currentOptions };
		this.reconnectTimer = setTimeout(() => {
			this.reconnectTimer = null;
			if (this.manualStop || this.roomId !== targetRoomId) return;
			this.enqueueOp(() => {
				if (this.manualStop || this.roomId !== targetRoomId) return Promise.resolve();
				return this.startPartyVoiceInternal(targetRoomId, targetUserId, targetMuted, targetListenOnly, targetOptions, true);
			}).catch((err) => {
				if (this.manualStop || this.roomId !== targetRoomId) return;
				if (err?.nonRetryable) {
					this.callbacks.onError?.(err);
					this.callbacks.onConnectionStateChange?.("failed", {
						attempt: this.reconnectAttempt,
						maxAttempts: MAX_RECONNECT_ATTEMPTS,
						reason: err?.message || reason
					});
					return;
				}
				this.scheduleReconnect(err?.message || "Reconnect attempt failed");
			});
		}, delayMs);
	}
	startPartyVoice(roomId, userId, isMuted, listenOnly, options = {}) {
		this.manualStop = false;
		this.clearReconnectTimer();
		this.reconnectAttempt = 0;
		return this.enqueueOp(() => this.startPartyVoiceInternal(roomId, userId, isMuted, listenOnly, options, false));
	}
	async startPartyVoiceInternal(roomId, userId, isMuted, listenOnly, options, isReconnect) {
		await this.stopPartyVoiceInternal(void 0, true, false);
		if (this.manualStop) return;
		this.callbacks = options;
		this.currentOptions = options;
		this.roomId = roomId;
		this.userId = userId;
		this.listenOnly = listenOnly;
		this.canPublish = !listenOnly;
		this.muted = isMuted || listenOnly;
		this.profileByAgoraUid.clear();
		for (const profile of options.roomParticipants || []) if (profile?.userId) this.profileByAgoraUid.set(this.toAgoraUid(profile.userId), profile);
		if (options.profile?.userId) this.profileByAgoraUid.set(this.toAgoraUid(options.profile.userId), options.profile);
		const payload = await this.fetchPartyToken(roomId, !listenOnly, isReconnect);
		if (this.manualStop || this.roomId !== roomId) return;
		this.canPublish = Boolean(payload.canPublish) && !listenOnly;
		this.muted = isMuted || !this.canPublish;
		if (agoraPartyNative.isAvailable()) await this.startNativeAndroidAgora(roomId, payload);
		else await this.startWebAgoraFallback(roomId, payload);
		if (this.activeVoicePreset !== "normal") await this.setPartyVoiceFilter(roomId, this.activeVoicePreset).catch(() => {});
		this.startSpeakingSweep();
		this.callbacks.onParticipantsChange?.([]);
	}
	async startNativeAndroidAgora(roomId, payload) {
		await agoraPartyNative.initialize(payload.appId);
		if (this.manualStop || this.roomId !== roomId) return;
		this.listeners.forEach((x) => x.remove().catch(() => {}));
		this.listeners = [
			await agoraPartyNative.addListener("joined", () => {
				if (this.manualStop || this.roomId !== roomId) return;
				this.reconnectAttempt = 0;
				this.clearReconnectTimer();
				agoraPartyNative.setSpeaker(this.speakerEnabled).catch(() => {});
				agoraPartyNative.setMuted(this.muted).catch(() => {});
				this.callbacks.onConnectionStateChange?.("connected");
			}),
			await agoraPartyNative.addListener("connectionState", (e) => {
				if (this.manualStop || this.roomId !== roomId) return;
				const state = Number(e?.state);
				const reason = Number(e?.reason);
				if (state === 3) {
					this.reconnectAttempt = 0;
					this.clearReconnectTimer();
					this.networkStats.connectionState = "connected";
					this.callbacks.onConnectionStateChange?.("connected");
					return;
				}
				if (state === 2) {
					this.networkStats.connectionState = "connecting";
					this.callbacks.onConnectionStateChange?.("connecting");
					return;
				}
				if (state === 4) {
					this.networkStats.connectionState = "reconnecting";
					this.callbacks.onConnectionStateChange?.("reconnecting");
					return;
				}
				if (reason === 8 || reason === 9) {
					this.renewSessionToken(roomId, true);
					return;
				}
				if (state === 1 && reason === 5) return;
				if (state === 1 || state === 5) {
					this.networkStats.connectionState = "disconnected";
					this.scheduleReconnect(`Agora connection state ${state} (reason ${reason})`);
				}
			}),
			await agoraPartyNative.addListener("networkQuality", (e) => {
				if (this.manualStop || this.roomId !== roomId) return;
				const tx = Number(e?.txQuality ?? 0);
				const rx = Number(e?.rxQuality ?? 0);
				const rtt = typeof e?.rttMs === "number" && e.rttMs >= 0 ? Math.round(e.rttMs) : null;
				this.networkStats = {
					txQuality: Number.isFinite(tx) ? tx : 0,
					rxQuality: Number.isFinite(rx) ? rx : 0,
					rttMs: rtt ?? this.networkStats.rttMs,
					connectionState: this.networkStats.connectionState === "idle" ? "connected" : this.networkStats.connectionState,
					updatedAtMs: Date.now()
				};
				smartNetworkService.reportAgoraNetworkQuality(this.networkStats.txQuality, this.networkStats.rxQuality, this.networkStats.rttMs);
			}),
			await agoraPartyNative.addListener("tokenWillExpire", () => {
				this.renewSessionToken(roomId, true);
			}),
			await agoraPartyNative.addListener("requestToken", () => {
				this.renewSessionToken(roomId, true);
			}),
			await agoraPartyNative.addListener("userJoined", (e) => {
				if (this.roomId !== roomId) return;
				const numericUid = Number(e.uid);
				if (!numericUid) return;
				const presence = this.buildRemotePresence(numericUid, roomId);
				this.remoteUsers.set(numericUid, presence);
				this.emitParticipants();
				this.callbacks.onParticipantJoined?.({ uid: presence.userId });
			}),
			await agoraPartyNative.addListener("userOffline", (e) => {
				if (this.roomId !== roomId) return;
				const numericUid = Number(e.uid);
				const existing = this.remoteUsers.get(numericUid);
				this.remoteUsers.delete(numericUid);
				this.remoteMutedByUid.delete(numericUid);
				this.remoteSpeakingUntilMs.delete(numericUid);
				this.emitParticipants();
				this.callbacks.onParticipantLeft?.({ uid: existing?.userId || String(e.uid) });
			}),
			await agoraPartyNative.addListener("userMuteAudio", (e) => {
				if (this.roomId !== roomId) return;
				const numericUid = Number(e.uid);
				const isPeerMuted = Boolean(e.muted);
				this.remoteMutedByUid.set(numericUid, isPeerMuted);
				const presence = this.remoteUsers.get(numericUid);
				if (presence) {
					let dirty = false;
					if (presence.isMuted !== isPeerMuted) {
						presence.isMuted = isPeerMuted;
						dirty = true;
					}
					if (isPeerMuted && presence.isSpeaking) {
						presence.isSpeaking = false;
						this.remoteSpeakingUntilMs.delete(numericUid);
						dirty = true;
					}
					if (dirty) {
						presence.lastSeenAtMs = Date.now();
						this.emitParticipants();
					}
				}
			}),
			await agoraPartyNative.addListener("audioVolume", (e) => {
				if (this.roomId !== roomId) return;
				const now = Date.now();
				const allSpeakers = Array.isArray(e?.speakers) ? e.speakers : [];
				const localEntry = allSpeakers.find((x) => Number(x.uid) === 0);
				const localVol = Number(localEntry?.volume) || 0;
				const localVad = localEntry?.vad;
				this.localVolume = this.muted || !this.canPublish ? 0 : localVol;
				if (!this.muted && this.canPublish && (localVol >= NATIVE_SPEAKING_VOLUME_THRESHOLD || localVad === 1 && localVol >= 16)) this.localSpeakingUntilMs = now + SPEAKING_HOLD_MS;
				else if (this.muted || !this.canPublish) this.localSpeakingUntilMs = 0;
				let changed = false;
				for (const s of allSpeakers) {
					const uid = Number(s.uid);
					if (uid <= 0) continue;
					const vol = Number(s.volume) || 0;
					if (!this.remoteUsers.has(uid)) {
						this.remoteUsers.set(uid, this.buildRemotePresence(uid, roomId));
						changed = true;
					}
					const presence = this.remoteUsers.get(uid);
					this.remoteVolumeByUid.set(uid, presence.isMuted ? 0 : Math.min(255, Math.max(0, vol)));
					if (!presence.isMuted && vol >= NATIVE_SPEAKING_VOLUME_THRESHOLD) {
						this.remoteSpeakingUntilMs.set(uid, now + SPEAKING_HOLD_MS);
						if (!presence.isSpeaking) {
							presence.isSpeaking = true;
							presence.lastSeenAtMs = now;
							changed = true;
						}
					}
				}
				if (changed) this.emitParticipants();
				else if (this.isLocalSpeaking(now) !== this.lastEmittedLocalSpeaking) this.emitSpeakingSnapshot();
			}),
			await agoraPartyNative.addListener("error", (e) => {
				if (this.manualStop || this.roomId !== roomId) return;
				const code = Number(e?.code);
				if (code === 109 || code === 110 || code === 119) {
					this.renewSessionToken(roomId, true);
					return;
				}
				if (code === 17 || code === 101 || code === 102) this.scheduleReconnect(`Agora native error code ${code}`);
				else this.callbacks.onError?.(e);
			})
		];
		try {
			await agoraPartyNative.join(payload.channelName, payload.token, Number(payload.uid), Boolean(payload.canPublish));
			await agoraPartyNative.setSpeaker(this.speakerEnabled);
			if (this.muted) await agoraPartyNative.setMuted(true);
		} catch (err) {
			if (err?.code === "MIC_PERMISSION_REQUIRED") {
				this.canPublish = false;
				this.muted = true;
				await agoraPartyNative.join(payload.channelName, payload.token, Number(payload.uid), false);
				await agoraPartyNative.setMuted(true);
				throw err;
			}
			throw err;
		}
	}
	async startWebAgoraFallback(roomId, payload) {
		const mod = await __vitePreload(() => import("./vendor-agora-s_PzoQ8w.js").then((n) => /* @__PURE__ */ __toESM(n.t(), 1)), __vite__mapDeps([0,1]));
		const AgoraRTC = mod.default || mod;
		if (this.manualStop || this.roomId !== roomId) return;
		try {
			AgoraRTC.disableLogUpload?.();
			AgoraRTC.setLogLevel?.(4);
		} catch {}
		if (this.webClient) {
			const stale = this.webClient;
			this.webClient = null;
			this.webJoined = false;
			this.clearWebReconnectingWatchdog();
			await this.teardownWebClient(stale);
		}
		if (this.manualStop || this.roomId !== roomId) return;
		const sessionToken = ++this.webSessionToken;
		const client = AgoraRTC.createClient({
			mode: "live",
			codec: "vp8"
		});
		this.webClient = client;
		const isStaleClient = () => this.manualStop || this.roomId !== roomId || this.webClient !== client || this.webSessionToken !== sessionToken;
		client.on("connection-state-change", (curState, _revState, reason) => {
			if (isStaleClient()) return;
			if (curState === "CONNECTED") {
				this.clearWebReconnectingWatchdog();
				this.reconnectAttempt = 0;
				this.clearReconnectTimer();
				this.networkStats.connectionState = "connected";
				this.callbacks.onConnectionStateChange?.("connected");
			} else if (curState === "CONNECTING") {
				this.networkStats.connectionState = "connecting";
				this.callbacks.onConnectionStateChange?.("connecting");
			} else if (curState === "RECONNECTING") {
				this.networkStats.connectionState = "reconnecting";
				this.callbacks.onConnectionStateChange?.("reconnecting");
				if (!this.webReconnectingWatchdog) this.webReconnectingWatchdog = setTimeout(() => {
					this.webReconnectingWatchdog = null;
					if (isStaleClient()) return;
					if (client.connectionState === "RECONNECTING" || client.connectionState === "DISCONNECTED") {
						this.webJoined = false;
						this.teardownWebClient(client);
						if (this.webClient === client) this.webClient = null;
						this.scheduleReconnect("Fresh voice rejoin after WebSocket drop");
					}
				}, 6500);
			} else if (curState === "DISCONNECTED") {
				this.clearWebReconnectingWatchdog();
				this.webJoined = false;
				this.networkStats.connectionState = "disconnected";
				if (reason !== "LEAVE") this.scheduleReconnect(`Web Agora disconnected (${reason || "network"})`);
			}
		});
		client.on("network-quality", (stats) => {
			if (isStaleClient()) return;
			let measuredRtt = null;
			try {
				const rtcStats = client.getRTCStats?.();
				if (typeof rtcStats?.RTT === "number" && Number.isFinite(rtcStats.RTT) && rtcStats.RTT >= 0) measuredRtt = Math.round(rtcStats.RTT);
			} catch {}
			this.networkStats = {
				txQuality: Number(stats?.uplinkNetworkQuality ?? 0),
				rxQuality: Number(stats?.downlinkNetworkQuality ?? 0),
				rttMs: measuredRtt ?? this.networkStats.rttMs,
				connectionState: this.networkStats.connectionState === "idle" ? "connected" : this.networkStats.connectionState,
				updatedAtMs: Date.now()
			};
			smartNetworkService.reportAgoraNetworkQuality(this.networkStats.txQuality, this.networkStats.rxQuality, this.networkStats.rttMs);
		});
		client.on("token-privilege-will-expire", () => {
			if (isStaleClient()) return;
			this.renewSessionToken(roomId, true);
		});
		client.on("token-privilege-did-expire", () => {
			if (isStaleClient()) return;
			this.renewSessionToken(roomId, true);
		});
		client.on("user-joined", (user) => {
			if (isStaleClient()) return;
			const numericUid = Number(user.uid);
			if (!numericUid) return;
			const presence = this.buildRemotePresence(numericUid, roomId);
			this.remoteUsers.set(numericUid, presence);
			this.emitParticipants();
			this.callbacks.onParticipantJoined?.({ uid: presence.userId });
		});
		client.on("user-left", (user) => {
			if (isStaleClient()) return;
			const numericUid = Number(user.uid);
			const existing = this.remoteUsers.get(numericUid);
			this.remoteUsers.delete(numericUid);
			this.remoteMutedByUid.delete(numericUid);
			this.remoteSpeakingUntilMs.delete(numericUid);
			this.remoteVolumeByUid.delete(numericUid);
			this.webRemoteAudioTracks.delete(numericUid);
			this.notifyAudioTrackListeners();
			this.emitParticipants();
			this.callbacks.onParticipantLeft?.({ uid: existing?.userId || String(user.uid) });
		});
		client.on("user-published", async (user, mediaType) => {
			if (mediaType !== "audio" || isStaleClient()) return;
			await client.subscribe(user, "audio").catch(() => {});
			if (isStaleClient()) return;
			const numericUid = Number(user.uid);
			this.remoteMutedByUid.set(numericUid, false);
			const track = user.audioTrack;
			if (track) {
				this.webRemoteAudioTracks.set(numericUid, track);
				try {
					track.setVolume(this.speakerEnabled ? 100 : 0);
					track.play();
				} catch {}
				this.notifyAudioTrackListeners();
			}
			const presence = this.remoteUsers.get(numericUid) || this.buildRemotePresence(numericUid, roomId);
			presence.isMuted = false;
			presence.isPublishing = true;
			this.remoteUsers.set(numericUid, presence);
			this.emitParticipants();
		});
		client.on("user-unpublished", (user, mediaType) => {
			if (mediaType !== "audio" || isStaleClient()) return;
			const numericUid = Number(user.uid);
			this.remoteMutedByUid.set(numericUid, true);
			this.remoteSpeakingUntilMs.delete(numericUid);
			this.remoteVolumeByUid.delete(numericUid);
			this.webRemoteAudioTracks.delete(numericUid);
			this.notifyAudioTrackListeners();
			const presence = this.remoteUsers.get(numericUid);
			if (presence) {
				presence.isMuted = true;
				presence.isSpeaking = false;
				this.emitParticipants();
			}
		});
		client.enableAudioVolumeIndicator?.();
		client.on("volume-indicator", (volumes) => {
			if (isStaleClient()) return;
			const now = Date.now();
			let changed = false;
			for (const v of volumes || []) {
				const uid = Number(v.uid);
				const level = Number(v.level) || 0;
				if (uid === 0 || uid === Number(payload.uid)) {
					this.localVolume = this.muted || !this.canPublish ? 0 : Math.min(255, Math.round(level * 2.55));
					if (!this.muted && this.canPublish && level >= WEB_SPEAKING_VOLUME_THRESHOLD) this.localSpeakingUntilMs = now + SPEAKING_HOLD_MS;
					continue;
				}
				const presence = this.remoteUsers.get(uid);
				if (presence) this.remoteVolumeByUid.set(uid, presence.isMuted ? 0 : Math.min(255, Math.round(level * 2.55)));
				if (presence && !presence.isMuted && level >= WEB_SPEAKING_VOLUME_THRESHOLD) {
					this.remoteSpeakingUntilMs.set(uid, now + SPEAKING_HOLD_MS);
					if (!presence.isSpeaking) {
						presence.isSpeaking = true;
						presence.lastSeenAtMs = now;
						changed = true;
					}
				}
			}
			if (changed) this.emitParticipants();
			else if (this.isLocalSpeaking(now) !== this.lastEmittedLocalSpeaking) this.emitSpeakingSnapshot();
		});
		try {
			await client.setClientRole(payload.canPublish ? "host" : "audience");
			await client.join(payload.appId, payload.channelName, payload.token, Number(payload.uid));
		} catch (joinErr) {
			await this.teardownWebClient(client);
			if (this.webClient === client) {
				this.webClient = null;
				this.webJoined = false;
			}
			throw joinErr;
		}
		if (isStaleClient()) {
			await this.teardownWebClient(client);
			if (this.webClient === client) {
				this.webClient = null;
				this.webJoined = false;
			}
			return;
		}
		this.webJoined = true;
		if (payload.canPublish) try {
			const micTrack = await this.createWebPublishedAudioTrack(AgoraRTC, this.activeVoicePreset);
			if (isStaleClient() || !this.canPublish) {
				try {
					micTrack.stop();
					micTrack.close();
				} catch {}
				this.releaseWebRawMicStream();
				if (!isStaleClient()) await this.switchWebClientToAudience(roomId, payload).catch(() => {});
				return;
			}
			this.webLocalAudioTrack = micTrack;
			await micTrack.setMuted(this.muted);
			await client.publish([micTrack]);
			this.notifyAudioTrackListeners();
		} catch (micErr) {
			this.canPublish = false;
			this.muted = true;
			await this.unpublishAndCloseWebLocalAudioTrack();
			await client.setClientRole("audience").catch(() => {});
			throw Object.assign(new Error(micErr?.message || "Microphone access denied."), {
				code: "MIC_PERMISSION_REQUIRED",
				name: micErr?.name || "NotAllowedError",
				nonRetryable: true
			});
		}
		this.callbacks.onConnectionStateChange?.("connected");
	}
	resumeAudioPlayback() {
		if (agoraPartyNative.isAvailable()) return;
		this.webRemoteAudioTracks.forEach((track) => {
			try {
				track.setVolume(this.speakerEnabled ? 100 : 0);
				track.play();
			} catch {}
		});
	}
	/**
	* Called when the device regains network connectivity or returns to foreground.
	* Resumes remote audio playback and heals disconnected voice sessions without
	* disturbing healthy active calls.
	*/
	recoverConnectionIfNeeded(roomId, reason = "Network recovery") {
		if (this.manualStop || !roomId || this.roomId !== roomId || !this.userId) return;
		this.resumeAudioPlayback();
		const connState = this.networkStats.connectionState;
		if (connState === "connecting" || connState === "reconnecting") return;
		if ((connState === "disconnected" || connState === "failed" || !agoraPartyNative.isAvailable() && this.webClient !== null && !this.webJoined) && !this.reconnectTimer) {
			this.reconnectAttempt = 0;
			this.scheduleReconnect(reason);
		}
	}
	setPartySpeakingMode(roomId, userId, canSpeak, muted, profile) {
		return this.enqueueOp(() => this.setPartySpeakingModeInternal(roomId, userId, canSpeak, muted, profile));
	}
	async setPartySpeakingModeInternal(roomId, _userId, canSpeak, muted, _profile) {
		if (this.roomId !== roomId || this.manualStop) return;
		this.listenOnly = !canSpeak;
		this.canPublish = canSpeak;
		this.muted = !canSpeak || muted;
		if (this.muted) {
			this.localVolume = 0;
			this.localSpeakingUntilMs = 0;
		}
		let payload = await this.fetchPartyToken(roomId, canSpeak, false);
		if (canSpeak && !payload.canPublish && this.roomId === roomId && !this.manualStop) for (let retry = 1; retry <= 2; retry += 1) {
			await new Promise((resolve) => setTimeout(resolve, 250 * retry));
			if (this.roomId !== roomId || this.manualStop) return;
			payload = await this.fetchPartyToken(roomId, true, false);
			if (payload.canPublish) break;
		}
		if (this.roomId !== roomId || this.manualStop) return;
		const effectiveCanSpeak = canSpeak && Boolean(payload.canPublish);
		this.canPublish = effectiveCanSpeak;
		this.listenOnly = !effectiveCanSpeak;
		this.muted = !effectiveCanSpeak || muted;
		if (agoraPartyNative.isAvailable()) {
			await agoraPartyNative.setCanPublish(effectiveCanSpeak);
			await agoraPartyNative.renewToken(payload.token);
			await agoraPartyNative.setMuted(this.muted);
		} else if (this.webClient && this.webJoined) {
			const mod = await __vitePreload(() => import("./vendor-agora-s_PzoQ8w.js").then((n) => /* @__PURE__ */ __toESM(n.t(), 1)), __vite__mapDeps([0,1]));
			const AgoraRTC = mod.default || mod;
			if (effectiveCanSpeak) {
				await this.webClient.renewToken(payload.token).catch(() => {});
				await this.webClient.setClientRole("host");
				if (this.roomId !== roomId || this.manualStop) return;
				if (!this.webLocalAudioTrack) try {
					this.webLocalAudioTrack = await this.createWebPublishedAudioTrack(AgoraRTC, this.activeVoicePreset);
				} catch (micErr) {
					this.canPublish = false;
					this.muted = true;
					await this.unpublishAndCloseWebLocalAudioTrack();
					await this.webClient.setClientRole("audience").catch(() => {});
					throw Object.assign(new Error(micErr?.message || "Microphone permission denied."), {
						code: "MIC_PERMISSION_REQUIRED",
						name: micErr?.name || "NotAllowedError",
						nonRetryable: true
					});
				}
				await this.webLocalAudioTrack.setMuted(this.muted);
				if (!(Array.isArray(this.webClient.localTracks) && this.webClient.localTracks.includes(this.webLocalAudioTrack))) await this.webClient.publish([this.webLocalAudioTrack]);
				this.notifyAudioTrackListeners();
			} else {
				await this.switchWebClientToAudience(roomId, payload);
				this.notifyAudioTrackListeners();
			}
		}
		this.emitSpeakingSnapshot();
	}
	async switchWebClientToAudience(roomId, payload) {
		if (!this.webClient) return;
		await this.unpublishAndCloseWebLocalAudioTrack();
		if (this.roomId !== roomId || this.manualStop || !this.webClient) return;
		try {
			await this.webClient.setClientRole("audience");
			await this.webClient.renewToken(payload.token).catch(() => {});
			return;
		} catch (err) {
			const msg = String(err?.message || err?.code || "");
			if (!/publishing stream|audience|INVALID_OPERATION/i.test(msg)) throw err;
		}
		await new Promise((resolve) => setTimeout(resolve, 160));
		if (this.roomId !== roomId || this.manualStop || !this.webClient) return;
		await this.unpublishAndCloseWebLocalAudioTrack();
		if (this.roomId !== roomId || this.manualStop || !this.webClient) return;
		try {
			await this.webClient.setClientRole("audience");
			await this.webClient.renewToken(payload.token).catch(() => {});
			return;
		} catch {
			if (this.roomId !== roomId || this.manualStop || !this.webClient) return;
			await this.webClient.leave().catch(() => {});
			this.webJoined = false;
			if (this.roomId !== roomId || this.manualStop || !this.webClient) return;
			await this.webClient.setClientRole("audience");
			await this.webClient.join(payload.appId, payload.channelName, payload.token, Number(payload.uid));
			this.webJoined = true;
		}
	}
	releaseWebRawMicStream() {
		if (this.webRawMicStream) {
			this.webRawMicStream.getTracks().forEach((track) => {
				try {
					track.stop();
				} catch {}
			});
			this.webRawMicStream = null;
		}
		audioFilter.dispose(false);
	}
	async createWebPublishedAudioTrack(AgoraRTC, preset) {
		if (preset === "normal") {
			this.releaseWebRawMicStream();
			const policy = smartNetworkService.getPolicy();
			const adaptiveEncoderConfig = policy.agoraAudioProfile === "speech_low_quality" ? "speech_low_quality" : policy.agoraAudioProfile === "music_standard" ? "music_standard" : "speech_standard";
			return AgoraRTC.createMicrophoneAudioTrack({
				encoderConfig: adaptiveEncoderConfig,
				AEC: true,
				ANS: true,
				AGC: true
			});
		}
		if (!Boolean(this.webRawMicStream && this.webRawMicStream.getAudioTracks().some((track) => track.readyState === "live"))) {
			if (this.webRawMicStream) this.webRawMicStream.getTracks().forEach((track) => {
				try {
					track.stop();
				} catch {}
			});
			this.webRawMicStream = await navigator.mediaDevices.getUserMedia({ audio: {
				echoCancellation: true,
				noiseSuppression: true,
				autoGainControl: true
			} });
		}
		const processedTrack = (await audioFilter.attachInputStream(this.webRawMicStream, {
			preset,
			isMuted: this.muted
		})).getAudioTracks()[0];
		if (processedTrack && typeof AgoraRTC.createCustomAudioTrack === "function") return AgoraRTC.createCustomAudioTrack({
			mediaStreamTrack: processedTrack,
			encoderConfig: "speech_standard"
		});
		return AgoraRTC.createMicrophoneAudioTrack({
			encoderConfig: "speech_standard",
			AEC: true,
			ANS: true,
			AGC: true
		});
	}
	async unpublishAndCloseWebLocalAudioTrack(keepRawMicStream = false) {
		const trackedLocal = this.webLocalAudioTrack;
		const clientTracks = this.webClient && Array.isArray(this.webClient.localTracks) ? [...this.webClient.localTracks] : [];
		if (this.webClient && this.webJoined) {
			await this.webClient.unpublish().catch(() => {});
			if (Array.isArray(this.webClient.localTracks) && this.webClient.localTracks.length > 0) await this.webClient.unpublish([...this.webClient.localTracks]).catch(() => {});
		}
		const toClose = new Set(clientTracks);
		if (trackedLocal) toClose.add(trackedLocal);
		toClose.forEach((track) => {
			try {
				track?.stop?.();
				track?.close?.();
			} catch {}
		});
		this.webLocalAudioTrack = null;
		if (!keepRawMicStream) this.releaseWebRawMicStream();
	}
	stopPartyVoice(roomId, force = false) {
		if (roomId && this.roomId && roomId !== this.roomId && !force) return Promise.resolve();
		this.manualStop = true;
		this.clearReconnectTimer();
		return this.enqueueOp(() => this.stopPartyVoiceInternal(roomId, force, true));
	}
	async stopPartyVoiceInternal(roomId, force = false, resetCallbacks = true) {
		if (roomId && this.roomId && roomId !== this.roomId && !force) return;
		const prevRoomId = this.roomId;
		this.clearSpeakingTimersAndState();
		this.listeners.forEach((x) => x.remove().catch(() => {}));
		this.listeners = [];
		this.remoteUsers.clear();
		this.remoteMutedByUid.clear();
		this.remoteVolumeByUid.clear();
		try {
			if (agoraPartyNative.isAvailable()) await agoraPartyNative.leave().catch(() => {});
			else {
				if (this.webLocalAudioTrack) {
					try {
						this.webLocalAudioTrack.stop();
						this.webLocalAudioTrack.close();
					} catch {}
					this.webLocalAudioTrack = null;
				}
				this.releaseWebRawMicStream();
				this.webRemoteAudioTracks.forEach((track) => {
					try {
						track.stop();
					} catch {}
				});
				this.webRemoteAudioTracks.clear();
				this.notifyAudioTrackListeners();
				if (this.webClient) {
					this.webSessionToken += 1;
					this.clearWebReconnectingWatchdog();
					const clientToLeave = this.webClient;
					this.webClient = null;
					this.webJoined = false;
					await this.teardownWebClient(clientToLeave);
				}
			}
			if (resetCallbacks && prevRoomId && auth.currentUser) {
				const base = this.getResolvedApiBase();
				auth.currentUser.getIdToken().then((idToken) => fetch(`${base}/api/agora/party/rooms/${encodeURIComponent(prevRoomId)}/leave`, {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						Authorization: `Bearer ${idToken}`
					}
				})).catch(() => {});
			}
		} finally {
			this.roomId = null;
			this.userId = null;
			this.canPublish = false;
			this.muted = true;
			this.networkStats = {
				txQuality: 0,
				rxQuality: 0,
				rttMs: null,
				connectionState: "idle",
				updatedAtMs: 0
			};
			if (resetCallbacks) {
				this.callbacks = {};
				this.currentOptions = {};
				this.profileByAgoraUid.clear();
			}
		}
	}
	setSpeaker(enabled) {
		this.speakerEnabled = Boolean(enabled);
		if (agoraPartyNative.isAvailable()) return agoraPartyNative.setSpeaker(this.speakerEnabled).catch(() => ({ enabled: this.speakerEnabled }));
		this.webRemoteAudioTracks.forEach((track) => {
			try {
				track.setVolume(this.speakerEnabled ? 100 : 0);
			} catch {}
		});
		return Promise.resolve({ enabled: this.speakerEnabled });
	}
	toggleMicrophone(enabled) {
		this.muted = !enabled || !this.canPublish;
		audioFilter.setMuted(this.muted);
		if (this.webRawMicStream) this.webRawMicStream.getAudioTracks().forEach((track) => {
			track.enabled = !this.muted;
		});
		if (this.muted) {
			this.localVolume = 0;
			this.localSpeakingUntilMs = 0;
			this.emitSpeakingSnapshot();
		}
		if (agoraPartyNative.isAvailable()) return agoraPartyNative.setMuted(this.muted).catch(() => ({ muted: this.muted }));
		if (this.webLocalAudioTrack) return this.webLocalAudioTrack.setMuted(this.muted).then(() => {
			this.notifyAudioTrackListeners();
			return { muted: this.muted };
		}).catch(() => ({ muted: this.muted }));
		this.notifyAudioTrackListeners();
		return Promise.resolve({ muted: this.muted });
	}
	updatePartySpeakingIndicator(_roomId, _speaking) {}
	isLocalSpeaking(now = Date.now()) {
		if (this.muted || !this.canPublish) return false;
		return this.localSpeakingUntilMs > now;
	}
	getSpeakingVolume() {
		return this.muted || !this.canPublish ? 0 : this.localVolume;
	}
	/**
	* Read-only extraction of active local & remote MediaStreamTracks for Web Audio API
	* AnalyserNode frequency visualization (never stops, mutes, or alters Agora playback).
	*/
	getVisualizerAudioTracks(roomId) {
		if (!roomId || this.roomId !== roomId) return [];
		const results = [];
		if (!this.muted && this.canPublish && this.webLocalAudioTrack) try {
			const localTrack = this.webLocalAudioTrack.getMediaStreamTrack?.();
			if (localTrack && localTrack.kind === "audio" && localTrack.readyState === "live") results.push({
				id: `local:${localTrack.id}`,
				track: localTrack,
				kind: "local"
			});
		} catch {}
		if (this.speakerEnabled) this.webRemoteAudioTracks.forEach((agoraTrack, uid) => {
			if (this.remoteUsers.get(uid)?.isMuted) return;
			try {
				const remoteTrack = agoraTrack?.getMediaStreamTrack?.();
				if (remoteTrack && remoteTrack.kind === "audio" && remoteTrack.readyState === "live") results.push({
					id: `remote:${uid}:${remoteTrack.id}`,
					track: remoteTrack,
					kind: "remote"
				});
			} catch {}
		});
		return results;
	}
	/**
	* Real-time normalized speaker audio energy snapshot (0..1) from Agora volume callbacks
	* — works identically on Web and Native Android Capacitor SDKs.
	*/
	getAudioEnergySnapshot(roomId) {
		if (!roomId || this.roomId !== roomId) return {
			peakVolume: 0,
			activeSpeakers: 0,
			speakerLevels: []
		};
		const now = Date.now();
		const levels = [];
		let peak = 0;
		if (!this.muted && this.canPublish) {
			const localNorm = Math.min(1, Math.max(0, (this.localVolume || 0) / 255));
			if (localNorm > .02 || this.localSpeakingUntilMs > now) {
				const effective = Math.max(localNorm, this.localSpeakingUntilMs > now ? .22 : 0);
				levels.push(effective);
				if (effective > peak) peak = effective;
			}
		}
		if (this.speakerEnabled) this.remoteUsers.forEach((presence, uid) => {
			if (presence.isMuted) return;
			const rawVol = this.remoteVolumeByUid.get(uid) || 0;
			const norm = Math.min(1, Math.max(0, rawVol / 255));
			const speakingHold = (this.remoteSpeakingUntilMs.get(uid) || 0) > now;
			if (norm > .02 || presence.isSpeaking || speakingHold) {
				const effective = Math.max(norm, speakingHold || presence.isSpeaking ? .24 : 0);
				levels.push(effective);
				if (effective > peak) peak = effective;
			}
		});
		return {
			peakVolume: peak,
			activeSpeakers: levels.length,
			speakerLevels: levels
		};
	}
	getActivePartyRemoteStreams(_roomId) {
		return [];
	}
	async getPartyRemoteAudioActivity(roomId) {
		const active = /* @__PURE__ */ new Set();
		if (!roomId || this.roomId !== roomId) return active;
		const now = Date.now();
		this.remoteUsers.forEach((presence, uid) => {
			const holdUntil = this.remoteSpeakingUntilMs.get(uid) || 0;
			if (!presence.isMuted && (presence.isSpeaking || holdUntil > now) && presence.userId) active.add(presence.userId);
		});
		return active;
	}
	getNetworkLatencyStats(roomId) {
		if (!roomId || this.roomId !== roomId) return {
			rttMs: null,
			txQuality: 0,
			rxQuality: 0,
			connectionState: "idle",
			updatedAtMs: 0
		};
		if (!agoraPartyNative.isAvailable() && this.webClient && this.webJoined) try {
			const rtcStats = this.webClient.getRTCStats?.();
			if (typeof rtcStats?.RTT === "number" && Number.isFinite(rtcStats.RTT) && rtcStats.RTT >= 0) this.networkStats.rttMs = Math.round(rtcStats.RTT);
		} catch {}
		return { ...this.networkStats };
	}
	async setPartyVoiceFilter(roomId, preset) {
		const applied = audioFilter.setPreset(preset);
		this.activeVoicePreset = applied;
		if (agoraPartyNative.isAvailable()) {
			await agoraPartyNative.setVoiceEffect(applied).catch(() => {});
			return applied;
		}
		if (!this.webClient || !this.webJoined || !this.canPublish || this.listenOnly || this.roomId !== roomId) {
			if (audioFilter.isLocalMonitorActive()) await audioFilter.updateStreamPreset(applied, void 0, { isMuted: false }).catch(() => {});
			return applied;
		}
		await this.enqueueOp(async () => {
			if (this.manualStop || this.roomId !== roomId || !this.webClient || !this.webJoined || !this.canPublish || this.listenOnly) return;
			try {
				const mod = await __vitePreload(() => import("./vendor-agora-s_PzoQ8w.js").then((n) => /* @__PURE__ */ __toESM(n.t(), 1)), __vite__mapDeps([0,1]));
				const AgoraRTC = mod.default || mod;
				const keepRawMic = applied !== "normal";
				await this.unpublishAndCloseWebLocalAudioTrack(keepRawMic);
				if (this.manualStop || this.roomId !== roomId || !this.webClient || !this.webJoined) return;
				const nextTrack = await this.createWebPublishedAudioTrack(AgoraRTC, applied);
				if (this.manualStop || this.roomId !== roomId || !this.webClient || !this.webJoined) {
					try {
						nextTrack?.stop?.();
						nextTrack?.close?.();
					} catch {}
					return;
				}
				this.webLocalAudioTrack = nextTrack;
				await nextTrack.setMuted(this.muted);
				await this.webClient.publish([nextTrack]);
			} catch (err) {
				console.warn("[AgoraPartyEngine] Voice filter hot-swap fallback:", err);
			}
		});
		return applied;
	}
};
var agoraPartyEngine = new AgoraPartyEngine();
// src/services/pushNotificationService.ts
var DEFAULT_NOTIFICATION_PREFERENCES = {
	enabled: true,
	categories: {
		liveOn: true,
		partyInvites: true,
		friendRequests: true,
		gifts: true,
		comments: true,
		messages: true,
		likes: true,
		pkBattles: true,
		walletAndSystem: true
	}
};
var NOTIFICATION_CATEGORY_META = [
	{
		key: "liveOn",
		label: "Live Broadcast Alerts",
		description: "Notify when followed hosts or friends go Live",
		channelId: "alpha_live_alerts",
		accent: "text-[#EC4899] bg-[#EC4899]/20"
	},
	{
		key: "partyInvites",
		label: "Party Rooms & Invites",
		description: "New voice party rooms, seat invites & room openings",
		channelId: "alpha_live_alerts",
		accent: "text-[#A855F7] bg-[#A855F7]/20"
	},
	{
		key: "friendRequests",
		label: "Friend Requests & Followers",
		description: "New friend/chat requests, acceptances & followers",
		channelId: "alpha_social_alerts",
		accent: "text-emerald-400 bg-emerald-500/20"
	},
	{
		key: "gifts",
		label: "Gifts Received (60% Diamonds)",
		description: "Instant alerts for gifts received & Diamond credits",
		channelId: "alpha_rewards_alerts",
		accent: "text-amber-400 bg-amber-500/20"
	},
	{
		key: "messages",
		label: "Direct & Group Messages",
		description: "Private DM replies, voice notes & group messages",
		channelId: "alpha_social_alerts",
		accent: "text-cyan-400 bg-cyan-500/20"
	},
	{
		key: "comments",
		label: "Video & Moment Comments",
		description: "When someone comments on your Moments or Reels",
		channelId: "alpha_social_alerts",
		accent: "text-violet-300 bg-violet-500/20"
	},
	{
		key: "likes",
		label: "Video & Moment Likes",
		description: "When someone likes your uploaded videos or posts",
		channelId: "alpha_social_alerts",
		accent: "text-rose-400 bg-rose-500/20"
	},
	{
		key: "pkBattles",
		label: "PK Battle Challenges",
		description: "Direct PK battle challenges & match starts",
		channelId: "alpha_live_alerts",
		accent: "text-fuchsia-400 bg-fuchsia-500/20"
	},
	{
		key: "walletAndSystem",
		label: "Wallet, Agency & Official Alerts",
		description: "Coin top-ups, withdrawals, agency deliveries & system notices",
		channelId: "alpha_agency_chat",
		accent: "text-sky-400 bg-sky-500/20"
	}
];
function getCategoryForNotificationType(type) {
	switch (type) {
		case "live_on":
		case "live_invite": return "liveOn";
		case "party_invite": return "partyInvites";
		case "friend_request":
		case "follow": return "friendRequests";
		case "gift": return "gifts";
		case "comment": return "comments";
		case "message": return "messages";
		case "like": return "likes";
		case "pk_invite": return "pkBattles";
		default: return "walletAndSystem";
	}
}
function isOfficialAdminNotificationType(type) {
	if (!type) return false;
	return [
		"admin_action",
		"admin_warning",
		"moderation",
		"verification",
		"account_blocked",
		"account_suspended",
		"live_restricted",
		"party_restricted",
		"access_restored"
	].includes(type);
}
var PREFS_STORAGE_KEY = "alphamate_notification_prefs";
var PushNotificationService = class {
	constructor() {
		this.token = null;
		this.isInitialized = false;
		this.preferences = DEFAULT_NOTIFICATION_PREFERENCES;
		this.onNotificationReceivedHandlers = [];
		this.onNotificationActionPerformedHandlers = [];
		this.onTokenHandlers = [];
		try {
			this.token = localStorage.getItem("alphamate_push_token") || null;
		} catch {}
		this.preferences = this.getPreferences();
	}
	isNative() {
		return Capacitor.isNativePlatform();
	}
	getToken() {
		return this.token;
	}
	getPreferences() {
		try {
			const raw = localStorage.getItem(PREFS_STORAGE_KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				return {
					enabled: parsed.enabled !== void 0 ? Boolean(parsed.enabled) : true,
					categories: {
						...DEFAULT_NOTIFICATION_PREFERENCES.categories,
						...parsed.categories || {}
					},
					updatedAt: parsed.updatedAt
				};
			}
		} catch {}
		return {
			enabled: DEFAULT_NOTIFICATION_PREFERENCES.enabled,
			categories: { ...DEFAULT_NOTIFICATION_PREFERENCES.categories }
		};
	}
	setLocalPreferences(prefs) {
		const normalized = {
			enabled: Boolean(prefs.enabled),
			categories: {
				...DEFAULT_NOTIFICATION_PREFERENCES.categories,
				...prefs.categories || {}
			},
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		this.preferences = normalized;
		try {
			localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(normalized));
		} catch {}
		return normalized;
	}
	async saveAndSyncPreferences(userId, prefs) {
		const normalized = this.setLocalPreferences(prefs);
		if (!userId || isFirestoreQuotaExceeded()) return normalized;
		const path = `users/${userId}`;
		try {
			await setDoc(doc(db, "users", userId), {
				notificationPreferences: normalized,
				updatedAt: normalized.updatedAt
			}, { merge: true });
		} catch (error) {
			if (isFirestoreQuotaExceededError(error)) {
				notifyFirestoreQuotaExceeded();
				return normalized;
			}
			handleFirestoreError(error, OperationType.WRITE, path);
		}
		return normalized;
	}
	isCategoryAllowed(type) {
		if (isOfficialAdminNotificationType(type)) return true;
		const prefs = this.preferences || this.getPreferences();
		if (!prefs.enabled) return false;
		const categoryKey = getCategoryForNotificationType(type);
		return prefs.categories[categoryKey] !== false;
	}
	async checkPermissions() {
		if (!Capacitor.isNativePlatform()) {
			if (typeof window !== "undefined" && "Notification" in window) {
				const perm = Notification.permission;
				return {
					isSupported: true,
					isNative: false,
					permission: perm === "default" ? "prompt" : perm,
					token: this.token,
					error: null
				};
			}
			return {
				isSupported: false,
				isNative: false,
				permission: "denied",
				token: null,
				error: "Web Notifications API not supported in this browser environment"
			};
		}
		try {
			return {
				isSupported: true,
				isNative: true,
				permission: (await PushNotifications.checkPermissions()).receive,
				token: this.token,
				error: null
			};
		} catch (err) {
			return {
				isSupported: true,
				isNative: true,
				permission: "prompt",
				token: this.token,
				error: err?.message || "Failed to check push permissions"
			};
		}
	}
	async initialize(options) {
		if (options?.onReceived) this.onNotificationReceivedHandlers.push(options.onReceived);
		if (options?.onActionPerformed) this.onNotificationActionPerformedHandlers.push(options.onActionPerformed);
		if (options?.onToken) this.onTokenHandlers.push(options.onToken);
		if (this.isInitialized) return;
		if (!Capacitor.isNativePlatform()) {
			this.isInitialized = true;
			return;
		}
		try {
			await this.setupAndroidChannels();
			await PushNotifications.addListener("registration", (token) => {
				this.token = token.value;
				try {
					localStorage.setItem("alphamate_push_token", token.value);
				} catch {}
				this.onTokenHandlers.forEach((h) => {
					try {
						h(token.value);
					} catch (e) {
						console.error("[PushService] Token handler error:", e);
					}
				});
			});
			await PushNotifications.addListener("registrationError", (error) => {
				console.warn("[PushService] Registration Error:", error);
			});
			await PushNotifications.addListener("pushNotificationReceived", (notification) => {
				const notifType = notification.data?.type;
				if (!this.isCategoryAllowed(notifType)) return;
				this.onNotificationReceivedHandlers.forEach((h) => {
					try {
						h(notification);
					} catch (e) {
						console.error("[PushService] Notification received handler error:", e);
					}
				});
			});
			await PushNotifications.addListener("pushNotificationActionPerformed", (action) => {
				this.onNotificationActionPerformedHandlers.forEach((h) => {
					try {
						h(action);
					} catch (e) {
						console.error("[PushService] Notification action handler error:", e);
					}
				});
			});
			this.isInitialized = true;
		} catch (err) {
			console.warn("[PushService] Error initializing native push notifications:", err);
		}
	}
	async requestPermissions() {
		if (!Capacitor.isNativePlatform()) {
			if (typeof window !== "undefined" && "Notification" in window) try {
				const res = await Notification.requestPermission();
				const perm = res === "default" ? "prompt" : res;
				const webToken = "web_push_" + Math.random().toString(36).substring(2, 12);
				if (res === "granted") {
					this.token = webToken;
					try {
						localStorage.setItem("alphamate_push_token", webToken);
					} catch {}
					this.onTokenHandlers.forEach((h) => h(webToken));
				}
				return {
					isSupported: true,
					isNative: false,
					permission: perm,
					token: this.token,
					error: null
				};
			} catch (err) {
				return {
					isSupported: true,
					isNative: false,
					permission: "denied",
					token: null,
					error: err?.message || "Permission request rejected"
				};
			}
			return {
				isSupported: false,
				isNative: false,
				permission: "denied",
				token: null,
				error: "Notifications API not supported"
			};
		}
		try {
			let permStatus = await PushNotifications.checkPermissions();
			if (permStatus.receive === "prompt") permStatus = await PushNotifications.requestPermissions();
			if (permStatus.receive === "granted") await PushNotifications.register();
			return {
				isSupported: true,
				isNative: true,
				permission: permStatus.receive,
				token: this.token,
				error: null
			};
		} catch (err) {
			console.error("[PushService] Error requesting permissions:", err);
			return {
				isSupported: true,
				isNative: true,
				permission: "denied",
				token: this.token,
				error: err?.message || "Failed to request native push permissions"
			};
		}
	}
	async setupAndroidChannels() {
		if (!Capacitor.isNativePlatform()) return;
		try {
			await PushNotifications.createChannel({
				id: "alpha_live_alerts",
				name: "Live Streams, Party Rooms & PK",
				description: "Instant alerts when followed hosts go live, open party rooms, or challenge PK",
				importance: 5,
				visibility: 1,
				vibration: true,
				lights: true,
				lightColor: "#EC4899"
			});
			await PushNotifications.createChannel({
				id: "alpha_rewards_alerts",
				name: "Gifts & Diamond Wallet",
				description: "Gifts received (60% Diamond share) and wallet updates",
				importance: 4,
				visibility: 1,
				vibration: true,
				lights: true,
				lightColor: "#F59E0B"
			});
			await PushNotifications.createChannel({
				id: "alpha_social_alerts",
				name: "Friends, Messages, Likes & Comments",
				description: "Friend requests, followers, DM/group messages, video likes and comments",
				importance: 4,
				visibility: 1,
				vibration: true,
				lights: true,
				lightColor: "#10B981"
			});
			await PushNotifications.createChannel({
				id: "alpha_agency_chat",
				name: "Agency & Official Notices",
				description: "Coin seller orders, host applications, and official announcements",
				importance: 4,
				visibility: 1,
				vibration: true,
				lights: true,
				lightColor: "#A855F7"
			});
		} catch (e) {
			console.warn("[PushService] Could not register Android channels:", e);
		}
	}
	async syncTokenToUserDoc(userId, force = false) {
		if (!userId || !this.token || isFirestoreQuotaExceeded()) return false;
		const sig = `${userId}:${this.token}`;
		try {
			if (!force) {
				const rawCached = localStorage.getItem("alphamate_push_token_synced");
				if (rawCached) {
					const parsed = JSON.parse(rawCached);
					if (parsed?.sig === sig && typeof parsed.ts === "number" && Date.now() - parsed.ts < 864e5) return true;
				}
			}
		} catch {}
		try {
			await setDoc(doc(db, "users", userId), {
				pushNotificationToken: this.token,
				pushPlatform: Capacitor.isNativePlatform() ? "android" : "web",
				pushLastActiveAt: (/* @__PURE__ */ new Date()).toISOString(),
				notificationPreferences: this.getPreferences()
			}, { merge: true });
			try {
				localStorage.setItem("alphamate_push_token_synced", JSON.stringify({
					sig,
					ts: Date.now()
				}));
			} catch {}
			return true;
		} catch (error) {
			if (isFirestoreQuotaExceededError(error)) notifyFirestoreQuotaExceeded();
			console.warn("[PushService] Could not sync push token to Firestore:", error);
			return false;
		}
	}
	/**
	* Dispatch a foreground alert banner + browser Notification (if enabled by user preferences).
	*/
	notifyForeground(payload, force = false) {
		const type = payload.data?.type;
		if (!force && !this.isCategoryAllowed(type)) return false;
		if (!Capacitor.isNativePlatform() && typeof window !== "undefined" && "Notification" in window) {
			if (Notification.permission === "granted") try {
				new Notification(payload.title, {
					body: payload.body,
					icon: "/alpha-mate-logo-emblem.png",
					data: payload.data
				});
			} catch (e) {
				console.warn("[PushService] Web Notification error:", e);
			}
		}
		const syntheticNotification = {
			id: payload.id || "notif_" + Date.now(),
			title: payload.title,
			body: payload.body,
			data: payload.data || {}
		};
		this.onNotificationReceivedHandlers.forEach((h) => {
			try {
				h(syntheticNotification);
			} catch (e) {
				console.error(e);
			}
		});
		return true;
	}
	triggerTestNotification(payload) {
		return this.notifyForeground(payload, false);
	}
};
var pushService = new PushNotificationService();
// src/services/badgeService.ts
var STORAGE_PREFIX = "alphamate_user_badge_stats_v1_";
var VALID_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;
var BADGE_DEFINITIONS = [
	{
		id: "top_contributor",
		name: "Top Contributor",
		shortLabel: "Contributor",
		category: "Community",
		description: "Recognized for combined community engagement across gifting, active time, and top rankings.",
		requirementLabel: "Reach 2,500 Contribution Score (gifts + active time) or Top 50 Leaderboard rank",
		unit: "pts",
		thresholds: {
			bronze: 2500,
			silver: 15e3,
			gold: 5e4,
			mythic: 15e4
		},
		accentFrom: "#7928CA",
		accentTo: "#06B6D4"
	},
	{
		id: "gift_king",
		name: "Gift King",
		shortLabel: "Gift King",
		category: "Gifting",
		description: "Awarded to generous patrons who support hosts and party creators with virtual gifts.",
		requirementLabel: "Send 1,000+ Alpha Coins in virtual gifts across rooms & streams",
		unit: "Coins",
		thresholds: {
			bronze: 1e3,
			silver: 5e3,
			gold: 25e3,
			mythic: 1e5
		},
		accentFrom: "#F59E0B",
		accentTo: "#EF4444"
	},
	{
		id: "longest_party_attendee",
		name: "Longest Party Attendee",
		shortLabel: "Party Legend",
		category: "Party & Live",
		description: "Honors dedicated listeners and speakers who spend sustained hours in Alpha Mate Party Rooms.",
		requirementLabel: "Spend 30+ historical minutes inside Audio Party Rooms",
		unit: "min",
		thresholds: {
			bronze: 30,
			silver: 120,
			gold: 600,
			mythic: 1800
		},
		accentFrom: "#EC4899",
		accentTo: "#8B5CF6"
	},
	{
		id: "diamond_patron",
		name: "Diamond Host",
		shortLabel: "Diamond Host",
		category: "Gifting",
		description: "Earned by creators and hosts who receive community gifts and build their Diamond treasury.",
		requirementLabel: "Earn 500+ Diamonds from received community gifts",
		unit: "💎",
		thresholds: {
			bronze: 500,
			silver: 2500,
			gold: 15e3,
			mythic: 75e3
		},
		accentFrom: "#38BDF8",
		accentTo: "#6366F1"
	},
	{
		id: "live_marathoner",
		name: "Live Marathoner",
		shortLabel: "Marathoner",
		category: "Party & Live",
		description: "Granted for consistent long-form presence across live broadcasts and active app sessions.",
		requirementLabel: "Accumulate 45+ active minutes across live & community sessions",
		unit: "min",
		thresholds: {
			bronze: 45,
			silver: 180,
			gold: 720,
			mythic: 2400
		},
		accentFrom: "#10B981",
		accentTo: "#0EA5E9"
	},
	{
		id: "streak_champion",
		name: "Streak Champion",
		shortLabel: "Streak Pro",
		category: "Milestones",
		description: "Celebrates loyal members who maintain multi-day Daily Check-In reward streaks.",
		requirementLabel: "Reach a 3-day or longer Daily Check-In streak",
		unit: "days",
		thresholds: {
			bronze: 3,
			silver: 7,
			gold: 14,
			mythic: 30
		},
		accentFrom: "#F97316",
		accentTo: "#FACC15"
	},
	{
		id: "social_creator",
		name: "Alpha Creator",
		shortLabel: "Creator",
		category: "Community",
		description: "Awarded to active creators sharing Moments, reels, and earning community likes.",
		requirementLabel: "Publish 2+ posts/reels or earn 50+ likes across profile content",
		unit: "score",
		thresholds: {
			bronze: 50,
			silver: 500,
			gold: 5e3,
			mythic: 25e3
		},
		accentFrom: "#A855F7",
		accentTo: "#EC4899"
	},
	{
		id: "royal_vip",
		name: "VIP Sovereign",
		shortLabel: "Sovereign",
		category: "Milestones",
		description: "Reserved for seasoned members advancing through Alpha Mate Honor Levels and VIP tiers.",
		requirementLabel: "Reach Honor Level 10+ or VIP Tier 2+",
		unit: "Lv",
		thresholds: {
			bronze: 10,
			silver: 25,
			gold: 50,
			mythic: 80
		},
		accentFrom: "#EAB308",
		accentTo: "#D97706"
	}
];
var BADGE_BY_ID = BADGE_DEFINITIONS.reduce((acc, def) => {
	acc[def.id] = def;
	return acc;
}, {});
function createEmptyHistoricalStats(uid) {
	return {
		uid,
		totalGiftCoinsSent: 0,
		totalGiftsSentCount: 0,
		totalGiftCoinsReceived: 0,
		totalDiamondsEarned: 0,
		totalActiveMinutes: 0,
		partyRoomMinutes: 0,
		liveStreamMinutes: 0,
		longestPartySessionMinutes: 0,
		bestLeaderboardRank: null,
		checkInDaysCount: 0,
		maxDailyStreak: 0,
		postsCreatedCount: 0,
		equippedBadgeIds: [],
		earnedBadges: {},
		updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
		updatedAtMs: Date.now()
	};
}
function loadLocalUserBadgeStats(uid) {
	const safeUid = String(uid || "guest").trim();
	if (typeof window === "undefined") return createEmptyHistoricalStats(safeUid);
	try {
		const raw = localStorage.getItem(`${STORAGE_PREFIX}${safeUid}`);
		if (!raw) return createEmptyHistoricalStats(safeUid);
		const parsed = JSON.parse(raw);
		return {
			...createEmptyHistoricalStats(safeUid),
			...parsed,
			uid: safeUid,
			equippedBadgeIds: Array.isArray(parsed.equippedBadgeIds) ? parsed.equippedBadgeIds : [],
			earnedBadges: parsed.earnedBadges && typeof parsed.earnedBadges === "object" ? parsed.earnedBadges : {}
		};
	} catch {
		return createEmptyHistoricalStats(safeUid);
	}
}
function saveLocalUserBadgeStats(stats) {
	if (typeof window === "undefined" || !stats?.uid) return;
	try {
		localStorage.setItem(`${STORAGE_PREFIX}${stats.uid}`, JSON.stringify(stats));
	} catch {}
}
function resolveTierForValue(value, thresholds) {
	if (value >= thresholds.mythic) return "mythic";
	if (value >= thresholds.gold) return "gold";
	if (value >= thresholds.silver) return "silver";
	if (value >= thresholds.bronze) return "bronze";
	return null;
}
var TIER_ORDER = {
	bronze: 1,
	silver: 2,
	gold: 3,
	mythic: 4
};
function getNextTargetForValue(value, thresholds) {
	if (value < thresholds.bronze) return thresholds.bronze;
	if (value < thresholds.silver) return thresholds.silver;
	if (value < thresholds.gold) return thresholds.gold;
	return thresholds.mythic;
}
function evaluateHistoricalBadges(params) {
	const { uid, storedStats, currentUser, giftTransactions, walletTransactions, videos, dailyCheckInState, currentLeaderboardEntry, previousLeaderboardEntry, currentLeaderboardRank } = params;
	const userIds = new Set([uid, currentUser.id].filter(Boolean));
	let ledgerSentCoins = 0;
	let ledgerSentCount = 0;
	let ledgerReceivedCoins = 0;
	let ledgerDiamonds = 0;
	giftTransactions.forEach((tx) => {
		if (userIds.has(tx.senderId)) {
			ledgerSentCoins += Math.max(0, Number(tx.totalCoins || 0));
			ledgerSentCount += Math.max(1, Number(tx.quantity || 1));
		}
		if (userIds.has(tx.recipientId)) {
			ledgerReceivedCoins += Math.max(0, Number(tx.totalCoins || 0));
			ledgerDiamonds += Math.max(0, Number(tx.hostDiamonds || 0));
		}
	});
	let walletSentCoins = 0;
	let walletSentCount = 0;
	let walletDiamondsReceived = 0;
	walletTransactions.forEach((tx) => {
		if (tx.type === "gift_sent" && tx.currency === "coins") {
			walletSentCoins += Math.max(0, Number(tx.amount || 0));
			walletSentCount += 1;
		}
		if (tx.type === "gift_received" && tx.currency === "diamonds") walletDiamondsReceived += Math.max(0, Number(tx.amount || 0));
	});
	const lbReceivedCoins = Number(currentLeaderboardEntry?.receivedGiftCoins || 0) + Number(previousLeaderboardEntry?.receivedGiftCoins || 0);
	const lbDiamonds = Number(currentLeaderboardEntry?.receivedDiamonds || 0) + Number(previousLeaderboardEntry?.receivedDiamonds || 0);
	const lbActiveMins = Number(currentLeaderboardEntry?.timeSpentMinutes || 0) + Number(previousLeaderboardEntry?.timeSpentMinutes || 0);
	const totalGiftCoinsSent = Math.max(storedStats.totalGiftCoinsSent, ledgerSentCoins, walletSentCoins);
	const totalGiftsSentCount = Math.max(storedStats.totalGiftsSentCount, ledgerSentCount, walletSentCount);
	const totalGiftCoinsReceived = Math.max(storedStats.totalGiftCoinsReceived, ledgerReceivedCoins, lbReceivedCoins);
	const totalDiamondsEarned = Math.max(storedStats.totalDiamondsEarned, ledgerDiamonds, lbDiamonds, walletDiamondsReceived, Number(currentUser.diamonds || 0));
	const totalActiveMinutes = Math.max(storedStats.totalActiveMinutes, lbActiveMins);
	const partyRoomMinutes = Math.max(0, storedStats.partyRoomMinutes);
	const liveStreamMinutes = Math.max(0, storedStats.liveStreamMinutes);
	const longestPartySessionMinutes = Math.max(0, storedStats.longestPartySessionMinutes);
	const bestLeaderboardRank = currentLeaderboardRank && storedStats.bestLeaderboardRank ? Math.min(currentLeaderboardRank, storedStats.bestLeaderboardRank) : currentLeaderboardRank || storedStats.bestLeaderboardRank || null;
	const checkInDaysCount = Math.max(storedStats.checkInDaysCount, Array.isArray(dailyCheckInState.history) ? dailyCheckInState.history.length : 0);
	const maxDailyStreak = Math.max(storedStats.maxDailyStreak, Number(dailyCheckInState.streak || 0));
	const myContent = videos.filter((v) => userIds.has(v.user?.id) || Boolean(currentUser.username) && v.user?.username === currentUser.username);
	const postsCreatedCount = Math.max(storedStats.postsCreatedCount, myContent.length);
	const contentLikes = myContent.reduce((sum, v) => sum + Number(v.likes || 0), 0);
	const contributionScore = totalGiftCoinsSent + totalGiftCoinsReceived + totalActiveMinutes * 25 + partyRoomMinutes * 30 + postsCreatedCount * 200 + (bestLeaderboardRank && bestLeaderboardRank <= 50 ? 2500 : 0);
	const creatorMetric = Math.max(Number(currentUser.likesCount || 0) + contentLikes, postsCreatedCount >= 2 ? 50 + postsCreatedCount * 25 : postsCreatedCount * 25);
	const vipMetric = Math.max(Number(currentUser.level || 1), Number(currentUser.vipTier || 0) >= 2 ? 10 + Number(currentUser.vipTier || 0) * 5 : 0);
	const metricsByBadge = {
		top_contributor: contributionScore,
		gift_king: totalGiftCoinsSent,
		longest_party_attendee: Math.max(partyRoomMinutes, longestPartySessionMinutes),
		diamond_patron: totalDiamondsEarned,
		live_marathoner: Math.max(totalActiveMinutes, liveStreamMinutes + partyRoomMinutes),
		streak_champion: Math.max(maxDailyStreak, checkInDaysCount),
		social_creator: creatorMetric,
		royal_vip: vipMetric
	};
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	const nextEarnedBadges = { ...storedStats.earnedBadges || {} };
	const newlyUnlockedIds = [];
	const upgradedBadgeIds = [];
	BADGE_DEFINITIONS.forEach((def) => {
		const val = Math.max(0, Math.round(metricsByBadge[def.id] || 0));
		const achievedTier = resolveTierForValue(val, def.thresholds);
		const existing = nextEarnedBadges[def.id];
		if (achievedTier) {
			if (!existing) {
				nextEarnedBadges[def.id] = {
					badgeId: def.id,
					tier: achievedTier,
					unlockedAt: nowIso,
					unlockedAtMs: nowMs,
					metricValue: val
				};
				newlyUnlockedIds.push(def.id);
			} else {
				const isUpgrade = TIER_ORDER[achievedTier] > TIER_ORDER[existing.tier];
				if (isUpgrade) upgradedBadgeIds.push(def.id);
				nextEarnedBadges[def.id] = {
					...existing,
					tier: isUpgrade ? achievedTier : existing.tier,
					metricValue: Math.max(existing.metricValue || 0, val)
				};
			}
		}
	});
	const validEarnedSet = new Set(Object.keys(nextEarnedBadges));
	let equippedBadgeIds = (storedStats.equippedBadgeIds || []).filter((id) => validEarnedSet.has(id));
	if (equippedBadgeIds.length < 3) Object.keys(nextEarnedBadges).forEach((badgeKey) => {
		const id = badgeKey;
		if (equippedBadgeIds.length < 3 && !equippedBadgeIds.includes(id)) equippedBadgeIds = [...equippedBadgeIds, id];
	});
	const nextStats = {
		uid,
		totalGiftCoinsSent,
		totalGiftsSentCount,
		totalGiftCoinsReceived,
		totalDiamondsEarned,
		totalActiveMinutes,
		partyRoomMinutes,
		liveStreamMinutes,
		longestPartySessionMinutes,
		bestLeaderboardRank,
		checkInDaysCount,
		maxDailyStreak,
		postsCreatedCount,
		equippedBadgeIds: equippedBadgeIds.slice(0, 3),
		earnedBadges: nextEarnedBadges,
		updatedAt: nowIso,
		updatedAtMs: nowMs
	};
	const equippedSet = new Set(nextStats.equippedBadgeIds);
	return {
		nextStats,
		evaluatedBadges: BADGE_DEFINITIONS.map((def) => {
			const val = Math.max(0, Math.round(metricsByBadge[def.id] || 0));
			const record = nextEarnedBadges[def.id];
			const targetValue = getNextTargetForValue(val, def.thresholds);
			const unlocked = Boolean(record);
			const progressPercent = unlocked ? val >= def.thresholds.mythic ? 100 : Math.min(100, Math.max(8, Math.round(val / targetValue * 100))) : Math.min(99, Math.max(0, Math.round(val / def.thresholds.bronze * 100)));
			return {
				definition: def,
				unlocked,
				tier: record?.tier || null,
				currentValue: val,
				targetValue,
				progressPercent,
				unlockedAt: record?.unlockedAt || null,
				isEquipped: equippedSet.has(def.id)
			};
		}),
		newlyUnlockedIds,
		upgradedBadgeIds
	};
}
function subscribeToUserBadgeStats(userId, onUpdate) {
	if (!userId || !VALID_ID_RE.test(userId) || !auth.currentUser?.uid) return () => {};
	const path = `users/${userId}/badgeStats/summary`;
	let disposed = false;
	let retriedAfterTokenRefresh = false;
	let activeUnsub = null;
	const attach = () => {
		if (disposed) return;
		activeUnsub = onSnapshot(doc(db, "users", userId, "badgeStats", "summary"), (snap) => {
			if (!snap.exists()) {
				onUpdate(null);
				return;
			}
			const d = snap.data();
			onUpdate({
				uid: String(d.uid || userId),
				totalGiftCoinsSent: Number(d.totalGiftCoinsSent || 0),
				totalGiftsSentCount: Number(d.totalGiftsSentCount || 0),
				totalGiftCoinsReceived: Number(d.totalGiftCoinsReceived || 0),
				totalDiamondsEarned: Number(d.totalDiamondsEarned || 0),
				totalActiveMinutes: Number(d.totalActiveMinutes || 0),
				partyRoomMinutes: Number(d.partyRoomMinutes || 0),
				liveStreamMinutes: Number(d.liveStreamMinutes || 0),
				longestPartySessionMinutes: Number(d.longestPartySessionMinutes || 0),
				bestLeaderboardRank: typeof d.bestLeaderboardRank === "number" ? d.bestLeaderboardRank : null,
				checkInDaysCount: Number(d.checkInDaysCount || 0),
				maxDailyStreak: Number(d.maxDailyStreak || 0),
				postsCreatedCount: Number(d.postsCreatedCount || 0),
				equippedBadgeIds: Array.isArray(d.equippedBadgeIds) ? d.equippedBadgeIds : [],
				earnedBadges: d.earnedBadges && typeof d.earnedBadges === "object" ? d.earnedBadges : {},
				updatedAt: String(d.updatedAt || (/* @__PURE__ */ new Date()).toISOString()),
				updatedAtMs: Number(d.updatedAtMs || Date.now())
			});
		}, (error) => {
			if (disposed) return;
			const code = String(error?.code || "").toLowerCase();
			const msg = String(error?.message || error || "").toLowerCase();
			const isPermDenied = code === "permission-denied" || code === "firestore/permission-denied" || msg.includes("missing or insufficient permissions");
			const currentAuthUser = auth.currentUser;
			if (isPermDenied && currentAuthUser && !retriedAfterTokenRefresh) {
				retriedAfterTokenRefresh = true;
				currentAuthUser.getIdToken(true).then(() => {
					if (!disposed && auth.currentUser?.uid === currentAuthUser.uid) attach();
				}).catch(() => {
					if (!disposed) handleSnapshotListenerError(error, OperationType.GET, path);
				});
				return;
			}
			handleSnapshotListenerError(error, OperationType.GET, path);
		});
	};
	attach();
	return () => {
		disposed = true;
		try {
			activeUnsub?.();
		} catch {}
		activeUnsub = null;
	};
}
async function syncUserBadgeStatsToFirestore(stats) {
	const authUid = auth.currentUser?.uid;
	if (!authUid || !stats?.uid || stats.uid !== authUid || !VALID_ID_RE.test(authUid) || isFirestoreQuotaExceeded()) return false;
	const path = `users/${authUid}/badgeStats/summary`;
	const payload = {
		uid: authUid,
		totalGiftCoinsSent: Math.max(0, Math.round(stats.totalGiftCoinsSent || 0)),
		totalGiftsSentCount: Math.max(0, Math.round(stats.totalGiftsSentCount || 0)),
		totalGiftCoinsReceived: Math.max(0, Math.round(stats.totalGiftCoinsReceived || 0)),
		totalDiamondsEarned: Math.max(0, Math.round(stats.totalDiamondsEarned || 0)),
		totalActiveMinutes: Math.max(0, Math.round(stats.totalActiveMinutes || 0)),
		partyRoomMinutes: Math.max(0, Math.round(stats.partyRoomMinutes || 0)),
		liveStreamMinutes: Math.max(0, Math.round(stats.liveStreamMinutes || 0)),
		longestPartySessionMinutes: Math.max(0, Math.round(stats.longestPartySessionMinutes || 0)),
		bestLeaderboardRank: typeof stats.bestLeaderboardRank === "number" && stats.bestLeaderboardRank >= 1 ? Math.round(stats.bestLeaderboardRank) : null,
		checkInDaysCount: Math.max(0, Math.round(stats.checkInDaysCount || 0)),
		maxDailyStreak: Math.max(0, Math.round(stats.maxDailyStreak || 0)),
		postsCreatedCount: Math.max(0, Math.round(stats.postsCreatedCount || 0)),
		equippedBadgeIds: (stats.equippedBadgeIds || []).slice(0, 3),
		earnedBadges: stats.earnedBadges || {},
		updatedAt: stats.updatedAt || (/* @__PURE__ */ new Date()).toISOString(),
		updatedAtMs: stats.updatedAtMs || Date.now()
	};
	try {
		await setDoc(doc(db, "users", authUid, "badgeStats", "summary"), payload, { merge: true });
		return true;
	} catch (error) {
		handleBackgroundWriteError(error, OperationType.WRITE, path);
		return false;
	}
}
// src/services/profileSnippetCache.ts
var PROFILE_SNIPPET_CACHE_NAME = "alphamate-profile-snippets-v1";
var PROFILE_AVATAR_CACHE_NAME = "alphamate-profile-avatars-v1";
var SNIPPET_URL_PREFIX = "/__sw_cache__/profile-snippets";
var MAX_DIRECTORY_SNIPPETS = 100;
var SNIPPET_TTL_MS = 6048e5;
var memorySnippetMap = /* @__PURE__ */ new Map();
var memoryCurrentSnippet = null;
var memoryDirectorySnippets = null;
function isCacheStorageAvailable() {
	return typeof window !== "undefined" && typeof window.caches !== "undefined";
}
function buildSnippetUrl(key) {
	return `${typeof window !== "undefined" && window.location?.origin ? window.location.origin : ""}${SNIPPET_URL_PREFIX}/${key}`;
}
function toProfileSnippet(user) {
	const id = String(user?.id || "").trim();
	if (!id) return null;
	const displayName = String(user.displayName || "Alpha Mate User").trim().slice(0, 128);
	const username = String(user.username || displayName.toLowerCase().replace(/[^a-z0-9_]/g, "") || "alphamate").trim().slice(0, 64);
	return {
		id,
		uniqueId: String(user.uniqueId || id).trim().slice(0, 64),
		username,
		displayName,
		avatar: typeof user.avatar === "string" ? user.avatar.slice(0, 65e3) : "",
		bio: typeof user.bio === "string" ? user.bio.slice(0, 300) : "",
		level: Math.max(0, Number(user.level ?? 0)),
		vipTier: Math.max(0, Number(user.vipTier ?? 0)),
		followersCount: Math.max(0, Number(user.followersCount ?? 0)),
		followingCount: Math.max(0, Number(user.followingCount ?? 0)),
		likesCount: Math.max(0, Number(user.likesCount ?? 0)),
		isVerified: Boolean(user.isVerified),
		isAccountVerified: Boolean(user.isAccountVerified || user.greenTick || user.emailOtpVerified || user.emailVerified),
		isHost: Boolean(user.isHost),
		...typeof user.country === "string" && user.country ? { country: user.country.slice(0, 64) } : {},
		...typeof user.countryFlag === "string" && user.countryFlag ? { countryFlag: user.countryFlag.slice(0, 16) } : {},
		...typeof user.activeFrame === "string" && user.activeFrame ? { activeFrame: user.activeFrame.slice(0, 64) } : {},
		...typeof user.activeHonorTitle === "string" && user.activeHonorTitle ? { activeHonorTitle: user.activeHonorTitle.slice(0, 64) } : {},
		...typeof user.familyCrew === "string" && user.familyCrew ? { familyCrew: user.familyCrew.slice(0, 64) } : {},
		...Array.isArray(user.equippedBadgeIds) ? { equippedBadgeIds: user.equippedBadgeIds.slice(0, 8) } : {},
		cachedAt: Date.now()
	};
}
function snippetToUser(snippet) {
	return {
		id: snippet.id,
		uniqueId: snippet.uniqueId,
		username: snippet.username,
		displayName: snippet.displayName,
		avatar: snippet.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
		bio: snippet.bio || "Alpha Mate Member",
		followersCount: snippet.followersCount,
		followingCount: snippet.followingCount,
		likesCount: snippet.likesCount,
		level: snippet.level,
		xp: 0,
		nextLevelXp: 5e4,
		vipTier: snippet.vipTier,
		coins: 0,
		diamonds: 0,
		isVerified: snippet.isVerified,
		isAccountVerified: Boolean(snippet.isAccountVerified),
		greenTick: Boolean(snippet.isAccountVerified),
		isHost: snippet.isHost,
		country: snippet.country,
		countryFlag: snippet.countryFlag,
		activeFrame: snippet.activeFrame,
		activeHonorTitle: snippet.activeHonorTitle,
		familyCrew: snippet.familyCrew,
		equippedBadgeIds: snippet.equippedBadgeIds || [],
		accountStatus: "active"
	};
}
function createJsonResponse(payload) {
	return new Response(JSON.stringify(payload), {
		status: 200,
		headers: {
			"Content-Type": "application/json; charset=utf-8",
			"Cache-Control": "public, max-age=604800",
			"X-AlphaMate-Cache": "profile-snippet"
		}
	});
}
function isCacheableHttpAvatar(url) {
	if (!url || typeof url !== "string") return false;
	if (!url.startsWith("https://") && !url.startsWith("/")) return false;
	return url.length <= 1024;
}
/**
* Best-effort background pre-warm of profile avatar image into Service Worker avatar cache
* so avatars appear instantaneously and remain visible offline.
*/
async function warmAvatarInCache(avatarUrl) {
	if (!isCacheStorageAvailable() || !isCacheableHttpAvatar(avatarUrl)) return;
	if (typeof navigator !== "undefined" && navigator.onLine === false) return;
	try {
		const cache = await window.caches.open(PROFILE_AVATAR_CACHE_NAME);
		if (await cache.match(avatarUrl)) return;
		const req = new Request(avatarUrl, { mode: "no-cors" });
		const res = await fetch(req);
		if (res && (res.ok || res.type === "opaque")) await cache.put(avatarUrl, res);
	} catch {}
}
/**
* Store an individual user profile snippet inside Service Worker Cache Storage.
*/
async function cacheUserProfileSnippet(user) {
	const snippet = toProfileSnippet(user);
	if (!snippet) return;
	memorySnippetMap.set(snippet.id, snippet);
	if (!isCacheStorageAvailable()) return;
	try {
		await (await window.caches.open(PROFILE_SNIPPET_CACHE_NAME)).put(buildSnippetUrl(`user/${encodeURIComponent(snippet.id)}`), createJsonResponse(snippet));
		warmAvatarInCache(snippet.avatar);
	} catch {}
}
/**
* Read a cached user profile snippet from memory or Service Worker Cache Storage.
*/
async function getCachedUserProfileSnippet(userId) {
	const id = String(userId || "").trim();
	if (!id) return null;
	const fromMem = memorySnippetMap.get(id);
	if (fromMem && Date.now() - fromMem.cachedAt < SNIPPET_TTL_MS) return fromMem;
	if (!isCacheStorageAvailable()) return fromMem || null;
	try {
		const res = await (await window.caches.open(PROFILE_SNIPPET_CACHE_NAME)).match(buildSnippetUrl(`user/${encodeURIComponent(id)}`));
		if (!res) return fromMem || null;
		const data = await res.json();
		if (!data?.id) return null;
		memorySnippetMap.set(data.id, data);
		return data;
	} catch {
		return fromMem || null;
	}
}
/**
* Store the currently signed-in user's profile snippet for fast cold-boot and offline hydration.
*/
async function cacheCurrentUserSnippet(user) {
	const snippet = toProfileSnippet(user);
	if (!snippet) return;
	memoryCurrentSnippet = snippet;
	memorySnippetMap.set(snippet.id, snippet);
	if (!isCacheStorageAvailable()) return;
	try {
		const cache = await window.caches.open(PROFILE_SNIPPET_CACHE_NAME);
		await Promise.all([cache.put(buildSnippetUrl("current"), createJsonResponse(snippet)), cache.put(buildSnippetUrl(`user/${encodeURIComponent(snippet.id)}`), createJsonResponse(snippet))]);
		warmAvatarInCache(snippet.avatar);
	} catch {}
}
/**
* Retrieve the cached current user snippet (used on offline startup fallback).
*/
async function getCachedCurrentUserSnippet() {
	if (memoryCurrentSnippet) return memoryCurrentSnippet;
	if (!isCacheStorageAvailable()) return null;
	try {
		const res = await (await window.caches.open(PROFILE_SNIPPET_CACHE_NAME)).match(buildSnippetUrl("current"));
		if (!res) return null;
		const data = await res.json();
		if (!data?.id) return null;
		memoryCurrentSnippet = data;
		memorySnippetMap.set(data.id, data);
		return data;
	} catch {
		return null;
	}
}
/**
* Clear only the cached current user pointer (e.g., on explicit sign-out).
*/
async function clearCurrentUserSnippet() {
	memoryCurrentSnippet = null;
	if (!isCacheStorageAvailable()) return;
	try {
		await (await window.caches.open(PROFILE_SNIPPET_CACHE_NAME)).delete(buildSnippetUrl("current"));
	} catch {}
}
/**
* Cache a batch of user profile snippets (e.g., real user directory) into Service Worker Cache Storage.
*/
async function cacheProfileSnippetsBatch(users) {
	if (!Array.isArray(users) || users.length === 0) return;
	const snippets = [];
	for (const u of users.slice(0, MAX_DIRECTORY_SNIPPETS)) {
		const snippet = toProfileSnippet(u);
		if (snippet) {
			snippets.push(snippet);
			memorySnippetMap.set(snippet.id, snippet);
		}
	}
	if (snippets.length === 0) return;
	memoryDirectorySnippets = snippets;
	if (!isCacheStorageAvailable()) return;
	try {
		const cache = await window.caches.open(PROFILE_SNIPPET_CACHE_NAME);
		await cache.put(buildSnippetUrl("directory"), createJsonResponse({
			cachedAt: Date.now(),
			snippets
		}));
		await Promise.all(snippets.slice(0, 30).map((snippet) => cache.put(buildSnippetUrl(`user/${encodeURIComponent(snippet.id)}`), createJsonResponse(snippet))));
		snippets.slice(0, 12).forEach((snippet) => {
			warmAvatarInCache(snippet.avatar);
		});
	} catch {}
}
/**
* Read cached directory profile snippets from memory or Service Worker Cache Storage.
*/
async function getCachedProfileDirectory() {
	if (memoryDirectorySnippets && memoryDirectorySnippets.length > 0) return memoryDirectorySnippets;
	if (!isCacheStorageAvailable()) return [];
	try {
		const res = await (await window.caches.open(PROFILE_SNIPPET_CACHE_NAME)).match(buildSnippetUrl("directory"));
		if (!res) return [];
		const data = await res.json();
		if (!Array.isArray(data?.snippets)) return [];
		memoryDirectorySnippets = data.snippets;
		data.snippets.forEach((s) => {
			if (s?.id) memorySnippetMap.set(s.id, s);
		});
		return data.snippets;
	} catch {
		return [];
	}
}
/**
* Clear all cached profile snippets and cached profile avatars from Service Worker Cache Storage.
*/
async function clearProfileSnippetCache() {
	memorySnippetMap.clear();
	memoryCurrentSnippet = null;
	memoryDirectorySnippets = null;
	if (!isCacheStorageAvailable()) return;
	try {
		await Promise.all([window.caches.delete(PROFILE_SNIPPET_CACHE_NAME), window.caches.delete(PROFILE_AVATAR_CACHE_NAME)]);
	} catch {}
}
// src/services/userDirectoryService.ts
var DEFAULT_AVATAR = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80";
function mapFirestoreDocToUser(docId, data) {
	if (!data) return null;
	if (data.accountStatus === "permanently_deleted") return null;
	const displayName = String(data.displayName || data.name || "Alpha Mate User").trim();
	const username = String(data.username || displayName.toLowerCase().replace(/[^a-z0-9_]/g, "") || "alphamate").trim();
	return {
		id: docId,
		uniqueId: String(data.uniqueId || `AM_${Math.abs(docId.split("").reduce((acc, ch) => acc * 31 + ch.charCodeAt(0) | 0, 7)).toString().slice(0, 6).padStart(6, "0")}`).trim(),
		username,
		displayName,
		avatar: String(data.avatar || data.photoURL || DEFAULT_AVATAR),
		bio: String(data.bio || "Alpha Mate Member"),
		email: typeof data.email === "string" ? data.email : void 0,
		followersCount: Number(data.followersCount || 0),
		followingCount: Number(data.followingCount || 0),
		likesCount: Number(data.likesCount || 0),
		level: Math.max(0, Number(data.level ?? 0)),
		xp: Math.max(0, Number(data.xp ?? 0)),
		nextLevelXp: Math.max(5e4, Number(data.nextLevelXp ?? 5e4)),
		vipTier: Math.max(0, Number(data.vipTier ?? 0)),
		coins: Number(data.coins || 0),
		diamonds: Number(data.diamonds || 0),
		isVerified: resolveUserBlueTickVerified(data, false),
		isAccountVerified: resolveUserGreenTickVerified(data, false),
		greenTick: resolveUserGreenTickVerified(data, false),
		emailOtpVerified: Boolean(data.emailOtpVerified),
		familyCrew: typeof data.familyCrew === "string" ? data.familyCrew : void 0,
		isHost: Boolean(data.isHost),
		country: typeof data.country === "string" ? data.country : void 0,
		countryFlag: typeof data.countryFlag === "string" ? data.countryFlag : void 0,
		activeFrame: typeof data.activeFrame === "string" ? data.activeFrame : void 0,
		activeHonorTitle: typeof data.activeHonorTitle === "string" ? data.activeHonorTitle : void 0,
		accountStatus: data.accountStatus || "active",
		equippedBadgeIds: Array.isArray(data.equippedBadgeIds) ? data.equippedBadgeIds : []
	};
}
var REAL_USERS_CACHE_KEY = "alphamate_real_users_cache_v1";
var REAL_USERS_CACHE_TTL_MS = 6e5;
var memoryUsersCache = null;
function readCachedRealUsers() {
	if (memoryUsersCache && memoryUsersCache.users.length > 0) return memoryUsersCache;
	try {
		const raw = localStorage.getItem(REAL_USERS_CACHE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (Array.isArray(parsed?.users) && typeof parsed?.fetchedAt === "number") {
			memoryUsersCache = {
				users: parsed.users,
				fetchedAt: parsed.fetchedAt
			};
			return memoryUsersCache;
		}
	} catch {}
	return null;
}
function writeCachedRealUsers(users) {
	const entry = {
		users,
		fetchedAt: Date.now()
	};
	memoryUsersCache = entry;
	try {
		localStorage.setItem(REAL_USERS_CACHE_KEY, JSON.stringify(entry));
	} catch {}
}
/**
* Load registered Firebase users using a 10-minute local/memory cache instead of
* holding an expensive 250-document real-time onSnapshot listener on every device.
*/
function subscribeToRealUsers(onUpdate, onError, maxUsersOrOptions = 80) {
	const maxUsers = typeof maxUsersOrOptions === "number" ? Math.min(maxUsersOrOptions, 100) : Math.min(maxUsersOrOptions?.maxUsers ?? 80, 100);
	const forceRefresh = typeof maxUsersOrOptions === "object" ? Boolean(maxUsersOrOptions?.forceRefresh) : false;
	let cancelled = false;
	const cached = readCachedRealUsers();
	if (cached && cached.users.length > 0) {
		onUpdate(cached.users);
		cacheProfileSnippetsBatch(cached.users);
	} else getCachedProfileDirectory().then((snippets) => {
		if (cancelled || snippets.length === 0) return;
		const hydrated = snippets.map(snippetToUser);
		if (!memoryUsersCache || memoryUsersCache.users.length === 0) memoryUsersCache = {
			users: hydrated,
			fetchedAt: 0
		};
		onUpdate(hydrated);
	}).catch(() => {});
	const isOffline = typeof navigator !== "undefined" && navigator.onLine === false;
	const isCacheFresh = Boolean(cached && cached.users.length > 0 && Date.now() - cached.fetchedAt < REAL_USERS_CACHE_TTL_MS);
	if (isOffline || !forceRefresh && (isCacheFresh || isFirestoreQuotaExceeded())) return () => {
		cancelled = true;
	};
	const q = query(collection(db, "users"), limit(maxUsers));
	getDocs(q).then((snapshot) => {
		if (cancelled) return;
		clearFirestoreQuotaExceeded();
		const parsed = [];
		snapshot.forEach((docSnap) => {
			const user = mapFirestoreDocToUser(docSnap.id, docSnap.data());
			if (user) parsed.push(user);
		});
		parsed.sort((a, b) => a.displayName.localeCompare(b.displayName));
		writeCachedRealUsers(parsed);
		cacheProfileSnippetsBatch(parsed);
		onUpdate(parsed);
	}).catch((err) => {
		if (cancelled) return;
		if (isFirestoreQuotaExceededError(err)) {
			notifyFirestoreQuotaExceeded();
			console.warn("Firestore quota exceeded fetching user directory; keeping cached users.");
			return;
		}
		onError?.(err);
	});
	return () => {
		cancelled = true;
	};
}
/**
* Fetch and filter real users across Firestore by name, @username, or AM_ unique ID.
* Supports single-character (1+) queries seamlessly and merges with live cached users.
*/
async function searchAllRealUsers(rawQuery, options) {
	const term = rawQuery.trim().toLowerCase().replace(/^@/, "");
	const excludeUid = options?.excludeUid || auth.currentUser?.uid || "";
	const maxResults = options?.maxResults || 100;
	let cached = options?.cachedUsers || readCachedRealUsers()?.users || [];
	if (cached.length === 0) {
		const swSnippets = await getCachedProfileDirectory().catch(() => []);
		if (swSnippets.length > 0) cached = swSnippets.map(snippetToUser);
	}
	const matchesTerm = (u) => {
		if (!term) return true;
		return u.displayName.toLowerCase().includes(term) || u.username.toLowerCase().includes(term) || u.uniqueId.toLowerCase().includes(term) || u.id.toLowerCase().includes(term);
	};
	const byId = /* @__PURE__ */ new Map();
	cached.forEach((u) => {
		if (u.id && u.id !== excludeUid && matchesTerm(u)) byId.set(u.id, u);
	});
	if (!(typeof navigator !== "undefined" && navigator.onLine === false) && auth.currentUser?.uid && !isFirestoreQuotaExceeded()) try {
		const usersRef = collection(db, "users");
		const handleSearchErr = (err) => {
			if (isFirestoreQuotaExceededError(err)) notifyFirestoreQuotaExceeded();
			return null;
		};
		if (term.length >= 1) {
			const end = `${term}\uf8ff`;
			(await Promise.all([
				getDocs(query(usersRef, where("displayNameLower", ">=", term), where("displayNameLower", "<=", end), limit(30))).catch(handleSearchErr),
				getDocs(query(usersRef, where("usernameLower", ">=", term), where("usernameLower", "<=", end), limit(30))).catch(handleSearchErr),
				getDocs(query(usersRef, where("uniqueIdLower", ">=", term), where("uniqueIdLower", "<=", end), limit(30))).catch(handleSearchErr)
			])).forEach((snap) => {
				snap?.forEach((d) => {
					if (d.id === excludeUid) return;
					const user = mapFirestoreDocToUser(d.id, d.data());
					if (user) byId.set(user.id, user);
				});
			});
		}
		if (!isFirestoreQuotaExceeded() && (term && byId.size < 10 || !term && byId.size === 0)) (await getDocs(query(usersRef, limit(60))).catch(handleSearchErr))?.forEach((d) => {
			if (d.id === excludeUid) return;
			const user = mapFirestoreDocToUser(d.id, d.data());
			if (user && matchesTerm(user)) byId.set(user.id, user);
		});
	} catch (err) {
		if (isFirestoreQuotaExceededError(err)) notifyFirestoreQuotaExceeded();
		console.warn("Firestore user directory search warning:", err);
	}
	const results = Array.from(byId.values());
	if (term) results.sort((a, b) => {
		const aStarts = a.displayName.toLowerCase().startsWith(term) || a.username.toLowerCase().startsWith(term) || a.uniqueId.toLowerCase().startsWith(term);
		const bStarts = b.displayName.toLowerCase().startsWith(term) || b.username.toLowerCase().startsWith(term) || b.uniqueId.toLowerCase().startsWith(term);
		if (aStarts && !bStarts) return -1;
		if (!aStarts && bStarts) return 1;
		return a.displayName.localeCompare(b.displayName);
	});
	else results.sort((a, b) => a.displayName.localeCompare(b.displayName));
	return results.slice(0, maxResults);
}
function subscribeToMyFollowEdges(myUid, onUpdate) {
	if (!myUid || !auth.currentUser?.uid) {
		onUpdate({
			followingIds: [],
			followerIds: []
		});
		return () => {};
	}
	let followingIds = [];
	let followerIds = [];
	const emit = () => {
		onUpdate({
			followingIds: Array.from(new Set(followingIds)),
			followerIds: Array.from(new Set(followerIds))
		});
	};
	const qFollowing = query(collection(db, "userFollows"), where("followerId", "==", myUid), limit(500));
	const qFollowers = query(collection(db, "userFollows"), where("targetId", "==", myUid), limit(500));
	const unsub1 = onSnapshot(qFollowing, (snap) => {
		followingIds = snap.docs.map((d) => String(d.data().targetId || "")).filter(Boolean);
		emit();
	}, (err) => {
		if (isFirestoreQuotaExceededError(err)) notifyFirestoreQuotaExceeded();
		console.warn("Follow edges (following) listener error:", err);
	});
	const unsub2 = onSnapshot(qFollowers, (snap) => {
		followerIds = snap.docs.map((d) => String(d.data().followerId || "")).filter(Boolean);
		emit();
	}, (err) => {
		if (isFirestoreQuotaExceededError(err)) notifyFirestoreQuotaExceeded();
		console.warn("Follow edges (followers) listener error:", err);
	});
	return () => {
		unsub1();
		unsub2();
	};
}
async function fetchUserFollowCounts(targetUid) {
	if (!targetUid || !auth.currentUser?.uid) return {
		followersCount: 0,
		followingCount: 0
	};
	try {
		const [followersSnap, followingSnap] = await Promise.all([getDocs(query(collection(db, "userFollows"), where("targetId", "==", targetUid), limit(500))), getDocs(query(collection(db, "userFollows"), where("followerId", "==", targetUid), limit(500)))]);
		return {
			followersCount: followersSnap.size,
			followingCount: followingSnap.size
		};
	} catch {
		return {
			followersCount: 0,
			followingCount: 0
		};
	}
}
async function setUserFollowStateFirestore(params) {
	const myUid = auth.currentUser?.uid;
	const targetId = params.target.id;
	if (!myUid || !targetId || myUid === targetId) return false;
	const edgeId = `${myUid}_${targetId}`;
	const path = `userFollows/${edgeId}`;
	try {
		const edgeRef = doc(db, "userFollows", edgeId);
		if (params.shouldFollow) {
			await setDoc(edgeRef, {
				followerId: myUid,
				targetId,
				followerName: String(params.me.displayName || "Alpha Mate").slice(0, 128),
				followerUsername: String(params.me.username || "user").slice(0, 64),
				followerAvatar: String(params.me.avatar || "").slice(0, 1024),
				targetName: String(params.target.displayName || "Alpha Mate").slice(0, 128),
				targetUsername: String(params.target.username || "user").slice(0, 64),
				targetAvatar: String(params.target.avatar || "").slice(0, 1024),
				createdAt: (/* @__PURE__ */ new Date()).toISOString(),
				createdAtMs: Date.now()
			});
			sendFirestoreNotification({
				recipientId: targetId,
				type: "follow",
				category: "friendRequests",
				title: params.isFollowBack ? `🤝 ${params.me.displayName} followed you back!` : `⭐ ${params.me.displayName} started following you!`,
				message: params.isFollowBack ? `You and ${params.me.displayName} are now mutual friends on Alpha Mate.` : `${params.me.displayName} (@${params.me.username}) followed your profile.`,
				senderName: params.me.displayName,
				senderAvatar: params.me.avatar,
				screen: "search"
			}).catch(() => {});
			return true;
		} else {
			await deleteDoc(edgeRef);
			return false;
		}
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
		return params.shouldFollow;
	}
}
// src/services/chatService.ts
function logAndWrapFirestoreError(error, operationType, path) {
	if (isFirestoreQuotaExceededError(error)) notifyFirestoreQuotaExceeded();
	const message = error instanceof Error ? error.message : String(error);
	if (message.toLowerCase().includes("missing or insufficient permissions") || message.includes("PERMISSION_DENIED")) {
		const errInfo = {
			error: message,
			operationType,
			path,
			authInfo: {
				userId: auth.currentUser?.uid,
				email: auth.currentUser?.email,
				emailVerified: auth.currentUser?.emailVerified,
				isAnonymous: auth.currentUser?.isAnonymous,
				tenantId: auth.currentUser?.tenantId,
				providerInfo: auth.currentUser?.providerData?.map((provider) => ({
					providerId: provider.providerId,
					email: provider.email
				})) || []
			}
		};
		console.error("Firestore Error: ", JSON.stringify(errInfo));
		throw new Error(JSON.stringify(errInfo));
	}
	throw error instanceof Error ? error : new Error(message);
}
function getFriendlyChatErrorMessage(error, fallback = "Unable to send message right now.") {
	if (!(error instanceof Error)) return fallback;
	const raw = error.message || "";
	if (raw.startsWith("{")) try {
		const parsed = JSON.parse(raw);
		if (typeof parsed?.error === "string") {
			if (parsed.error.toLowerCase().includes("missing or insufficient permissions")) return "Unable to access this chat right now. Please refresh and try again.";
			return parsed.error;
		}
	} catch {}
	if (raw.toLowerCase().includes("missing or insufficient permissions")) return "Unable to access this chat right now. Please refresh and try again.";
	return raw || fallback;
}
/** Firestore-backed chat primitives. All operations require a Firebase-authenticated user. */
var storage = getStorage();
var uid = () => {
	const value = auth.currentUser?.uid;
	if (!value) throw new Error("Please sign in with your account to use chat.");
	return value;
};
var safeChatIdSegment = (value) => value.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 58);
function buildDirectChatId(uidA, uidB) {
	return `dm_${[uidA, uidB].sort().map(safeChatIdSegment).join("_")}`;
}
function buildChatRequestId(recipientUid, senderUid) {
	return `${safeChatIdSegment(recipientUid)}_${safeChatIdSegment(senderUid)}`;
}
function getTimestampMillis(val) {
	if (typeof val === "number" && Number.isFinite(val)) return val;
	if (val && typeof val.toMillis === "function") return val.toMillis();
	if (val && typeof val.seconds === "number") return val.seconds * 1e3;
	if (typeof val === "string") {
		const parsed = Date.parse(val);
		if (!Number.isNaN(parsed)) return parsed;
	}
	return 0;
}
async function uploadPartyRoomCover(file) {
	const me = uid();
	if (!file.type.startsWith("image/")) throw new Error("Please choose an image file.");
	if (file.size > 5242880) throw new Error("Room cover must be 5 MB or smaller.");
	const path = `partyRoomCovers/${me}/${Date.now()}_${safeChatIdSegment(file.name)}`;
	const objectRef = ref(storage, path);
	await uploadBytes(objectRef, file, { contentType: file.type });
	return getDownloadURL(objectRef);
}
function mapDocToChatProfile(id, data) {
	return {
		id,
		displayName: String(data.displayName || data.name || "Alpha Mate User"),
		username: String(data.username || ""),
		uniqueId: String(data.uniqueId || ""),
		avatar: String(data.avatar || data.photoURL || ""),
		level: Number(data.level || 1),
		vipTier: Number(data.vipTier || 0),
		countryFlag: typeof data.countryFlag === "string" ? data.countryFlag : void 0,
		bio: typeof data.bio === "string" ? data.bio : void 0,
		isVerified: Boolean(data.isVerified)
	};
}
async function searchFirebaseUsers(searchTerm, excludeUserId, maxResults = 30) {
	uid();
	if (isFirestoreQuotaExceeded()) return [];
	const term = searchTerm.trim().toLowerCase().replace(/^@/, "");
	const usersRef = collection(db, "users");
	const byId = /* @__PURE__ */ new Map();
	const handleSearchErr = (err) => {
		if (isFirestoreQuotaExceededError(err)) notifyFirestoreQuotaExceeded();
		return null;
	};
	if (term.length >= 1) {
		const end = `${term}\uf8ff`;
		(await Promise.all([
			"usernameLower",
			"displayNameLower",
			"uniqueIdLower"
		].map((field) => getDocs(query(usersRef, where(field, ">=", term), where(field, "<=", end), limit(maxResults))).catch(handleSearchErr)))).forEach((snap) => snap?.docs.forEach((item) => {
			if (item.id === excludeUserId) return;
			const data = item.data();
			if (data.accountStatus === "permanently_deleted") return;
			byId.set(item.id, mapDocToChatProfile(item.id, data));
		}));
	}
	if (!isFirestoreQuotaExceeded() && (term && byId.size < 10 || !term && byId.size === 0)) (await getDocs(query(usersRef, limit(60))).catch(handleSearchErr))?.docs.forEach((item) => {
		if (item.id === excludeUserId || byId.has(item.id)) return;
		const data = item.data();
		if (data.accountStatus === "permanently_deleted") return;
		const profile = mapDocToChatProfile(item.id, data);
		if (!term || profile.displayName.toLowerCase().includes(term) || (profile.username || "").toLowerCase().includes(term) || (profile.uniqueId || "").toLowerCase().includes(term) || item.id.toLowerCase().includes(term)) byId.set(item.id, profile);
	});
	return Array.from(byId.values()).slice(0, maxResults);
}
function subscribeToMyChats(callback, onError) {
	const me = uid();
	const q = query(collection(db, "chats"), where("participantIds", "array-contains", me), limit(100));
	return onSnapshot(q, (snap) => {
		callback(snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		})).sort((a, b) => {
			return (getTimestampMillis(b.updatedAtMs) || getTimestampMillis(b.updatedAt) || getTimestampMillis(b.createdAt)) - (getTimestampMillis(a.updatedAtMs) || getTimestampMillis(a.updatedAt) || getTimestampMillis(a.createdAt));
		}));
	}, (e) => {
		if (isFirestoreQuotaExceededError(e)) notifyFirestoreQuotaExceeded();
		console.error("subscribeToMyChats error:", e);
		onError?.(e);
	});
}
function subscribeToChatMessages(chatId, callback, onError) {
	uid();
	const q = query(collection(db, "chats", chatId, "messages"), orderBy("createdAt", "asc"), limit(300));
	return onSnapshot(q, (snap) => {
		callback(snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		})).sort((a, b) => {
			return (getTimestampMillis(a.createdAt) || getTimestampMillis(a.createdAtMs)) - (getTimestampMillis(b.createdAt) || getTimestampMillis(b.createdAtMs));
		}));
	}, (e) => {
		if (isFirestoreQuotaExceededError(e)) notifyFirestoreQuotaExceeded();
		onError?.(e);
	});
}
function subscribeToMyChatRequests(callback, onError) {
	const me = uid();
	const q = query(collection(db, "chatRequests"), where("recipientId", "==", me), limit(100));
	return onSnapshot(q, (snap) => {
		callback(snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		})).filter((item) => item.status === "pending").sort((a, b) => {
			return (getTimestampMillis(b.updatedAtMs) || getTimestampMillis(b.updatedAt) || getTimestampMillis(b.createdAtMs) || getTimestampMillis(b.createdAt)) - (getTimestampMillis(a.updatedAtMs) || getTimestampMillis(a.updatedAt) || getTimestampMillis(a.createdAtMs) || getTimestampMillis(a.createdAt));
		}));
	}, (e) => {
		if (isFirestoreQuotaExceededError(e)) notifyFirestoreQuotaExceeded();
		console.error("subscribeToMyChatRequests error:", e);
		onError?.(e);
	});
}
function subscribeToMySentChatRequests(callback, onError) {
	const me = uid();
	const q = query(collection(db, "chatRequests"), where("senderId", "==", me), limit(100));
	return onSnapshot(q, (snap) => {
		callback(snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		})).filter((item) => item.status === "pending").sort((a, b) => {
			return (getTimestampMillis(b.updatedAtMs) || getTimestampMillis(b.updatedAt) || getTimestampMillis(b.createdAtMs) || getTimestampMillis(b.createdAt)) - (getTimestampMillis(a.updatedAtMs) || getTimestampMillis(a.updatedAt) || getTimestampMillis(a.createdAtMs) || getTimestampMillis(a.createdAt));
		}));
	}, (e) => {
		if (isFirestoreQuotaExceededError(e)) notifyFirestoreQuotaExceeded();
		console.error("subscribeToMySentChatRequests error:", e);
		onError?.(e);
	});
}
/**
* Hide a conversation only for the currently signed-in user.
* Messages remain available to the other participant; the thread is hidden from this user's inbox.
* When a new message arrives, the sender can restore visibility by clearing hiddenFor in sendChatMessage.
*/
async function removeConversationForMe(chatId) {
	const me = uid();
	if (!chatId || chatId === "alphamate_gemini_assistant") throw new Error("This conversation cannot be removed.");
	const clearedAtMs = Date.now();
	await updateDoc(doc(db, "chats", chatId), {
		hiddenFor: arrayUnion(me),
		[`unreadBy.${me}`]: 0,
		[`clearedAtBy.${me}`]: clearedAtMs,
		[`lastHiddenAtBy.${me}`]: clearedAtMs
	});
}
async function markChatAsRead(chatId) {
	const me = uid();
	await updateDoc(doc(db, "chats", chatId), { [`unreadBy.${me}`]: 0 }).catch(() => {});
}
/**
* Send or update a 1:1 pending Chat Request.
* Until the recipient approves, messages stay in `chatRequests/{recipient}_{sender}` (the recipient's Requests inbox).
*/
async function sendChatRequest(recipient, messageText, senderProfile, mediaUrl, mediaType) {
	const me = uid();
	const trimmed = messageText.trim().slice(0, 4e3);
	if (!trimmed && !mediaUrl) throw new Error("Write a message first.");
	if (!recipient.id || recipient.id === me) throw new Error("You cannot message yourself.");
	const displayText = trimmed || (mediaType === "image" ? "Photo" : mediaType === "video" ? "Video" : mediaType === "audio" ? "Voice message" : "Attachment");
	const requestId = buildChatRequestId(recipient.id, me);
	const requestRef = doc(db, "chatRequests", requestId);
	const nowMs = Date.now();
	try {
		const existingSnap = await getDoc(requestRef);
		const existingData = existingSnap.exists() ? existingSnap.data() : null;
		if (existingData?.status === "blocked") throw new Error("This user is not accepting messages from your account.");
		const previousPending = existingData?.status === "pending" && Array.isArray(existingData.pendingMessages) ? existingData.pendingMessages : existingData?.status === "pending" && typeof existingData.firstMessage === "string" && existingData.firstMessage ? [{
			id: `req_initial_${existingData.createdAtMs || nowMs - 1e3}`,
			senderId: me,
			text: existingData.firstMessage,
			mediaUrl: null,
			mediaType: null,
			createdAtMs: Number(existingData.createdAtMs || nowMs - 1e3)
		}] : [];
		const nextMsg = {
			id: `req_${nowMs}_${Math.random().toString(36).slice(2, 6)}`,
			senderId: me,
			text: displayText,
			mediaUrl: mediaUrl || null,
			mediaType: mediaType || null,
			createdAtMs: nowMs
		};
		const pendingMessages = [...previousPending, nextMsg].slice(-20);
		const firstMessage = pendingMessages[0]?.text || displayText;
		const payload = {
			senderId: me,
			recipientId: recipient.id,
			sender: {
				id: me,
				displayName: (senderProfile?.displayName || auth.currentUser?.displayName || "Alpha Mate User").slice(0, 120),
				username: (senderProfile?.username || "").slice(0, 64),
				uniqueId: (senderProfile?.uniqueId || "").slice(0, 64),
				avatar: (senderProfile?.avatar || auth.currentUser?.photoURL || "").slice(0, 1024)
			},
			recipient: {
				id: recipient.id,
				displayName: (recipient.displayName || "Alpha Mate User").slice(0, 120),
				username: (recipient.username || "").slice(0, 64),
				uniqueId: (recipient.uniqueId || "").slice(0, 64),
				avatar: (recipient.avatar || "").slice(0, 1024)
			},
			firstMessage: firstMessage.slice(0, 4e3),
			lastMessage: displayText.slice(0, 4e3),
			pendingMessages,
			status: "pending",
			createdAt: existingData?.status === "pending" && existingData.createdAt ? existingData.createdAt : serverTimestamp(),
			createdAtMs: existingData?.status === "pending" && typeof existingData.createdAtMs === "number" ? existingData.createdAtMs : nowMs,
			updatedAt: serverTimestamp(),
			updatedAtMs: nowMs
		};
		await setDoc(requestRef, payload);
		return {
			requestId,
			pendingMessages
		};
	} catch (error) {
		logAndWrapFirestoreError(error, "write", `chatRequests/${requestId}`);
	}
}
async function acceptChatRequest(requestId) {
	const me = uid();
	const requestRef = doc(db, "chatRequests", requestId);
	try {
		const snap = await getDoc(requestRef);
		if (!snap.exists() || snap.data().recipientId !== me || snap.data().status !== "pending") throw new Error("This request is no longer available.");
		const data = snap.data();
		const participants = [data.senderId, data.recipientId].sort();
		const chatId = buildDirectChatId(data.senderId, data.recipientId);
		const chatRef = doc(db, "chats", chatId);
		const existingChatSnap = await getDoc(chatRef);
		const nowMs = Date.now();
		const rawPending = Array.isArray(data.pendingMessages) && data.pendingMessages.length > 0 ? data.pendingMessages : [{
			id: `req_initial_${nowMs}`,
			senderId: data.senderId,
			text: String(data.firstMessage || "Hello!").slice(0, 4e3),
			mediaUrl: null,
			mediaType: null,
			createdAtMs: Number(data.createdAtMs || nowMs)
		}];
		const latestMessageText = String(rawPending[rawPending.length - 1]?.text || data.lastMessage || data.firstMessage || "Connected on Alpha Mate").slice(0, 4e3);
		const participantProfiles = {
			[data.senderId]: {
				id: data.senderId,
				displayName: data.sender?.displayName || "Alpha Mate User",
				username: data.sender?.username || "",
				uniqueId: data.sender?.uniqueId || "",
				avatar: data.sender?.avatar || ""
			},
			[data.recipientId]: {
				id: data.recipientId,
				displayName: data.recipient?.displayName || auth.currentUser?.displayName || "Alpha Mate User",
				username: data.recipient?.username || "",
				uniqueId: data.recipient?.uniqueId || "",
				avatar: data.recipient?.avatar || auth.currentUser?.photoURL || ""
			}
		};
		const batch = writeBatch(db);
		if (existingChatSnap.exists()) batch.update(chatRef, {
			participantProfiles,
			lastMessage: latestMessageText,
			lastSenderId: data.senderId,
			updatedAt: serverTimestamp(),
			updatedAtMs: nowMs,
			[`unreadBy.${me}`]: 0
		});
		else batch.set(chatRef, {
			type: "direct",
			participantIds: participants,
			participantProfiles,
			createdAt: serverTimestamp(),
			updatedAt: serverTimestamp(),
			updatedAtMs: nowMs,
			lastMessage: latestMessageText,
			lastSenderId: data.senderId,
			unreadBy: {
				[me]: 0,
				[data.senderId]: 0
			}
		});
		rawPending.slice(0, 20).forEach((item, index) => {
			batch.set(doc(collection(db, "chats", chatId, "messages")), {
				senderId: data.senderId,
				text: String(item.text || data.firstMessage || "Message").slice(0, 4e3),
				mediaUrl: item.mediaUrl || null,
				mediaType: item.mediaType || null,
				fromAcceptedRequestId: requestId,
				createdAt: serverTimestamp(),
				createdAtMs: Number(item.createdAtMs || nowMs + index),
				readBy: [data.senderId, me],
				deliveredTo: [me],
				deletedFor: [],
				edited: false
			});
		});
		batch.update(requestRef, {
			status: "accepted",
			chatId,
			updatedAt: serverTimestamp(),
			updatedAtMs: nowMs
		});
		await batch.commit();
		return chatId;
	} catch (error) {
		logAndWrapFirestoreError(error, "write", `chatRequests/${requestId}`);
	}
}
async function rejectOrBlockChatRequest(requestId, block = false) {
	const me = uid();
	const requestRef = doc(db, "chatRequests", requestId);
	try {
		const snap = await getDoc(requestRef);
		if (!snap.exists() || snap.data().recipientId !== me) throw new Error("Request not found.");
		const batch = writeBatch(db);
		batch.update(requestRef, {
			status: block ? "blocked" : "rejected",
			updatedAt: serverTimestamp(),
			updatedAtMs: Date.now()
		});
		if (block) batch.set(doc(db, "users", me, "blockedUsers", snap.data().senderId), {
			userId: snap.data().senderId,
			createdAt: serverTimestamp()
		});
		await batch.commit();
	} catch (error) {
		logAndWrapFirestoreError(error, "update", `chatRequests/${requestId}`);
	}
}
async function createGroupChat(name, members) {
	const me = uid();
	if (!name.trim() || !members.length) throw new Error("A group name and at least one member are required.");
	const unique = Array.from(new Map([{
		id: me,
		displayName: auth.currentUser?.displayName || "Alpha Mate User",
		avatar: auth.currentUser?.photoURL || ""
	}, ...members].map((m) => [m.id, {
		id: m.id,
		displayName: m.displayName || "Alpha Mate User",
		username: m.username || "",
		avatar: m.avatar || ""
	}])).values());
	const chatRef = doc(collection(db, "chats"));
	const batch = writeBatch(db);
	const nowMs = Date.now();
	batch.set(chatRef, {
		type: "group",
		groupName: name.trim().slice(0, 60),
		ownerId: me,
		participantIds: unique.map((m) => m.id),
		participantProfiles: Object.fromEntries(unique.map((m) => [m.id, m])),
		memberStatus: Object.fromEntries(unique.map((m) => [m.id, m.id === me ? "joined" : "invited"])),
		createdAt: serverTimestamp(),
		updatedAt: serverTimestamp(),
		updatedAtMs: nowMs,
		lastMessage: "Group invitation sent"
	});
	unique.filter((m) => m.id !== me).forEach((member) => batch.set(doc(db, "groupInvites", `${chatRef.id}_${safeChatIdSegment(member.id)}`), {
		chatId: chatRef.id,
		groupName: name.trim().slice(0, 60),
		inviterId: me,
		inviteeId: member.id,
		status: "pending",
		createdAt: serverTimestamp()
	}));
	try {
		await batch.commit();
		return chatRef.id;
	} catch (error) {
		logAndWrapFirestoreError(error, "create", `chats/${chatRef.id}`);
	}
}
function subscribeToMyGroupInvites(callback, onError) {
	const me = uid();
	const q = query(collection(db, "groupInvites"), where("inviteeId", "==", me), limit(100));
	return onSnapshot(q, (snap) => {
		callback(snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		})).filter((item) => item.status === "pending").sort((a, b) => getTimestampMillis(b.createdAt) - getTimestampMillis(a.createdAt)));
	}, (e) => {
		if (isFirestoreQuotaExceededError(e)) notifyFirestoreQuotaExceeded();
		console.error("subscribeToMyGroupInvites error:", e);
		onError?.(e);
	});
}
async function respondToGroupInvite(chatId, accept) {
	const me = uid();
	const batch = writeBatch(db);
	batch.update(doc(db, "groupInvites", `${chatId}_${safeChatIdSegment(me)}`), {
		status: accept ? "accepted" : "declined",
		respondedAt: serverTimestamp()
	});
	batch.update(doc(db, "chats", chatId), {
		[`memberStatus.${me}`]: accept ? "joined" : "declined",
		updatedAt: serverTimestamp(),
		updatedAtMs: Date.now()
	});
	try {
		await batch.commit();
	} catch (error) {
		logAndWrapFirestoreError(error, "update", `chats/${chatId}`);
	}
}
async function sendChatMessage(chatId, payload, otherParticipantIds = []) {
	const me = uid();
	if (!payload.text?.trim() && !payload.mediaUrl && !payload.linkUrl) throw new Error("Message is empty.");
	const chatRef = doc(db, "chats", chatId);
	const msgRef = doc(collection(db, "chats", chatId, "messages"));
	const text = (payload.text || "").trim().slice(0, 4e3);
	const nowMs = Date.now();
	const batch = writeBatch(db);
	batch.set(msgRef, {
		senderId: me,
		text,
		mediaUrl: payload.mediaUrl || null,
		mediaType: payload.mediaType || null,
		linkUrl: payload.linkUrl || null,
		replyTo: payload.replyTo || null,
		createdAt: serverTimestamp(),
		createdAtMs: nowMs,
		readBy: [me],
		deliveredTo: [],
		deletedFor: [],
		edited: false
	});
	const chatUpdate = {
		lastMessage: text || payload.mediaType || "Attachment",
		lastSenderId: me,
		updatedAt: serverTimestamp(),
		updatedAtMs: nowMs,
		hiddenFor: arrayRemove(me, ...otherParticipantIds.filter((id) => id && id !== me))
	};
	otherParticipantIds.forEach((otherId) => {
		if (otherId && otherId !== me) chatUpdate[`unreadBy.${otherId}`] = increment(1);
	});
	batch.update(chatRef, chatUpdate);
	try {
		await batch.commit();
		return msgRef.id;
	} catch (error) {
		logAndWrapFirestoreError(error, "write", `chats/${chatId}/messages/${msgRef.id}`);
	}
}
async function uploadChatMedia(chatId, file) {
	uid();
	const max = file.type.startsWith("video/") ? 52428800 : 20971520;
	if (file.size > max) throw new Error(`File is too large. Maximum ${max / 1024 / 1024} MB.`);
	const path = `chatMedia/${safeChatIdSegment(chatId)}/${uid()}/${Date.now()}_${safeChatIdSegment(file.name)}`;
	const objectRef = ref(storage, path);
	await uploadBytes(objectRef, file, { contentType: file.type });
	return getDownloadURL(objectRef);
}
async function markChatMessageRead(chatId, messageId) {
	const me = uid();
	await updateDoc(doc(db, "chats", chatId, "messages", messageId), { readBy: arrayUnion(me) });
}
async function editChatMessage(chatId, messageId, text) {
	const me = uid();
	const messageRef = doc(db, "chats", chatId, "messages", messageId);
	const snap = await getDoc(messageRef);
	if (!snap.exists() || snap.data().senderId !== me) throw new Error("Only your own messages can be edited.");
	await updateDoc(messageRef, {
		text: text.trim().slice(0, 4e3),
		edited: true,
		editedAt: serverTimestamp()
	});
}
async function deleteChatMessage(chatId, messageId, everyone = false) {
	const me = uid();
	const messageRef = doc(db, "chats", chatId, "messages", messageId);
	const snap = await getDoc(messageRef);
	if (!snap.exists()) return;
	if (everyone) {
		if (snap.data().senderId !== me) throw new Error("Only the sender can delete for everyone.");
		await updateDoc(messageRef, {
			text: "",
			mediaUrl: null,
			linkUrl: null,
			deletedForEveryone: true,
			deletedAt: serverTimestamp()
		});
	} else await updateDoc(messageRef, { deletedFor: arrayUnion(me) });
}
async function setChatPresence(isOnline) {
	if (isFirestoreQuotaExceeded()) return;
	const me = uid();
	try {
		await setDoc(doc(db, "presence", me), {
			userId: me,
			online: isOnline,
			lastSeen: serverTimestamp()
		}, { merge: true });
	} catch (err) {
		if (isFirestoreQuotaExceededError(err)) {
			notifyFirestoreQuotaExceeded();
			return;
		}
		throw err;
	}
}
var CHAT_CLEARED_AT_KEY = "alphamate_chat_cleared_at_v1";
var CHAT_BAN_MAP_KEY = "alphamate_chat_ban_map_v1";
var BAN_DURATION_24H_MS = 864e5;
function readJsonStorage(key, fallback) {
	try {
		const raw = window.localStorage.getItem(key);
		if (!raw) return fallback;
		return JSON.parse(raw);
	} catch {
		return fallback;
	}
}
function writeJsonStorage(key, value) {
	try {
		window.localStorage.setItem(key, JSON.stringify(value));
	} catch {}
}
function getLocalChatClearedAt(chatId, userId) {
	const map = readJsonStorage(CHAT_CLEARED_AT_KEY, {});
	return Number(map[`${userId}_${chatId}`] || 0);
}
async function clearChatForMe(chatId, userId) {
	const me = auth.currentUser?.uid || userId;
	const clearedAtMs = Date.now();
	if (me) {
		const map = readJsonStorage(CHAT_CLEARED_AT_KEY, {});
		map[`${me}_${chatId}`] = clearedAtMs;
		writeJsonStorage(CHAT_CLEARED_AT_KEY, map);
	}
	if (auth.currentUser?.uid && chatId && !chatId.startsWith("local_")) await updateDoc(doc(db, "chats", chatId), { [`clearedAtBy.${auth.currentUser.uid}`]: clearedAtMs }).catch(() => {});
	return clearedAtMs;
}
var INAPPROPRIATE_VIDEO_PATTERN = /\b(nsfw|porn|xxx|nude|nudity|naked|sex|explicit|adult[\s_-]*only|gore|behead|violence|abuse|hentai|erotic)\b/i;
function detectInappropriateVideoContent(fileName, caption = "") {
	const combined = `${fileName || ""} ${caption || ""}`.toLowerCase();
	return INAPPROPRIATE_VIDEO_PATTERN.test(combined);
}
function getMessagingBanRecord(userId) {
	if (!userId) return null;
	const map = readJsonStorage(CHAT_BAN_MAP_KEY, {});
	const rec = map[userId];
	if (!rec || !rec.bannedUntilMs) return null;
	if (rec.bannedUntilMs <= Date.now()) {
		delete map[userId];
		writeJsonStorage(CHAT_BAN_MAP_KEY, map);
		return null;
	}
	return rec;
}
async function applyAutomatic24HourBan(userId, reason) {
	const now = Date.now();
	const record = {
		userId,
		bannedUntilMs: now + BAN_DURATION_24H_MS,
		reason,
		createdAtMs: now
	};
	const map = readJsonStorage(CHAT_BAN_MAP_KEY, {});
	map[userId] = record;
	writeJsonStorage(CHAT_BAN_MAP_KEY, map);
	if (auth.currentUser?.uid) {
		const reportId = `mod_${now}_${Math.random().toString(36).slice(2, 7)}`;
		await setDoc(doc(db, "videoModerationReports", reportId), {
			id: reportId,
			reporterId: auth.currentUser.uid,
			offenderUserId: userId,
			reason: reason.slice(0, 300),
			banHours: 24,
			banExpiresAtMs: record.bannedUntilMs,
			autoEnforced: true,
			createdAt: serverTimestamp(),
			createdAtMs: now
		}).catch(() => {});
	}
	return record;
}
async function reportInappropriateChatVideo(params) {
	const now = Date.now();
	const banExpiresAtMs = now + BAN_DURATION_24H_MS;
	const record = {
		userId: params.offenderUserId,
		bannedUntilMs: banExpiresAtMs,
		reason: params.reason,
		createdAtMs: now
	};
	const map = readJsonStorage(CHAT_BAN_MAP_KEY, {});
	map[params.offenderUserId] = record;
	writeJsonStorage(CHAT_BAN_MAP_KEY, map);
	if (auth.currentUser?.uid) {
		const reportId = `vidmod_${now}_${Math.random().toString(36).slice(2, 7)}`;
		await setDoc(doc(db, "videoModerationReports", reportId), {
			id: reportId,
			reporterId: auth.currentUser.uid,
			chatId: params.chatId || "",
			messageId: params.messageId || "",
			offenderUserId: params.offenderUserId,
			offenderName: params.offenderName.slice(0, 120),
			videoUrl: (params.videoUrl || "").slice(0, 1200),
			reason: params.reason.slice(0, 300),
			banHours: 24,
			banExpiresAtMs,
			autoEnforced: true,
			createdAt: serverTimestamp(),
			createdAtMs: now
		}).catch(() => {});
		if (params.chatId && params.messageId) {
			const isOwnMessage = params.offenderUserId === auth.currentUser.uid;
			await deleteChatMessage(params.chatId, params.messageId, isOwnMessage).catch(() => {});
		}
	}
	return record;
}
// src/services/emailOtpService.ts
function getOrderedBackendEndpoints(subPath) {
	const railwayBase = p2pStreamingEngine.getResolvedBackendApiBase().replace(/\/$/, "");
	const candidates = typeof window !== "undefined" && !Capacitor.isNativePlatform() && (window.location.hostname.endsWith(".run.app") || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") ? [subPath, `${railwayBase}${subPath}`] : [`${railwayBase}${subPath}`];
	return Array.from(new Set(candidates));
}
function shouldTryNextBackendOrCloudFunction(status, data) {
	if (status === 404 || status === 502 || status === 504) return true;
	if (status === 503 && data?.code === "EMAIL_OTP_NOT_CONFIGURED") return true;
	if (status === 503 && data?.code === "FIREBASE_SERVICE_ACCOUNT_REQUIRED") return true;
	return false;
}
function formatCallableError(err, fallbackMessage) {
	const code = String(err?.code || "");
	const msg = String(err?.message || "").trim();
	if (code === "functions/unauthenticated") return "Please sign in first to verify your email address.";
	if (code.includes("not-found") || code.includes("unavailable") || code.includes("internal") || msg.toLowerCase().includes("cors") || msg.toLowerCase().includes("failed to fetch")) return fallbackMessage;
	if (msg && msg !== "INTERNAL") return msg;
	return fallbackMessage;
}
async function postJsonToEndpoint(url, headers, body) {
	if (Capacitor.isNativePlatform()) try {
		const nativeRes = await CapacitorHttp.post({
			url,
			headers,
			data: body,
			connectTimeout: 15e3,
			readTimeout: 15e3
		});
		let parsedData = null;
		if (nativeRes.data && typeof nativeRes.data === "object") parsedData = nativeRes.data;
		else if (typeof nativeRes.data === "string" && nativeRes.data.trim().startsWith("{")) parsedData = JSON.parse(nativeRes.data);
		return {
			status: Number(nativeRes.status || 0),
			data: parsedData
		};
	} catch {}
	const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
	const timer = controller ? setTimeout(() => controller.abort(), 15e3) : null;
	try {
		const res = await fetch(url, {
			method: "POST",
			headers,
			body: JSON.stringify(body),
			...controller ? { signal: controller.signal } : {}
		});
		if (!(res.headers.get("content-type") || "").includes("application/json")) return {
			status: res.status,
			data: null
		};
		const data = await res.json().catch(() => null);
		return {
			status: res.status,
			data: data && typeof data === "object" ? data : null
		};
	} finally {
		if (timer) clearTimeout(timer);
	}
}
async function callBackendOtpEndpoint(params) {
	let authHeader;
	if (params.requireAuth) {
		const activeFbUser = auth.currentUser;
		if (!activeFbUser) return {
			handled: true,
			data: {
				success: false,
				code: "UNAUTHENTICATED",
				error: "Please sign in first to verify your email address."
			}
		};
		try {
			authHeader = `Bearer ${await activeFbUser.getIdToken(true)}`;
		} catch {
			return {
				handled: true,
				data: {
					success: false,
					code: "UNAUTHENTICATED",
					error: "Session token could not be refreshed. Please sign in again."
				}
			};
		}
	}
	let lastUnconfiguredError;
	let lastTransportError;
	const endpoints = getOrderedBackendEndpoints(params.subPath);
	for (const url of endpoints) try {
		const headers = {
			"Content-Type": "application/json",
			Accept: "application/json"
		};
		if (authHeader) headers.Authorization = authHeader;
		const { status, data } = await postJsonToEndpoint(url, headers, params.body);
		if (!data) {
			if (status > 0) lastTransportError = `OTP server returned HTTP ${status}. Please try again.`;
			continue;
		}
		if (shouldTryNextBackendOrCloudFunction(status, data)) {
			if (typeof data.error === "string" && data.error.trim()) {
				if (data.code === "EMAIL_OTP_NOT_CONFIGURED" || data.code === "FIREBASE_SERVICE_ACCOUNT_REQUIRED") lastUnconfiguredError = data.error;
				else lastTransportError = data.error;
			}
			continue;
		}
		return {
			handled: true,
			data
		};
	} catch (err) {
		const msg = String(err?.message || "").trim();
		lastTransportError = err?.name === "AbortError" ? "OTP server request timed out. Please check your internet connection and try again." : msg ? `Unable to reach Email OTP server (${msg}).` : "Unable to reach Email OTP server. Please check your internet connection.";
	}
	return {
		handled: false,
		data: null,
		lastUnconfiguredError,
		lastTransportError
	};
}
/**
* Sends a 6-digit Email OTP via the Alpha Mate Railway/Express backend (`/api/auth/signup-otp/send` or
* `/api/account/deletion-otp/send`), with automatic fallback to Firebase Cloud Functions (`sendEmailOtp`).
* Uses verified sender `Alpha Mate <no-reply@alphamate.app>` and server secret `RESEND_API_KEY`.
*/
async function requestAuthenticatedEmailOtp(params) {
	const backendAttempt = await callBackendOtpEndpoint({
		subPath: params.purpose === "account_deletion" ? "/api/account/deletion-otp/send" : "/api/auth/signup-otp/send",
		body: {
			email: params.email,
			displayName: params.displayName
		},
		requireAuth: true
	});
	if (backendAttempt.handled && backendAttempt.data) return backendAttempt.data;
	try {
		return (await httpsCallable(functions, "sendEmailOtp")({
			purpose: params.purpose,
			email: params.email,
			displayName: params.displayName
		})).data;
	} catch (err) {
		return {
			success: false,
			code: backendAttempt.lastTransportError ? "OTP_NETWORK_ERROR" : "EMAIL_OTP_NOT_CONFIGURED",
			error: formatCallableError(err, backendAttempt.lastUnconfiguredError || backendAttempt.lastTransportError || "Email OTP backend is awaiting RESEND_API_KEY configuration on Railway (api.alphamate.app) or AI Studio Secrets.")
		};
	}
}
/**
* Validates a 6-digit Email OTP server-side via Railway/Express backend or Cloud Functions (`verifyEmailOtp`).
*/
async function confirmAuthenticatedEmailOtp(params) {
	const backendAttempt = await callBackendOtpEndpoint({
		subPath: params.purpose === "account_deletion" ? "/api/account/deletion-otp/verify" : "/api/auth/signup-otp/verify",
		body: {
			challengeToken: params.challengeToken,
			otp: params.otp
		},
		requireAuth: true
	});
	if (backendAttempt.handled && backendAttempt.data) return backendAttempt.data;
	try {
		return (await httpsCallable(functions, "verifyEmailOtp")({
			purpose: params.purpose,
			challengeToken: params.challengeToken,
			otp: params.otp
		})).data;
	} catch (err) {
		return {
			success: false,
			error: formatCallableError(err, "Unable to verify OTP code right now. Please try again.")
		};
	}
}
/**
* Sends a 6-digit Login OTP to an existing Alpha Mate email account via Railway/Express (`/api/auth/login-otp/send`)
* or Cloud Functions (`sendLoginEmailOtp`).
*/
async function requestLoginEmailOtp(email) {
	const cleanEmail = email.trim().toLowerCase();
	const backendAttempt = await callBackendOtpEndpoint({
		subPath: "/api/auth/login-otp/send",
		body: { email: cleanEmail },
		requireAuth: false
	});
	if (backendAttempt.handled && backendAttempt.data) return backendAttempt.data;
	try {
		return (await httpsCallable(functions, "sendLoginEmailOtp")({ email: cleanEmail })).data;
	} catch (err) {
		return {
			success: false,
			code: backendAttempt.lastTransportError ? "OTP_NETWORK_ERROR" : "EMAIL_OTP_NOT_CONFIGURED",
			error: formatCallableError(err, backendAttempt.lastUnconfiguredError || backendAttempt.lastTransportError || "Login Email OTP backend is awaiting RESEND_API_KEY configuration on Railway (api.alphamate.app) or AI Studio Secrets.")
		};
	}
}
/**
* Verifies a 6-digit Login OTP server-side via Railway/Express (`/api/auth/login-otp/verify`)
* or Cloud Functions (`verifyLoginEmailOtp`) and returns a Firebase Auth customToken.
*/
async function confirmLoginEmailOtp(params) {
	const cleanEmail = params.email.trim().toLowerCase();
	const cleanOtp = params.otp.replace(/\D/g, "").slice(0, 6);
	const backendAttempt = await callBackendOtpEndpoint({
		subPath: "/api/auth/login-otp/verify",
		body: {
			email: cleanEmail,
			challengeToken: params.challengeToken.trim(),
			otp: cleanOtp
		},
		requireAuth: false
	});
	if (backendAttempt.handled && backendAttempt.data) return backendAttempt.data;
	try {
		return (await httpsCallable(functions, "verifyLoginEmailOtp")({
			email: cleanEmail,
			challengeToken: params.challengeToken.trim(),
			otp: cleanOtp
		})).data;
	} catch (err) {
		return {
			success: false,
			error: formatCallableError(err, backendAttempt.lastUnconfiguredError || "Unable to verify sign-in OTP code. Please try again.")
		};
	}
}
/**
* Step 1 of Email Sign-Up: Send 6-digit OTP to the email address before password creation.
*/
async function requestPreSignupEmailOtp(email) {
	const cleanEmail = email.trim().toLowerCase();
	const backendAttempt = await callBackendOtpEndpoint({
		subPath: "/api/auth/pre-signup-otp/send",
		body: { email: cleanEmail },
		requireAuth: false
	});
	if (backendAttempt.handled && backendAttempt.data) return backendAttempt.data;
	try {
		return (await httpsCallable(functions, "sendPreSignupEmailOtp")({ email: cleanEmail })).data;
	} catch (err) {
		return {
			success: false,
			code: backendAttempt.lastTransportError ? "OTP_NETWORK_ERROR" : "EMAIL_OTP_NOT_CONFIGURED",
			error: formatCallableError(err, backendAttempt.lastUnconfiguredError || backendAttempt.lastTransportError || "Sign-Up Email OTP backend is awaiting RESEND_API_KEY configuration on Railway (api.alphamate.app) or AI Studio Secrets.")
		};
	}
}
/**
* Step 2 of Email Sign-Up: Verify 6-digit OTP and obtain single-use registrationTicket.
*/
async function confirmPreSignupEmailOtp(params) {
	const cleanEmail = params.email.trim().toLowerCase();
	const cleanOtp = params.otp.replace(/\D/g, "").slice(0, 6);
	const backendAttempt = await callBackendOtpEndpoint({
		subPath: "/api/auth/pre-signup-otp/verify",
		body: {
			email: cleanEmail,
			challengeToken: params.challengeToken.trim(),
			otp: cleanOtp
		},
		requireAuth: false
	});
	if (backendAttempt.handled && backendAttempt.data) return backendAttempt.data;
	try {
		return (await httpsCallable(functions, "verifyPreSignupEmailOtp")({
			email: cleanEmail,
			challengeToken: params.challengeToken.trim(),
			otp: cleanOtp
		})).data;
	} catch (err) {
		return {
			success: false,
			error: formatCallableError(err, "Unable to verify OTP code right now. Please try again.")
		};
	}
}
/**
* Step 3 of Email Sign-Up: Save password for the verified email (creating or unifying on the same UID).
*/
async function finalizePreSignupWithPassword(params) {
	const cleanEmail = params.email.trim().toLowerCase();
	const backendAttempt = await callBackendOtpEndpoint({
		subPath: "/api/auth/pre-signup-otp/complete",
		body: {
			email: cleanEmail,
			password: params.password,
			registrationTicket: params.registrationTicket.trim()
		},
		requireAuth: false
	});
	if (backendAttempt.handled && backendAttempt.data) return backendAttempt.data;
	try {
		return (await httpsCallable(functions, "completePreSignupWithPassword")({
			email: cleanEmail,
			password: params.password,
			registrationTicket: params.registrationTicket.trim()
		})).data;
	} catch (err) {
		return {
			success: false,
			error: formatCallableError(err, "Unable to save password right now. Please try again.")
		};
	}
}
/**
* Server-side fallback to attach/update password on an authenticated Google account (same UID).
*/
async function setCloudAccountPassword(password) {
	const backendAttempt = await callBackendOtpEndpoint({
		subPath: "/api/auth/set-password",
		body: { password },
		requireAuth: true
	});
	if (backendAttempt.handled && backendAttempt.data) return backendAttempt.data;
	try {
		return (await httpsCallable(functions, "setAuthenticatedUserPassword")({ password })).data;
	} catch (err) {
		return {
			success: false,
			error: formatCallableError(err, "Could not set account password right now.")
		};
	}
}
/**
* Issue a 90-day server-side switch ticket for instant passwordless multi-account switching.
*/
async function registerCloudDeviceSwitchSession(deviceFingerprint) {
	const backendAttempt = await callBackendOtpEndpoint({
		subPath: "/api/auth/device-switch/register",
		body: { deviceFingerprint },
		requireAuth: true
	});
	if (backendAttempt.handled && backendAttempt.data) return {
		success: Boolean(backendAttempt.data.success),
		uid: backendAttempt.data.uid,
		sessionId: backendAttempt.data.sessionId,
		switchTicket: backendAttempt.data.switchTicket || backendAttempt.data.switchToken
	};
	try {
		const response = await httpsCallable(functions, "registerDeviceSwitchSession")({ deviceFingerprint });
		return {
			success: Boolean(response.data?.success),
			uid: response.data?.uid,
			sessionId: response.data?.sessionId,
			switchTicket: response.data?.switchTicket || response.data?.switchToken
		};
	} catch {
		return { success: false };
	}
}
/**
* Redeem a stored server-side switch ticket for a Firebase customToken.
*/
async function redeemCloudDeviceSwitchSession(params) {
	const backendAttempt = await callBackendOtpEndpoint({
		subPath: "/api/auth/device-switch/redeem",
		body: {
			uid: params.uid,
			sessionId: params.sessionId,
			switchTicket: params.switchTicket,
			switchToken: params.switchTicket,
			deviceFingerprint: params.deviceFingerprint
		},
		requireAuth: false
	});
	if (backendAttempt.handled && backendAttempt.data) return backendAttempt.data;
	try {
		return (await httpsCallable(functions, "switchDeviceAccount")({
			uid: params.uid,
			sessionId: params.sessionId,
			switchTicket: params.switchTicket,
			switchToken: params.switchTicket,
			deviceFingerprint: params.deviceFingerprint
		})).data;
	} catch (err) {
		return {
			success: false,
			error: formatCallableError(err, "Could not switch account via cloud session.")
		};
	}
}
var MULTI_ACCOUNT_STORAGE_KEY = "alphamate_saved_device_accounts_v1";
var DEVICE_FINGERPRINT_KEY = "alphamate_device_switch_fp_v1";
function getOrCreateDeviceFingerprint() {
	try {
		const existing = localStorage.getItem(DEVICE_FINGERPRINT_KEY);
		if (existing && existing.length >= 12) return existing;
		const bytes = /* @__PURE__ */ new Uint8Array(16);
		if (typeof crypto !== "undefined" && crypto.getRandomValues) crypto.getRandomValues(bytes);
		else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
		const generated = Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
		localStorage.setItem(DEVICE_FINGERPRINT_KEY, generated);
		return generated;
	} catch {
		return "alphamate_device_default_fp";
	}
}
function loadSavedDeviceAccounts() {
	try {
		const raw = localStorage.getItem(MULTI_ACCOUNT_STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter((item) => item && typeof item.uid === "string" && item.uid.trim().length > 0).slice(0, 5);
	} catch {
		return [];
	}
}
function persistSavedDeviceAccounts(accounts) {
	const trimmed = accounts.slice(0, 5);
	try {
		localStorage.setItem(MULTI_ACCOUNT_STORAGE_KEY, JSON.stringify(trimmed));
	} catch (err) {
		console.warn("Could not persist multi-account list:", err);
	}
	return trimmed;
}
function upsertSavedDeviceAccount(params) {
	const uid = String(params.user?.id || "").trim();
	if (!uid || uid === "current_user" || uid.startsWith("user_demo")) return {
		accounts: loadSavedDeviceAccounts(),
		limitReached: false
	};
	const current = loadSavedDeviceAccounts();
	const existingIndex = current.findIndex((a) => a.uid === uid);
	if (existingIndex === -1 && current.length >= 5) return {
		accounts: current,
		limitReached: true
	};
	const prev = existingIndex >= 0 ? current[existingIndex] : void 0;
	return {
		accounts: persistSavedDeviceAccounts([{
			uid,
			uniqueId: params.user.uniqueId || prev?.uniqueId || `AM_${uid.slice(0, 6).toUpperCase()}`,
			username: params.user.username || prev?.username || "alphamate",
			displayName: params.user.displayName || prev?.displayName || "Alpha Mate",
			email: (params.user.email || prev?.email || "").trim().toLowerCase(),
			avatar: sanitizeAvatarString(params.user.avatar || prev?.avatar || ""),
			vipTier: typeof params.user.vipTier === "number" ? params.user.vipTier : prev?.vipTier || 1,
			level: typeof params.user.level === "number" ? params.user.level : prev?.level || 1,
			authProvider: params.user.authProvider || prev?.authProvider || "email",
			hasPassword: typeof params.user.hasPassword === "boolean" ? params.user.hasPassword : Boolean(prev?.hasPassword),
			profileCompleted: typeof params.user.profileCompleted === "boolean" ? params.user.profileCompleted : Boolean(prev?.profileCompleted),
			lastActiveAt: (/* @__PURE__ */ new Date()).toISOString(),
			lastActiveAtMs: Date.now(),
			switchSessionId: params.switchSessionId || prev?.switchSessionId,
			switchTicket: params.switchTicket || prev?.switchTicket,
			firebaseUserBlob: params.firebaseUserBlob || prev?.firebaseUserBlob
		}, ...current.filter((a) => a.uid !== uid)].slice(0, 5)),
		limitReached: false
	};
}
function updateSavedDeviceAccountSessionData(uid, patch) {
	const cleanUid = String(uid || "").trim();
	if (!cleanUid) return loadSavedDeviceAccounts();
	const current = loadSavedDeviceAccounts();
	const idx = current.findIndex((a) => a.uid === cleanUid);
	if (idx === -1) return current;
	const updated = [...current];
	updated[idx] = {
		...updated[idx],
		...patch
	};
	return persistSavedDeviceAccounts(updated);
}
function removeSavedDeviceAccount(uid) {
	const cleanUid = String(uid || "").trim();
	return persistSavedDeviceAccounts(loadSavedDeviceAccounts().filter((a) => a.uid !== cleanUid));
}
// src/context/AppContext.tsx
var import_jsx_runtime = require_jsx_runtime();
var AppContext = (0, import_react.createContext)(void 0);
var AppProvider = ({ children }) => {
	const [registeredUsers, setRegisteredUsers] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("alphamate_registered_users");
			if (saved) {
				const parsed = JSON.parse(saved);
				if (Array.isArray(parsed)) return parsed.filter((u) => u?.id && !String(u.id).endsWith("_demo"));
			}
		} catch {}
		return [];
	});
	const [unifiedCatalogGifts, setUnifiedCatalogGifts] = (0, import_react.useState)(() => [DEFAULT_ALPHA_MATE_TEST_GIFT_CONFIG, ...ALPHA_MATE_10_ANIMATED_GIFTS]);
	const [catalogSyncStats, setCatalogSyncStats] = (0, import_react.useState)(() => {
		const initialCount = 1 + ALPHA_MATE_10_ANIMATED_GIFTS.length;
		return {
			total: initialCount,
			animatedCount: initialCount,
			staticCount: 0,
			publishedCount: initialCount,
			draftOrPausedCount: 0,
			legacyCount: 0,
			unindexedCount: 0
		};
	});
	const [adminCatalogLoaded, setAdminCatalogLoaded] = (0, import_react.useState)(false);
	const advancedGifts = unifiedCatalogGifts;
	const adminCatalogGifts = (0, import_react.useMemo)(() => unifiedCatalogGifts.map(unifiedGiftToGift), [unifiedCatalogGifts]);
	const publishedCatalogGifts = (0, import_react.useMemo)(() => {
		const published = unifiedCatalogGifts.filter((cfg) => cfg.status === "published").map(unifiedGiftToGift);
		if (!adminCatalogLoaded && published.length === 0) {
			const merged = /* @__PURE__ */ new Map();
			published.forEach((gift) => merged.set(gift.id, gift));
			VIRTUAL_GIFTS.forEach((gift) => {
				if (!merged.has(gift.id)) merged.set(gift.id, gift);
			});
			return Array.from(merged.values()).sort((a, b) => (a.priority || 50) - (b.priority || 50));
		}
		return published.sort((a, b) => (a.priority || 50) - (b.priority || 50));
	}, [unifiedCatalogGifts, adminCatalogLoaded]);
	const saveAdvancedGift = (0, import_react.useCallback)(async (config) => {
		try {
			const saved = await saveUnifiedGiftToFirestore(config);
			setUnifiedCatalogGifts((prev) => {
				return prev.some((g) => g.id === saved.id) ? prev.map((g) => g.id === saved.id ? saved : g) : [saved, ...prev];
			});
			return {
				success: true,
				message: `Saved "${saved.name}" (${saved.giftKind === "animated" ? saved.format.toUpperCase() : "STATIC"} • ${saved.status}) to Unified /gifts Catalog.`
			};
		} catch (err) {
			return {
				success: false,
				message: err?.message || "Unable to save gift configuration to Firestore."
			};
		}
	}, []);
	const deleteAdvancedGift = (0, import_react.useCallback)(async (giftId) => {
		try {
			await deleteUnifiedGiftFromFirestore(giftId);
			setUnifiedCatalogGifts((prev) => prev.filter((g) => g.id !== giftId));
			return {
				success: true,
				message: "Gift removed from Unified /gifts Catalog."
			};
		} catch (err) {
			return {
				success: false,
				message: err?.message || "Unable to delete gift configuration."
			};
		}
	}, []);
	const migrateUnifiedGiftCatalog = (0, import_react.useCallback)(async () => {
		try {
			const result = await migrateLegacyGiftsToUnifiedCatalog(unifiedCatalogGifts);
			const totalSynced = result.migratedCount + result.normalizedCount;
			if (totalSynced === 0) return {
				success: true,
				message: "All gifts are already normalized and indexed in the unified /gifts schema (v2)."
			};
			return {
				success: true,
				message: `Unified ${totalSynced} gift${totalSynced === 1 ? "" : "s"} into /gifts schema v2 (${result.migratedCount} migrated from legacy /advancedGifts, ${result.normalizedCount} indexed in-place).`
			};
		} catch (err) {
			return {
				success: false,
				message: err?.message || "Unable to migrate legacy gifts to unified schema."
			};
		}
	}, [unifiedCatalogGifts]);
	const [discoveryRefreshEpoch, setDiscoveryRefreshEpoch] = (0, import_react.useState)(0);
	const [reelsRefreshEpoch, setReelsRefreshEpoch] = (0, import_react.useState)(0);
	const [userSyncRefreshEpoch, setUserSyncRefreshEpoch] = (0, import_react.useState)(0);
	const [chatRefreshEpoch, setChatRefreshEpoch] = (0, import_react.useState)(0);
	const [leaderboardRefreshEpoch, setLeaderboardRefreshEpoch] = (0, import_react.useState)(0);
	const [liveRefreshTick, setLiveRefreshTick] = (0, import_react.useState)(0);
	const [partyRefreshTick, setPartyRefreshTick] = (0, import_react.useState)(0);
	const [realUsers, setRealUsers] = (0, import_react.useState)([]);
	const [followingUserIds, setFollowingUserIds] = (0, import_react.useState)([]);
	const [followerUserIds, setFollowerUserIds] = (0, import_react.useState)([]);
	const [viewingPublicUser, setViewingPublicUser] = (0, import_react.useState)(null);
	const [uploadInitialMode, setUploadInitialMode] = (0, import_react.useState)("post");
	const isAccountRestrictedStatus = (status) => status === "deactivated" || status === "pending_deletion" || status === "permanently_deleted";
	const getLegalScreenFromPath = (pathname) => {
		if (typeof window === "undefined") return null;
		const normalized = (pathname ?? window.location.pathname).replace(/\/+$/, "").toLowerCase();
		if (normalized === "/privacy" || normalized === "/privacy-policy") return "privacy_policy";
		if (normalized === "/terms" || normalized === "/terms-and-conditions" || normalized === "/terms-of-service") return "terms_conditions";
		if (normalized === "/delete-account" || normalized === "/account-deletion") return "delete_account";
		return null;
	};
	const syncBrowserUrlForScreen = (screen) => {
		if (typeof window === "undefined") return;
		try {
			const protocol = window.location.protocol;
			if (protocol !== "http:" && protocol !== "https:") return;
			const targetPath = screen === "privacy_policy" ? "/privacy" : screen === "terms_conditions" ? "/terms" : screen === "delete_account" ? "/delete-account" : null;
			const currentPath = window.location.pathname.replace(/\/+$/, "").toLowerCase();
			if (targetPath && currentPath !== targetPath) window.history.pushState({ screen }, "", targetPath);
			else if (!targetPath && (currentPath === "/privacy" || currentPath === "/privacy-policy" || currentPath === "/terms" || currentPath === "/terms-and-conditions" || currentPath === "/terms-of-service" || currentPath === "/delete-account" || currentPath === "/account-deletion")) window.history.pushState({ screen }, "", "/");
		} catch {}
	};
	const initialLegalScreen = getLegalScreenFromPath();
	const [currentScreen, setCurrentScreenState] = (0, import_react.useState)(initialLegalScreen || "splash");
	const [deviceMode, setDeviceMode] = (0, import_react.useState)("mobile");
	const [screenHistory, setScreenHistory] = (0, import_react.useState)(initialLegalScreen ? ["welcome", initialLegalScreen] : ["splash"]);
	const currentScreenRef = import_react.useRef(initialLegalScreen || "splash");
	import_react.useEffect(() => {
		currentScreenRef.current = currentScreen;
	}, [currentScreen]);
	const [activeTab, setActiveTabState] = (0, import_react.useState)("home");
	const [legalConsent, setLegalConsent] = (0, import_react.useState)({
		terms: false,
		privacy: false
	});
	const [isAuthenticated, setIsAuthenticated] = (0, import_react.useState)(false);
	const [currentUser, setCurrentUser] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("alphamate_current_user");
			if (saved) return JSON.parse(saved);
		} catch {}
		return CURRENT_USER;
	});
	const [firebaseUser, setFirebaseUser] = (0, import_react.useState)(null);
	const [firebaseAuthLoading, setFirebaseAuthLoading] = (0, import_react.useState)(true);
	const [isEmailVerified, setIsEmailVerified] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (firebaseAuthLoading || !firebaseUser?.uid) return;
		const unsubscribeUnified = subscribeToUnifiedGiftCatalog(({ gifts, initialized, stats }) => {
			setUnifiedCatalogGifts(gifts);
			setAdminCatalogLoaded(initialized);
			setCatalogSyncStats(stats);
		}, (error) => {
			console.warn("Unified gift catalog listener fallback:", error);
		});
		return () => {
			unsubscribeUnified();
		};
	}, [firebaseAuthLoading, firebaseUser?.uid]);
	const [savedAccounts, setSavedAccounts] = (0, import_react.useState)(() => loadSavedDeviceAccounts());
	const [isAddingAccount, setIsAddingAccount] = (0, import_react.useState)(false);
	const isAddingAccountRef = import_react.useRef(false);
	import_react.useEffect(() => {
		isAddingAccountRef.current = isAddingAccount;
	}, [isAddingAccount]);
	const [addingAccountReturnUid, setAddingAccountReturnUid] = (0, import_react.useState)(null);
	const [showAccountSwitcherModal, setShowAccountSwitcherModal] = (0, import_react.useState)(false);
	const registeredSwitchTicketUidsRef = import_react.useRef(/* @__PURE__ */ new Set());
	const isProfileRegistrationCompleted = (u) => {
		if (!u) return false;
		if (u.profileCompleted === true) return true;
		if (u.profileCompleted === false) return false;
		return Boolean(u.dob || u.gender || typeof u.age === "number" || u.lastNameChangeDate || u.lastUsernameChangeDate);
	};
	const syncAccountToDeviceSlot = (0, import_react.useCallback)((userObj, fbUserOverride) => {
		const targetFbUser = fbUserOverride ?? auth.currentUser;
		const uid = String(userObj?.id || targetFbUser?.uid || "").trim();
		if (!uid || uid === "current_user" || uid.startsWith("user_demo")) return;
		const { accounts } = upsertSavedDeviceAccount({
			user: userObj,
			firebaseUserBlob: targetFbUser && targetFbUser.uid === uid ? serializeFirebaseUserBlob(targetFbUser) : null
		});
		setSavedAccounts(accounts);
		if (targetFbUser && targetFbUser.uid === uid && !registeredSwitchTicketUidsRef.current.has(uid)) {
			registeredSwitchTicketUidsRef.current.add(uid);
			registerCloudDeviceSwitchSession(getOrCreateDeviceFingerprint()).then((res) => {
				if (res?.success && res.sessionId && res.switchTicket) {
					const next = updateSavedDeviceAccountSessionData(uid, {
						switchSessionId: res.sessionId,
						switchTicket: res.switchTicket
					});
					setSavedAccounts(next);
				}
			}).catch(() => {});
		}
	}, []);
	(0, import_react.useEffect)(() => {
		const unsubToken = onIdTokenChanged(auth, (fbUser) => {
			if (!fbUser?.uid) return;
			const blob = serializeFirebaseUserBlob(fbUser);
			if (!blob) return;
			const updated = updateSavedDeviceAccountSessionData(fbUser.uid, {
				firebaseUserBlob: blob,
				hasPassword: hasFirebasePasswordProvider(fbUser) ? true : void 0,
				lastActiveAt: (/* @__PURE__ */ new Date()).toISOString()
			});
			setSavedAccounts(updated);
		});
		return () => unsubToken();
	}, []);
	const saveUserSession = (user, authenticated = true) => {
		const safeCoins = typeof user.coins === "number" ? user.coins : CURRENT_USER.coins;
		const safeDiamonds = typeof user.diamonds === "number" ? user.diamonds : CURRENT_USER.diamonds;
		coinsRef.current = safeCoins;
		diamondsRef.current = safeDiamonds;
		currentUserRef.current = user;
		setCurrentUser(user);
		setCoins(safeCoins);
		setDiamonds(safeDiamonds);
		setHeldDiamonds(typeof user.heldDiamonds === "number" ? user.heldDiamonds : 0);
		setIsAuthenticated(authenticated);
		try {
			if (authenticated) {
				localStorage.setItem("alphamate_current_user", JSON.stringify(user));
				localStorage.setItem("alphamate_is_authenticated", "true");
				cacheCurrentUserSnippet(user);
			} else {
				localStorage.removeItem("alphamate_current_user");
				localStorage.setItem("alphamate_is_authenticated", "false");
				clearCurrentUserSnippet();
			}
		} catch {}
	};
	const buildNewUserFromFirebase = (fbUser, overrides) => {
		const cleanEmail = (fbUser.email || "").trim().toLowerCase();
		const emailPrefix = cleanEmail.split("@")[0] || `user_${fbUser.uid.slice(0, 6)}`;
		const suggestedName = fbUser.displayName || emailPrefix || "Alpha Mate";
		const suggestedUsername = emailPrefix.toLowerCase().replace(/[^a-z0-9_]/g, "_") || `user_${fbUser.uid.slice(0, 6)}`;
		isFirebaseUserVerified(fbUser);
		const isGoogle = fbUser.providerData?.some((p) => p.providerId === "google.com");
		const hasPass = hasFirebasePasswordProvider(fbUser);
		return {
			id: fbUser.uid,
			uniqueId: `AM_${Math.floor(1e5 + Math.random() * 9e5)}`,
			username: suggestedUsername,
			displayName: suggestedName,
			email: cleanEmail,
			avatar: fbUser.photoURL || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
			bio: "🌟 Alpha Mate VIP Member | LIVE • PARTY • SOCIAL 💜",
			followersCount: 0,
			followingCount: 0,
			likesCount: 0,
			level: 0,
			xp: 0,
			nextLevelXp: 5e4,
			vipTier: 0,
			coins: 0,
			diamonds: 0,
			isVerified: false,
			isAccountVerified: isFirebaseUserVerified(fbUser),
			greenTick: isFirebaseUserVerified(fbUser),
			emailVerified: isFirebaseUserVerified(fbUser),
			hasPassword: hasPass,
			profileCompleted: false,
			familyCrew: "Alpha Champions 👑",
			isHost: false,
			authProvider: isGoogle ? "google" : "email",
			...overrides
		};
	};
	(0, import_react.useEffect)(() => {
		let active = true;
		consumeGoogleRedirectResult().catch(() => null);
		const unsubscribeAuth = onAuthStateChanged(auth, async (fbUser) => {
			if (!active) return;
			if (fbUser) {
				await fbUser.getIdToken().catch(() => fbUser.getIdToken(true).catch(() => ""));
				if (!active) return;
				setFirebaseUser(fbUser);
				const providerVerified = isFirebaseUserVerified(fbUser);
				setIsEmailVerified(providerVerified);
				try {
					const remoteProfile = await getUserProfileFromFirestore(fbUser.uid);
					if (!active) return;
					const verified = providerVerified || Boolean(remoteProfile?.emailOtpVerified);
					setIsEmailVerified(verified);
					const hasPass = hasFirebasePasswordProvider(fbUser) || Boolean(remoteProfile?.hasPassword);
					const completed = remoteProfile ? isProfileRegistrationCompleted(remoteProfile) : false;
					const resolvedGreenTick = verified || resolveUserGreenTickVerified(remoteProfile, false);
					const remoteSpent = remoteProfile ? getEffectiveCoinsSpent({
						totalCoinsSpent: remoteProfile.totalCoinsSpent,
						xp: remoteProfile.xp,
						level: remoteProfile.level
					}) : 0;
					const remoteProgStats = remoteProfile ? getLevelProgressStats({
						totalCoinsSpent: remoteSpent,
						xp: remoteSpent,
						level: remoteProfile.level
					}) : null;
					const mergedUser = remoteProfile ? {
						...buildNewUserFromFirebase(fbUser),
						...remoteProfile,
						id: fbUser.uid,
						email: (fbUser.email || remoteProfile.email || "").toLowerCase(),
						displayName: remoteProfile.displayName || fbUser.displayName || "Alpha Mate",
						avatar: remoteProfile.avatar || fbUser.photoURL || CURRENT_USER.avatar,
						level: remoteProgStats ? remoteProgStats.level : Number(remoteProfile.level ?? 0) || 0,
						xp: remoteSpent,
						totalCoinsSpent: remoteSpent,
						nextLevelXp: remoteProgStats ? remoteProgStats.nextLevelTargetCoins : 5e4,
						vipTier: Math.max(Number(remoteProfile.vipTier ?? 0) || 0, remoteProgStats ? remoteProgStats.vipTierFromLevel : 0),
						isVerified: resolveUserBlueTickVerified(remoteProfile, false),
						isAccountVerified: resolvedGreenTick,
						greenTick: resolvedGreenTick,
						emailVerified: verified,
						hasPassword: hasPass,
						profileCompleted: completed
					} : buildNewUserFromFirebase(fbUser, {
						isVerified: false,
						isAccountVerified: verified,
						greenTick: verified,
						emailVerified: verified,
						hasPassword: hasPass,
						profileCompleted: false
					});
					if (!remoteProfile) await syncUserProfileToFirestore(mergedUser, {
						background: true,
						isNewUserDoc: true
					}).catch(() => {});
					else if (resolvedGreenTick && (remoteProfile.greenTick !== true || remoteProfile.isAccountVerified !== true)) syncUserProfileToFirestore({
						id: fbUser.uid,
						username: mergedUser.username,
						displayName: mergedUser.displayName,
						uniqueId: mergedUser.uniqueId,
						avatar: mergedUser.avatar,
						isAccountVerified: true,
						greenTick: true,
						emailVerified: verified
					}, { background: true }).catch(() => {});
					if (remoteProfile?.notificationPreferences) {
						const hydratedPrefs = pushService.setLocalPreferences({
							...DEFAULT_NOTIFICATION_PREFERENCES,
							...remoteProfile.notificationPreferences,
							categories: {
								...DEFAULT_NOTIFICATION_PREFERENCES.categories,
								...remoteProfile.notificationPreferences.categories || {}
							}
						});
						setNotificationPreferences(hydratedPrefs);
					}
					const restricted = isAccountRestrictedStatus(mergedUser.accountStatus);
					if (verified && !restricted) {
						setIsAddingAccount(false);
						setAddingAccountReturnUid(null);
						syncAccountToDeviceSlot(mergedUser, fbUser);
					}
					saveUserSession(mergedUser, verified && !restricted);
					if (verified) {
						const activeLegal = currentScreenRef.current === "privacy_policy" || currentScreenRef.current === "terms_conditions" || currentScreenRef.current === "delete_account" ? currentScreenRef.current : getLegalScreenFromPath();
						if (activeLegal) {
							setScreenHistory([restricted ? "welcome" : "home", activeLegal]);
							setCurrentScreenState(activeLegal);
						} else if (restricted) {
							setScreenHistory(["welcome", "account_recovery"]);
							setCurrentScreenState("account_recovery");
						} else {
							setScreenHistory(["home"]);
							setCurrentScreenState("home");
						}
					}
				} catch (e) {
					console.warn("Firestore profile sync error:", e);
					const defaults = buildNewUserFromFirebase(fbUser);
					let cachedForSameUid = null;
					try {
						const raw = localStorage.getItem("alphamate_current_user");
						if (raw) {
							const parsed = JSON.parse(raw);
							if (parsed?.id === fbUser.uid) cachedForSameUid = parsed;
						}
						if (!cachedForSameUid) {
							const swSnippet = await getCachedCurrentUserSnippet().catch(() => null);
							if (swSnippet && swSnippet.id === fbUser.uid) cachedForSameUid = {
								id: swSnippet.id,
								uniqueId: swSnippet.uniqueId,
								username: swSnippet.username,
								displayName: swSnippet.displayName,
								avatar: swSnippet.avatar,
								bio: swSnippet.bio,
								vipTier: swSnippet.vipTier,
								level: swSnippet.level,
								followersCount: swSnippet.followersCount,
								followingCount: swSnippet.followingCount,
								likesCount: swSnippet.likesCount,
								isVerified: swSnippet.isVerified,
								isAccountVerified: swSnippet.isAccountVerified,
								greenTick: swSnippet.isAccountVerified,
								isHost: swSnippet.isHost,
								country: swSnippet.country,
								countryFlag: swSnippet.countryFlag,
								activeFrame: swSnippet.activeFrame,
								activeHonorTitle: swSnippet.activeHonorTitle,
								familyCrew: swSnippet.familyCrew,
								equippedBadgeIds: swSnippet.equippedBadgeIds
							};
						}
						if (!cachedForSameUid) {
							const savedMatch = loadSavedDeviceAccounts().find((a) => a.uid === fbUser.uid);
							if (savedMatch) cachedForSameUid = {
								id: savedMatch.uid,
								uniqueId: savedMatch.uniqueId,
								username: savedMatch.username,
								displayName: savedMatch.displayName,
								email: savedMatch.email,
								avatar: savedMatch.avatar,
								vipTier: savedMatch.vipTier,
								level: savedMatch.level,
								hasPassword: savedMatch.hasPassword,
								profileCompleted: savedMatch.profileCompleted
							};
						}
					} catch {}
					const verified = providerVerified || Boolean(cachedForSameUid?.emailOtpVerified);
					setIsEmailVerified(verified);
					const fallbackGreenTick = verified || resolveUserGreenTickVerified(cachedForSameUid, false);
					const fallbackUser = cachedForSameUid ? {
						...defaults,
						...cachedForSameUid,
						id: fbUser.uid,
						isVerified: resolveUserBlueTickVerified(cachedForSameUid, false),
						isAccountVerified: fallbackGreenTick,
						greenTick: fallbackGreenTick,
						emailVerified: verified,
						hasPassword: hasFirebasePasswordProvider(fbUser) || Boolean(cachedForSameUid.hasPassword),
						profileCompleted: isProfileRegistrationCompleted(cachedForSameUid)
					} : defaults;
					if (verified) {
						setIsAddingAccount(false);
						setAddingAccountReturnUid(null);
						syncAccountToDeviceSlot(fallbackUser, fbUser);
					}
					saveUserSession(fallbackUser, verified);
					if (verified) {
						const activeLegal = currentScreenRef.current === "privacy_policy" || currentScreenRef.current === "terms_conditions" || currentScreenRef.current === "delete_account" ? currentScreenRef.current : getLegalScreenFromPath();
						if (activeLegal) {
							setScreenHistory(["home", activeLegal]);
							setCurrentScreenState(activeLegal);
						} else {
							setScreenHistory(["home"]);
							setCurrentScreenState("home");
						}
					}
				} finally {
					if (active) setFirebaseAuthLoading(false);
				}
			} else {
				setFirebaseUser(null);
				setIsEmailVerified(false);
				setIsAuthenticated(false);
				if (!isAddingAccountRef.current) setCurrentUser(CURRENT_USER);
				try {
					localStorage.removeItem("alphamate_current_user");
					localStorage.setItem("alphamate_is_authenticated", "false");
				} catch {}
				setFirebaseAuthLoading(false);
			}
		});
		return () => {
			active = false;
			unsubscribeAuth();
		};
	}, [syncAccountToDeviceSlot]);
	const removedPartyUntilRef = import_react.useRef(/* @__PURE__ */ new Map());
	const removedLiveUntilRef = import_react.useRef(/* @__PURE__ */ new Map());
	const activeStreamIdRef = import_react.useRef(null);
	const partyHostAutoCloseTimersRef = import_react.useRef(/* @__PURE__ */ new Map());
	const clearPartyHostAutoCloseTimer = (roomId) => {
		const existingTimer = partyHostAutoCloseTimersRef.current.get(roomId);
		if (existingTimer) {
			clearTimeout(existingTimer);
			partyHostAutoCloseTimersRef.current.delete(roomId);
		}
	};
	const seatMutationInFlightRef = import_react.useRef(/* @__PURE__ */ new Set());
	(0, import_react.useEffect)(() => {
		if (firebaseAuthLoading) return;
		let firestoreRooms = [];
		let firestoreStreams = [];
		const wsPartyMap = /* @__PURE__ */ new Map();
		const wsLiveMap = /* @__PURE__ */ new Map();
		const removedPartyUntil = removedPartyUntilRef.current;
		const removedLiveUntil = removedLiveUntilRef.current;
		const myUid = firebaseUser?.uid || "";
		const normalizePartyItem = (r, now) => {
			if (!r?.id || isLegacyErrorCardId(String(r.id)) || r.isActive === false) return null;
			if (!String(r.host?.id || "").trim()) return null;
			const effectiveCandidate = r._serverHeartbeatMs == null && typeof r._localReceivedAtMs === "number" ? {
				...r,
				lastSeenAtMs: Math.max(Number(r.lastSeenAtMs || 0), r._localReceivedAtMs)
			} : r;
			if (isDiscoveryCardExpired(effectiveCandidate, 28e3, now)) return null;
			if (typeof r._localReceivedAtMs === "number" && now - r._localReceivedAtMs > 33e3) return null;
			const { _localReceivedAtMs, ...clean } = r;
			return {
				...clean,
				seats: Array.isArray(clean.seats) ? clean.seats : [],
				activeViewers: typeof clean.activeViewers === "number" && Number.isFinite(clean.activeViewers) ? Math.max(0, Math.floor(clean.activeViewers)) : 0,
				isHostPresent: clean.isHostPresent !== false,
				hostLeftAtMs: typeof clean.hostLeftAtMs === "number" && Number.isFinite(clean.hostLeftAtMs) ? clean.hostLeftAtMs : null,
				autoCloseAtMs: typeof clean.autoCloseAtMs === "number" && Number.isFinite(clean.autoCloseAtMs) ? clean.autoCloseAtMs : null
			};
		};
		const normalizeLiveItem = (s, now) => {
			if (!s?.id || isLegacyErrorCardId(String(s.id)) || s.isActive === false || !s.sfuSessionId) return null;
			if (!String(s.host?.id || "").trim()) return null;
			const effectiveCandidate = s._serverHeartbeatMs == null && typeof s._localReceivedAtMs === "number" ? {
				...s,
				lastSeenAtMs: Math.max(Number(s.lastSeenAtMs || 0), s._localReceivedAtMs)
			} : s;
			if (isDiscoveryCardExpired(effectiveCandidate, 28e3, now)) return null;
			if (typeof s._localReceivedAtMs === "number" && now - s._localReceivedAtMs > 33e3) return null;
			const { _localReceivedAtMs, ...clean } = s;
			return {
				...clean,
				isHostPresent: clean.isHostPresent !== false,
				hostLeftAtMs: typeof clean.hostLeftAtMs === "number" && Number.isFinite(clean.hostLeftAtMs) ? clean.hostLeftAtMs : null,
				autoCloseAtMs: typeof clean.autoCloseAtMs === "number" && Number.isFinite(clean.autoCloseAtMs) ? clean.autoCloseAtMs : null
			};
		};
		const mergeAndPublishRooms = () => {
			const now = Date.now();
			const byId = /* @__PURE__ */ new Map();
			firestoreRooms.forEach((raw) => {
				const r = normalizePartyItem(raw, now);
				if (!r) return;
				const removedAt = removedPartyUntil.get(r.id);
				if (removedAt && now - removedAt < 25e3) return;
				byId.set(r.id, r);
			});
			wsPartyMap.forEach((raw, id) => {
				const removedAt = removedPartyUntil.get(id);
				if (removedAt && now - removedAt < 25e3) return;
				const existing = byId.get(id);
				const rawTs = Number(raw.lastSeenAtMs || raw._localReceivedAtMs || 0);
				const existingTs = Number(existing?.lastSeenAtMs || 0);
				const wsIndicatesHostLeft = raw.isHostPresent === false && rawTs >= existingTs - 2e3;
				const mergedCandidate = existing ? {
					...raw,
					...existing,
					activeViewers: rawTs >= existingTs && typeof raw.activeViewers === "number" ? raw.activeViewers : existing.activeViewers,
					isHostPresent: wsIndicatesHostLeft ? false : rawTs >= existingTs && typeof raw.isHostPresent === "boolean" ? raw.isHostPresent : existing.isHostPresent,
					hostLeftAtMs: wsIndicatesHostLeft ? raw.hostLeftAtMs ?? now : rawTs >= existingTs && raw.hostLeftAtMs !== void 0 ? raw.hostLeftAtMs : existing.hostLeftAtMs,
					autoCloseAtMs: wsIndicatesHostLeft ? raw.autoCloseAtMs ?? (raw.hostLeftAtMs ? raw.hostLeftAtMs + 5e3 : now + 5e3) : rawTs >= existingTs && raw.autoCloseAtMs !== void 0 ? raw.autoCloseAtMs : existing.autoCloseAtMs,
					lastSeenAtMs: Math.max(existingTs, rawTs)
				} : raw;
				const r = normalizePartyItem(mergedCandidate, now);
				if (!r) {
					byId.delete(id);
					return;
				}
				byId.set(id, r);
			});
			const byHost = /* @__PURE__ */ new Map();
			byId.forEach((room) => {
				const hostId = room.host.id;
				const prev = byHost.get(hostId);
				if (!prev) {
					byHost.set(hostId, room);
					return;
				}
				const canonicalId = getCanonicalPartyRoomId(hostId);
				if (room.id === canonicalId || prev.id !== canonicalId && Number(room.lastSeenAtMs || 0) >= Number(prev.lastSeenAtMs || 0)) byHost.set(hostId, room);
			});
			const nextRooms = Array.from(byHost.values());
			setPartyRooms(nextRooms);
			setActivePartyRoom((currentActive) => {
				if (!currentActive) return null;
				const fresh = nextRooms.find((r) => r.id === currentActive.id) || nextRooms.find((r) => r.host?.id && r.host.id === currentActive.host?.id);
				if (!fresh) return currentActive;
				const currentTs = Number(currentActive.lastSeenAtMs || 0);
				const freshTs = Number(fresh.lastSeenAtMs || 0);
				if (seatMutationInFlightRef.current.has(currentActive.id) || freshTs < currentTs) return {
					...currentActive,
					...fresh,
					seats: currentActive.seats,
					lastSeenAtMs: Math.max(currentTs, freshTs)
				};
				return {
					...currentActive,
					...fresh
				};
			});
		};
		const mergeAndPublishStreams = () => {
			const now = Date.now();
			const byId = /* @__PURE__ */ new Map();
			firestoreStreams.forEach((raw) => {
				const s = normalizeLiveItem(raw, now);
				if (!s) return;
				const removedAt = removedLiveUntil.get(s.id);
				if (removedAt && now - removedAt < 25e3) return;
				byId.set(s.id, s);
			});
			wsLiveMap.forEach((raw, id) => {
				const removedAt = removedLiveUntil.get(id);
				if (removedAt && now - removedAt < 25e3) return;
				const existing = byId.get(id);
				const mergedCandidate = existing ? {
					...existing,
					...raw
				} : raw;
				const s = normalizeLiveItem(mergedCandidate, now);
				if (!s) {
					byId.delete(id);
					return;
				}
				byId.set(id, s);
			});
			const byHost = /* @__PURE__ */ new Map();
			byId.forEach((stream) => {
				const hostId = stream.host.id;
				const prev = byHost.get(hostId);
				if (!prev) {
					byHost.set(hostId, stream);
					return;
				}
				if (Number(stream.lastSeenAtMs || 0) >= Number(prev.lastSeenAtMs || 0)) byHost.set(hostId, stream);
			});
			setLiveStreams(Array.from(byHost.values()));
		};
		if (myUid) {
			realtimeSocket.ensureConnected();
			purgeStaleHostCardsInFirestore(myUid, {
				keepPartyId: getCanonicalPartyRoomId(myUid),
				keepLiveId: activeStreamIdRef.current
			}).catch(() => {});
		} else realtimeSocket.disconnect();
		const unsubscribeWs = realtimeSocket.onDiscoveryUpdate((event) => {
			const localNow = Date.now();
			if (event.type === "discovery:snapshot") {
				wsLiveMap.clear();
				wsPartyMap.clear();
				event.liveStreams.forEach((s) => {
					if (!s?.id) return;
					const hostId = String(s.host?.id || "").trim();
					if (myUid && hostId === myUid && (isLegacyErrorCardId(s.id) || activeStreamIdRef.current !== s.id)) {
						realtimeSocket.removeLiveStream(s.id);
						return;
					}
					if (!isLegacyErrorCardId(s.id) && s.isActive !== false && s.sfuSessionId) wsLiveMap.set(s.id, {
						...s,
						_localReceivedAtMs: localNow
					});
				});
				event.partyRooms.forEach((r) => {
					if (!r?.id) return;
					const hostId = String(r.host?.id || "").trim();
					const canonicalPartyId = myUid ? getCanonicalPartyRoomId(myUid) : "";
					if (myUid && hostId === myUid && (isLegacyErrorCardId(r.id) || r.id !== canonicalPartyId)) {
						realtimeSocket.removePartyRoom(r.id);
						return;
					}
					if (!isLegacyErrorCardId(r.id) && r.isActive !== false) wsPartyMap.set(r.id, {
						...r,
						_localReceivedAtMs: localNow
					});
				});
				mergeAndPublishStreams();
				mergeAndPublishRooms();
			} else if (event.type === "live:upsert" && event.stream?.id) {
				const s = event.stream;
				if (isLegacyErrorCardId(s.id) || s.isActive === false || !s.sfuSessionId) {
					wsLiveMap.delete(s.id);
					mergeAndPublishStreams();
					return;
				}
				const hostId = String(s.host?.id || "").trim();
				if (hostId) {
					for (const [existingId, item] of Array.from(wsLiveMap.entries())) if (existingId !== s.id && item.host?.id === hostId) wsLiveMap.delete(existingId);
				}
				removedLiveUntil.delete(s.id);
				wsLiveMap.set(s.id, {
					...s,
					_localReceivedAtMs: localNow
				});
				mergeAndPublishStreams();
			} else if (event.type === "live:remove" && event.streamId) {
				wsLiveMap.delete(event.streamId);
				firestoreStreams = firestoreStreams.filter((s) => s.id !== event.streamId);
				removedLiveUntil.set(event.streamId, localNow);
				mergeAndPublishStreams();
			} else if (event.type === "party:upsert" && event.room?.id) {
				const r = event.room;
				if (isLegacyErrorCardId(r.id) || r.isActive === false) {
					wsPartyMap.delete(r.id);
					mergeAndPublishRooms();
					return;
				}
				const hostId = String(r.host?.id || "").trim();
				if (hostId) {
					for (const [existingId, item] of Array.from(wsPartyMap.entries())) if (existingId !== r.id && item.host?.id === hostId) wsPartyMap.delete(existingId);
				}
				removedPartyUntil.delete(r.id);
				const existingWs = wsPartyMap.get(r.id);
				wsPartyMap.set(r.id, {
					...existingWs || {},
					...r,
					_localReceivedAtMs: localNow
				});
				mergeAndPublishRooms();
			} else if (event.type === "party:remove" && event.roomId) {
				wsPartyMap.delete(event.roomId);
				firestoreRooms = firestoreRooms.filter((r) => r.id !== event.roomId);
				removedPartyUntil.set(event.roomId, localNow);
				mergeAndPublishRooms();
			}
		});
		const unsubscribeRooms = subscribeToPartyRooms((remoteRooms) => {
			firestoreRooms = Array.isArray(remoteRooms) ? remoteRooms : [];
			const activeIds = new Set(firestoreRooms.map((r) => r.id));
			const localNow = Date.now();
			for (const id of Array.from(wsPartyMap.keys())) if (!activeIds.has(id) && !isFirestoreQuotaExceeded()) {
				const item = wsPartyMap.get(id);
				if (item?._localReceivedAtMs && localNow - item._localReceivedAtMs > 25e3) wsPartyMap.delete(id);
			}
			mergeAndPublishRooms();
		});
		const unsubscribeLiveStreams = subscribeToLiveStreams((remoteStreams) => {
			firestoreStreams = Array.isArray(remoteStreams) ? remoteStreams : [];
			const activeIds = new Set(firestoreStreams.map((s) => s.id));
			const localNow = Date.now();
			for (const id of Array.from(wsLiveMap.keys())) if (!activeIds.has(id) && !isFirestoreQuotaExceeded()) {
				const item = wsLiveMap.get(id);
				if (item?._localReceivedAtMs && localNow - item._localReceivedAtMs > 25e3) wsLiveMap.delete(id);
			}
			mergeAndPublishStreams();
		});
		const discoverySweepInterval = setInterval(() => {
			const now = Date.now();
			let roomsChanged = false;
			let streamsChanged = false;
			for (const [id, item] of Array.from(wsPartyMap.entries())) if (!normalizePartyItem(item, now)) {
				wsPartyMap.delete(id);
				roomsChanged = true;
			}
			const nextFsRooms = firestoreRooms.filter((raw) => {
				const keep = Boolean(normalizePartyItem(raw, now));
				if (!keep) {
					roomsChanged = true;
					if (myUid && raw?.host?.id === myUid && !isFirestoreQuotaExceeded()) deletePartyRoomFromFirestore(raw.id, raw.sessionId).catch(() => {});
				}
				return keep;
			});
			if (nextFsRooms.length !== firestoreRooms.length) firestoreRooms = nextFsRooms;
			for (const [id, item] of Array.from(wsLiveMap.entries())) if (!normalizeLiveItem(item, now)) {
				wsLiveMap.delete(id);
				streamsChanged = true;
			}
			const nextFsStreams = firestoreStreams.filter((raw) => {
				const keep = Boolean(normalizeLiveItem(raw, now));
				if (!keep) {
					streamsChanged = true;
					if (myUid && raw?.host?.id === myUid && !isFirestoreQuotaExceeded()) deleteLiveStreamFromFirestore(raw.id).catch(() => {});
				}
				return keep;
			});
			if (nextFsStreams.length !== firestoreStreams.length) firestoreStreams = nextFsStreams;
			if (roomsChanged) mergeAndPublishRooms();
			if (streamsChanged) mergeAndPublishStreams();
		}, 1e3);
		return () => {
			clearInterval(discoverySweepInterval);
			unsubscribeWs();
			unsubscribeRooms();
			unsubscribeLiveStreams();
		};
	}, [
		firebaseAuthLoading,
		firebaseUser?.uid,
		discoveryRefreshEpoch
	]);
	const shouldSubscribeReels = deviceMode === "admin" || currentScreen === "moments" || currentScreen === "upload" || currentScreen === "admin_dashboard";
	(0, import_react.useEffect)(() => {
		if (firebaseAuthLoading || !shouldSubscribeReels) return;
		const uidKey = firebaseUser?.uid || "guest";
		const readLikedSet = () => {
			try {
				const raw = window.localStorage.getItem(`alphamate_liked_reels_${uidKey}`);
				const parsed = raw ? JSON.parse(raw) : [];
				return new Set(Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : []);
			} catch {
				return /* @__PURE__ */ new Set();
			}
		};
		const unsubscribeReels = subscribeToActiveReels((remoteReels) => {
			if (remoteReels && remoteReels.length > 0) {
				const likedSet = readLikedSet();
				setVideos((prevLocal) => {
					const prevLikedById = /* @__PURE__ */ new Map();
					prevLocal.forEach((p) => {
						if (p.isLiked) prevLikedById.set(p.id, true);
					});
					const remotePosts = remoteReels.map((reel) => ({
						id: reel.id,
						user: {
							id: reel.creator?.id || reel.uid,
							uniqueId: reel.creator?.uniqueId || reel.uid.slice(0, 8),
							username: reel.creator?.username || "creator",
							displayName: reel.creator?.displayName || "Alpha Creator",
							avatar: reel.creator?.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
							bio: "",
							followersCount: 0,
							followingCount: 0,
							likesCount: reel.likesCount || 0,
							level: Number(reel.creator?.level ?? 0),
							xp: 0,
							nextLevelXp: 5e4,
							vipTier: Number(reel.creator?.vipTier ?? 0),
							coins: 0,
							diamonds: 0,
							isVerified: !!reel.creator?.isVerified,
							isAccountVerified: !!reel.creator?.isAccountVerified,
							greenTick: !!reel.creator?.isAccountVerified
						},
						videoUrl: reel.videoUrl,
						videoKey: reel.videoKey,
						thumbnail: reel.thumbnailUrl || reel.creator?.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
						title: reel.title || reel.caption || "Alpha Moment",
						description: reel.caption || "",
						tags: reel.tags || ["#AlphaMoments"],
						likes: Math.max(0, reel.likesCount || 0),
						commentsCount: Math.max(0, reel.commentsCount || 0),
						sharesCount: Math.max(0, reel.sharesCount || 0),
						viewsCount: Math.max(0, reel.viewsCount || 0),
						musicTitle: reel.musicTitle,
						musicArtist: reel.musicArtist,
						isLiked: likedSet.has(reel.id) || prevLikedById.get(reel.id) === true,
						feedCategory: "For You",
						timestamp: reel.createdAt ? new Date(reel.createdAt).toLocaleDateString() : "Just now",
						postType: "video"
					}));
					const remoteIds = new Set(remotePosts.map((r) => r.id));
					const remoteUrls = new Set(remotePosts.map((r) => r.videoUrl).filter(Boolean));
					const localOnly = prevLocal.filter((p) => !remoteIds.has(p.id) && !p.videoKey && (!p.videoUrl || !remoteUrls.has(p.videoUrl)));
					return [...remotePosts, ...localOnly];
				});
			}
		});
		return () => {
			unsubscribeReels();
		};
	}, [
		firebaseAuthLoading,
		firebaseUser?.uid,
		reelsRefreshEpoch,
		shouldSubscribeReels
	]);
	const [leaderboardMonthKey, setLeaderboardMonthKey] = (0, import_react.useState)(() => getCurrentMonthKey());
	const [leaderboardPreviousMonthKey, setLeaderboardPreviousMonthKey] = (0, import_react.useState)(() => getPreviousMonthKey());
	const [leaderboardWeekKey, setLeaderboardWeekKey] = (0, import_react.useState)(() => getCurrentWeekKey());
	const [firestoreLeaderboardEntries, setFirestoreLeaderboardEntries] = (0, import_react.useState)([]);
	const [previousMonthLeaderboardEntries, setPreviousMonthLeaderboardEntries] = (0, import_react.useState)([]);
	const [localLeaderboardOverrides, setLocalLeaderboardOverrides] = (0, import_react.useState)(() => loadLocalLeaderboardOverrides(getCurrentMonthKey()));
	const [previousMonthLocalOverrides, setPreviousMonthLocalOverrides] = (0, import_react.useState)(() => loadLocalLeaderboardOverrides(getPreviousMonthKey()));
	const [showLeaderboardModal, setShowLeaderboardModal] = (0, import_react.useState)(false);
	const [leaderboardInitialScope, setLeaderboardInitialScope] = (0, import_react.useState)("global");
	const pendingTimeSyncMinsRef = import_react.useRef(0);
	const currentUserRef = import_react.useRef(currentUser);
	import_react.useEffect(() => {
		currentUserRef.current = currentUser;
	}, [currentUser]);
	const openLeaderboard = (scope = "global") => {
		setLeaderboardInitialScope(scope);
		setShowLeaderboardModal(true);
	};
	const loadPreviousMonthLeaderboard = async () => {
		const prevKey = getPreviousMonthKey();
		setLeaderboardPreviousMonthKey(prevKey);
		setPreviousMonthLocalOverrides(loadLocalLeaderboardOverrides(prevKey));
		const entries = await fetchMonthlyLeaderboardOnce(prevKey, 200);
		setPreviousMonthLeaderboardEntries(entries);
	};
	const shouldSubscribeLeaderboard = showLeaderboardModal || deviceMode === "admin" || currentScreen === "admin_dashboard";
	(0, import_react.useEffect)(() => {
		pruneExpiredLocalLeaderboardMonths(leaderboardMonthKey, leaderboardPreviousMonthKey);
		setLocalLeaderboardOverrides(loadLocalLeaderboardOverrides(leaderboardMonthKey));
		if (!firebaseUser?.uid || !isEmailVerified) {
			setFirestoreLeaderboardEntries([]);
			return;
		}
		if (!shouldSubscribeLeaderboard) return;
		const unsub = subscribeToMonthlyLeaderboard(leaderboardMonthKey, (entries) => {
			setFirestoreLeaderboardEntries(entries);
		}, 120);
		return () => {
			unsub();
		};
	}, [
		firebaseUser?.uid,
		isEmailVerified,
		leaderboardMonthKey,
		leaderboardPreviousMonthKey,
		leaderboardRefreshEpoch,
		shouldSubscribeLeaderboard
	]);
	(0, import_react.useEffect)(() => {
		if (!isAuthenticated || !firebaseUser?.uid || !isEmailVerified) return;
		const initialUser = currentUserRef.current;
		const initLocal = applyLocalLeaderboardTime(initialUser, 0, leaderboardMonthKey, leaderboardWeekKey);
		setLocalLeaderboardOverrides(initLocal);
		const flushPendingTime = () => {
			if (isFirestoreQuotaExceeded()) return;
			const pending = pendingTimeSyncMinsRef.current;
			if (pending <= 0) return;
			pendingTimeSyncMinsRef.current = 0;
			syncUserTimeSpentToLeaderboard(currentUserRef.current, pending).catch(() => {});
		};
		const interval = setInterval(() => {
			const latestMonth = getCurrentMonthKey();
			const latestPrevMonth = getPreviousMonthKey();
			const latestWeek = getCurrentWeekKey();
			if (latestMonth !== leaderboardMonthKey) {
				setLeaderboardMonthKey(latestMonth);
				setLeaderboardPreviousMonthKey(latestPrevMonth);
				pendingTimeSyncMinsRef.current = 0;
			}
			if (latestWeek !== leaderboardWeekKey) setLeaderboardWeekKey(latestWeek);
			if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
			const nextLocal = applyLocalLeaderboardTime(currentUserRef.current, 1, latestMonth, latestWeek);
			setLocalLeaderboardOverrides(nextLocal);
			pendingTimeSyncMinsRef.current += 1;
			if (pendingTimeSyncMinsRef.current >= 10) flushPendingTime();
		}, 6e4);
		const handleVisibilityChange = () => {
			if (document.visibilityState === "hidden" && pendingTimeSyncMinsRef.current >= 3) flushPendingTime();
		};
		if (typeof document !== "undefined") document.addEventListener("visibilitychange", handleVisibilityChange);
		return () => {
			clearInterval(interval);
			if (typeof document !== "undefined") document.removeEventListener("visibilitychange", handleVisibilityChange);
			flushPendingTime();
		};
	}, [
		isAuthenticated,
		firebaseUser?.uid,
		isEmailVerified,
		leaderboardMonthKey,
		leaderboardWeekKey
	]);
	const [liveStreams, setLiveStreams] = (0, import_react.useState)([]);
	const [activeStream, setActiveStream] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		activeStreamIdRef.current = activeStream?.id || null;
	}, [activeStream?.id]);
	const [activePKBattle, setActivePKBattle] = (0, import_react.useState)(null);
	const [pkScores, setPkScores] = (0, import_react.useState)({
		left: 3420,
		right: 2890
	});
	const [activeGiftBanner, setActiveGiftBanner] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!activeGiftBanner) return;
		const coinsCost = Number(activeGiftBanner.gift.costInCoins ?? activeGiftBanner.gift.coins) || 10;
		const advDurationMs = activeGiftBanner.gift.advancedConfig?.durationMs;
		const ttlMs = advDurationMs ? Math.min(65e3, advDurationMs + 2e3) : coinsCost <= 100 ? 2e3 : 7500;
		const bannerId = activeGiftBanner.id;
		const timer = setTimeout(() => {
			setActiveGiftBanner((prev) => prev?.id === bannerId ? null : prev);
		}, ttlMs);
		return () => clearTimeout(timer);
	}, [activeGiftBanner?.id]);
	const [partyRooms, setPartyRooms] = (0, import_react.useState)([]);
	const [activePartyRoom, setActivePartyRoom] = (0, import_react.useState)(null);
	const [userSeatIndex, setUserSeatIndex] = (0, import_react.useState)(null);
	const [isMicMuted, setIsMicMuted] = (0, import_react.useState)(false);
	const [conversations, setConversations] = (0, import_react.useState)(MOCK_CONVERSATIONS);
	const [activeConversation, setActiveConversation] = (0, import_react.useState)(null);
	const [videos, setVideos] = (0, import_react.useState)(MOCK_VIDEOS);
	const [friendStories, setFriendStories] = (0, import_react.useState)(MOCK_FRIEND_STORIES);
	const [myStories, setMyStories] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("alphamate_my_stories");
			if (saved) {
				const parsed = JSON.parse(saved);
				if (Array.isArray(parsed)) return parsed.filter((s) => s?.id !== "story_me_default");
			}
		} catch {}
		return [];
	});
	const [coins, setCoins] = (0, import_react.useState)(CURRENT_USER.coins);
	const [diamonds, setDiamonds] = (0, import_react.useState)(CURRENT_USER.diamonds);
	const [heldDiamonds, setHeldDiamonds] = (0, import_react.useState)(CURRENT_USER.heldDiamonds || 0);
	const [transactions, setTransactions] = (0, import_react.useState)(MOCK_TRANSACTIONS);
	const coinsRef = (0, import_react.useRef)(CURRENT_USER.coins);
	const diamondsRef = (0, import_react.useRef)(CURRENT_USER.diamonds);
	const pendingGiftTxCountRef = (0, import_react.useRef)(0);
	const giftTxQueueRef = (0, import_react.useRef)(Promise.resolve());
	(0, import_react.useEffect)(() => {
		coinsRef.current = coins;
	}, [coins]);
	(0, import_react.useEffect)(() => {
		diamondsRef.current = diamonds;
	}, [diamonds]);
	const DAILY_CHECKIN_REWARDS = [
		{
			day: 1,
			coins: 50,
			bonus: null
		},
		{
			day: 2,
			coins: 100,
			bonus: null
		},
		{
			day: 3,
			coins: 150,
			bonus: "Silver Badge"
		},
		{
			day: 4,
			coins: 250,
			bonus: "2x XP Booster"
		},
		{
			day: 5,
			coins: 400,
			bonus: null
		},
		{
			day: 6,
			coins: 600,
			bonus: "Exclusive Audio Wave"
		},
		{
			day: 7,
			coins: 1500,
			bonus: "👑 Royal VIP Box",
			isSpecial: true
		}
	];
	const getTodayDateString = () => {
		const d = /* @__PURE__ */ new Date();
		return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
	};
	const getYesterdayDateString = () => {
		const d = /* @__PURE__ */ new Date();
		d.setDate(d.getDate() - 1);
		return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
	};
	const [showDailyCheckInModal, setShowDailyCheckInModal] = (0, import_react.useState)(false);
	const [dailyCheckInState, setDailyCheckInState] = (0, import_react.useState)(() => {
		const today = getTodayDateString();
		try {
			const saved = localStorage.getItem("alphamate_daily_checkin");
			if (saved) {
				const parsed = JSON.parse(saved);
				const isClaimedToday = parsed.lastCheckInDate === today;
				return {
					...parsed,
					isClaimedToday
				};
			}
		} catch {}
		return {
			streak: 0,
			lastCheckInDate: null,
			isClaimedToday: false,
			history: []
		};
	});
	const claimDailyReward = () => {
		const today = getTodayDateString();
		const yesterday = getYesterdayDateString();
		if (dailyCheckInState.lastCheckInDate === today) return {
			success: false,
			coinsAwarded: 0,
			day: dailyCheckInState.streak,
			message: "You have already claimed today’s reward! Come back tomorrow."
		};
		let nextStreak = 1;
		if (dailyCheckInState.lastCheckInDate === yesterday) nextStreak = dailyCheckInState.streak % 7 + 1;
		else if (dailyCheckInState.lastCheckInDate === null) nextStreak = 1;
		else nextStreak = 1;
		const coinsAwarded = (DAILY_CHECKIN_REWARDS.find((r) => r.day === nextStreak) || DAILY_CHECKIN_REWARDS[0]).coins;
		setCoins((prev) => prev + coinsAwarded);
		setCurrentUser((prev) => {
			const updated = {
				...prev,
				coins: prev.coins + coinsAwarded
			};
			saveUserSession(updated);
			return updated;
		});
		const newTx = {
			id: `tx_checkin_${Date.now()}`,
			type: "reward",
			amount: coinsAwarded,
			currency: "coins",
			title: `Day ${nextStreak} Daily Check-In Bonus`,
			date: "Just now",
			status: "completed"
		};
		setTransactions((prev) => [newTx, ...prev]);
		const newNotif = {
			id: `notif_checkin_${Date.now()}`,
			type: "system",
			title: `🎉 Day ${nextStreak} Reward Claimed! (+${coinsAwarded} Coins)`,
			message: `You earned ${coinsAwarded} Alpha Coins! Keep your streak alive tomorrow for even bigger prizes.`,
			timestamp: "Just now",
			isRead: false
		};
		setNotifications((prev) => [newNotif, ...prev]);
		const newState = {
			streak: nextStreak,
			lastCheckInDate: today,
			isClaimedToday: true,
			history: [...dailyCheckInState.history, today]
		};
		setDailyCheckInState(newState);
		try {
			localStorage.setItem("alphamate_daily_checkin", JSON.stringify(newState));
		} catch {}
		return {
			success: true,
			coinsAwarded,
			day: nextStreak,
			message: `Successfully claimed ${coinsAwarded} Coins for Day ${nextStreak}!`
		};
	};
	const [notifications, setNotifications] = (0, import_react.useState)([]);
	const [notificationPreferences, setNotificationPreferences] = (0, import_react.useState)(() => pushService.getPreferences());
	const [showPushSettingsModal, setShowPushSettingsModal] = (0, import_react.useState)(false);
	const [giftTransactions, setGiftTransactions] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("alphamate_gift_transactions");
			if (saved) return JSON.parse(saved);
		} catch {}
		return [];
	});
	const announcedLiveIdsRef = import_react.useRef(/* @__PURE__ */ new Set());
	const seenNotificationIdsRef = import_react.useRef(/* @__PURE__ */ new Set());
	const notificationBootedRef = import_react.useRef(false);
	const [moderationClockMs, setModerationClockMs] = (0, import_react.useState)(() => Date.now());
	const [activeAdminWarning, setActiveAdminWarning] = (0, import_react.useState)(null);
	const [selectedAdminNotification, setSelectedAdminNotification] = (0, import_react.useState)(null);
	const [activeFeatureRestrictionModal, setActiveFeatureRestrictionModal] = (0, import_react.useState)(null);
	const primaryNotifsRef = import_react.useRef([]);
	const adminActionNotifsRef = import_react.useRef([]);
	const transitionNotifsRef = import_react.useRef([]);
	const dismissedWarningIdsRef = import_react.useRef(/* @__PURE__ */ new Set());
	const prevModerationStateRef = import_react.useRef(null);
	const adminModerationState = (0, import_react.useMemo)(() => parseAdminModerationState(currentUser, moderationClockMs), [currentUser, moderationClockMs]);
	const publishMergedNotifications = (0, import_react.useCallback)(() => {
		setNotifications((prev) => {
			const localOnly = prev.filter((p) => p.id.startsWith("local_notif_") && p.sourceCollection !== "profile_transition");
			return mergeAndDeduplicateNotifications([
				primaryNotifsRef.current,
				adminActionNotifsRef.current,
				transitionNotifsRef.current,
				localOnly
			]);
		});
	}, []);
	(0, import_react.useEffect)(() => {
		const nextExpiry = adminModerationState.nextExpiryMs;
		if (!nextExpiry) return;
		const delayMs = Math.min(Math.max(1e3, nextExpiry - Date.now() + 300), 6e4);
		const timer = setTimeout(() => {
			setModerationClockMs(Date.now());
		}, delayMs);
		return () => clearTimeout(timer);
	}, [adminModerationState.nextExpiryMs, moderationClockMs]);
	const [showBadgesModal, setShowBadgesModal] = (0, import_react.useState)(false);
	const openBadgesModal = () => setShowBadgesModal(true);
	const activeBadgeUid = firebaseUser?.uid || currentUser.id || "user_me";
	const [rawBadgeStats, setRawBadgeStats] = (0, import_react.useState)(() => loadLocalUserBadgeStats(activeBadgeUid));
	const activePartySessionMinsRef = import_react.useRef(0);
	const lastSyncedBadgeSigRef = import_react.useRef("");
	const hasHydratedRemoteBadgesRef = import_react.useRef(false);
	const notifiedBadgeUnlocksRef = import_react.useRef(/* @__PURE__ */ new Set());
	const activePartyRoomRef = import_react.useRef(activePartyRoom);
	const activeStreamRef = import_react.useRef(activeStream);
	import_react.useEffect(() => {
		activePartyRoomRef.current = activePartyRoom;
		if (!activePartyRoom) activePartySessionMinsRef.current = 0;
	}, [activePartyRoom]);
	import_react.useEffect(() => {
		activeStreamRef.current = activeStream;
	}, [activeStream]);
	(0, import_react.useEffect)(() => {
		notifiedBadgeUnlocksRef.current.clear();
		hasHydratedRemoteBadgesRef.current = false;
		try {
			lastSyncedBadgeSigRef.current = localStorage.getItem(`alphamate_badge_synced_sig_${activeBadgeUid}`) || "";
		} catch {
			lastSyncedBadgeSigRef.current = "";
		}
		setRawBadgeStats(loadLocalUserBadgeStats(activeBadgeUid));
		if (!firebaseUser?.uid || !isEmailVerified) return;
		const unsubBadges = subscribeToUserBadgeStats(firebaseUser.uid, (remote) => {
			hasHydratedRemoteBadgesRef.current = true;
			if (!remote) return;
			setRawBadgeStats((prev) => {
				const mergedEarned = { ...prev.earnedBadges };
				Object.entries(remote.earnedBadges || {}).forEach(([id, rec]) => {
					const localRec = mergedEarned[id];
					if (!localRec) mergedEarned[id] = rec;
					else {
						const tierRank = {
							bronze: 1,
							silver: 2,
							gold: 3,
							mythic: 4
						};
						mergedEarned[id] = {
							...localRec,
							tier: tierRank[rec.tier] > tierRank[localRec.tier] ? rec.tier : localRec.tier,
							metricValue: Math.max(localRec.metricValue || 0, rec.metricValue || 0),
							unlockedAtMs: Math.min(localRec.unlockedAtMs || Date.now(), rec.unlockedAtMs || Date.now())
						};
					}
				});
				const mergedEquipped = remote.updatedAtMs >= prev.updatedAtMs && remote.equippedBadgeIds.length > 0 ? remote.equippedBadgeIds : prev.equippedBadgeIds.length > 0 ? prev.equippedBadgeIds : remote.equippedBadgeIds;
				return {
					uid: firebaseUser.uid,
					totalGiftCoinsSent: Math.max(prev.totalGiftCoinsSent, remote.totalGiftCoinsSent),
					totalGiftsSentCount: Math.max(prev.totalGiftsSentCount, remote.totalGiftsSentCount),
					totalGiftCoinsReceived: Math.max(prev.totalGiftCoinsReceived, remote.totalGiftCoinsReceived),
					totalDiamondsEarned: Math.max(prev.totalDiamondsEarned, remote.totalDiamondsEarned),
					totalActiveMinutes: Math.max(prev.totalActiveMinutes, remote.totalActiveMinutes),
					partyRoomMinutes: Math.max(prev.partyRoomMinutes, remote.partyRoomMinutes),
					liveStreamMinutes: Math.max(prev.liveStreamMinutes, remote.liveStreamMinutes),
					longestPartySessionMinutes: Math.max(prev.longestPartySessionMinutes, remote.longestPartySessionMinutes),
					bestLeaderboardRank: prev.bestLeaderboardRank && remote.bestLeaderboardRank ? Math.min(prev.bestLeaderboardRank, remote.bestLeaderboardRank) : prev.bestLeaderboardRank || remote.bestLeaderboardRank || null,
					checkInDaysCount: Math.max(prev.checkInDaysCount, remote.checkInDaysCount),
					maxDailyStreak: Math.max(prev.maxDailyStreak, remote.maxDailyStreak),
					postsCreatedCount: Math.max(prev.postsCreatedCount, remote.postsCreatedCount),
					equippedBadgeIds: mergedEquipped.slice(0, 3),
					earnedBadges: mergedEarned,
					updatedAt: remote.updatedAt || prev.updatedAt,
					updatedAtMs: Math.max(prev.updatedAtMs || 0, remote.updatedAtMs || 0)
				};
			});
		});
		return () => {
			unsubBadges();
		};
	}, [
		activeBadgeUid,
		firebaseUser?.uid,
		isEmailVerified
	]);
	(0, import_react.useEffect)(() => {
		if (!isAuthenticated) return;
		const interval = setInterval(() => {
			if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
			const inParty = Boolean(activePartyRoomRef.current);
			const inLive = Boolean(activeStreamRef.current);
			if (inParty) activePartySessionMinsRef.current += 1;
			setRawBadgeStats((prev) => ({
				...prev,
				uid: activeBadgeUid,
				totalActiveMinutes: prev.totalActiveMinutes + 1,
				partyRoomMinutes: prev.partyRoomMinutes + (inParty ? 1 : 0),
				liveStreamMinutes: prev.liveStreamMinutes + (inLive ? 1 : 0),
				longestPartySessionMinutes: Math.max(prev.longestPartySessionMinutes, activePartySessionMinsRef.current),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
				updatedAtMs: Date.now()
			}));
		}, 6e4);
		return () => clearInterval(interval);
	}, [isAuthenticated, activeBadgeUid]);
	const badgeLeaderboardSnapshot = (0, import_react.useMemo)(() => {
		const currentMerged = buildMergedLeaderboardList({
			firestoreEntries: firestoreLeaderboardEntries,
			localOverrides: localLeaderboardOverrides,
			currentUser,
			activeUid: activeBadgeUid,
			monthKey: leaderboardMonthKey,
			currentWeekKey: leaderboardWeekKey,
			scope: "global",
			metric: "overall",
			isCurrentMonth: true
		});
		const prevEntry = previousMonthLeaderboardEntries.find((e) => e.uid === activeBadgeUid || e.uid === currentUser.id) || previousMonthLocalOverrides[activeBadgeUid] || previousMonthLocalOverrides[currentUser.id] || null;
		return {
			currentEntry: currentMerged.myEntry,
			currentRank: currentMerged.myRank,
			prevEntry
		};
	}, [
		firestoreLeaderboardEntries,
		localLeaderboardOverrides,
		previousMonthLeaderboardEntries,
		previousMonthLocalOverrides,
		currentUser,
		activeBadgeUid,
		leaderboardMonthKey,
		leaderboardWeekKey
	]);
	const evaluatedBadgeResult = (0, import_react.useMemo)(() => evaluateHistoricalBadges({
		uid: activeBadgeUid,
		storedStats: rawBadgeStats,
		currentUser,
		giftTransactions,
		walletTransactions: transactions,
		videos,
		dailyCheckInState,
		currentLeaderboardEntry: badgeLeaderboardSnapshot.currentEntry,
		previousLeaderboardEntry: badgeLeaderboardSnapshot.prevEntry,
		currentLeaderboardRank: badgeLeaderboardSnapshot.currentRank
	}), [
		activeBadgeUid,
		rawBadgeStats,
		currentUser,
		giftTransactions,
		transactions,
		videos,
		dailyCheckInState,
		badgeLeaderboardSnapshot
	]);
	(0, import_react.useEffect)(() => {
		const nextStats = evaluatedBadgeResult.nextStats;
		saveLocalUserBadgeStats(nextStats);
		const earnedSignature = Object.entries(nextStats.earnedBadges).map(([k, v]) => `${k}:${v.tier}`).sort().join(",");
		const minuteBucket = Math.floor((nextStats.totalActiveMinutes || 0) / 10);
		const sig = [
			nextStats.uid,
			nextStats.totalGiftCoinsSent,
			nextStats.totalGiftsSentCount,
			nextStats.totalGiftCoinsReceived,
			nextStats.totalDiamondsEarned,
			minuteBucket,
			nextStats.bestLeaderboardRank || 0,
			nextStats.checkInDaysCount,
			nextStats.maxDailyStreak,
			nextStats.postsCreatedCount,
			nextStats.equippedBadgeIds.join(","),
			earnedSignature
		].join("|");
		const prevEquippedJoined = (currentUserRef.current.equippedBadgeIds || []).join(",");
		const nextEquippedJoined = nextStats.equippedBadgeIds.join(",");
		if (isAuthenticated && prevEquippedJoined !== nextEquippedJoined) setCurrentUser((prev) => {
			const updated = {
				...prev,
				equippedBadgeIds: nextStats.equippedBadgeIds
			};
			try {
				localStorage.setItem("alphamate_current_user", JSON.stringify(updated));
			} catch {}
			return updated;
		});
		if (isAuthenticated && hasHydratedRemoteBadgesRef.current && firebaseUser?.uid === nextStats.uid && isEmailVerified && !isFirestoreQuotaExceeded() && sig !== lastSyncedBadgeSigRef.current) {
			lastSyncedBadgeSigRef.current = sig;
			syncUserBadgeStatsToFirestore(nextStats).then((synced) => {
				if (synced) try {
					localStorage.setItem(`alphamate_badge_synced_sig_${nextStats.uid}`, sig);
				} catch {}
			}).catch(() => {});
			if (prevEquippedJoined !== nextEquippedJoined) {
				syncUserProfileToFirestore({
					...currentUserRef.current,
					id: firebaseUser.uid,
					equippedBadgeIds: nextStats.equippedBadgeIds
				}, { background: true }).catch(() => {});
				syncUserTimeSpentToLeaderboard({
					...currentUserRef.current,
					equippedBadgeIds: nextStats.equippedBadgeIds
				}, 0).catch(() => {});
			}
		}
		if (isAuthenticated && !firebaseAuthLoading && evaluatedBadgeResult.newlyUnlockedIds.length > 0) evaluatedBadgeResult.newlyUnlockedIds.forEach((badgeId) => {
			const tier = nextStats.earnedBadges[badgeId]?.tier || "bronze";
			const key = `${nextStats.uid}:${badgeId}:${tier}`;
			if (notifiedBadgeUnlocksRef.current.has(key)) return;
			notifiedBadgeUnlocksRef.current.add(key);
			const def = BADGE_BY_ID[badgeId];
			if (!def) return;
			const notifId = `local_notif_badge_${badgeId}_${Date.now()}`;
			const badgeNotif = {
				id: notifId,
				type: "system",
				category: "walletAndSystem",
				title: `🏅 Badge Unlocked: ${def.name}`,
				message: `You earned the ${tier.toUpperCase()} tier "${def.name}" icon based on your Alpha Mate history!`,
				timestamp: "Just now",
				createdAtMs: Date.now(),
				isRead: false,
				screen: "profile"
			};
			setNotifications((prev) => [badgeNotif, ...prev]);
			pushService.notifyForeground({
				id: notifId,
				title: badgeNotif.title,
				body: badgeNotif.message,
				data: {
					type: "system",
					screen: "profile"
				}
			});
		});
	}, [
		evaluatedBadgeResult,
		isAuthenticated,
		firebaseAuthLoading,
		firebaseUser?.uid,
		isEmailVerified
	]);
	const toggleEquipUserBadge = (badgeId) => {
		const nextStats = evaluatedBadgeResult.nextStats;
		if (!Boolean(nextStats.earnedBadges[badgeId])) return {
			success: false,
			message: "Earn at least the Bronze tier of this badge before equipping it."
		};
		const currentlyEquipped = nextStats.equippedBadgeIds || [];
		const isEquipped = currentlyEquipped.includes(badgeId);
		let updatedEquipped;
		if (isEquipped) updatedEquipped = currentlyEquipped.filter((id) => id !== badgeId);
		else {
			if (currentlyEquipped.length >= 3) return {
				success: false,
				message: `You can display up to 3 badges on your profile. Unequip one first.`
			};
			updatedEquipped = [...currentlyEquipped, badgeId];
		}
		const updatedStats = {
			...nextStats,
			equippedBadgeIds: updatedEquipped,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
			updatedAtMs: Date.now()
		};
		setRawBadgeStats(updatedStats);
		saveLocalUserBadgeStats(updatedStats);
		setCurrentUser((prev) => {
			const updated = {
				...prev,
				equippedBadgeIds: updatedEquipped
			};
			try {
				localStorage.setItem("alphamate_current_user", JSON.stringify(updated));
			} catch {}
			return updated;
		});
		if (firebaseUser?.uid && isEmailVerified && !isFirestoreQuotaExceeded()) {
			syncUserBadgeStatsToFirestore(updatedStats).catch(() => {});
			syncUserProfileToFirestore({
				...currentUserRef.current,
				id: firebaseUser.uid,
				equippedBadgeIds: updatedEquipped
			}, { background: true }).catch(() => {});
			syncUserTimeSpentToLeaderboard({
				...currentUserRef.current,
				equippedBadgeIds: updatedEquipped
			}, 0).catch(() => {});
		}
		const def = BADGE_BY_ID[badgeId];
		return {
			success: true,
			message: isEquipped ? `Removed "${def?.name || badgeId}" from your profile display.` : `Equipped "${def?.name || badgeId}" icon on your profile!`
		};
	};
	(0, import_react.useEffect)(() => {
		if (!firebaseUser?.uid || !isEmailVerified) {
			seenNotificationIdsRef.current.clear();
			notificationBootedRef.current = false;
			primaryNotifsRef.current = [];
			adminActionNotifsRef.current = [];
			transitionNotifsRef.current = [];
			dismissedWarningIdsRef.current.clear();
			prevModerationStateRef.current = null;
			setNotifications([]);
			setActiveAdminWarning(null);
			setSelectedAdminNotification(null);
			setActiveFeatureRestrictionModal(null);
			return;
		}
		const uid = firebaseUser.uid;
		firebaseUser.email?.toLowerCase();
		const sessionStartedAt = Date.now();
		primaryNotifsRef.current = [];
		adminActionNotifsRef.current = [];
		transitionNotifsRef.current = [];
		seenNotificationIdsRef.current.clear();
		notificationBootedRef.current = false;
		dismissedWarningIdsRef.current.clear();
		setNotifications([]);
		setActiveAdminWarning(null);
		const dispatchIncomingAlert = (n, isBoot) => {
			if (seenNotificationIdsRef.current.has(n.id)) return;
			seenNotificationIdsRef.current.add(n.id);
			if (!n.isRead && (n.actionKind === "admin_warning" || n.type === "admin_warning") && !dismissedWarningIdsRef.current.has(n.id)) setActiveAdminWarning((prev) => {
				if (prev && (prev.createdAtMs || 0) >= (n.createdAtMs || 0)) return prev;
				return n;
			});
			if (isBoot) return;
			const createdMs = n.createdAtMs || 0;
			if (!n.isRead && createdMs >= sessionStartedAt - 3e4) pushService.notifyForeground({
				id: n.id,
				title: n.actionTitle || n.title,
				body: n.message,
				data: {
					type: n.type,
					category: n.category,
					screen: n.screen,
					tab: n.tab,
					roomId: n.roomId,
					streamId: n.streamId,
					reelId: n.reelId,
					chatId: n.chatId,
					senderId: n.senderId,
					isAdminAction: n.isAdminAction,
					notificationId: n.id
				}
			}, Boolean(n.isAdminAction));
		};
		const unsubProfile = subscribeToUserProfile(uid, (remoteProfile) => {
			if (!remoteProfile) return;
			const hasInFlightGifts = pendingGiftTxCountRef.current > 0;
			if (!hasInFlightGifts) {
				if (typeof remoteProfile.coins === "number") {
					coinsRef.current = remoteProfile.coins;
					setCoins(remoteProfile.coins);
				}
				if (typeof remoteProfile.diamonds === "number") {
					diamondsRef.current = remoteProfile.diamonds;
					setDiamonds(remoteProfile.diamonds);
				}
			}
			if (typeof remoteProfile.heldDiamonds === "number") setHeldDiamonds(remoteProfile.heldDiamonds);
			if (remoteProfile.notificationPreferences) {
				const syncedPrefs = pushService.setLocalPreferences({
					...DEFAULT_NOTIFICATION_PREFERENCES,
					...remoteProfile.notificationPreferences,
					categories: {
						...DEFAULT_NOTIFICATION_PREFERENCES.categories,
						...remoteProfile.notificationPreferences.categories || {}
					}
				});
				setNotificationPreferences(syncedPrefs);
			}
			setCurrentUser((prev) => {
				const resolvedBlueTick = resolveUserBlueTickVerified(remoteProfile, prev.isVerified);
				const resolvedGreenTick = resolveUserGreenTickVerified(remoteProfile, Boolean(prev.isAccountVerified || prev.greenTick || isEmailVerified));
				const nextCoins = !hasInFlightGifts && typeof remoteProfile.coins === "number" ? remoteProfile.coins : prev.coins;
				const nextDiamonds = !hasInFlightGifts && typeof remoteProfile.diamonds === "number" ? remoteProfile.diamonds : prev.diamonds;
				let nextLevel = prev.level;
				let nextXp = prev.xp;
				let nextTotalCoinsSpent = prev.totalCoinsSpent;
				let nextLevelXp = prev.nextLevelXp;
				let nextVipTier = prev.vipTier;
				if (!hasInFlightGifts) {
					const remoteSpent = getEffectiveCoinsSpent({
						totalCoinsSpent: typeof remoteProfile.totalCoinsSpent === "number" ? remoteProfile.totalCoinsSpent : prev.totalCoinsSpent,
						xp: typeof remoteProfile.xp === "number" ? remoteProfile.xp : prev.xp,
						level: typeof remoteProfile.level === "number" ? remoteProfile.level : prev.level
					});
					const remoteStats = getLevelProgressStats({
						totalCoinsSpent: remoteSpent,
						xp: remoteSpent,
						level: typeof remoteProfile.level === "number" ? remoteProfile.level : prev.level
					});
					nextLevel = remoteStats.level;
					nextXp = remoteSpent;
					nextTotalCoinsSpent = remoteSpent;
					nextLevelXp = remoteStats.nextLevelTargetCoins;
					nextVipTier = Math.max(typeof remoteProfile.vipTier === "number" ? remoteProfile.vipTier : prev.vipTier, remoteStats.vipTierFromLevel);
				}
				const updatedUser = {
					...prev,
					coins: nextCoins,
					diamonds: nextDiamonds,
					level: nextLevel,
					xp: nextXp,
					totalCoinsSpent: nextTotalCoinsSpent,
					nextLevelXp,
					vipTier: nextVipTier,
					heldDiamonds: typeof remoteProfile.heldDiamonds === "number" ? remoteProfile.heldDiamonds : prev.heldDiamonds,
					notificationPreferences: remoteProfile.notificationPreferences || prev.notificationPreferences,
					equippedBadgeIds: Array.isArray(remoteProfile.equippedBadgeIds) ? remoteProfile.equippedBadgeIds : prev.equippedBadgeIds,
					isVerified: resolvedBlueTick,
					isAccountVerified: resolvedGreenTick,
					greenTick: resolvedGreenTick,
					emailOtpVerified: typeof remoteProfile.emailOtpVerified === "boolean" ? remoteProfile.emailOtpVerified : prev.emailOtpVerified,
					blueTick: remoteProfile.blueTick,
					hasBlueTick: remoteProfile.hasBlueTick,
					verificationStatus: remoteProfile.verificationStatus,
					verificationUpdatedAt: remoteProfile.verificationUpdatedAt,
					verificationReason: remoteProfile.verificationReason,
					accountStatus: remoteProfile.accountStatus ?? prev.accountStatus,
					isBlocked: remoteProfile.isBlocked,
					blocked: remoteProfile.blocked,
					isBanned: remoteProfile.isBanned,
					banned: remoteProfile.banned,
					blockReason: remoteProfile.blockReason,
					blockedAt: remoteProfile.blockedAt,
					blockedBy: remoteProfile.blockedBy,
					isSuspended: remoteProfile.isSuspended,
					suspended: remoteProfile.suspended,
					suspensionReason: remoteProfile.suspensionReason,
					suspensionDuration: remoteProfile.suspensionDuration,
					suspendedAt: remoteProfile.suspendedAt,
					suspendedUntil: remoteProfile.suspendedUntil,
					suspensionExpiresAt: remoteProfile.suspensionExpiresAt,
					isPermanentSuspension: remoteProfile.isPermanentSuspension,
					liveDisabled: remoteProfile.liveDisabled,
					liveSuspended: remoteProfile.liveSuspended,
					liveRestricted: remoteProfile.liveRestricted,
					liveAccess: remoteProfile.liveAccess,
					canGoLive: remoteProfile.canGoLive,
					liveRestrictionReason: remoteProfile.liveRestrictionReason,
					liveSuspendedUntil: remoteProfile.liveSuspendedUntil,
					partyDisabled: remoteProfile.partyDisabled,
					partySuspended: remoteProfile.partySuspended,
					partyRestricted: remoteProfile.partyRestricted,
					partyAccess: remoteProfile.partyAccess,
					canJoinParty: remoteProfile.canJoinParty,
					canCreateParty: remoteProfile.canCreateParty,
					partyRestrictionReason: remoteProfile.partyRestrictionReason,
					partySuspendedUntil: remoteProfile.partySuspendedUntil,
					moderation: remoteProfile.moderation ?? null,
					restrictions: remoteProfile.restrictions ?? null,
					latestWarning: remoteProfile.latestWarning ?? null,
					warnings: Array.isArray(remoteProfile.warnings) ? remoteProfile.warnings : void 0,
					lastAdminAction: remoteProfile.lastAdminAction ?? null,
					agencyId: typeof remoteProfile.agencyId === "string" && remoteProfile.agencyId.trim() ? remoteProfile.agencyId.trim() : typeof remoteProfile.hostAgencyId === "string" && remoteProfile.hostAgencyId.trim() ? remoteProfile.hostAgencyId.trim() : void 0,
					agencyName: typeof remoteProfile.agencyName === "string" && remoteProfile.agencyName.trim() ? remoteProfile.agencyName.trim() : typeof remoteProfile.hostAgencyName === "string" && remoteProfile.hostAgencyName.trim() ? remoteProfile.hostAgencyName.trim() : void 0,
					agencyCode: typeof remoteProfile.agencyCode === "string" && remoteProfile.agencyCode.trim() ? remoteProfile.agencyCode.trim() : typeof remoteProfile.hostAgencyCode === "string" && remoteProfile.hostAgencyCode.trim() ? remoteProfile.hostAgencyCode.trim() : void 0,
					agencyTag: typeof remoteProfile.agencyTag === "string" && remoteProfile.agencyTag.trim() ? remoteProfile.agencyTag.trim() : typeof remoteProfile.hostAgencyTag === "string" && remoteProfile.hostAgencyTag.trim() ? remoteProfile.hostAgencyTag.trim() : void 0,
					hostAgencyStatus: typeof remoteProfile.hostAgencyStatus === "string" && remoteProfile.hostAgencyStatus.trim() ? remoteProfile.hostAgencyStatus.trim() : void 0,
					agencyOwnerId: typeof remoteProfile.agencyOwnerId === "string" && remoteProfile.agencyOwnerId.trim() ? remoteProfile.agencyOwnerId.trim() : void 0,
					agencyOwnerName: typeof remoteProfile.agencyOwnerName === "string" && remoteProfile.agencyOwnerName.trim() ? remoteProfile.agencyOwnerName.trim() : void 0,
					agencyJoinedAt: typeof remoteProfile.agencyJoinedAt === "string" && remoteProfile.agencyJoinedAt.trim() ? remoteProfile.agencyJoinedAt.trim() : void 0,
					isAgencyHost: typeof remoteProfile.isAgencyHost === "boolean" ? remoteProfile.isAgencyHost : Boolean(remoteProfile.agencyId || remoteProfile.hostAgencyId)
				};
				cacheCurrentUserSnippet(updatedUser);
				return updatedUser;
			});
		});
		const unsubNotifs = subscribeToUserNotifications(uid, (remoteItems) => {
			const typedItems = remoteItems.filter((item) => !item.recipientId || item.recipientId === uid);
			primaryNotifsRef.current = typedItems;
			publishMergedNotifications();
			const isBoot = !notificationBootedRef.current;
			if (isBoot) notificationBootedRef.current = true;
			typedItems.forEach((n) => dispatchIncomingAlert(n, isBoot));
		});
		let disposed = false;
		const secondaryUnsubs = [];
		const secondaryTimer = window.setTimeout(() => {
			if (disposed) return;
			secondaryUnsubs.push(subscribeToUserAdminActionCollections(uid, (adminItems) => {
				const scopedItems = adminItems.filter((item) => !item.recipientId || item.recipientId === uid);
				adminActionNotifsRef.current = scopedItems;
				publishMergedNotifications();
				scopedItems.forEach((n) => dispatchIncomingAlert(n, !notificationBootedRef.current));
			}));
			secondaryUnsubs.push(subscribeToMyFollowEdges(uid, (edges) => {
				setFollowingUserIds(edges.followingIds);
				setFollowerUserIds(edges.followerIds);
			}));
		}, 300);
		return () => {
			disposed = true;
			window.clearTimeout(secondaryTimer);
			unsubProfile();
			unsubNotifs();
			secondaryUnsubs.forEach((u) => {
				try {
					u();
				} catch {}
			});
		};
	}, [
		firebaseUser?.uid,
		firebaseUser?.email,
		isEmailVerified,
		userSyncRefreshEpoch,
		publishMergedNotifications
	]);
	const shouldSubscribeUserDirectory = deviceMode === "admin" || currentScreen === "search" || currentScreen === "chat" || currentScreen === "chat_conversation" || currentScreen === "admin_dashboard" || currentScreen === "agency_management" || currentScreen === "party_room" || currentScreen === "live_stream" || currentScreen === "pk_battle" || currentScreen === "profile";
	(0, import_react.useEffect)(() => {
		if (!firebaseUser?.uid || !isEmailVerified || !shouldSubscribeUserDirectory) return;
		return subscribeToRealUsers((usersList) => {
			setRealUsers(usersList);
			setRegisteredUsers(usersList);
		}, void 0, {
			maxUsers: 80,
			forceRefresh: userSyncRefreshEpoch > 0
		});
	}, [
		firebaseUser?.uid,
		isEmailVerified,
		shouldSubscribeUserDirectory,
		userSyncRefreshEpoch
	]);
	const shouldSubscribeFinancialLedgers = deviceMode === "admin" || currentScreen === "wallet" || currentScreen === "profile" || currentScreen === "store" || currentScreen === "levels" || currentScreen === "agency_management" || currentScreen === "admin_dashboard";
	(0, import_react.useEffect)(() => {
		const uid = firebaseUser?.uid;
		if (!uid || !isEmailVerified || !shouldSubscribeFinancialLedgers) return;
		const isAdmin = (firebaseUser?.email || "").toLowerCase() === "alphamateapp@gmail.com";
		const unsubGifts = subscribeToGiftTransactions({
			userId: uid,
			isAdmin
		}, (remoteGifts) => {
			const normalized = remoteGifts;
			setGiftTransactions((prev) => {
				const remoteIds = new Set(normalized.map((g) => g.id));
				const localDemoOnly = prev.filter((g) => !remoteIds.has(g.id) && g.id.startsWith("local_gift_"));
				const merged = [...normalized, ...localDemoOnly];
				try {
					localStorage.setItem("alphamate_gift_transactions", JSON.stringify(merged.slice(0, 100)));
				} catch {}
				return merged;
			});
		});
		const unsubWallet = subscribeToUserWalletTransactions(uid, (remoteWalletTxs) => {
			const normalized = remoteWalletTxs.map((tx) => {
				const ms = Number(tx.createdAtMs) || Date.now();
				const dateLabel = new Date(ms).toLocaleString(void 0, {
					month: "short",
					day: "numeric",
					hour: "2-digit",
					minute: "2-digit"
				});
				return {
					id: String(tx.id),
					type: tx.type || "recharge",
					amount: Number(tx.amount) || 0,
					currency: tx.currency === "diamonds" ? "diamonds" : "coins",
					walletType: tx.walletType === "earnings" ? "earnings" : "gifting",
					direction: tx.direction === "debit" ? "debit" : "credit",
					balanceBefore: typeof tx.balanceBefore === "number" ? tx.balanceBefore : void 0,
					balanceAfter: typeof tx.balanceAfter === "number" ? tx.balanceAfter : void 0,
					referenceId: tx.referenceId,
					title: String(tx.title || "Wallet Transaction"),
					date: dateLabel,
					createdAtMs: ms,
					status: tx.status === "pending" ? "pending" : "completed"
				};
			});
			setTransactions((prev) => {
				const remoteIds = new Set(normalized.map((item) => item.id));
				const remoteRefs = new Set(normalized.map((item) => item.referenceId).filter(Boolean));
				const localOnly = prev.filter((item) => {
					if (remoteIds.has(item.id)) return false;
					if (item.referenceId && remoteRefs.has(item.referenceId)) return false;
					if (item.id.startsWith("tx_gift_") || item.id.startsWith("tx_earn_")) return false;
					return true;
				});
				return [...normalized, ...localOnly].sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
			});
		});
		return () => {
			unsubGifts();
			unsubWallet();
		};
	}, [
		firebaseUser?.uid,
		firebaseUser?.email,
		isEmailVerified,
		shouldSubscribeFinancialLedgers
	]);
	const shouldSubscribeApprovedAgencies = deviceMode === "admin" || currentScreen === "home" || currentScreen === "wallet" || currentScreen === "agency_management" || currentScreen === "profile" || currentScreen === "admin_dashboard";
	(0, import_react.useEffect)(() => {
		if (!firebaseUser?.uid || !isEmailVerified || !shouldSubscribeApprovedAgencies) return;
		return subscribeToApprovedAgencies((docs) => {
			setApprovedAgencyDocs(docs);
		});
	}, [
		firebaseUser?.uid,
		isEmailVerified,
		shouldSubscribeApprovedAgencies
	]);
	const shouldSubscribeAgencyManagement = deviceMode === "admin" || currentScreen === "agency_management" || currentScreen === "wallet" || currentScreen === "profile" || currentScreen === "admin_dashboard";
	(0, import_react.useEffect)(() => {
		const uid = firebaseUser?.uid;
		if (!uid || !isEmailVerified || !shouldSubscribeAgencyManagement) return;
		const isAdmin = (firebaseUser?.email || "").toLowerCase() === "alphamateapp@gmail.com";
		const unsubs = [];
		unsubs.push(isAdmin ? subscribeToAllAgencyApplications((apps) => {
			setAgencyApplications(apps);
		}) : subscribeToMyAgencyApplications(uid, (apps) => {
			setAgencyApplications(apps);
		}));
		unsubs.push(subscribeToAgencyTransactions({
			senderUid: uid,
			isAdmin
		}, (remoteAgencyTxs) => {
			const mapped = remoteAgencyTxs.map((tx) => {
				const ms = Number(tx.createdAtMs) || Date.now();
				const dateLabel = new Date(ms).toLocaleString(void 0, {
					month: "short",
					day: "numeric",
					hour: "2-digit",
					minute: "2-digit"
				});
				return {
					id: String(tx.id),
					type: tx.type === "order_delivery" ? "order_delivery" : "direct_send",
					agencyId: tx.agencyId,
					agencyName: tx.agencyName,
					agencyCode: tx.agencyCode,
					senderUid: tx.senderUid,
					recipientId: String(tx.recipientId || ""),
					recipientUniqueId: String(tx.recipientUniqueId || tx.recipientId || ""),
					recipientName: String(tx.recipientName || "Alpha Mate User"),
					recipientAvatar: String(tx.recipientAvatar || ""),
					coins: Number(tx.coins) || 0,
					previousAgencyBalance: typeof tx.previousAgencyBalance === "number" ? tx.previousAgencyBalance : void 0,
					remainingBalance: Number(tx.remainingBalance) || 0,
					previousRecipientCoins: typeof tx.previousRecipientCoins === "number" ? tx.previousRecipientCoins : void 0,
					nextRecipientCoins: typeof tx.nextRecipientCoins === "number" ? tx.nextRecipientCoins : void 0,
					timestamp: dateLabel,
					createdAtMs: ms,
					referenceId: tx.referenceId
				};
			});
			setAgencyTransactions(mapped);
			try {
				localStorage.setItem("alphamate_agency_transactions", JSON.stringify(mapped.slice(0, 100)));
			} catch {}
		}));
		unsubs.push(subscribeToMyHostAgencyRequests(uid, (rawReqs) => {
			const normalized = rawReqs.map((r) => normalizeHostAgencyRequestDoc(r)).filter((r) => Boolean(r));
			setMyHostAgencyRequests(normalized);
		}));
		if (isAdmin) unsubs.push(subscribeToAllHostAgencyRequests((rawReqs) => {
			const normalized = rawReqs.map((r) => normalizeHostAgencyRequestDoc(r)).filter((r) => Boolean(r));
			setHostJoinRequests(normalized);
		}));
		return () => {
			unsubs.forEach((u) => {
				try {
					u();
				} catch {}
			});
		};
	}, [
		firebaseUser?.uid,
		firebaseUser?.email,
		isEmailVerified,
		shouldSubscribeAgencyManagement
	]);
	(0, import_react.useEffect)(() => {
		const uid = firebaseUser?.uid;
		if (!uid || !isEmailVerified) return;
		const prevEntry = prevModerationStateRef.current;
		if (prevEntry && prevEntry.uid === uid) {
			const transitions = buildProfileTransitionNotifications(prevEntry.state, adminModerationState, uid);
			if (transitions.length > 0) {
				transitionNotifsRef.current = mergeAndDeduplicateNotifications([transitions, transitionNotifsRef.current]);
				publishMergedNotifications();
				transitions.forEach((n) => {
					pushService.notifyForeground({
						id: n.id,
						title: n.actionTitle || n.title,
						body: n.message,
						data: {
							type: n.type,
							screen: "notifications",
							isAdminAction: true,
							notificationId: n.id
						}
					}, true);
				});
			}
		}
		prevModerationStateRef.current = {
			uid,
			state: adminModerationState
		};
		const profWarn = adminModerationState.latestWarning;
		if (profWarn && !profWarn.isRead && !dismissedWarningIdsRef.current.has(profWarn.id)) {
			const warnItem = {
				id: profWarn.id,
				type: "admin_warning",
				category: "walletAndSystem",
				recipientId: uid,
				senderId: "alpha_mate_admin",
				senderName: profWarn.adminLabel,
				title: profWarn.title || "OFFICIAL ADMIN WARNING",
				message: profWarn.message,
				isRead: false,
				createdAtMs: profWarn.createdAtMs,
				timestamp: "Just now",
				isAdminAction: true,
				actionKind: "admin_warning",
				actionType: "admin_warning",
				actionTitle: "OFFICIAL ADMIN WARNING",
				actionTaken: "Official Admin Warning Issued",
				reason: profWarn.reason,
				adminName: profWarn.adminName,
				adminLabel: profWarn.adminLabel,
				adminEmail: profWarn.adminEmail,
				adminMessage: profWarn.message,
				currentStatus: adminModerationState.currentAccountStatusLabel,
				restrictionScope: "warning",
				actionDateMs: profWarn.createdAtMs,
				sourceCollection: "profile_transition",
				dedupKey: `admin_warning:${profWarn.reason.toLowerCase().slice(0, 48)}:${Math.floor(profWarn.createdAtMs / 15e3)}`
			};
			transitionNotifsRef.current = mergeAndDeduplicateNotifications([[warnItem], transitionNotifsRef.current]);
			publishMergedNotifications();
			setActiveAdminWarning((prev) => prev || warnItem);
		}
		if (adminModerationState.isAccountBlocked || adminModerationState.isAccountSuspended) {
			if (activeStreamRef.current) {
				p2pStreamingEngine.stopHostBroadcast(activeStreamRef.current.id, true).catch(() => {});
				p2pStreamingEngine.unsubscribeFromRemoteBroadcast(activeStreamRef.current.id, true).catch(() => {});
				setActiveStream(null);
			}
			if (activePartyRoomRef.current) {
				agoraPartyEngine.stopPartyVoice(activePartyRoomRef.current.id, true).catch(() => {});
				setActivePartyRoom(null);
				setUserSeatIndex(null);
				setIsMicMuted(false);
			}
			setActiveConversation(null);
			return;
		}
		if (adminModerationState.isLiveRestricted && adminModerationState.liveRestriction) {
			if (activeStreamRef.current) {
				const s = activeStreamRef.current;
				realtimeSocket.leaveRoom("live", s.id);
				p2pStreamingEngine.stopHostBroadcast(s.id, true).catch(() => {});
				p2pStreamingEngine.unsubscribeFromRemoteBroadcast(s.id, true).catch(() => {});
				if (s.host?.id === uid) deleteLiveStreamFromFirestore(s.id).catch(() => {});
				setActiveStream(null);
				setCurrentScreenState("home");
				setActiveFeatureRestrictionModal({
					scope: "live",
					detail: adminModerationState.liveRestriction
				});
			}
		}
		if (adminModerationState.isPartyRestricted && adminModerationState.partyRestriction) {
			if (activePartyRoomRef.current) {
				const r = activePartyRoomRef.current;
				realtimeSocket.leaveRoom("party", r.id);
				agoraPartyEngine.stopPartyVoice(r.id, true).catch(() => {});
				setActivePartyRoom(null);
				setUserSeatIndex(null);
				setIsMicMuted(false);
				setCurrentScreenState("home");
				setActiveFeatureRestrictionModal({
					scope: "party",
					detail: adminModerationState.partyRestriction
				});
			}
		}
	}, [
		adminModerationState,
		firebaseUser?.uid,
		isEmailVerified,
		publishMergedNotifications
	]);
	const updateNotificationPreferences = async (prefs) => {
		const uid = firebaseUser?.uid || (currentUser?.id && !currentUser.id.startsWith("user_") ? currentUser.id : null);
		const normalized = await pushService.saveAndSyncPreferences(uid, prefs);
		setNotificationPreferences(normalized);
		setCurrentUser((prev) => {
			const updated = {
				...prev,
				notificationPreferences: normalized
			};
			saveUserSession(updated, isAuthenticated);
			return updated;
		});
		if (firebaseUser?.uid) updateUserNotificationPreferencesFirestore(firebaseUser.uid, normalized).catch(() => {});
	};
	const toggleMasterNotifications = async (enabled) => {
		if (enabled) {
			await pushService.requestPermissions().catch(() => {});
			if (firebaseUser?.uid) await pushService.syncTokenToUserDoc(firebaseUser.uid).catch(() => {});
		}
		await updateNotificationPreferences({
			...notificationPreferences,
			enabled,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		});
	};
	const sendNotificationToUser = async (params) => {
		const targetId = String(params.recipientId || "").trim();
		if (!targetId) return;
		if (firebaseUser?.uid && /^[a-zA-Z0-9_-]{1,128}$/.test(targetId) && !targetId.startsWith("user_demo_")) sendFirestoreNotification({
			...params,
			senderName: params.senderName || currentUser.displayName,
			senderAvatar: params.senderAvatar || currentUser.avatar
		}).catch(() => {});
		if (targetId === currentUser.id && !firebaseUser?.uid) {
			const localId = `local_notif_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
			const item = {
				id: localId,
				type: params.type,
				category: params.category,
				title: params.title,
				message: params.message,
				senderId: currentUser.id,
				senderName: params.senderName || currentUser.displayName,
				senderAvatar: params.senderAvatar || currentUser.avatar,
				recipientId: targetId,
				screen: params.screen,
				tab: params.tab,
				roomId: params.roomId,
				streamId: params.streamId,
				reelId: params.reelId,
				chatId: params.chatId,
				timestamp: "Just now",
				createdAtMs: Date.now(),
				isRead: false
			};
			setNotifications((prev) => [item, ...prev]);
			pushService.notifyForeground({
				id: localId,
				title: params.title,
				body: params.message,
				data: {
					type: params.type,
					screen: params.screen,
					tab: params.tab,
					roomId: params.roomId,
					streamId: params.streamId,
					reelId: params.reelId,
					chatId: params.chatId
				}
			});
		}
	};
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [customLogoUrl, setCustomLogoUrlState] = (0, import_react.useState)(() => {
		try {
			return localStorage.getItem("alphamate_custom_logo") || null;
		} catch {
			return null;
		}
	});
	const setCustomLogoUrl = (url) => {
		setCustomLogoUrlState(url);
		try {
			if (url) localStorage.setItem("alphamate_custom_logo", url);
			else localStorage.removeItem("alphamate_custom_logo");
		} catch {}
	};
	const LEGACY_FAKE_AGENCY_IDS = (0, import_react.useMemo)(() => /* @__PURE__ */ new Set([
		"agency_alpha_official",
		"agency_royal_talent",
		"agency_star_hosts",
		"agency_phoenix_crew"
	]), []);
	(0, import_react.useEffect)(() => {
		try {
			[
				"alphamate_agency_profile",
				"alphamate_all_host_agencies",
				"alphamate_host_agency_profile"
			].forEach((key) => {
				const raw = localStorage.getItem(key);
				if (!raw) return;
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed)) {
					if (parsed.some((item) => LEGACY_FAKE_AGENCY_IDS.has(String(item?.agencyId || "")))) localStorage.removeItem(key);
				} else if (parsed && LEGACY_FAKE_AGENCY_IDS.has(String(parsed?.agencyId || ""))) localStorage.removeItem(key);
			});
		} catch {}
	}, [LEGACY_FAKE_AGENCY_IDS]);
	const [approvedAgencyDocs, setApprovedAgencyDocs] = (0, import_react.useState)([]);
	const [agencyApplications, setAgencyApplications] = (0, import_react.useState)([]);
	const [agencyOrders, setAgencyOrders] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("alphamate_agency_orders");
			if (saved) {
				const parsed = JSON.parse(saved);
				if (Array.isArray(parsed)) return parsed.filter((o) => !String(o?.buyerId || "").endsWith("_demo"));
			}
		} catch {}
		return [];
	});
	const [agencyTransactions, setAgencyTransactions] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("alphamate_agency_transactions");
			if (saved) {
				const parsed = JSON.parse(saved);
				if (Array.isArray(parsed)) return parsed.filter((t) => !String(t?.recipientId || "").endsWith("_demo"));
			}
		} catch {}
		return [];
	});
	(0, import_react.useEffect)(() => {
		if (!firebaseUser?.uid || !isEmailVerified) {
			setApprovedAgencyDocs([]);
			setAgencyApplications([]);
		}
	}, [firebaseUser?.uid, isEmailVerified]);
	const getStoredAgencyPin = (0, import_react.useCallback)((uid, agencyId) => {
		if (!uid || !agencyId) return "";
		try {
			return localStorage.getItem(`alphamate_agency_pin_${uid}_${agencyId}`) || "";
		} catch {
			return "";
		}
	}, []);
	const setStoredAgencyPin = (0, import_react.useCallback)((uid, agencyId, nextPin) => {
		if (!uid || !agencyId) return;
		try {
			localStorage.setItem(`alphamate_agency_pin_${uid}_${agencyId}`, nextPin);
		} catch {}
	}, []);
	const normalizedAgencies = (0, import_react.useMemo)(() => {
		return approvedAgencyDocs.map((docItem) => normalizeOfficialAgencyDoc(docItem)).filter((item) => Boolean(item));
	}, [approvedAgencyDocs]);
	const officialCoinSellerProfiles = (0, import_react.useMemo)(() => {
		const activeUid = firebaseUser?.uid || currentUser.id;
		return normalizedAgencies.filter((item) => item.type === "coin_seller" && item.status === "active").map((item) => {
			const storedPin = item.ownerUserId === activeUid ? getStoredAgencyPin(activeUid, item.agencyId) : "";
			return {
				agencyId: item.agencyId,
				agencyName: item.agencyName,
				agencyCode: item.agencyCode,
				badge: item.badge || "Official Coin Seller Agency",
				logo: item.logo,
				ownerUserId: item.ownerUserId,
				ownerName: item.ownerName,
				ownerUniqueId: item.ownerUniqueId,
				ownerAvatar: item.ownerAvatar,
				agencyBalance: item.agencyBalance,
				pin: storedPin,
				isPinSet: Boolean(storedPin) || item.isPinSet,
				whatsappNumber: item.whatsappNumber,
				whatsappDisplay: item.whatsappDisplay,
				hasValidWhatsApp: item.hasValidWhatsApp,
				isOfficial: item.isOfficial,
				slogan: item.slogan,
				status: item.status,
				paymentMethods: item.paymentMethods,
				rates: item.rates
			};
		});
	}, [
		normalizedAgencies,
		firebaseUser?.uid,
		currentUser.id,
		getStoredAgencyPin
	]);
	const officialCoinSellerAgencies = (0, import_react.useMemo)(() => {
		return officialCoinSellerProfiles.filter((p) => p.status === "active").map((p) => ({
			id: p.agencyId,
			agencyCode: p.agencyCode,
			name: p.agencyName,
			tagline: p.slogan || "Official Coin Seller Agency",
			logo: p.logo || "",
			badge: "Diamond Certified",
			badgeColor: "#F59E0B",
			ownerUserId: p.ownerUserId,
			ownerName: p.ownerName,
			ownerAvatar: p.ownerAvatar,
			whatsappNumber: p.whatsappNumber,
			whatsappDisplay: p.whatsappDisplay,
			hasValidWhatsApp: Boolean(p.hasValidWhatsApp),
			status: p.status || "active",
			agencyBalance: p.agencyBalance,
			rating: 5,
			ordersCompleted: p.agencyBalance > 0 ? "Official Stock Active" : "Official Licensed",
			bonusOffer: p.agencyBalance > 0 ? `Available Stock: ${p.agencyBalance.toLocaleString()} Coins` : "Official Coin Seller Agency",
			avgDeliveryTime: "Active",
			paymentMethods: p.paymentMethods && p.paymentMethods.length > 0 ? p.paymentMethods : p.hasValidWhatsApp ? ["In-App Chat", "WhatsApp Direct"] : ["In-App Chat"],
			rates: p.rates && p.rates.length > 0 ? p.rates : []
		}));
	}, [officialCoinSellerProfiles]);
	const allHostAgencies = (0, import_react.useMemo)(() => {
		return normalizedAgencies.filter((item) => item.type === "host_agency" && item.status === "active").map((item) => ({
			agencyId: item.agencyId,
			agencyName: item.agencyName,
			agencyCode: item.agencyCode,
			agencyTag: item.agencyTag,
			tagColor: item.tagColor,
			badge: item.badge || "Official Host Agency",
			logo: item.logo,
			ownerUserId: item.ownerUserId,
			ownerName: item.ownerName,
			ownerUniqueId: item.ownerUniqueId,
			ownerAvatar: item.ownerAvatar,
			whatsappNumber: item.whatsappNumber,
			whatsappDisplay: item.whatsappDisplay,
			hasValidWhatsApp: item.hasValidWhatsApp,
			defaultCommissionRate: item.defaultCommissionRate,
			minWeeklyHours: item.minWeeklyHours,
			slogan: item.slogan,
			isOfficial: item.isOfficial,
			activeHostsCount: item.totalHosts,
			totalHosts: item.totalHosts,
			status: item.status
		}));
	}, [normalizedAgencies]);
	const agencyProfile = (0, import_react.useMemo)(() => {
		const activeUid = firebaseUser?.uid || currentUser.id;
		if (!activeUid) return null;
		return officialCoinSellerProfiles.find((a) => a.ownerUserId === activeUid) || null;
	}, [
		officialCoinSellerProfiles,
		firebaseUser?.uid,
		currentUser.id
	]);
	const hostAgencyProfile = (0, import_react.useMemo)(() => {
		const activeUid = firebaseUser?.uid || currentUser.id;
		if (!activeUid) return null;
		return allHostAgencies.find((a) => a.ownerUserId === activeUid) || null;
	}, [
		allHostAgencies,
		firebaseUser?.uid,
		currentUser.id
	]);
	const saveAgencyOrders = (orders) => {
		setAgencyOrders(orders);
		try {
			localStorage.setItem("alphamate_agency_orders", JSON.stringify(orders));
		} catch {}
	};
	const agencyTransferInFlightRef = (0, import_react.useRef)(false);
	const findUserByIdOrUsername = (query) => {
		if (!query || !query.trim()) return null;
		const clean = query.trim().replace(/^@/, "").toLowerCase();
		const matched = (realUsers.length > 0 ? realUsers : registeredUsers).find((u) => u.uniqueId && u.uniqueId.toLowerCase() === clean || u.username && u.username.toLowerCase() === clean || u.displayName && u.displayName.toLowerCase() === clean || u.email && u.email.toLowerCase() === clean || u.id && u.id.toLowerCase() === clean);
		if (matched) return matched;
		if (currentUser.uniqueId.toLowerCase() === clean || currentUser.username.toLowerCase() === clean || currentUser.displayName.toLowerCase() === clean || currentUser.email && currentUser.email.toLowerCase() === clean || currentUser.id.toLowerCase() === clean) return currentUser;
		return null;
	};
	const findUserByIdOrUsernameAsync = async (query) => {
		const localHit = findUserByIdOrUsername(query);
		if (localHit && !localHit.id.startsWith("user_")) return localHit;
		const remoteDoc = await findRealUserInFirestore(query);
		if (!remoteDoc) return localHit;
		return {
			...CURRENT_USER,
			...remoteDoc,
			id: String(remoteDoc.id),
			uniqueId: String(remoteDoc.uniqueId || remoteDoc.id),
			username: String(remoteDoc.username || remoteDoc.displayName || "user"),
			displayName: String(remoteDoc.displayName || remoteDoc.username || "Alpha Mate User"),
			avatar: String(remoteDoc.avatar || ""),
			coins: Math.max(0, Math.floor(Number(remoteDoc.coins ?? 0) || 0)),
			diamonds: Math.max(0, Math.floor(Number(remoteDoc.diamonds ?? 0) || 0)),
			level: Number(remoteDoc.level ?? 1) || 1,
			vipTier: Number(remoteDoc.vipTier ?? 0) || 0
		};
	};
	const sendAgencyCoins = async (recipientQuery, amount, pin, idempotencyKey) => {
		if (!agencyProfile || !firebaseUser?.uid) return {
			success: false,
			message: "Only an Admin-approved Coin Seller Agency owner can send agency coins."
		};
		if (!agencyProfile.pin) return {
			success: false,
			message: "Please set your 4-digit Agency Security PIN first in Security PIN Settings."
		};
		if (pin !== agencyProfile.pin) return {
			success: false,
			message: "Invalid 4-digit security PIN. Please try again."
		};
		const numericAmount = Number(amount);
		const safeAmount = Math.floor(numericAmount);
		if (!Number.isFinite(numericAmount) || numericAmount !== safeAmount || safeAmount <= 0) return {
			success: false,
			message: "Please enter a valid whole coin amount greater than zero."
		};
		if (safeAmount > agencyProfile.agencyBalance) return {
			success: false,
			message: `Insufficient agency stock. Available stock: ${agencyProfile.agencyBalance.toLocaleString()} Coins.`
		};
		if (agencyTransferInFlightRef.current) return {
			success: false,
			message: "A transfer is already being processed. Please wait a moment."
		};
		agencyTransferInFlightRef.current = true;
		try {
			const recipient = await findUserByIdOrUsernameAsync(recipientQuery);
			if (!recipient || !recipient.id || recipient.id.startsWith("user_")) return {
				success: false,
				message: "Real Alpha Mate user not found in Firestore. Please check the exact User ID, username, or email."
			};
			const committed = await transferAgencyCoinsAtomicInFirestore({
				agencyId: agencyProfile.agencyId,
				recipientId: recipient.id,
				amount: safeAmount,
				type: "direct_send",
				idempotencyKey,
				senderName: currentUser.displayName || agencyProfile.agencyName
			});
			setApprovedAgencyDocs((prev) => prev.map((d) => d.agencyId === agencyProfile.agencyId ? {
				...d,
				agencyBalance: committed.remainingBalance,
				coinBalance: committed.remainingBalance,
				coins: committed.remainingBalance
			} : d));
			if (committed.recipientId === currentUser.id) {
				setCoins(committed.nextRecipientCoins);
				setCurrentUser((prev) => {
					const updated = {
						...prev,
						coins: committed.nextRecipientCoins
					};
					saveUserSession(updated, isAuthenticated);
					return updated;
				});
			}
			const newTx = {
				id: committed.txId,
				type: "direct_send",
				agencyId: committed.agencyId,
				agencyName: committed.agencyName,
				agencyCode: committed.agencyCode,
				senderUid: committed.senderUid,
				recipientId: committed.recipientId,
				recipientUniqueId: committed.recipientUniqueId,
				recipientName: committed.recipientName,
				recipientAvatar: committed.recipientAvatar,
				coins: committed.coins,
				previousAgencyBalance: committed.previousAgencyBalance,
				remainingBalance: committed.remainingBalance,
				previousRecipientCoins: committed.previousRecipientCoins,
				nextRecipientCoins: committed.nextRecipientCoins,
				timestamp: "Just now",
				createdAtMs: committed.createdAtMs,
				referenceId: committed.referenceId
			};
			setAgencyTransactions((prev) => {
				const deduped = [newTx, ...prev.filter((t) => t.id !== newTx.id)];
				try {
					localStorage.setItem("alphamate_agency_transactions", JSON.stringify(deduped.slice(0, 100)));
				} catch {}
				return deduped;
			});
			return {
				success: true,
				message: `Successfully transferred ${committed.coins.toLocaleString()} Coins to ${committed.recipientName}'s Gifting Wallet (${committed.recipientUniqueId}). Remaining agency stock: ${committed.remainingBalance.toLocaleString()} Coins.`,
				tx: newTx
			};
		} catch (err) {
			return {
				success: false,
				message: err instanceof Error && err.message ? err.message : "Coin transfer failed. No balances were changed. Please try again."
			};
		} finally {
			agencyTransferInFlightRef.current = false;
		}
	};
	const deliverAgencyOrder = async (orderId, pin) => {
		if (!agencyProfile || !firebaseUser?.uid) return {
			success: false,
			message: "Only an Admin-approved Coin Seller Agency owner can fulfill orders."
		};
		if (!agencyProfile.pin) return {
			success: false,
			message: "Please configure your 4-digit Agency Security PIN first."
		};
		if (pin !== agencyProfile.pin) return {
			success: false,
			message: "Invalid 4-digit security PIN. Please try again."
		};
		const order = agencyOrders.find((o) => o.id === orderId);
		if (!order) return {
			success: false,
			message: "Order not found."
		};
		if (order.status === "delivered") return {
			success: false,
			message: "This order has already been delivered."
		};
		const totalCoinsToCredit = Math.floor(Number(order.coins || 0) + Number(order.bonusCoins || 0));
		if (totalCoinsToCredit <= 0 || totalCoinsToCredit > agencyProfile.agencyBalance) return {
			success: false,
			message: `Insufficient agency stock to fulfill order. Required: ${totalCoinsToCredit.toLocaleString()} Coins, Available: ${agencyProfile.agencyBalance.toLocaleString()} Coins.`
		};
		if (agencyTransferInFlightRef.current) return {
			success: false,
			message: "Another agency transfer is currently in progress. Please wait."
		};
		agencyTransferInFlightRef.current = true;
		try {
			const resolvedBuyer = (order.buyerId && !order.buyerId.startsWith("user_") ? await findUserByIdOrUsernameAsync(order.buyerId) : null) || (order.buyerUniqueId ? await findUserByIdOrUsernameAsync(order.buyerUniqueId) : null);
			if (!resolvedBuyer || !resolvedBuyer.id || resolvedBuyer.id.startsWith("user_")) return {
				success: false,
				message: "Buyer account could not be verified in Firestore. Order not fulfilled."
			};
			const committed = await transferAgencyCoinsAtomicInFirestore({
				agencyId: agencyProfile.agencyId,
				recipientId: resolvedBuyer.id,
				amount: totalCoinsToCredit,
				type: "order_delivery",
				orderId: order.id,
				idempotencyKey: `order_${order.id}`,
				senderName: currentUser.displayName || agencyProfile.agencyName
			});
			setApprovedAgencyDocs((prev) => prev.map((d) => d.agencyId === agencyProfile.agencyId ? {
				...d,
				agencyBalance: committed.remainingBalance,
				coinBalance: committed.remainingBalance,
				coins: committed.remainingBalance
			} : d));
			if (committed.recipientId === currentUser.id) {
				setCoins(committed.nextRecipientCoins);
				setCurrentUser((prev) => {
					const updated = {
						...prev,
						coins: committed.nextRecipientCoins
					};
					saveUserSession(updated, isAuthenticated);
					return updated;
				});
			}
			const updatedOrders = agencyOrders.map((o) => o.id === orderId ? {
				...o,
				status: "delivered",
				deliveredAt: "Just now"
			} : o);
			saveAgencyOrders(updatedOrders);
			const newTx = {
				id: committed.txId,
				type: "order_delivery",
				agencyId: committed.agencyId,
				agencyName: committed.agencyName,
				agencyCode: committed.agencyCode,
				senderUid: committed.senderUid,
				recipientId: committed.recipientId,
				recipientUniqueId: committed.recipientUniqueId,
				recipientName: committed.recipientName,
				recipientAvatar: committed.recipientAvatar,
				coins: committed.coins,
				previousAgencyBalance: committed.previousAgencyBalance,
				remainingBalance: committed.remainingBalance,
				previousRecipientCoins: committed.previousRecipientCoins,
				nextRecipientCoins: committed.nextRecipientCoins,
				timestamp: "Just now",
				createdAtMs: committed.createdAtMs,
				referenceId: committed.referenceId
			};
			setAgencyTransactions((prev) => {
				const deduped = [newTx, ...prev.filter((t) => t.id !== newTx.id)];
				try {
					localStorage.setItem("alphamate_agency_transactions", JSON.stringify(deduped.slice(0, 100)));
				} catch {}
				return deduped;
			});
			return {
				success: true,
				message: `Order ${order.orderNo} fulfilled! ${committed.coins.toLocaleString()} Coins credited to ${committed.recipientName}'s Gifting Wallet.`
			};
		} catch (err) {
			return {
				success: false,
				message: err instanceof Error && err.message ? err.message : "Order delivery failed. Agency stock was not deducted."
			};
		} finally {
			agencyTransferInFlightRef.current = false;
		}
	};
	const rejectAgencyOrder = (orderId, reason) => {
		const updatedOrders = agencyOrders.map((o) => o.id === orderId ? {
			...o,
			status: "rejected",
			note: reason || "Receipt verification rejected"
		} : o);
		saveAgencyOrders(updatedOrders);
		return {
			success: true,
			message: "Order has been marked as rejected."
		};
	};
	const updateAgencyProfile = (updates) => {
		if (!agencyProfile) return;
		const { agencyBalance: _ignoredBalance, pin: _ignoredPin, ownerUserId: _ignoredOwner, ...safeUpdates } = updates;
		setApprovedAgencyDocs((prev) => prev.map((d) => d.agencyId === agencyProfile.agencyId ? {
			...d,
			...safeUpdates
		} : d));
		updateApprovedAgencySettingsInFirestore(agencyProfile.agencyId, safeUpdates).catch((err) => {
			console.warn("Update agency profile error:", err);
		});
	};
	const setAgencySecurityPin = (oldPin, newPin) => {
		if (!agencyProfile || !firebaseUser?.uid) return {
			success: false,
			message: "Approved Coin Seller Agency ownership required."
		};
		if (agencyProfile.pin && oldPin !== agencyProfile.pin) return {
			success: false,
			message: "Current PIN is incorrect."
		};
		if (!/^\d{4}$/.test(newPin)) return {
			success: false,
			message: "New PIN must be exactly 4 digits (0-9)."
		};
		setStoredAgencyPin(firebaseUser.uid, agencyProfile.agencyId, newPin);
		setApprovedAgencyDocs((prev) => prev.map((d) => d.agencyId === agencyProfile.agencyId ? {
			...d,
			isPinSet: true
		} : d));
		updateApprovedAgencySettingsInFirestore(agencyProfile.agencyId, { isPinSet: true }).catch(() => {});
		return {
			success: true,
			message: "4-digit Security PIN saved securely."
		};
	};
	const createBuyerCoinOrder = (orderData) => {
		const newOrder = {
			...orderData,
			id: `order_${Date.now()}`,
			orderNo: `ORD-${Math.floor(1e3 + Math.random() * 9e3)}`,
			status: "pending",
			createdAt: "Just now"
		};
		saveAgencyOrders([newOrder, ...agencyOrders]);
		return newOrder;
	};
	const [agencyHosts, setAgencyHosts] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("alphamate_agency_hosts");
			if (saved) {
				const parsed = JSON.parse(saved);
				if (Array.isArray(parsed)) return parsed.filter((h) => !String(h?.userId || "").endsWith("_demo"));
			}
		} catch {}
		return [];
	});
	const [hostJoinRequests, setHostJoinRequests] = (0, import_react.useState)([]);
	const [myHostAgencyRequests, setMyHostAgencyRequests] = (0, import_react.useState)([]);
	const hostAgencyMembership = (0, import_react.useMemo)(() => resolveUserHostAgencyMembership(currentUser, myHostAgencyRequests, allHostAgencies), [
		currentUser,
		myHostAgencyRequests,
		allHostAgencies
	]);
	(0, import_react.useEffect)(() => {
		const ownerUid = firebaseUser?.uid;
		const ownedAgencyId = hostAgencyProfile?.agencyId;
		if (!ownerUid || !ownedAgencyId || !isEmailVerified) return;
		const unsubReqs = subscribeToAgencyOwnerHostRequests(ownerUid, ownedAgencyId, (rawReqs) => {
			const normalized = rawReqs.map((r) => normalizeHostAgencyRequestDoc(r)).filter((r) => Boolean(r));
			setHostJoinRequests(normalized);
		});
		const unsubMembers = subscribeToAgencyHostMembers(ownedAgencyId, (memberDocs) => {
			setAgencyHosts((prev) => {
				const prevByUid = new Map(prev.map((h) => [h.userId, h]));
				return memberDocs.map((docData) => {
					const uid = String(docData.id || docData.uid || "");
					const existing = prevByUid.get(uid);
					return {
						id: existing?.id || `host_member_${uid}`,
						userId: uid,
						uniqueId: String(docData.uniqueId || existing?.uniqueId || ""),
						displayName: String(docData.displayName || existing?.displayName || "Alpha Mate Host"),
						username: String(docData.username || existing?.username || ""),
						avatar: String(docData.avatar || existing?.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
						level: Number(docData.level || existing?.level || 1),
						agencyId: ownedAgencyId,
						agencyName: hostAgencyProfile.agencyName,
						agencyTag: hostAgencyProfile.agencyTag,
						weeklyTargetDiamonds: existing?.weeklyTargetDiamonds ?? 5e5,
						currentProgressDiamonds: existing?.currentProgressDiamonds ?? Number(docData.diamonds || 0),
						targetStatus: existing?.targetStatus ?? "pending",
						weeklyHoursStreamed: existing?.weeklyHoursStreamed ?? 0,
						weeklyTargetHours: existing?.weeklyTargetHours ?? hostAgencyProfile.minWeeklyHours,
						weeklyEarnings: existing?.weeklyEarnings ?? 0,
						commissionRate: existing?.commissionRate ?? hostAgencyProfile.defaultCommissionRate,
						isLive: Boolean(docData.isLive ?? existing?.isLive),
						joinedDate: typeof docData.agencyJoinedAt === "string" && docData.agencyJoinedAt ? new Date(docData.agencyJoinedAt).toLocaleDateString() : existing?.joinedDate || "Active Member",
						resignationRequested: existing?.resignationRequested,
						resignationReason: existing?.resignationReason
					};
				});
			});
		});
		return () => {
			unsubReqs();
			unsubMembers();
		};
	}, [
		firebaseUser?.uid,
		isEmailVerified,
		hostAgencyProfile?.agencyId,
		hostAgencyProfile?.agencyName,
		hostAgencyProfile?.agencyTag,
		hostAgencyProfile?.minWeeklyHours,
		hostAgencyProfile?.defaultCommissionRate
	]);
	const saveAgencyHosts = (hosts) => {
		setAgencyHosts(hosts);
		try {
			localStorage.setItem("alphamate_agency_hosts", JSON.stringify(hosts));
		} catch {}
	};
	const saveHostJoinRequests = (reqs) => {
		setHostJoinRequests(reqs);
		try {
			localStorage.setItem("alphamate_host_join_requests", JSON.stringify(reqs));
		} catch {}
	};
	const updateHostAgencyProfile = (updates) => {
		if (!hostAgencyProfile) return;
		const { ownerUserId: _ignoredOwner, agencyId: _ignoredId, ...safeUpdates } = updates;
		setApprovedAgencyDocs((prev) => prev.map((d) => d.agencyId === hostAgencyProfile.agencyId ? {
			...d,
			...safeUpdates
		} : d));
		updateApprovedAgencySettingsInFirestore(hostAgencyProfile.agencyId, safeUpdates).catch((err) => {
			console.warn("Update host agency profile error:", err);
		});
	};
	const setHostWeeklyTarget = (hostId, targetDiamonds, targetHours) => {
		const updated = agencyHosts.map((h) => {
			if (h.id === hostId || h.userId === hostId) {
				const nextStatus = h.currentProgressDiamonds >= targetDiamonds ? "achieved" : "pending";
				return {
					...h,
					weeklyTargetDiamonds: targetDiamonds,
					weeklyTargetHours: targetHours || h.weeklyTargetHours,
					targetStatus: nextStatus
				};
			}
			return h;
		});
		saveAgencyHosts(updated);
	};
	const updateHostCommission = (hostId, commissionRate) => {
		const updated = agencyHosts.map((h) => h.id === hostId || h.userId === hostId ? {
			...h,
			commissionRate
		} : h);
		saveAgencyHosts(updated);
	};
	const updateHostContract = (hostId, targetDiamonds, targetHours, commissionRate) => {
		const updated = agencyHosts.map((h) => {
			if (h.id === hostId || h.userId === hostId) {
				const nextStatus = h.currentProgressDiamonds >= targetDiamonds ? "achieved" : "pending";
				return {
					...h,
					weeklyTargetDiamonds: targetDiamonds,
					weeklyTargetHours: targetHours,
					commissionRate,
					targetStatus: nextStatus
				};
			}
			return h;
		});
		saveAgencyHosts(updated);
	};
	const toggleHostLiveStatus = (hostId) => {
		const updated = agencyHosts.map((h) => h.id === hostId || h.userId === hostId ? {
			...h,
			isLive: !h.isLive
		} : h);
		saveAgencyHosts(updated);
	};
	const approveHostJoinRequest = (requestId, targetDiamonds = 5e5, commissionRate = 15, targetHours) => {
		const isAdminUser = (firebaseUser?.email || "").toLowerCase() === "alphamateapp@gmail.com" || currentUser.id === "user_admin";
		const req = hostJoinRequests.find((r) => r.id === requestId);
		if (!req) return {
			success: false,
			message: "Request not found"
		};
		const targetAgency = hostAgencyProfile || allHostAgencies.find((a) => a.agencyId === req.agencyId) || null;
		if (!isAdminUser && !hostAgencyProfile) return {
			success: false,
			message: "Approved Host Agency ownership or Admin access required."
		};
		const resolvedAgencyId = req.agencyId || targetAgency?.agencyId || "";
		const resolvedAgencyName = req.agencyName || targetAgency?.agencyName || "Official Host Agency";
		const resolvedAgencyCode = req.agencyCode || targetAgency?.agencyCode || "";
		const resolvedAgencyTag = req.agencyTag || targetAgency?.agencyTag || "HOST";
		const resolvedOwnerId = req.agencyOwnerId || targetAgency?.ownerUserId || firebaseUser?.uid || "";
		const resolvedOwnerName = targetAgency?.ownerName || currentUser.displayName;
		if (!agencyHosts.some((h) => h.userId === req.userId) && resolvedAgencyId) {
			const newHost = {
				id: `host_member_${req.userId || Date.now()}`,
				userId: req.userId,
				uniqueId: req.uniqueId,
				displayName: req.displayName,
				username: req.username,
				avatar: req.avatar,
				level: req.level,
				agencyId: resolvedAgencyId,
				agencyName: resolvedAgencyName,
				agencyTag: resolvedAgencyTag,
				weeklyTargetDiamonds: targetDiamonds,
				currentProgressDiamonds: 0,
				targetStatus: "pending",
				weeklyHoursStreamed: 0,
				weeklyTargetHours: targetHours || req.expectedHours || targetAgency?.minWeeklyHours || 15,
				weeklyEarnings: 0,
				commissionRate,
				isLive: false,
				joinedDate: "Joined just now"
			};
			saveAgencyHosts([newHost, ...agencyHosts]);
		}
		saveHostJoinRequests(hostJoinRequests.map((r) => r.id === requestId ? {
			...r,
			status: "approved"
		} : r));
		reviewHostAgencyRequestInFirestore({
			id: req.id,
			applicantUid: req.applicantUid || req.userId,
			userId: req.userId,
			agencyId: resolvedAgencyId,
			agencyName: resolvedAgencyName,
			agencyCode: resolvedAgencyCode,
			agencyTag: resolvedAgencyTag,
			agencyOwnerId: resolvedOwnerId
		}, "approve", {
			ownerName: resolvedOwnerName,
			syncUserDoc: isAdminUser
		}).catch((err) => {
			console.warn("Firestore host agency request approval failed:", err);
		});
		return {
			success: true,
			message: `${req.displayName} approved for ${resolvedAgencyName} [${resolvedAgencyTag}]!`
		};
	};
	const rejectHostJoinRequest = (requestId, reason = "Application was not approved at this time.") => {
		const isAdminUser = (firebaseUser?.email || "").toLowerCase() === "alphamateapp@gmail.com" || currentUser.id === "user_admin";
		const req = hostJoinRequests.find((r) => r.id === requestId);
		saveHostJoinRequests(hostJoinRequests.map((r) => r.id === requestId ? {
			...r,
			status: "rejected",
			rejectionReason: reason
		} : r));
		if (req) reviewHostAgencyRequestInFirestore({
			id: req.id,
			applicantUid: req.applicantUid || req.userId,
			userId: req.userId,
			agencyId: req.agencyId,
			agencyName: req.agencyName,
			agencyCode: req.agencyCode,
			agencyTag: req.agencyTag,
			agencyOwnerId: req.agencyOwnerId
		}, "reject", {
			rejectionReason: reason,
			syncUserDoc: isAdminUser
		}).catch((err) => {
			console.warn("Firestore host agency request rejection failed:", err);
		});
		return {
			success: true,
			message: "Host application has been rejected."
		};
	};
	const removeHostFromAgency = (hostId, _reason) => {
		const target = agencyHosts.find((h) => h.id === hostId || h.userId === hostId);
		if (!target) return {
			success: false,
			message: "Host not found"
		};
		saveAgencyHosts(agencyHosts.filter((h) => h.id !== hostId && h.userId !== hostId));
		return {
			success: true,
			message: `${target.displayName} has been released from the agency.`
		};
	};
	const requestHostResignation = (reason) => {
		saveAgencyHosts(agencyHosts.map((h) => h.userId === currentUser.id || h.uniqueId === currentUser.uniqueId ? {
			...h,
			resignationRequested: true,
			resignationReason: reason
		} : h));
		return {
			success: true,
			message: "Your resignation request has been submitted to your agency admin for review."
		};
	};
	const submitHostJoinRequest = async (agencyId, whatsapp, experience, expectedHours) => {
		const uid = firebaseUser?.uid;
		if (!uid || !isEmailVerified) return {
			success: false,
			message: "Please sign in with a verified Alpha Mate account before applying to a Host Agency."
		};
		if (hostAgencyMembership.isActiveMember) return {
			success: false,
			message: `You are already an active member of ${hostAgencyMembership.agencyName || "an Official Host Agency"}.`
		};
		const existingPending = myHostAgencyRequests.find((r) => r.status === "pending");
		if (existingPending) return {
			success: false,
			message: `You already have a Pending Application for ${existingPending.agencyName || "a Host Agency"}. Please wait for Super Admin approval.`
		};
		const targetAgency = allHostAgencies.find((a) => a.agencyId === agencyId && a.status === "active");
		if (!targetAgency) return {
			success: false,
			message: "Selected Host Agency is no longer active or available."
		};
		const nowMs = Date.now();
		const requestId = `hreq_${uid.slice(0, 8)}_${nowMs}`;
		try {
			await submitHostAgencyRequestToFirestore({
				id: requestId,
				applicantUid: uid,
				userDocId: uid,
				uniqueId: currentUser.uniqueId,
				displayName: currentUser.displayName,
				username: currentUser.username,
				avatar: currentUser.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
				level: currentUser.level || 1,
				agencyId: targetAgency.agencyId,
				agencyName: targetAgency.agencyName,
				agencyCode: targetAgency.agencyCode,
				agencyTag: targetAgency.agencyTag,
				agencyOwnerId: targetAgency.ownerUserId,
				whatsapp: whatsapp.trim(),
				experience: experience.trim() || "Aspiring live host ready to meet weekly targets",
				expectedHours,
				createdAt: new Date(nowMs).toISOString(),
				createdAtMs: nowMs
			});
		} catch (err) {
			return {
				success: false,
				message: typeof err?.message === "string" && err.message.trim() ? err.message : "Could not submit application. Please try again."
			};
		}
		const optimisticReq = {
			id: requestId,
			applicantUid: uid,
			userId: uid,
			userDocId: uid,
			uniqueId: currentUser.uniqueId,
			displayName: currentUser.displayName,
			username: currentUser.username,
			avatar: currentUser.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
			level: currentUser.level || 1,
			agencyId: targetAgency.agencyId,
			agencyName: targetAgency.agencyName,
			agencyCode: targetAgency.agencyCode,
			agencyTag: targetAgency.agencyTag,
			agencyOwnerId: targetAgency.ownerUserId,
			agencyType: "Host Agency",
			whatsapp: whatsapp.trim(),
			experience: experience.trim() || "Aspiring live host ready to meet weekly targets",
			expectedHours,
			appliedDate: "Just now",
			createdAt: new Date(nowMs).toISOString(),
			createdAtMs: nowMs,
			status: "pending"
		};
		setMyHostAgencyRequests((prev) => {
			if (prev.some((r) => r.id === optimisticReq.id)) return prev;
			return [optimisticReq, ...prev];
		});
		return {
			success: true,
			message: `Application submitted to ${targetAgency.agencyName}! Status is now Pending Super Admin approval.`
		};
	};
	const submitAgencyApplication = (data) => {
		if (!firebaseUser?.uid || !isEmailVerified) return {
			success: false,
			message: "Please sign in with a verified Alpha Mate account before applying for an agency."
		};
		if (agencyApplications.some((a) => a.applicantUserId === firebaseUser.uid && a.type === data.type && a.status === "pending")) return {
			success: false,
			message: `You already have a pending ${data.type === "coin_seller" ? "Coin Seller Agency" : "Host Agency"} application awaiting Official Admin approval.`
		};
		if (data.type === "coin_seller" && agencyProfile) return {
			success: false,
			message: "You already operate an approved Coin Seller Agency."
		};
		if (data.type === "host_agency" && hostAgencyProfile) return {
			success: false,
			message: "You already operate an approved Host Agency."
		};
		const nowMs = Date.now();
		const nowIso = new Date(nowMs).toISOString();
		const newApp = {
			...data,
			applicantUserId: firebaseUser.uid,
			id: `app_${nowMs}_${Math.random().toString(36).slice(2, 7)}`,
			status: "pending",
			submittedAt: nowIso,
			createdAtMs: nowMs
		};
		setAgencyApplications((prev) => [newApp, ...prev]);
		submitAgencyApplicationToFirestore({
			id: newApp.id,
			type: newApp.type,
			applicantUserId: firebaseUser.uid,
			applicantName: newApp.applicantName,
			applicantUniqueId: newApp.applicantUniqueId,
			agencyName: newApp.agencyName,
			agencyTag: newApp.agencyTag,
			whatsapp: newApp.whatsapp,
			phoneNumber: newApp.phoneNumber,
			idCardNumber: newApp.idCardNumber,
			experience: newApp.experience,
			status: "pending",
			submittedAt: nowIso,
			createdAtMs: nowMs
		}).catch((err) => {
			console.warn("Firestore agency application submit failed:", err);
			setAgencyApplications((prev) => prev.filter((a) => a.id !== newApp.id));
		});
		return {
			success: true,
			message: "Agency request submitted! Status: Pending (Requested). Your agency will remain closed until Official Admin approves it."
		};
	};
	const reviewAgencyApplication = (applicationId, action) => {
		if (!(firebaseUser?.email?.toLowerCase() === "alphamateapp@gmail.com")) return {
			success: false,
			message: "Only Official Alpha Mate Admin (alphamateapp@gmail.com) can approve or reject agency licenses."
		};
		const app = agencyApplications.find((a) => a.id === applicationId);
		if (!app) return {
			success: false,
			message: "Application not found."
		};
		const nextStatus = action === "approve" ? "approved" : "rejected";
		setAgencyApplications((prev) => prev.map((a) => a.id === applicationId ? {
			...a,
			status: nextStatus
		} : a));
		adminReviewAgencyApplicationInFirestore(app, action).then(() => {
			if (app.applicantUserId) sendFirestoreNotification({
				recipientId: app.applicantUserId,
				type: "agency",
				category: "system",
				title: action === "approve" ? `🎉 Agency License Approved: ${app.agencyName}` : `Agency Application Update: ${app.agencyName}`,
				message: action === "approve" ? `Your ${app.type === "coin_seller" ? "Coin Seller Agency" : "Host Agency"} "${app.agencyName}" is now approved by Official Admin! Coin stock starts at 0 until Admin allocation.` : `Your application for "${app.agencyName}" was declined by Official Admin review.`,
				screen: "agency_management"
			}).catch(() => {});
		}).catch((err) => {
			console.warn("Admin agency review failed:", err);
			setAgencyApplications((prev) => prev.map((a) => a.id === applicationId ? {
				...a,
				status: app.status
			} : a));
		});
		return {
			success: true,
			message: `Agency application ${action === "approve" ? "approved (initial coin stock: 0)" : "rejected"}.`
		};
	};
	const adminAllocateAgencyCoins = async (agencyId, coinsToAdd) => {
		if (!(firebaseUser?.email?.toLowerCase() === "alphamateapp@gmail.com")) return {
			success: false,
			message: "Only Official Alpha Mate Admin can allocate agency coin stock."
		};
		try {
			const nextBalance = await adminAllocateAgencyCoinsInFirestore(agencyId, coinsToAdd);
			setApprovedAgencyDocs((prev) => prev.map((d) => d.agencyId === agencyId ? {
				...d,
				agencyBalance: nextBalance
			} : d));
			return {
				success: true,
				message: `Allocated +${coinsToAdd.toLocaleString()} Coins. New Agency Stock: ${nextBalance.toLocaleString()} Coins.`
			};
		} catch (err) {
			return {
				success: false,
				message: err?.message || "Unable to allocate coin stock to agency."
			};
		}
	};
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const handlePopState = () => {
			const legal = getLegalScreenFromPath();
			if (legal) {
				setCurrentScreenState(legal);
				return;
			}
			if (currentScreenRef.current === "privacy_policy" || currentScreenRef.current === "terms_conditions" || currentScreenRef.current === "delete_account") {
				if (firebaseUser && isEmailVerified && isAccountRestrictedStatus(currentUser?.accountStatus)) setCurrentScreenState("account_recovery");
				else setCurrentScreenState(isAuthenticated && firebaseUser && isEmailVerified ? "home" : "welcome");
			}
		};
		window.addEventListener("popstate", handlePopState);
		return () => window.removeEventListener("popstate", handlePopState);
	}, [
		isAuthenticated,
		firebaseUser,
		isEmailVerified
	]);
	const setCurrentScreen = (screen) => {
		setScreenHistory((prev) => prev[prev.length - 1] === screen ? prev : [...prev, screen]);
		setCurrentScreenState(screen);
		syncBrowserUrlForScreen(screen);
	};
	const navigateBack = () => {
		if (activeConversation) {
			setActiveConversation(null);
			setActiveTabState("chat");
			setCurrentScreenState("chat");
			syncBrowserUrlForScreen("chat");
			return;
		}
		if (screenHistory.length > 1) {
			const newHistory = [...screenHistory];
			newHistory.pop();
			const prevScreen = newHistory[newHistory.length - 1];
			setScreenHistory(newHistory);
			setCurrentScreenState(prevScreen);
			syncBrowserUrlForScreen(prevScreen);
		} else {
			const fallbackScreen = isAuthenticated && firebaseUser ? "home" : "welcome";
			setCurrentScreenState(fallbackScreen);
			syncBrowserUrlForScreen(fallbackScreen);
		}
	};
	const setActiveTab = (tab) => {
		setActiveTabState(tab);
		if (tab === "home") setCurrentScreen("home");
		else if (tab === "party") setCurrentScreen("party");
		else if (tab === "moments") setCurrentScreen("moments");
		else if (tab === "store") setCurrentScreen("store");
		else if (tab === "chat") setCurrentScreen("chat");
		else if (tab === "me") setCurrentScreen("profile");
	};
	const loginWithGoogle = (email) => {
		const cleanEmail = email.trim().toLowerCase();
		const existing = registeredUsers.find((u) => u.email?.trim().toLowerCase() === cleanEmail);
		if (existing) {
			saveUserSession(existing);
			setCurrentScreen("home");
			return {
				isRegistered: true,
				user: existing
			};
		}
		return { isRegistered: false };
	};
	const registerWithFullDetails = (data) => {
		const cleanEmail = data.email.trim().toLowerCase();
		const cleanUsername = data.username.trim().toLowerCase();
		if (registeredUsers.some((u) => u.username.toLowerCase() === cleanUsername)) return {
			success: false,
			message: "This username is already taken. Please choose another."
		};
		if (registeredUsers.some((u) => u.email?.trim().toLowerCase() === cleanEmail)) return {
			success: false,
			message: "An account with this email already exists. Please Sign In."
		};
		const newUser = {
			id: `user_${Date.now()}`,
			uniqueId: `AM_${Math.floor(1e5 + Math.random() * 9e5)}`,
			username: data.username.trim(),
			displayName: data.displayName.trim() || data.username.trim(),
			email: cleanEmail,
			dob: data.dob,
			password: data.password,
			authProvider: data.authProvider,
			avatar: data.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
			bio: "🌟 Alpha Mate VIP Member | LIVE • PARTY • SOCIAL 💜",
			followersCount: 0,
			followingCount: 0,
			likesCount: 0,
			level: 0,
			xp: 0,
			nextLevelXp: 5e4,
			vipTier: 0,
			coins: 1e3,
			diamonds: 100,
			isVerified: false,
			isAccountVerified: data.authProvider === "google",
			greenTick: data.authProvider === "google",
			familyCrew: "Alpha Champions 👑",
			isHost: false
		};
		const updated = [...registeredUsers, newUser];
		setRegisteredUsers(updated);
		try {
			localStorage.setItem("alphamate_registered_users", JSON.stringify(updated));
		} catch {}
		saveUserSession(newUser);
		setCurrentScreen("home");
		return {
			success: true,
			user: newUser
		};
	};
	const loginWithCredentials = (identifier, password) => {
		const cleanId = identifier.trim().toLowerCase();
		const user = registeredUsers.find((u) => u.username.toLowerCase() === cleanId || u.email && u.email.toLowerCase() === cleanId);
		if (!user) return {
			success: false,
			message: "No account found with this username or email. Please check or register."
		};
		if (user.password && user.password !== password) return {
			success: false,
			message: "Incorrect password. Please try again."
		};
		saveUserSession(user);
		setCurrentScreen("home");
		return {
			success: true,
			user
		};
	};
	const login = (userData) => {
		setIsAuthenticated(true);
		if (userData) setCurrentUser((prev) => {
			const updated = {
				...prev,
				...userData
			};
			saveUserSession(updated);
			return updated;
		});
		setCurrentScreen("home");
	};
	const loginWithFirebaseGoogle = async (options) => {
		try {
			const fbUser = await signInWithGoogle({ forceAccountPicker: true });
			if (!fbUser) {
				const redirectPending = (() => {
					try {
						return sessionStorage.getItem("alphamate_google_redirect_pending") === "1";
					} catch {
						return false;
					}
				})();
				return {
					success: false,
					redirectPending,
					error: redirectPending ? "Redirecting to Google Sign-In..." : "Sign-in cancelled"
				};
			}
			const currentSaved = loadSavedDeviceAccounts();
			if (!currentSaved.some((a) => a.uid === fbUser.uid) && currentSaved.length >= 5) {
				await clearDefaultAuthCurrentUser();
				return {
					success: false,
					error: `Maximum 5 accounts can be active on this device at once. Remove an account from Switch Account first.`
				};
			}
			const existingProfile = await getUserProfileFromFirestore(fbUser.uid).catch(() => null);
			const hasPass = hasFirebasePasswordProvider(fbUser) || Boolean(existingProfile?.hasPassword);
			const completed = existingProfile ? isProfileRegistrationCompleted(existingProfile) : false;
			const userObj = existingProfile ? {
				...buildNewUserFromFirebase(fbUser),
				...existingProfile,
				id: fbUser.uid,
				displayName: existingProfile.displayName || fbUser.displayName || "Alpha Mate",
				email: (fbUser.email || existingProfile.email || "").toLowerCase(),
				avatar: existingProfile.avatar || fbUser.photoURL || CURRENT_USER.avatar,
				isVerified: resolveUserBlueTickVerified(existingProfile, false),
				isAccountVerified: true,
				greenTick: true,
				emailVerified: true,
				hasPassword: hasPass,
				profileCompleted: completed
			} : buildNewUserFromFirebase(fbUser, {
				isVerified: false,
				isAccountVerified: true,
				greenTick: true,
				emailVerified: true,
				hasPassword: hasPass,
				profileCompleted: false,
				authProvider: "google"
			});
			syncUserProfileToFirestore(userObj, {
				background: true,
				isNewUserDoc: !existingProfile
			}).catch(() => {});
			setIsAddingAccount(false);
			setAddingAccountReturnUid(null);
			setFirebaseUser(fbUser);
			setIsEmailVerified(true);
			const restricted = isAccountRestrictedStatus(userObj.accountStatus);
			if (!restricted) syncAccountToDeviceSlot(userObj, fbUser);
			saveUserSession(userObj, !restricted);
			if (!options?.skipRedirect) {
				if (restricted) {
					setScreenHistory(["welcome", "account_recovery"]);
					setCurrentScreenState("account_recovery");
				} else {
					setActiveTabState("home");
					setScreenHistory(["home"]);
					setCurrentScreenState("home");
				}
			}
			return {
				success: true,
				user: userObj
			};
		} catch (error) {
			console.error("Firebase Google Auth error:", error);
			return {
				success: false,
				error: error.message || "Google sign-in failed"
			};
		}
	};
	const loginWithFirebaseEmail = async (email, pass) => {
		try {
			const cleanEmail = email.trim().toLowerCase();
			const currentSaved = loadSavedDeviceAccounts();
			if (!currentSaved.some((a) => a.email?.toLowerCase() === cleanEmail) && currentSaved.length >= 5) return {
				success: false,
				error: `Maximum 5 accounts can be saved on this device at once. Remove an account from Switch Account first.`
			};
			const fbUser = await signInWithEmail(cleanEmail, pass);
			const remoteProfile = await getUserProfileFromFirestore(fbUser.uid).catch(() => null);
			const verified = isFirebaseUserVerified(fbUser) || Boolean(remoteProfile?.emailOtpVerified);
			setFirebaseUser(fbUser);
			setIsEmailVerified(verified);
			const completed = remoteProfile ? isProfileRegistrationCompleted(remoteProfile) : false;
			const userObj = remoteProfile ? {
				...buildNewUserFromFirebase(fbUser),
				...remoteProfile,
				id: fbUser.uid,
				email: (fbUser.email || remoteProfile.email || cleanEmail).toLowerCase(),
				isVerified: resolveUserBlueTickVerified(remoteProfile, false),
				isAccountVerified: verified || resolveUserGreenTickVerified(remoteProfile, false),
				greenTick: verified || resolveUserGreenTickVerified(remoteProfile, false),
				emailVerified: verified,
				hasPassword: true,
				profileCompleted: completed
			} : buildNewUserFromFirebase(fbUser, {
				email: cleanEmail,
				isVerified: false,
				isAccountVerified: verified,
				greenTick: verified,
				emailVerified: verified,
				hasPassword: true,
				profileCompleted: false
			});
			if (!verified) {
				saveUserSession(userObj, false);
				return {
					success: false,
					needsVerification: true,
					user: userObj,
					error: "Please verify your email address using the 6-digit OTP code sent to your inbox."
				};
			}
			const restricted = isAccountRestrictedStatus(userObj.accountStatus);
			setIsAddingAccount(false);
			setAddingAccountReturnUid(null);
			await syncUserProfileToFirestore(userObj, { background: true }).catch(() => {});
			if (!restricted) syncAccountToDeviceSlot(userObj, fbUser);
			saveUserSession(userObj, !restricted);
			if (restricted) {
				setScreenHistory(["welcome", "account_recovery"]);
				setCurrentScreenState("account_recovery");
			} else {
				setActiveTabState("home");
				setScreenHistory(["home"]);
				setCurrentScreenState("home");
			}
			return {
				success: true,
				user: userObj
			};
		} catch (error) {
			console.error("Firebase Email Login error:", error);
			return {
				success: false,
				error: error.message || "Invalid email or password"
			};
		}
	};
	const registerWithFirebaseEmail = async (data) => {
		try {
			const fbUser = await registerWithEmail(data.email, data.pass, { skipVerificationEmail: true });
			const verified = isFirebaseUserVerified(fbUser);
			setFirebaseUser(fbUser);
			setIsEmailVerified(verified);
			const newUser = buildNewUserFromFirebase(fbUser, {
				username: data.username.trim().toLowerCase(),
				displayName: data.displayName.trim() || data.username.trim(),
				email: data.email.trim().toLowerCase(),
				isVerified: false,
				hasPassword: true,
				profileCompleted: false,
				authProvider: "email"
			});
			await syncUserProfileToFirestore(newUser, { isNewUserDoc: true });
			saveUserSession(newUser, verified);
			if (!verified) return {
				success: true,
				needsVerification: true,
				user: newUser
			};
			setIsAddingAccount(false);
			setAddingAccountReturnUid(null);
			syncAccountToDeviceSlot(newUser, fbUser);
			setScreenHistory(["home"]);
			setCurrentScreenState("home");
			return {
				success: true,
				user: newUser
			};
		} catch (error) {
			console.error("Firebase Email Registration error:", error);
			return {
				success: false,
				error: error.message || "Email registration failed"
			};
		}
	};
	const sendPreSignupEmailOtp = async (email) => {
		const cleanEmail = email.trim().toLowerCase();
		const currentSaved = loadSavedDeviceAccounts();
		if (!currentSaved.some((a) => a.email?.toLowerCase() === cleanEmail) && currentSaved.length >= 5) return {
			success: false,
			code: "MAX_ACCOUNTS_REACHED",
			error: `You already have 5 accounts saved on this device. Remove one account from Switch Account to sign up a new one.`
		};
		const res = await requestPreSignupEmailOtp(cleanEmail);
		return {
			success: Boolean(res?.success),
			emailMasked: res?.emailMasked,
			challengeToken: res?.challengeToken,
			expiresAt: res?.expiresAt,
			cooldownSeconds: res?.cooldownSeconds,
			retryAfterSeconds: res?.retryAfterSeconds,
			provider: res?.provider,
			code: res?.code,
			error: res?.error
		};
	};
	const verifyPreSignupEmailOtp = async (email, challengeToken, otp) => {
		const res = await confirmPreSignupEmailOtp({
			email: email.trim().toLowerCase(),
			challengeToken,
			otp
		});
		return {
			success: Boolean(res?.success),
			registrationTicket: res?.registrationTicket,
			emailVerifiedAt: res?.emailVerifiedAt,
			code: res?.code,
			remainingAttempts: res?.remainingAttempts,
			error: res?.error
		};
	};
	const completePreSignupPassword = async (email, password, registrationTicket) => {
		const cleanEmail = email.trim().toLowerCase();
		const completeRes = await finalizePreSignupWithPassword({
			email: cleanEmail,
			password,
			registrationTicket
		});
		if (!completeRes?.success) return {
			success: false,
			code: completeRes?.code,
			error: completeRes?.error || "Could not save password. Please try again."
		};
		try {
			let fbUser = null;
			if (completeRes.clientCompleteFallback) try {
				fbUser = await registerWithEmail(cleanEmail, password, { skipVerificationEmail: true });
			} catch (regErr) {
				if (regErr?.code === "auth/email-already-in-use") fbUser = await signInWithEmail(cleanEmail, password);
				else throw regErr;
			}
			else try {
				fbUser = await signInWithEmail(cleanEmail, password);
			} catch {
				if (completeRes.customToken) fbUser = await signInWithFirebaseCustomToken(completeRes.customToken);
			}
			if (!fbUser) return {
				success: false,
				error: "Account created, please sign in with your email and password."
			};
			await fbUser.getIdToken(true).catch(() => {});
			const verifiedAtIso = completeRes.emailVerifiedAt || (/* @__PURE__ */ new Date()).toISOString();
			const existingProfile = await getUserProfileFromFirestore(fbUser.uid).catch(() => null);
			const alreadyCompleted = existingProfile ? isProfileRegistrationCompleted(existingProfile) : false;
			const userObj = existingProfile ? {
				...buildNewUserFromFirebase(fbUser),
				...existingProfile,
				id: fbUser.uid,
				email: cleanEmail,
				isVerified: resolveUserBlueTickVerified(existingProfile, false),
				isAccountVerified: true,
				greenTick: true,
				emailVerified: true,
				emailOtpVerified: true,
				emailOtpVerifiedAt: existingProfile.emailOtpVerifiedAt || verifiedAtIso,
				hasPassword: true,
				profileCompleted: alreadyCompleted
			} : buildNewUserFromFirebase(fbUser, {
				email: cleanEmail,
				isVerified: false,
				isAccountVerified: true,
				greenTick: true,
				emailVerified: true,
				emailOtpVerified: true,
				emailOtpVerifiedAt: verifiedAtIso,
				hasPassword: true,
				profileCompleted: false,
				authProvider: "email"
			});
			await syncUserProfileToFirestore(userObj, { isNewUserDoc: !existingProfile }).catch((err) => {
				console.warn("Initial Firestore profile write warning:", err);
			});
			setIsAddingAccount(false);
			setAddingAccountReturnUid(null);
			setFirebaseUser(fbUser);
			setIsEmailVerified(true);
			const restricted = isAccountRestrictedStatus(userObj.accountStatus);
			if (!restricted) syncAccountToDeviceSlot(userObj, fbUser);
			saveUserSession(userObj, !restricted);
			if (restricted) {
				setScreenHistory(["welcome", "account_recovery"]);
				setCurrentScreenState("account_recovery");
			} else {
				setActiveTabState("home");
				setScreenHistory(["home"]);
				setCurrentScreenState("home");
			}
			return {
				success: true,
				user: userObj
			};
		} catch (err) {
			console.error("Complete Pre-Signup Password error:", err);
			return {
				success: false,
				error: err?.message || "Unable to finalize account creation. Please try signing in."
			};
		}
	};
	const checkUsernameAvailable = async (username) => {
		const clean = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
		if (clean.length < 3) return false;
		const uid = auth.currentUser?.uid || firebaseUser?.uid || currentUser.id;
		if (realUsers.some((u) => u.id !== uid && u.username?.trim().toLowerCase() === clean)) return false;
		return checkUsernameAvailabilityFirestore(clean, uid);
	};
	const completeInAppProfileRegistration = async (data) => {
		const activeFb = auth.currentUser || firebaseUser;
		if (!activeFb?.uid) return {
			success: false,
			error: "No active authenticated account found. Please sign in again."
		};
		const cleanName = data.displayName.trim();
		const cleanUsername = data.username.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
		const cleanBio = data.bio.trim();
		if (cleanName.length < 2) return {
			success: false,
			error: "Please enter your full display name (at least 2 characters)."
		};
		if (cleanUsername.length < 3) return {
			success: false,
			error: "Username must be at least 3 letters/numbers."
		};
		if (!data.dob || Number(data.age) < 18) return {
			success: false,
			error: "You must be at least 18 years old to register on Alpha Mate."
		};
		if (!await checkUsernameAvailable(cleanUsername)) return {
			success: false,
			error: `@${cleanUsername} is already taken by another member. Please choose a unique username.`
		};
		if (!(Boolean(currentUser.hasPassword) || hasFirebasePasswordProvider(activeFb)) || data.password && data.password.length > 0) {
			const pass = String(data.password || "");
			if (pass.length < 6) return {
				success: false,
				error: "Please create a password (at least 6 characters) so you can also sign in with Email & Password."
			};
			try {
				await linkOrSetUserPassword(activeFb.email || currentUser.email || "", pass);
			} catch (linkErr) {
				const cloudSet = await setCloudAccountPassword(pass);
				if (!cloudSet.success) return {
					success: false,
					error: linkErr?.message || cloudSet.error || "Could not save password for this account. Please try again."
				};
			}
		}
		const refreshedFb = await reloadCurrentFirebaseUser().catch(() => null) || auth.currentUser || activeFb;
		await refreshedFb.getIdToken(true).catch(() => {});
		const nowIso = (/* @__PURE__ */ new Date()).toISOString();
		const updatedUser = {
			...currentUser,
			id: refreshedFb.uid,
			email: (refreshedFb.email || currentUser.email || "").trim().toLowerCase(),
			avatar: data.avatar || currentUser.avatar,
			displayName: cleanName,
			username: cleanUsername,
			gender: data.gender,
			dob: data.dob,
			age: Number(data.age),
			bio: cleanBio || "🌟 Alpha Mate Official Member | LIVE • PARTY • SOCIAL 💜",
			isVerified: Boolean(currentUser.isVerified),
			hasPassword: true,
			profileCompleted: true,
			lastNameChangeDate: currentUser.lastNameChangeDate || nowIso,
			lastUsernameChangeDate: currentUser.lastUsernameChangeDate || nowIso
		};
		try {
			await syncUserProfileToFirestore(updatedUser);
		} catch (err) {
			console.warn("Foreground profile registration write warning (saved locally):", err);
			await syncUserProfileToFirestore(updatedUser, { background: true }).catch(() => {});
		}
		setFirebaseUser(refreshedFb);
		setIsEmailVerified(true);
		saveUserSession(updatedUser, true);
		syncAccountToDeviceSlot(updatedUser, refreshedFb);
		setRegisteredUsers((users) => {
			const without = users.filter((u) => u.id !== updatedUser.id);
			const next = [updatedUser, ...without];
			try {
				localStorage.setItem("alphamate_registered_users", JSON.stringify(next));
			} catch {}
			return next;
		});
		return {
			success: true,
			user: updatedUser
		};
	};
	const teardownActiveRoomMedia = () => {
		if (activePartyRoom) agoraPartyEngine.stopPartyVoice(activePartyRoom.id).catch(() => {});
		if (activeStream) {
			p2pStreamingEngine.stopHostBroadcast(activeStream.id).catch(() => {});
			p2pStreamingEngine.unsubscribeFromRemoteBroadcast(activeStream.id).catch(() => {});
		}
		setActivePartyRoom(null);
		setUserSeatIndex(null);
		setIsMicMuted(false);
		setActiveStream(null);
		setActiveConversation(null);
	};
	const switchAccount = async (targetUid) => {
		const cleanUid = String(targetUid || "").trim();
		if (!cleanUid) return {
			success: false,
			error: "Invalid account selected."
		};
		if (cleanUid === auth.currentUser?.uid && isAuthenticated && isEmailVerified && !isAddingAccount) {
			setShowAccountSwitcherModal(false);
			setActiveTabState("home");
			setScreenHistory(["home"]);
			setCurrentScreenState("home");
			return { success: true };
		}
		if (auth.currentUser && currentUser?.id === auth.currentUser.uid && isAuthenticated) syncAccountToDeviceSlot(currentUser, auth.currentUser);
		const targetSlot = loadSavedDeviceAccounts().find((s) => s.uid === cleanUid);
		if (!targetSlot) return {
			success: false,
			error: "Account slot not found on this device."
		};
		teardownActiveRoomMedia();
		let switchedFbUser = await hydrateFirebaseUserOnDefaultAuth(targetSlot.firebaseUserBlob);
		if (!switchedFbUser && targetSlot.switchSessionId && targetSlot.switchTicket) {
			const redeemed = await redeemCloudDeviceSwitchSession({
				sessionId: targetSlot.switchSessionId,
				switchTicket: targetSlot.switchTicket,
				deviceFingerprint: getOrCreateDeviceFingerprint()
			});
			if (redeemed.success && redeemed.customToken) switchedFbUser = await signInWithFirebaseCustomToken(redeemed.customToken).catch(() => null);
		}
		if (!switchedFbUser) return {
			success: false,
			error: "Saved session for this account needs a one-time refresh. Please sign in once to re-link it."
		};
		const remoteProfile = await getUserProfileFromFirestore(switchedFbUser.uid).catch(() => null);
		const hasPass = hasFirebasePasswordProvider(switchedFbUser) || Boolean(remoteProfile?.hasPassword) || Boolean(targetSlot.hasPassword);
		const completed = remoteProfile ? isProfileRegistrationCompleted(remoteProfile) : Boolean(targetSlot.profileCompleted);
		const mergedUser = {
			...buildNewUserFromFirebase(switchedFbUser),
			uniqueId: targetSlot.uniqueId,
			username: targetSlot.username,
			displayName: targetSlot.displayName,
			email: targetSlot.email,
			avatar: targetSlot.avatar,
			vipTier: targetSlot.vipTier,
			level: targetSlot.level,
			...remoteProfile || {},
			id: switchedFbUser.uid,
			isVerified: resolveUserBlueTickVerified(remoteProfile, false),
			hasPassword: hasPass,
			profileCompleted: completed
		};
		setIsAddingAccount(false);
		setAddingAccountReturnUid(null);
		setFirebaseUser(switchedFbUser);
		setIsEmailVerified(true);
		const restricted = isAccountRestrictedStatus(mergedUser.accountStatus);
		saveUserSession(mergedUser, !restricted);
		if (!restricted) syncAccountToDeviceSlot(mergedUser, switchedFbUser);
		setShowAccountSwitcherModal(false);
		if (restricted) {
			setScreenHistory(["welcome", "account_recovery"]);
			setCurrentScreenState("account_recovery");
		} else {
			setActiveTabState("home");
			setScreenHistory(["home"]);
			setCurrentScreenState("home");
		}
		return { success: true };
	};
	const startAddAccountFlow = async (targetScreen = "register") => {
		if (auth.currentUser && currentUser?.id === auth.currentUser.uid && isAuthenticated) syncAccountToDeviceSlot(currentUser, auth.currentUser);
		const currentSlots = loadSavedDeviceAccounts();
		if (currentSlots.length >= 5) return {
			success: false,
			error: `You already have 5 accounts saved. Remove one account first to add another.`
		};
		const returnUid = auth.currentUser?.uid || currentSlots[0]?.uid || null;
		teardownActiveRoomMedia();
		setShowAccountSwitcherModal(false);
		setIsAddingAccount(true);
		setAddingAccountReturnUid(returnUid);
		setLegalConsent({
			terms: true,
			privacy: true
		});
		await clearDefaultAuthCurrentUser();
		setFirebaseUser(null);
		setIsEmailVerified(false);
		setIsAuthenticated(false);
		setScreenHistory(["welcome", targetScreen]);
		setCurrentScreenState(targetScreen);
		return { success: true };
	};
	const cancelAddAccountFlow = async () => {
		const slots = loadSavedDeviceAccounts();
		const fallbackUid = addingAccountReturnUid || slots[0]?.uid || null;
		setIsAddingAccount(false);
		setAddingAccountReturnUid(null);
		if (fallbackUid) {
			if ((await switchAccount(fallbackUid)).success) return;
		}
		setScreenHistory(["welcome"]);
		setCurrentScreenState("welcome");
	};
	const removeSavedAccount = async (uid) => {
		const cleanUid = String(uid || "").trim();
		const updated = removeSavedDeviceAccount(cleanUid);
		setSavedAccounts(updated);
		if (cleanUid && (cleanUid === currentUser.id || cleanUid === auth.currentUser?.uid)) {
			if (updated.length > 0) {
				if ((await switchAccount(updated[0].uid)).success) return;
			}
			await performCleanLogout();
		}
	};
	const refreshFirebaseVerification = async () => {
		const refreshed = await reloadCurrentFirebaseUser();
		if (!refreshed) return false;
		const verified = isFirebaseUserVerified(refreshed);
		setFirebaseUser(refreshed);
		setIsEmailVerified(verified);
		if (verified) {
			const remoteProfile = await getUserProfileFromFirestore(refreshed.uid).catch(() => null);
			const userObj = remoteProfile ? {
				...buildNewUserFromFirebase(refreshed),
				...remoteProfile,
				id: refreshed.uid,
				isVerified: resolveUserBlueTickVerified(remoteProfile, false),
				isAccountVerified: true,
				greenTick: true,
				emailVerified: true,
				profileCompleted: isProfileRegistrationCompleted(remoteProfile)
			} : buildNewUserFromFirebase(refreshed, {
				isVerified: false,
				isAccountVerified: true,
				greenTick: true,
				emailVerified: true,
				profileCompleted: false
			});
			const restricted = isAccountRestrictedStatus(userObj.accountStatus);
			await syncUserProfileToFirestore(userObj, { background: true }).catch(() => {});
			if (!restricted) syncAccountToDeviceSlot(userObj, refreshed);
			saveUserSession(userObj, !restricted);
			if (restricted) {
				setScreenHistory(["welcome", "account_recovery"]);
				setCurrentScreenState("account_recovery");
			} else {
				setScreenHistory(["home"]);
				setCurrentScreenState("home");
			}
		}
		return verified;
	};
	const resendEmailVerificationLink = async () => {
		await resendVerificationEmail();
	};
	const performCleanLogout = async () => {
		const outgoingUid = auth.currentUser?.uid || currentUser?.id || "";
		teardownActiveRoomMedia();
		const remainingAccounts = outgoingUid ? removeSavedDeviceAccount(outgoingUid) : loadSavedDeviceAccounts();
		setSavedAccounts(remainingAccounts);
		if (remainingAccounts.length > 0) {
			if ((await switchAccount(remainingAccounts[0].uid)).success) return;
		}
		try {
			await logoutUser();
		} catch (e) {
			console.warn("Firebase logout warning:", e);
		}
		setIsAddingAccount(false);
		setAddingAccountReturnUid(null);
		setFirebaseUser(null);
		setIsEmailVerified(false);
		setIsAuthenticated(false);
		setLegalConsent({
			terms: false,
			privacy: false
		});
		setCurrentUser(CURRENT_USER);
		try {
			localStorage.setItem("alphamate_is_authenticated", "false");
			localStorage.removeItem("alphamate_current_user");
		} catch {}
		setActiveTabState("home");
		setScreenHistory(["welcome"]);
		setCurrentScreenState("welcome");
	};
	const logoutFirebase = async () => {
		await performCleanLogout();
	};
	const sendSignupEmailOtp = async (displayName) => {
		const res = await requestAuthenticatedEmailOtp({
			purpose: "signup",
			email: (auth.currentUser?.email || firebaseUser?.email || currentUser?.email || "").trim().toLowerCase(),
			displayName: (displayName || currentUserRef.current?.displayName || "").trim()
		});
		if (res?.alreadyVerified) await refreshFirebaseVerification().catch(() => false);
		return {
			success: Boolean(res?.success),
			alreadyVerified: Boolean(res?.alreadyVerified),
			emailMasked: res?.emailMasked,
			challengeToken: res?.challengeToken,
			expiresAt: res?.expiresAt,
			cooldownSeconds: res?.cooldownSeconds,
			retryAfterSeconds: res?.retryAfterSeconds,
			provider: res?.provider,
			code: res?.code,
			error: res?.error
		};
	};
	const verifySignupEmailOtp = async (challengeToken, otp) => {
		const res = await confirmAuthenticatedEmailOtp({
			purpose: "signup",
			challengeToken,
			otp
		});
		if (!res?.success) return {
			success: false,
			code: res?.code,
			remainingAttempts: res?.remainingAttempts,
			error: res?.error || "OTP verification failed."
		};
		const verifiedAtIso = res.emailVerifiedAt || (/* @__PURE__ */ new Date()).toISOString();
		const refreshedFbUser = await reloadCurrentFirebaseUser().catch(() => null) || auth.currentUser || firebaseUser;
		if (refreshedFbUser) await refreshedFbUser.getIdToken(true).catch(() => {});
		const remoteProfile = refreshedFbUser ? await getUserProfileFromFirestore(refreshedFbUser.uid).catch(() => null) : null;
		const baseUser = refreshedFbUser ? buildNewUserFromFirebase(refreshedFbUser) : currentUserRef.current;
		const existingLocal = currentUserRef.current?.id === refreshedFbUser?.uid ? currentUserRef.current : null;
		const mergedUser = {
			...baseUser,
			...remoteProfile || {},
			...existingLocal || {},
			id: refreshedFbUser?.uid || baseUser.id,
			email: (refreshedFbUser?.email || remoteProfile?.email || baseUser.email || "").toLowerCase(),
			isVerified: resolveUserBlueTickVerified(remoteProfile, Boolean(existingLocal?.isVerified)),
			isAccountVerified: true,
			greenTick: true,
			emailVerified: true,
			emailOtpVerified: true,
			emailOtpVerifiedAt: verifiedAtIso,
			profileCompleted: remoteProfile ? isProfileRegistrationCompleted(remoteProfile) : false
		};
		await syncUserProfileToFirestore(mergedUser, { background: true }).catch(() => {});
		if (refreshedFbUser) setFirebaseUser(refreshedFbUser);
		setIsAddingAccount(false);
		setAddingAccountReturnUid(null);
		setIsEmailVerified(true);
		const restricted = isAccountRestrictedStatus(mergedUser.accountStatus);
		if (!restricted && refreshedFbUser) syncAccountToDeviceSlot(mergedUser, refreshedFbUser);
		saveUserSession(mergedUser, !restricted);
		if (restricted) {
			setScreenHistory(["welcome", "account_recovery"]);
			setCurrentScreenState("account_recovery");
		} else {
			setScreenHistory(["home"]);
			setCurrentScreenState("home");
		}
		return {
			success: true,
			emailVerifiedAt: verifiedAtIso
		};
	};
	const sendLoginEmailOtp = async (email) => {
		const res = await requestLoginEmailOtp(email);
		return {
			success: Boolean(res?.success),
			emailMasked: res?.emailMasked,
			challengeToken: res?.challengeToken,
			expiresAt: res?.expiresAt,
			cooldownSeconds: res?.cooldownSeconds,
			retryAfterSeconds: res?.retryAfterSeconds,
			provider: res?.provider,
			code: res?.code,
			error: res?.error
		};
	};
	const verifyLoginEmailOtp = async (email, challengeToken, otp) => {
		const res = await confirmLoginEmailOtp({
			email,
			challengeToken,
			otp
		});
		if (!res?.success || !res.customToken) return {
			success: false,
			code: res?.code,
			remainingAttempts: res?.remainingAttempts,
			error: res?.error || "Invalid or expired verification code."
		};
		try {
			const fbUser = await signInWithFirebaseCustomToken(res.customToken);
			await fbUser.getIdToken(true).catch(() => {});
			const verifiedAtIso = res.emailVerifiedAt || (/* @__PURE__ */ new Date()).toISOString();
			const remoteProfile = await getUserProfileFromFirestore(fbUser.uid).catch(() => null);
			const userObj = remoteProfile ? {
				...buildNewUserFromFirebase(fbUser),
				...remoteProfile,
				id: fbUser.uid,
				email: (fbUser.email || remoteProfile.email || email).toLowerCase(),
				isVerified: resolveUserBlueTickVerified(remoteProfile, false),
				isAccountVerified: true,
				greenTick: true,
				emailVerified: true,
				emailOtpVerified: true,
				emailOtpVerifiedAt: remoteProfile.emailOtpVerifiedAt || verifiedAtIso,
				profileCompleted: isProfileRegistrationCompleted(remoteProfile)
			} : buildNewUserFromFirebase(fbUser, {
				email: email.trim().toLowerCase(),
				isVerified: false,
				isAccountVerified: true,
				greenTick: true,
				emailVerified: true,
				emailOtpVerified: true,
				emailOtpVerifiedAt: verifiedAtIso,
				profileCompleted: false
			});
			setIsAddingAccount(false);
			setAddingAccountReturnUid(null);
			setFirebaseUser(fbUser);
			setIsEmailVerified(true);
			const restricted = isAccountRestrictedStatus(userObj.accountStatus);
			await syncUserProfileToFirestore(userObj, { background: true }).catch(() => {});
			if (!restricted) syncAccountToDeviceSlot(userObj, fbUser);
			saveUserSession(userObj, !restricted);
			if (restricted) {
				setScreenHistory(["welcome", "account_recovery"]);
				setCurrentScreenState("account_recovery");
			} else {
				setActiveTabState("home");
				setScreenHistory(["home"]);
				setCurrentScreenState("home");
			}
			return {
				success: true,
				user: userObj
			};
		} catch (err) {
			console.error("Firebase Custom Token OTP Sign-In error:", err);
			return {
				success: false,
				error: err?.message || "Could not complete Email OTP sign-in."
			};
		}
	};
	const sendAccountDeletionOtp = async () => {
		const res = await requestAuthenticatedEmailOtp({
			purpose: "account_deletion",
			email: (auth.currentUser?.email || firebaseUser?.email || currentUser?.email || "").trim().toLowerCase()
		});
		return {
			success: Boolean(res?.success),
			emailMasked: res?.emailMasked,
			challengeToken: res?.challengeToken,
			expiresAt: res?.expiresAt,
			cooldownSeconds: res?.cooldownSeconds,
			code: res?.code,
			error: res?.error
		};
	};
	const verifyAccountDeletionOtp = async (challengeToken, otp) => {
		const res = await confirmAuthenticatedEmailOtp({
			purpose: "account_deletion",
			challengeToken,
			otp
		});
		return {
			success: Boolean(res?.success),
			otpVerifiedAt: res?.otpVerifiedAt,
			code: res?.code,
			remainingAttempts: res?.remainingAttempts,
			error: res?.error
		};
	};
	const deactivateCurrentAccount = async (reason) => {
		try {
			const targetUser = {
				...currentUser,
				id: auth.currentUser?.uid || firebaseUser?.uid || currentUser.id,
				email: auth.currentUser?.email || firebaseUser?.email || currentUser.email
			};
			const { deactivatedAt } = await submitAccountDeactivationFirestore(targetUser, reason);
			await performCleanLogout();
			return {
				success: true,
				deactivatedAt
			};
		} catch (error) {
			console.error("Account deactivation error:", error);
			return {
				success: false,
				error: error?.message || "Failed to deactivate account."
			};
		}
	};
	const requestPermanentAccountDeletion = async (otpVerifiedAt, reason) => {
		try {
			const targetUser = {
				...currentUser,
				id: auth.currentUser?.uid || firebaseUser?.uid || currentUser.id,
				email: auth.currentUser?.email || firebaseUser?.email || currentUser.email
			};
			const { scheduledPermanentDeletionAt } = await submitPermanentDeletionRequestFirestore(targetUser, otpVerifiedAt, reason);
			await performCleanLogout();
			return {
				success: true,
				scheduledPermanentDeletionAt
			};
		} catch (error) {
			console.error("Permanent account deletion request error:", error);
			return {
				success: false,
				error: error?.message || "Failed to submit permanent deletion request."
			};
		}
	};
	const recoverCurrentAccount = async () => {
		try {
			const targetUser = {
				...currentUser,
				id: auth.currentUser?.uid || firebaseUser?.uid || currentUser.id,
				email: auth.currentUser?.email || firebaseUser?.email || currentUser.email
			};
			const { reactivatedAt } = await recoverAccountLifecycleFirestore(targetUser);
			const restoredUser = {
				...currentUser,
				accountStatus: "active",
				reactivatedAt,
				deactivatedAt: void 0,
				deletionRequestedAt: void 0,
				scheduledPermanentDeletionAt: void 0,
				deletionOtpVerifiedAt: void 0
			};
			saveUserSession(restoredUser, true);
			setScreenHistory(["home"]);
			setCurrentScreenState("home");
			syncBrowserUrlForScreen("home");
			return { success: true };
		} catch (error) {
			console.error("Account recovery error:", error);
			return {
				success: false,
				error: error?.message || "Unable to recover account."
			};
		}
	};
	const updateUserProfile = (data) => {
		setCurrentUser((prev) => {
			const updated = {
				...prev,
				...data
			};
			saveUserSession(updated, isAuthenticated);
			if (isAuthenticated && auth.currentUser?.uid === updated.id) syncAccountToDeviceSlot(updated, auth.currentUser);
			syncUserProfileToFirestore(updated, { background: true }).catch(() => {});
			setRegisteredUsers((users) => {
				const newUsers = users.map((u) => u.id === prev.id ? {
					...u,
					...data
				} : u);
				try {
					localStorage.setItem("alphamate_registered_users", JSON.stringify(newUsers));
				} catch {}
				return newUsers;
			});
			return updated;
		});
	};
	const logout = () => {
		performCleanLogout().catch(() => {});
	};
	const register = (name, emailOrPhone) => {
		const cleanEmail = emailOrPhone.includes("@") ? emailOrPhone.trim().toLowerCase() : `${name.toLowerCase()}@alphamate.com`;
		const newUser = {
			...CURRENT_USER,
			id: `user_${Date.now()}`,
			uniqueId: `AM_${Math.floor(1e5 + Math.random() * 9e5)}`,
			displayName: name,
			username: name.toLowerCase().replace(/\s+/g, "_"),
			email: cleanEmail,
			authProvider: "email"
		};
		const updated = [...registeredUsers, newUser];
		setRegisteredUsers(updated);
		try {
			localStorage.setItem("alphamate_registered_users", JSON.stringify(updated));
		} catch {}
		saveUserSession(newUser);
		setCurrentScreen("home");
	};
	const openLiveStream = (stream) => {
		if (adminModerationState.isLiveRestricted && adminModerationState.liveRestriction) {
			setActiveFeatureRestrictionModal({
				scope: "live",
				detail: adminModerationState.liveRestriction
			});
			return;
		}
		setActiveGiftBanner(null);
		if (activePartyRoom) {
			realtimeSocket.leaveRoom("party", activePartyRoom.id);
			agoraPartyEngine.stopPartyVoice(activePartyRoom.id, true).catch(() => {});
			setActivePartyRoom(null);
			setUserSeatIndex(null);
			setIsMicMuted(false);
		}
		if (stream.isPK) openPKBattle(stream);
		else {
			setActiveStream(stream);
			setCurrentScreen("live_stream");
		}
	};
	const publishLiveStream = async (publishedStream) => {
		if (adminModerationState.isLiveRestricted && adminModerationState.liveRestriction) {
			setActiveFeatureRestrictionModal({
				scope: "live",
				detail: adminModerationState.liveRestriction
			});
			return;
		}
		const hostId = publishedStream.host?.id || auth.currentUser?.uid || currentUser.id;
		removedLiveUntilRef.current.delete(publishedStream.id);
		liveStreams.forEach((s) => {
			if (s.host?.id === hostId && s.id !== publishedStream.id) {
				removedLiveUntilRef.current.set(s.id, Date.now());
				realtimeSocket.removeLiveStream(s.id);
				deleteLiveStreamFromFirestore(s.id).catch(() => {});
			}
		});
		realtimeSocket.announceLiveStream(publishedStream);
		setActiveStream((prev) => prev && prev.id === publishedStream.id ? publishedStream : prev);
		setLiveStreams((prev) => {
			return [publishedStream, ...prev.filter((s) => s.id !== publishedStream.id && s.host?.id !== hostId)];
		});
		syncLiveStreamToFirestore(publishedStream).then(() => {
			if (firebaseUser?.uid && publishedStream.isActive !== false && publishedStream.sfuSessionId && !announcedLiveIdsRef.current.has(publishedStream.id)) {
				announcedLiveIdsRef.current.add(publishedStream.id);
				fetchBroadcastRecipientIds(firebaseUser.uid, 25).then((uids) => {
					uids.forEach((recipientId) => {
						sendFirestoreNotification({
							recipientId,
							type: "live_on",
							category: "liveOn",
							title: `🔴 ${publishedStream.host.displayName} is LIVE now!`,
							message: publishedStream.title || "Tap to join the live stream now!",
							senderName: publishedStream.host.displayName,
							senderAvatar: publishedStream.host.avatar,
							screen: "live_stream",
							streamId: publishedStream.id
						}).catch(() => {});
					});
				}).catch(() => {});
			}
		}).catch((err) => {
			console.warn("Live stream Firestore persistence warning (WebSocket broadcast active):", err);
		});
	};
	const closeLiveStream = () => {
		setActiveGiftBanner(null);
		if (activeStream) {
			const streamToClose = activeStream;
			const hostUid = auth.currentUser?.uid || currentUser.id;
			if (streamToClose.host.id === currentUser.id || Boolean(auth.currentUser?.uid && streamToClose.host.id === auth.currentUser.uid) || streamToClose.id.startsWith("live_my_") || streamToClose.id.startsWith("live_host_")) {
				removedLiveUntilRef.current.set(streamToClose.id, Date.now());
				realtimeSocket.sendRoomSignal("live", streamToClose.id, { type: "stream_ended" });
				realtimeSocket.leaveRoom("live", streamToClose.id);
				realtimeSocket.removeLiveStream(streamToClose.id);
				p2pStreamingEngine.stopHostBroadcast(streamToClose.id).catch(() => {});
				deleteLiveStreamFromFirestore(streamToClose.id).catch(() => {});
				if (auth.currentUser?.uid) purgeStaleHostCardsInFirestore(auth.currentUser.uid, {
					keepPartyId: getCanonicalPartyRoomId(auth.currentUser.uid),
					keepLiveId: null
				}).catch(() => {});
				setLiveStreams((prev) => prev.filter((s) => s.id !== streamToClose.id && s.host?.id !== hostUid));
			} else {
				realtimeSocket.leaveRoom("live", streamToClose.id);
				p2pStreamingEngine.unsubscribeFromRemoteBroadcast(streamToClose.id).catch(() => {});
			}
		}
		setActiveStream(null);
		navigateBack();
	};
	const openPKBattle = (stream) => {
		setActiveGiftBanner(null);
		setActivePKBattle(stream);
		setPkScores({
			left: 3420,
			right: 2890
		});
		setCurrentScreen("pk_battle");
	};
	const executeGiftEconomy = (gift, recipientHostId, quantity = 1, recipientDisplayName, meta) => {
		const qty = Math.max(1, Math.floor(quantity || 1));
		const authoritativeGift = publishedCatalogGifts.find((g) => g.id === gift.id) || VIRTUAL_GIFTS.find((g) => g.id === gift.id) || gift;
		const unitCoins = Math.max(1, Math.floor(authoritativeGift.costInCoins ?? authoritativeGift.coins ?? gift.costInCoins ?? gift.coins ?? 1));
		const totalCoins = unitCoins * qty;
		const hostDiamonds = Math.round(totalCoins * .6);
		const appShareCoins = totalCoins - hostDiamonds;
		const liveCoins = coinsRef.current;
		const liveDiamonds = diamondsRef.current;
		const liveUser = currentUserRef.current;
		if (liveCoins < totalCoins) return {
			success: false,
			hostDiamonds,
			appShareCoins,
			totalCoins
		};
		if (firebaseUser?.uid && (meta?.roomId || meta?.streamId)) validateGiftSendOnServer({
			giftId: authoritativeGift.id,
			unitCoins,
			quantity: qty,
			roomType: meta?.context === "party" ? "party" : "live",
			roomId: meta?.roomId || meta?.streamId || "room",
			recipientId: recipientHostId || activeStream?.host.id || activePartyRoom?.host.id || liveUser.id
		});
		const context = meta?.context || "live";
		const effectiveRecipientId = recipientHostId || activeStream?.host.id || activePartyRoom?.host.id || liveUser.id;
		const resolvedRecipientName = recipientDisplayName || activeStream?.host.displayName || activePartyRoom?.host.displayName || "Host";
		const isSelfHost = effectiveRecipientId === liveUser.id || Boolean(firebaseUser?.uid) && effectiveRecipientId === firebaseUser?.uid;
		const nextCoins = Math.max(0, liveCoins - totalCoins);
		const nextDiamonds = isSelfHost ? liveDiamonds + hostDiamonds : liveDiamonds;
		const progression = calculateGiftProgression({
			currentTotalCoinsSpent: liveUser.totalCoinsSpent,
			currentXp: liveUser.xp,
			currentLevel: liveUser.level,
			currentVipTier: liveUser.vipTier,
			coinsAdded: totalCoins
		});
		coinsRef.current = nextCoins;
		diamondsRef.current = nextDiamonds;
		setCoins(nextCoins);
		if (isSelfHost) setDiamonds(nextDiamonds);
		const updatedUser = {
			...liveUser,
			coins: nextCoins,
			diamonds: nextDiamonds,
			xp: progression.nextXp,
			totalCoinsSpent: progression.nextTotalCoinsSpent,
			level: progression.nextLevel,
			nextLevelXp: progression.nextLevelXp,
			vipTier: progression.nextVipTier
		};
		currentUserRef.current = updatedUser;
		saveUserSession(updatedUser, isAuthenticated);
		if (progression.leveledUp || progression.vipUnlocked) {
			setActivePartyRoom((prevRoom) => {
				if (!prevRoom) return prevRoom;
				const myId = firebaseUser?.uid || liveUser.id;
				const nextHost = prevRoom.host.id === myId || prevRoom.host.id === liveUser.id ? {
					...prevRoom.host,
					level: progression.nextLevel,
					vipTier: progression.nextVipTier
				} : prevRoom.host;
				const nextSeats = Array.isArray(prevRoom.seats) ? prevRoom.seats.map((seat) => seat.user && (seat.user.id === myId || seat.user.id === liveUser.id) ? {
					...seat,
					user: {
						...seat.user,
						level: progression.nextLevel,
						vipTier: progression.nextVipTier
					}
				} : seat) : prevRoom.seats;
				return {
					...prevRoom,
					host: nextHost,
					seats: nextSeats
				};
			});
			const celebId = `level_up_${Date.now()}_${progression.nextLevel}`;
			const celebTitle = progression.vipUnlocked ? `👑 VIP ${progression.nextVipTier} & Level ${progression.nextLevel} Unlocked!` : `🎉 Level ${progression.nextLevel} Reached!`;
			const celebBody = progression.vipUnlocked ? `Congratulations! Your gifting reached ${progression.nextTotalCoinsSpent.toLocaleString()} total coins spent, unlocking Level ${progression.nextLevel} and VIP ${progression.nextVipTier}!` : `Awesome gifting! You reached Level ${progression.nextLevel} (${progression.nextTotalCoinsSpent.toLocaleString()} total coins spent).`;
			pushService.notifyForeground({
				id: celebId,
				title: celebTitle,
				body: celebBody,
				data: {
					type: "system",
					screen: "levels"
				}
			});
		}
		if (!isSelfHost) setRegisteredUsers((users) => {
			const nextUsers = users.map((u) => u.id === effectiveRecipientId ? {
				...u,
				diamonds: (u.diamonds || 0) + hostDiamonds
			} : u);
			try {
				localStorage.setItem("alphamate_registered_users", JSON.stringify(nextUsers));
			} catch {}
			return nextUsers;
		});
		const sentTx = {
			id: `tx_gift_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
			type: "gift_sent",
			amount: totalCoins,
			currency: "coins",
			title: `Sent ${qty > 1 ? `${qty}x ` : ""}${gift.name} (${gift.icon}) → ${resolvedRecipientName} [Host: +${hostDiamonds.toLocaleString()} 💎 (60%) | App: ${appShareCoins.toLocaleString()} Coins (40%)]`,
			date: "Just now",
			status: "completed"
		};
		const newTxs = [sentTx];
		if (isSelfHost) newTxs.unshift({
			id: `tx_earn_${Date.now() + 1}_${Math.random().toString(36).slice(2, 6)}`,
			type: "gift_received",
			amount: hostDiamonds,
			currency: "diamonds",
			title: `60% Host Share: ${qty > 1 ? `${qty}x ` : ""}${gift.name} ${gift.icon} (${totalCoins.toLocaleString()} Coins)`,
			date: "Just now",
			status: "completed"
		});
		setTransactions((prev) => [...newTxs, ...prev]);
		const txId = buildIdempotentTxId("gift");
		const localLedgerId = firebaseUser?.uid ? txId : `local_gift_${Date.now()}`;
		const ledgerItem = {
			id: localLedgerId,
			senderId: firebaseUser?.uid || liveUser.id,
			senderName: liveUser.displayName,
			recipientId: effectiveRecipientId,
			recipientName: resolvedRecipientName,
			giftId: authoritativeGift.id,
			giftName: authoritativeGift.name,
			giftIcon: authoritativeGift.icon,
			quantity: qty,
			totalCoins,
			hostDiamonds,
			appShareCoins,
			context,
			roomId: meta?.roomId,
			streamId: meta?.streamId,
			reelId: meta?.reelId,
			status: "completed",
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			createdAtMs: Date.now()
		};
		setGiftTransactions((prev) => {
			const updated = [ledgerItem, ...prev.filter((x) => x.id !== localLedgerId && !x.id.startsWith("pending_"))];
			try {
				localStorage.setItem("alphamate_gift_transactions", JSON.stringify(updated.slice(0, 100)));
			} catch {}
			return updated;
		});
		if (firebaseUser?.uid) {
			const senderUid = firebaseUser.uid;
			pendingGiftTxCountRef.current += 1;
			giftTxQueueRef.current = giftTxQueueRef.current.catch(() => {}).then(async () => {
				try {
					const res = await executeSixtyFortyGiftTransaction({
						txId,
						senderId: senderUid,
						senderName: liveUser.displayName,
						senderAvatar: liveUser.avatar,
						recipientId: effectiveRecipientId,
						recipientName: resolvedRecipientName,
						giftId: authoritativeGift.id,
						giftName: authoritativeGift.name,
						giftIcon: authoritativeGift.icon,
						unitCoins,
						quantity: qty,
						context,
						roomId: meta?.roomId,
						streamId: meta?.streamId,
						reelId: meta?.reelId
					});
					setGiftTransactions((prev) => prev.map((g) => g.id === localLedgerId ? {
						...g,
						id: res.txId
					} : g));
					if (pendingGiftTxCountRef.current <= 1 && !res.idempotentReplay) {
						if (typeof res.senderNextCoins === "number") {
							coinsRef.current = res.senderNextCoins;
							setCoins(res.senderNextCoins);
						}
						if (typeof res.senderNextDiamonds === "number") {
							diamondsRef.current = res.senderNextDiamonds;
							setDiamonds(res.senderNextDiamonds);
						}
						setCurrentUser((prev) => {
							const synced = {
								...prev,
								coins: typeof res.senderNextCoins === "number" ? res.senderNextCoins : prev.coins,
								diamonds: typeof res.senderNextDiamonds === "number" ? res.senderNextDiamonds : prev.diamonds,
								xp: typeof res.senderNextXp === "number" ? res.senderNextXp : prev.xp,
								totalCoinsSpent: typeof res.senderNextTotalCoinsSpent === "number" ? res.senderNextTotalCoinsSpent : prev.totalCoinsSpent,
								level: typeof res.senderNextLevel === "number" ? res.senderNextLevel : prev.level,
								vipTier: typeof res.senderNextVipTier === "number" ? res.senderNextVipTier : prev.vipTier,
								nextLevelXp: typeof res.senderNextNextLevelXp === "number" ? res.senderNextNextLevelXp : prev.nextLevelXp
							};
							currentUserRef.current = synced;
							try {
								localStorage.setItem("alphamate_current_user", JSON.stringify(synced));
								cacheCurrentUserSnippet(synced);
							} catch {}
							return synced;
						});
					}
				} catch (err) {
					console.error("60/40 Firestore gift transaction failed — reconciling from authoritative Firestore wallet:", err);
					setGiftTransactions((prev) => prev.filter((g) => g.id !== localLedgerId));
					setTransactions((prev) => prev.filter((t) => t.id !== sentTx.id));
					try {
						const serverProfile = await getUserProfileFromFirestore(senderUid, { forceRefresh: true });
						if (serverProfile && pendingGiftTxCountRef.current <= 1) {
							const serverCoins = Math.max(0, Math.floor(Number(serverProfile.coins ?? 0) || 0));
							const serverDiamonds = Math.max(0, Number(serverProfile.diamonds ?? 0) || 0);
							const serverSpent = getEffectiveCoinsSpent({
								totalCoinsSpent: serverProfile.totalCoinsSpent,
								xp: serverProfile.xp,
								level: serverProfile.level
							});
							const serverStats = getLevelProgressStats({
								totalCoinsSpent: serverSpent,
								xp: serverSpent,
								level: serverProfile.level
							});
							const serverVip = Math.max(Number(serverProfile.vipTier ?? 0) || 0, serverStats.vipTierFromLevel);
							coinsRef.current = serverCoins;
							diamondsRef.current = serverDiamonds;
							setCoins(serverCoins);
							setDiamonds(serverDiamonds);
							setCurrentUser((prev) => {
								const reconciled = {
									...prev,
									coins: serverCoins,
									diamonds: serverDiamonds,
									xp: serverSpent,
									totalCoinsSpent: serverSpent,
									level: serverStats.level,
									vipTier: serverVip,
									nextLevelXp: serverStats.nextLevelTargetCoins
								};
								currentUserRef.current = reconciled;
								try {
									localStorage.setItem("alphamate_current_user", JSON.stringify(reconciled));
									cacheCurrentUserSnippet(reconciled);
								} catch {}
								return reconciled;
							});
						}
					} catch {}
					const errMsg = err instanceof Error && err.message ? err.message : "Gift could not be processed. Please try again.";
					pushService.notifyForeground({
						id: `gift_err_${Date.now()}`,
						title: "Gift Transaction Failed",
						body: errMsg,
						data: {
							type: "wallet",
							screen: "wallet"
						}
					});
				} finally {
					pendingGiftTxCountRef.current = Math.max(0, pendingGiftTxCountRef.current - 1);
				}
			});
		} else if (isSelfHost) {
			const localNotifId = `local_notif_${Date.now()}`;
			const giftNotif = {
				id: localNotifId,
				type: "gift",
				category: "gifts",
				title: `${gift.icon} Gift Received (+${hostDiamonds.toLocaleString()} 💎)`,
				message: `${liveUser.displayName} sent ${qty > 1 ? `${qty}x ` : ""}${gift.name} (${totalCoins.toLocaleString()} Coins). Your 60% host share (+${hostDiamonds.toLocaleString()} Diamonds) is in your wallet!`,
				timestamp: "Just now",
				createdAtMs: Date.now(),
				isRead: false,
				screen: "wallet"
			};
			setNotifications((prev) => [giftNotif, ...prev]);
			pushService.notifyForeground({
				id: localNotifId,
				title: giftNotif.title,
				body: giftNotif.message,
				data: {
					type: "gift",
					screen: "wallet"
				}
			});
		}
		const updatedLbMap = applyLocalLeaderboardGift({
			recipientId: effectiveRecipientId,
			recipientName: resolvedRecipientName,
			senderId: firebaseUser?.uid || liveUser.id,
			senderName: liveUser.displayName,
			senderUsername: liveUser.username,
			senderUniqueId: liveUser.uniqueId,
			senderAvatar: liveUser.avatar,
			senderLevel: progression.nextLevel,
			senderVipTier: progression.nextVipTier,
			senderCountryFlag: liveUser.countryFlag,
			giftCoins: totalCoins,
			hostDiamonds,
			monthKey: leaderboardMonthKey,
			weekKey: leaderboardWeekKey
		});
		setLocalLeaderboardOverrides(updatedLbMap);
		setRawBadgeStats((prev) => ({
			...prev,
			uid: activeBadgeUid,
			totalGiftCoinsSent: prev.totalGiftCoinsSent + totalCoins,
			totalGiftsSentCount: prev.totalGiftsSentCount + qty,
			totalGiftCoinsReceived: prev.totalGiftCoinsReceived + (isSelfHost ? totalCoins : 0),
			totalDiamondsEarned: prev.totalDiamondsEarned + (isSelfHost ? hostDiamonds : 0),
			updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
			updatedAtMs: Date.now()
		}));
		return {
			success: true,
			hostDiamonds,
			appShareCoins,
			totalCoins
		};
	};
	const supportPKHost = (side, amount) => {
		if (coinsRef.current < amount) return;
		const pkGift = {
			id: `pk_${amount}`,
			name: "PK Battle Support",
			icon: VIRTUAL_GIFTS[1]?.icon || "🔥",
			coins: amount,
			animationType: "sparkle",
			description: "PK battle gift with 60% host diamond split"
		};
		const hostRecipientId = side === "left" ? activePKBattle?.host.id || "pk_left_host" : "pk_right_host";
		const hostRecipientName = side === "left" ? activePKBattle?.host.displayName || "Host Left" : "Host Right";
		if (!executeGiftEconomy(pkGift, hostRecipientId, 1, hostRecipientName, {
			context: "pk",
			streamId: activePKBattle?.id
		}).success) return;
		setPkScores((prev) => ({
			...prev,
			[side]: prev[side] + amount
		}));
		if (activePKBattle?.id) {
			const now = Date.now();
			setActiveGiftBanner({
				id: `pk_banner_${now}_${Math.random().toString(36).slice(2, 7)}`,
				gift: pkGift,
				quantity: 1,
				sender: currentUser.displayName,
				senderAvatar: currentUser.avatar,
				senderVipTier: currentUser.vipTier ?? 0,
				recipient: hostRecipientName,
				context: "pk",
				streamId: activePKBattle.id,
				createdAtMs: now
			});
		}
	};
	const sendLiveGift = (gift, recipientHostId, quantity = 1, recipientDisplayName, meta) => {
		const resolvedRecipientName = recipientDisplayName || activeStream?.host.displayName || activePartyRoom?.host.displayName || "Host";
		if (!executeGiftEconomy(gift, recipientHostId, quantity, resolvedRecipientName, meta).success) return false;
		const resolvedContext = meta?.context;
		const resolvedStreamId = meta?.streamId || (resolvedContext === "live" ? activeStream?.id : void 0);
		const resolvedRoomId = meta?.roomId || (resolvedContext === "party" ? activePartyRoom?.id : void 0);
		if (resolvedContext === "live" && resolvedStreamId || resolvedContext === "party" && resolvedRoomId) {
			const now = Date.now();
			setActiveGiftBanner({
				id: `gift_banner_${now}_${Math.random().toString(36).slice(2, 7)}`,
				gift,
				quantity: Math.max(1, Number(quantity) || 1),
				sender: currentUser.displayName,
				senderAvatar: currentUser.avatar,
				senderVipTier: currentUser.vipTier ?? 0,
				recipient: resolvedRecipientName,
				context: resolvedContext,
				streamId: resolvedStreamId,
				roomId: resolvedRoomId,
				createdAtMs: now
			});
		}
		return true;
	};
	const simulateDemoHostGift = (coinsAmount = 1e3, giftName = "Demo Royal Gift") => {
		const matchedGift = VIRTUAL_GIFTS.find((g) => g.coins === coinsAmount) || {
			id: `demo_${coinsAmount}`,
			name: giftName,
			icon: "🎁",
			coins: coinsAmount,
			animationType: "sparkle",
			description: "Demo gift with 60% host diamond split"
		};
		const res = executeGiftEconomy(matchedGift, currentUser.id, 1, currentUser.displayName, { context: "demo" });
		if (!res.success) return {
			success: false,
			message: `You need ${coinsAmount.toLocaleString()} Coins to run this demo 60/40 split test. Get Coins through an Admin-approved Coin Seller Agency first.`,
			hostDiamonds: res.hostDiamonds,
			appShareCoins: res.appShareCoins
		};
		return {
			success: true,
			message: `60/40 Split Applied: +${res.hostDiamonds.toLocaleString()} 💎 credited to Host Diamond Wallet (${res.appShareCoins.toLocaleString()} Coins App Share)!`,
			hostDiamonds: res.hostDiamonds,
			appShareCoins: res.appShareCoins
		};
	};
	const clearActiveGiftBanner = (0, import_react.useCallback)(() => {
		setActiveGiftBanner(null);
	}, []);
	const openPartyRoom = (room) => {
		if (adminModerationState.isPartyRestricted && adminModerationState.partyRestriction) {
			setActiveFeatureRestrictionModal({
				scope: "party",
				detail: adminModerationState.partyRestriction
			});
			return;
		}
		setActiveGiftBanner(null);
		if (activeStream) {
			realtimeSocket.leaveRoom("live", activeStream.id);
			p2pStreamingEngine.stopHostBroadcast(activeStream.id, true).catch(() => {});
			p2pStreamingEngine.unsubscribeFromRemoteBroadcast(activeStream.id, true).catch(() => {});
			p2pStreamingEngine.stopLocalMediaStream();
			setActiveStream(null);
		}
		const uid = auth.currentUser?.uid || currentUser.id;
		const isOwnerHost = Boolean(uid && room.host?.id === uid);
		if (!isOwnerHost && isDiscoveryCardExpired(room, 28e3, Date.now())) {
			setPartyRooms((prev) => prev.filter((r) => r.id !== room.id));
			return;
		}
		const safeSeats = Array.isArray(room.seats) ? room.seats : [];
		if (isOwnerHost) {
			clearPartyHostAutoCloseTimer(room.id);
			removedPartyUntilRef.current.delete(room.id);
		}
		const nextRoom = isOwnerHost ? {
			...room,
			seats: safeSeats,
			isHostPresent: true,
			hostLeftAtMs: null,
			autoCloseAtMs: null,
			activeViewers: Math.max(1, Number(room.activeViewers) || 0)
		} : {
			...room,
			seats: safeSeats
		};
		setActivePartyRoom(nextRoom);
		if (isOwnerHost) {
			setPartyRooms((prev) => prev.map((r) => r.id === nextRoom.id ? nextRoom : r));
			realtimeSocket.announcePartyRoom({
				id: nextRoom.id,
				...nextRoom.sessionId ? { sessionId: nextRoom.sessionId } : {},
				host: nextRoom.host,
				title: nextRoom.title,
				level: nextRoom.level,
				isActive: true,
				isHostPresent: true,
				hostLeftAtMs: null,
				autoCloseAtMs: null,
				activeViewers: nextRoom.activeViewers,
				lastSeenAtMs: Date.now()
			});
			updatePartyRoomFields(nextRoom.id, {
				isHostPresent: true,
				hostLeftAtMs: null,
				autoCloseAtMs: null,
				activeViewers: nextRoom.activeViewers,
				lastSeenAtMs: Date.now()
			}).catch(() => {});
		}
		const mySeat = safeSeats.find((s) => s.user?.id === uid);
		setUserSeatIndex(mySeat ? Number(mySeat.seatIndex) : null);
		setIsMicMuted(mySeat ? Boolean(mySeat.isMuted || mySeat.isHostMuted) : false);
		setCurrentScreen("party_room");
	};
	const closePartyRoom = (shouldDelete = false, options) => {
		setActiveGiftBanner(null);
		if (activePartyRoom) {
			const roomToClose = activePartyRoom;
			const uid = auth.currentUser?.uid || currentUser.id;
			const isOwnerHost = Boolean(uid && roomToClose.host?.id === uid);
			realtimeSocket.leaveRoom("party", roomToClose.id);
			agoraPartyEngine.stopPartyVoice(roomToClose.id).catch(() => {});
			if (shouldDelete) {
				clearPartyHostAutoCloseTimer(roomToClose.id);
				const targetsMap = /* @__PURE__ */ new Map();
				targetsMap.set(roomToClose.id, roomToClose);
				partyRooms.forEach((r) => {
					if (r.host?.id === uid && !targetsMap.has(r.id)) targetsMap.set(r.id, r);
				});
				const deletePromises = [];
				targetsMap.forEach((r) => {
					clearPartyHostAutoCloseTimer(r.id);
					removedPartyUntilRef.current.set(r.id, Date.now());
					realtimeSocket.removePartyRoom(r.id);
					deletePromises.push(deletePartyRoomFromFirestore(r.id, r.sessionId).catch(() => {}));
				});
				Promise.all(deletePromises).then(() => {
					if (auth.currentUser?.uid) return purgeStaleHostCardsInFirestore(auth.currentUser.uid, {
						keepPartyId: null,
						keepLiveId: activeStreamIdRef.current
					});
				}).catch(() => {});
				setPartyRooms((prev) => prev.filter((r) => r.id !== roomToClose.id && r.host?.id !== uid));
			} else {
				const nextViewers = typeof options?.remainingViewers === "number" ? Math.max(0, Math.floor(options.remainingViewers)) : 0;
				const safeSeats = Array.isArray(roomToClose.seats) ? roomToClose.seats : [];
				if (isOwnerHost) {
					const leftAtMs = Date.now();
					const closeAtMs = leftAtMs + HOST_LEFT_AUTO_CLOSE_MS;
					const updatedRoom = {
						...roomToClose,
						seats: safeSeats,
						isHostPresent: false,
						hostLeftAtMs: leftAtMs,
						autoCloseAtMs: closeAtMs,
						activeViewers: nextViewers,
						lastSeenAtMs: leftAtMs
					};
					setPartyRooms((prev) => prev.map((r) => r.id === roomToClose.id ? updatedRoom : r));
					realtimeSocket.sendRoomSignal("party", roomToClose.id, {
						type: "host_left",
						hostLeftAtMs: leftAtMs,
						autoCloseAtMs: closeAtMs
					});
					realtimeSocket.announcePartyRoom({
						id: roomToClose.id,
						...roomToClose.sessionId ? { sessionId: roomToClose.sessionId } : {},
						isHostPresent: false,
						hostLeftAtMs: leftAtMs,
						autoCloseAtMs: closeAtMs,
						activeViewers: nextViewers,
						lastSeenAtMs: leftAtMs
					});
					updatePartyRoomFields(roomToClose.id, {
						isHostPresent: false,
						hostLeftAtMs: leftAtMs,
						autoCloseAtMs: closeAtMs,
						activeViewers: nextViewers,
						lastSeenAtMs: leftAtMs
					}).catch(() => {});
					clearPartyHostAutoCloseTimer(roomToClose.id);
					const autoCloseTimer = setTimeout(() => {
						partyHostAutoCloseTimersRef.current.delete(roomToClose.id);
						removedPartyUntilRef.current.set(roomToClose.id, Date.now());
						realtimeSocket.removePartyRoom(roomToClose.id);
						deletePartyRoomFromFirestore(roomToClose.id, roomToClose.sessionId).catch(() => {});
						setPartyRooms((prev) => prev.filter((r) => r.id !== roomToClose.id));
					}, HOST_LEFT_AUTO_CLOSE_MS);
					partyHostAutoCloseTimersRef.current.set(roomToClose.id, autoCloseTimer);
				} else {
					const mySeated = safeSeats.find((s) => s.user?.id === uid);
					const vacatedSeats = mySeated ? safeSeats.map((s) => s.user?.id === uid ? {
						...s,
						user: null,
						isSpeaking: false,
						isMuted: false,
						isHostMuted: false
					} : s) : safeSeats;
					const updatedRoom = {
						...roomToClose,
						seats: vacatedSeats,
						activeViewers: nextViewers
					};
					setPartyRooms((prev) => prev.map((r) => r.id === roomToClose.id ? updatedRoom : r));
					if (roomToClose.isHostPresent !== false) {
						realtimeSocket.announcePartyRoom({
							id: roomToClose.id,
							...roomToClose.sessionId ? { sessionId: roomToClose.sessionId } : {},
							seats: vacatedSeats,
							activeViewers: nextViewers
						});
						if (mySeated) updatePartyRoomSeat(roomToClose.id, mySeated.seatIndex, null, uid).catch(() => {});
						updatePartyRoomFields(roomToClose.id, { activeViewers: nextViewers }).catch(() => {});
					}
				}
			}
		}
		setActivePartyRoom(null);
		setUserSeatIndex(null);
		setIsMicMuted(false);
		navigateBack();
	};
	const createPartyRoom = async (room) => {
		if (adminModerationState.isPartyRestricted && adminModerationState.partyRestriction) {
			setActiveFeatureRestrictionModal({
				scope: "party",
				detail: adminModerationState.partyRestriction
			});
			return {
				success: false,
				error: `YOUR PARTY ACCESS HAS BEEN RESTRICTED. Reason: ${adminModerationState.partyRestriction.reason}`
			};
		}
		const firebaseUid = auth.currentUser?.uid;
		if (!firebaseUid) return {
			success: false,
			error: "Please sign in first to host a Party Room."
		};
		const existingMyRoom = partyRooms.find((r) => r.isActive !== false && r.host?.id === firebaseUid);
		if (existingMyRoom) {
			openPartyRoom(existingMyRoom);
			return {
				success: true,
				alreadyExists: true,
				room: existingMyRoom
			};
		}
		const canonicalId = getCanonicalPartyRoomId(firebaseUid);
		clearPartyHostAutoCloseTimer(canonicalId);
		removedPartyUntilRef.current.delete(canonicalId);
		const freshSessionId = `ps_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
		const cleanSeats = (Array.isArray(room.seats) ? room.seats : []).map((s, idx) => ({
			seatIndex: Number.isFinite(Number(s?.seatIndex)) ? Number(s.seatIndex) : idx,
			user: null,
			isMuted: false,
			isHostMuted: false,
			isLocked: false,
			isSpeaking: false,
			receivedCoins: 0
		}));
		const normalizedRoom = {
			...room,
			id: canonicalId,
			sessionId: freshSessionId,
			isActive: true,
			isHostPresent: true,
			hostLeftAtMs: null,
			autoCloseAtMs: null,
			activeViewers: 1,
			totalGiftCoins: 0,
			moderatorIds: [],
			kickedUserIds: [],
			blockedUserIds: [],
			seats: cleanSeats,
			host: {
				...room.host,
				id: firebaseUid
			}
		};
		try {
			realtimeSocket.announcePartyRoom(normalizedRoom);
			await syncPartyRoomToFirestore(normalizedRoom, { overwrite: true });
			purgeStaleHostCardsInFirestore(firebaseUid, {
				keepPartyId: canonicalId,
				keepLiveId: activeStreamIdRef.current
			}).catch(() => {});
			setPartyRooms((prev) => [normalizedRoom, ...prev.filter((r) => r.id !== canonicalId && r.host?.id !== firebaseUid)]);
			fetchBroadcastRecipientIds(firebaseUid, 25).then((uids) => {
				uids.forEach((recipientId) => {
					sendFirestoreNotification({
						recipientId,
						type: "party_invite",
						category: "partyInvites",
						title: `🎙️ ${normalizedRoom.host.displayName} opened a Party Room!`,
						message: `Join "${normalizedRoom.title || "Voice Party Room"}" — open mic seats are ready!`,
						senderName: normalizedRoom.host.displayName,
						senderAvatar: normalizedRoom.host.avatar,
						screen: "party_room",
						roomId: normalizedRoom.id
					}).catch(() => {});
				});
			}).catch(() => {});
			openPartyRoom(normalizedRoom);
			return {
				success: true,
				alreadyExists: false,
				room: normalizedRoom
			};
		} catch (err) {
			realtimeSocket.removePartyRoom(normalizedRoom.id);
			console.error("Failed to create party room:", err);
			let msg = "Unable to save Party Room to database.";
			if (String(err?.code || "").toLowerCase() === "permission-denied" || /missing or insufficient permissions/i.test(String(err?.message || ""))) msg = "Firebase permission denied while creating the Party Room. Please verify that the latest firestore.rules are deployed to the same Firebase project and named Firestore database used by this app. Also check users/" + firebaseUid + " for an active party restriction (partyDisabled / partySuspended / partyRestricted). No moderation restriction has been bypassed.";
			else if (err instanceof Error && err.message) try {
				msg = JSON.parse(err.message).error || err.message;
			} catch {
				msg = err.message;
			}
			return {
				success: false,
				error: msg
			};
		}
	};
	const updateActivePartyRoomLevel = (level) => {
		if (!activePartyRoom) return;
		const updated = {
			...activePartyRoom,
			level
		};
		setActivePartyRoom(updated);
		setPartyRooms((prev) => prev.map((r) => r.id === updated.id ? updated : r));
		syncPartyRoomToFirestore(updated).catch(() => {});
	};
	const toggleSeat = async (seatIndex) => {
		if (!activePartyRoom || !currentUser?.id) return {
			success: false,
			reason: "NO_ACTIVE_ROOM"
		};
		const room = activePartyRoom;
		if (seatMutationInFlightRef.current.has(room.id)) return {
			success: false,
			reason: "IN_PROGRESS"
		};
		const isLeaving = userSeatIndex === seatIndex;
		const effectiveUser = auth.currentUser?.uid ? {
			...currentUser,
			id: auth.currentUser.uid
		} : currentUser;
		const targetServerSeat = Array.isArray(room.seats) ? room.seats.find((s) => Number(s.seatIndex) === seatIndex) : null;
		const nextSeatMuted = isLeaving ? false : Boolean(targetServerSeat?.isHostMuted);
		seatMutationInFlightRef.current.add(room.id);
		try {
			const result = await updatePartyRoomSeat(room.id, seatIndex, isLeaving ? null : effectiveUser, effectiveUser.id, nextSeatMuted);
			if (result.success && result.seats) {
				const committedSeats = result.seats;
				const nowMs = Date.now();
				const verifiedRoom = {
					...room,
					seats: committedSeats,
					lastSeenAtMs: nowMs
				};
				setActivePartyRoom((prev) => prev && prev.id === room.id ? {
					...prev,
					seats: committedSeats,
					lastSeenAtMs: nowMs
				} : verifiedRoom);
				setPartyRooms((prev) => prev.map((item) => item.id === room.id ? {
					...item,
					seats: committedSeats,
					lastSeenAtMs: nowMs
				} : item));
				const mySeat = committedSeats.find((s) => s.user?.id === effectiveUser.id);
				setUserSeatIndex(mySeat ? Number(mySeat.seatIndex) : null);
				if (mySeat) setIsMicMuted(Boolean(mySeat.isMuted || mySeat.isHostMuted));
				else setIsMicMuted(false);
				realtimeSocket.announcePartyRoom({
					id: room.id,
					seats: result.seats,
					lastSeenAtMs: nowMs
				});
				return { success: true };
			}
			console.warn("Party seat update rejected:", result.reason);
			return {
				success: false,
				reason: result.reason || "REJECTED"
			};
		} finally {
			seatMutationInFlightRef.current.delete(room.id);
		}
	};
	const openConversation = (conv) => {
		setActiveConversation(conv);
		if (conv) setCurrentScreen("chat_conversation");
		else {
			setActiveTabState("chat");
			setCurrentScreen("chat");
		}
	};
	const openPublicUserProfile = (user) => {
		setViewingPublicUser(user);
	};
	const closePublicUserProfile = () => {
		setViewingPublicUser(null);
	};
	const openUploadScreen = (mode = "post") => {
		setUploadInitialMode(mode);
		setCurrentScreen("upload");
	};
	const toggleFollowUser = async (targetUser) => {
		const myUid = auth.currentUser?.uid || currentUser.id;
		if (!targetUser?.id || targetUser.id === myUid) return false;
		const shouldFollow = !followingUserIds.includes(targetUser.id);
		const isFollowBack = shouldFollow && followerUserIds.includes(targetUser.id);
		setFollowingUserIds((prev) => shouldFollow ? Array.from(/* @__PURE__ */ new Set([...prev, targetUser.id])) : prev.filter((id) => id !== targetUser.id));
		if (auth.currentUser?.uid) return setUserFollowStateFirestore({
			me: currentUser,
			target: targetUser,
			shouldFollow,
			isFollowBack
		});
		return shouldFollow;
	};
	const startDirectMessage = async (targetUser) => {
		if (!targetUser?.id) return;
		const myUid = auth.currentUser?.uid || currentUser.id;
		if (targetUser.id === myUid) return;
		const chatId = auth.currentUser?.uid ? buildDirectChatId(auth.currentUser.uid, targetUser.id) : `conv_${targetUser.id}`;
		const convToOpen = conversations.find((c) => c.id === chatId || !c.isGroup && c.user?.id === targetUser.id) || {
			id: chatId,
			user: {
				...targetUser,
				displayName: targetUser.displayName || "Alpha Mate User",
				username: targetUser.username || "",
				uniqueId: targetUser.uniqueId || "",
				avatar: targetUser.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"
			},
			lastMessage: "Selected for chat",
			lastTimestamp: "Just now",
			unreadCount: 0,
			isGroup: false,
			requestStatus: "new_request",
			messages: []
		};
		setActiveConversation(convToOpen);
		setCurrentScreen("chat_conversation");
	};
	const contactAgencyInApp = async (agency) => {
		const ownerUid = String(agency.ownerUserId || "").trim();
		if (!ownerUid) return {
			success: false,
			message: "This agency has no linked owner account for in-app messaging yet."
		};
		if (ownerUid === (auth.currentUser?.uid || currentUser.id)) return {
			success: false,
			message: "You are the owner of this official agency."
		};
		let targetUser = (realUsers.length > 0 ? realUsers : registeredUsers).find((u) => u.id === ownerUid) || null;
		if (!targetUser) try {
			const fetched = await getUserProfileFromFirestore(ownerUid);
			if (fetched) targetUser = {
				...CURRENT_USER,
				...fetched,
				id: ownerUid,
				displayName: fetched.displayName || agency.ownerName || agency.agencyName,
				username: fetched.username || (agency.agencyCode ? agency.agencyCode.toLowerCase() : "agency"),
				uniqueId: fetched.uniqueId || agency.agencyCode || "",
				avatar: fetched.avatar || agency.ownerAvatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"
			};
		} catch {}
		const resolvedUser = targetUser || {
			...CURRENT_USER,
			id: ownerUid,
			uniqueId: agency.agencyCode || "",
			username: (agency.agencyCode || "agency").toLowerCase(),
			displayName: agency.ownerName || agency.agencyName,
			avatar: agency.ownerAvatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
			bio: `Official Representative — ${agency.agencyName}`,
			isVerified: true,
			agencyId: agency.agencyId,
			agencyName: agency.agencyName,
			agencyCode: agency.agencyCode
		};
		await startDirectMessage(resolvedUser);
		return {
			success: true,
			message: `Opened in-app chat with ${resolvedUser.displayName}.`
		};
	};
	const sendMessage = (convId, text, imageUrl) => {
		if (!text.trim() && !imageUrl) return;
		const newMsg = {
			id: `msg_${Date.now()}`,
			senderId: currentUser.id,
			senderName: currentUser.displayName,
			senderAvatar: currentUser.avatar,
			text: text.trim(),
			imageUrl,
			timestamp: "Just now",
			isRead: true,
			isMe: true
		};
		setConversations((prev) => prev.map((c) => {
			if (c.id === convId) return {
				...c,
				lastMessage: text.trim() || "Photo sent",
				lastTimestamp: "Just now",
				messages: [...c.messages, newMsg]
			};
			return c;
		}));
		if (activeConversation && activeConversation.id === convId) setActiveConversation((prev) => prev ? {
			...prev,
			lastMessage: text.trim() || "Photo sent",
			lastTimestamp: "Just now",
			messages: [...prev.messages, newMsg]
		} : null);
	};
	const addVideoPost = (videoData) => {
		const newPost = {
			id: `vid_${Date.now()}`,
			...videoData,
			likes: 1,
			commentsCount: 0,
			sharesCount: 0,
			viewsCount: 1,
			feedCategory: "For You",
			isLiked: false,
			timestamp: "Just now"
		};
		setVideos((prev) => [newPost, ...prev]);
	};
	const toggleLikeVideo = (videoId) => {
		const targetVideo = videos.find((v) => v.id === videoId);
		if (!targetVideo) return;
		const willLike = !targetVideo.isLiked;
		try {
			const storageKey = `alphamate_liked_reels_${firebaseUser?.uid || "guest"}`;
			const raw = window.localStorage.getItem(storageKey);
			const parsed = raw ? JSON.parse(raw) : [];
			const set = new Set(Array.isArray(parsed) ? parsed : []);
			if (willLike) set.add(videoId);
			else set.delete(videoId);
			window.localStorage.setItem(storageKey, JSON.stringify(Array.from(set).slice(-500)));
		} catch {}
		toggleReelLike(videoId, willLike).catch(() => {});
		setVideos((prev) => prev.map((v) => {
			if (v.id === videoId) return {
				...v,
				isLiked: willLike,
				likes: willLike ? v.likes + 1 : Math.max(0, v.likes - 1)
			};
			return v;
		}));
		if (willLike && targetVideo.user?.id && targetVideo.user.id !== currentUser.id) sendNotificationToUser({
			recipientId: targetVideo.user.id,
			type: "like",
			category: "likes",
			title: `💖 ${currentUser.displayName} liked your Moment`,
			message: `"${targetVideo.title || "Your video"}" received a new like!`,
			screen: "moments",
			reelId: targetVideo.id
		}).catch(() => {});
	};
	const deleteVideoPost = async (postId, videoKey) => {
		setVideos((prev) => prev.filter((v) => v.id !== postId));
		try {
			await deleteReel(postId, videoKey || "");
		} catch (err) {
			console.warn("Reel deletion error:", err);
			throw err;
		}
	};
	const addMyStory = (storyData) => {
		const newStory = {
			id: `story_me_${Date.now()}`,
			mediaUrl: storyData.mediaUrl,
			caption: storyData.caption,
			musicTitle: storyData.musicTitle,
			backgroundColor: storyData.backgroundColor,
			stickers: storyData.stickers,
			createdAt: "Just now",
			likes: 0,
			isLiked: false,
			viewsCount: 1
		};
		setMyStories((prev) => {
			const updated = [newStory, ...prev];
			try {
				localStorage.setItem("alphamate_my_stories", JSON.stringify(updated));
			} catch {}
			return updated;
		});
	};
	const toggleLikeStory = (friendId, storyId) => {
		if (friendId === "me" || friendId === currentUser.id) {
			setMyStories((prev) => prev.map((s) => {
				if (s.id === storyId) {
					const isLiked = !s.isLiked;
					return {
						...s,
						isLiked,
						likes: isLiked ? s.likes + 1 : Math.max(0, s.likes - 1)
					};
				}
				return s;
			}));
			return;
		}
		setFriendStories((prev) => prev.map((f) => {
			if (f.id === friendId || f.user.id === friendId) return {
				...f,
				stories: f.stories.map((s) => {
					if (s.id === storyId) {
						const isLiked = !s.isLiked;
						return {
							...s,
							isLiked,
							likes: isLiked ? s.likes + 1 : Math.max(0, s.likes - 1)
						};
					}
					return s;
				})
			};
			return f;
		}));
	};
	const reactToStory = (friendId, storyId, _emoji) => {
		setFriendStories((prev) => prev.map((f) => {
			if (f.id === friendId || f.user.id === friendId) return {
				...f,
				stories: f.stories.map((s) => {
					if (s.id === storyId) return {
						...s,
						likes: s.likes + 1,
						isLiked: true
					};
					return s;
				})
			};
			return f;
		}));
	};
	const markStorySeen = (friendId) => {
		setFriendStories((prev) => prev.map((f) => f.id === friendId || f.user.id === friendId ? {
			...f,
			isSeen: true
		} : f));
	};
	const addCoins = (amount, reason) => {
		setCoins((prev) => prev + amount);
		setCurrentUser((prev) => {
			const updated = {
				...prev,
				coins: (prev.coins || 0) + amount
			};
			try {
				localStorage.setItem("alphamate_current_user", JSON.stringify(updated));
			} catch {}
			return updated;
		});
		const newTx = {
			id: `tx_${Date.now()}`,
			type: "reward",
			amount,
			currency: "coins",
			title: reason || "Coins Reward",
			date: "Just now",
			status: "completed"
		};
		setTransactions((prev) => [newTx, ...prev]);
	};
	const addDiamonds = (amount, reason) => {
		setDiamonds((prev) => prev + amount);
		setCurrentUser((prev) => {
			const updated = {
				...prev,
				diamonds: (prev.diamonds || 0) + amount
			};
			try {
				localStorage.setItem("alphamate_current_user", JSON.stringify(updated));
			} catch {}
			return updated;
		});
		const newTx = {
			id: `tx_${Date.now()}`,
			type: "gift_received",
			amount,
			currency: "diamonds",
			title: reason || "Gift Received / Stream Earnings",
			date: "Just now",
			status: "completed"
		};
		setTransactions((prev) => [newTx, ...prev]);
	};
	const rechargeCoins = async (_amount, _priceUSD, _paymentMethod) => {
		return false;
	};
	const withdrawDiamonds = (amountUSD, method, accountDetails) => {
		if (amountUSD < 10) return {
			success: false,
			message: "Minimum withdrawal amount is $10.00 (100,000 Diamonds)"
		};
		const diamondsNeeded = Math.round(amountUSD * 1e4);
		if (diamonds < diamondsNeeded) return {
			success: false,
			message: `Insufficient diamonds! You need ${diamondsNeeded.toLocaleString()} Diamonds for a $${amountUSD.toFixed(2)} withdrawal.`
		};
		const pkrAmount = Math.round(amountUSD * 280);
		setDiamonds((prev) => Math.max(0, prev - diamondsNeeded));
		setHeldDiamonds((prev) => prev + diamondsNeeded);
		setCurrentUser((prev) => {
			const updated = {
				...prev,
				diamonds: Math.max(0, (prev.diamonds || 0) - diamondsNeeded),
				heldDiamonds: (prev.heldDiamonds || 0) + diamondsNeeded
			};
			try {
				localStorage.setItem("alphamate_current_user", JSON.stringify(updated));
			} catch {}
			return updated;
		});
		const newTx = {
			id: `tx_withdraw_${Date.now()}`,
			type: "withdrawal",
			amount: amountUSD,
			currency: "USD",
			title: `Withdrawal via ${method} ($${amountUSD.toFixed(2)} / PKR ${pkrAmount.toLocaleString()})`,
			date: "Just now",
			status: "pending",
			heldDiamonds: diamondsNeeded,
			pkrAmount,
			accountDetails: {
				method,
				title: accountDetails.title,
				number: accountDetails.number,
				bankName: accountDetails.bankName
			}
		};
		setTransactions((prev) => [newTx, ...prev]);
		const withdrawNotif = {
			id: `notif_withdraw_${Date.now()}`,
			type: "system",
			title: "💸 Withdrawal Request Submitted (Pending)",
			message: `Your withdrawal of $${amountUSD.toFixed(2)} (PKR ${pkrAmount.toLocaleString()}) via ${method} has been submitted to admin. ${diamondsNeeded.toLocaleString()} Diamonds are now securely held until approval. Processing time: 12-24 hours.`,
			timestamp: "Just now",
			isRead: false
		};
		setNotifications((prev) => [withdrawNotif, ...prev]);
		return {
			success: true,
			message: `Withdrawal request for $${amountUSD.toFixed(2)} (PKR ${pkrAmount.toLocaleString()}) submitted! ${diamondsNeeded.toLocaleString()} Diamonds are held pending admin review.`
		};
	};
	const equipFrame = (frameId) => {
		setCurrentUser((prev) => {
			const updated = {
				...prev,
				activeFrame: frameId
			};
			try {
				localStorage.setItem("alphamate_current_user", JSON.stringify(updated));
			} catch {}
			return updated;
		});
	};
	const equipHonorTitle = (title) => {
		setCurrentUser((prev) => {
			const updated = {
				...prev,
				activeHonorTitle: title
			};
			try {
				localStorage.setItem("alphamate_current_user", JSON.stringify(updated));
			} catch {}
			return updated;
		});
	};
	const exchangeDiamondsToCoins = (diamondsAmount) => {
		const cleanAmount = Math.floor(Number(diamondsAmount) || 0);
		if (cleanAmount <= 0) return {
			success: false,
			message: "Please enter a valid amount of diamonds to exchange"
		};
		const liveDiamonds = Math.max(diamondsRef.current, diamonds);
		if (liveDiamonds < cleanAmount) return {
			success: false,
			message: "Insufficient diamonds balance"
		};
		const nextDiamonds = Math.max(0, liveDiamonds - cleanAmount);
		const nextCoins = Math.max(0, coinsRef.current + cleanAmount);
		diamondsRef.current = nextDiamonds;
		coinsRef.current = nextCoins;
		setDiamonds(nextDiamonds);
		setCoins(nextCoins);
		setCurrentUser((prev) => {
			const updated = {
				...prev,
				diamonds: nextDiamonds,
				coins: nextCoins
			};
			currentUserRef.current = updated;
			try {
				localStorage.setItem("alphamate_current_user", JSON.stringify(updated));
			} catch {}
			return updated;
		});
		const newTx = {
			id: `tx_exchange_${Date.now()}`,
			type: "diamond_exchange",
			amount: cleanAmount,
			currency: "coins",
			walletType: "gifting",
			direction: "credit",
			title: `Converted ${cleanAmount.toLocaleString()} Diamonds to Coins`,
			date: "Just now",
			status: "completed"
		};
		setTransactions((prev) => [newTx, ...prev]);
		if (firebaseUser?.uid) exchangeDiamondsToCoinsFirestore(cleanAmount).then((res) => {
			diamondsRef.current = res.nextDiamonds;
			coinsRef.current = res.nextCoins;
			setDiamonds(res.nextDiamonds);
			setCoins(res.nextCoins);
		}).catch((err) => {
			console.warn("[exchangeDiamondsToCoins] Firestore sync failed:", err);
		});
		return {
			success: true,
			message: `Successfully converted ${cleanAmount.toLocaleString()} Diamonds into ${cleanAmount.toLocaleString()} Coins!`
		};
	};
	const purchaseStoreItem = (cost, currency, itemTitle) => {
		if (currency === "coins") {
			if (coins < cost) return false;
			setCoins((c) => c - cost);
		} else {
			if (diamonds < cost) return false;
			setDiamonds((d) => d - cost);
		}
		const newTx = {
			id: `tx_${Date.now()}`,
			type: "gift_sent",
			amount: cost,
			currency,
			title: `Store Purchase: ${itemTitle}`,
			date: "Just now",
			status: "completed"
		};
		setTransactions((prev) => [newTx, ...prev]);
		return true;
	};
	const markNotificationRead = (id) => {
		const matched = notifications.find((n) => n.id === id);
		primaryNotifsRef.current = primaryNotifsRef.current.map((n) => n.id === id ? {
			...n,
			isRead: true
		} : n);
		adminActionNotifsRef.current = adminActionNotifsRef.current.map((n) => n.id === id ? {
			...n,
			isRead: true
		} : n);
		transitionNotifsRef.current = transitionNotifsRef.current.map((n) => n.id === id ? {
			...n,
			isRead: true
		} : n);
		setNotifications((prev) => prev.map((n) => n.id === id ? {
			...n,
			isRead: true
		} : n));
		if (firebaseUser?.uid && !id.startsWith("notif_") && !id.startsWith("local_")) {
			if (matched && matched.sourceCollection && matched.sourceCollection !== "notifications") markAdminActionItemRead(firebaseUser.uid, matched).catch(() => {});
			else markFirestoreNotificationRead(firebaseUser.uid, id).catch(() => {});
		}
	};
	const dismissActiveAdminWarning = (markRead = true) => {
		if (activeAdminWarning) {
			dismissedWarningIdsRef.current.add(activeAdminWarning.id);
			if (markRead) markNotificationRead(activeAdminWarning.id);
		}
		setActiveAdminWarning(null);
	};
	const openAdminNotificationDetails = (item) => {
		if (!item.isRead) markNotificationRead(item.id);
		setSelectedAdminNotification(item);
	};
	const markAllNotificationsRead = () => {
		const unreadItems = notifications.filter((n) => !n.isRead);
		primaryNotifsRef.current = primaryNotifsRef.current.map((n) => ({
			...n,
			isRead: true
		}));
		adminActionNotifsRef.current = adminActionNotifsRef.current.map((n) => ({
			...n,
			isRead: true
		}));
		transitionNotifsRef.current = transitionNotifsRef.current.map((n) => ({
			...n,
			isRead: true
		}));
		setNotifications((prev) => prev.map((n) => ({
			...n,
			isRead: true
		})));
		if (firebaseUser?.uid) {
			const fsIds = unreadItems.filter((n) => (!n.sourceCollection || n.sourceCollection === "notifications") && !n.id.startsWith("notif_") && !n.id.startsWith("local_")).map((n) => n.id);
			if (fsIds.length > 0) markAllFirestoreNotificationsRead(firebaseUser.uid, fsIds).catch(() => {});
			unreadItems.filter((n) => n.sourceCollection === "adminActions" || n.sourceCollection === "warnings").forEach((n) => {
				markAdminActionItemRead(firebaseUser.uid, n).catch(() => {});
			});
		}
	};
	const unreadNotificationsCount = notifications.filter((n) => !n.isRead).length;
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const handleOnline = () => {
			recoverFirestoreNetwork().catch(() => {});
			if (auth.currentUser) realtimeSocket.ensureConnected();
		};
		window.addEventListener("online", handleOnline);
		return () => window.removeEventListener("online", handleOnline);
	}, []);
	const refreshScope = async (requestedScope) => {
		const inferredScope = requestedScope || (activeStream && currentScreen === "live_stream" ? "live_stream" : activePartyRoom ? "party_room" : currentScreen || "home");
		const net = await recoverFirestoreNetwork();
		if (!net.online) return {
			ok: false,
			message: net.error || "No internet connection. Check your network and retry."
		};
		if (auth.currentUser) await realtimeSocket.forceReconnect().catch(() => {});
		const refreshUserProfileFromServer = async () => {
			const uid = auth.currentUser?.uid || firebaseUser?.uid;
			if (!uid) return;
			try {
				const remote = await getUserProfileFromFirestore(uid, { forceRefresh: true });
				if (!remote) return;
				if (typeof remote.coins === "number") {
					coinsRef.current = remote.coins;
					setCoins(remote.coins);
				}
				if (typeof remote.diamonds === "number") {
					diamondsRef.current = remote.diamonds;
					setDiamonds(remote.diamonds);
				}
				if (typeof remote.heldDiamonds === "number") setHeldDiamonds(remote.heldDiamonds);
				const remoteSpent = getEffectiveCoinsSpent({
					totalCoinsSpent: remote.totalCoinsSpent,
					xp: remote.xp,
					level: remote.level
				});
				const remoteStats = getLevelProgressStats({
					totalCoinsSpent: remoteSpent,
					xp: remoteSpent,
					level: remote.level
				});
				const remoteVip = Math.max(Number(remote.vipTier ?? 0) || 0, remoteStats.vipTierFromLevel);
				setCurrentUser((prev) => {
					const nextUser = {
						...prev,
						...remote,
						id: uid,
						level: remoteStats.level,
						xp: remoteSpent,
						totalCoinsSpent: remoteSpent,
						nextLevelXp: remoteStats.nextLevelTargetCoins,
						vipTier: remoteVip
					};
					currentUserRef.current = nextUser;
					return nextUser;
				});
			} catch {}
		};
		switch (inferredScope) {
			case "live_stream":
				if (activeStream?.id) {
					const freshStream = await fetchLiveStreamFromServer(activeStream.id);
					if (freshStream && freshStream.isActive !== false) setActiveStream((prev) => prev && prev.id === freshStream.id ? {
						...prev,
						...freshStream
					} : prev);
				}
				setLiveRefreshTick((n) => n + 1);
				setDiscoveryRefreshEpoch((n) => n + 1);
				return {
					ok: true,
					message: "Live broadcast refreshed"
				};
			case "party_room":
				if (activePartyRoom?.id) {
					const freshRoom = await fetchPartyRoomFromServer(activePartyRoom.id);
					if (freshRoom && freshRoom.isActive !== false) setActivePartyRoom((prev) => prev && prev.id === freshRoom.id ? {
						...prev,
						...freshRoom
					} : prev);
				}
				setPartyRefreshTick((n) => n + 1);
				setDiscoveryRefreshEpoch((n) => n + 1);
				return {
					ok: true,
					message: "Party room refreshed"
				};
			case "party":
				setDiscoveryRefreshEpoch((n) => n + 1);
				return {
					ok: true,
					message: "Party rooms updated"
				};
			case "moments":
				setReelsRefreshEpoch((n) => n + 1);
				setUserSyncRefreshEpoch((n) => n + 1);
				return {
					ok: true,
					message: "Moments feed refreshed"
				};
			case "chat":
				setChatRefreshEpoch((n) => n + 1);
				setUserSyncRefreshEpoch((n) => n + 1);
				return {
					ok: true,
					message: "Chats synced"
				};
			case "search":
				setUserSyncRefreshEpoch((n) => n + 1);
				return {
					ok: true,
					message: "User directory refreshed"
				};
			case "leaderboard":
				setLeaderboardRefreshEpoch((n) => n + 1);
				await loadPreviousMonthLeaderboard().catch(() => {});
				return {
					ok: true,
					message: "Leaderboard updated"
				};
			case "profile":
			case "wallet":
			case "notifications":
			case "store":
			case "levels":
			case "settings":
			case "agency_management":
				await refreshUserProfileFromServer();
				setUserSyncRefreshEpoch((n) => n + 1);
				return {
					ok: true,
					message: "Account & network refreshed"
				};
			default:
				await refreshUserProfileFromServer();
				setDiscoveryRefreshEpoch((n) => n + 1);
				setReelsRefreshEpoch((n) => n + 1);
				setUserSyncRefreshEpoch((n) => n + 1);
				return {
					ok: true,
					message: "Home feed refreshed"
				};
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppContext.Provider, {
		value: {
			currentScreen,
			setCurrentScreen,
			activeTab,
			setActiveTab,
			navigateBack,
			screenHistory,
			legalConsent,
			setLegalConsent,
			isAuthenticated,
			currentUser,
			setCurrentUser,
			updateUserProfile,
			login,
			logout,
			register,
			registeredUsers,
			loginWithGoogle,
			registerWithFullDetails,
			loginWithCredentials,
			firebaseUser,
			firebaseAuthLoading,
			isEmailVerified,
			loginWithFirebaseGoogle,
			loginWithFirebaseEmail,
			registerWithFirebaseEmail,
			refreshFirebaseVerification,
			resendEmailVerificationLink,
			sendSignupEmailOtp,
			verifySignupEmailOtp,
			sendLoginEmailOtp,
			verifyLoginEmailOtp,
			sendPreSignupEmailOtp,
			verifyPreSignupEmailOtp,
			completePreSignupPassword,
			needsProfileRegistration: Boolean(isAuthenticated && firebaseUser && isEmailVerified && !isAccountRestrictedStatus(currentUser?.accountStatus) && !isProfileRegistrationCompleted(currentUser)),
			completeInAppProfileRegistration,
			checkUsernameAvailable,
			savedAccounts,
			maxSavedAccounts: 5,
			isAddingAccount,
			addingAccountReturnUid,
			showAccountSwitcherModal,
			setShowAccountSwitcherModal,
			switchAccount,
			startAddAccountFlow,
			cancelAddAccountFlow,
			removeSavedAccount,
			logoutFirebase,
			sendAccountDeletionOtp,
			verifyAccountDeletionOtp,
			deactivateCurrentAccount,
			requestPermanentAccountDeletion,
			recoverCurrentAccount,
			liveStreams,
			activeStream,
			openLiveStream,
			publishLiveStream,
			closeLiveStream,
			sendLiveGift,
			activeGiftBanner,
			clearActiveGiftBanner,
			giftTransactions,
			simulateDemoHostGift,
			activePKBattle,
			openPKBattle,
			pkScores,
			supportPKHost,
			partyRooms,
			activePartyRoom,
			openPartyRoom,
			closePartyRoom,
			createPartyRoom,
			updateActivePartyRoomLevel,
			toggleSeat,
			userSeatIndex,
			setUserSeatIndex,
			isMicMuted,
			setIsMicMuted,
			conversations,
			activeConversation,
			openConversation,
			startDirectMessage,
			sendMessage,
			videos,
			uploadInitialMode,
			openUploadScreen,
			addVideoPost,
			toggleLikeVideo,
			deleteVideoPost,
			friendStories,
			myStories,
			addMyStory,
			toggleLikeStory,
			reactToStory,
			markStorySeen,
			coins,
			diamonds,
			heldDiamonds,
			transactions,
			addCoins,
			addDiamonds,
			rechargeCoins,
			withdrawDiamonds,
			exchangeDiamondsToCoins,
			purchaseStoreItem,
			equipFrame,
			equipHonorTitle,
			dailyCheckInState,
			claimDailyReward,
			showDailyCheckInModal,
			setShowDailyCheckInModal,
			notifications,
			markNotificationRead,
			markAllNotificationsRead,
			unreadNotificationsCount,
			notificationPreferences,
			updateNotificationPreferences,
			toggleMasterNotifications,
			showPushSettingsModal,
			setShowPushSettingsModal,
			sendNotificationToUser,
			adminModerationState,
			activeAdminWarning,
			dismissActiveAdminWarning,
			selectedAdminNotification,
			setSelectedAdminNotification,
			openAdminNotificationDetails,
			activeFeatureRestrictionModal,
			setActiveFeatureRestrictionModal,
			leaderboardMonthKey,
			leaderboardPreviousMonthKey,
			leaderboardWeekKey,
			firestoreLeaderboardEntries,
			previousMonthLeaderboardEntries,
			localLeaderboardOverrides,
			previousMonthLocalOverrides,
			showLeaderboardModal,
			setShowLeaderboardModal,
			leaderboardInitialScope,
			setLeaderboardInitialScope,
			openLeaderboard,
			loadPreviousMonthLeaderboard,
			userHistoricalStats: evaluatedBadgeResult.nextStats,
			evaluatedBadges: evaluatedBadgeResult.evaluatedBadges,
			showBadgesModal,
			setShowBadgesModal,
			openBadgesModal,
			toggleEquipUserBadge,
			realUsers,
			followingUserIds,
			followerUserIds,
			toggleFollowUser,
			viewingPublicUser,
			openPublicUserProfile,
			closePublicUserProfile,
			searchQuery,
			setSearchQuery,
			refreshScope,
			chatRefreshEpoch,
			liveRefreshTick,
			partyRefreshTick,
			userSyncRefreshEpoch,
			deviceMode,
			setDeviceMode,
			customLogoUrl,
			setCustomLogoUrl,
			agencyProfile,
			officialCoinSellerAgencies,
			officialCoinSellerProfiles,
			agencyOrders,
			agencyTransactions,
			sendAgencyCoins,
			deliverAgencyOrder,
			rejectAgencyOrder,
			updateAgencyProfile,
			setAgencySecurityPin,
			createBuyerCoinOrder,
			findUserByIdOrUsername,
			findUserByIdOrUsernameAsync,
			hostAgencyProfile,
			agencyHosts,
			hostJoinRequests,
			myHostAgencyRequests,
			hostAgencyMembership,
			agencyApplications,
			allHostAgencies,
			contactAgencyInApp,
			updateHostAgencyProfile,
			setHostWeeklyTarget,
			updateHostCommission,
			updateHostContract,
			toggleHostLiveStatus,
			approveHostJoinRequest,
			rejectHostJoinRequest,
			removeHostFromAgency,
			requestHostResignation,
			submitHostJoinRequest,
			submitAgencyApplication,
			reviewAgencyApplication,
			adminAllocateAgencyCoins,
			unifiedCatalogGifts,
			catalogSyncStats,
			advancedGifts,
			adminCatalogGifts,
			publishedCatalogGifts,
			saveAdvancedGift,
			deleteAdvancedGift,
			migrateUnifiedGiftCatalog
		},
		children
	});
};
var useApp = () => {
	const context = (0, import_react.useContext)(AppContext);
	if (!context) throw new Error("useApp must be used within AppProvider");
	return context;
};
export { subscribeToReelComments as $, uploadPartyRoomCover as A, isOfficialAdminNotificationType as B, setChatPresence as C, subscribeToMyGroupInvites as D, subscribeToMyChats as E, getCachedUserProfileSnippet as F, audioFilter as G, agoraPartyEngine as H, BADGE_BY_ID as I, addReelComment as J, realtimeSocket as K, subscribeToUserBadgeStats as L, searchAllRealUsers as M, cacheUserProfileSnippet as N, subscribeToMySentChatRequests as O, clearProfileSnippetCache as P, subscribeToCreatorReels as Q, NOTIFICATION_CATEGORY_META as R, sendChatRequest as S, subscribeToMyChatRequests as T, p2pStreamingEngine as U, pushService as V, VOICE_FILTER_PRESETS as W, incrementReelViews as X, incrementReelShares as Y, publishReel as Z, removeConversationForMe as _, getThumbnailImageUrl as _t, buildDirectChatId as a, ALPHA_MATE_TEST_GIFT_ID as at, searchFirebaseUsers as b, deleteChatMessage as c, UPLOADED_TEST_WEBM_URL as ct, getFriendlyChatErrorMessage as d, detectDeviceGiftCapabilities as dt, buildWhatsAppUrl as et, getLocalChatClearedAt as f, probeAdminLocalGiftFile as ft, rejectOrBlockChatRequest as g, getHdImageUrl as gt, markChatMessageRead as h, DEFAULT_AVATAR_URL as ht, applyAutomatic24HourBan as i, audioManager as it, fetchUserFollowCounts as j, uploadChatMedia as k, detectInappropriateVideoContent as l, advancedGiftConfigToGift as lt, markChatAsRead as m, uploadAdminGiftFile as mt, useApp as n, VIRTUAL_GIFTS as nt, clearChatForMe as o, DEFAULT_ALPHA_MATE_TEST_GIFT_CONFIG as ot, getMessagingBanRecord as p, resolvePlayableGiftUrl as pt, MAX_VIDEO_SIZE_BYTES as q, acceptChatRequest as r, virtualGiftDatabase as rt, createGroupChat as s, SAMPLE_TRANSPARENT_SVG_URL as st, AppProvider as t, openExternalWhatsApp as tt, editChatMessage as u, convertAdminGiftToWebm as ut, reportInappropriateChatVideo as v, safeImageSrc as vt, subscribeToChatMessages as w, sendChatMessage as x, respondToGroupInvite as y, getCategoryForNotificationType as z };
