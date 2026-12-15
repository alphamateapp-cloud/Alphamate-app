import { a as __toESM, r as __exportAll } from "./rolldown-runtime-DQp2zzRu.js";
import { o as Capacitor, s as CapacitorHttp } from "./vendor-capacitor-BGfyiHk1.js";
import { _r as require_react } from "./vendor-icons-CXYAPVy5.js";
import { $ as doc, I as getDocs, K as setDoc, M as deleteDoc, N as getDoc, Q as collection, Y as writeBatch, z as onSnapshot } from "./vendor-firebase-Bg6JgUV9.js";
import { Sn as firebase_applet_config_default, i as OperationType, k as handleFirestoreError, l as auth, m as db } from "./firebase-BmVajNlP.js";
import { r as require_jsx_runtime } from "./vendor-motion-CJEgEZs5.js";
// src/services/smartNetworkService.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var POLICIES = {
	fast: {
		tier: "fast",
		isOffline: false,
		imageMaxWidth: 1080,
		imageQuality: 85,
		thumbnailWidth: 420,
		thumbnailQuality: 78,
		autoplayVideos: true,
		activeVideoPreload: "auto",
		nextVideoPreload: "auto",
		allowBackgroundGiftPrewarm: true,
		maxUncachedGiftAudioPreloads: 4,
		liveVideoMaxBitrateKbps: 1500,
		liveVideoScaleDownBy: 1,
		liveVideoMaxFramerate: 30,
		voicePriorityMode: "high",
		agoraAudioProfile: "speech_standard",
		backgroundPollMultiplier: 1
	},
	normal_4g: {
		tier: "normal_4g",
		isOffline: false,
		imageMaxWidth: 720,
		imageQuality: 75,
		thumbnailWidth: 320,
		thumbnailQuality: 70,
		autoplayVideos: true,
		activeVideoPreload: "auto",
		nextVideoPreload: "metadata",
		allowBackgroundGiftPrewarm: false,
		maxUncachedGiftAudioPreloads: 2,
		liveVideoMaxBitrateKbps: 850,
		liveVideoScaleDownBy: 1,
		liveVideoMaxFramerate: 24,
		voicePriorityMode: "balanced",
		agoraAudioProfile: "speech_standard",
		backgroundPollMultiplier: 1.5
	},
	weak_4g: {
		tier: "weak_4g",
		isOffline: false,
		imageMaxWidth: 480,
		imageQuality: 65,
		thumbnailWidth: 240,
		thumbnailQuality: 60,
		autoplayVideos: true,
		activeVideoPreload: "metadata",
		nextVideoPreload: "none",
		allowBackgroundGiftPrewarm: false,
		maxUncachedGiftAudioPreloads: 0,
		liveVideoMaxBitrateKbps: 400,
		liveVideoScaleDownBy: 1.5,
		liveVideoMaxFramerate: 18,
		voicePriorityMode: "low_bandwidth",
		agoraAudioProfile: "speech_low_quality",
		backgroundPollMultiplier: 2.2
	},
	very_weak: {
		tier: "very_weak",
		isOffline: false,
		imageMaxWidth: 320,
		imageQuality: 50,
		thumbnailWidth: 180,
		thumbnailQuality: 48,
		autoplayVideos: false,
		activeVideoPreload: "none",
		nextVideoPreload: "none",
		allowBackgroundGiftPrewarm: false,
		maxUncachedGiftAudioPreloads: 0,
		liveVideoMaxBitrateKbps: 180,
		liveVideoScaleDownBy: 2,
		liveVideoMaxFramerate: 12,
		voicePriorityMode: "ultra_low_bandwidth",
		agoraAudioProfile: "speech_low_quality",
		backgroundPollMultiplier: 3
	},
	offline: {
		tier: "offline",
		isOffline: true,
		imageMaxWidth: 320,
		imageQuality: 50,
		thumbnailWidth: 180,
		thumbnailQuality: 48,
		autoplayVideos: false,
		activeVideoPreload: "none",
		nextVideoPreload: "none",
		allowBackgroundGiftPrewarm: false,
		maxUncachedGiftAudioPreloads: 0,
		liveVideoMaxBitrateKbps: 0,
		liveVideoScaleDownBy: 2,
		liveVideoMaxFramerate: 0,
		voicePriorityMode: "ultra_low_bandwidth",
		agoraAudioProfile: "speech_low_quality",
		backgroundPollMultiplier: 4
	}
};
var SmartNetworkService = class {
	constructor() {
		this.measuredRttMs = null;
		this.measuredThroughputKbps = null;
		this.packetLossPct = null;
		this.agoraWorstQuality = 0;
		this.consecutiveNetworkFailures = 0;
		this.lastMeasurementAtMs = 0;
		this.currentTier = "normal_4g";
		this.listeners = /* @__PURE__ */ new Set();
		this.initialized = false;
		this.overrideTier = null;
		this.init();
	}
	init() {
		if (this.initialized || typeof window === "undefined") return;
		this.initialized = true;
		const handleChange = () => this.recompute(true);
		window.addEventListener("online", () => {
			this.consecutiveNetworkFailures = 0;
			this.recompute(true);
		});
		window.addEventListener("offline", () => {
			this.recompute(true);
		});
		const conn = this.getNavigatorConnection();
		if (conn && typeof conn.addEventListener === "function") try {
			conn.addEventListener("change", handleChange);
		} catch {}
		this.recompute(false);
	}
	getNavigatorConnection() {
		if (typeof navigator === "undefined") return null;
		return navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
	}
	/**
	* Feed real measured HTTP/API request duration and payload size into EWMA estimators.
	*/
	reportMeasuredTransfer(options) {
		const now = Date.now();
		this.lastMeasurementAtMs = now;
		if (options.failed) {
			this.consecutiveNetworkFailures = Math.min(10, this.consecutiveNetworkFailures + 1);
			this.recompute(true);
			return;
		}
		this.consecutiveNetworkFailures = 0;
		const dur = Math.max(5, Number(options.durationMs) || 0);
		this.measuredRttMs = this.measuredRttMs === null ? dur : Math.round(this.measuredRttMs * .72 + dur * .28);
		if (typeof options.bytes === "number" && options.bytes >= 4096 && dur >= 10) {
			const kbps = Math.round(options.bytes * 8 / dur);
			this.measuredThroughputKbps = this.measuredThroughputKbps === null ? kbps : Math.round(this.measuredThroughputKbps * .7 + kbps * .3);
		}
		this.recompute(true);
	}
	/**
	* Feed live Agora RTC network quality scores (1=Excellent, 2=Good, 3=Poor, 4=Bad, 5=Very Bad, 6=Down) & RTT.
	*/
	reportAgoraNetworkQuality(txQuality, rxQuality, rttMs) {
		this.lastMeasurementAtMs = Date.now();
		const worst = Math.max(Number(txQuality) || 0, Number(rxQuality) || 0);
		if (worst > 0) this.agoraWorstQuality = worst;
		if (typeof rttMs === "number" && Number.isFinite(rttMs) && rttMs >= 0) this.measuredRttMs = this.measuredRttMs === null ? Math.round(rttMs) : Math.round(this.measuredRttMs * .65 + rttMs * .35);
		this.recompute(true);
	}
	/**
	* Feed live WebRTC RTCPeerConnection stats (packet loss %, RTT ms, available bitrate kbps).
	*/
	reportWebRtcQuality(stats) {
		this.lastMeasurementAtMs = Date.now();
		if (typeof stats.rttMs === "number" && Number.isFinite(stats.rttMs) && stats.rttMs >= 0) this.measuredRttMs = this.measuredRttMs === null ? Math.round(stats.rttMs) : Math.round(this.measuredRttMs * .65 + stats.rttMs * .35);
		if (typeof stats.packetLossPct === "number" && Number.isFinite(stats.packetLossPct) && stats.packetLossPct >= 0) this.packetLossPct = this.packetLossPct === null ? Math.round(stats.packetLossPct * 10) / 10 : Math.round((this.packetLossPct * .6 + stats.packetLossPct * .4) * 10) / 10;
		if (typeof stats.availableBitrateKbps === "number" && Number.isFinite(stats.availableBitrateKbps) && stats.availableBitrateKbps > 0) this.measuredThroughputKbps = Math.round(stats.availableBitrateKbps);
		this.recompute(true);
	}
	/**
	* Deterministic override hook for QA/verification testing (pass null to restore live auto-detection).
	*/
	setOverrideTier(tier) {
		this.overrideTier = tier;
		this.recompute(true);
	}
	computeTier() {
		if (this.overrideTier) return this.overrideTier;
		if (!(typeof navigator === "undefined" ? true : navigator.onLine !== false)) return "offline";
		const conn = this.getNavigatorConnection();
		const saveData = Boolean(conn?.saveData);
		const eff = String(conn?.effectiveType || "").toLowerCase();
		const navDownlinkKbps = typeof conn?.downlink === "number" && conn.downlink > 0 ? conn.downlink * 1e3 : null;
		const navRtt = typeof conn?.rtt === "number" && conn.rtt > 0 ? conn.rtt : null;
		const hasFreshMeasurement = Date.now() - this.lastMeasurementAtMs < 9e4;
		const effectiveRtt = hasFreshMeasurement && this.measuredRttMs !== null ? this.measuredRttMs : navRtt;
		const effectiveThroughput = hasFreshMeasurement && this.measuredThroughputKbps !== null ? this.measuredThroughputKbps : navDownlinkKbps;
		const effectiveLoss = hasFreshMeasurement ? this.packetLossPct : null;
		const effectiveAgora = hasFreshMeasurement ? this.agoraWorstQuality : 0;
		if (saveData || eff === "slow-2g" || eff === "2g" || this.consecutiveNetworkFailures >= 3 || effectiveAgora >= 5 || effectiveLoss !== null && effectiveLoss >= 8 || effectiveRtt !== null && effectiveRtt >= 900 || effectiveThroughput !== null && effectiveThroughput < 450) return "very_weak";
		if (eff === "3g" || this.consecutiveNetworkFailures >= 1 || effectiveAgora === 3 || effectiveAgora === 4 || effectiveLoss !== null && effectiveLoss >= 3 || effectiveRtt !== null && effectiveRtt >= 380 || effectiveThroughput !== null && effectiveThroughput < 1800) return "weak_4g";
		const rttIsFast = effectiveRtt === null || effectiveRtt <= 120;
		if ((effectiveThroughput !== null ? effectiveThroughput >= 5e3 : eff === "4g" && rttIsFast) && rttIsFast && (effectiveLoss === null || effectiveLoss < 1) && (effectiveAgora === 0 || effectiveAgora <= 2)) return "fast";
		return "normal_4g";
	}
	recompute(emitIfChanged) {
		const nextTier = this.computeTier();
		if (nextTier !== this.currentTier) {
			this.currentTier = nextTier;
			if (emitIfChanged) {
				const snap = this.getSnapshot();
				this.listeners.forEach((cb) => {
					try {
						cb(snap);
					} catch {}
				});
			}
		}
	}
	getTier() {
		this.recompute(false);
		return this.currentTier;
	}
	getPolicy() {
		return POLICIES[this.getTier()];
	}
	getSnapshot() {
		const tier = this.getTier();
		const conn = this.getNavigatorConnection();
		return {
			tier,
			policy: POLICIES[tier],
			measuredRttMs: this.measuredRttMs,
			measuredThroughputKbps: this.measuredThroughputKbps,
			packetLossPct: this.packetLossPct,
			effectiveType: conn?.effectiveType ? String(conn.effectiveType) : null,
			saveData: Boolean(conn?.saveData),
			online: typeof navigator === "undefined" ? true : navigator.onLine !== false,
			updatedAtMs: Date.now()
		};
	}
	subscribe(listener) {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}
};
var smartNetworkService = new SmartNetworkService();
function useSmartNetworkMode() {
	const [snapshot, setSnapshot] = (0, import_react.useState)(() => smartNetworkService.getSnapshot());
	(0, import_react.useEffect)(() => {
		setSnapshot(smartNetworkService.getSnapshot());
		return smartNetworkService.subscribe((next) => setSnapshot(next));
	}, []);
	return snapshot;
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
		id: "gift_black_panther_3000",
		name: "Black Panther",
		coins: 3e3,
		packTier: "Small",
		category: "Luxury",
		icon: "🐆",
		description: "Fierce Black Panther leaping transparently across the live room with full alpha cutout and roar audio.",
		animationType: "dragon",
		priority: 9,
		webmPath: "/assets/gifts/black_panther_alpha.webm",
		pngPath: "/assets/gifts/black_panther_alpha.png",
		durationSec: 8.05,
		durationMs: 8050,
		width: 880,
		height: 496,
		fps: 24,
		hasAudio: true,
		audioCodec: "opus",
		codec: "vp9 (Profile 0 + Alpha)",
		fileSizeBytes: 1146243,
		hasAlpha: true,
		pixFmt: "yuva420p",
		displayMode: "transparent",
		opacity: 100,
		edgeFeather: false
	},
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
var ALPHA_MATE_10_ANIMATED_GIFTS = ALPHA_MATE_10_GIFT_SEEDS.map((seed) => {
	const isAlphaSeed = seed.hasAlpha === true;
	const resolvedDisplayMode = seed.displayMode ?? (isAlphaSeed ? "transparent" : "semi_transparent");
	const resolvedTransparency = isAlphaSeed ? "alpha_verified" : "opaque_no_alpha";
	const resolvedOpacity = seed.opacity ?? (isAlphaSeed ? 100 : 82);
	const resolvedEdgeFeather = seed.edgeFeather ?? !isAlphaSeed;
	return {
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
		displayMode: resolvedDisplayMode,
		transparencyStatus: resolvedTransparency,
		opacity: resolvedOpacity,
		durationMs: seed.durationMs,
		loop: false,
		playbackSpeed: 1,
		position: "fullscreen",
		scale: 1,
		priority: seed.priority,
		enableParticles: true,
		enableSound: true,
		edgeFeather: resolvedEdgeFeather,
		blendMode: "normal",
		chromaKeyEnabled: seed.chromaKeyEnabled,
		chromaKeyColor: seed.chromaKeyColor,
		status: "published",
		isActive: true,
		show: true,
		conversionStatus: "not_needed",
		conversionMessage: isAlphaSeed ? `Alpha Mate Official Transparent Alpha Gift (${seed.packTier} Tier • ${seed.codec || "vp9 + Alpha"} WebM ${seed.width}x${seed.height} @ ${seed.fps}fps, ${seed.durationSec}s) — Pure Alpha Transparency.` : `Alpha Mate Official Animated Gift Catalog (${seed.packTier} Tier • ${seed.codec || "vp8"} WebM ${seed.width}x${seed.height} @ ${seed.fps}fps, ${seed.durationSec}s) — Semi-Transparent Soft-Edge Merge enabled.`,
		analysis: {
			format: "webm",
			container: "matroska,webm",
			codec: seed.codec || "vp8",
			pixFmt: seed.pixFmt || (isAlphaSeed ? "yuva420p" : "yuv420p"),
			width: seed.width,
			height: seed.height,
			fps: seed.fps,
			durationSec: seed.durationSec,
			fileSizeBytes: seed.fileSizeBytes,
			hasAlpha: isAlphaSeed,
			hasAudio: seed.hasAudio,
			audioCodec: seed.audioCodec,
			transparencyStatus: resolvedTransparency,
			recommendedMode: resolvedDisplayMode,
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
	};
});
var ALPHA_MATE_10_GIFT_BY_ID = new Map(ALPHA_MATE_10_ANIMATED_GIFTS.map((gift) => [gift.id, gift]));
// src/services/firestoreGiftMedia.ts
/**
* Canonical virtual URI scheme representing a gift animation or thumbnail stored in
* Firestore's shared `gift_media_assets/{assetId}` collection (with optional `chunks` subcollection).
*
* Used by the shared Alpha Mate Admin Panel when uploading WebM / MP4 / MOV / SVGA / GIF / SVG / PNG
* assets directly into Firestore without requiring external object storage.
*/
var FIRESTORE_GIFT_MEDIA_COLLECTION = "gift_media_assets";
var FIRESTORE_GIFT_MEDIA_SCHEME = "firestore-asset://gift_media_assets/";
var ASSET_URI_PATTERNS = [
	/^firestore-asset:\/\/gift_media_assets\/([^?#]+)/i,
	/^firestore:\/\/gift_media_assets\/([^?#]+)/i,
	/^firestore-media:\/\/(?:gift_media_assets\/)?([^?#]+)/i,
	/^firestore-chunk:\/\/(?:gift_media_assets\/)?([^?#]+)/i,
	/^gift-media-asset:\/\/([^?#]+)/i,
	/^gift-media:\/\/([^?#]+)/i,
	/^gift-asset:\/\/([^?#]+)/i,
	/^media-asset:\/\/([^?#]+)/i,
	/^asset:\/\/(?:gift_media_assets\/)?([^?#]+)/i,
	/^\/?gift_media_assets\/([^?#]+)/i
];
function toFirestoreGiftAssetUrl(assetId) {
	const cleanId = parseFirestoreGiftAssetId(assetId) || String(assetId || "").trim();
	if (!cleanId) return "";
	return `${FIRESTORE_GIFT_MEDIA_SCHEME}${encodeURIComponent(cleanId)}`;
}
function parseFirestoreGiftAssetId(raw) {
	if (typeof raw !== "string") return null;
	const trimmed = raw.trim();
	if (!trimmed) return null;
	for (const pattern of ASSET_URI_PATTERNS) {
		const match = trimmed.match(pattern);
		if (match && match[1]) {
			const candidate = match[1].replace(/\/+$/, "").trim();
			if (!candidate) continue;
			try {
				return decodeURIComponent(candidate);
			} catch {
				return candidate;
			}
		}
	}
	return null;
}
function isFirestoreGiftAssetUrl(raw) {
	return parseFirestoreGiftAssetId(raw) !== null;
}
function normalizeFirestoreGiftAssetUrl(raw) {
	const id = parseFirestoreGiftAssetId(raw);
	return id ? toFirestoreGiftAssetUrl(id) : null;
}
function inferMimeTypeFromHints(mimeHint, fileName, formatHint) {
	const mime = String(mimeHint || "").toLowerCase().trim();
	if (mime && mime !== "application/octet-stream" && mime !== "binary/octet-stream" && (mime.startsWith("video/") || mime.startsWith("image/") || mime.includes("svga"))) return mime.split(";")[0].trim();
	const fmt = String(formatHint || "").toLowerCase().trim();
	const lowerName = String(fileName || "").toLowerCase().trim();
	const combined = `${fmt} ${lowerName}`;
	if (fmt === "webm" || lowerName.endsWith(".webm")) return "video/webm";
	if (fmt === "mp4" || lowerName.endsWith(".mp4")) return "video/mp4";
	if (fmt === "mov" || lowerName.endsWith(".mov")) return "video/quicktime";
	if (fmt === "gif" || lowerName.endsWith(".gif")) return "image/gif";
	if (fmt === "svg" || lowerName.endsWith(".svg")) return "image/svg+xml";
	if (fmt === "png" || lowerName.endsWith(".png")) return "image/png";
	if (fmt === "jpg" || fmt === "jpeg" || lowerName.endsWith(".jpg") || lowerName.endsWith(".jpeg")) return "image/jpeg";
	if (fmt === "webp" || lowerName.endsWith(".webp")) return "image/webp";
	if (fmt === "svga" || lowerName.endsWith(".svga") || combined.includes("svga")) return "application/octet-stream";
	return mime || "application/octet-stream";
}
function sniffMimeTypeFromBytes(bytes, fallbackMime = "application/octet-stream") {
	if (!bytes || bytes.length < 4) return fallbackMime;
	const b0 = bytes[0];
	const b1 = bytes[1];
	const b2 = bytes[2];
	const b3 = bytes[3];
	if (b0 === 26 && b1 === 69 && b2 === 223 && b3 === 163) return "video/webm";
	if (bytes.length >= 12 && bytes[4] === 102 && bytes[5] === 116 && bytes[6] === 121 && bytes[7] === 112) return String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]).toLowerCase() === "qt  " ? "video/quicktime" : "video/mp4";
	if (b0 === 137 && b1 === 80 && b2 === 78 && b3 === 71) return "image/png";
	if (b0 === 71 && b1 === 73 && b2 === 70 && b3 === 56) return "image/gif";
	if (b0 === 255 && b1 === 216 && b2 === 255) return "image/jpeg";
	if (bytes.length >= 12 && b0 === 82 && b1 === 73 && b2 === 70 && b3 === 70 && bytes[8] === 87 && bytes[9] === 69 && bytes[10] === 66 && bytes[11] === 80) return "image/webp";
	try {
		const head = new TextDecoder("utf-8", { fatal: false }).decode(bytes.subarray(0, Math.min(256, bytes.length))).trim().toLowerCase();
		if (head.startsWith("<svg") || head.startsWith("<?xml") && head.includes("<svg")) return "image/svg+xml";
	} catch {}
	return fallbackMime;
}
function hasRecognizableMediaSignature(bytes) {
	if (!bytes || bytes.length < 4) return false;
	if (sniffMimeTypeFromBytes(bytes, "")) return true;
	if (bytes[0] === 120 && (bytes[1] === 1 || bytes[1] === 94 || bytes[1] === 156 || bytes[1] === 218)) return true;
	if (bytes[0] === 80 && bytes[1] === 75 && bytes[2] === 3 && bytes[3] === 4) return true;
	return false;
}
function inferFormatFromMimeType(mimeType) {
	const clean = String(mimeType || "").toLowerCase().split(";")[0].trim();
	if (clean === "video/webm") return "webm";
	if (clean === "video/mp4") return "mp4";
	if (clean === "video/quicktime") return "mov";
	if (clean === "image/gif") return "gif";
	if (clean === "image/svg+xml") return "svg";
	if (clean.includes("svga")) return "svga";
}
function decodeBase64ToUint8Array(rawBase64) {
	let clean = rawBase64.trim();
	const dataHeaderIdx = clean.indexOf(",");
	if (clean.startsWith("data:") && dataHeaderIdx !== -1) clean = clean.slice(dataHeaderIdx + 1);
	clean = clean.replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
	const mod = clean.length % 4;
	if (mod === 2) clean += "==";
	else if (mod === 3) clean += "=";
	const binaryStr = atob(clean);
	const len = binaryStr.length;
	const out = new Uint8Array(len);
	for (let i = 0; i < len; i += 1) out[i] = binaryStr.charCodeAt(i);
	return out;
}
function dataUriToBlob(dataUri) {
	try {
		const trimmed = String(dataUri || "").trim();
		if (!trimmed.startsWith("data:")) return null;
		const commaIdx = trimmed.indexOf(",");
		if (commaIdx === -1) return null;
		const header = trimmed.slice(5, commaIdx);
		const payload = trimmed.slice(commaIdx + 1);
		const isBase64 = /;base64$/i.test(header) || header.toLowerCase().includes(";base64");
		const rawMime = header.split(";")[0]?.trim() || "application/octet-stream";
		if (isBase64) {
			const bytes = decodeBase64ToUint8Array(payload);
			const mimeType = sniffMimeTypeFromBytes(bytes, rawMime);
			const copy = new Uint8Array(bytes.byteLength);
			copy.set(bytes);
			return {
				blob: new Blob([copy.buffer], { type: mimeType }),
				mimeType
			};
		}
		return {
			blob: new Blob([decodeURIComponent(payload)], { type: rawMime || "text/plain;charset=utf-8" }),
			mimeType: rawMime || "text/plain"
		};
	} catch {
		return null;
	}
}
function concatUint8Arrays(parts) {
	let total = 0;
	for (const part of parts) total += part.byteLength;
	const merged = new Uint8Array(total);
	let offset = 0;
	for (const part of parts) {
		merged.set(part, offset);
		offset += part.byteLength;
	}
	return merged;
}
function extractChunkOrder(docId, data, fallbackIndex) {
	const numericCandidates = [
		data.index,
		data.chunkIndex,
		data.order,
		data.seq,
		data.sequence,
		data.part,
		data.partIndex,
		data.chunkNumber,
		data.number
	];
	for (const cand of numericCandidates) {
		const n = Number(cand);
		if (Number.isFinite(n)) return n;
	}
	const idDigits = docId.match(/(\d+)$/);
	if (idDigits && idDigits[1]) {
		const parsed = Number(idDigits[1]);
		if (Number.isFinite(parsed)) return parsed;
	}
	return fallbackIndex;
}
function extractChunkPayload(data) {
	const candidates = [
		data.data,
		data.chunk,
		data.chunkData,
		data.base64,
		data.base64Chunk,
		data.content,
		data.payload,
		data.bytes,
		data.binary,
		data.value,
		data.text
	];
	for (const cand of candidates) {
		if (typeof cand === "string" && cand.length > 0) return cand;
		if (cand instanceof Uint8Array && cand.byteLength > 0) return cand;
		if (cand && typeof cand.toUint8Array === "function") {
			const bytes = cand.toUint8Array();
			if (bytes && bytes.byteLength > 0) return bytes;
		}
	}
	return null;
}
function decodeStringChunksToBytes(chunks, preferPerChunk = false) {
	if (chunks.length === 0) return null;
	let headerMime;
	const cleanedChunks = chunks.map((chunk, idx) => {
		let s = chunk.trim();
		if (idx === 0 && s.startsWith("data:")) {
			const match = s.match(/^data:([^;,\s]+)(?:;base64)?,/i);
			if (match && match[1]) headerMime = match[1].toLowerCase().trim();
			const commaIdx = s.indexOf(",");
			if (commaIdx !== -1) s = s.slice(commaIdx + 1);
		}
		return s;
	});
	const intermediateHasPadding = cleanedChunks.slice(0, Math.max(0, cleanedChunks.length - 1)).some((c) => c.trim().endsWith("="));
	const tryConcatenated = () => {
		try {
			const joined = cleanedChunks.join("");
			if (!joined) return null;
			return decodeBase64ToUint8Array(joined);
		} catch {
			return null;
		}
	};
	const tryPerChunk = () => {
		try {
			const arrays = [];
			for (const c of cleanedChunks) {
				if (!c) continue;
				arrays.push(decodeBase64ToUint8Array(c));
			}
			if (arrays.length === 0) return null;
			return concatUint8Arrays(arrays);
		} catch {
			return null;
		}
	};
	if (preferPerChunk || intermediateHasPadding) {
		const perChunkBytes = tryPerChunk();
		if (perChunkBytes && perChunkBytes.byteLength > 0) return {
			bytes: perChunkBytes,
			headerMime
		};
		const concatBytes = tryConcatenated();
		if (concatBytes && concatBytes.byteLength > 0) return {
			bytes: concatBytes,
			headerMime
		};
		return null;
	}
	const concatBytes = tryConcatenated();
	if (concatBytes && concatBytes.byteLength > 0) {
		if (hasRecognizableMediaSignature(concatBytes) || chunks.length === 1) return {
			bytes: concatBytes,
			headerMime
		};
		const perChunkBytes = tryPerChunk();
		if (perChunkBytes && perChunkBytes.byteLength > 0 && hasRecognizableMediaSignature(perChunkBytes)) return {
			bytes: perChunkBytes,
			headerMime
		};
		return {
			bytes: concatBytes,
			headerMime
		};
	}
	const perChunkBytes = tryPerChunk();
	if (perChunkBytes && perChunkBytes.byteLength > 0) return {
		bytes: perChunkBytes,
		headerMime
	};
	return null;
}
/**
* Loads and reassembles a gift media asset stored in Firestore `gift_media_assets/{assetId}`
* (supporting both inline payloads and chunked `gift_media_assets/{assetId}/chunks/*` subcollections).
*/
async function loadFirestoreGiftMediaAsset(assetIdOrUrl) {
	const assetId = parseFirestoreGiftAssetId(assetIdOrUrl) || String(assetIdOrUrl || "").trim();
	if (!assetId) return null;
	try {
		const metaRef = doc(db, FIRESTORE_GIFT_MEDIA_COLLECTION, assetId);
		const metaSnap = await getDoc(metaRef);
		const meta = metaSnap.exists() ? metaSnap.data() : {};
		const fileName = String(meta.fileName || meta.filename || meta.originalFileName || meta.name || "").trim();
		const formatHint = String(meta.format || meta.animationFormat || meta.ext || meta.extension || "").toLowerCase().replace(/^\./, "").trim();
		const baseMime = inferMimeTypeFromHints(meta.mimeType || meta.contentType || meta.type || meta.fileType, fileName, formatHint);
		const redirectUrl = [
			meta.downloadUrl,
			meta.url,
			meta.fileUrl,
			meta.publicUrl,
			meta.storageUrl
		].find((u) => typeof u === "string" && /^https?:\/\//i.test(u.trim()));
		if (typeof redirectUrl === "string" && redirectUrl.trim()) return {
			remoteUrl: redirectUrl.trim(),
			mimeType: baseMime,
			fileName: fileName || void 0,
			format: inferFormatFromMimeType(baseMime)
		};
		const inlinePayload = extractChunkPayload({
			data: meta.dataUrl || meta.base64Data || meta.data || meta.base64 || meta.content || meta.payload,
			bytes: meta.bytes || meta.binary
		});
		const declaredChunks = Number(meta.chunkCount ?? meta.totalChunks ?? meta.chunksCount ?? 0);
		if (inlinePayload && (!Number.isFinite(declaredChunks) || declaredChunks <= 1)) {
			if (inlinePayload instanceof Uint8Array) {
				const mimeType = sniffMimeTypeFromBytes(inlinePayload, baseMime);
				const copy = new Uint8Array(inlinePayload.byteLength);
				copy.set(inlinePayload);
				return {
					blob: new Blob([copy.buffer], { type: mimeType }),
					mimeType,
					fileName: fileName || void 0,
					format: inferFormatFromMimeType(mimeType)
				};
			}
			if (inlinePayload.startsWith("data:")) {
				const decoded = dataUriToBlob(inlinePayload);
				if (decoded && decoded.blob.size > 0) return {
					blob: decoded.blob,
					mimeType: decoded.mimeType || baseMime,
					fileName: fileName || void 0,
					format: inferFormatFromMimeType(decoded.mimeType || baseMime)
				};
			} else {
				const bytes = decodeBase64ToUint8Array(inlinePayload);
				if (bytes.byteLength > 0) {
					const mimeType = sniffMimeTypeFromBytes(bytes, baseMime);
					const copy = new Uint8Array(bytes.byteLength);
					copy.set(bytes);
					return {
						blob: new Blob([copy.buffer], { type: mimeType }),
						mimeType,
						fileName: fileName || void 0,
						format: inferFormatFromMimeType(mimeType)
					};
				}
			}
		}
		if (Array.isArray(meta.chunks) && meta.chunks.length > 0) {
			const normalizedEntries = meta.chunks.map((entry, idx) => {
				if (typeof entry === "string") return {
					order: idx,
					payload: entry
				};
				if (entry && typeof entry === "object") {
					const payload = extractChunkPayload(entry);
					if (payload) return {
						order: extractChunkOrder(String(idx), entry, idx),
						payload
					};
				}
				return null;
			}).filter((x) => x !== null).sort((a, b) => a.order - b.order);
			if (normalizedEntries.length > 0) {
				if (normalizedEntries.every((e) => e.payload instanceof Uint8Array)) {
					const merged = concatUint8Arrays(normalizedEntries.map((e) => e.payload));
					const mimeType = sniffMimeTypeFromBytes(merged, baseMime);
					const copy = new Uint8Array(merged.byteLength);
					copy.set(merged);
					return {
						blob: new Blob([copy.buffer], { type: mimeType }),
						mimeType,
						fileName: fileName || void 0,
						format: inferFormatFromMimeType(mimeType)
					};
				}
				const decoded = decodeStringChunksToBytes(normalizedEntries.filter((e) => typeof e.payload === "string").map((e) => e.payload), meta.chunkMode === "binary" || meta.encoding === "chunk-base64");
				if (decoded && decoded.bytes.byteLength > 0) {
					const mimeType = sniffMimeTypeFromBytes(decoded.bytes, decoded.headerMime || baseMime);
					const copy = new Uint8Array(decoded.bytes.byteLength);
					copy.set(decoded.bytes);
					return {
						blob: new Blob([copy.buffer], { type: mimeType }),
						mimeType,
						fileName: fileName || void 0,
						format: inferFormatFromMimeType(mimeType)
					};
				}
			}
		}
		const chunksSnap = await getDocs(collection(db, FIRESTORE_GIFT_MEDIA_COLLECTION, assetId, "chunks"));
		if (chunksSnap.empty) return null;
		const orderedChunks = [];
		let fallbackIdx = 0;
		chunksSnap.forEach((chunkDoc) => {
			const chunkData = chunkDoc.data();
			if (!chunkData) return;
			const payload = extractChunkPayload(chunkData);
			if (!payload) return;
			orderedChunks.push({
				order: extractChunkOrder(chunkDoc.id, chunkData, fallbackIdx),
				payload
			});
			fallbackIdx += 1;
		});
		if (orderedChunks.length === 0) return null;
		orderedChunks.sort((a, b) => a.order - b.order);
		if (orderedChunks.some((c) => c.payload instanceof Uint8Array)) {
			const parts = [];
			for (const item of orderedChunks) if (item.payload instanceof Uint8Array) parts.push(item.payload);
			else parts.push(decodeBase64ToUint8Array(item.payload));
			const merged = concatUint8Arrays(parts);
			if (merged.byteLength === 0) return null;
			const mimeType = sniffMimeTypeFromBytes(merged, baseMime);
			const copy = new Uint8Array(merged.byteLength);
			copy.set(merged);
			return {
				blob: new Blob([copy.buffer], { type: mimeType }),
				mimeType,
				fileName: fileName || void 0,
				format: inferFormatFromMimeType(mimeType)
			};
		}
		const decoded = decodeStringChunksToBytes(orderedChunks.map((c) => c.payload), meta.chunkMode === "binary" || meta.encoding === "chunk-base64");
		if (!decoded || decoded.bytes.byteLength === 0) return null;
		const finalMime = sniffMimeTypeFromBytes(decoded.bytes, decoded.headerMime || baseMime);
		const copy = new Uint8Array(decoded.bytes.byteLength);
		copy.set(decoded.bytes);
		return {
			blob: new Blob([copy.buffer], { type: finalMime }),
			mimeType: finalMime,
			fileName: fileName || void 0,
			format: inferFormatFromMimeType(finalMime)
		};
	} catch (err) {
		console.warn(`[FirestoreGiftMedia] Failed to load asset "${assetId}":`, err);
		return null;
	}
}
// src/services/giftAnimationEngine.ts
var OFFICIAL_ADMIN_EMAILS = /* @__PURE__ */ new Set(["alphamateapp@gmail.com", "faiziromeo102@gmail.com"]);
var alphaMate10SyncAttemptedForUid = null;
var alphaMate10SyncInFlight = false;
var UNIFIED_GIFTS_COLLECTION = "gifts";
var LEGACY_ADVANCED_GIFTS_COLLECTION = "advancedGifts";
var LEGACY_GIFT_CATALOG_COLLECTION = "giftCatalog";
var DEFAULT_STORAGE_BUCKET = String(firebase_applet_config_default?.storageBucket || "").trim() || "gen-lang-client-0468444352.firebasestorage.app";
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
	png: "png",
	"image/png": "png",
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
	svg_animated: "svg",
	"image/svg+xml": "svg",
	gif: "gif",
	"image/gif": "gif"
};
function convertGsUrlToHttps(gsUrl) {
	const match = gsUrl.trim().match(/^gs:\/\/([^/]+)\/(.+)$/i);
	if (!match || !match[1] || !match[2]) return "";
	const bucket = match[1].trim();
	const objectPath = match[2].replace(/^\/+/, "");
	return `https://firebasestorage.googleapis.com/v0/b/${bucket}/o/${encodeURIComponent(objectPath)}?alt=media`;
}
function convertStoragePathToHttps(rawPath) {
	if (typeof rawPath !== "string") return "";
	const trimmed = rawPath.trim();
	if (!trimmed) return "";
	if (trimmed.startsWith("gs://")) return convertGsUrlToHttps(trimmed);
	if (trimmed.startsWith("https://") || trimmed.startsWith("http://") || trimmed.startsWith("/") || trimmed.startsWith("data:") || isFirestoreGiftAssetUrl(trimmed)) return trimmed;
	if (/^[a-zA-Z]:[\\/]/.test(trimmed) || !trimmed.includes("/") && !/\.[a-z0-9]{2,5}$/i.test(trimmed)) return "";
	const cleanObjectPath = trimmed.replace(/^\/+/, "");
	return `https://firebasestorage.googleapis.com/v0/b/${DEFAULT_STORAGE_BUCKET}/o/${encodeURIComponent(cleanObjectPath)}?alt=media`;
}
function isHttpOrAssetUrl(value) {
	if (typeof value !== "string") return false;
	const trimmed = value.trim();
	if (!trimmed) return false;
	if (/^[a-zA-Z]:[\\/]/.test(trimmed) || trimmed.startsWith("file://") || trimmed.startsWith("/Users/") || trimmed.startsWith("/home/") || trimmed.startsWith("/var/") || trimmed.startsWith("/tmp/")) return false;
	if (isFirestoreGiftAssetUrl(trimmed)) return true;
	if (trimmed.startsWith("gs://")) return true;
	return trimmed.startsWith("https://") || trimmed.startsWith("http://") || trimmed.startsWith("/") || trimmed.startsWith("data:image/") || trimmed.startsWith("data:video/") || trimmed.startsWith("data:application/");
}
/**
* Resolves a bundled `/assets/...` path against Vite's `BASE_URL` so both root deployments
* (Capacitor Android APK `https://localhost/`, Vercel, Firebase Hosting, AI Studio) and
* subpath deployments (e.g. GitHub Pages `/repo-name/`) load local assets reliably.
*/
function resolveBundledAssetPath(assetPath) {
	return assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
}
function isEphemeralPreviewOrigin(originOrUrl) {
	return /^https?:\/\/(ais-dev-|ais-pre-|localhost(?::\d+)?|127\.0\.0\.1(?::\d+)?)/i.test(originOrUrl.trim());
}
/**
* Normalizes deployed `/assets/(aistudio|gifts|backgrounds|party-backgrounds)/...` URLs,
* Firestore `gift_media_assets` virtual URIs, and `gs://` Firebase Storage URIs:
* - Strips ANY origin (including ephemeral AI Studio `ais-dev-*` / `ais-pre-*` preview origins
*   persisted in Firestore) back to the portable local bundled `/assets/...` path so Play Store
*   Android APKs, GitHub web builds, and all custom domains load animations from their own bundle
*   with zero 401/403/CORS failures.
* - Canonicalizes any Firestore `gift_media_assets` reference to `firestore-asset://gift_media_assets/{id}`.
* - Converts `gs://{bucket}/{path}` to an HTTPS Firebase Storage media URL.
*/
function resolveGiftBackendBase() {
	const configuredBase = String("").trim();
	if (/^https?:\/\//i.test(configuredBase) && !configuredBase.includes("YOUR-RAILWAY-DOMAIN")) return configuredBase.replace(/\/$/, "");
	if (Capacitor.isNativePlatform()) return "https://api.alphamate.app";
	if (typeof window !== "undefined") {
		const host = window.location.hostname || "";
		if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".run.app") || host.endsWith(".alphamate.app")) return window.location.origin.replace(/\/$/, "");
	}
	return "https://api.alphamate.app";
}
function resolveUploadedMediaRuntimeUrl(pathOrUrl) {
	const trimmed = String(pathOrUrl || "").trim();
	if (!trimmed) return "";
	if (/^(https?:|blob:|data:)/i.test(trimmed)) return trimmed;
	if (trimmed.startsWith("/uploads/")) {
		const base = resolveGiftBackendBase();
		if (typeof window !== "undefined" && !Capacitor.isNativePlatform()) {
			if (window.location.origin.replace(/\/$/, "") === base) return trimmed;
		}
		return `${base}${trimmed}`;
	}
	return trimmed;
}
function normalizeDeployedAssetRuntimeUrl(url) {
	if (!url) return "";
	const trimmed = String(url).trim();
	if (!trimmed) return "";
	const firestoreNormalized = normalizeFirestoreGiftAssetUrl(trimmed);
	if (firestoreNormalized) return firestoreNormalized;
	if (trimmed.startsWith("gs://")) return convertGsUrlToHttps(trimmed);
	const absAssetMatch = trimmed.match(/^https?:\/\/[^/]+(\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\/.+)$/i);
	if (absAssetMatch && absAssetMatch[1]) return resolveBundledAssetPath(absAssetMatch[1]);
	if (/^\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\//i.test(trimmed)) return resolveBundledAssetPath(trimmed);
	if (trimmed.startsWith("/uploads/")) return resolveUploadedMediaRuntimeUrl(trimmed);
	return trimmed;
}
/**
* Normalizes a gift asset URL before writing to Firestore.
* - Bundled `/assets/...` files ALWAYS stay portable relative `/assets/...` paths (NEVER baked
*   with ephemeral `ais-dev-*.run.app`, `ais-pre-*.run.app`, or `localhost` origins).
* - External CDN/Firebase Storage/R2 HTTPS URLs and Firestore virtual asset URIs are preserved cleanly.
*/
function toFirestorePublicAssetUrl(url, preferAbsoluteHttps = false) {
	const trimmed = String(url || "").trim();
	if (!trimmed || !isHttpOrAssetUrl(trimmed)) return "";
	const firestoreNormalized = normalizeFirestoreGiftAssetUrl(trimmed);
	if (firestoreNormalized) return firestoreNormalized.slice(0, 2048);
	if (trimmed.startsWith("gs://")) return convertGsUrlToHttps(trimmed).slice(0, 2048);
	const bundledMatch = trimmed.match(/^https?:\/\/[^/]+(\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\/.+)$/i);
	const portable = bundledMatch && bundledMatch[1] ? bundledMatch[1] : trimmed;
	if (/^\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\//i.test(portable)) return portable.slice(0, 2048);
	if (preferAbsoluteHttps && portable.startsWith("/") && typeof window !== "undefined" && typeof window.location?.origin === "string" && /^https:\/\//i.test(window.location.origin) && !isEphemeralPreviewOrigin(window.location.origin)) return `${window.location.origin}${portable}`.slice(0, 2048);
	return portable.slice(0, 2048);
}
function isStaticRasterImageUrl(url) {
	if (!url) return false;
	if (isFirestoreGiftAssetUrl(url)) return false;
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
	const lowerRaw = url.trim().toLowerCase();
	if (lowerRaw.startsWith("data:video/webm")) return "webm";
	if (lowerRaw.startsWith("data:video/mp4")) return "mp4";
	if (lowerRaw.startsWith("data:video/quicktime")) return "mov";
	if (lowerRaw.startsWith("data:image/gif")) return "gif";
	if (lowerRaw.startsWith("data:image/svg+xml")) return "svg";
	if (lowerRaw.startsWith("data:application/") && lowerRaw.includes("svga")) return "svga";
	let decoded = url;
	try {
		decoded = decodeURIComponent(url);
	} catch {
		decoded = url;
	}
	const cleanPath = decoded.split("?")[0].split("#")[0].toLowerCase();
	if (cleanPath.endsWith(".webm") || cleanPath.includes(".webm/")) return "webm";
	if (cleanPath.endsWith(".svga") || cleanPath.includes(".svga/")) return "svga";
	if (cleanPath.endsWith(".mp4") || cleanPath.includes(".mp4/")) return "mp4";
	if (cleanPath.endsWith(".mov") || cleanPath.includes(".mov/")) return "mov";
	if (cleanPath.endsWith(".gif") || cleanPath.includes(".gif/")) return "gif";
	if (cleanPath.endsWith(".svg") || cleanPath.includes(".svg/")) return "svg";
}
function pickFirstValidUrl(candidates, excludeStaticImages = false) {
	let ephemeralFallback = "";
	for (const candidate of candidates) {
		if (!isHttpOrAssetUrl(candidate)) continue;
		const trimmed = normalizeDeployedAssetRuntimeUrl(candidate.trim());
		if (!trimmed) continue;
		if (excludeStaticImages && isStaticRasterImageUrl(trimmed)) continue;
		if (isEphemeralPreviewOrigin(trimmed)) {
			if (!ephemeralFallback) ephemeralFallback = trimmed;
			continue;
		}
		return trimmed;
	}
	return ephemeralFallback;
}
function pickFirstAssetId(candidates) {
	for (const candidate of candidates) {
		if (typeof candidate !== "string") continue;
		const trimmed = candidate.trim();
		if (!trimmed) continue;
		const parsedFromUri = parseFirestoreGiftAssetId(trimmed);
		if (parsedFromUri) return parsedFromUri;
		if (trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("data:") || trimmed.startsWith("gs://") || trimmed.startsWith("/") || /^[a-zA-Z]:[\\/]/.test(trimmed)) continue;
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
	if (rawStr === "disabled" || rawStr === "paused" || rawStr === "inactive" || rawStr === "hidden" || rawStr === "archived") return "disabled";
	if (raw.show === false || raw.isActive === false || raw.active === false || raw.enabled === false || raw.visible === false || raw.isVisible === false || raw.published === false) return "disabled";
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
	const nestedAnimation = raw.animation && typeof raw.animation === "object" ? raw.animation : void 0;
	const nestedMedia = raw.media && typeof raw.media === "object" ? raw.media : void 0;
	const nestedAssets = raw.assets && typeof raw.assets === "object" ? raw.assets : void 0;
	const nestedAnimAsset = raw.animationAsset && typeof raw.animationAsset === "object" ? raw.animationAsset : void 0;
	const nestedMediaAsset = raw.mediaAsset && typeof raw.mediaAsset === "object" ? raw.mediaAsset : void 0;
	const nestedThumbAsset = raw.thumbnailAsset && typeof raw.thumbnailAsset === "object" ? raw.thumbnailAsset : void 0;
	const nestedThumbObj = raw.thumbnail && typeof raw.thumbnail === "object" ? raw.thumbnail : void 0;
	const rawFormat = String(raw.format || raw.animationFormat || raw.mediaType || raw.fileType || raw.animationMimeType || raw.mimeType || raw.contentType || nestedAnimation?.format || nestedAnimation?.mimeType || nestedMedia?.format || nestedMedia?.mimeType || nestedAnimAsset?.format || nestedAnimAsset?.mimeType || raw.analysis?.format || "").toLowerCase().split(";")[0].trim();
	const rawFileNameHint = String(raw.animationFileName || raw.fileName || raw.filename || raw.originalFileName || nestedAnimation?.fileName || nestedMedia?.fileName || nestedAnimAsset?.fileName || "").trim();
	const thumbnailAssetId = pickFirstAssetId([
		raw.thumbnailAssetId,
		raw.iconAssetId,
		raw.previewAssetId,
		raw.imageAssetId,
		raw.pngAssetId,
		raw.thumbAssetId,
		raw.thumbnailMediaId,
		raw.iconMediaId,
		raw.previewMediaId,
		raw.thumbnailMediaAssetId,
		raw.iconMediaAssetId,
		nestedAssets?.thumbnailAssetId,
		nestedAssets?.iconAssetId,
		nestedAssets?.previewAssetId,
		nestedMedia?.thumbnailAssetId,
		nestedThumbAsset?.id,
		nestedThumbAsset?.assetId,
		nestedThumbObj?.assetId,
		parseFirestoreGiftAssetId(raw.thumbnailUrl),
		parseFirestoreGiftAssetId(raw.previewImageUrl),
		parseFirestoreGiftAssetId(raw.iconUrl)
	]);
	const thumbnailFirestoreUrl = thumbnailAssetId ? toFirestoreGiftAssetUrl(thumbnailAssetId) : "";
	const animationAssetId = pickFirstAssetId([
		raw.animationAssetId,
		raw.mediaAssetId,
		raw.giftMediaAssetId,
		raw.videoAssetId,
		raw.webmAssetId,
		raw.svgaAssetId,
		raw.mp4AssetId,
		raw.animationMediaId,
		raw.animationMediaAssetId,
		raw.animationChunkAssetId,
		raw.animationChunkId,
		raw.fileAssetId,
		raw.storageAssetId,
		raw.assetId,
		raw.mediaId,
		nestedAnimation?.assetId,
		nestedAnimation?.mediaAssetId,
		nestedAnimation?.id,
		nestedMedia?.animationAssetId,
		nestedMedia?.assetId,
		nestedMedia?.mediaAssetId,
		nestedAssets?.animationAssetId,
		nestedAssets?.mediaAssetId,
		nestedAssets?.videoAssetId,
		nestedAssets?.webmAssetId,
		nestedAssets?.svgaAssetId,
		nestedAnimAsset?.id,
		nestedAnimAsset?.assetId,
		nestedMediaAsset?.id,
		nestedMediaAsset?.assetId,
		parseFirestoreGiftAssetId(raw.optimizedFileUrl),
		parseFirestoreGiftAssetId(raw.animationUrl),
		parseFirestoreGiftAssetId(raw.videoUrl),
		parseFirestoreGiftAssetId(raw.mediaUrl),
		parseFirestoreGiftAssetId(raw.fileUrl),
		parseFirestoreGiftAssetId(raw.originalFileUrl)
	]);
	const animationFirestoreUrl = animationAssetId ? toFirestoreGiftAssetUrl(animationAssetId) : "";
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
		typeof raw.thumbnail === "string" ? raw.thumbnail : "",
		raw.image,
		raw.photoUrl,
		raw.photoURL,
		raw.coverUrl,
		nestedAssets?.thumbnailUrl,
		nestedAssets?.iconUrl,
		nestedAssets?.previewImageUrl,
		nestedMedia?.thumbnailUrl,
		nestedThumbObj?.url,
		nestedThumbAsset?.url,
		convertStoragePathToHttps(raw.thumbnailStoragePath || raw.thumbnailPath || raw.iconStoragePath),
		thumbnailFirestoreUrl,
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
		raw.svgaFileUrl,
		raw.mp4Url,
		raw.movUrl,
		raw.gifUrl,
		raw.lottieUrl,
		raw.animationFileUrl,
		raw.animationAssetUrl,
		raw.animationSrc,
		raw.videoSrc,
		raw.playbackUrl,
		raw.fullscreenUrl,
		raw.fullScreenUrl,
		raw.effectUrl,
		raw.giftVideoUrl,
		raw.mediaUrl,
		raw.assetUrl,
		raw.downloadUrl,
		raw.fileUrl,
		raw.originalFileUrl,
		nestedAnimation?.optimizedFileUrl,
		nestedAnimation?.url,
		nestedAnimation?.downloadUrl,
		nestedAnimation?.fileUrl,
		nestedMedia?.animationUrl,
		nestedMedia?.videoUrl,
		nestedMedia?.url,
		nestedAssets?.optimizedFileUrl,
		nestedAssets?.animationUrl,
		nestedAssets?.videoUrl,
		nestedAssets?.webmUrl,
		nestedAssets?.svgaUrl,
		nestedAnimAsset?.url,
		nestedMediaAsset?.url,
		convertStoragePathToHttps(raw.animationStoragePath || raw.animationPath || raw.videoStoragePath || raw.storagePath || raw.filePath),
		animationFirestoreUrl
	], rawFormat !== "png" && raw.animationFormat !== "png");
	const inferredFromUrl = inferAnimationFormatFromUrl(animationAssetUrl) || inferAnimationFormatFromUrl(rawFileNameHint);
	const explicitAnimatedFormat = FORMAT_ALIASES[rawFormat] || inferredFromUrl || (animationAssetUrl && (rawFormat === "video" || rawFormat === "animation" || rawFormat === "animated") ? "webm" : void 0) || (animationAssetUrl && !isStaticRasterImageUrl(animationAssetUrl) ? "webm" : void 0);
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
	const rawOpacityNum = Number(raw.opacity);
	const opacity = Number.isFinite(rawOpacityNum) ? Math.min(100, Math.max(0, Math.round(rawOpacityNum))) : 92;
	const rawVolumeNum = Number(raw.volume);
	const volume = Number.isFinite(rawVolumeNum) ? Math.min(100, Math.max(0, Math.round(rawVolumeNum))) : 100;
	const playbackSpeed = Math.min(2, Math.max(.5, Number(raw.playbackSpeed ?? 1) || 1));
	const scale = Math.min(1.5, Math.max(.4, Number(raw.scale ?? 1) || 1));
	const rawOrderNum = Number(raw.displayOrder ?? raw.order ?? raw.priority);
	const displayOrder = Number.isFinite(rawOrderNum) ? Math.min(1e4, Math.max(0, Math.round(rawOrderNum))) : 50;
	const priority = Math.min(100, Math.max(1, Math.round(Number(raw.priority ?? raw.order ?? displayOrder) || 50)));
	const status = normalizeStatusValue(raw);
	const isActive = status === "published";
	const fallbackNow = Date.now();
	const createdTs = timestampToIsoAndMs(raw.createdAt ?? raw.createdAtMs, Number(raw.createdAtMs) || fallbackNow);
	const updatedTs = timestampToIsoAndMs(raw.updatedAt ?? raw.updatedAtMs, Number(raw.updatedAtMs) || createdTs.ms);
	const chromaKeyEnabled = typeof raw.chromaKeyEnabled === "boolean" ? raw.chromaKeyEnabled : void 0;
	const chromaKeyAutoDetect = typeof raw.chromaKeyAutoDetect === "boolean" ? raw.chromaKeyAutoDetect : void 0;
	const chromaKeyColor = typeof raw.chromaKeyColor === "string" && /^#[0-9a-f]{3,6}$/i.test(raw.chromaKeyColor.trim()) ? raw.chromaKeyColor.trim() : void 0;
	const rawChromaSim = Number(raw.chromaKeySimilarity);
	const chromaKeySimilarity = Number.isFinite(rawChromaSim) ? Math.min(.65, Math.max(.05, Number(rawChromaSim.toFixed(3)))) : void 0;
	const rawChromaSmooth = Number(raw.chromaKeySmoothness);
	const chromaKeySmoothness = Number.isFinite(rawChromaSmooth) ? Math.min(.35, Math.max(.01, Number(rawChromaSmooth.toFixed(3)))) : void 0;
	const rawChromaSpill = Number(raw.chromaKeySpill);
	const chromaKeySpill = Number.isFinite(rawChromaSpill) ? Math.min(1, Math.max(0, Number(rawChromaSpill.toFixed(3)))) : void 0;
	const edgeFeather = typeof raw.edgeFeather === "boolean" ? raw.edgeFeather : isVideoLike && transparencyStatus !== "alpha_verified" && chromaKeyEnabled !== true;
	const blendMode = raw.blendMode === "screen" || raw.blendMode === "lighten" ? raw.blendMode : "normal";
	const needsSchemaSync = sourceCollection !== "gifts" || Number(raw.schemaVersion) !== 2 || raw.giftKind !== "static" && raw.giftKind !== "animated" || typeof raw.priority !== "number" || typeof raw.isActive !== "boolean" || typeof raw.show !== "boolean" || typeof raw.createdAtMs !== "number" || typeof raw.updatedAtMs !== "number" || ![
		"draft",
		"processing",
		"published",
		"disabled",
		"Active",
		"Paused"
	].includes(String(raw.status || ""));
	const normalizedOptimizedUrl = giftKind === "animated" && typeof raw.optimizedFileUrl === "string" && isHttpOrAssetUrl(raw.optimizedFileUrl) ? normalizeDeployedAssetRuntimeUrl(raw.optimizedFileUrl) : giftKind === "animated" ? animationAssetUrl : void 0;
	const normalizedOriginalUrl = giftKind === "animated" && typeof raw.originalFileUrl === "string" && isHttpOrAssetUrl(raw.originalFileUrl) ? normalizeDeployedAssetRuntimeUrl(raw.originalFileUrl) : giftKind === "animated" ? animationAssetUrl : "";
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
		thumbnailAssetId: thumbnailAssetId || void 0,
		originalFileUrl: normalizedOriginalUrl,
		optimizedFileUrl: normalizedOptimizedUrl,
		animationUrl: giftKind === "animated" ? animationAssetUrl : "",
		animationAssetId: animationAssetId || void 0,
		format,
		animationType,
		displayMode,
		transparencyStatus,
		opacity,
		volume,
		durationMs,
		loop: Boolean(raw.loop),
		playbackSpeed,
		position: raw.position === "top" || raw.position === "bottom" || raw.position === "center" ? raw.position : "fullscreen",
		scale,
		priority,
		displayOrder,
		enableParticles: raw.enableParticles !== false,
		enableSound: raw.enableSound !== false,
		edgeFeather,
		blendMode,
		chromaKeyEnabled,
		chromaKeyAutoDetect,
		chromaKeyColor,
		chromaKeySimilarity,
		chromaKeySmoothness,
		chromaKeySpill,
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
		opacity: config.opacity ?? 100,
		volume: config.volume ?? 100,
		displayOrder: config.displayOrder ?? config.priority ?? 50,
		triggersScreenShake: coins >= 5e3,
		description: config.description || "",
		priority: config.displayOrder ?? config.priority,
		isTestGift: Boolean(config.isTestGift),
		advancedConfig: isAnimated ? config : void 0,
		adminCatalog: true,
		catalogVisible: config.status === "published"
	};
}
/** Backward-compatible alias for components importing `advancedGiftConfigToGift`. */
var advancedGiftConfigToGift = unifiedGiftToGift;
/**
* Converts ANY runtime Gift into an editable `UnifiedGiftConfig` draft for Admin Gift Studio.
*/
function catalogGiftToAdvancedDraft(gift) {
	if (gift.advancedConfig) return {
		...gift.advancedConfig,
		id: gift.id,
		schemaVersion: gift.advancedConfig.schemaVersion || 2,
		giftKind: "animated",
		name: gift.name || gift.advancedConfig.name,
		coins: gift.costInCoins ?? gift.coins ?? gift.advancedConfig.coins,
		thumbnailUrl: gift.thumbnailUrl || gift.advancedConfig.thumbnailUrl,
		previewImageUrl: gift.thumbnailUrl || gift.advancedConfig.previewImageUrl,
		opacity: gift.opacity ?? gift.advancedConfig.opacity ?? 92,
		volume: gift.volume ?? gift.advancedConfig.volume ?? 100,
		displayOrder: gift.displayOrder ?? gift.advancedConfig.displayOrder ?? gift.priority ?? 50,
		status: gift.catalogVisible === false ? "disabled" : gift.advancedConfig.status || "published"
	};
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	const coins = Math.max(1, Math.floor(gift.costInCoins ?? gift.coins ?? 100));
	return {
		id: gift.id,
		schemaVersion: 2,
		giftKind: "static",
		name: gift.name || "Gift",
		description: gift.description || "",
		category: "Stickers",
		coins,
		tier: computeGiftTier(coins),
		icon: gift.icon || "🎁",
		thumbnailUrl: gift.thumbnailUrl || "",
		previewImageUrl: gift.thumbnailUrl || "",
		originalFileUrl: "",
		optimizedFileUrl: void 0,
		animationUrl: "",
		format: "webm",
		animationType: gift.animationType || "sparkle",
		displayMode: "semi_transparent",
		transparencyStatus: "unknown",
		opacity: gift.opacity ?? 92,
		volume: gift.volume ?? 100,
		durationMs: Math.max(1500, Number(gift.durationMs) || 4e3),
		loop: false,
		playbackSpeed: 1,
		position: "fullscreen",
		scale: 1,
		priority: Math.max(1, Math.min(100, Number(gift.priority) || 50)),
		displayOrder: gift.displayOrder ?? gift.priority ?? 50,
		enableParticles: true,
		enableSound: (gift.volume ?? 100) > 0,
		edgeFeather: false,
		blendMode: "normal",
		status: gift.catalogVisible === false ? "disabled" : "published",
		isActive: gift.catalogVisible !== false,
		show: gift.catalogVisible !== false,
		conversionStatus: "not_needed",
		isTestGift: Boolean(gift.isTestGift),
		createdAt: nowIso,
		createdAtMs: nowMs,
		updatedAt: nowIso,
		updatedAtMs: nowMs
	};
}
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
		const oDiff = (a.displayOrder ?? a.priority ?? 50) - (b.displayOrder ?? b.priority ?? 50);
		if (oDiff !== 0) return oDiff;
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
	if (!currentUser || !OFFICIAL_ADMIN_EMAILS.has(email) || currentUser.emailVerified !== true) return {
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
		const existingUrl = existing.optimizedFileUrl || existing.animationUrl || existing.originalFileUrl || "";
		if ((existing.schemaVersion ?? 1) < 2 || existing.giftKind !== "animated" || !existingUrl || isEphemeralPreviewOrigin(existingUrl)) return existing.status === "published";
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
				resolveAbsoluteHttpsUrls: false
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
	let giftCatalogById = /* @__PURE__ */ new Map();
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
		giftCatalogById.forEach((catDoc, id) => {
			if (!merged.has(id) || catDoc.giftKind === "animated") merged.set(id, catDoc);
		});
		legacyById.forEach((legacyDoc, id) => {
			if (!merged.has(id) || legacyDoc.giftKind === "animated") merged.set(id, legacyDoc);
		});
		canonicalById.forEach((docItem, id) => {
			const legacyMatch = legacyById.get(id) || giftCatalogById.get(id);
			const officialPackMatch = ALPHA_MATE_10_GIFT_BY_ID.get(id);
			if (officialPackMatch) {
				const docAnimUrl = normalizeDeployedAssetRuntimeUrl(docItem.optimizedFileUrl || docItem.animationUrl || docItem.originalFileUrl || "");
				const docHasValidCustomAnim = docItem.giftKind === "animated" && Boolean(docAnimUrl) && !isEphemeralPreviewOrigin(docAnimUrl);
				const resolvedAnimUrl = docHasValidCustomAnim ? docAnimUrl : normalizeDeployedAssetRuntimeUrl(officialPackMatch.animationUrl);
				const docThumbUrl = normalizeDeployedAssetRuntimeUrl(docItem.thumbnailUrl || docItem.previewImageUrl || "");
				const resolvedThumbUrl = docThumbUrl && !isEphemeralPreviewOrigin(docThumbUrl) ? docThumbUrl : normalizeDeployedAssetRuntimeUrl(officialPackMatch.thumbnailUrl || "");
				merged.set(id, {
					...officialPackMatch,
					...docItem,
					giftKind: "animated",
					format: docHasValidCustomAnim ? docItem.format : officialPackMatch.format,
					thumbnailUrl: resolvedThumbUrl || officialPackMatch.thumbnailUrl,
					previewImageUrl: resolvedThumbUrl || officialPackMatch.previewImageUrl,
					animationUrl: resolvedAnimUrl,
					optimizedFileUrl: resolvedAnimUrl,
					originalFileUrl: resolvedAnimUrl,
					durationMs: docItem.durationMs || officialPackMatch.durationMs,
					analysis: docItem.analysis || officialPackMatch.analysis,
					needsSchemaSync: docItem.needsSchemaSync || !docHasValidCustomAnim || (docItem.schemaVersion ?? 1) < 2
				});
			} else if (legacyMatch && docItem.giftKind === "static" && legacyMatch.giftKind === "animated") merged.set(id, {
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
			initialized: explicitlyInitialized || catalogReady && (canonicalById.size > 0 || legacyById.size > 0 || giftCatalogById.size > 0),
			stats: computeSyncStats(sorted)
		});
		if (catalogReady) scheduleAdminPackSync();
	};
	emit();
	let unsubscribeCatalog = null;
	let unsubscribeAdvanced = null;
	let unsubscribeGiftCatalog = null;
	let unsubscribeMeta = null;
	let activeUid = null;
	let retriedAfterTokenRefresh = false;
	const detachFirestoreListeners = () => {
		unsubscribeCatalog?.();
		unsubscribeCatalog = null;
		unsubscribeAdvanced?.();
		unsubscribeAdvanced = null;
		unsubscribeGiftCatalog?.();
		unsubscribeGiftCatalog = null;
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
		unsubscribeAdvanced = onSnapshot(collection(db, LEGACY_ADVANCED_GIFTS_COLLECTION), (snap) => {
			if (disposed) return;
			const nextLegacy = /* @__PURE__ */ new Map();
			snap.forEach((docSnap) => {
				const data = docSnap.data();
				if (!data) return;
				nextLegacy.set(docSnap.id, normalizeUnifiedGiftDoc(docSnap.id, data, "advancedGifts"));
			});
			legacyById = nextLegacy;
			emit();
		}, () => {});
		unsubscribeGiftCatalog = onSnapshot(collection(db, LEGACY_GIFT_CATALOG_COLLECTION), (snap) => {
			if (disposed) return;
			const nextCat = /* @__PURE__ */ new Map();
			snap.forEach((docSnap) => {
				const data = docSnap.data();
				if (!data) return;
				nextCat.set(docSnap.id, normalizeUnifiedGiftDoc(docSnap.id, data, "giftCatalog"));
			});
			giftCatalogById = nextCat;
			emit();
		}, () => {});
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
		if (gift.thumbnailUrl && !isFirestoreGiftAssetUrl(gift.thumbnailUrl) && !preloadedAssetUrls.has(gift.thumbnailUrl)) {
			preloadedAssetUrls.add(gift.thumbnailUrl);
			const thumb = new Image();
			thumb.decoding = "async";
			thumb.src = gift.thumbnailUrl;
		}
		const url = gift.optimizedFileUrl || gift.animationUrl;
		if (!url || isFirestoreGiftAssetUrl(url) || preloadedAssetUrls.has(url)) continue;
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
	const officialFallback = config.id ? ALPHA_MATE_10_GIFT_BY_ID.get(config.id) : void 0;
	const assetFallbackUrl = config.animationAssetId ? toFirestoreGiftAssetUrl(config.animationAssetId) : "";
	if (config.optimizedFileUrl && config.conversionStatus === "completed") {
		const normalizedOpt = normalizeDeployedAssetRuntimeUrl(config.optimizedFileUrl);
		if (normalizedOpt && !isEphemeralPreviewOrigin(normalizedOpt)) return {
			url: normalizedOpt,
			effectiveFormat: inferAnimationFormatFromUrl(normalizedOpt) || config.format,
			usedOptimized: true
		};
	}
	const candidateUrl = normalizeDeployedAssetRuntimeUrl(config.animationUrl || config.optimizedFileUrl || config.originalFileUrl || assetFallbackUrl || "");
	const rawUrl = candidateUrl && !isEphemeralPreviewOrigin(candidateUrl) ? candidateUrl : assetFallbackUrl ? assetFallbackUrl : officialFallback ? normalizeDeployedAssetRuntimeUrl(officialFallback.animationUrl) : candidateUrl;
	return {
		url: rawUrl,
		effectiveFormat: inferAnimationFormatFromUrl(rawUrl) || config.format,
		usedOptimized: false
	};
}
/**
* Resolves any incoming gift event (from Firestore or WebSocket) against the live catalog
* AND the built-in official animated gift pack so every viewer on Web & Android APK always
* receives the full `advancedConfig` with portable bundled animation URLs.
*/
function resolveGiftWithOfficialCatalog(incoming, catalogGifts) {
	const targetId = String(incoming.id || incoming.gift?.id || "").trim();
	const targetName = String(incoming.name || incoming.gift?.name || "").trim().toLowerCase();
	const fromCatalog = catalogGifts.find((g) => targetId && g.id === targetId || targetName && g.name.trim().toLowerCase() === targetName);
	if (fromCatalog?.advancedConfig) return fromCatalog;
	if (incoming.gift?.advancedConfig) {
		const cfg = incoming.gift.advancedConfig;
		if (Boolean(cfg.animationUrl || cfg.optimizedFileUrl || cfg.originalFileUrl || cfg.animationAssetId)) return incoming.gift;
	}
	const fromOfficialById = targetId ? ALPHA_MATE_10_GIFT_BY_ID.get(targetId) : void 0;
	const fromOfficialByName = !fromOfficialById && targetName ? ALPHA_MATE_10_ANIMATED_GIFTS.find((g) => g.name.trim().toLowerCase() === targetName) : void 0;
	const officialMatch = fromOfficialById || fromOfficialByName;
	if (officialMatch) {
		const hydrated = unifiedGiftToGift(officialMatch);
		if (fromCatalog) return {
			...fromCatalog,
			...hydrated,
			name: fromCatalog.name || hydrated.name,
			coins: fromCatalog.coins || hydrated.coins,
			costInCoins: fromCatalog.costInCoins || hydrated.costInCoins
		};
		return hydrated;
	}
	if (fromCatalog) return fromCatalog;
	if (incoming.gift) return incoming.gift;
	const fallbackCoins = Math.max(1, Number(incoming.costInCoins ?? incoming.coins) || 100);
	return {
		id: targetId || `gift_${Date.now()}`,
		name: String(incoming.name || "Gift"),
		icon: String(incoming.icon || "🎁"),
		coins: fallbackCoins,
		costInCoins: fallbackCoins,
		animationType: fallbackCoins >= 1e4 ? "dragon" : fallbackCoins >= 1e3 ? "crown" : "sparkle",
		description: ""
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
	const rawDisplayOrder = Number(config.displayOrder ?? config.priority);
	const safeDisplayOrder = Number.isFinite(rawDisplayOrder) ? Math.max(0, Math.min(1e4, Math.round(rawDisplayOrder))) : 50;
	const safePriority = Math.max(1, Math.min(100, Math.round(Number(config.priority ?? safeDisplayOrder) || 50)));
	const safeDurationMs = Math.min(6e4, Math.max(500, Math.round(Number(config.durationMs) || (giftKind === "animated" ? 1e4 : 4e3))));
	const rawOpacity = Number(config.opacity);
	const safeOpacity = Number.isFinite(rawOpacity) ? Math.min(100, Math.max(0, Math.round(rawOpacity))) : 92;
	const rawVolume = Number(config.volume);
	const safeVolume = Number.isFinite(rawVolume) ? Math.min(100, Math.max(0, Math.round(rawVolume))) : 100;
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
		"png",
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
		thumbnailAssetId: config.thumbnailAssetId || void 0,
		format: giftKind === "animated" ? safeAnimFormat : "static",
		animationFormat: giftKind === "animated" ? safeAnimFormat : "static",
		animationType: safeAnimType,
		originalFileUrl: resolvedOriginalAnimUrl,
		optimizedFileUrl: resolvedOptimizedAnimUrl,
		animationUrl: giftKind === "animated" ? rawAnimUrl : "",
		animationAssetId: giftKind === "animated" ? config.animationAssetId || void 0 : void 0,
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
		volume: safeVolume,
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
		displayOrder: safeDisplayOrder,
		order: safeDisplayOrder,
		enableParticles: config.enableParticles !== false,
		enableSound: config.enableSound !== false && safeVolume > 0,
		edgeFeather: config.chromaKeyEnabled ? false : Boolean(config.edgeFeather),
		blendMode: config.blendMode === "screen" || config.blendMode === "lighten" ? config.blendMode : "normal",
		chromaKeyEnabled: typeof config.chromaKeyEnabled === "boolean" ? config.chromaKeyEnabled : void 0,
		chromaKeyAutoDetect: typeof config.chromaKeyAutoDetect === "boolean" ? config.chromaKeyAutoDetect : void 0,
		chromaKeyColor: typeof config.chromaKeyColor === "string" && /^#[0-9a-f]{3,6}$/i.test(config.chromaKeyColor.trim()) ? config.chromaKeyColor.trim() : void 0,
		chromaKeySimilarity: Number.isFinite(Number(config.chromaKeySimilarity)) ? Math.min(.65, Math.max(.05, Number(Number(config.chromaKeySimilarity).toFixed(3)))) : void 0,
		chromaKeySmoothness: Number.isFinite(Number(config.chromaKeySmoothness)) ? Math.min(.35, Math.max(.01, Number(Number(config.chromaKeySmoothness).toFixed(3)))) : void 0,
		chromaKeySpill: Number.isFinite(Number(config.chromaKeySpill)) ? Math.min(1, Math.max(0, Number(Number(config.chromaKeySpill).toFixed(3)))) : void 0,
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
	const apiBase = resolveGiftBackendBase();
	const authHeaders = await getBearerHeaders();
	const res = await fetch(`${apiBase}/api/admin/gifts/upload`, {
		method: "POST",
		headers: {
			...authHeaders,
			"Content-Type": file.type || "application/octet-stream",
			"X-File-Name": encodeURIComponent(file.name),
			"X-Upload-Kind": uploadKind
		},
		body: file
	});
	const data = await res.json().catch(() => ({}));
	if (!res.ok || !data?.success) return {
		success: false,
		error: data?.error || `Upload failed (${res.status})`
	};
	return {
		...data,
		fileUrl: data.fileUrl ? resolveUploadedMediaRuntimeUrl(data.fileUrl) : void 0,
		originalFileUrl: data.originalFileUrl ? resolveUploadedMediaRuntimeUrl(data.originalFileUrl) : void 0
	};
}
async function probeAdminLocalGiftFile(fileUrl) {
	const apiBase = resolveGiftBackendBase();
	const authHeaders = await getBearerHeaders();
	const res = await fetch(`${apiBase}/api/admin/gifts/probe-local`, {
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
	const apiBase = resolveGiftBackendBase();
	const authHeaders = await getBearerHeaders();
	const res = await fetch(`${apiBase}/api/admin/gifts/convert`, {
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
	return {
		...data,
		originalFileUrl: data.originalFileUrl ? resolveUploadedMediaRuntimeUrl(data.originalFileUrl) : void 0,
		optimizedFileUrl: data.optimizedFileUrl ? resolveUploadedMediaRuntimeUrl(data.optimizedFileUrl) : void 0
	};
}
async function validateGiftSendOnServer(params) {
	try {
		const apiBase = resolveGiftBackendBase();
		const authHeaders = await getBearerHeaders();
		if (!authHeaders.Authorization) return { success: true };
		const res = await fetch(`${apiBase}/api/gifts/validate-send`, {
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
// src/components/party/PartyRoomAtmosphere.tsx
var import_jsx_runtime = require_jsx_runtime();
var DEFAULT_PARTY_BACKGROUND_THEME = "moon_express";
var PARTY_BACKGROUND_CATALOG = [
	{
		id: "moon_express",
		name: "Moon Express",
		subtitle: "Midnight cosmic train under silver moon",
		imageUrl: "/assets/party-backgrounds/moon_express.webp",
		fallbackGradient: "from-[#111938] via-[#12102C] to-[#060613]",
		imageClass: "brightness-[0.90] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/15 via-transparent to-[#050411]/80",
		ambientGlowClass: "from-indigo-500/20 via-purple-500/12 to-transparent",
		eqGradientClass: "from-indigo-400 via-purple-400 to-sky-300",
		particleColors: [
			"bg-indigo-300",
			"bg-purple-300",
			"bg-sky-200",
			"bg-amber-200"
		],
		accentHex: "#818CF8"
	},
	{
		id: "sakura_love",
		name: "Sakura Love",
		subtitle: "Glowing rose couple & cherry blossoms",
		imageUrl: "/assets/party-backgrounds/sakura_love.webp",
		fallbackGradient: "from-[#2B1023] via-[#180A19] to-[#09030A]",
		imageClass: "brightness-[0.90] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/15 via-transparent to-[#08030A]/80",
		ambientGlowClass: "from-rose-500/20 via-pink-400/12 to-transparent",
		eqGradientClass: "from-rose-500 via-pink-400 to-amber-200",
		particleColors: [
			"bg-pink-300",
			"bg-rose-200",
			"bg-amber-200",
			"bg-white"
		],
		accentHex: "#F472B6"
	},
	{
		id: "golden_ride",
		name: "Golden Ride",
		subtitle: "Warm golden hearts & twilight stroll",
		imageUrl: "/assets/party-backgrounds/golden_ride.webp",
		fallbackGradient: "from-[#281B0E] via-[#17100A] to-[#080504]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/15 via-transparent to-[#080503]/80",
		ambientGlowClass: "from-amber-400/20 via-yellow-300/10 to-transparent",
		eqGradientClass: "from-amber-500 via-yellow-300 to-orange-300",
		particleColors: [
			"bg-amber-200",
			"bg-yellow-200",
			"bg-orange-200",
			"bg-white"
		],
		accentHex: "#FBBF24"
	},
	{
		id: "sunset_lantern",
		name: "Sunset Lantern",
		subtitle: "Beach lantern & pink bougainvillea glow",
		imageUrl: "/assets/party-backgrounds/sunset_lantern.webp",
		fallbackGradient: "from-[#2E1720] via-[#18101C] to-[#09060E]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/20 via-transparent to-[#09060D]/80",
		ambientGlowClass: "from-orange-400/20 via-pink-500/12 to-transparent",
		eqGradientClass: "from-orange-400 via-rose-400 to-teal-300",
		particleColors: [
			"bg-orange-200",
			"bg-pink-300",
			"bg-teal-200",
			"bg-amber-200"
		],
		accentHex: "#FB923C"
	},
	{
		id: "pearl_shore",
		name: "Pearl Shore",
		subtitle: "Pink starfish, sea turtle & ocean pearls",
		imageUrl: "/assets/party-backgrounds/pearl_shore.webp",
		fallbackGradient: "from-[#182B36] via-[#1B1824] to-[#0A0810]",
		imageClass: "brightness-[0.86] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/20 via-black/10 to-[#08070F]/82",
		ambientGlowClass: "from-cyan-300/18 via-pink-300/12 to-transparent",
		eqGradientClass: "from-cyan-400 via-pink-300 to-amber-100",
		particleColors: [
			"bg-cyan-200",
			"bg-pink-200",
			"bg-white",
			"bg-sky-200"
		],
		accentHex: "#38BDF8"
	},
	{
		id: "rose_bicycle",
		name: "Rose Bicycle",
		subtitle: "Crimson roses in misty blue pine woods",
		imageUrl: "/assets/party-backgrounds/rose_bicycle.webp",
		fallbackGradient: "from-[#102232] via-[#101826] to-[#060910]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#060910]/82",
		ambientGlowClass: "from-rose-500/20 via-sky-400/12 to-transparent",
		eqGradientClass: "from-rose-500 via-red-400 to-sky-300",
		particleColors: [
			"bg-rose-300",
			"bg-red-300",
			"bg-sky-200",
			"bg-white"
		],
		accentHex: "#F43F5E"
	},
	{
		id: "alpine_stag",
		name: "Alpine Stag",
		subtitle: "Majestic mountain deer on snowy peak",
		imageUrl: "/assets/party-backgrounds/alpine_stag.webp",
		fallbackGradient: "from-[#10293B] via-[#0C1B29] to-[#050B12]",
		imageClass: "brightness-[0.86] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/20 via-black/10 to-[#050B12]/82",
		ambientGlowClass: "from-sky-400/20 via-amber-200/10 to-transparent",
		eqGradientClass: "from-sky-400 via-cyan-300 to-amber-200",
		particleColors: [
			"bg-sky-200",
			"bg-white",
			"bg-cyan-200",
			"bg-amber-200"
		],
		accentHex: "#60A5FA"
	},
	{
		id: "royal_peacock",
		name: "Royal Peacock",
		subtitle: "Sapphire feathers by sunlit window",
		imageUrl: "/assets/party-backgrounds/royal_peacock.webp",
		fallbackGradient: "from-[#0B1E3D] via-[#0A182E] to-[#050A14]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/20 via-transparent to-[#050914]/82",
		ambientGlowClass: "from-blue-500/20 via-emerald-400/12 to-transparent",
		eqGradientClass: "from-blue-500 via-cyan-400 to-emerald-300",
		particleColors: [
			"bg-blue-300",
			"bg-cyan-200",
			"bg-emerald-300",
			"bg-amber-200"
		],
		accentHex: "#3B82F6"
	},
	{
		id: "shell_bloom",
		name: "Shell Bloom",
		subtitle: "Floral seashell floating on sunset water",
		imageUrl: "/assets/party-backgrounds/shell_bloom.webp",
		fallbackGradient: "from-[#2A162C] via-[#191124] to-[#090610]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#090510]/82",
		ambientGlowClass: "from-pink-400/20 via-amber-300/12 to-transparent",
		eqGradientClass: "from-pink-400 via-rose-300 to-amber-200",
		particleColors: [
			"bg-pink-200",
			"bg-amber-200",
			"bg-rose-200",
			"bg-white"
		],
		accentHex: "#EC4899"
	},
	{
		id: "floral_rain",
		name: "Floral Rain",
		subtitle: "Pastel umbrella romance in soft rain",
		imageUrl: "/assets/party-backgrounds/floral_rain.webp",
		fallbackGradient: "from-[#1F182F] via-[#141024] to-[#070511]",
		imageClass: "brightness-[0.86] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/20 via-black/10 to-[#070511]/82",
		ambientGlowClass: "from-fuchsia-400/20 via-sky-300/12 to-transparent",
		eqGradientClass: "from-fuchsia-400 via-pink-300 to-sky-300",
		particleColors: [
			"bg-pink-200",
			"bg-purple-200",
			"bg-sky-200",
			"bg-white"
		],
		accentHex: "#D946EF"
	},
	{
		id: "meadow_bunny",
		name: "Meadow Bunny",
		subtitle: "Golden bunny with butterfly & petals",
		imageUrl: "/assets/party-backgrounds/meadow_bunny.webp",
		fallbackGradient: "from-[#2A2014] via-[#1C1414] to-[#0B080A]",
		imageClass: "brightness-[0.86] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/20 via-black/10 to-[#0B080A]/82",
		ambientGlowClass: "from-amber-300/20 via-pink-400/12 to-transparent",
		eqGradientClass: "from-amber-400 via-pink-400 to-fuchsia-300",
		particleColors: [
			"bg-amber-200",
			"bg-pink-300",
			"bg-yellow-200",
			"bg-white"
		],
		accentHex: "#F59E0B"
	},
	{
		id: "blossom_bunnies",
		name: "Blossom Bunnies",
		subtitle: "Cute pair under soft pink sakura sky",
		imageUrl: "/assets/party-backgrounds/blossom_bunnies.webp",
		fallbackGradient: "from-[#2A1424] via-[#1B0E1D] to-[#0A050D]",
		imageClass: "brightness-[0.86] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/20 via-black/10 to-[#09040C]/82",
		ambientGlowClass: "from-pink-400/20 via-rose-300/12 to-transparent",
		eqGradientClass: "from-pink-500 via-rose-300 to-purple-300",
		particleColors: [
			"bg-pink-200",
			"bg-rose-200",
			"bg-white",
			"bg-fuchsia-200"
		],
		accentHex: "#F472B6"
	},
	{
		id: "azure_wing",
		name: "Azure Wing",
		subtitle: "Blue morpho butterfly on white blossom",
		imageUrl: "/assets/party-backgrounds/azure_wing.webp",
		fallbackGradient: "from-[#0D213B] via-[#0B172A] to-[#050A14]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#050914]/82",
		ambientGlowClass: "from-sky-400/22 via-blue-500/12 to-transparent",
		eqGradientClass: "from-blue-500 via-sky-400 to-cyan-200",
		particleColors: [
			"bg-sky-300",
			"bg-blue-300",
			"bg-cyan-200",
			"bg-white"
		],
		accentHex: "#0EA5E9"
	},
	{
		id: "sweet_tea",
		name: "Sweet Tea",
		subtitle: "Pastel teacup with floating pink heart",
		imageUrl: "/assets/party-backgrounds/sweet_tea.webp",
		fallbackGradient: "from-[#221A30] via-[#171224] to-[#090710]",
		imageClass: "brightness-[0.85] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/22 via-black/10 to-[#08060F]/82",
		ambientGlowClass: "from-pink-400/20 via-violet-400/12 to-transparent",
		eqGradientClass: "from-pink-400 via-purple-400 to-indigo-300",
		particleColors: [
			"bg-pink-200",
			"bg-purple-200",
			"bg-violet-200",
			"bg-white"
		],
		accentHex: "#C084FC"
	},
	{
		id: "sunset_roar",
		name: "Sunset Roar",
		subtitle: "Majestic roaring lion at fiery sunset peak",
		imageUrl: "/assets/party-backgrounds/sunset_roar.webp",
		fallbackGradient: "from-[#3B180E] via-[#1E0C0A] to-[#090405]",
		imageClass: "brightness-[0.88] contrast-[1.06] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#090405]/82",
		ambientGlowClass: "from-orange-500/22 via-amber-400/12 to-transparent",
		eqGradientClass: "from-orange-500 via-amber-400 to-yellow-300",
		particleColors: [
			"bg-orange-300",
			"bg-amber-200",
			"bg-red-300",
			"bg-yellow-200"
		],
		accentHex: "#F97316"
	},
	{
		id: "galaxy_unicorn",
		name: "Galaxy Unicorn",
		subtitle: "Glowing nebula unicorn in cosmic stardust",
		imageUrl: "/assets/party-backgrounds/galaxy_unicorn.webp",
		fallbackGradient: "from-[#1D1142] via-[#190D33] to-[#080414]",
		imageClass: "brightness-[0.90] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/15 via-transparent to-[#070312]/80",
		ambientGlowClass: "from-fuchsia-500/22 via-cyan-400/14 to-transparent",
		eqGradientClass: "from-fuchsia-400 via-purple-400 to-cyan-300",
		particleColors: [
			"bg-fuchsia-300",
			"bg-cyan-200",
			"bg-violet-300",
			"bg-white"
		],
		accentHex: "#E879F9"
	},
	{
		id: "crimson_muscle",
		name: "Crimson Muscle",
		subtitle: "Classic red muscle car under autumn maples",
		imageUrl: "/assets/party-backgrounds/crimson_muscle.webp",
		fallbackGradient: "from-[#360E0E] via-[#1C0A0C] to-[#080405]",
		imageClass: "brightness-[0.88] contrast-[1.06] scale-[1.02]",
		overlayGradient: "from-black/20 via-transparent to-[#070405]/84",
		ambientGlowClass: "from-red-500/22 via-orange-500/12 to-transparent",
		eqGradientClass: "from-red-500 via-rose-500 to-orange-400",
		particleColors: [
			"bg-red-300",
			"bg-orange-300",
			"bg-rose-200",
			"bg-amber-200"
		],
		accentHex: "#EF4444"
	},
	{
		id: "cheetah_drift",
		name: "Cheetah Drift",
		subtitle: "Wild cheetah racing sports coupe in dust",
		imageUrl: "/assets/party-backgrounds/cheetah_drift.webp",
		fallbackGradient: "from-[#301E0C] via-[#1A1109] to-[#090604]",
		imageClass: "brightness-[0.86] contrast-[1.06] scale-[1.02]",
		overlayGradient: "from-black/22 via-black/10 to-[#080503]/84",
		ambientGlowClass: "from-amber-500/22 via-orange-400/12 to-transparent",
		eqGradientClass: "from-amber-500 via-orange-400 to-yellow-300",
		particleColors: [
			"bg-amber-300",
			"bg-orange-300",
			"bg-yellow-200",
			"bg-white"
		],
		accentHex: "#F59E0B"
	},
	{
		id: "sunset_stallion",
		name: "Sunset Stallion",
		subtitle: "Wild stallion running through golden surf",
		imageUrl: "/assets/party-backgrounds/sunset_stallion.webp",
		fallbackGradient: "from-[#341E12] via-[#1B1210] to-[#090607]",
		imageClass: "brightness-[0.86] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/20 via-black/10 to-[#080506]/82",
		ambientGlowClass: "from-amber-400/22 via-orange-300/12 to-transparent",
		eqGradientClass: "from-amber-400 via-orange-300 to-sky-200",
		particleColors: [
			"bg-amber-200",
			"bg-orange-200",
			"bg-sky-100",
			"bg-white"
		],
		accentHex: "#FB923C"
	},
	{
		id: "emerald_jaguar",
		name: "Emerald Jaguar",
		subtitle: "Stealth panther prowling emerald bamboo pool",
		imageUrl: "/assets/party-backgrounds/emerald_jaguar.webp",
		fallbackGradient: "from-[#0B2914] via-[#07180D] to-[#030A05]",
		imageClass: "brightness-[0.90] contrast-[1.06] scale-[1.02]",
		overlayGradient: "from-black/16 via-transparent to-[#030905]/82",
		ambientGlowClass: "from-emerald-500/22 via-lime-400/12 to-transparent",
		eqGradientClass: "from-emerald-500 via-green-400 to-lime-300",
		particleColors: [
			"bg-emerald-300",
			"bg-lime-300",
			"bg-green-200",
			"bg-white"
		],
		accentHex: "#22C55E"
	},
	{
		id: "golden_stag",
		name: "Golden Stag",
		subtitle: "Shimmering gold deer in midnight stardust",
		imageUrl: "/assets/party-backgrounds/golden_stag.webp",
		fallbackGradient: "from-[#241B0A] via-[#121118] to-[#05060C]",
		imageClass: "brightness-[0.90] contrast-[1.06] scale-[1.03]",
		overlayGradient: "from-black/18 via-transparent to-[#05050B]/82",
		ambientGlowClass: "from-amber-400/22 via-yellow-300/12 to-transparent",
		eqGradientClass: "from-amber-400 via-yellow-300 to-amber-200",
		particleColors: [
			"bg-amber-200",
			"bg-yellow-200",
			"bg-orange-200",
			"bg-white"
		],
		accentHex: "#EAB308"
	},
	{
		id: "crimson_petal",
		name: "Crimson Petal",
		subtitle: "Red flower umbrella at golden ocean sunset",
		imageUrl: "/assets/party-backgrounds/crimson_petal.webp",
		fallbackGradient: "from-[#36111B] via-[#1D0B14] to-[#090408]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#090408]/82",
		ambientGlowClass: "from-rose-500/22 via-amber-400/12 to-transparent",
		eqGradientClass: "from-red-500 via-rose-400 to-amber-300",
		particleColors: [
			"bg-rose-300",
			"bg-red-300",
			"bg-amber-200",
			"bg-pink-200"
		],
		accentHex: "#F43F5E"
	},
	{
		id: "royal_taj",
		name: "Royal Taj",
		subtitle: "Glowing crimson palace mirrored at dusk",
		imageUrl: "/assets/party-backgrounds/royal_taj.webp",
		fallbackGradient: "from-[#0C2636] via-[#121628] to-[#060710]",
		imageClass: "brightness-[0.90] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/16 via-transparent to-[#050710]/82",
		ambientGlowClass: "from-cyan-400/20 via-orange-400/14 to-transparent",
		eqGradientClass: "from-cyan-400 via-orange-400 to-rose-400",
		particleColors: [
			"bg-cyan-200",
			"bg-orange-300",
			"bg-amber-200",
			"bg-sky-200"
		],
		accentHex: "#06B6D4"
	},
	{
		id: "clockwork_shore",
		name: "Clockwork Shore",
		subtitle: "Mystic jewel butterflies at crimson sunset",
		imageUrl: "/assets/party-backgrounds/clockwork_shore.webp",
		fallbackGradient: "from-[#30141B] via-[#1B0F1A] to-[#09050B]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#08050A]/82",
		ambientGlowClass: "from-orange-400/20 via-teal-400/12 to-transparent",
		eqGradientClass: "from-orange-400 via-rose-400 to-teal-300",
		particleColors: [
			"bg-orange-200",
			"bg-teal-300",
			"bg-rose-200",
			"bg-amber-200"
		],
		accentHex: "#F97316"
	},
	{
		id: "wild_cheetah",
		name: "Wild Cheetah",
		subtitle: "Sprinting cheetah on dark teal storm backdrop",
		imageUrl: "/assets/party-backgrounds/wild_cheetah.webp",
		fallbackGradient: "from-[#0D2530] via-[#101820] to-[#06090D]",
		imageClass: "brightness-[0.88] contrast-[1.06] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#06090D]/82",
		ambientGlowClass: "from-amber-400/22 via-teal-400/12 to-transparent",
		eqGradientClass: "from-amber-400 via-orange-300 to-teal-300",
		particleColors: [
			"bg-amber-300",
			"bg-orange-200",
			"bg-teal-200",
			"bg-white"
		],
		accentHex: "#F59E0B"
	},
	{
		id: "golden_mustang",
		name: "Golden Mustang",
		subtitle: "Noble brown stallion under amber storm sky",
		imageUrl: "/assets/party-backgrounds/golden_mustang.webp",
		fallbackGradient: "from-[#2D1C12] via-[#19110E] to-[#080605]",
		imageClass: "brightness-[0.86] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/20 via-black/10 to-[#080605]/82",
		ambientGlowClass: "from-amber-500/20 via-orange-400/12 to-transparent",
		eqGradientClass: "from-amber-500 via-yellow-400 to-orange-300",
		particleColors: [
			"bg-amber-200",
			"bg-orange-200",
			"bg-yellow-200",
			"bg-white"
		],
		accentHex: "#D97706"
	},
	{
		id: "lotus_magic",
		name: "Lotus Magic",
		subtitle: "Glowing twilight lotus & mystic butterflies",
		imageUrl: "/assets/party-backgrounds/lotus_magic.webp",
		fallbackGradient: "from-[#181B36] via-[#141026] to-[#060511]",
		imageClass: "brightness-[0.90] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/16 via-transparent to-[#060510]/82",
		ambientGlowClass: "from-amber-400/22 via-cyan-400/12 to-transparent",
		eqGradientClass: "from-amber-400 via-pink-400 to-cyan-300",
		particleColors: [
			"bg-amber-200",
			"bg-cyan-200",
			"bg-pink-200",
			"bg-yellow-200"
		],
		accentHex: "#FBBF24"
	},
	{
		id: "amber_butterflies",
		name: "Amber Butterflies",
		subtitle: "Glowing golden wings in twilight wildflowers",
		imageUrl: "/assets/party-backgrounds/amber_butterflies.webp",
		fallbackGradient: "from-[#0E1E2B] via-[#131420] to-[#06080E]",
		imageClass: "brightness-[0.90] contrast-[1.06] scale-[1.02]",
		overlayGradient: "from-black/16 via-transparent to-[#06080E]/82",
		ambientGlowClass: "from-amber-400/22 via-sky-400/12 to-transparent",
		eqGradientClass: "from-amber-400 via-orange-400 to-sky-300",
		particleColors: [
			"bg-amber-300",
			"bg-orange-200",
			"bg-sky-200",
			"bg-yellow-200"
		],
		accentHex: "#F59E0B"
	},
	{
		id: "violet_wave",
		name: "Violet Wave",
		subtitle: "Golden sunset crest & deep purple tide",
		imageUrl: "/assets/party-backgrounds/violet_wave.webp",
		fallbackGradient: "from-[#28153E] via-[#180E30] to-[#080514]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#080514]/82",
		ambientGlowClass: "from-violet-500/22 via-orange-400/12 to-transparent",
		eqGradientClass: "from-violet-400 via-purple-400 to-amber-300",
		particleColors: [
			"bg-violet-300",
			"bg-amber-200",
			"bg-purple-300",
			"bg-white"
		],
		accentHex: "#8B5CF6"
	},
	{
		id: "sparkle_beach",
		name: "Sparkle Beach",
		subtitle: "Glittering pink sand trail to turquoise sea",
		imageUrl: "/assets/party-backgrounds/sparkle_beach.webp",
		fallbackGradient: "from-[#182936] via-[#1F1729] to-[#090711]",
		imageClass: "brightness-[0.84] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/22 via-black/12 to-[#090710]/84",
		ambientGlowClass: "from-pink-400/20 via-cyan-300/14 to-transparent",
		eqGradientClass: "from-pink-400 via-rose-300 to-cyan-300",
		particleColors: [
			"bg-pink-200",
			"bg-cyan-200",
			"bg-rose-200",
			"bg-white"
		],
		accentHex: "#EC4899"
	},
	{
		id: "prism_lion",
		name: "Prism Lion",
		subtitle: "Geometric crystal lion on mountain summit",
		imageUrl: "/assets/party-backgrounds/prism_lion.webp",
		fallbackGradient: "from-[#17283D] via-[#1B1829] to-[#080812]",
		imageClass: "brightness-[0.86] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/22 via-black/10 to-[#080812]/84",
		ambientGlowClass: "from-amber-400/20 via-sky-400/14 to-transparent",
		eqGradientClass: "from-amber-400 via-sky-400 to-purple-400",
		particleColors: [
			"bg-amber-200",
			"bg-sky-200",
			"bg-purple-200",
			"bg-white"
		],
		accentHex: "#38BDF8"
	},
	{
		id: "aurora_unicorn",
		name: "Aurora Unicorn",
		subtitle: "Starlight unicorn beneath violet aurora sky",
		imageUrl: "/assets/party-backgrounds/aurora_unicorn.webp",
		fallbackGradient: "from-[#281345] via-[#1A0D30] to-[#090414]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#080412]/82",
		ambientGlowClass: "from-purple-500/22 via-emerald-300/12 to-transparent",
		eqGradientClass: "from-purple-400 via-pink-400 to-emerald-300",
		particleColors: [
			"bg-purple-200",
			"bg-pink-200",
			"bg-emerald-200",
			"bg-white"
		],
		accentHex: "#A855F7"
	},
	{
		id: "lilac_fairy",
		name: "Lilac Fairy",
		subtitle: "Pastel unicorn & lavender fairy dream",
		imageUrl: "/assets/party-backgrounds/lilac_fairy.webp",
		fallbackGradient: "from-[#2A1B3D] via-[#1C122B] to-[#0A0614]",
		imageClass: "brightness-[0.82] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/24 via-black/12 to-[#090612]/84",
		ambientGlowClass: "from-purple-400/20 via-pink-300/14 to-transparent",
		eqGradientClass: "from-purple-400 via-fuchsia-300 to-pink-300",
		particleColors: [
			"bg-purple-200",
			"bg-pink-200",
			"bg-violet-200",
			"bg-white"
		],
		accentHex: "#C084FC"
	},
	{
		id: "moonlight_teddy",
		name: "Moonlight Teddy",
		subtitle: "Cozy plush bear under twilight crescent moon",
		imageUrl: "/assets/party-backgrounds/moonlight_teddy.webp",
		fallbackGradient: "from-[#2F1B2E] via-[#1C1124] to-[#0A0611]",
		imageClass: "brightness-[0.84] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/22 via-black/10 to-[#090610]/84",
		ambientGlowClass: "from-pink-400/20 via-amber-300/12 to-transparent",
		eqGradientClass: "from-pink-400 via-purple-300 to-amber-200",
		particleColors: [
			"bg-pink-200",
			"bg-amber-200",
			"bg-purple-200",
			"bg-white"
		],
		accentHex: "#F472B6"
	},
	{
		id: "bubble_bears",
		name: "Bubble Bears",
		subtitle: "Sweet bear couple in glowing blue bubbles",
		imageUrl: "/assets/party-backgrounds/bubble_bears.webp",
		fallbackGradient: "from-[#102B42] via-[#101C33] to-[#060B17]",
		imageClass: "brightness-[0.84] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/24 via-black/12 to-[#060B16]/84",
		ambientGlowClass: "from-sky-400/22 via-pink-300/14 to-transparent",
		eqGradientClass: "from-sky-400 via-cyan-300 to-pink-300",
		particleColors: [
			"bg-sky-200",
			"bg-pink-200",
			"bg-cyan-200",
			"bg-white"
		],
		accentHex: "#38BDF8"
	},
	{
		id: "mint_kittens",
		name: "Mint Kittens",
		subtitle: "Three fluffy white kittens on mint teal",
		imageUrl: "/assets/party-backgrounds/mint_kittens.webp",
		fallbackGradient: "from-[#123032] via-[#0E1E24] to-[#060D11]",
		imageClass: "brightness-[0.83] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/24 via-black/12 to-[#060D11]/84",
		ambientGlowClass: "from-teal-300/20 via-cyan-300/12 to-transparent",
		eqGradientClass: "from-teal-300 via-cyan-300 to-emerald-200",
		particleColors: [
			"bg-teal-200",
			"bg-cyan-200",
			"bg-pink-200",
			"bg-white"
		],
		accentHex: "#2DD4BF"
	},
	{
		id: "daisy_kitten",
		name: "Daisy Kitten",
		subtitle: "Soft white kitten with pink bow & daisy",
		imageUrl: "/assets/party-backgrounds/daisy_kitten.webp",
		fallbackGradient: "from-[#16302B] via-[#101E20] to-[#060C0E]",
		imageClass: "brightness-[0.83] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/24 via-black/12 to-[#060C0E]/84",
		ambientGlowClass: "from-emerald-300/20 via-pink-300/12 to-transparent",
		eqGradientClass: "from-emerald-300 via-teal-300 to-pink-300",
		particleColors: [
			"bg-emerald-200",
			"bg-pink-200",
			"bg-yellow-200",
			"bg-white"
		],
		accentHex: "#34D399"
	}
];
var VALID_PARTY_BACKGROUND_THEMES = new Set(PARTY_BACKGROUND_CATALOG.map((item) => item.id));
function isValidPartyBackgroundTheme(value) {
	return typeof value === "string" && VALID_PARTY_BACKGROUND_THEMES.has(value);
}
var FLOATING_PARTICLES = [
	{
		top: "16%",
		left: "12%",
		size: "w-1 h-1",
		dur: "4.4s"
	},
	{
		top: "24%",
		left: "84%",
		size: "w-1.5 h-1.5",
		dur: "5.4s"
	},
	{
		top: "38%",
		left: "9%",
		size: "w-1 h-1",
		dur: "3.9s"
	},
	{
		top: "44%",
		left: "91%",
		size: "w-1.5 h-1.5",
		dur: "6.2s"
	},
	{
		top: "58%",
		left: "16%",
		size: "w-1 h-1",
		dur: "4.8s"
	},
	{
		top: "67%",
		left: "82%",
		size: "w-1 h-1",
		dur: "5.6s"
	}
];
var PartyRoomAtmosphere = ({ isMusicPlaying = true, theme = DEFAULT_PARTY_BACKGROUND_THEME, customBackgroundUrl }) => {
	const [customImageError, setCustomImageError] = (0, import_react.useState)(false);
	const [themeImageError, setThemeImageError] = (0, import_react.useState)(false);
	const { tier: networkTier } = useSmartNetworkMode();
	const isLightMode = networkTier === "weak_4g" || networkTier === "very_weak" || networkTier === "offline";
	const activeConfig = PARTY_BACKGROUND_CATALOG.find((item) => item.id === theme) || PARTY_BACKGROUND_CATALOG[0];
	const trimmedCustomUrl = typeof customBackgroundUrl === "string" ? customBackgroundUrl.trim() : "";
	const isCustomActive = Boolean(trimmedCustomUrl) && !customImageError;
	const resolvedImageSrc = isCustomActive ? trimmedCustomUrl : activeConfig.imageUrl;
	(0, import_react.useEffect)(() => {
		setCustomImageError(false);
	}, [trimmedCustomUrl]);
	(0, import_react.useEffect)(() => {
		setThemeImageError(false);
	}, [theme, activeConfig.imageUrl]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-keep-dark": "true",
		className: "absolute inset-0 pointer-events-none overflow-hidden z-0 select-none bg-[#070311]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 bg-gradient-to-b ${activeConfig.fallbackGradient} transition-colors duration-700` }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 overflow-hidden",
				children: [
					resolvedImageSrc && !(isCustomActive ? customImageError : themeImageError) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: resolvedImageSrc,
						alt: isCustomActive ? "Custom Party Room Background" : activeConfig.name,
						decoding: "async",
						fetchPriority: "high",
						referrerPolicy: "no-referrer",
						onError: () => {
							if (isCustomActive) setCustomImageError(true);
							else setThemeImageError(true);
						},
						className: `absolute inset-0 w-full h-full object-cover transition-all duration-700 ${isCustomActive ? "brightness-[0.88] contrast-[1.04]" : activeConfig.imageClass}`
					}, `${isCustomActive ? "custom" : activeConfig.id}-${resolvedImageSrc.slice(0, 80)}`),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 bg-gradient-to-b ${isCustomActive ? "from-black/35 via-black/15 to-black/80" : activeConfig.overlayGradient} transition-all duration-700` }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/70 via-black/25 to-transparent" })
				]
			}),
			!isLightMode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-72 bg-gradient-to-b ${activeConfig.ambientGlowClass} blur-3xl opacity-75 transition-all duration-700` }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute top-14 left-1/2 -translate-x-1/2 w-64 h-14 flex items-end justify-between px-6 opacity-25",
				children: [
					24,
					45,
					68,
					92,
					54,
					78,
					36,
					85,
					96,
					62,
					48,
					88,
					70,
					52,
					34,
					65,
					82,
					40
				].map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `w-1 rounded-full bg-gradient-to-t ${activeConfig.eqGradientClass}`,
					style: {
						height: isMusicPlaying ? `${h}%` : "18%",
						animation: isMusicPlaying && !isLightMode ? `bounce ${.65 + i % 5 * .15}s infinite alternate ease-in-out` : "none",
						animationDelay: `${(i * .08).toFixed(2)}s`
					}
				}, i))
			}),
			!isLightMode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0",
				children: FLOATING_PARTICLES.map((pt, i) => {
					const colorClass = activeConfig.particleColors[i % activeConfig.particleColors.length];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `absolute rounded-full ${pt.size} ${colorClass} shadow-[0_0_8px_currentColor] animate-float-heart opacity-55`,
						style: {
							top: pt.top,
							left: pt.left,
							animationDuration: pt.dur,
							animationDelay: `${i * .45}s`
						}
					}, i);
				})
			})
		]
	});
};
// src/services/deviceResourceCache.ts
/**
* TikTok-Style Automatic On-Device Feature & Asset Cache Installer.
*
* Right after app install/launch (Play Store APK or Web/PWA), silently installs heavy
* feature assets (Party Room WebP backgrounds, brand/level packs, UI assets) into
* persistent Device Cache Storage (`window.caches`) using idle/background scheduling.
*
* - Never blocks UI rendering, screen navigation, or Agora Party Voice.
* - Requests persistent storage (`navigator.storage.persist()`) so Android WebView / Chrome
*   retains installed feature packs across restarts without re-downloading.
* - Automatically resumes whenever the device reconnects online.
*/
var FEATURE_PACK_CACHE_NAME = "alphamate-feature-packs-v1";
var FEATURE_PACK_VERSION_KEY = "alphamate_feature_pack_installed_v1";
var CURRENT_FEATURE_PACK_VERSION = "1.5.1-webp";
var CORE_FEATURE_ASSET_URLS = [
	"/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
	"/assets/aistudio/file_000000001ae482118972b47ae5eb383f_cf872efe.png",
	"/alpha-mate-logo-emblem.webp",
	"/alpha-mate-logo-full.webp"
];
var featureInstallInFlight = false;
var onlineResumeBound = false;
var persistentStorageRequested = false;
/**
* Asks the OS/browser to mark app storage as persistent so cached gifts and feature packs
* are not evicted under normal cache pressure (just like native app feature storage).
*/
async function requestPersistentDeviceStorage() {
	if (persistentStorageRequested) return true;
	persistentStorageRequested = true;
	try {
		if (typeof navigator !== "undefined" && navigator.storage?.persist) {
			if (await navigator.storage.persisted?.().catch(() => false)) return true;
			return await navigator.storage.persist().catch(() => false);
		}
	} catch {}
	return false;
}
function getAllFeaturePackUrls() {
	const urls = /* @__PURE__ */ new Set();
	CORE_FEATURE_ASSET_URLS.forEach((u) => urls.add(u));
	for (const bg of PARTY_BACKGROUND_CATALOG) if (bg?.imageUrl) urls.add(bg.imageUrl);
	return Array.from(urls);
}
function scheduleIdleYield(delayMs) {
	return new Promise((resolve) => {
		if (typeof window !== "undefined" && typeof window.requestIdleCallback === "function") window.setTimeout(() => {
			window.requestIdleCallback(() => resolve(), { timeout: 600 });
		}, delayMs);
		else window.setTimeout(resolve, delayMs);
	});
}
/**
* Silently installs all heavy app feature packs (party themes + core media) into
* persistent Device Cache Storage in the background after app install/boot.
* On native Android/iOS APK, bundled `/assets/...` files are ALREADY on local flash storage,
* so we only cache them in Cache Storage on Web/PWA (or remote URLs if any) to avoid duplicating APK flash.
*/
async function installAppFeaturePacksInBackground() {
	if (typeof window === "undefined" || featureInstallInFlight) return;
	requestPersistentDeviceStorage();
	if (Capacitor.isNativePlatform()) {
		try {
			window.localStorage.setItem(FEATURE_PACK_VERSION_KEY, CURRENT_FEATURE_PACK_VERSION);
		} catch {}
		return;
	}
	if (typeof caches === "undefined") return;
	try {
		if (window.localStorage.getItem(FEATURE_PACK_VERSION_KEY) === CURRENT_FEATURE_PACK_VERSION) return;
	} catch {}
	if (!onlineResumeBound) {
		onlineResumeBound = true;
		window.addEventListener("online", () => {
			installAppFeaturePacksInBackground();
		});
	}
	if (typeof navigator !== "undefined" && navigator.onLine === false) return;
	featureInstallInFlight = true;
	try {
		const cache = await caches.open(FEATURE_PACK_CACHE_NAME);
		const urls = getAllFeaturePackUrls();
		const missing = [];
		for (const url of urls) if (!await cache.match(url).catch(() => void 0)) missing.push(url);
		if (missing.length === 0) {
			try {
				window.localStorage.setItem(FEATURE_PACK_VERSION_KEY, CURRENT_FEATURE_PACK_VERSION);
			} catch {}
			return;
		}
		let allSucceeded = true;
		const queue = [...missing];
		const runWorker = async () => {
			while (queue.length > 0) {
				if (typeof navigator !== "undefined" && navigator.onLine === false) {
					allSucceeded = false;
					break;
				}
				const url = queue.shift();
				if (!url) break;
				try {
					const res = await fetch(url, { credentials: "omit" });
					if (res.ok) await cache.put(url, res.clone());
					else allSucceeded = false;
				} catch {
					allSucceeded = false;
				}
				const tier = smartNetworkService.getTier();
				await scheduleIdleYield(tier === "fast" ? 60 : tier === "normal_4g" ? 180 : 500);
			}
		};
		const concurrency = smartNetworkService.getTier() === "fast" ? 2 : 1;
		await Promise.all(Array.from({ length: concurrency }, () => runWorker()));
		if (allSucceeded) try {
			window.localStorage.setItem(FEATURE_PACK_VERSION_KEY, CURRENT_FEATURE_PACK_VERSION);
		} catch {}
	} catch {} finally {
		featureInstallInFlight = false;
	}
}
// src/services/giftMediaCache.ts
var giftMediaCache_exports = /* @__PURE__ */ __exportAll({ downloadGiftToLocalCache: () => downloadGiftToLocalCache });
/**
* Persistent On-Device Gift Media Cache (Device Cache Storage API + IndexedDB + In-Memory Blob URL Registry).
*
* Automatically installs all gift animations (WebM, SVGA, MP4, MOV, GIF, SVG), thumbnails,
* and SFX into persistent app device storage in the background (TikTok-style resource installation).
* When a user taps Send, cached gifts resolve synchronously (<1ms) from memory/device storage
* with zero network wait and zero manual download prompts.
*/
var DB_NAME = "alphamate_gift_media_cache_v1";
var STORE_NAME = "media_blobs";
var DB_VERSION = 1;
var GIFT_CACHE_STORAGE_NAME = "alphamate-gift-storage-v2";
function toCacheStorageKey(rawUrl) {
	if (/^https?:\/\//i.test(rawUrl)) return rawUrl;
	const origin = typeof window !== "undefined" && window.location?.origin ? window.location.origin : "https://alphamate.local";
	if (rawUrl.startsWith("/")) return `${origin}${rawUrl}`;
	return `${origin}/__gift_cache__/${encodeURIComponent(rawUrl)}`;
}
async function openGiftCacheStorage() {
	if (typeof caches === "undefined") return null;
	try {
		return await caches.open(GIFT_CACHE_STORAGE_NAME);
	} catch {
		return null;
	}
}
async function readBlobFromCacheStorage(url) {
	const cache = await openGiftCacheStorage();
	if (!cache) return null;
	try {
		const match = await cache.match(toCacheStorageKey(url));
		if (!match || !match.ok) return null;
		const contentType = match.headers.get("content-type") || "application/octet-stream";
		if (isInvalidMediaMimeType(contentType)) return null;
		const blob = await match.blob();
		if (!blob || blob.size <= 0 || isInvalidMediaMimeType(blob.type)) return null;
		return {
			blob,
			mimeType: blob.type || contentType
		};
	} catch {
		return null;
	}
}
async function writeBlobToCacheStorage(url, blob, mimeType) {
	const cache = await openGiftCacheStorage();
	if (!cache || !blob || blob.size <= 0) return;
	try {
		const headers = new Headers({
			"Content-Type": mimeType || blob.type || "application/octet-stream",
			"X-Gift-Source-Url": encodeURIComponent(url)
		});
		const response = new Response(blob, {
			status: 200,
			headers
		});
		await cache.put(toCacheStorageKey(url), response);
	} catch {}
}
async function deleteFromCacheStorage(url) {
	const cache = await openGiftCacheStorage();
	if (!cache) return;
	try {
		await cache.delete(toCacheStorageKey(url));
	} catch {}
}
var GIFT_VERSION_STORAGE_KEY = "alphamate_gift_asset_versions_v1";
var memoryObjectUrls = /* @__PURE__ */ new Map();
var cachedUrls = /* @__PURE__ */ new Set();
var downloadingUrls = /* @__PURE__ */ new Set();
var failedUrls = /* @__PURE__ */ new Set();
var sizeByUrl = /* @__PURE__ */ new Map();
var inflightDownloads = /* @__PURE__ */ new Map();
var listeners = /* @__PURE__ */ new Set();
var retryAttemptsByUrl = /* @__PURE__ */ new Map();
var pendingRetryGifts = /* @__PURE__ */ new Map();
var onlineRetryListenerBound = false;
var adminSyncInFlight = false;
var queuedAdminSyncGifts = null;
var dbPromise = null;
var indexHydrated = false;
var indexHydratePromise = null;
var notifyScheduled = false;
function notifyListeners() {
	if (notifyScheduled) return;
	notifyScheduled = true;
	const flush = () => {
		notifyScheduled = false;
		listeners.forEach((cb) => {
			try {
				cb();
			} catch {}
		});
	};
	if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") window.requestAnimationFrame(flush);
	else setTimeout(flush, 16);
}
function isBundledLocalAssetUrl(url) {
	return /^\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\//i.test(url.trim());
}
function isInvalidMediaMimeType(mimeType) {
	const clean = String(mimeType || "").toLowerCase().trim();
	if (!clean) return false;
	return clean.startsWith("text/html") || clean.startsWith("text/plain") || clean.startsWith("application/json") || clean.startsWith("application/xhtml");
}
function isCacheableDataUri(url) {
	const lower = url.toLowerCase();
	return lower.startsWith("data:video/") || lower.startsWith("data:audio/") || lower.startsWith("data:image/gif") || lower.startsWith("data:image/png") || lower.startsWith("data:image/webp") || lower.startsWith("data:image/svg+xml") || lower.startsWith("data:application/");
}
/**
* Verifies blob integrity via magic bytes & header inspection before saving to IndexedDB.
* Rejects empty files, HTML error pages, and JSON API error bodies disguised as media.
*/
async function verifyMediaBlobIntegrity(blob, declaredMime) {
	if (!blob || blob.size <= 0) return false;
	if (isInvalidMediaMimeType(declaredMime) || isInvalidMediaMimeType(blob.type)) return false;
	try {
		const buf = await blob.slice(0, Math.min(64, blob.size)).arrayBuffer();
		const bytes = new Uint8Array(buf);
		if (bytes.length === 0) return false;
		const lowerHead = new TextDecoder("utf-8", { fatal: false }).decode(bytes).trimStart().toLowerCase();
		if (lowerHead.startsWith("<!doctype") || lowerHead.startsWith("<html") || lowerHead.startsWith("<head") || lowerHead.startsWith("<body")) return false;
		if (lowerHead.startsWith("{") && !lowerHead.includes("\"v\"") && !lowerHead.includes("\"layers\"")) return false;
		const isPng = bytes.length >= 4 && bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71;
		const isJpeg = bytes.length >= 3 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
		const isGif = bytes.length >= 4 && bytes[0] === 71 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 56;
		const isRiff = bytes.length >= 4 && bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70;
		const isWebm = bytes.length >= 4 && bytes[0] === 26 && bytes[1] === 69 && bytes[2] === 223 && bytes[3] === 163;
		const isIsoBmff = bytes.length >= 8 && bytes[4] === 102 && bytes[5] === 116 && bytes[6] === 121 && bytes[7] === 112;
		const isZlibOrZip = bytes.length >= 2 && bytes[0] === 120 && (bytes[1] === 156 || bytes[1] === 218 || bytes[1] === 1) || bytes.length >= 4 && bytes[0] === 80 && bytes[1] === 75 && bytes[2] === 3 && bytes[3] === 4;
		const isMp3 = bytes.length >= 3 && bytes[0] === 73 && bytes[1] === 68 && bytes[2] === 51 || bytes.length >= 2 && bytes[0] === 255 && (bytes[1] & 224) === 224;
		const isOgg = bytes.length >= 4 && bytes[0] === 79 && bytes[1] === 103 && bytes[2] === 103 && bytes[3] === 83;
		const isSvg = lowerHead.startsWith("<svg") || lowerHead.startsWith("<?xml");
		const isLottie = lowerHead.startsWith("{") && (lowerHead.includes("\"v\"") || lowerHead.includes("\"layers\""));
		if (isPng || isJpeg || isGif || isRiff || isWebm || isIsoBmff || isZlibOrZip || isMp3 || isOgg || isSvg || isLottie) return true;
		const mime = String(declaredMime || blob.type || "").toLowerCase();
		return mime.startsWith("video/") || mime.startsWith("audio/") || mime.startsWith("image/") || mime === "application/octet-stream" || mime.includes("svga");
	} catch {
		return blob.size > 0;
	}
}
async function deleteRecordFromDb(url) {
	const existingObj = memoryObjectUrls.get(url);
	if (existingObj) {
		try {
			URL.revokeObjectURL(existingObj);
		} catch {}
		memoryObjectUrls.delete(url);
	}
	cachedUrls.delete(url);
	sizeByUrl.delete(url);
	failedUrls.delete(url);
	deleteFromCacheStorage(url);
	const db = await openCacheDb();
	if (!db) return;
	await new Promise((resolve) => {
		try {
			const tx = db.transaction(STORE_NAME, "readwrite");
			tx.objectStore(STORE_NAME).delete(url);
			tx.oncomplete = () => resolve();
			tx.onerror = () => resolve();
		} catch {
			resolve();
		}
	});
}
function loadGiftVersionRegistry() {
	if (typeof window === "undefined") return {};
	try {
		const raw = window.localStorage.getItem(GIFT_VERSION_STORAGE_KEY);
		if (!raw) return {};
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}
function saveGiftVersionRegistry(reg) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(GIFT_VERSION_STORAGE_KEY, JSON.stringify(reg));
	} catch {}
}
function isCacheableUrl(url) {
	if (!url || typeof url !== "string") return false;
	const trimmed = normalizeDeployedAssetRuntimeUrl(url.trim());
	if (!trimmed) return false;
	if (trimmed.startsWith("blob:")) return false;
	if (isFirestoreGiftAssetUrl(trimmed)) return true;
	if (trimmed.startsWith("data:")) return isCacheableDataUri(trimmed);
	if (Capacitor.isNativePlatform() && isBundledLocalAssetUrl(trimmed)) return false;
	return trimmed.startsWith("https://") || trimmed.startsWith("http://") || trimmed.startsWith("/");
}
function openCacheDb() {
	if (typeof indexedDB === "undefined") return Promise.resolve(null);
	if (dbPromise) return dbPromise;
	dbPromise = new Promise((resolve) => {
		try {
			const request = indexedDB.open(DB_NAME, DB_VERSION);
			request.onupgradeneeded = () => {
				const db = request.result;
				if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME, { keyPath: "url" });
			};
			request.onsuccess = () => resolve(request.result);
			request.onerror = () => resolve(null);
			request.onblocked = () => resolve(null);
		} catch {
			resolve(null);
		}
	});
	return dbPromise;
}
/**
* Detects constrained/weak mobile networks via SmartNetworkService (real RTT,
* measured throughput, Agora/WebRTC quality, Save-Data, and offline state)
* so background pre-warming yields to live voice/video streams.
*/
function isWeakNetworkConnection() {
	const tier = smartNetworkService.getTier();
	return tier === "weak_4g" || tier === "very_weak" || tier === "offline";
}
/**
* Hydrates the in-memory index AND instant local Blob ObjectURLs from IndexedDB once on boot.
* Because ObjectURLs are populated directly from IndexedDB, subsequent app launches play
* cached gift animations in <10ms with ZERO network traffic — even on 2G/offline connections.
*/
async function hydrateGiftMediaCacheIndex() {
	if (indexHydrated) return;
	if (indexHydratePromise) return indexHydratePromise;
	requestPersistentDeviceStorage();
	indexHydratePromise = (async () => {
		const db = await openCacheDb();
		if (db) await new Promise((resolve) => {
			try {
				const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).openCursor();
				req.onsuccess = () => {
					const cursor = req.result;
					if (cursor) {
						const rec = cursor.value;
						if (rec?.url && rec?.blob instanceof Blob && rec.blob.size > 0 && !isInvalidMediaMimeType(rec.mimeType) && !isInvalidMediaMimeType(rec.blob.type)) {
							cachedUrls.add(rec.url);
							sizeByUrl.set(rec.url, rec.sizeBytes || rec.blob.size);
							if (!memoryObjectUrls.has(rec.url)) try {
								memoryObjectUrls.set(rec.url, URL.createObjectURL(rec.blob));
							} catch {}
						}
						cursor.continue();
					} else resolve();
				};
				req.onerror = () => resolve();
			} catch {
				resolve();
			}
		});
		try {
			const cache = await openGiftCacheStorage();
			if (cache) {
				const keys = await cache.keys();
				for (const req of keys) {
					const res = await cache.match(req).catch(() => void 0);
					if (!res || !res.ok) continue;
					const rawHeaderUrl = res.headers.get("X-Gift-Source-Url");
					const sourceUrl = rawHeaderUrl ? decodeURIComponent(rawHeaderUrl) : req.url;
					if (!sourceUrl || memoryObjectUrls.has(sourceUrl)) {
						if (sourceUrl) cachedUrls.add(sourceUrl);
						continue;
					}
					const blob = await res.blob().catch(() => null);
					if (blob && blob.size > 0 && !isInvalidMediaMimeType(blob.type)) {
						cachedUrls.add(sourceUrl);
						sizeByUrl.set(sourceUrl, blob.size);
						try {
							memoryObjectUrls.set(sourceUrl, URL.createObjectURL(blob));
						} catch {}
					}
				}
			}
		} catch {}
		indexHydrated = true;
		notifyListeners();
	})();
	return indexHydratePromise;
}
async function readRecordFromDb(url) {
	const db = await openCacheDb();
	if (!db) return null;
	return new Promise((resolve) => {
		try {
			const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(url);
			req.onsuccess = () => {
				const rec = req.result;
				if (rec && rec.blob instanceof Blob && rec.blob.size > 0 && !isInvalidMediaMimeType(rec.mimeType) && !isInvalidMediaMimeType(rec.blob.type)) resolve(rec);
				else resolve(null);
			};
			req.onerror = () => resolve(null);
		} catch {
			resolve(null);
		}
	});
}
async function writeRecordToDb(record) {
	const db = await openCacheDb();
	if (!db) return;
	await new Promise((resolve) => {
		try {
			const tx = db.transaction(STORE_NAME, "readwrite");
			tx.objectStore(STORE_NAME).put(record);
			tx.oncomplete = () => resolve();
			tx.onerror = () => resolve();
		} catch {
			resolve();
		}
	});
}
/**
* Synchronous fast-path lookup for an already-loaded local Blob URL.
*/
function getCachedGiftMediaUrlSync(remoteUrl) {
	if (!remoteUrl) return null;
	const normalized = normalizeDeployedAssetRuntimeUrl(remoteUrl);
	return memoryObjectUrls.get(normalized) || memoryObjectUrls.get(remoteUrl) || null;
}
/**
* Resolves a gift media URL to an instant local Blob URL if stored in IndexedDB.
* If not yet cached locally, triggers a background download (when `autoCache` is true)
* so the next play is 100% instant and never hits the network.
*/
async function resolveCachedGiftMediaUrl(rawRemoteUrl, options) {
	const remoteUrl = normalizeDeployedAssetRuntimeUrl(rawRemoteUrl);
	if (!isCacheableUrl(remoteUrl)) return {
		playableUrl: remoteUrl,
		fromCache: false
	};
	const existingMem = memoryObjectUrls.get(remoteUrl);
	if (existingMem) return {
		playableUrl: existingMem,
		fromCache: true
	};
	const record = await readRecordFromDb(remoteUrl);
	if (record?.blob) {
		const objectUrl = URL.createObjectURL(record.blob);
		memoryObjectUrls.set(remoteUrl, objectUrl);
		cachedUrls.add(remoteUrl);
		sizeByUrl.set(remoteUrl, record.sizeBytes || record.blob.size);
		notifyListeners();
		return {
			playableUrl: objectUrl,
			fromCache: true
		};
	}
	const cacheHit = await readBlobFromCacheStorage(remoteUrl);
	if (cacheHit?.blob) {
		const objectUrl = URL.createObjectURL(cacheHit.blob);
		memoryObjectUrls.set(remoteUrl, objectUrl);
		cachedUrls.add(remoteUrl);
		sizeByUrl.set(remoteUrl, cacheHit.blob.size);
		notifyListeners();
		return {
			playableUrl: objectUrl,
			fromCache: true
		};
	}
	if (isFirestoreGiftAssetUrl(remoteUrl) && options?.awaitVirtualAsset !== false) {
		const materialized = await downloadMediaUrlToCache(remoteUrl, options?.giftId || "gift");
		if (materialized) return {
			playableUrl: materialized,
			fromCache: true
		};
		return {
			playableUrl: "",
			fromCache: false
		};
	}
	if (options?.autoCache !== false) downloadMediaUrlToCache(remoteUrl, options?.giftId || "gift");
	return {
		playableUrl: remoteUrl,
		fromCache: false
	};
}
async function fetchRemoteMediaBlobWithFallbacks(remoteUrl) {
	const maxAttempts = 2;
	for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
		const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
		const timeoutHandle = controller ? setTimeout(() => controller.abort(), 28e3) : null;
		try {
			const response = await fetch(remoteUrl, {
				mode: "cors",
				credentials: "omit",
				signal: controller?.signal
			}).catch(() => fetch(remoteUrl, { signal: controller?.signal }));
			if (response.ok) {
				const headerContentType = response.headers.get("content-type") || "";
				if (isInvalidMediaMimeType(headerContentType)) break;
				const downloaded = await response.blob();
				const resolvedMime = downloaded?.type || headerContentType || "application/octet-stream";
				if (downloaded && downloaded.size > 0 && !isInvalidMediaMimeType(resolvedMime)) return {
					blob: downloaded,
					contentType: resolvedMime
				};
			}
		} catch {} finally {
			if (timeoutHandle) clearTimeout(timeoutHandle);
		}
		if (/^https:\/\//i.test(remoteUrl)) {
			if (Capacitor.isNativePlatform()) try {
				const nativeRes = await CapacitorHttp.get({
					url: remoteUrl,
					responseType: "blob"
				});
				if (nativeRes.status >= 200 && nativeRes.status < 300 && nativeRes.data) {
					const ct = nativeRes.headers?.["content-type"] || nativeRes.headers?.["Content-Type"] || "application/octet-stream";
					if (!isInvalidMediaMimeType(ct)) {
						if (typeof nativeRes.data === "string" && nativeRes.data.length > 0) {
							const bytes = decodeBase64ToUint8Array(nativeRes.data);
							if (bytes.byteLength > 0) {
								const sniffedMime = sniffMimeTypeFromBytes(bytes, ct);
								const copy = new Uint8Array(bytes.byteLength);
								copy.set(bytes);
								return {
									blob: new Blob([copy.buffer], { type: sniffedMime }),
									contentType: sniffedMime
								};
							}
						} else if (nativeRes.data instanceof Blob && nativeRes.data.size > 0) return {
							blob: nativeRes.data,
							contentType: nativeRes.data.type || ct
						};
					}
				}
			} catch {}
			else try {
				const proxyController = typeof AbortController !== "undefined" ? new AbortController() : null;
				const proxyTimeout = proxyController ? setTimeout(() => proxyController.abort(), 28e3) : null;
				try {
					const proxyUrl = `/api/gifts/media-proxy?url=${encodeURIComponent(remoteUrl)}`;
					const proxyRes = await fetch(proxyUrl, {
						credentials: "omit",
						signal: proxyController?.signal
					});
					if (proxyRes.ok) {
						const headerCt = proxyRes.headers.get("content-type") || "";
						if (!isInvalidMediaMimeType(headerCt)) {
							const downloaded = await proxyRes.blob();
							const resolvedMime = downloaded?.type || headerCt || "application/octet-stream";
							if (downloaded && downloaded.size > 0 && !isInvalidMediaMimeType(resolvedMime)) return {
								blob: downloaded,
								contentType: resolvedMime
							};
						}
					}
				} finally {
					if (proxyTimeout) clearTimeout(proxyTimeout);
				}
			} catch {}
		}
		if (attempt < maxAttempts) await new Promise((r) => setTimeout(r, 700 * attempt));
	}
	return null;
}
/**
* Downloads a single remote media URL, Firestore `gift_media_assets` chunked asset, or data URI
* into persistent IndexedDB cache and returns its local Blob ObjectURL.
*/
async function downloadMediaUrlToCache(rawRemoteUrl, giftId = "gift") {
	const remoteUrl = normalizeDeployedAssetRuntimeUrl(rawRemoteUrl);
	if (!isCacheableUrl(remoteUrl)) return null;
	const existingMem = memoryObjectUrls.get(remoteUrl);
	if (existingMem) return existingMem;
	const existingInflight = inflightDownloads.get(remoteUrl);
	if (existingInflight) return existingInflight;
	const task = (async () => {
		try {
			const existingDb = await readRecordFromDb(remoteUrl);
			if (existingDb?.blob) {
				const objUrl = URL.createObjectURL(existingDb.blob);
				memoryObjectUrls.set(remoteUrl, objUrl);
				cachedUrls.add(remoteUrl);
				sizeByUrl.set(remoteUrl, existingDb.sizeBytes || existingDb.blob.size);
				writeBlobToCacheStorage(remoteUrl, existingDb.blob, existingDb.mimeType);
				notifyListeners();
				return objUrl;
			}
			const existingCache = await readBlobFromCacheStorage(remoteUrl);
			if (existingCache?.blob) {
				const objUrl = URL.createObjectURL(existingCache.blob);
				memoryObjectUrls.set(remoteUrl, objUrl);
				cachedUrls.add(remoteUrl);
				sizeByUrl.set(remoteUrl, existingCache.blob.size);
				notifyListeners();
				return objUrl;
			}
			downloadingUrls.add(remoteUrl);
			notifyListeners();
			let blob = null;
			let contentType = "application/octet-stream";
			const firestoreAssetId = parseFirestoreGiftAssetId(remoteUrl);
			if (firestoreAssetId) {
				const loaded = await loadFirestoreGiftMediaAsset(firestoreAssetId);
				if (loaded?.blob && loaded.blob.size > 0 && !isInvalidMediaMimeType(loaded.mimeType)) {
					blob = loaded.blob;
					contentType = loaded.mimeType || loaded.blob.type || "application/octet-stream";
				} else if (loaded?.remoteUrl) {
					const fetched = await fetchRemoteMediaBlobWithFallbacks(loaded.remoteUrl);
					if (fetched) {
						blob = fetched.blob;
						contentType = fetched.contentType;
					}
				}
			} else if (remoteUrl.startsWith("data:")) {
				const decoded = dataUriToBlob(remoteUrl);
				if (decoded && decoded.blob.size > 0 && !isInvalidMediaMimeType(decoded.mimeType)) {
					blob = decoded.blob;
					contentType = decoded.mimeType;
				}
			} else {
				const fetched = await fetchRemoteMediaBlobWithFallbacks(remoteUrl);
				if (fetched) {
					blob = fetched.blob;
					contentType = fetched.contentType;
				}
			}
			if (!blob || blob.size === 0) {
				failedUrls.add(remoteUrl);
				return null;
			}
			if (!await verifyMediaBlobIntegrity(blob, contentType)) {
				failedUrls.add(remoteUrl);
				return null;
			}
			const record = {
				url: remoteUrl,
				giftId,
				blob,
				mimeType: contentType,
				sizeBytes: blob.size,
				updatedAtMs: Date.now()
			};
			await Promise.all([writeRecordToDb(record), writeBlobToCacheStorage(remoteUrl, blob, contentType)]);
			const objectUrl = URL.createObjectURL(blob);
			memoryObjectUrls.set(remoteUrl, objectUrl);
			cachedUrls.add(remoteUrl);
			failedUrls.delete(remoteUrl);
			retryAttemptsByUrl.delete(remoteUrl);
			sizeByUrl.set(remoteUrl, blob.size);
			return objectUrl;
		} catch {
			failedUrls.add(remoteUrl);
			return null;
		} finally {
			downloadingUrls.delete(remoteUrl);
			inflightDownloads.delete(remoteUrl);
			notifyListeners();
		}
	})();
	inflightDownloads.set(remoteUrl, task);
	return task;
}
/**
* Extracts the primary animation URL for a Gift (if it has one).
*/
function getGiftPrimaryAnimationUrl(gift) {
	const cfg = gift.advancedConfig;
	if (!cfg) return "";
	if (cfg.optimizedFileUrl && cfg.conversionStatus === "completed") return normalizeDeployedAssetRuntimeUrl(cfg.optimizedFileUrl);
	const fallbackAsset = cfg.animationAssetId ? toFirestoreGiftAssetUrl(cfg.animationAssetId) : "";
	return normalizeDeployedAssetRuntimeUrl(cfg.animationUrl || cfg.optimizedFileUrl || cfg.originalFileUrl || fallbackAsset || "");
}
function getGiftSoundAssetUrl(gift) {
	return normalizeDeployedAssetRuntimeUrl(gift.soundUrl || gift.advancedConfig?.soundUrl || (gift.advancedConfig?.soundAssetId ? toFirestoreGiftAssetUrl(gift.advancedConfig.soundAssetId) : "") || "");
}
function getGiftThumbnailAssetUrl(gift) {
	return normalizeDeployedAssetRuntimeUrl(gift.thumbnailUrl || gift.advancedConfig?.thumbnailUrl || gift.advancedConfig?.previewImageUrl || (gift.advancedConfig?.thumbnailAssetId ? toFirestoreGiftAssetUrl(gift.advancedConfig.thumbnailAssetId) : "") || "");
}
function computeGiftAssetVersion(gift) {
	const anim = getGiftPrimaryAnimationUrl(gift);
	const thumb = getGiftThumbnailAssetUrl(gift);
	const sound = getGiftSoundAssetUrl(gift);
	return `${String(gift.advancedConfig?.updatedAt || "")}|${anim}|${thumb}|${sound}`;
}
/**
* Downloads a gift's animation asset, PNG/Firestore thumbnail, and optional SFX audio into local IndexedDB cache.
*/
async function downloadGiftToLocalCache(gift) {
	const animUrl = getGiftPrimaryAnimationUrl(gift);
	const thumbUrl = getGiftThumbnailAssetUrl(gift);
	const soundUrl = getGiftSoundAssetUrl(gift);
	const tasks = [];
	if (isCacheableUrl(animUrl)) tasks.push(downloadMediaUrlToCache(animUrl, gift.id));
	if (isCacheableUrl(thumbUrl) && thumbUrl !== animUrl) tasks.push(downloadMediaUrlToCache(thumbUrl, `${gift.id}_thumb`));
	if (isCacheableUrl(soundUrl) && soundUrl !== animUrl) tasks.push(downloadMediaUrlToCache(soundUrl, `${gift.id}_sfx`));
	if (tasks.length === 0) return Capacitor.isNativePlatform() && isBundledLocalAssetUrl(animUrl);
	const results = await Promise.all(tasks);
	return !isCacheableUrl(animUrl) || Boolean(results[0]);
}
/**
* Immediately warms a selected gift's animation, thumbnail, and SFX into in-memory Blob URLs
* the moment the user taps it in the Gift Box, so pressing Send launches frame 1 at 0ms.
*/
function warmGiftForInstantPlayback(gift) {
	if (!gift) return;
	const animUrl = getGiftPrimaryAnimationUrl(gift);
	const thumbUrl = getGiftThumbnailAssetUrl(gift);
	const soundUrl = getGiftSoundAssetUrl(gift);
	if (animUrl && isCacheableUrl(animUrl) && !memoryObjectUrls.has(animUrl)) resolveCachedGiftMediaUrl(animUrl, {
		giftId: gift.id,
		autoCache: true
	});
	if (thumbUrl && thumbUrl !== animUrl && isCacheableUrl(thumbUrl) && !memoryObjectUrls.has(thumbUrl)) resolveCachedGiftMediaUrl(thumbUrl, {
		giftId: `${gift.id}_thumb`,
		autoCache: true
	});
	if (soundUrl && soundUrl !== animUrl && isCacheableUrl(soundUrl) && !memoryObjectUrls.has(soundUrl)) resolveCachedGiftMediaUrl(soundUrl, {
		giftId: `${gift.id}_sfx`,
		autoCache: true
	});
}
function bindOnlineRetryListener() {
	if (onlineRetryListenerBound || typeof window === "undefined") return;
	onlineRetryListenerBound = true;
	window.addEventListener("online", () => {
		if (pendingRetryGifts.size === 0) return;
		const toRetry = Array.from(pendingRetryGifts.values());
		pendingRetryGifts.clear();
		syncAdminGiftsCache(toRetry);
	});
}
/**
* Automatically detects newly added or updated Admin gifts, invalidates stale cached versions,
* and downloads thumbnail + animation + sound assets into IndexedDB with controlled concurrency (2),
* exponential backoff retries, and automatic retry when network connectivity returns.
*/
async function syncAdminGiftsCache(gifts) {
	if (typeof window === "undefined" || !Array.isArray(gifts) || gifts.length === 0) return;
	bindOnlineRetryListener();
	if (adminSyncInFlight) {
		queuedAdminSyncGifts = gifts;
		return;
	}
	adminSyncInFlight = true;
	try {
		await hydrateGiftMediaCacheIndex();
		const versionRegistry = loadGiftVersionRegistry();
		let registryChanged = false;
		const candidatesToDownload = [];
		for (const gift of gifts) {
			if (!gift?.id) continue;
			const activeUrls = [
				getGiftPrimaryAnimationUrl(gift),
				getGiftThumbnailAssetUrl(gift),
				getGiftSoundAssetUrl(gift)
			].filter((u) => isCacheableUrl(u));
			if (activeUrls.length === 0) continue;
			const nextVersion = computeGiftAssetVersion(gift);
			const prevEntry = versionRegistry[gift.id];
			if (prevEntry && prevEntry.version !== nextVersion) {
				const activeSet = new Set(activeUrls);
				for (const oldUrl of prevEntry.urls || []) if (!activeSet.has(oldUrl)) await deleteRecordFromDb(oldUrl);
				for (const u of activeUrls) if (isFirestoreGiftAssetUrl(u) || u.includes("/api/gifts/")) await deleteRecordFromDb(u);
				versionRegistry[gift.id] = {
					version: nextVersion,
					urls: activeUrls
				};
				registryChanged = true;
			} else if (!prevEntry) {
				versionRegistry[gift.id] = {
					version: nextVersion,
					urls: activeUrls
				};
				registryChanged = true;
			}
			if (activeUrls.some((u) => !cachedUrls.has(u) && !memoryObjectUrls.has(u) && !downloadingUrls.has(u))) candidatesToDownload.push(gift);
		}
		if (registryChanged) {
			saveGiftVersionRegistry(versionRegistry);
			notifyListeners();
		}
		if (candidatesToDownload.length === 0) return;
		if (typeof navigator !== "undefined" && navigator.onLine === false) {
			candidatesToDownload.forEach((g) => pendingRetryGifts.set(g.id, g));
			return;
		}
		const queue = [...[...candidatesToDownload].sort((a, b) => {
			const aAnim = getGiftPrimaryAnimationUrl(a);
			const bAnim = getGiftPrimaryAnimationUrl(b);
			const aRemote = isBundledLocalAssetUrl(aAnim) ? 1 : 0;
			const bRemote = isBundledLocalAssetUrl(bAnim) ? 1 : 0;
			if (aRemote !== bRemote) return aRemote - bRemote;
			return (a.priority || 50) - (b.priority || 50);
		})];
		const worker = async () => {
			while (queue.length > 0) {
				if (typeof navigator !== "undefined" && navigator.onLine === false) {
					queue.forEach((g) => pendingRetryGifts.set(g.id, g));
					break;
				}
				const gift = queue.shift();
				if (!gift) break;
				if (!await downloadGiftToLocalCache(gift)) {
					const animUrl = getGiftPrimaryAnimationUrl(gift) || gift.id;
					const attempt = (retryAttemptsByUrl.get(animUrl) || 0) + 1;
					retryAttemptsByUrl.set(animUrl, attempt);
					pendingRetryGifts.set(gift.id, gift);
					if (attempt <= 3) {
						const backoffMs = Math.min(12e3, 1500 * Math.pow(2, attempt - 1));
						window.setTimeout(() => {
							if (typeof navigator !== "undefined" && navigator.onLine === false) return;
							downloadGiftToLocalCache(gift).then((retryOk) => {
								if (retryOk) pendingRetryGifts.delete(gift.id);
							});
						}, backoffMs);
					}
				} else pendingRetryGifts.delete(gift.id);
				const tier = smartNetworkService.getTier();
				const yieldMs = tier === "fast" ? 45 : tier === "normal_4g" ? 120 : 420;
				await new Promise((r) => setTimeout(r, yieldMs));
			}
		};
		const tier = smartNetworkService.getTier();
		const concurrency = tier === "fast" ? 3 : tier === "normal_4g" ? 2 : 1;
		await Promise.all(Array.from({ length: concurrency }, () => worker()));
	} finally {
		adminSyncInFlight = false;
		if (queuedAdminSyncGifts) {
			const nextBatch = queuedAdminSyncGifts;
			queuedAdminSyncGifts = null;
			syncAdminGiftsCache(nextBatch);
		}
	}
}
/**
* Saves an uncached gift animation to local IndexedDB AFTER playback finishes,
* avoiding bandwidth competition with active voice or streaming <video> elements.
* Skips silently on weak/offline connections to protect voice quality.
*/
function cacheMediaUrlAfterPlayback(remoteUrl, giftId) {
	if (!isCacheableUrl(remoteUrl)) return;
	if (typeof navigator !== "undefined" && navigator.onLine === false) return;
	if (cachedUrls.has(remoteUrl) || memoryObjectUrls.has(remoteUrl) || downloadingUrls.has(remoteUrl)) return;
	window.setTimeout(() => {
		if (typeof navigator !== "undefined" && navigator.onLine === false) return;
		downloadMediaUrlToCache(remoteUrl, giftId);
	}, 600);
}
function isGiftAnimationCached(gift) {
	const animUrl = getGiftPrimaryAnimationUrl(gift);
	if (!animUrl) return false;
	if (Capacitor.isNativePlatform() && isBundledLocalAssetUrl(animUrl)) return true;
	return cachedUrls.has(animUrl) || memoryObjectUrls.has(animUrl);
}
function getGiftMediaCacheSnapshot() {
	let totalBytes = 0;
	sizeByUrl.forEach((sz) => {
		totalBytes += sz;
	});
	return {
		cachedUrls: new Set(cachedUrls),
		downloadingUrls: new Set(downloadingUrls),
		failedUrls: new Set(failedUrls),
		sizeByUrl: new Map(sizeByUrl),
		totalBytes,
		ready: indexHydrated
	};
}
function subscribeGiftMediaCache(listener) {
	listeners.add(listener);
	hydrateGiftMediaCacheIndex();
	return () => {
		listeners.delete(listener);
	};
}
export { normalizeDeployedAssetRuntimeUrl as A, toFirestoreGiftAssetUrl as B, UPLOADED_TEST_WEBM_URL as C, deleteUnifiedGiftFromFirestore as D, convertAdminGiftToWebm as E, subscribeToUnifiedGiftCatalog as F, smartNetworkService as H, unifiedGiftToGift as I, uploadAdminGiftFile as L, resolveGiftWithOfficialCatalog as M, resolvePlayableGiftUrl as N, detectDeviceGiftCapabilities as O, saveUnifiedGiftToFirestore as P, validateGiftSendOnServer as R, SAMPLE_TRANSPARENT_SVG_URL as S, catalogGiftToAdvancedDraft as T, useSmartNetworkMode as U, ALPHA_MATE_10_ANIMATED_GIFTS as V, PARTY_BACKGROUND_CATALOG as _, getGiftMediaCacheSnapshot as a, ALPHA_MATE_TEST_GIFT_ID as b, hydrateGiftMediaCacheIndex as c, resolveCachedGiftMediaUrl as d, subscribeGiftMediaCache as f, DEFAULT_PARTY_BACKGROUND_THEME as g, installAppFeaturePacksInBackground as h, getCachedGiftMediaUrlSync as i, probeAdminLocalGiftFile as j, migrateLegacyGiftsToUnifiedCatalog as k, isGiftAnimationCached as l, warmGiftForInstantPlayback as m, downloadGiftToLocalCache as n, getGiftPrimaryAnimationUrl as o, syncAdminGiftsCache as p, downloadMediaUrlToCache as r, giftMediaCache_exports as s, cacheMediaUrlAfterPlayback as t, isWeakNetworkConnection as u, PartyRoomAtmosphere as v, advancedGiftConfigToGift as w, DEFAULT_ALPHA_MATE_TEST_GIFT_CONFIG as x, isValidPartyBackgroundTheme as y, isFirestoreGiftAssetUrl as z };
