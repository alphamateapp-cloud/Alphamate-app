import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { N as Sparkles, c as VolumeX, gr as require_react, l as Volume2 } from "./vendor-icons-DjymbC8y.js";
import { o as Capacitor } from "./vendor-capacitor-BGfyiHk1.js";
import { t as require_svga_min } from "./vendor-svga-BQr-DHsV.js";
import { M as resolvePlayableGiftUrl, R as isFirestoreGiftAssetUrl, h as resolveCachedGiftMediaUrl, i as downloadMediaUrlToCache, o as getCachedGiftMediaUrlSync, t as cacheMediaUrlAfterPlayback, z as toFirestoreGiftAssetUrl } from "./giftMediaCache-CY6AVkEi.js";
import { Ht as safeImageSrc, Lt as audioManager } from "./AppContext-aZLSR726.js";
import { r as require_jsx_runtime } from "./vendor-motion-C5HufC0Q.js";
// src/components/live/UniversalGiftPlayer.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_svga_min = /* @__PURE__ */ __toESM(require_svga_min(), 1);
var import_jsx_runtime = require_jsx_runtime();
var POSITION_CLASSES = {
	center: "items-center justify-center",
	top: "items-start justify-center",
	bottom: "items-end justify-center",
	fullscreen: "items-center justify-center"
};
/**
* Multi-axis nested CSS alpha feathering masks.
* Eliminates all 4 rectangular corners and hard top/bottom/side clip borders so uploaded
* WebM/MP4/MOV videos melt organically into the live screen on every WebView & browser.
*/
var VERTICAL_FEATHER_MASK = {
	WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.42) 6%, #000 18%, #000 82%, rgba(0,0,0,0.42) 94%, transparent 100%)",
	maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.42) 6%, #000 18%, #000 82%, rgba(0,0,0,0.42) 94%, transparent 100%)"
};
var HORIZONTAL_FEATHER_MASK = {
	WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.52) 4%, #000 11%, #000 89%, rgba(0,0,0,0.52) 96%, transparent 100%)",
	maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.52) 4%, #000 11%, #000 89%, rgba(0,0,0,0.52) 96%, transparent 100%)"
};
var RADIAL_CORNER_FEATHER_MASK = {
	WebkitMaskImage: "radial-gradient(ellipse 88% 84% at 50% 50%, #000 56%, rgba(0,0,0,0.84) 74%, rgba(0,0,0,0.34) 89%, transparent 100%)",
	maskImage: "radial-gradient(ellipse 88% 84% at 50% 50%, #000 56%, rgba(0,0,0,0.84) 74%, rgba(0,0,0,0.34) 89%, transparent 100%)"
};
/**
* Ambient non-blocking particle layer (Layer 3, z-[8]) for Mode 2 (Semi-Transparent) & Mode 3 (Overlay/Background).
*/
var GiftParticlesLayer = ({ active, accentColor = "#F59E0B" }) => {
	const particles = (0, import_react.useMemo)(() => Array.from({ length: 18 }, (_, i) => ({
		id: i,
		left: `${6 + i * 19 % 88}%`,
		top: `${12 + i * 23 % 72}%`,
		size: 4 + i % 4 * 2.5,
		delay: `${i % 6 * .28}s`,
		duration: `${2.2 + i % 4 * .65}s`,
		color: i % 3 === 0 ? accentColor : i % 3 === 1 ? "#EC4899" : "#38BDF8"
	})), [accentColor]);
	if (!active) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 z-[8] pointer-events-none overflow-hidden",
		"aria-hidden": "true",
		children: particles.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute rounded-full animate-pulse",
			style: {
				left: p.left,
				top: p.top,
				width: `${p.size}px`,
				height: `${p.size}px`,
				backgroundColor: p.color,
				boxShadow: `0 0 ${p.size * 2.5}px ${p.color}`,
				opacity: .72,
				animationDelay: p.delay,
				animationDuration: p.duration,
				transform: "translateZ(0)"
			}
		}, p.id))
	});
};
/**
* Native Transparent SVGA Canvas Renderer (100% transparent background, zero box).
*/
var SvgaGiftCanvas = ({ url, shouldLoop, contentMode, onReady, onFinished, onError }) => {
	const containerRef = (0, import_react.useRef)(null);
	const onReadyRef = (0, import_react.useRef)(onReady);
	const onFinishedRef = (0, import_react.useRef)(onFinished);
	const onErrorRef = (0, import_react.useRef)(onError);
	onReadyRef.current = onReady;
	onFinishedRef.current = onFinished;
	onErrorRef.current = onError;
	(0, import_react.useEffect)(() => {
		const container = containerRef.current;
		if (!container || !url) return;
		let cancelled = false;
		let player = null;
		try {
			const svgaRuntime = import_svga_min.default || import_svga_min;
			player = new svgaRuntime.Player(container);
			player.loops = shouldLoop ? 0 : 1;
			player.clearsAfterStop = true;
			player.setContentMode(contentMode);
			player.onFinished(() => {
				if (!cancelled && !shouldLoop) onFinishedRef.current();
			});
			new svgaRuntime.Parser().load(url, (videoItem) => {
				if (cancelled || !player) return;
				try {
					player.setVideoItem(videoItem);
					player.startAnimation();
					const fps = Number(videoItem?.FPS || 30);
					const frames = Number(videoItem?.frames || 0);
					const durationMs = fps > 0 && frames > 0 ? Math.round(frames / fps * 1e3) : void 0;
					onReadyRef.current(durationMs);
				} catch {
					onErrorRef.current();
				}
			}, () => {
				if (!cancelled) onErrorRef.current();
			});
		} catch {
			onErrorRef.current();
		}
		return () => {
			cancelled = true;
			if (player) try {
				player.stopAnimation(true);
				player.clear();
			} catch {}
			if (container) container.innerHTML = "";
		};
	}, [
		url,
		shouldLoop,
		contentMode
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: containerRef,
		className: "w-full h-full select-none pointer-events-none",
		style: {
			backgroundColor: "transparent",
			transform: "translateZ(0)"
		}
	});
};
var UniversalGiftPlayer = ({ event, layer, overrideConfig, forceMuted = false, voiceSafeAudio = false, roomSpeakerMuted = false, slotIndex = 0, previewLoopOverride = false, onComplete, onDurationDetected, onProgress }) => {
	const videoRef = (0, import_react.useRef)(null);
	const completedIdRef = (0, import_react.useRef)(null);
	const endTimerRef = (0, import_react.useRef)(void 0);
	const exitTimerRef = (0, import_react.useRef)(void 0);
	const playRetryTimerRef = (0, import_react.useRef)(void 0);
	const silentAudioCheckTimerRef = (0, import_react.useRef)(void 0);
	const gestureUnmuteCleanupRef = (0, import_react.useRef)(null);
	const lastHeartbeatEmitAtRef = (0, import_react.useRef)(0);
	const stopMediaAudioRef = (0, import_react.useRef)(null);
	const audioTriggeredEventIdRef = (0, import_react.useRef)(null);
	const onCompleteRef = (0, import_react.useRef)(onComplete);
	onCompleteRef.current = onComplete;
	const onDurationDetectedRef = (0, import_react.useRef)(onDurationDetected);
	onDurationDetectedRef.current = onDurationDetected;
	const onProgressRef = (0, import_react.useRef)(onProgress);
	onProgressRef.current = onProgress;
	const [phase, setPhase] = (0, import_react.useState)("enter");
	const [isMediaReady, setIsMediaReady] = (0, import_react.useState)(false);
	const [videoDecodeFailed, setVideoDecodeFailed] = (0, import_react.useState)(false);
	const [videoAspect, setVideoAspect] = (0, import_react.useState)(null);
	const [isSfxMuted, setIsSfxMuted] = (0, import_react.useState)(() => audioManager.getIsMuted());
	(0, import_react.useEffect)(() => {
		return audioManager.subscribeMute(setIsSfxMuted);
	}, []);
	const baseConfig = event?.gift.advancedConfig;
	const config = (0, import_react.useMemo)(() => {
		if (!baseConfig) return null;
		return overrideConfig ? {
			...baseConfig,
			...overrideConfig
		} : baseConfig;
	}, [baseConfig, overrideConfig]);
	const displayMode = config?.displayMode || "semi_transparent";
	const isOverlayBackgroundMode = displayMode === "overlay_background";
	const shouldRenderAnimationOnThisLayer = (0, import_react.useMemo)(() => {
		if (!event || !config) return false;
		if (layer === "both") return true;
		if (layer === "background") return isOverlayBackgroundMode;
		return !isOverlayBackgroundMode;
	}, [
		event?.id,
		config?.id,
		layer,
		isOverlayBackgroundMode
	]);
	const shouldRenderSenderCapsule = Boolean(event && config && (layer === "foreground" || layer === "both"));
	const ownsCompletionLifecycle = shouldRenderAnimationOnThisLayer;
	const resolvedMedia = (0, import_react.useMemo)(() => {
		if (!config) return null;
		return resolvePlayableGiftUrl(config);
	}, [
		config?.optimizedFileUrl,
		config?.conversionStatus,
		config?.animationUrl,
		config?.originalFileUrl,
		config?.animationAssetId,
		config?.format
	]);
	const effectiveFormat = resolvedMedia?.effectiveFormat || config?.format || "webm";
	const remoteMediaUrl = resolvedMedia?.url || "";
	const isVideoFormat = effectiveFormat === "webm" || effectiveFormat === "mov" || effectiveFormat === "mp4";
	const isSvgaFormat = effectiveFormat === "svga";
	const lastProgressAtRef = (0, import_react.useRef)(Date.now());
	const startedPlayingAtRef = (0, import_react.useRef)(0);
	const mountedAtRef = (0, import_react.useRef)(Date.now());
	const lastVideoTimeRef = (0, import_react.useRef)(0);
	const stallRecoveryAttemptsRef = (0, import_react.useRef)(0);
	const stallPollIntervalRef = (0, import_react.useRef)(void 0);
	const triedProxyDownloadFallbackRef = (0, import_react.useRef)(false);
	const isLocalBundledAsset = /^\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\//i.test(remoteMediaUrl.trim());
	const isVirtualFirestoreAsset = isFirestoreGiftAssetUrl(remoteMediaUrl);
	const isDataUriAsset = remoteMediaUrl.trim().startsWith("data:");
	const [resolvedPlayableUrl, setResolvedPlayableUrl] = (0, import_react.useState)(() => {
		if (!remoteMediaUrl) return "";
		if (Capacitor.isNativePlatform() && isLocalBundledAsset) return remoteMediaUrl;
		const syncBlob = getCachedGiftMediaUrlSync(remoteMediaUrl);
		if (syncBlob) return syncBlob;
		if (isVirtualFirestoreAsset) return "";
		return remoteMediaUrl;
	});
	(0, import_react.useEffect)(() => {
		triedProxyDownloadFallbackRef.current = false;
		if (!event?.id || !remoteMediaUrl) {
			setResolvedPlayableUrl("");
			return;
		}
		if (Capacitor.isNativePlatform() && isLocalBundledAsset) {
			setResolvedPlayableUrl(remoteMediaUrl);
			return;
		}
		const cachedSync = getCachedGiftMediaUrlSync(remoteMediaUrl);
		if (cachedSync) {
			setResolvedPlayableUrl(cachedSync);
			return;
		}
		let cancelled = false;
		const targetGiftId = event.gift.id || config?.id || "gift";
		lastProgressAtRef.current = Date.now();
		onProgressRef.current?.(event.id, 0, Math.max(1e4, config?.durationMs || 1e4));
		if (isVirtualFirestoreAsset || isDataUriAsset) {
			setResolvedPlayableUrl("");
			const heartbeatInterval = window.setInterval(() => {
				if (!cancelled) {
					mountedAtRef.current = Date.now();
					lastProgressAtRef.current = Date.now();
					onProgressRef.current?.(event.id, 0, Math.max(12e3, config?.durationMs || 12e3));
				}
			}, 1500);
			(async () => {
				try {
					const blobUrl = await downloadMediaUrlToCache(remoteMediaUrl, targetGiftId);
					if (cancelled) return;
					if (blobUrl) {
						mountedAtRef.current = Date.now();
						lastProgressAtRef.current = Date.now();
						setResolvedPlayableUrl(blobUrl);
					} else {
						setVideoDecodeFailed(true);
						setIsMediaReady(true);
					}
				} catch {
					if (!cancelled) {
						setVideoDecodeFailed(true);
						setIsMediaReady(true);
					}
				} finally {
					window.clearInterval(heartbeatInterval);
				}
			})();
			return () => {
				cancelled = true;
				window.clearInterval(heartbeatInterval);
			};
		}
		(async () => {
			try {
				const idbResult = await Promise.race([resolveCachedGiftMediaUrl(remoteMediaUrl, {
					giftId: targetGiftId,
					autoCache: false,
					awaitVirtualAsset: false
				}), new Promise((resolve) => window.setTimeout(() => resolve(null), 250))]);
				if (cancelled) return;
				if (idbResult && idbResult.fromCache && idbResult.playableUrl) {
					setResolvedPlayableUrl(idbResult.playableUrl);
					return;
				}
				setResolvedPlayableUrl(remoteMediaUrl);
			} catch {
				if (!cancelled) setResolvedPlayableUrl(remoteMediaUrl);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [
		event?.id,
		remoteMediaUrl,
		isVideoFormat,
		isLocalBundledAsset,
		isVirtualFirestoreAsset,
		isDataUriAsset
	]);
	const mediaUrl = resolvedPlayableUrl;
	const rawNotificationThumb = config?.thumbnailUrl || config?.previewImageUrl || event?.gift.thumbnailUrl || (config?.thumbnailAssetId ? toFirestoreGiftAssetUrl(config.thumbnailAssetId) : "");
	const [resolvedNotificationThumb, setResolvedNotificationThumb] = (0, import_react.useState)(() => {
		if (!rawNotificationThumb) return "";
		const cached = getCachedGiftMediaUrlSync(rawNotificationThumb);
		if (cached) return cached;
		return isFirestoreGiftAssetUrl(rawNotificationThumb) ? "" : rawNotificationThumb;
	});
	(0, import_react.useEffect)(() => {
		if (!rawNotificationThumb) {
			setResolvedNotificationThumb("");
			return;
		}
		const cached = getCachedGiftMediaUrlSync(rawNotificationThumb);
		if (cached) {
			setResolvedNotificationThumb(cached);
			return;
		}
		if (!isFirestoreGiftAssetUrl(rawNotificationThumb)) {
			setResolvedNotificationThumb(rawNotificationThumb);
			return;
		}
		let cancelled = false;
		downloadMediaUrlToCache(rawNotificationThumb, `${event?.gift.id || config?.id || "gift"}_thumb`).then((blobUrl) => {
			if (!cancelled && blobUrl) setResolvedNotificationThumb(blobUrl);
		});
		return () => {
			cancelled = true;
		};
	}, [
		rawNotificationThumb,
		event?.gift.id,
		config?.id
	]);
	const isNativeTransparentAsset = isSvgaFormat || effectiveFormat === "svg" || effectiveFormat === "png" || config?.transparencyStatus === "alpha_verified";
	const analysisDurationMs = config?.analysis?.durationSec && Number.isFinite(config.analysis.durationSec) ? Math.round(config.analysis.durationSec * 1e3) : 0;
	const configuredDurationMs = Math.max(1500, Math.min(18e4, Math.max(config?.durationMs || 1e4, analysisDurationMs)));
	const rawOpacityVal = Number(config?.opacity);
	const opacityFraction = Number.isFinite(rawOpacityVal) ? Math.min(1, Math.max(0, rawOpacityVal / 100)) : displayMode === "transparent" || isNativeTransparentAsset ? 1 : .9;
	const rawVolumeVal = Number(config?.volume);
	const configuredVolumeFraction = Number.isFinite(rawVolumeVal) ? Math.min(1, Math.max(0, rawVolumeVal / 100)) : 1;
	const effectiveVideoVolume = Math.min(1, Math.max(0, configuredVolumeFraction * (voiceSafeAudio ? .92 : 1)));
	const effectiveSfxVolume = Math.min(1, Math.max(0, configuredVolumeFraction * (voiceSafeAudio ? .92 : 1)));
	const isZeroVolume = configuredVolumeFraction <= .001;
	const scale = Math.min(1.5, Math.max(.4, config?.scale ?? 1));
	const position = config?.position || "fullscreen";
	const playbackSpeed = Math.min(2, Math.max(.5, config?.playbackSpeed ?? 1));
	const shouldLoop = previewLoopOverride || !isVideoFormat && Boolean(config?.loop);
	const shouldFeatherEdges = config?.edgeFeather !== void 0 ? config.edgeFeather : isVideoFormat && !isNativeTransparentAsset;
	const blendMode = config?.blendMode === "screen" || config?.blendMode === "lighten" ? config.blendMode : "normal";
	const emitProgressHeartbeat = (eventId, currentTimeMs, durationMs, force = false) => {
		const now = Date.now();
		if (!force && now - lastHeartbeatEmitAtRef.current < 900) return;
		lastHeartbeatEmitAtRef.current = now;
		onProgressRef.current?.(eventId, currentTimeMs, durationMs);
	};
	const stopActiveGiftAudio = () => {
		if (silentAudioCheckTimerRef.current !== void 0) {
			window.clearTimeout(silentAudioCheckTimerRef.current);
			silentAudioCheckTimerRef.current = void 0;
		}
		if (gestureUnmuteCleanupRef.current) {
			try {
				gestureUnmuteCleanupRef.current();
			} catch {}
			gestureUnmuteCleanupRef.current = null;
		}
		if (stopMediaAudioRef.current) {
			try {
				stopMediaAudioRef.current();
			} catch {}
			stopMediaAudioRef.current = null;
		}
	};
	/**
	* Attaches a one-shot gesture listener if a strict browser blocked unmuted <video> autoplay,
	* so the user's very first tap immediately restores the video's real native soundtrack.
	*/
	const armGestureUnmuteForVideo = (eventId) => {
		if (typeof window === "undefined") return;
		if (gestureUnmuteCleanupRef.current) {
			gestureUnmuteCleanupRef.current();
			gestureUnmuteCleanupRef.current = null;
		}
		const handleFirstTap = () => {
			cleanup();
			audioManager.unlock();
			if (completedIdRef.current === eventId || forceMuted || roomSpeakerMuted || audioManager.getIsMuted() || config?.enableSound === false) return;
			const vid = videoRef.current;
			if (vid && !vid.ended) {
				stopActiveGiftAudio();
				vid.muted = isZeroVolume;
				vid.volume = effectiveVideoVolume;
				vid.play().catch(() => {});
			}
		};
		const cleanup = () => {
			window.removeEventListener("pointerdown", handleFirstTap, true);
			window.removeEventListener("touchstart", handleFirstTap, true);
			window.removeEventListener("click", handleFirstTap, true);
			gestureUnmuteCleanupRef.current = null;
		};
		gestureUnmuteCleanupRef.current = cleanup;
		window.addEventListener("pointerdown", handleFirstTap, {
			capture: true,
			passive: true
		});
		window.addEventListener("touchstart", handleFirstTap, {
			capture: true,
			passive: true
		});
		window.addEventListener("click", handleFirstTap, {
			capture: true,
			passive: true
		});
	};
	/**
	* Unified Gift Audio Fallback / SFX Trigger:
	* - Fires ONCE per gift event on the owning layer only (never doubled across bg + fg layers).
	* - Respects configured 0%-100% animation volume & mute states.
	*/
	const triggerGiftAudioForEvent = (tryDecodeVideoTrack) => {
		if (!event || !config || !ownsCompletionLifecycle || forceMuted || roomSpeakerMuted || isZeroVolume || config.enableSound === false || audioManager.getIsMuted() || completedIdRef.current === event.id) return;
		const targetEventId = event.id;
		if (audioTriggeredEventIdRef.current === targetEventId) return;
		audioTriggeredEventIdRef.current = targetEventId;
		const targetGift = event.gift;
		const targetCombo = event.comboCount;
		const sfxVol = effectiveSfxVolume;
		if (isVideoFormat && tryDecodeVideoTrack && mediaUrl && config.analysis?.hasAudio !== false) {
			const targetUrl = mediaUrl;
			const stableCacheKey = remoteMediaUrl || mediaUrl;
			audioManager.playMediaAudioTrack(targetUrl, {
				cacheKey: stableCacheKey,
				volume: effectiveVideoVolume,
				playbackRate: playbackSpeed,
				getOffsetSec: () => {
					const v = videoRef.current;
					return v && Number.isFinite(v.currentTime) ? v.currentTime : 0;
				}
			}).then((res) => {
				if (completedIdRef.current === targetEventId || audioTriggeredEventIdRef.current !== targetEventId || audioManager.getIsMuted() || roomSpeakerMuted || forceMuted) {
					res.stop();
					return;
				}
				if (res.played) {
					stopMediaAudioRef.current?.();
					stopMediaAudioRef.current = res.stop;
					return;
				}
				if (res.reason !== "muted") audioManager.playGiftSfx(targetGift, {
					comboCount: targetCombo,
					volume: sfxVol
				});
			}).catch(() => {
				if (completedIdRef.current !== targetEventId && audioTriggeredEventIdRef.current === targetEventId && !audioManager.getIsMuted() && !roomSpeakerMuted && !forceMuted) audioManager.playGiftSfx(targetGift, {
					comboCount: targetCombo,
					volume: sfxVol
				});
			});
			return;
		}
		const rawSoundUrl = targetGift.soundUrl || config.soundUrl || (config.soundAssetId ? toFirestoreGiftAssetUrl(config.soundAssetId) : "");
		if (rawSoundUrl) {
			const playableSoundUrl = getCachedGiftMediaUrlSync(rawSoundUrl) || (!isFirestoreGiftAssetUrl(rawSoundUrl) ? rawSoundUrl : "");
			if (playableSoundUrl) {
				audioManager.playMediaAudioTrack(playableSoundUrl, {
					cacheKey: rawSoundUrl,
					volume: sfxVol,
					playbackRate: 1
				}).then((res) => {
					if (completedIdRef.current === targetEventId || audioTriggeredEventIdRef.current !== targetEventId || audioManager.getIsMuted() || roomSpeakerMuted || forceMuted) {
						res.stop();
						return;
					}
					if (res.played) {
						stopMediaAudioRef.current?.();
						stopMediaAudioRef.current = res.stop;
					} else if (res.reason !== "muted") audioManager.playGiftSfx(targetGift, {
						comboCount: targetCombo,
						volume: sfxVol
					});
				}).catch(() => {
					audioManager.playGiftSfx(targetGift, {
						comboCount: targetCombo,
						volume: sfxVol
					});
				});
				return;
			}
		}
		audioManager.playGiftSfx(targetGift, {
			comboCount: targetCombo,
			volume: sfxVol
		});
	};
	const finishPlayback = (eventId, withFade = true) => {
		if (completedIdRef.current === eventId) return;
		completedIdRef.current = eventId;
		stopActiveGiftAudio();
		if (stallPollIntervalRef.current !== void 0) {
			window.clearInterval(stallPollIntervalRef.current);
			stallPollIntervalRef.current = void 0;
		}
		if (playRetryTimerRef.current !== void 0) {
			window.clearTimeout(playRetryTimerRef.current);
			playRetryTimerRef.current = void 0;
		}
		if (exitTimerRef.current !== void 0) {
			window.clearTimeout(exitTimerRef.current);
			exitTimerRef.current = void 0;
		}
		if (endTimerRef.current !== void 0) {
			window.clearTimeout(endTimerRef.current);
			endTimerRef.current = void 0;
		}
		if (remoteMediaUrl && mediaUrl && !mediaUrl.startsWith("blob:")) cacheMediaUrlAfterPlayback(remoteMediaUrl, event?.gift.id || config?.id || "gift");
		if (withFade) {
			setPhase("exit");
			endTimerRef.current = window.setTimeout(() => {
				onCompleteRef.current?.(eventId);
			}, 280);
		} else onCompleteRef.current?.(eventId);
	};
	/**
	* High-precision 1s video completion & anti-freeze monitor:
	* - Detects final-frame completion even when Android WebView skips `onEnded`.
	* - Nudges stalled decoders after 2.5s of zero frame advancement.
	* - Cleanly auto-dismisses after 7.5s of hard freeze OR exact duration + 3.5s ceiling
	*   so NO gift animation can ever stay stuck on screen or block the next queued gift.
	*/
	const startVideoPlaybackMonitor = (eventId) => {
		if (previewLoopOverride || !ownsCompletionLifecycle || shouldLoop) return;
		if (stallPollIntervalRef.current !== void 0) {
			window.clearInterval(stallPollIntervalRef.current);
			stallPollIntervalRef.current = void 0;
		}
		stallPollIntervalRef.current = window.setInterval(() => {
			if (completedIdRef.current === eventId) {
				if (stallPollIntervalRef.current !== void 0) {
					window.clearInterval(stallPollIntervalRef.current);
					stallPollIntervalRef.current = void 0;
				}
				return;
			}
			const now = Date.now();
			const vid = videoRef.current;
			if (!vid) {
				if (now - mountedAtRef.current >= 12e3) finishPlayback(eventId, false);
				return;
			}
			const hasRealDuration = Number.isFinite(vid.duration) && vid.duration > .3;
			const expectedMs = hasRealDuration ? Math.ceil(vid.duration * 1e3 / playbackSpeed) : configuredDurationMs;
			if (vid.ended || hasRealDuration && startedPlayingAtRef.current > 0 && vid.currentTime >= vid.duration - .12) {
				finishPlayback(eventId, true);
				return;
			}
			if (startedPlayingAtRef.current > 0 && now - startedPlayingAtRef.current >= expectedMs + 3500) {
				finishPlayback(eventId, true);
				return;
			}
			if (startedPlayingAtRef.current === 0 && now - mountedAtRef.current >= 11e3) {
				finishPlayback(eventId, false);
				return;
			}
			const silentMs = now - lastProgressAtRef.current;
			if (startedPlayingAtRef.current > 0 && silentMs >= 2500 && stallRecoveryAttemptsRef.current < 3) {
				stallRecoveryAttemptsRef.current += 1;
				try {
					if (vid.paused && !vid.ended) vid.play().catch(() => {
						vid.muted = true;
						vid.play().catch(() => {});
					});
					else if (hasRealDuration && vid.readyState >= 2 && vid.currentTime < vid.duration - .25) {
						vid.currentTime = Math.min(vid.duration - .05, vid.currentTime + .05);
						vid.play().catch(() => {});
					}
				} catch {}
				return;
			}
			if (startedPlayingAtRef.current > 0 && silentMs >= 7500) finishPlayback(eventId, true);
		}, 1e3);
	};
	(0, import_react.useEffect)(() => {
		if (!event || !config) return;
		const currentEventId = event.id;
		const now = Date.now();
		completedIdRef.current = null;
		audioTriggeredEventIdRef.current = null;
		stopActiveGiftAudio();
		mountedAtRef.current = now;
		startedPlayingAtRef.current = 0;
		lastProgressAtRef.current = now;
		lastVideoTimeRef.current = 0;
		stallRecoveryAttemptsRef.current = 0;
		setVideoDecodeFailed(false);
		setIsMediaReady(!isVideoFormat && !isSvgaFormat);
		setVideoAspect(config.analysis?.width && config.analysis?.height ? config.analysis.width > config.analysis.height ? "landscape" : "portrait" : null);
		setPhase("enter");
		const enterTimer = window.setTimeout(() => setPhase("visible"), 25);
		if (!isVideoFormat && !isSvgaFormat && ownsCompletionLifecycle) triggerGiftAudioForEvent(false);
		if (!previewLoopOverride && ownsCompletionLifecycle) {
			if (isVideoFormat && !shouldLoop) startVideoPlaybackMonitor(currentEventId);
			else if (isSvgaFormat && !shouldLoop) {
				const stallSafetyMs = Math.min(6e4, Math.round(configuredDurationMs / playbackSpeed) + 6e3);
				endTimerRef.current = window.setTimeout(() => {
					finishPlayback(currentEventId, true);
				}, stallSafetyMs);
			} else {
				const effectiveMs = Math.round(configuredDurationMs / playbackSpeed);
				const fadeOutLeadMs = Math.min(360, Math.round(effectiveMs * .12));
				exitTimerRef.current = window.setTimeout(() => {
					setPhase("exit");
				}, Math.max(400, effectiveMs - fadeOutLeadMs));
				endTimerRef.current = window.setTimeout(() => {
					finishPlayback(currentEventId, false);
				}, effectiveMs);
			}
		}
		return () => {
			stopActiveGiftAudio();
			audioTriggeredEventIdRef.current = null;
			window.clearTimeout(enterTimer);
			if (stallPollIntervalRef.current !== void 0) {
				window.clearInterval(stallPollIntervalRef.current);
				stallPollIntervalRef.current = void 0;
			}
			if (playRetryTimerRef.current !== void 0) {
				window.clearTimeout(playRetryTimerRef.current);
				playRetryTimerRef.current = void 0;
			}
			if (exitTimerRef.current !== void 0) {
				window.clearTimeout(exitTimerRef.current);
				exitTimerRef.current = void 0;
			}
			if (endTimerRef.current !== void 0) {
				window.clearTimeout(endTimerRef.current);
				endTimerRef.current = void 0;
			}
			const v = videoRef.current;
			if (v) try {
				v.pause();
				if (v.srcObject !== null) v.srcObject = null;
				v.removeAttribute("src");
				v.load();
			} catch {}
		};
	}, [
		event?.id,
		isVideoFormat,
		isSvgaFormat,
		shouldLoop,
		previewLoopOverride,
		ownsCompletionLifecycle
	]);
	(0, import_react.useEffect)(() => {
		if (forceMuted || roomSpeakerMuted || isSfxMuted || isZeroVolume || config?.enableSound === false) {
			stopActiveGiftAudio();
			audioTriggeredEventIdRef.current = null;
			if (videoRef.current) {
				videoRef.current.muted = true;
				videoRef.current.volume = 0;
			}
			return;
		}
		if (videoRef.current) videoRef.current.volume = effectiveVideoVolume;
		if (event?.id && ownsCompletionLifecycle && completedIdRef.current !== event.id) {
			if (isVideoFormat) {
				if (config?.analysis?.hasAudio === false) {
					if (audioTriggeredEventIdRef.current !== event.id) triggerGiftAudioForEvent(false);
				} else if (videoRef.current) {
					stopActiveGiftAudio();
					videoRef.current.muted = false;
					videoRef.current.volume = effectiveVideoVolume;
					if (videoRef.current.paused && !videoRef.current.ended) videoRef.current.play().catch(() => {});
				}
			} else if (audioTriggeredEventIdRef.current !== event.id) triggerGiftAudioForEvent(false);
		}
	}, [
		isSfxMuted,
		roomSpeakerMuted,
		forceMuted,
		isZeroVolume,
		effectiveVideoVolume,
		voiceSafeAudio,
		config?.enableSound,
		config?.analysis?.hasAudio,
		event?.id,
		isVideoFormat,
		ownsCompletionLifecycle
	]);
	(0, import_react.useEffect)(() => {
		const v = videoRef.current;
		if (!v || !isVideoFormat || !shouldRenderAnimationOnThisLayer || !mediaUrl) return;
		let cancelled = false;
		const isKnownSilentVideo = config?.analysis?.hasAudio === false;
		const shouldMuteVideoEl = forceMuted || roomSpeakerMuted || isSfxMuted || isZeroVolume || config?.enableSound === false || isKnownSilentVideo;
		v.muted = shouldMuteVideoEl;
		v.volume = shouldMuteVideoEl ? 0 : effectiveVideoVolume;
		v.playbackRate = playbackSpeed;
		v.loop = shouldLoop;
		const attemptStart = async (retryCount = 0) => {
			if (cancelled || !videoRef.current || completedIdRef.current === event?.id) return;
			const el = videoRef.current;
			if (retryCount === 0 && el.currentTime > .05 && el.ended) try {
				el.currentTime = 0;
			} catch {}
			try {
				await el.play();
			} catch {
				if (cancelled) return;
				try {
					el.muted = true;
					await el.play();
					if (event?.id && !forceMuted && !roomSpeakerMuted && !audioManager.getIsMuted() && config?.enableSound !== false) {
						triggerGiftAudioForEvent(true);
						if (!isKnownSilentVideo) armGestureUnmuteForVideo(event.id);
					}
				} catch {
					if (cancelled) return;
					if (retryCount < 4) playRetryTimerRef.current = window.setTimeout(() => {
						attemptStart(retryCount + 1);
					}, 350 * (retryCount + 1));
				}
			}
		};
		attemptStart(0);
		return () => {
			cancelled = true;
			if (playRetryTimerRef.current !== void 0) {
				window.clearTimeout(playRetryTimerRef.current);
				playRetryTimerRef.current = void 0;
			}
		};
	}, [
		event?.id,
		mediaUrl,
		isVideoFormat,
		shouldRenderAnimationOnThisLayer,
		playbackSpeed,
		shouldLoop,
		forceMuted,
		voiceSafeAudio,
		roomSpeakerMuted,
		config?.enableSound,
		config?.analysis?.hasAudio,
		previewLoopOverride,
		ownsCompletionLifecycle
	]);
	if (!event || !config) return null;
	if (!shouldRenderAnimationOnThisLayer && !shouldRenderSenderCapsule) return null;
	const isWaitingMedia = (isVideoFormat || isSvgaFormat) && !isMediaReady;
	const animatedOpacity = isWaitingMedia ? 0 : phase === "enter" ? 0 : phase === "exit" ? 0 : opacityFraction;
	const isAndroidNative = Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android";
	const animatedScale = phase === "enter" ? scale * 1.05 : phase === "exit" ? scale * 1.03 : scale;
	const animatedBlurPx = !isAndroidNative && shouldFeatherEdges && (phase === "enter" || phase === "exit") ? 6 : 0;
	const layerZIndexClass = layer === "background" ? "z-[5]" : layer === "foreground" ? "z-[35]" : isOverlayBackgroundMode ? "z-[5]" : "z-[35]";
	const isFullViewportCover = position === "fullscreen" || isOverlayBackgroundMode || isVideoFormat && videoAspect !== "landscape";
	const videoSizingClass = isFullViewportCover ? "w-full h-full object-cover" : "w-full h-auto max-h-full object-cover";
	const rasterSizingClass = position === "fullscreen" || isOverlayBackgroundMode ? "w-full h-full object-contain" : "w-full h-full object-contain";
	const notificationGiftThumb = resolvedNotificationThumb || void 0;
	const renderCoreMedia = () => {
		if (isSvgaFormat) {
			if (!mediaUrl) return null;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SvgaGiftCanvas, {
				url: mediaUrl,
				shouldLoop,
				contentMode: position === "fullscreen" || isOverlayBackgroundMode ? "AspectFill" : "AspectFit",
				onReady: (svgaDurationMs) => {
					setIsMediaReady(true);
					triggerGiftAudioForEvent(false);
					if (!shouldLoop && !previewLoopOverride && ownsCompletionLifecycle && svgaDurationMs && svgaDurationMs > 0) {
						if (endTimerRef.current !== void 0) window.clearTimeout(endTimerRef.current);
						endTimerRef.current = window.setTimeout(() => {
							finishPlayback(event.id, true);
						}, Math.min(68e3, svgaDurationMs + 4e3));
					}
				},
				onFinished: () => {
					if (!shouldLoop && !previewLoopOverride && ownsCompletionLifecycle) finishPlayback(event.id, true);
				},
				onError: () => {
					if (!previewLoopOverride && ownsCompletionLifecycle) finishPlayback(event.id, false);
				}
			}, `${event.id}_${mediaUrl}`);
		}
		if (isVideoFormat) {
			if (videoDecodeFailed) {
				const fallbackArt = notificationGiftThumb;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full h-full flex items-center justify-center pointer-events-none select-none overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute w-72 h-72 rounded-full blur-3xl opacity-65 animate-pulse",
						style: { background: "radial-gradient(circle, rgba(251,191,36,0.75) 0%, rgba(236,72,153,0.55) 48%, rgba(121,40,202,0) 75%)" }
					}), fallbackArt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: fallbackArt,
						alt: event.gift.name,
						className: "relative z-10 w-[72vw] max-w-[320px] max-h-[58vh] object-contain drop-shadow-[0_0_38px_rgba(251,191,36,0.8)] animate-bounce",
						style: { animationDuration: "2.4s" }
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "relative z-10 text-8xl drop-shadow-[0_0_30px_rgba(251,191,36,0.85)] animate-bounce",
						children: event.gift.icon || "🎁"
					})]
				});
			}
			if (!mediaUrl) return null;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				ref: videoRef,
				src: mediaUrl,
				playsInline: true,
				autoPlay: true,
				loop: shouldLoop,
				preload: "auto",
				muted: forceMuted || roomSpeakerMuted || isSfxMuted || config.enableSound === false || config.analysis?.hasAudio === false,
				onLoadedMetadata: (e) => {
					const vid = e.currentTarget;
					lastProgressAtRef.current = Date.now();
					if (vid.videoWidth > 0 && vid.videoHeight > 0) setVideoAspect(vid.videoWidth > vid.videoHeight ? "landscape" : "portrait");
					if (!shouldLoop && !previewLoopOverride && ownsCompletionLifecycle && Number.isFinite(vid.duration) && vid.duration > 0) {
						const realDurationMs = Math.ceil(vid.duration * 1e3 / playbackSpeed);
						onDurationDetectedRef.current?.(event.id, realDurationMs);
						emitProgressHeartbeat(event.id, 0, realDurationMs, true);
					}
				},
				onLoadedData: () => {
					lastProgressAtRef.current = Date.now();
					setIsMediaReady(true);
				},
				onPlaying: (e) => {
					const now = Date.now();
					if (startedPlayingAtRef.current === 0) startedPlayingAtRef.current = now;
					lastProgressAtRef.current = now;
					stallRecoveryAttemptsRef.current = 0;
					setIsMediaReady(true);
					const vid = e.currentTarget;
					const soundAllowed = !forceMuted && !roomSpeakerMuted && !audioManager.getIsMuted() && config.enableSound !== false;
					const isKnownSilentVideo = config.analysis?.hasAudio === false;
					if (soundAllowed) {
						if (isKnownSilentVideo) triggerGiftAudioForEvent(false);
						else if (vid.muted) {
							triggerGiftAudioForEvent(true);
							armGestureUnmuteForVideo(event.id);
						} else {
							vid.volume = effectiveVideoVolume;
							if (silentAudioCheckTimerRef.current !== void 0) window.clearTimeout(silentAudioCheckTimerRef.current);
							const checkEventId = event.id;
							silentAudioCheckTimerRef.current = window.setTimeout(() => {
								silentAudioCheckTimerRef.current = void 0;
								if (completedIdRef.current === checkEventId) return;
								const activeVid = videoRef.current;
								if (!activeVid || activeVid.muted || activeVid.paused || activeVid.currentTime < .2) return;
								const anyVid = activeVid;
								if (anyVid.mozHasAudio === false || anyVid.audioTracks !== void 0 && anyVid.audioTracks.length === 0 || typeof anyVid.webkitAudioDecodedByteCount === "number" && anyVid.webkitAudioDecodedByteCount === 0) triggerGiftAudioForEvent(false);
							}, 420);
						}
					}
					const realDurationMs = Number.isFinite(vid.duration) && vid.duration > 0 ? Math.ceil(vid.duration * 1e3 / playbackSpeed) : configuredDurationMs;
					onDurationDetectedRef.current?.(event.id, realDurationMs);
					emitProgressHeartbeat(event.id, Math.round((vid.currentTime || 0) * 1e3), realDurationMs, true);
				},
				onTimeUpdate: (e) => {
					const vid = e.currentTarget;
					const ct = vid.currentTime;
					if (ct > lastVideoTimeRef.current + .01) {
						if (startedPlayingAtRef.current === 0) startedPlayingAtRef.current = Date.now();
						lastVideoTimeRef.current = ct;
						lastProgressAtRef.current = Date.now();
						stallRecoveryAttemptsRef.current = 0;
						const realDurationMs = Number.isFinite(vid.duration) && vid.duration > 0 ? Math.ceil(vid.duration * 1e3 / playbackSpeed) : configuredDurationMs;
						emitProgressHeartbeat(event.id, Math.round(ct * 1e3), realDurationMs);
					}
				},
				onCanPlay: (e) => {
					lastProgressAtRef.current = Date.now();
					setIsMediaReady(true);
					const vid = e.currentTarget;
					if (vid.paused && !vid.ended) vid.play().catch(() => {
						vid.muted = true;
						vid.play().catch(() => {});
					});
				},
				onWaiting: () => {},
				onStalled: (e) => {
					const vid = e.currentTarget;
					if (vid.paused && !vid.ended && vid.readyState >= 2) vid.play().catch(() => {});
				},
				onEnded: () => {
					if (!shouldLoop && !previewLoopOverride && ownsCompletionLifecycle) finishPlayback(event.id, true);
				},
				onError: () => {
					if (mediaUrl.startsWith("blob:") && remoteMediaUrl && !isVirtualFirestoreAsset && !isDataUriAsset && mediaUrl !== remoteMediaUrl) {
						setResolvedPlayableUrl(remoteMediaUrl);
						return;
					}
					if (!triedProxyDownloadFallbackRef.current && !mediaUrl.startsWith("blob:") && /^https:\/\//i.test(remoteMediaUrl)) {
						triedProxyDownloadFallbackRef.current = true;
						const targetGiftId = event.gift.id || config?.id || "gift";
						downloadMediaUrlToCache(remoteMediaUrl, targetGiftId).then((blobUrl) => {
							if (completedIdRef.current === event.id) return;
							if (blobUrl) {
								mountedAtRef.current = Date.now();
								lastProgressAtRef.current = Date.now();
								setResolvedPlayableUrl(blobUrl);
							} else {
								setVideoDecodeFailed(true);
								setIsMediaReady(true);
								triggerGiftAudioForEvent(false);
							}
						});
						return;
					}
					if (notificationGiftThumb || event.gift.icon) {
						if (stallPollIntervalRef.current !== void 0) {
							window.clearInterval(stallPollIntervalRef.current);
							stallPollIntervalRef.current = void 0;
						}
						setVideoDecodeFailed(true);
						setIsMediaReady(true);
						triggerGiftAudioForEvent(false);
						if (!previewLoopOverride && ownsCompletionLifecycle) {
							const fallbackMs = 5e3;
							onDurationDetectedRef.current?.(event.id, fallbackMs);
							emitProgressHeartbeat(event.id, 0, fallbackMs, true);
							if (endTimerRef.current !== void 0) window.clearTimeout(endTimerRef.current);
							endTimerRef.current = window.setTimeout(() => {
								finishPlayback(event.id, true);
							}, fallbackMs);
						}
						return;
					}
					if (!previewLoopOverride && ownsCompletionLifecycle) finishPlayback(event.id, false);
				},
				className: `${videoSizingClass} block select-none`,
				style: {
					backgroundColor: "transparent",
					transform: "translateZ(0)",
					...shouldFeatherEdges ? RADIAL_CORNER_FEATHER_MASK : void 0
				}
			}, `${event.id}_${mediaUrl.startsWith("blob:") ? "blob" : "net"}`);
		}
		if (!mediaUrl) return null;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: effectiveFormat === "gif" && !shouldLoop && !mediaUrl.startsWith("blob:") ? `${mediaUrl}${mediaUrl.includes("?") ? "&" : "?"}play=${event.timestamp}` : mediaUrl,
			alt: event.gift.name,
			decoding: "async",
			onError: () => {
				if (!previewLoopOverride && ownsCompletionLifecycle) finishPlayback(event.id, false);
			},
			className: `${rasterSizingClass} block select-none`,
			style: {
				backgroundColor: "transparent",
				transform: "translateZ(0)",
				...shouldFeatherEdges ? RADIAL_CORNER_FEATHER_MASK : void 0
			}
		}, `${event.id}_${mediaUrl}`);
	};
	const capsuleTopPx = 112 + Math.max(0, slotIndex) * 52;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		slotIndex === 0 && shouldRenderAnimationOnThisLayer && (displayMode === "semi_transparent" || displayMode === "overlay_background") && config.enableParticles !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftParticlesLayer, { active: phase === "visible" && !isWaitingMedia }),
		shouldRenderAnimationOnThisLayer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `absolute inset-0 ${layerZIndexClass} pointer-events-none overflow-hidden flex ${POSITION_CLASSES[position]}`,
			style: {
				backgroundColor: "transparent",
				mixBlendMode: blendMode !== "normal" ? blendMode : void 0,
				willChange: "opacity, transform"
			},
			"data-gift-layer": layer,
			"data-gift-slot": slotIndex,
			"data-gift-mode": displayMode,
			"data-gift-format": effectiveFormat,
			"data-gift-feather": shouldFeatherEdges ? "true" : "false",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative w-full h-full flex items-center justify-center transition-[opacity,transform,filter] duration-300 ease-out",
				style: {
					opacity: slotIndex > 0 ? Math.min(animatedOpacity, .78) : animatedOpacity,
					transform: `scale(${animatedScale}) translateZ(0)`,
					filter: animatedBlurPx > 0 ? `blur(${animatedBlurPx}px)` : void 0,
					transformOrigin: "center center",
					backgroundColor: "transparent"
				},
				children: shouldFeatherEdges && !isAndroidNative ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-full h-full flex items-center justify-center",
					style: {
						...VERTICAL_FEATHER_MASK,
						backgroundColor: "transparent"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `w-full ${isFullViewportCover ? "h-full" : "max-h-full"} flex items-center justify-center`,
						style: {
							...HORIZONTAL_FEATHER_MASK,
							backgroundColor: "transparent"
						},
						children: renderCoreMedia()
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-full h-full flex items-center justify-center",
					style: { backgroundColor: "transparent" },
					children: renderCoreMedia()
				})
			})
		}),
		shouldRenderSenderCapsule && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-keep-dark": "true",
			style: { top: `${capsuleTopPx}px` },
			className: `absolute left-3 z-[36] pointer-events-none transition-all duration-300 ${phase === "visible" ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-gradient-to-r from-[#190B31]/90 via-[#2E1059]/85 to-[#EC4899]/75 border border-amber-400/50 shadow-[0_6px_22px_rgba(121,40,202,0.55)] backdrop-blur-md max-w-[295px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: safeImageSrc(event.senderAvatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
						alt: event.senderName,
						className: "w-7 h-7 rounded-full object-cover border border-amber-300 shrink-0"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 leading-tight",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-black text-white truncate max-w-[96px]",
								children: event.senderName
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[9.5px] text-amber-200 font-bold truncate",
							children: [
								"sent ",
								event.gift.name,
								" ",
								event.quantity > 1 ? `x${event.quantity}` : ""
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-7 h-7 rounded-lg bg-black/35 border border-amber-300/40 flex items-center justify-center shrink-0 overflow-hidden",
						children: notificationGiftThumb ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: notificationGiftThumb,
							alt: event.gift.name,
							className: "w-6 h-6 object-contain"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm leading-none",
							children: event.gift.icon || "🎁"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-0.5 pl-0.5 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-black text-amber-300 tabular-nums",
							children: event.comboCount > 1 ? `x${event.comboCount}` : `${(event.gift.coins * event.quantity).toLocaleString()} 💰`
						})]
					})
				]
			})
		}),
		shouldRenderSenderCapsule && slotIndex === 0 && !forceMuted && !previewLoopOverride && !roomSpeakerMuted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-keep-dark": "true",
			style: { top: `${capsuleTopPx}px` },
			className: "absolute right-3 z-[37] pointer-events-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: (e) => {
					e.stopPropagation();
					audioManager.unlock();
					const muted = audioManager.toggleMute();
					setIsSfxMuted(muted);
				},
				title: isSfxMuted ? "Unmute Gift Sound" : "Mute Gift Sound",
				className: "flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold hover:bg-black/75 transition-all cursor-pointer shadow-lg",
				children: isSfxMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-3.5 h-3.5 text-zinc-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-zinc-300",
					children: "SFX Off"
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-amber-300",
					children: "SFX On"
				})] })
			})
		})
	] });
};
export { UniversalGiftPlayer as t };
