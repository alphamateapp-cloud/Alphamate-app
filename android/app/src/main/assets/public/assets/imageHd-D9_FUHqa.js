import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react } from "./vendor-react-D5Zd01UL.js";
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
		liveVideoMaxBitrateKbps: 2200,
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
		liveVideoMaxBitrateKbps: 1400,
		liveVideoScaleDownBy: 1,
		liveVideoMaxFramerate: 30,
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
		liveVideoMaxBitrateKbps: 750,
		liveVideoScaleDownBy: 1,
		liveVideoMaxFramerate: 24,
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
		liveVideoMaxBitrateKbps: 320,
		liveVideoScaleDownBy: 1.5,
		liveVideoMaxFramerate: 18,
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
// src/utils/imageHd.ts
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
* Guaranteed offline/zero-network inline SVG avatar fallback so an avatar <img>
* can NEVER render a broken image icon or leak alt text over the DP circle.
*/
var FALLBACK_AVATAR_SVG_URI = "data:image/svg+xml;utf8," + encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#3b2667\"/><stop offset=\"100%\" stop-color=\"#141126\"/></linearGradient></defs><rect width=\"128\" height=\"128\" fill=\"url(#g)\"/><circle cx=\"64\" cy=\"48\" r=\"22\" fill=\"#c4b5fd\" opacity=\"0.9\"/><path d=\"M24 114c4-22 20-34 40-34s36 12 40 34\" fill=\"#c4b5fd\" opacity=\"0.9\"/></svg>");
function decodeBase64TailBytes(cleanBody, tailCharCount = 64) {
	if (typeof atob !== "function") return null;
	try {
		const startOffset = Math.max(0, cleanBody.length - tailCharCount);
		const alignedOffset = startOffset - startOffset % 4;
		const slice = cleanBody.slice(alignedOffset);
		if (!slice || slice.length % 4 === 1) return null;
		const padded = slice.length % 4 === 0 ? slice : slice + "=".repeat(4 - slice.length % 4);
		const bin = atob(padded);
		const out = new Uint8Array(bin.length);
		for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
		return out;
	} catch {
		return null;
	}
}
/**
* Validates that an image/avatar source string is usable and NOT a truncated/corrupted data URI.
*/
function isValidAvatarUrl(url) {
	if (typeof url !== "string") return false;
	const trimmed = url.trim();
	if (!trimmed) return false;
	if (trimmed.startsWith("data:")) {
		const commaIdx = trimmed.indexOf(",");
		if (commaIdx < 10) return false;
		const header = trimmed.slice(0, commaIdx).toLowerCase();
		if (!header.startsWith("data:image/")) return false;
		const body = trimmed.slice(commaIdx + 1).trim();
		if (body.length < 32) return false;
		if (header.includes(";base64")) {
			const cleanBody = body.replace(/\s+/g, "");
			if (cleanBody.length < 32 || cleanBody.length % 4 === 1) return false;
			if (!/^[A-Za-z0-9+/=]+$/.test(cleanBody)) return false;
			const isJpeg = header.includes("image/jpeg") || header.includes("image/jpg");
			const isPng = header.includes("image/png");
			const isWebp = header.includes("image/webp");
			if ((isJpeg || isPng || isWebp) && (trimmed.length === 512 || trimmed.length === 1024 || trimmed.length === 2048 || trimmed.length === 4096)) return false;
			if (isJpeg) {
				const tail = decodeBase64TailBytes(cleanBody, 64);
				if (!tail || tail.length < 2) return false;
				let hasEoi = false;
				for (let i = tail.length - 2; i >= 0; i -= 1) if (tail[i] === 255 && tail[i + 1] === 217) {
					hasEoi = true;
					break;
				}
				if (!hasEoi) return false;
			}
			if (isPng) {
				const tail = decodeBase64TailBytes(cleanBody, 64);
				if (!tail || tail.length < 8) return false;
				let hasIend = false;
				for (let i = tail.length - 4; i >= 0; i -= 1) if (tail[i] === 73 && tail[i + 1] === 69 && tail[i + 2] === 78 && tail[i + 3] === 68) {
					hasIend = true;
					break;
				}
				if (!hasIend) return false;
			}
			if (isWebp && typeof atob === "function") try {
				const headBin = atob(cleanBody.slice(0, 16));
				if (headBin.length >= 12 && headBin.slice(0, 4) === "RIFF" && headBin.slice(8, 12) === "WEBP") {
					const declaredSize = (headBin.charCodeAt(4) | headBin.charCodeAt(5) << 8 | headBin.charCodeAt(6) << 16 | headBin.charCodeAt(7) << 24) >>> 0;
					const padding = cleanBody.endsWith("==") ? 2 : cleanBody.endsWith("=") ? 1 : 0;
					if (Math.floor(cleanBody.length * 3 / 4) - padding + 4 < declaredSize + 8) return false;
				}
			} catch {
				return false;
			}
		}
		return true;
	}
	return trimmed.startsWith("https://") || trimmed.startsWith("http://") || trimmed.startsWith("/") || trimmed.startsWith("blob:");
}
/**
* Prepares an avatar URL for Firestore persistence without EVER slicing a
* `data:image/` URI in half (which corrupts the image payload).
* If a valid URL exceeds `maxLength`, returns `fallback` cleanly.
*/
function sanitizeStoredAvatarUrl(url, maxLength = 65e3, fallback = "") {
	if (!isValidAvatarUrl(url)) return fallback;
	const trimmed = String(url).trim();
	if (trimmed.length <= maxLength) return trimmed;
	return fallback;
}
/**
* Two-stage error fallback handler for any user avatar <img> element:
* 1) Swaps to primaryFallback (default Alpha Mate emblem)
* 2) If that also fails (e.g. offline), swaps to zero-network inline SVG avatar.
*/
function handleAvatarImgError(event, primaryFallback = DEFAULT_AVATAR_URL) {
	const img = event.currentTarget;
	if (!img) return;
	const stage = img.dataset.avatarFallbackStage || "0";
	if (stage === "0" && primaryFallback && img.src !== primaryFallback) {
		img.dataset.avatarFallbackStage = "1";
		img.src = primaryFallback;
		return;
	}
	if (stage !== "2" && img.src !== "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20128%20128%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%233b2667%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23141126%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22128%22%20height%3D%22128%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%2264%22%20cy%3D%2248%22%20r%3D%2222%22%20fill%3D%22%23c4b5fd%22%20opacity%3D%220.9%22%2F%3E%3Cpath%20d%3D%22M24%20114c4-22%2020-34%2040-34s36%2012%2040%2034%22%20fill%3D%22%23c4b5fd%22%20opacity%3D%220.9%22%2F%3E%3C%2Fsvg%3E") {
		img.dataset.avatarFallbackStage = "2";
		img.src = FALLBACK_AVATAR_SVG_URI;
	}
}
/**
* Returns a trimmed, non-empty, valid image/media URL or the provided fallback (or undefined).
*/
function safeImageSrc(url, fallback) {
	if (typeof url === "string") {
		const trimmed = url.trim();
		if (trimmed.length > 0 && isValidAvatarUrl(trimmed)) return trimmed;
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
export { isValidAvatarUrl as a, smartNetworkService as c, handleAvatarImgError as i, useSmartNetworkMode as l, getHdImageUrl as n, safeImageSrc as o, getThumbnailImageUrl as r, sanitizeStoredAvatarUrl as s, DEFAULT_AVATAR_URL as t };
