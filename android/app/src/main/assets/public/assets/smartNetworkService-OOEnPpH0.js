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
export { useSmartNetworkMode as n, smartNetworkService as t };
