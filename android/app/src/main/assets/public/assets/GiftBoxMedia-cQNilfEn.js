import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { $t as HardDrive, Gn as Check, Lt as LoaderCircle, N as Sparkles, Tn as Crown, c as VolumeX, cn as Flame, gr as require_react, it as RefreshCw, l as Volume2, yn as Download } from "./vendor-icons-DjymbC8y.js";
import { R as isFirestoreGiftAssetUrl, _ as subscribeGiftMediaCache, a as formatCacheBytes, c as getGiftPrimaryAnimationUrl, d as isGiftAnimationCached, f as isGiftAnimationDownloading, g as retryGiftDownload, i as downloadMediaUrlToCache, k as normalizeDeployedAssetRuntimeUrl, n as downloadAllGiftsToLocalCache, o as getCachedGiftMediaUrlSync, p as isGiftAnimationFailed, r as downloadGiftToLocalCache, s as getGiftMediaCacheSnapshot, z as toFirestoreGiftAssetUrl } from "./giftMediaCache-CY6AVkEi.js";
import { It as virtualGiftDatabase, Lt as audioManager } from "./AppContext-DdRK8B_e.js";
import { r as require_jsx_runtime } from "./vendor-motion-C5HufC0Q.js";
import { t as UniversalGiftPlayer } from "./UniversalGiftPlayer-BMvIJiDM.js";
// src/components/live/GiftAnimationOverlay.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PRIMARY_CSS_SHOWCASE_TYPES = /* @__PURE__ */ new Set([
	"car",
	"rocket",
	"dragon",
	"crown",
	"yacht",
	"ring"
]);
var PRIMARY_CSS_SHOWCASE_STYLE = {
	animationFillMode: "forwards",
	animationIterationCount: 1
};
var GiftAnimationOverlay = import_react.memo(({ currentEvent, onComplete, layer = "both", slotIndex = 0, preserveVoiceAudio = false, roomSpeakerMuted = false, onDurationDetected, onProgress }) => {
	const [isMuted, setIsMuted] = (0, import_react.useState)(() => audioManager.getIsMuted());
	const [shakeScreen, setShakeScreen] = (0, import_react.useState)(false);
	const [isExiting, setIsExiting] = (0, import_react.useState)(false);
	const [completedEventId, setCompletedEventId] = (0, import_react.useState)(null);
	const completedIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const isAdvancedGift = Boolean(currentEvent?.gift?.advancedConfig);
	const onCompleteRef = (0, import_react.useRef)(onComplete);
	onCompleteRef.current = onComplete;
	const onProgressRef = (0, import_react.useRef)(onProgress);
	onProgressRef.current = onProgress;
	const finishActiveCssEventRef = (0, import_react.useRef)(null);
	const handleUniversalGiftComplete = (0, import_react.useCallback)((finishedId) => {
		completedIdsRef.current.add(finishedId);
		setCompletedEventId(finishedId);
		onCompleteRef.current(finishedId);
	}, []);
	const resolvedGift = (0, import_react.useMemo)(() => currentEvent ? virtualGiftDatabase.resolveGiftMetadata(currentEvent.gift) : null, [currentEvent?.id]);
	(0, import_react.useEffect)(() => {
		return audioManager.subscribeMute(setIsMuted);
	}, []);
	const handlePrimaryShowcaseAnimationEnd = (0, import_react.useCallback)((e) => {
		if (e.target !== e.currentTarget) return;
		if (!currentEvent?.id) return;
		finishActiveCssEventRef.current?.(currentEvent.id, true);
	}, [currentEvent?.id]);
	(0, import_react.useEffect)(() => {
		const eventId = currentEvent?.id;
		if (!eventId || !currentEvent || isAdvancedGift || layer === "background" || completedIdsRef.current.has(eventId)) {
			finishActiveCssEventRef.current = null;
			setIsExiting(false);
			setShakeScreen(false);
			return;
		}
		const meta = virtualGiftDatabase.resolveGiftMetadata(currentEvent.gift);
		const isPrimaryShowcaseCss = !meta.isBannerOnly && PRIMARY_CSS_SHOWCASE_TYPES.has(meta.animationType);
		const durationMs = meta.isBannerOnly ? Math.min(2800, Math.max(1500, Number(meta.durationMs) || 2e3)) : Math.min(7800, Math.max(7e3, Number(meta.durationMs) || 7400));
		const fadeLeadMs = meta.isBannerOnly ? 260 : 420;
		const startedAt = Date.now();
		const fadeAtMs = startedAt + Math.max(200, durationMs - fadeLeadMs);
		const safetyDeadlineMs = startedAt + (isPrimaryShowcaseCss ? durationMs + 4200 : durationMs);
		let finished = false;
		let exitingTriggered = false;
		setIsExiting(false);
		onProgressRef.current?.(eventId, 0, durationMs);
		const rawGiftVol = Number(currentEvent.gift?.volume ?? currentEvent.gift?.advancedConfig?.volume);
		const giftVolFraction = Number.isFinite(rawGiftVol) ? Math.min(1, Math.max(0, rawGiftVol / 100)) : 1;
		if (!roomSpeakerMuted && giftVolFraction > .001) try {
			Promise.resolve(virtualGiftDatabase.playGiftAudio(meta, {
				comboCount: currentEvent.comboCount,
				volume: Math.min(1, Math.max(0, giftVolFraction * (preserveVoiceAudio ? .92 : 1)))
			})).catch(() => {});
		} catch {}
		let shakeTimer = null;
		if (!meta.isBannerOnly && meta.triggersScreenShake) {
			setShakeScreen(true);
			shakeTimer = setTimeout(() => setShakeScreen(false), 480);
		} else setShakeScreen(false);
		let fadeTimer = null;
		let completeTimer = null;
		let exitFinalizeTimer = null;
		let watchdogPoll = null;
		const finishOnce = () => {
			if (finished) return;
			finished = true;
			finishActiveCssEventRef.current = null;
			completedIdsRef.current.add(eventId);
			if (completedIdsRef.current.size > 80) {
				const firstKey = completedIdsRef.current.values().next().value;
				if (firstKey) completedIdsRef.current.delete(firstKey);
			}
			if (shakeTimer) clearTimeout(shakeTimer);
			if (fadeTimer) clearTimeout(fadeTimer);
			if (completeTimer) clearTimeout(completeTimer);
			if (exitFinalizeTimer) clearTimeout(exitFinalizeTimer);
			if (watchdogPoll) clearInterval(watchdogPoll);
			setCompletedEventId(eventId);
			setIsExiting(false);
			setShakeScreen(false);
			onCompleteRef.current(eventId);
		};
		const triggerNaturalComplete = (targetId, withChromeFade = true) => {
			if (finished || targetId !== eventId) return;
			if (withChromeFade && !exitingTriggered) {
				exitingTriggered = true;
				setIsExiting(true);
				if (exitFinalizeTimer) clearTimeout(exitFinalizeTimer);
				exitFinalizeTimer = setTimeout(finishOnce, 280);
				return;
			}
			finishOnce();
		};
		finishActiveCssEventRef.current = triggerNaturalComplete;
		const checkWallClock = () => {
			if (finished) return;
			const now = Date.now();
			const elapsed = now - startedAt;
			onProgressRef.current?.(eventId, Math.min(elapsed, durationMs), durationMs);
			if (now >= safetyDeadlineMs) {
				finishOnce();
				return;
			}
			if (!isPrimaryShowcaseCss && now >= fadeAtMs && !exitingTriggered) {
				exitingTriggered = true;
				setIsExiting(true);
			}
		};
		if (!isPrimaryShowcaseCss) fadeTimer = setTimeout(() => {
			if (!finished && !exitingTriggered) {
				exitingTriggered = true;
				setIsExiting(true);
			}
		}, Math.max(200, durationMs - fadeLeadMs));
		completeTimer = setTimeout(finishOnce, safetyDeadlineMs - startedAt);
		watchdogPoll = setInterval(checkWallClock, 500);
		window.addEventListener("focus", checkWallClock);
		window.addEventListener("pageshow", checkWallClock);
		document.addEventListener("visibilitychange", checkWallClock);
		return () => {
			finished = true;
			finishActiveCssEventRef.current = null;
			if (shakeTimer) clearTimeout(shakeTimer);
			if (fadeTimer) clearTimeout(fadeTimer);
			if (completeTimer) clearTimeout(completeTimer);
			if (exitFinalizeTimer) clearTimeout(exitFinalizeTimer);
			if (watchdogPoll) clearInterval(watchdogPoll);
			window.removeEventListener("focus", checkWallClock);
			window.removeEventListener("pageshow", checkWallClock);
			document.removeEventListener("visibilitychange", checkWallClock);
		};
	}, [
		currentEvent?.id,
		isAdvancedGift,
		layer
	]);
	const handleToggleMute = (e) => {
		e.stopPropagation();
		audioManager.unlock();
		const muted = audioManager.toggleMute();
		setIsMuted(muted);
	};
	const rosePetals = (0, import_react.useMemo)(() => {
		return Array.from({ length: 16 }).map((_, i) => ({
			id: i,
			left: `${(i * 5.8 + 4) % 94}%`,
			drift: `${(i % 5 - 2) * 35}px`,
			delay: `${i % 6 * .14}s`,
			size: `${15 + i % 4 * 3}px`,
			rotate: `${i * 45 % 360}deg`
		}));
	}, [currentEvent?.id]);
	const neonHearts = (0, import_react.useMemo)(() => {
		return Array.from({ length: 14 }).map((_, i) => ({
			id: i,
			left: `${(i * 6.5 + 5) % 92}%`,
			delay: `${i % 5 * .15}s`,
			scale: .7 + i % 4 * .18
		}));
	}, [currentEvent?.id]);
	const fireworks = (0, import_react.useMemo)(() => {
		return [
			{
				x: "22%",
				y: "26%",
				border: "border-pink-400",
				delay: "0.25s"
			},
			{
				x: "72%",
				y: "22%",
				border: "border-amber-300",
				delay: "0.65s"
			},
			{
				x: "48%",
				y: "18%",
				border: "border-cyan-300",
				delay: "1.05s"
			},
			{
				x: "32%",
				y: "34%",
				border: "border-emerald-300",
				delay: "1.45s"
			},
			{
				x: "66%",
				y: "30%",
				border: "border-purple-400",
				delay: "1.85s"
			}
		];
	}, [currentEvent?.id]);
	if (currentEvent && isAdvancedGift) {
		if (currentEvent.id === completedEventId || completedIdsRef.current.has(currentEvent.id)) return null;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UniversalGiftPlayer, {
			event: currentEvent,
			layer,
			slotIndex,
			forceMuted: false,
			voiceSafeAudio: preserveVoiceAudio,
			roomSpeakerMuted,
			onComplete: handleUniversalGiftComplete,
			onDurationDetected,
			onProgress
		});
	}
	if (layer === "background") return null;
	if (!currentEvent || !resolvedGift || currentEvent.id === completedEventId || completedIdsRef.current.has(currentEvent.id)) return null;
	const { senderName, senderAvatar, senderVipTier = 1, recipientName, comboCount, quantity } = currentEvent;
	const gift = resolvedGift;
	const totalCoins = gift.costInCoins * quantity;
	const isSmallBannerOnly = gift.isBannerOnly;
	const shakeClassName = !isSmallBannerOnly && shakeScreen && gift.screenShakeClassName ? gift.screenShakeClassName : "";
	const primaryAnimClass = gift.animationClassName;
	if (isSmallBannerOnly) {
		const bannerTopPx = 64 + Math.max(0, slotIndex) * 56;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			style: { top: `${bannerTopPx}px` },
			className: `fixed inset-x-0 z-[55] pointer-events-none px-3 sm:px-6 transition-all duration-300 ${isExiting ? "opacity-0 -translate-y-2 scale-95" : "opacity-100 translate-y-0 scale-100"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-full max-w-md mx-auto rounded-2xl p-[1.5px] bg-gradient-to-r from-amber-400/90 via-[#EC4899] to-[#7928CA] shadow-[0_6px_24px_rgba(236,72,153,0.45)] animate-slide-up",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[14.5px] bg-[#120B24]/95 backdrop-blur-xl px-3 py-2 flex items-center justify-between gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: senderAvatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
							alt: senderName,
							className: "w-8 h-8 rounded-full object-cover border border-amber-400/80 shrink-0"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 text-[11px] truncate",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-black text-amber-300 truncate max-w-[105px]",
										children: senderName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-400 text-[10px]",
										children: "sent"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-pink-200 truncate max-w-[95px]",
										children: gift.name
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-[10px] text-zinc-300 truncate",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["to ", recipientName] }),
									quantity > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-1.5 rounded-full bg-pink-500/25 text-pink-200 font-black",
										children: ["x", quantity]
									}),
									comboCount > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-1.5 rounded-full bg-amber-500/25 text-amber-200 font-black",
										children: ["Combo x", comboCount]
									})
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 shrink-0",
						children: [gift.thumbnailUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: gift.thumbnailUrl,
							alt: gift.name,
							className: "w-8 h-8 rounded-lg object-contain"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-2xl",
							children: gift.icon
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] font-black text-amber-300 whitespace-nowrap",
							children: [
								"+",
								totalCoins.toLocaleString(),
								" 💰"
							]
						})]
					})]
				})
			})
		}, currentEvent.id);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `fixed inset-0 z-[55] pointer-events-none flex flex-col justify-between overflow-hidden transition-opacity duration-400 ${isExiting ? "opacity-0" : "opacity-100"} ${shakeClassName}`,
		children: [
			!roomSpeakerMuted && slotIndex === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute top-24 right-4 z-50 pointer-events-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: handleToggleMute,
					title: isMuted ? "Unmute Gift SFX" : "Mute Gift SFX",
					className: "flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-semibold hover:bg-black/80 transition-all cursor-pointer shadow-lg",
					children: isMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-3.5 h-3.5 text-zinc-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] text-zinc-300",
						children: "SFX Off"
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] text-amber-300 font-bold",
						children: "SFX On"
					})] })
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-3 sm:px-6 w-full max-w-lg mx-auto",
				style: { paddingTop: `${64 + Math.max(0, slotIndex) * 68}px` },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative rounded-2xl p-[2px] bg-gradient-to-r from-amber-400 via-[#EC4899] to-[#7928CA] shadow-[0_0_30px_rgba(236,72,153,0.55)] animate-slide-up",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[14px] bg-[#120B24]/95 backdrop-blur-xl px-3.5 py-2.5 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex-shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: senderAvatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
									alt: senderName,
									className: "w-10 h-10 rounded-full object-cover border-2 border-amber-400 shadow-md"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute -bottom-1 -right-1 px-1 rounded bg-gradient-to-r from-amber-500 to-amber-700 text-[8px] font-black text-black shadow",
									children: ["VIP ", senderVipTier]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 flex-wrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-black text-amber-300 truncate max-w-[120px]",
											children: senderName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400",
											children: "sent to"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-bold text-white truncate max-w-[100px]",
											children: recipientName
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 mt-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-purple-200",
										children: gift.name
									}), quantity > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] font-black px-1.5 py-0.2 rounded-full bg-pink-500/30 text-pink-300 border border-pink-500/40",
										children: ["x", quantity]
									})]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 flex-shrink-0",
							children: [gift.thumbnailUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: gift.thumbnailUrl,
								alt: gift.name,
								className: "w-10 h-10 rounded-xl object-contain drop-shadow-[0_0_10px_rgba(255,215,0,0.65)]"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-3xl drop-shadow-[0_0_10px_rgba(255,215,0,0.65)]",
								children: gift.icon
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs font-black text-amber-400 flex items-center gap-0.5 justify-end",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["+", totalCoins.toLocaleString()] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px]",
										children: "💰"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[9px] text-zinc-400 font-semibold uppercase tracking-wider",
									children: gift.tier
								})]
							})]
						})]
					})
				})
			}),
			comboCount > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `absolute top-32 left-4 z-40 ${gift.comboAnimationClassName}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `relative flex items-center gap-2.5 px-4 py-2 rounded-2xl border shadow-[0_0_28px_rgba(239,68,68,0.65)] ${comboCount >= 10 ? "bg-gradient-to-r from-red-600 via-amber-500 to-purple-700 border-yellow-200/80" : comboCount >= 5 ? "bg-gradient-to-r from-[#7928CA] via-[#EC4899] to-amber-500 border-pink-300/75" : "bg-gradient-to-r from-orange-600 via-amber-500 to-rose-600 border-yellow-300/60"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-5 h-5 text-yellow-200 fill-current shrink-0" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[10px] font-black uppercase tracking-widest text-yellow-100",
							children: comboCount >= 10 ? "LEGENDARY STREAK" : comboCount >= 5 ? "MEGA COMBO" : "RAPID COMBO"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-2xl font-black italic tracking-tighter text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tabular-nums",
								children: ["x ", comboCount]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-bold text-white/90 truncate max-w-[90px]",
								children: [
									gift.icon,
									" ",
									gift.name
								]
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xl shrink-0",
							children: "🔥"
						})
					]
				})
			}, `overlay-combo-${gift.id}-${comboCount}`),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex-1 flex items-center justify-center pointer-events-none",
				style: { opacity: Number.isFinite(Number(currentEvent.gift?.opacity)) ? Math.min(1, Math.max(0, Number(currentEvent.gift?.opacity) / 100)) : 1 },
				children: [
					gift.animationType === "heart" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full h-full flex items-center justify-center overflow-hidden",
						children: [rosePetals.map((petal) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute text-xl animate-petal pointer-events-none",
							style: {
								left: petal.left,
								top: "-30px",
								animationDelay: petal.delay,
								"--drift-x": petal.drift,
								fontSize: petal.size,
								transform: `rotate(${petal.rotate})`
							},
							children: gift.icon || "💖"
						}, petal.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `relative flex flex-col items-center justify-center ${primaryAnimClass}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute w-60 h-60 rounded-full bg-rose-500/20 blur-3xl" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative text-8xl sm:text-9xl drop-shadow-[0_0_40px_rgba(244,63,94,0.85)]",
									children: gift.icon || "💖"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 px-4 py-1.5 rounded-full bg-rose-950/85 border border-rose-500/40 backdrop-blur-md shadow-xl text-rose-200 text-xs font-black tracking-widest uppercase flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-rose-400" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: gift.name }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-rose-400" })
									]
								})
							]
						})]
					}),
					gift.animationType === "sparkle" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full h-full flex items-center justify-center overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute w-56 h-56 rounded-full border-4 border-pink-500 animate-shockwave" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute w-56 h-56 rounded-full border-4 border-purple-400 animate-shockwave",
								style: { animationDelay: "0.4s" }
							}),
							neonHearts.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-10 animate-float-heart text-2xl",
								style: {
									left: h.left,
									animationDelay: h.delay,
									transform: `scale(${h.scale})`
								},
								children: gift.icon || "✨"
							}, h.id)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `relative flex flex-col items-center justify-center ${primaryAnimClass}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute w-64 h-64 rounded-full bg-pink-500/25 blur-3xl" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "relative text-8xl sm:text-9xl drop-shadow-[0_0_50px_rgba(236,72,153,0.9)]",
										children: gift.icon || "✨"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-4 px-5 py-2 rounded-2xl bg-[#2A0E3B]/90 border border-pink-500/50 backdrop-blur-md shadow-2xl text-pink-200 text-sm font-black tracking-wider uppercase flex items-center gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"✨ ",
											gift.name,
											" ✨"
										] })
									})
								]
							})
						]
					}),
					gift.animationType === "ring" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative w-full h-full flex items-center justify-center overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `relative flex flex-col items-center justify-center ${primaryAnimClass}`,
							style: PRIMARY_CSS_SHOWCASE_STYLE,
							onAnimationEnd: handlePrimaryShowcaseAnimationEnd,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute w-72 h-72 rounded-full bg-cyan-400/20 blur-3xl" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-8xl sm:text-9xl drop-shadow-[0_0_45px_rgba(34,211,238,0.85)]",
									children: "💍"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 px-5 py-2 rounded-2xl bg-[#091E33]/90 border border-cyan-400/60 backdrop-blur-md shadow-2xl text-cyan-200 text-xs font-black tracking-widest uppercase flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-cyan-300" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Eternal Diamond Sparkle" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-cyan-300" })
									]
								})
							]
						})
					}),
					gift.animationType === "crown" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative w-full h-full flex items-center justify-center overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `relative flex flex-col items-center justify-center ${primaryAnimClass}`,
							style: PRIMARY_CSS_SHOWCASE_STYLE,
							onAnimationEnd: handlePrimaryShowcaseAnimationEnd,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute w-72 h-72 rounded-full bg-amber-400/25 blur-3xl" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-8xl sm:text-9xl drop-shadow-[0_0_55px_rgba(251,191,36,0.95)]",
									children: "👑"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 px-6 py-2 rounded-2xl bg-gradient-to-r from-amber-600 via-yellow-400 to-amber-600 p-[2px] shadow-[0_0_26px_rgba(251,191,36,0.7)]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-4 py-1.5 rounded-[14px] bg-black/90 backdrop-blur-md flex items-center gap-2 text-yellow-300 font-black text-xs uppercase tracking-widest",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-4 h-4 text-yellow-400" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Imperial Alpha Crown" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-4 h-4 text-yellow-400" })
										]
									})
								})
							]
						})
					}),
					gift.animationType === "car" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative w-full h-full flex items-center justify-center overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `relative flex flex-col items-center justify-center ${primaryAnimClass}`,
							style: PRIMARY_CSS_SHOWCASE_STYLE,
							onAnimationEnd: handlePrimaryShowcaseAnimationEnd,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -left-12 -right-12 bottom-0 h-12 bg-purple-600/35 blur-2xl rounded-full" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-8xl sm:text-9xl drop-shadow-[0_0_50px_rgba(168,85,247,0.9)] transform -scale-x-100",
									children: "🏎️"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 px-6 py-2 rounded-2xl bg-[#1E0B36]/90 border border-purple-500/70 backdrop-blur-md shadow-[0_0_24px_rgba(168,85,247,0.75)] text-purple-200 text-xs font-black tracking-widest uppercase flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-4 h-4 text-cyan-400" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cyber Supercar Twin-Turbo" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-4 h-4 text-pink-400" })
									]
								})
							]
						})
					}),
					gift.animationType === "yacht" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full h-full flex items-center justify-center overflow-hidden",
						children: [fireworks.map((fw, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `absolute w-24 h-24 rounded-full border-4 ${fw.border} animate-shockwave pointer-events-none`,
							style: {
								left: fw.x,
								top: fw.y,
								animationDelay: fw.delay,
								animationFillMode: "forwards",
								animationIterationCount: 1
							}
						}, idx)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `relative flex flex-col items-center justify-center ${primaryAnimClass}`,
							style: PRIMARY_CSS_SHOWCASE_STYLE,
							onAnimationEnd: handlePrimaryShowcaseAnimationEnd,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute w-80 h-40 -bottom-4 bg-cyan-500/20 blur-2xl rounded-full" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-8xl sm:text-9xl drop-shadow-[0_0_45px_rgba(6,182,212,0.85)]",
									children: "🛥️"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4 px-6 py-2 rounded-2xl bg-[#081F2C]/90 border border-cyan-400/60 backdrop-blur-md shadow-2xl text-cyan-200 text-xs font-black tracking-widest uppercase flex items-center gap-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🥂 VIP Royal Yacht Cruise 🎆" })
								})
							]
						})]
					}),
					gift.animationType === "rocket" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative w-full h-full flex items-center justify-center overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `relative flex flex-col items-center justify-center ${primaryAnimClass}`,
							style: PRIMARY_CSS_SHOWCASE_STYLE,
							onAnimationEnd: handlePrimaryShowcaseAnimationEnd,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-8xl sm:text-9xl drop-shadow-[0_0_60px_rgba(249,115,22,0.95)]",
									children: "🚀"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-14 h-24 bg-gradient-to-t from-transparent via-yellow-400 to-orange-600 rounded-full blur-md -mt-4 opacity-90" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 px-6 py-2 rounded-2xl bg-[#1A0B2E]/90 border border-orange-500/70 backdrop-blur-md shadow-[0_0_28px_rgba(249,115,22,0.75)] text-orange-200 text-xs font-black tracking-widest uppercase flex items-center gap-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🌌 Galaxy Orbital Blast-Off 🌌" })
								})
							]
						})
					}),
					gift.animationType === "dragon" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative w-full h-full flex items-center justify-center overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `relative flex flex-col items-center justify-center ${primaryAnimClass}`,
							style: PRIMARY_CSS_SHOWCASE_STYLE,
							onAnimationEnd: handlePrimaryShowcaseAnimationEnd,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute w-88 h-88 rounded-full bg-red-600/20 blur-3xl" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-9xl sm:text-[140px] drop-shadow-[0_0_70px_rgba(239,68,68,0.95)] transform scale-x-[-1]",
									children: "🐉"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex items-center gap-1 text-3xl",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🔥" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🔥" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🔥" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🔥" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🔥" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 px-7 py-2.5 rounded-2xl bg-gradient-to-r from-red-600 via-amber-500 to-red-600 p-[2px] shadow-[0_0_36px_rgba(239,68,68,0.85)]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-5 py-1.5 rounded-[14px] bg-black/95 backdrop-blur-md flex items-center gap-2 text-yellow-300 font-black text-xs uppercase tracking-widest",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-4 h-4 text-red-500" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mythic Imperial Dragon Roar" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-4 h-4 text-red-500" })
										]
									})
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 w-full pointer-events-none" })
		]
	}, currentEvent.id);
});
// src/components/live/GiftBoxMedia.tsx
/**
* Resolves the PNG / static preview image URL for a gift so the Gift Box ALWAYS
* shows the Admin-uploaded PNG picture instead of a generic gift box emoji.
*/
function resolveGiftThumbUrl(gift) {
	if (!gift) return "";
	const raw = gift.thumbnailUrl || gift.advancedConfig?.thumbnailUrl || gift.advancedConfig?.previewImageUrl || (gift.advancedConfig?.thumbnailAssetId ? toFirestoreGiftAssetUrl(gift.advancedConfig.thumbnailAssetId) : "") || "";
	return normalizeDeployedAssetRuntimeUrl(raw);
}
/**
* Renders the gift's uploaded PNG picture in the Gift Box & footer (supporting both
* standard HTTP/bundled URLs and Firestore `gift_media_assets` chunked thumbnails),
* falling back to the emoji icon only if no PNG exists or the image fails to load.
*/
var GiftIconImage = import_react.memo(({ gift, className = "w-9 h-9 object-contain mb-1", emojiClassName = "text-2xl mb-1" }) => {
	const thumbUrl = resolveGiftThumbUrl(gift);
	const isFirestoreThumb = isFirestoreGiftAssetUrl(thumbUrl);
	const [resolvedSrc, setResolvedSrc] = (0, import_react.useState)(() => {
		if (!thumbUrl) return "";
		const cached = getCachedGiftMediaUrlSync(thumbUrl);
		if (cached) return cached;
		return isFirestoreThumb ? "" : thumbUrl;
	});
	const [failedUrl, setFailedUrl] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!thumbUrl) {
			setResolvedSrc("");
			return;
		}
		const cached = getCachedGiftMediaUrlSync(thumbUrl);
		if (cached) {
			setResolvedSrc(cached);
			return;
		}
		if (!isFirestoreThumb) {
			setResolvedSrc(thumbUrl);
			return;
		}
		let cancelled = false;
		setResolvedSrc("");
		downloadMediaUrlToCache(thumbUrl, `${gift.id}_thumb`).then((blobUrl) => {
			if (!cancelled && blobUrl) setResolvedSrc(blobUrl);
		});
		return () => {
			cancelled = true;
		};
	}, [
		thumbUrl,
		isFirestoreThumb,
		gift.id
	]);
	if (resolvedSrc && failedUrl !== resolvedSrc) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: resolvedSrc,
		alt: gift.name,
		loading: "lazy",
		decoding: "async",
		draggable: false,
		onError: () => setFailedUrl(resolvedSrc),
		className
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: emojiClassName,
		children: gift.icon || "🎁"
	});
});
/**
* Per-gift on-device cache indicator & quick single-gift download/retry button inside the Gift Box.
* Memoized and state-filtered so scrolling 20-50+ gift cards stays locked at 60fps.
*/
var GiftCacheBadge = import_react.memo(({ gift, cachedOverride, downloadingOverride, failedOverride }) => {
	const animUrl = getGiftPrimaryAnimationUrl(gift);
	const usesExternalState = cachedOverride !== void 0;
	const [status, setStatus] = (0, import_react.useState)(() => {
		if (!animUrl) return "idle";
		if (isGiftAnimationCached(gift)) return "cached";
		if (isGiftAnimationDownloading(gift)) return "downloading";
		if (isGiftAnimationFailed(gift)) return "failed";
		return "idle";
	});
	(0, import_react.useEffect)(() => {
		if (usesExternalState || !animUrl) return;
		return subscribeGiftMediaCache(() => {
			const next = isGiftAnimationCached(gift) ? "cached" : isGiftAnimationDownloading(gift) ? "downloading" : isGiftAnimationFailed(gift) ? "failed" : "idle";
			setStatus((prev) => prev === next ? prev : next);
		});
	}, [
		usesExternalState,
		animUrl,
		gift
	]);
	if (!animUrl) return null;
	const cached = usesExternalState ? Boolean(cachedOverride) : status === "cached";
	const downloading = usesExternalState ? Boolean(downloadingOverride) : status === "downloading";
	const failed = usesExternalState ? Boolean(failedOverride) : status === "failed";
	if (cached) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		title: "Saved on device for instant lag-free playback",
		className: "absolute bottom-1 right-1 z-10 w-4 h-4 rounded-full bg-emerald-500/90 text-white flex items-center justify-center pointer-events-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 stroke-[3]" })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		title: failed ? "Download failed — tap to retry" : downloading ? "Downloading gift animation..." : "Download animation to device for instant playback",
		onClick: (e) => {
			e.stopPropagation();
			if (failed) retryGiftDownload(gift);
			else downloadGiftToLocalCache(gift);
		},
		className: `absolute bottom-1 right-1 z-10 w-4 h-4 rounded-full border flex items-center justify-center cursor-pointer ${failed ? "bg-rose-600/90 hover:bg-rose-500 border-rose-300/60 text-white" : "bg-black/70 hover:bg-purple-600 border-white/25 text-zinc-200 hover:text-white"}`,
		children: downloading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-2.5 h-2.5 animate-spin text-amber-300" }) : failed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-2.5 h-2.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-2.5 h-2.5" })
	});
});
/**
* Compact on-device Gift Animation Cache bar shown inside the Gift Box header.
* Allows users to pre-download all animated WebM/SVGA gifts to persistent IndexedDB
* storage once so every live/party animation plays smoothly from local device storage.
*/
var GiftCacheBar = import_react.memo(({ gifts }) => {
	const [, setTick] = (0, import_react.useState)(0);
	const [isDownloadingAll, setIsDownloadingAll] = (0, import_react.useState)(false);
	const [progress, setProgress] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => subscribeGiftMediaCache(() => setTick((t) => t + 1)), []);
	const animatedGifts = gifts.filter((g) => Boolean(getGiftPrimaryAnimationUrl(g)));
	if (animatedGifts.length === 0) return null;
	const cachedCount = animatedGifts.filter((g) => isGiftAnimationCached(g)).length;
	const downloadingCount = animatedGifts.filter((g) => isGiftAnimationDownloading(g)).length;
	const failedCount = animatedGifts.filter((g) => isGiftAnimationFailed(g)).length;
	const allCached = cachedCount >= animatedGifts.length;
	const snapshot = getGiftMediaCacheSnapshot();
	const handleDownloadAll = async () => {
		if (isDownloadingAll) return;
		setIsDownloadingAll(true);
		setProgress({
			done: cachedCount,
			total: animatedGifts.length
		});
		try {
			await downloadAllGiftsToLocalCache(animatedGifts, (done, total) => {
				setProgress({
					done,
					total
				});
			});
		} finally {
			setIsDownloadingAll(false);
			setProgress(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-2 px-2.5 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1.5 min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "w-3.5 h-3.5 text-cyan-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-[10px] text-zinc-300 font-semibold truncate",
				children: [allCached ? `All ${animatedGifts.length} animations ready` : downloadingCount > 0 ? `Auto-downloading ${cachedCount}/${animatedGifts.length}...` : failedCount > 0 ? `${cachedCount}/${animatedGifts.length} ready • ${failedCount} failed` : `Cached ${cachedCount}/${animatedGifts.length} animations`, snapshot.totalBytes > 0 ? ` • ${formatCacheBytes(snapshot.totalBytes)}` : ""]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			disabled: isDownloadingAll || allCached,
			onClick: () => void handleDownloadAll(),
			className: `px-2.5 py-1 rounded-lg text-[10px] font-black flex items-center gap-1 shrink-0 ${allCached ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 cursor-default" : isDownloadingAll || downloadingCount > 0 ? "bg-amber-500/20 text-amber-200 border border-amber-400/30 cursor-wait" : failedCount > 0 ? "bg-rose-600 text-white active:scale-95 cursor-pointer" : "bg-gradient-to-r from-cyan-500 to-purple-600 text-white active:scale-95 cursor-pointer"}`,
			children: allCached ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ready" })] }) : isDownloadingAll || downloadingCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3 h-3 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: progress ? `${progress.done}/${progress.total}` : `${cachedCount}/${animatedGifts.length}` })] }) : failedCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Retry Failed" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Download All" })] })
		})]
	});
});
export { GiftAnimationOverlay as i, GiftCacheBar as n, GiftIconImage as r, GiftCacheBadge as t };
