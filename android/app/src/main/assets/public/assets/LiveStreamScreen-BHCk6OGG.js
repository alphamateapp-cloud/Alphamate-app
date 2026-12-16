const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/giftMediaCache-85JlIBUC.js","assets/rolldown-runtime-DQp2zzRu.js","assets/vendor-capacitor-BGfyiHk1.js","assets/vendor-icons-CXYAPVy5.js","assets/vendor-firebase-Bg6JgUV9.js","assets/firebase-D3HUfyKB.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { C as Trash2, En as Crown, Kn as Check, L as SlidersVertical, N as Sparkles, O as Swords, P as Smile, Q as Send, S as TrendingUp, Tt as MicOff, Un as ChevronRight, X as Settings, Y as Share2, Zt as Heart, _r as require_react, b as Trophy, c as VolumeX, d as VideoOff, f as Users, g as UserPlus, gn as Eye, i as WifiOff, l as Volume2, ln as Flame, n as X, nn as Gift, nt as RotateCcw, o as WandSparkles, ot as Radio, rt as Reply, sn as FlipHorizontal, t as Zap, u as Video, wt as Mic } from "./vendor-icons-CXYAPVy5.js";
import { a as __vitePreload, o as Capacitor } from "./vendor-capacitor-BGfyiHk1.js";
import { H as liveRtcRouter, Ht as DEFAULT_AVATAR_URL, Kt as safeImageSrc, Q as p2pStreamingEngine, U as partyRtcRouter, Ut as getHdImageUrl, Vt as audioManager, mt as VIRTUAL_GIFTS, n as useApp, tt as realtimeSocket } from "./AppContext-D4R39dWY.js";
import { F as LevelBadgeIcon, G as RefreshScopeButton, M as VipAvatarFrame, W as PullToRefresh, _ as copyToClipboard, l as formatLeaderboardScore } from "./index-CValhYCu.js";
import { r as require_jsx_runtime } from "./vendor-motion-CJEgEZs5.js";
import { B as joinLiveStreamViewer, Gt as updateLiveStreamFields, Ot as subscribeToLiveStreamMessages, V as leaveLiveStreamViewer, h as deleteLiveStreamFromFirestore, kt as subscribeToLiveStreamViewers, l as auth, m as db, ot as sendLiveStreamMessage } from "./firebase-D3HUfyKB.js";
import { $ as doc, z as onSnapshot } from "./vendor-firebase-Bg6JgUV9.js";
import { n as splitTextWithMentions, r as EmojiPickerPopover, t as applyChatAutoCorrect } from "./chatTextHelper-DdJE0hrE.js";
import { a as FastGiftDrawer, n as subscribeToLiveHeartCount, o as RoomViewersModal, r as subscribeToLiveHeartEvents, s as UserActionSheetModal, t as sendLiveHeart } from "./liveHeartService-WKa8EsqZ.js";
import { i as GiftAnimationOverlay } from "./GiftBoxMedia-BrZDDOWu.js";
import { D as resolveGiftWithOfficialCatalog, c as hydrateGiftMediaCacheIndex, p as syncAdminGiftsCache } from "./giftMediaCache-85JlIBUC.js";
import { i as GEMINI_ASSISTANT_NAME, t as GEMINI_ASSISTANT_AVATAR } from "./geminiChatService-7okxSZpW.js";
// src/components/common/NetworkLatencyMonitor.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function classifyTier(params) {
	const { rttMs, packetLossPct, txQuality, connectionState, isOffline } = params;
	const normState = connectionState.toLowerCase();
	if (isOffline || normState === "failed" || normState === "disconnected" || txQuality >= 5 || packetLossPct !== null && packetLossPct >= 10 || rttMs !== null && rttMs > 650) return "poor";
	if (normState === "reconnecting" || normState === "connecting" || txQuality === 4 || packetLossPct !== null && packetLossPct >= 4 || rttMs !== null && rttMs > 280) return "fair";
	return "good";
}
function formatAgoraQualityLabel(txQuality) {
	switch (txQuality) {
		case 1: return "Excellent";
		case 2: return "Good";
		case 3: return "Fair";
		case 4: return "Poor";
		case 5: return "Very Poor";
		case 6: return "Down";
		default: return "Measuring";
	}
}
var NetworkLatencyMonitor = ({ mode, sessionId, enabled = true, className = "" }) => {
	const [snapshot, setSnapshot] = (0, import_react.useState)({
		rttMs: null,
		packetLossPct: null,
		txQuality: 0,
		connectionState: "connecting",
		tier: "good",
		isOffline: typeof navigator !== "undefined" ? navigator.onLine === false : false
	});
	const [showPopover, setShowPopover] = (0, import_react.useState)(false);
	const containerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!enabled || !sessionId) return;
		let cancelled = false;
		const sampleNow = async () => {
			if (cancelled) return;
			const isOffline = typeof navigator !== "undefined" && navigator.onLine === false;
			let rttMs = null;
			let packetLossPct = null;
			let txQuality = 0;
			let connectionState = "connected";
			if (mode === "solo_live") {
				const stats = await liveRtcRouter.getHostNetworkLatencyStats(sessionId);
				rttMs = stats.rttMs;
				packetLossPct = stats.packetLossPct;
				connectionState = stats.connectionState;
			} else {
				const stats = partyRtcRouter.getNetworkLatencyStats(sessionId);
				rttMs = stats.rttMs;
				txQuality = stats.txQuality;
				connectionState = stats.connectionState;
			}
			if (cancelled) return;
			const tier = classifyTier({
				rttMs,
				packetLossPct,
				txQuality,
				connectionState,
				isOffline
			});
			setSnapshot((prev) => {
				if (prev.rttMs === rttMs && prev.packetLossPct === packetLossPct && prev.txQuality === txQuality && prev.connectionState === connectionState && prev.tier === tier && prev.isOffline === isOffline) return prev;
				return {
					rttMs,
					packetLossPct,
					txQuality,
					connectionState,
					tier,
					isOffline
				};
			});
		};
		const handleOnlineChange = () => {
			sampleNow();
		};
		window.addEventListener("online", handleOnlineChange);
		window.addEventListener("offline", handleOnlineChange);
		sampleNow();
		const timer = setInterval(() => {
			sampleNow();
		}, 8e3);
		return () => {
			cancelled = true;
			clearInterval(timer);
			window.removeEventListener("online", handleOnlineChange);
			window.removeEventListener("offline", handleOnlineChange);
		};
	}, [
		enabled,
		mode,
		sessionId
	]);
	(0, import_react.useEffect)(() => {
		if (!showPopover) return;
		const handleOutside = (e) => {
			if (containerRef.current && !containerRef.current.contains(e.target)) setShowPopover(false);
		};
		document.addEventListener("mousedown", handleOutside);
		document.addEventListener("touchstart", handleOutside);
		return () => {
			document.removeEventListener("mousedown", handleOutside);
			document.removeEventListener("touchstart", handleOutside);
		};
	}, [showPopover]);
	const theme = (0, import_react.useMemo)(() => {
		if (snapshot.tier === "poor") return {
			litBars: 1,
			barColor: "bg-rose-500",
			border: "border-rose-500/45",
			text: "text-rose-300",
			label: snapshot.isOffline ? "Offline" : "Unstable"
		};
		if (snapshot.tier === "fair") return {
			litBars: 2,
			barColor: "bg-amber-400",
			border: "border-amber-400/45",
			text: "text-amber-300",
			label: "Moderate Lag"
		};
		return {
			litBars: 3,
			barColor: "bg-emerald-400",
			border: "border-emerald-400/35",
			text: "text-emerald-300",
			label: "Stable"
		};
	}, [snapshot.tier, snapshot.isOffline]);
	if (!enabled || !sessionId) return null;
	const rttDisplay = snapshot.isOffline ? "Off" : snapshot.rttMs !== null ? `${snapshot.rttMs}ms` : "--";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: containerRef,
		className: `relative inline-flex items-center shrink-0 ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: (e) => {
				e.stopPropagation();
				setShowPopover((prev) => !prev);
			},
			"aria-label": `Network status: ${theme.label}, latency ${rttDisplay}`,
			title: `Network ${theme.label} (${rttDisplay})`,
			className: `flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/65 backdrop-blur-md border ${theme.border} hover:bg-black/80 transition-colors cursor-pointer`,
			children: [snapshot.isOffline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-3 h-3 text-rose-400 animate-pulse" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-end gap-[2px] h-3",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-[3px] h-1.5 rounded-[1px] transition-colors ${theme.litBars >= 1 ? `${theme.barColor} ${snapshot.tier === "poor" ? "animate-pulse" : ""}` : "bg-white/20"}` }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-[3px] h-2.5 rounded-[1px] transition-colors ${theme.litBars >= 2 ? theme.barColor : "bg-white/20"}` }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-[3px] h-3 rounded-[1px] transition-colors ${theme.litBars >= 3 ? theme.barColor : "bg-white/20"}` })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `text-[9px] font-extrabold tabular-nums leading-none ${theme.text}`,
				children: rttDisplay
			})]
		}), showPopover && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "absolute right-0 top-full mt-1.5 w-48 rounded-2xl bg-[#140826]/95 backdrop-blur-xl border border-white/15 p-2.5 shadow-2xl z-50 text-left",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between mb-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[10px] font-black uppercase tracking-wider text-zinc-400",
					children: "Network Health"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `text-[10px] font-extrabold ${theme.text}`,
					children: theme.label
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1 text-[10px] text-zinc-300",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-zinc-400",
							children: "Latency (RTT)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold text-white tabular-nums",
							children: snapshot.rttMs !== null ? `${snapshot.rttMs} ms` : "Measuring…"
						})]
					}),
					mode === "solo_live" && snapshot.packetLossPct !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-zinc-400",
							children: "Packet Loss"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-bold text-white tabular-nums",
							children: [snapshot.packetLossPct, "%"]
						})]
					}),
					mode === "party_room" && snapshot.txQuality > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-zinc-400",
							children: "Uplink Signal"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold text-white",
							children: formatAgoraQualityLabel(snapshot.txQuality)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-zinc-400",
							children: "Transport"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-zinc-200 capitalize",
							children: snapshot.connectionState
						})]
					})
				]
			})]
		})]
	}) });
};
// src/components/stream/CameraFilterOverlay.tsx
var CAMERA_FILTER_PRESETS = [
	{
		id: "normal",
		name: "Normal",
		badge: "Original",
		description: "Natural true-to-life color reproduction without grading",
		cssFilter: () => "none",
		previewThumbnailColor: "linear-gradient(135deg, #2A2438, #161224)"
	},
	{
		id: "neon",
		name: "Neon",
		badge: "Neon Glow",
		description: "Vibrant neon purple and magenta saturation with sharpened contrast",
		cssFilter: (intensity) => {
			const factor = intensity / 100;
			return `contrast(${1 + factor * .35}) saturate(${1 + factor * 1.1}) hue-rotate(${factor * -15}deg) brightness(${1 + factor * .05})`;
		},
		overlayStyle: (intensity) => ({
			background: "radial-gradient(circle at 50% 40%, rgba(168, 85, 247, 0.22) 0%, rgba(236, 72, 153, 0.18) 55%, rgba(10, 5, 25, 0.4) 100%)",
			mixBlendMode: "screen",
			opacity: intensity / 100
		}),
		previewThumbnailColor: "linear-gradient(135deg, #7928CA, #EC4899)"
	},
	{
		id: "soft",
		name: "Soft",
		badge: "Soft Dream",
		description: "Dreamy pastel warmth, gentle diffused bloom, and smoothed skin tones",
		cssFilter: (intensity) => {
			const factor = intensity / 100;
			return `brightness(${1 + factor * .12}) contrast(${1 - factor * .12}) saturate(${1 + factor * .15}) sepia(${factor * .18})`;
		},
		overlayStyle: (intensity) => ({
			background: "linear-gradient(180deg, rgba(254, 215, 170, 0.25) 0%, rgba(244, 114, 182, 0.15) 60%, rgba(168, 85, 247, 0.1) 100%)",
			mixBlendMode: "soft-light",
			opacity: intensity / 100 * .85
		}),
		previewThumbnailColor: "linear-gradient(135deg, #FDE68A, #F472B6)"
	},
	{
		id: "bw",
		name: "Black & White",
		badge: "Cinematic B&W",
		description: "High-contrast noir monochrome with deep rich blacks and silver highlights",
		cssFilter: (intensity) => {
			const factor = intensity / 100;
			return `grayscale(${factor * 100}%) contrast(${1 + factor * .45}) brightness(${1 - factor * .04})`;
		},
		overlayStyle: (intensity) => ({
			background: "radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.08) 0%, rgba(0, 0, 0, 0.45) 100%)",
			mixBlendMode: "multiply",
			opacity: intensity / 100
		}),
		previewThumbnailColor: "linear-gradient(135deg, #FFFFFF, #1F2937)"
	},
	{
		id: "cyber",
		name: "Cyberpunk",
		badge: "Cyber Blue",
		description: "Futuristic electric cyan and violet matrix split-tone grading",
		cssFilter: (intensity) => {
			const factor = intensity / 100;
			return `contrast(${1 + factor * .3}) saturate(${1 + factor * .8}) hue-rotate(${factor * 35}deg)`;
		},
		overlayStyle: (intensity) => ({
			background: "radial-gradient(circle at 80% 20%, rgba(6, 182, 212, 0.3) 0%, rgba(147, 51, 234, 0.2) 60%, transparent 100%)",
			mixBlendMode: "color-dodge",
			opacity: intensity / 100
		}),
		previewThumbnailColor: "linear-gradient(135deg, #06B6D4, #7928CA)"
	},
	{
		id: "sunset",
		name: "Sunset Amber",
		badge: "Golden Hour",
		description: "Radiant golden hour amber hues with warm rose ambient glow",
		cssFilter: (intensity) => {
			const factor = intensity / 100;
			return `sepia(${factor * .35}) saturate(${1 + factor * .4}) brightness(${1 + factor * .08})`;
		},
		overlayStyle: (intensity) => ({
			background: "linear-gradient(135deg, rgba(245, 158, 11, 0.25) 0%, rgba(225, 29, 72, 0.2) 100%)",
			mixBlendMode: "overlay",
			opacity: intensity / 100
		}),
		previewThumbnailColor: "linear-gradient(135deg, #F59E0B, #E11D48)"
	}
];
/**
* CameraFilterOverlay
* Visual aesthetic color grading layer + Interactive control drawer
*/
var CameraFilterOverlay = ({ activePresetId, intensity, isOverlayOpen, onSelectPreset, onChangeIntensity, onClose }) => {
	const currentPreset = CAMERA_FILTER_PRESETS.find((p) => p.id === activePresetId) || CAMERA_FILTER_PRESETS[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		currentPreset.overlayStyle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 pointer-events-none transition-all duration-300 z-10",
			style: currentPreset.overlayStyle(intensity)
		}),
		currentPreset.id !== "normal" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 pointer-events-none z-10 transition-opacity duration-300",
			style: {
				background: "radial-gradient(circle at 50% 50%, transparent 60%, rgba(0, 0, 0, 0.55) 100%)",
				opacity: intensity / 100 * .7
			}
		}),
		currentPreset.id !== "normal" && !isOverlayOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute top-16 left-4 z-20 pointer-events-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-bold text-white shadow-lg animate-fade-in",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3 text-[#EC4899] animate-pulse" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentPreset.name }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-zinc-400 font-mono",
						children: [
							"(",
							intensity,
							"%)"
						]
					})
				]
			})
		}),
		isOverlayOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex flex-col justify-end pointer-events-auto animate-fade-in",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1",
				onClick: onClose
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md mx-auto rounded-t-3xl bg-[#140D26] border-t border-[#A855F7]/30 p-4 pb-6 shadow-2xl animate-slide-up select-none",
				onClick: (e) => e.stopPropagation(),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between pb-3 border-b border-[#A855F7]/15",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-8 h-8 rounded-xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white shadow-md",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "w-4 h-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold text-white flex items-center gap-1.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Camera Color Grading" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400",
								children: "Aesthetic live broadcast presets"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [currentPreset.id !== "normal" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									onSelectPreset("normal");
									onChangeIntensity(100);
								},
								className: "px-2.5 py-1 rounded-full bg-[#20143B] text-[10px] font-semibold text-zinc-300 hover:text-white border border-white/10",
								children: "Reset"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: onClose,
								className: "w-8 h-8 rounded-full bg-[#1C1236] flex items-center justify-center text-zinc-400 hover:text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "py-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-3 overflow-x-auto pb-1 scrollbar-none px-1",
							children: CAMERA_FILTER_PRESETS.map((preset) => {
								const isSelected = activePresetId === preset.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => onSelectPreset(preset.id),
									className: "flex flex-col items-center gap-1.5 shrink-0 group cursor-pointer focus:outline-none",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `relative w-16 h-20 rounded-2xl p-[2px] transition-all transform ${isSelected ? "bg-gradient-to-b from-[#A855F7] via-[#EC4899] to-[#F59E0B] scale-105 shadow-lg shadow-[#7928CA]/50" : "bg-zinc-800 hover:scale-102 border border-white/10"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "w-full h-full rounded-[14px] overflow-hidden flex flex-col justify-between p-1.5",
											style: { background: preset.previewThumbnailColor },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex justify-end",
												children: isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-4 h-4 rounded-full bg-[#EC4899] flex items-center justify-center shadow-md",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 text-white stroke-[3]" })
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[9px] font-black uppercase text-white drop-shadow tracking-wider text-center",
												children: preset.name
											})]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-[11px] font-semibold transition-colors ${isSelected ? "text-[#EC4899]" : "text-zinc-400 group-hover:text-zinc-200"}`,
										children: preset.name
									})]
								}, preset.id);
							})
						})
					}),
					currentPreset.id !== "normal" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-2 px-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs font-semibold mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-zinc-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersVertical, { className: "w-3.5 h-3.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Grading Intensity" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-amber-300 font-bold",
									children: [intensity, "%"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-zinc-500 font-medium",
										children: "Mild"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 20,
										max: 100,
										step: 1,
										value: intensity,
										onChange: (e) => onChangeIntensity(Number(e.target.value)),
										className: "flex-1 h-2 bg-[#20153D] rounded-lg appearance-none cursor-pointer accent-[#EC4899]"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-zinc-500 font-medium",
										children: "Vivid"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-[11px] text-zinc-400 bg-[#191030] p-2 rounded-xl border border-white/5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-white",
										children: [currentPreset.badge, ":"]
									}),
									" ",
									currentPreset.description
								]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "py-2 px-3 rounded-xl bg-[#181030] border border-white/5 text-center text-xs text-zinc-400",
						children: "✨ Original sensor mode — Select a preset above to apply real-time aesthetic color grading."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-[#A855F7]/15",
						children: [
							"neon",
							"soft",
							"bw"
						].map((id) => {
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									onSelectPreset(id);
									if (activePresetId !== id) onChangeIntensity(100);
								},
								className: `py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${activePresetId === id ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "bg-[#1C1236] text-zinc-300 hover:text-white border border-white/5"}`,
								children: id === "neon" ? "Neon" : id === "soft" ? "Soft" : "Black & White"
							}, id);
						})
					})
				]
			})]
		})
	] });
};
// src/components/live/LiveGiftComboCounter.tsx
var LiveGiftComboCounter = ({ combo, remainingMs, windowMs, canAffordNext, isHostBarLayout = false, onRapidSend, onDismiss }) => {
	if (!combo || remainingMs <= 0) return null;
	const pct = Math.max(0, Math.min(100, remainingMs / windowMs * 100));
	const count = combo.comboCount;
	const tier = count >= 10 ? {
		label: "LEGENDARY",
		border: "border-yellow-300/80",
		glow: "shadow-[0_0_28px_rgba(245,158,11,0.75)]",
		bg: "from-rose-600/95 via-amber-500/95 to-purple-700/95",
		badgeBg: "from-yellow-300 to-amber-500 text-black",
		bar: "from-yellow-300 via-white to-amber-400"
	} : count >= 5 ? {
		label: "MEGA COMBO",
		border: "border-pink-400/75",
		glow: "shadow-[0_0_24px_rgba(236,72,153,0.65)]",
		bg: "from-[#7928CA]/95 via-[#EC4899]/95 to-amber-500/90",
		badgeBg: "from-pink-400 to-amber-300 text-black",
		bar: "from-amber-300 via-pink-400 to-purple-300"
	} : count >= 2 ? {
		label: "HOT STREAK",
		border: "border-amber-400/70",
		glow: "shadow-[0_0_20px_rgba(249,115,22,0.55)]",
		bg: "from-[#2A1046]/95 via-[#9333EA]/90 to-[#EA580C]/90",
		badgeBg: "from-amber-400 to-orange-500 text-black",
		bar: "from-amber-300 to-orange-500"
	} : {
		label: "TAP COMBO",
		border: "border-[#A855F7]/65",
		glow: "shadow-[0_0_18px_rgba(168,85,247,0.45)]",
		bg: "from-[#180D30]/95 via-[#4C1D95]/90 to-[#9D174D]/90",
		badgeBg: "from-purple-400 to-pink-400 text-black",
		bar: "from-purple-400 to-pink-400"
	};
	const nextCost = combo.gift.coins * combo.unitQuantity;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `fixed right-3 z-40 pointer-events-auto select-none ${isHostBarLayout ? "bottom-28" : "bottom-16"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `relative w-52 rounded-2xl border ${tier.border} bg-gradient-to-br ${tier.bg} backdrop-blur-xl p-2.5 ${tier.glow}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: (e) => {
						e.stopPropagation();
						onDismiss();
					},
					"aria-label": "Dismiss gift combo counter",
					className: "absolute -top-2 -right-2 w-5 h-5 rounded-full bg-black/80 border border-white/25 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer shadow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: (e) => {
						e.stopPropagation();
						onRapidSend();
					},
					className: "w-full text-left flex items-center justify-between gap-2 active:scale-95 transition-transform cursor-pointer",
					title: `Tap rapidly to send ${combo.unitQuantity > 1 ? `${combo.unitQuantity}x ` : ""}${combo.gift.name} combo`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-xl bg-black/35 border border-white/20 flex items-center justify-center text-xl shrink-0 shadow-inner",
							children: combo.gift.icon
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded bg-gradient-to-r ${tier.badgeBg} text-[8px] font-black uppercase tracking-wider`,
										children: [count >= 5 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-2.5 h-2.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-2.5 h-2.5 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tier.label })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[11px] font-extrabold text-white truncate mt-0.5",
									children: [combo.gift.name, combo.unitQuantity > 1 ? ` x${combo.unitQuantity}` : ""]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[9.5px] font-bold text-amber-200/95",
									children: [
										"+",
										combo.totalCoins.toLocaleString(),
										" 💰 · ",
										canAffordNext ? `${nextCost.toLocaleString()} next` : "Low coins"
									]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "animate-combo-pop shrink-0 flex flex-col items-center justify-center px-2.5 py-1 rounded-xl bg-black/45 border border-yellow-300/50 shadow-lg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline gap-0.5 leading-none",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-black text-amber-300 italic",
								children: "x"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xl font-black italic tracking-tighter text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] tabular-nums",
								children: count
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[8px] font-extrabold uppercase tracking-wider text-yellow-200 flex items-center gap-0.5 mt-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-2.5 h-2.5 fill-current text-yellow-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tap" })]
						})]
					}, `hud-combo-${combo.gift.id}-${count}`)]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 h-1.5 w-full rounded-full bg-black/45 overflow-hidden border border-white/10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `h-full rounded-full bg-gradient-to-r ${tier.bar} transition-[width] duration-100 ease-linear`,
						style: { width: `${pct}%` }
					})
				})
			]
		})
	});
};
// src/components/live/TopGiversLeaderboard.tsx
var TopGiversLeaderboard = ({ givers, currentUser, onSelectUser, onOpenGiftDrawer }) => {
	const [showFullModal, setShowFullModal] = (0, import_react.useState)(false);
	const sortedGivers = [...givers].sort((a, b) => b.totalCoins - a.totalCoins);
	const top3 = sortedGivers.slice(0, 3);
	const totalSessionCoins = sortedGivers.reduce((acc, g) => acc + g.totalCoins, 0);
	const currentUserIndex = sortedGivers.findIndex((g) => g.user.id === currentUser.id);
	const currentUserStats = currentUserIndex !== -1 ? sortedGivers[currentUserIndex] : null;
	const currentUserRank = currentUserIndex !== -1 ? currentUserIndex + 1 : null;
	const rankStyles = [
		{
			badge: "🥇",
			label: "#1 Gold",
			glow: "shadow-[0_0_15px_rgba(251,191,36,0.6)]",
			border: "border-amber-400",
			bg: "from-amber-500/30 via-yellow-400/20 to-amber-600/30",
			podiumBg: "from-amber-500/40 to-yellow-600/40 border-amber-400",
			height: "h-28",
			textGrad: "from-amber-200 to-yellow-400",
			crownColor: "text-yellow-400"
		},
		{
			badge: "🥈",
			label: "#2 Silver",
			glow: "shadow-[0_0_15px_rgba(203,213,225,0.5)]",
			border: "border-slate-300",
			bg: "from-slate-400/30 via-zinc-300/20 to-slate-500/30",
			podiumBg: "from-slate-400/30 to-zinc-600/30 border-slate-300",
			height: "h-24",
			textGrad: "from-slate-200 to-zinc-300",
			crownColor: "text-slate-300"
		},
		{
			badge: "🥉",
			label: "#3 Bronze",
			glow: "shadow-[0_0_15px_rgba(217,119,6,0.5)]",
			border: "border-amber-700",
			bg: "from-amber-700/30 via-orange-600/20 to-amber-900/30",
			podiumBg: "from-amber-700/30 to-orange-800/30 border-amber-700",
			height: "h-20",
			textGrad: "from-amber-300 to-orange-400",
			crownColor: "text-amber-600"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "relative z-20 flex items-center max-w-full",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "inline-flex items-center gap-1 p-0.5 pl-1.5 pr-1 rounded-full bg-black/75 backdrop-blur-md border border-amber-400/25 shadow-md hover:border-amber-400/50 transition-all max-w-full",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: () => setShowFullModal(true),
					className: "flex items-center gap-1 cursor-pointer hover:opacity-90 transition-opacity",
					title: "View Full Top Givers Leaderboard",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-4 h-4 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center text-black shadow shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-2.5 h-2.5 text-black fill-current" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 pr-1 border-r border-white/15",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[8px] font-black text-amber-300 uppercase tracking-tight",
							children: "Top"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[8px] text-zinc-300 font-bold truncate",
							children: totalSessionCoins >= 1e6 ? formatLeaderboardScore(totalSessionCoins) : totalSessionCoins >= 1e3 ? `${(totalSessionCoins / 1e3).toFixed(1)}k` : totalSessionCoins
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1",
					children: [top3.map((giver, idx) => {
						const style = rankStyles[idx];
						const isCurrentUser = giver.user.id === currentUser.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: (e) => {
								e.stopPropagation();
								onSelectUser(giver.user);
							},
							className: `group relative flex items-center gap-0.5 p-0.5 pr-1 rounded-full bg-white/5 hover:bg-white/15 border ${style.border} ${style.glow} cursor-pointer transition-all ${isCurrentUser ? "ring-1 ring-pink-500" : ""}`,
							title: `#${idx + 1} ${giver.user.displayName}: ${giver.totalCoins.toLocaleString()} coins`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] drop-shadow shrink-0",
									children: style.badge
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: safeImageSrc(giver.user.avatar, DEFAULT_AVATAR_URL),
									alt: giver.user.displayName,
									className: "w-4 h-4 rounded-full object-cover shrink-0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] font-extrabold text-amber-300",
									children: giver.totalCoins >= 1e6 ? formatLeaderboardScore(giver.totalCoins) : giver.totalCoins >= 1e3 ? `${(giver.totalCoins / 1e3).toFixed(0)}k` : giver.totalCoins
								})
							]
						}, giver.user.id);
					}), top3.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[8px] text-zinc-400 italic px-1",
						children: "No gifts yet"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setShowFullModal(true),
					className: "w-4 h-4 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer transition-colors shrink-0",
					title: "Expand Full Leaderboard",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-2.5 h-2.5" })
				})
			]
		})
	}), showFullModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col justify-end animate-fade-in",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md mx-auto rounded-t-3xl bg-[#140C26] border-t border-amber-500/30 p-4 pb-6 shadow-2xl flex flex-col max-h-[85vh] animate-slide-up",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between pb-3 border-b border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center text-black shadow-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-4 h-4 fill-current" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-black text-white flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Broadcast Top Givers" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-400 animate-pulse" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-zinc-400",
							children: "Current Live Stream Session Leaderboard"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-black",
							children: ["💰 ", formatLeaderboardScore(totalSessionCoins)]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setShowFullModal(false),
							className: "w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto py-3 space-y-4",
					children: [top3.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-2 px-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-end justify-center gap-2 pt-6 pb-2",
							children: [
								top3[1] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => {
										onSelectUser(top3[1].user);
										setShowFullModal(false);
									},
									className: "flex flex-col items-center flex-1 cursor-pointer group",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative mb-1 flex items-center justify-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute -top-3 left-1/2 -translate-x-1/2 text-lg z-20",
												children: "🥈"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
												avatarUrl: top3[1].user.avatar,
												vipTier: top3[1].user.vipTier ?? 0,
												size: "md",
												showCrownBadge: false
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-center gap-1 my-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-black text-white truncate max-w-[70px] text-center",
												children: top3[1].user.displayName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
												level: top3[1].user.level ?? 0,
												size: "xs"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] font-extrabold text-amber-400",
											children: [formatLeaderboardScore(top3[1].totalCoins), " 💰"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full mt-2 h-16 rounded-t-xl bg-gradient-to-b from-slate-400/25 to-slate-700/40 border-t border-l border-r border-slate-300/40 flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xl font-black text-slate-300",
												children: "2"
											})
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 h-20" }),
								top3[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => {
										onSelectUser(top3[0].user);
										setShowFullModal(false);
									},
									className: "flex flex-col items-center flex-1 -mt-4 cursor-pointer group",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative mb-1 flex items-center justify-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute -top-5 left-1/2 -translate-x-1/2 text-2xl animate-bounce z-20",
												children: "👑"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
												avatarUrl: top3[0].user.avatar,
												vipTier: top3[0].user.vipTier ?? 0,
												size: "lg",
												showCrownBadge: true
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-center gap-1 my-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-black text-amber-300 truncate max-w-[85px] text-center",
												children: top3[0].user.displayName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
												level: top3[0].user.level ?? 0,
												size: "xs"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-black text-yellow-300",
											children: [formatLeaderboardScore(top3[0].totalCoins), " 💰"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "w-full mt-2 h-22 rounded-t-2xl bg-gradient-to-b from-amber-500/35 to-yellow-700/40 border-t border-l border-r border-amber-400/60 flex flex-col items-center justify-center shadow-[0_0_25px_rgba(251,191,36,0.3)]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-4 h-4 text-amber-300 fill-current mb-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-2xl font-black text-amber-300",
												children: "1"
											})]
										})
									]
								}) : null,
								top3[2] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => {
										onSelectUser(top3[2].user);
										setShowFullModal(false);
									},
									className: "flex flex-col items-center flex-1 cursor-pointer group",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative mb-1 flex items-center justify-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute -top-3 left-1/2 -translate-x-1/2 text-lg z-20",
												children: "🥉"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
												avatarUrl: top3[2].user.avatar,
												vipTier: top3[2].user.vipTier ?? 0,
												size: "md",
												showCrownBadge: false
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-center gap-1 my-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-black text-white truncate max-w-[70px] text-center",
												children: top3[2].user.displayName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
												level: top3[2].user.level ?? 0,
												size: "xs"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] font-extrabold text-amber-400",
											children: [formatLeaderboardScore(top3[2].totalCoins), " 💰"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full mt-2 h-12 rounded-t-xl bg-gradient-to-b from-amber-700/25 to-amber-900/40 border-t border-l border-r border-amber-700/40 flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xl font-black text-amber-600",
												children: "3"
											})
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 h-20" })
							]
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center py-8 text-zinc-400",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-10 h-10 mx-auto text-zinc-600 mb-2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-white",
								children: "No gifts sent yet this session!"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] mt-1",
								children: "Be the first to send a gift and claim Rank #1 👑"
							})
						]
					}), sortedGivers.length > 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] font-bold text-zinc-400 px-1 uppercase tracking-wider",
							children: "Contenders"
						}), sortedGivers.slice(3, 10).map((giver, idx) => {
							const rank = idx + 4;
							const isCurrentUser = giver.user.id === currentUser.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => {
									onSelectUser(giver.user);
									setShowFullModal(false);
								},
								className: `flex items-center justify-between p-2.5 rounded-2xl border transition-all cursor-pointer ${isCurrentUser ? "bg-gradient-to-r from-purple-900/40 to-pink-900/30 border-pink-500/50" : "bg-[#1C1236]/70 border-white/5 hover:border-white/20"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "w-6 text-center text-xs font-black text-zinc-400",
											children: ["#", rank]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: safeImageSrc(giver.user.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
												alt: giver.user.displayName,
												className: "w-9 h-9 rounded-full object-cover border border-white/10"
											}), giver.user.vipTier > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "absolute -bottom-1 -right-1 px-1 rounded bg-gradient-to-r from-amber-500 to-amber-700 text-[7px] font-black text-black",
												children: ["V", giver.user.vipTier]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-black text-white truncate",
														children: giver.user.displayName
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
														level: giver.user.level ?? 0,
														size: "xs"
													}),
													isCurrentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "px-1.5 py-0.2 rounded bg-pink-500/30 text-pink-300 text-[8px] font-black uppercase",
														children: "You"
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[10px] text-zinc-400",
												children: [
													giver.giftCount,
													" gift",
													giver.giftCount > 1 ? "s" : "",
													" sent"
												]
											})]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs font-black text-amber-400",
										children: [
											"+",
											formatLeaderboardScore(giver.totalCoins),
											" 💰"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[9px] text-zinc-400",
										children: "Session"
									})]
								})]
							}, giver.user.id);
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-3 border-t border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between p-2.5 rounded-2xl bg-gradient-to-r from-[#22123F] via-[#2A164D] to-[#1E0F38] border border-[#A855F7]/30 mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: safeImageSrc(currentUser.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
								alt: currentUser.displayName,
								className: "w-8 h-8 rounded-full object-cover border border-amber-400"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs font-black text-white flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentUser.displayName }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-400",
									children: currentUserRank ? `(Rank #${currentUserRank})` : "(Not on board yet)"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] text-amber-300 font-bold",
								children: currentUserStats ? `${formatLeaderboardScore(currentUserStats.totalCoins)} Coins Contributed` : "0 Coins Contributed this session"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-right",
							children: currentUserRank && currentUserRank <= 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "px-2 py-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 text-black text-[9px] font-black flex items-center gap-1 shadow",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3 h-3 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "TOP 3 PODIUM" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] text-pink-400 font-bold flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Climb Board" })]
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => {
							setShowFullModal(false);
							onOpenGiftDrawer();
						},
						className: "w-full py-3 rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white font-black text-xs shadow-lg shadow-[#7928CA]/50 hover:brightness-110 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send Gift & Climb Top Givers 🚀" })]
					})]
				})
			]
		})
	})] });
};
// src/components/live/LuckyDrawModal.tsx
var LUCKY_WHEEL_SLOTS = [
	{
		id: "1",
		name: "Mini Coins",
		coins: 10,
		icon: "🪙",
		chance: "35%",
		color: "#38BDF8"
	},
	{
		id: "2",
		name: "Lucky Rose",
		coins: 50,
		icon: "🌹",
		chance: "25%",
		color: "#F43F5E"
	},
	{
		id: "3",
		name: "Coin Pouch",
		coins: 100,
		icon: "💰",
		chance: "18%",
		color: "#F59E0B"
	},
	{
		id: "4",
		name: "Neon Heart",
		coins: 250,
		icon: "💖",
		chance: "10%",
		color: "#EC4899"
	},
	{
		id: "5",
		name: "Gold Pot",
		coins: 500,
		icon: "🍯",
		chance: "6%",
		color: "#EAB308"
	},
	{
		id: "6",
		name: "Royal Crown",
		coins: 1e3,
		icon: "👑",
		chance: "4%",
		color: "#A855F7"
	},
	{
		id: "7",
		name: "Super Mystery",
		coins: 2e3,
		icon: "💎",
		chance: "1.5%",
		color: "#6366F1"
	},
	{
		id: "8",
		name: "MEGA JACKPOT",
		coins: 5e3,
		icon: "🚀",
		chance: "0.5%",
		color: "#10B981",
		isJackpot: true
	}
];
var LuckyDrawModal = ({ isOpen, onClose, userCoins, onWinCoins, onSendBonusGiftToHost, hostName = "Host" }) => {
	const [spinCost, setSpinCost] = (0, import_react.useState)(20);
	const [isSpinning, setIsSpinning] = (0, import_react.useState)(false);
	const [selectedIndex, setSelectedIndex] = (0, import_react.useState)(0);
	const [rotation, setRotation] = (0, import_react.useState)(0);
	const [recentWin, setRecentWin] = (0, import_react.useState)(null);
	const [multiplier, setMultiplier] = (0, import_react.useState)(1);
	if (!isOpen) return null;
	const handleSpin = () => {
		if (userCoins < spinCost * multiplier) return;
		if (isSpinning) return;
		setIsSpinning(true);
		setRecentWin(null);
		const rand = Math.random() * 100;
		let targetSlot = 0;
		if (rand < 35) targetSlot = 0;
		else if (rand < 60) targetSlot = 1;
		else if (rand < 78) targetSlot = 2;
		else if (rand < 88) targetSlot = 3;
		else if (rand < 94) targetSlot = 4;
		else if (rand < 98) targetSlot = 5;
		else if (rand < 99.5) targetSlot = 6;
		else targetSlot = 7;
		const slotAngle = 360 / LUCKY_WHEEL_SLOTS.length;
		const targetAngle = 2160 + (LUCKY_WHEEL_SLOTS.length - targetSlot) * slotAngle;
		setRotation((prev) => prev + targetAngle);
		setSelectedIndex(targetSlot);
		setTimeout(() => {
			setIsSpinning(false);
			const prize = LUCKY_WHEEL_SLOTS[targetSlot];
			const totalCoinsWon = prize.coins * multiplier;
			setRecentWin(prize);
			onWinCoins(totalCoinsWon, prize.name);
		}, 3800);
	};
	const currentTotalCost = spinCost * multiplier;
	const canAfford = userCoins >= currentTotalCost;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-[340px] rounded-3xl bg-gradient-to-b from-[#1E0D38] via-[#140929] to-[#0A0417] border border-[#EC4899]/40 p-4 shadow-2xl shadow-purple-950/80 flex flex-col items-center animate-in fade-in zoom-in-95 duration-200",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-12 -left-12 w-36 h-36 rounded-full bg-[#EC4899]/30 blur-2xl pointer-events-none" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-12 -right-12 w-36 h-36 rounded-full bg-[#7928CA]/30 blur-2xl pointer-events-none" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full flex items-center justify-between pb-2 border-b border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-7 h-7 rounded-xl bg-gradient-to-tr from-amber-400 to-[#EC4899] flex items-center justify-center shadow-md",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-950" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-black text-white tracking-wide",
								children: "Live Lucky Draw"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-1.5 py-0.2 rounded-full bg-[#EC4899]/30 border border-[#EC4899]/60 text-[#EC4899] text-[8px] font-black uppercase",
								children: "Mini Game"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[9.5px] text-zinc-400",
							children: [
								"Spin to win coins & support ",
								hostName,
								"!"
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 flex items-center justify-center transition-all cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full flex items-center justify-between py-2 px-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/50 border border-amber-400/40 text-amber-300 text-[10.5px] font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🪙" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [userCoins.toLocaleString(), " Coins"] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1 bg-[#180E2E] p-0.5 rounded-full border border-white/10",
						children: [
							1,
							5,
							10
						].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => !isSpinning && setMultiplier(m),
							className: `px-2 py-0.5 rounded-full text-[9px] font-black transition-all cursor-pointer ${multiplier === m ? "bg-gradient-to-r from-amber-400 to-pink-500 text-black shadow-xs scale-105" : "text-zinc-400 hover:text-white"}`,
							children: ["x", m]
						}, m))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-56 h-56 my-2 flex items-center justify-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute -top-1.5 left-1/2 -translate-x-1/2 z-20 pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-0 h-0 border-l-[9px] border-l-transparent border-r-[9px] border-r-transparent border-t-[14px] border-t-amber-400 animate-pulse" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 rounded-full border-4 border-[#EC4899]/40 shadow-[0_0_20px_rgba(236,72,153,0.3)] pointer-events-none" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-full h-full rounded-full relative overflow-hidden transition-transform ease-out",
							style: {
								transform: `rotate(${rotation}deg)`,
								transitionDuration: isSpinning ? "3.8s" : "0s",
								transitionTimingFunction: "cubic-bezier(0.15, 0.9, 0.2, 1)"
							},
							children: LUCKY_WHEEL_SLOTS.map((slot, index) => {
								const angle = 360 / LUCKY_WHEEL_SLOTS.length * index;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute w-full h-full left-0 top-0 flex justify-center origin-center",
									style: { transform: `rotate(${angle}deg)` },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-2 flex flex-col items-center",
										style: { transformOrigin: "50% 112px" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xl drop-shadow",
											children: slot.icon
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[8.5px] font-black tracking-tight",
											style: { color: slot.color },
											children: slot.coins * multiplier
										})]
									})
								}, slot.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: handleSpin,
							disabled: isSpinning || !canAfford,
							className: `absolute z-10 w-15 h-15 rounded-full flex flex-col items-center justify-center shadow-xl transition-all active:scale-95 cursor-pointer border-2 ${canAfford ? "bg-gradient-to-tr from-[#EC4899] via-[#9333EA] to-amber-400 border-white text-white shadow-pink-500/50 hover:brightness-110" : "bg-zinc-800 border-zinc-600 text-zinc-500 cursor-not-allowed"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-black uppercase tracking-tight",
								children: isSpinning ? "..." : "SPIN"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[8px] font-bold opacity-90",
								children: [currentTotalCost, " 🪙"]
							})]
						})
					]
				}),
				recentWin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full mt-1.5 p-2 rounded-2xl bg-gradient-to-r from-amber-400/20 via-[#EC4899]/20 to-purple-500/20 border border-amber-400/40 text-center animate-bounce",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-lg",
									children: recentWin.icon
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-black text-amber-300",
									children: [
										"You Won ",
										(recentWin.coins * multiplier).toLocaleString(),
										" Coins!"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-yellow-300" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[9.5px] text-zinc-300 mt-0.5",
							children: "Credited directly to your Alpha Mate coin wallet!"
						}),
						onSendBonusGiftToHost && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								onSendBonusGiftToHost(recentWin.coins * multiplier);
								onClose();
							},
							className: "mt-1.5 px-3 py-1 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#7928CA] text-white text-[9.5px] font-black shadow hover:brightness-110 cursor-pointer flex items-center justify-center gap-1 mx-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Gift 50% to ", hostName] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full mt-2 flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 text-[9.5px] text-zinc-400",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Cost: ",
							currentTotalCost,
							" Coins"
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: handleSpin,
						disabled: isSpinning || !canAfford,
						className: `flex-1 h-9 rounded-xl font-black text-xs shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${canAfford ? "bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white hover:brightness-110 active:scale-95" : "bg-zinc-800 text-zinc-400 cursor-not-allowed"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSpinning ? "Spinning..." : `Spin Now (${currentTotalCost} 🪙)` })]
					})]
				})
			]
		})
	});
};
// src/services/liveCoHostPkService.ts
var LIVE_PK_DURATION_MS = 3e5;
function sanitizeCompactUser(u) {
	const id = String(u?.id || "").trim();
	const displayName = String(u?.displayName || u?.username || "Host").trim() || "Host";
	return {
		id,
		uniqueId: String(u?.uniqueId || id),
		username: String(u?.username || displayName.replace(/\s+/g, "_")),
		displayName,
		avatar: safeImageSrc(u?.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
		bio: "",
		followersCount: Number(u?.followersCount || 0),
		followingCount: Number(u?.followingCount || 0),
		likesCount: Number(u?.likesCount || 0),
		level: Number(u?.level ?? 0),
		xp: 0,
		nextLevelXp: 5e4,
		vipTier: Number(u?.vipTier ?? 0),
		coins: 0,
		diamonds: 0,
		isVerified: Boolean(u?.isVerified),
		countryFlag: u?.countryFlag,
		vipFrame: u?.vipFrame
	};
}
/**
* Returns ONLY currently active FREE Solo Live Hosts (excluding self, excluding any host
* already in a 1v1 Co-Host session or active PK Battle).
*/
function getFreeSoloLiveHosts(allLiveStreams, myStreamId, myHostId) {
	if (!Array.isArray(allLiveStreams)) return [];
	const now = Date.now();
	const seenHostIds = /* @__PURE__ */ new Set();
	const results = [];
	for (const s of allLiveStreams) {
		if (!s?.id || !s?.host?.id) continue;
		if (s.isActive === false) continue;
		if (s.id === myStreamId || s.host.id === myHostId) continue;
		if (seenHostIds.has(s.host.id)) continue;
		const isBusyInCoHost = Boolean(s.isCoHostConnected || s.coHost?.id || s.coHostStreamId || s.liveMode === "1v1");
		const isBusyInPk = Boolean(s.isPkMatchActive || s.isPK || s.liveMode === "pk" || s.pkStatus === "active" || s.pkStatus === "connected" || typeof s.pkEndsAtMs === "number" && s.pkEndsAtMs > now);
		if (isBusyInCoHost || isBusyInPk) continue;
		const hbMs = Number(s.lastHeartbeatMs || s.lastSeenAtMs || 0);
		if (hbMs > 0 && now - hbMs > 18e4) continue;
		seenHostIds.add(s.host.id);
		results.push(s);
	}
	return results.sort((a, b) => (b.viewerCount || 0) - (a.viewerCount || 0));
}
/**
* Sends a real-time Co-Host / PK / Guest signal to any live stream using BOTH:
* 1. Instant WebSocket room signal (<30ms), AND
* 2. Durable Firestore system-signal message (guaranteed cross-device & Android delivery).
*/
async function sendLiveSignalToStream(targetStreamId, signalType, payload) {
	if (!targetStreamId) return;
	const senderId = auth.currentUser?.uid || String(payload.senderId || "");
	const signalId = String(payload.eventId || payload.inviteId || payload.requestId || `sig_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
	realtimeSocket.sendRoomSignal("live", targetStreamId, {
		type: signalType,
		signalId,
		...payload
	});
	if (senderId) await sendLiveStreamMessage(targetStreamId, {
		user: "System",
		text: "__LIVE_SIGNAL__",
		senderId,
		isSystemSignal: true,
		signalId,
		signalType,
		signalPayload: payload,
		sentAtMs: Date.now()
	}).catch(() => {});
}
/**
* Persists the current host's own 1v1 Co-Host state onto their liveStreams/{streamId} document
* so BOTH hosts' viewers instantly render the 1v1 split-screen and hear both hosts.
*/
async function persistOwnLiveCoHostState(myStreamId, coHost) {
	if (!myStreamId) return;
	if (!coHost) {
		await updateLiveStreamFields(myStreamId, {
			liveMode: "solo",
			isCoHostConnected: false,
			coHost: null,
			coHostStreamId: null,
			coHostSessionId: null,
			coHostRole: null,
			isPkMatchActive: false,
			isPK: false,
			pkStatus: "idle",
			pkMatchId: null,
			pkStartedAtMs: null,
			pkEndsAtMs: null,
			pkLeftScore: 0,
			pkRightScore: 0,
			pkHostAId: null,
			pkHostBId: null,
			pkHostAStreamId: null,
			pkHostBStreamId: null
		});
		return;
	}
	await updateLiveStreamFields(myStreamId, {
		liveMode: "1v1",
		isCoHostConnected: true,
		coHost: {
			id: coHost.partnerHost.id,
			uniqueId: coHost.partnerHost.uniqueId || coHost.partnerHost.id,
			displayName: coHost.partnerHost.displayName,
			username: coHost.partnerHost.username,
			avatar: coHost.partnerHost.avatar,
			level: Number(coHost.partnerHost.level ?? 0),
			vipTier: Number(coHost.partnerHost.vipTier ?? 0),
			isVerified: Boolean(coHost.partnerHost.isVerified)
		},
		coHostStreamId: coHost.partnerStreamId,
		coHostSessionId: coHost.sessionId,
		coHostRole: coHost.role
	});
}
/**
* Persists the current host's 5-minute PK Match state & scores onto their liveStreams/{streamId} doc.
*/
async function persistOwnLivePkState(myStreamId, pk, stillInCoHost = true) {
	if (!myStreamId) return;
	if (!pk) {
		await updateLiveStreamFields(myStreamId, {
			liveMode: stillInCoHost ? "1v1" : "solo",
			isPkMatchActive: false,
			isPK: false,
			pkStatus: stillInCoHost ? "connected" : "idle",
			pkMatchId: null,
			pkStartedAtMs: null,
			pkEndsAtMs: null,
			pkLeftScore: 0,
			pkRightScore: 0
		});
		return;
	}
	await updateLiveStreamFields(myStreamId, {
		liveMode: pk.status === "active" ? "pk" : stillInCoHost ? "1v1" : "solo",
		isPkMatchActive: pk.status === "active",
		isPK: pk.status === "active",
		pkStatus: pk.status === "active" ? "active" : "ended",
		pkMatchId: pk.matchId,
		pkStartedAtMs: pk.startedAtMs,
		pkEndsAtMs: pk.endsAtMs,
		pkLeftScore: Math.max(0, Math.floor(pk.hostAScore)),
		pkRightScore: Math.max(0, Math.floor(pk.hostBScore)),
		pkHostAId: pk.hostAId,
		pkHostBId: pk.hostBId,
		pkHostAStreamId: pk.hostAStreamId,
		pkHostBStreamId: pk.hostBStreamId
	});
}
// src/components/live/LiveCoHostPkModals.tsx
var CoHostInviteModal = ({ isOpen, freeSoloHosts, pendingInviteHostIds, isInCoHost, partnerHostName, onInviteHost, onEndCoHost, onClose }) => {
	if (!isOpen) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[75] bg-black/70 backdrop-blur-sm flex items-end justify-center",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-t-3xl bg-[#140A26] border-t border-purple-500/35 p-4 pb-6 shadow-2xl max-h-[70vh] flex flex-col",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between mb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-8 h-8 rounded-xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 text-white" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-black text-white",
							children: "Invite Co-Host (1v1 Live)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-zinc-400",
							children: "Only free Solo Live hosts are listed here"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				isInCoHost && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 p-3 rounded-2xl bg-emerald-950/50 border border-emerald-400/35 flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold text-emerald-200 truncate",
							children: ["Connected 1v1 with ", partnerHostName || "Co-Host"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-emerald-300/80",
							children: "Use the PK button in top bar to start a 5-min PK match"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onEndCoHost,
						className: "px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-black shrink-0 cursor-pointer",
						children: "End 1v1"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto space-y-2 pr-0.5",
					children: freeSoloHosts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-10 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-8 h-8 text-purple-400/60 mx-auto mb-2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-zinc-300",
								children: "No free Solo Live hosts right now"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400 mt-1",
								children: "Hosts already in a 1v1 or PK match are automatically hidden."
							})
						]
					}) : freeSoloHosts.map((stream) => {
						const isInvited = pendingInviteHostIds.has(stream.host.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-white/[0.04] border border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
									avatarUrl: stream.host.avatar,
									vipTier: stream.host.vipTier ?? 0,
									size: "sm",
									showCrownBadge: false
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-black text-white truncate",
												children: stream.host.displayName
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
												level: stream.host.level ?? 0,
												size: "xs",
												className: "shrink-0"
											}),
											(stream.host.vipTier ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "px-1 py-0.2 rounded bg-amber-500/20 border border-amber-400/30 text-[8px] font-black text-amber-300 shrink-0",
												children: ["VIP ", stream.host.vipTier]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 text-[10px] text-zinc-400 mt-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Solo Live" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [(stream.viewerCount || 1).toLocaleString(), " viewers"] })
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isInvited || isInCoHost,
								onClick: () => onInviteHost(stream),
								className: `px-3 py-1.5 rounded-xl text-[11px] font-black shrink-0 transition-all ${isInvited ? "bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 cursor-default" : isInCoHost ? "bg-zinc-800 text-zinc-500 cursor-not-allowed" : "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white active:scale-95 cursor-pointer"}`,
								children: isInvited ? "Invited ✓" : "Invite"
							})]
						}, stream.id);
					})
				})
			]
		})
	});
};
var GuestInviteModal = ({ isOpen, viewers, hostId, activeGuest, pendingGuestIds, onInviteGuest, onRemoveGuest, onClose }) => {
	if (!isOpen) return null;
	const eligibleViewers = viewers.filter((v) => v?.id && v.id !== hostId && !v.isHost);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[75] bg-black/70 backdrop-blur-sm flex items-end justify-center",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-t-3xl bg-[#140A26] border-t border-cyan-500/35 p-4 pb-6 shadow-2xl max-h-[65vh] flex flex-col",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between mb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-4 h-4 text-white" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-black text-white",
							children: "Invite Guest"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-zinc-400",
							children: "Invite a viewer from this live stream as your guest"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				activeGuest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 p-2.5 rounded-2xl bg-cyan-950/50 border border-cyan-400/35 flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
							avatarUrl: activeGuest.avatar,
							vipTier: activeGuest.vipTier ?? 0,
							size: "sm",
							showCrownBadge: false
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-black text-cyan-100 truncate",
								children: activeGuest.displayName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-cyan-300/80",
								children: "Active Live Guest"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onRemoveGuest,
						className: "px-2.5 py-1 rounded-xl bg-rose-600 text-white text-[10px] font-black shrink-0 cursor-pointer",
						children: "Remove"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto space-y-2 pr-0.5",
					children: eligibleViewers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-8 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-8 h-8 text-cyan-400/50 mx-auto mb-2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-zinc-300",
								children: "No viewers to invite yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400 mt-1",
								children: "Viewers who join your live stream will appear here."
							})
						]
					}) : eligibleViewers.map((viewer) => {
						const invited = pendingGuestIds.has(viewer.id);
						const isCurrentGuest = activeGuest?.id === viewer.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-white/[0.04] border border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
									avatarUrl: viewer.avatar,
									vipTier: viewer.vipTier ?? 0,
									size: "sm",
									showCrownBadge: false
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-bold text-white truncate",
											children: viewer.displayName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
											level: viewer.level ?? 0,
											size: "xs",
											className: "shrink-0"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-zinc-400",
										children: "Watching Live"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: invited || isCurrentGuest,
								onClick: () => onInviteGuest(viewer),
								className: `px-3 py-1.5 rounded-xl text-[11px] font-black shrink-0 ${isCurrentGuest ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40" : invited ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400/35" : "bg-gradient-to-r from-cyan-500 to-purple-600 text-white active:scale-95 cursor-pointer"}`,
								children: isCurrentGuest ? "Joined" : invited ? "Invited ✓" : "Invite"
							})]
						}, viewer.id);
					})
				})
			]
		})
	});
};
var IncomingCoHostInvitePopup = ({ invite, onAccept, onReject }) => {
	if (!invite) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[85] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-xs rounded-3xl bg-[#160B2B] border border-purple-400/45 p-5 text-center shadow-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-center mb-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
						avatarUrl: invite.fromHost.avatar,
						vipTier: invite.fromHost.vipTier ?? 0,
						size: "lg",
						showCrownBadge: true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-center gap-1.5 mb-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-black text-white",
						children: invite.fromHost.displayName
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
						level: invite.fromHost.level ?? 0,
						size: "xs"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-purple-200 mb-4",
					children: [
						"invited you to join a ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-black text-pink-300",
							children: "1v1 Co-Host Live"
						}),
						"!"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onReject,
						className: "flex-1 h-10 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold cursor-pointer",
						children: "Reject"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onAccept,
						className: "flex-1 h-10 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-black flex items-center justify-center gap-1 cursor-pointer active:scale-95",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Accept" })]
					})]
				})
			]
		})
	});
};
var IncomingPkRequestPopup = ({ request, onAccept, onReject }) => {
	if (!request) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[86] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-xs rounded-3xl bg-[#1A0928] border border-amber-400/50 p-5 text-center shadow-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 via-pink-500 to-amber-400 flex items-center justify-center mx-auto mb-3 shadow-lg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-6 h-6 text-white" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-base font-black text-white mb-1",
					children: "PK Match Request!"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-zinc-200 mb-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-black text-amber-300",
							children: request.fromHostName
						}),
						" wants to start a",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-black text-pink-300",
							children: "5-Minute PK Battle"
						}),
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onReject,
						className: "flex-1 h-10 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold cursor-pointer",
						children: "Reject"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onAccept,
						className: "flex-1 h-10 rounded-xl bg-gradient-to-r from-amber-500 via-pink-500 to-rose-500 text-white text-xs font-black flex items-center justify-center gap-1 cursor-pointer active:scale-95",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Accept PK" })]
					})]
				})
			]
		})
	});
};
var IncomingGuestInvitePopup = ({ invite, onAccept, onReject }) => {
	if (!invite) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[85] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-xs rounded-3xl bg-[#140A26] border border-cyan-400/45 p-5 text-center shadow-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center mx-auto mb-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-6 h-6 text-white" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-black text-white mb-1",
					children: "Guest Invite"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-zinc-200 mb-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-black text-cyan-300",
							children: invite.hostName
						}),
						" invited you to join this live stream as a ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold text-white",
							children: "Guest"
						}),
						"!"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onReject,
						className: "flex-1 h-10 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold cursor-pointer",
						children: "Reject"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onAccept,
						className: "flex-1 h-10 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-black cursor-pointer active:scale-95",
						children: "Accept"
					})]
				})
			]
		})
	});
};
// src/screens/LiveStreamScreen.tsx
var GIFT_COMBO_WINDOW_MS = 4200;
var LiveStreamScreen = () => {
	const { activeStream, liveStreams, publishLiveStream, closeLiveStream, coins, addCoins, sendLiveGift, publishedCatalogGifts, activeGiftBanner, clearActiveGiftBanner, currentUser, setCurrentScreen, startDirectMessage, openPublicUserProfile, sendNotificationToUser, refreshScope, liveRefreshTick, followingUserIds, followerUserIds, toggleFollowUser } = useApp();
	const isHostByUser = Boolean(activeStream?.host?.id && (activeStream.host.id === currentUser?.id || auth.currentUser?.uid && activeStream.host.id === auth.currentUser.uid));
	const [activeRole, setActiveRole] = (0, import_react.useState)(isHostByUser ? "host" : "viewer");
	(0, import_react.useEffect)(() => {
		setActiveRole(isHostByUser ? "host" : "viewer");
	}, [activeStream?.id, isHostByUser]);
	const [moderatorIds, setModeratorIds] = (0, import_react.useState)(activeStream?.moderatorIds || []);
	const [kickedUserIds, setKickedUserIds] = (0, import_react.useState)(activeStream?.kickedUserIds || []);
	const [blockedUserIds, setBlockedUserIds] = (0, import_react.useState)(activeStream?.blockedUserIds || []);
	const [selectedUserForActionSheet, setSelectedUserForActionSheet] = (0, import_react.useState)(null);
	const [showUserActionSheet, setShowUserActionSheet] = (0, import_react.useState)(false);
	const [showViewersModal, setShowViewersModal] = (0, import_react.useState)(false);
	const [giftRecipientUser, setGiftRecipientUser] = (0, import_react.useState)(null);
	const [isHostMicOn, setIsHostMicOn] = (0, import_react.useState)(true);
	const [isHostVideoOn, setIsHostVideoOn] = (0, import_react.useState)(true);
	const [facingMode, setFacingMode] = (0, import_react.useState)("user");
	const [isRemoteVideoOn, setIsRemoteVideoOn] = (0, import_react.useState)(true);
	const [isRemoteMicOn, setIsRemoteMicOn] = (0, import_react.useState)(true);
	const [isRemoteAudioMuted, setIsRemoteAudioMuted] = (0, import_react.useState)(false);
	const [autoplayBlocked, setAutoplayBlocked] = (0, import_react.useState)(false);
	const [streamStatus, setStreamStatus] = (0, import_react.useState)("connecting");
	const [streamError, setStreamError] = (0, import_react.useState)(null);
	const [retryToken, setRetryToken] = (0, import_react.useState)(0);
	const isFollowing = Boolean(activeStream?.host?.id && followingUserIds.includes(activeStream.host.id));
	const hostFollowsMe = Boolean(activeStream?.host?.id && followerUserIds.includes(activeStream.host.id));
	const [viewerCount, setViewerCount] = (0, import_react.useState)(Math.max(1, activeStream?.viewerCount || 1));
	const [firestoreViewers, setFirestoreViewers] = (0, import_react.useState)([]);
	const [wsViewers, setWsViewers] = (0, import_react.useState)([]);
	const [remoteMediaStream, setRemoteMediaStream] = (0, import_react.useState)(null);
	const [remoteTrackTick, setRemoteTrackTick] = (0, import_react.useState)(0);
	const [durationSecs, setDurationSecs] = (0, import_react.useState)(0);
	const [hearts, setHearts] = (0, import_react.useState)([]);
	const [totalHeartCount, setTotalHeartCount] = (0, import_react.useState)(0);
	const [comments, setComments] = (0, import_react.useState)([]);
	const [inputComment, setInputComment] = (0, import_react.useState)("");
	const [askAiMode, setAskAiMode] = (0, import_react.useState)(false);
	const [aiBotReplying, setAiBotReplying] = (0, import_react.useState)(false);
	const seenLiveViewerIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const liveViewersSeededRef = (0, import_react.useRef)(false);
	(0, import_react.useRef)(0);
	const [showGiftDrawer, setShowGiftDrawer] = (0, import_react.useState)(false);
	const [showLuckyDrawModal, setShowLuckyDrawModal] = (0, import_react.useState)(false);
	const [selectedGift, setSelectedGift] = (0, import_react.useState)(() => publishedCatalogGifts[0] || VIRTUAL_GIFTS[0]);
	const publishedCatalogGiftsRef = (0, import_react.useRef)(publishedCatalogGifts);
	(0, import_react.useEffect)(() => {
		publishedCatalogGiftsRef.current = publishedCatalogGifts;
		if (!publishedCatalogGifts.length) return;
		setSelectedGift((current) => publishedCatalogGifts.find((gift) => gift.id === current.id) || publishedCatalogGifts[0]);
	}, [publishedCatalogGifts]);
	const [giftPlaybackMode, setGiftPlaybackMode] = (0, import_react.useState)(() => {
		try {
			return localStorage.getItem("alphamate_party_gift_playback_mode") === "all" ? "all" : "sequential";
		} catch {
			return "sequential";
		}
	});
	const giftPlaybackModeRef = (0, import_react.useRef)(giftPlaybackMode);
	giftPlaybackModeRef.current = giftPlaybackMode;
	const getMaxConcurrentLiveGifts = (0, import_react.useCallback)(() => giftPlaybackModeRef.current === "all" ? 3 : 1, []);
	const [activeGiftAnimations, setActiveGiftAnimations] = (0, import_react.useState)([]);
	const giftQueueRef = (0, import_react.useRef)([]);
	const seenLiveGiftEventIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const liveMessagesHydratedRef = (0, import_react.useRef)(false);
	const liveGiftStartedAtRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const liveGiftHeartbeatsRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const liveGiftDurationMapRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const [activeGiftCombo, setActiveGiftCombo] = (0, import_react.useState)(null);
	const [comboRemainingMs, setComboRemainingMs] = (0, import_react.useState)(0);
	const [giftQuantityMultiplier, setGiftQuantityMultiplier] = (0, import_react.useState)(1);
	const streamJoinedAtRef = (0, import_react.useRef)(Date.now());
	const seenGiftBannerIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const comboTrackingRef = (0, import_react.useRef)(null);
	const handleChangeGiftPlaybackMode = (0, import_react.useCallback)((nextMode) => {
		giftPlaybackModeRef.current = nextMode;
		setGiftPlaybackMode(nextMode);
		try {
			localStorage.setItem("alphamate_party_gift_playback_mode", nextMode);
		} catch {}
		if (nextMode === "all") setActiveGiftAnimations((current) => {
			const next = [...current];
			while (next.length < 3 && giftQueueRef.current.length > 0) {
				const queued = giftQueueRef.current.shift();
				if (queued && !next.some((item) => item.id === queued.id)) {
					const now = Date.now();
					liveGiftStartedAtRef.current.set(queued.id, now);
					liveGiftHeartbeatsRef.current.set(queued.id, now);
					next.push(queued);
				}
			}
			return next;
		});
	}, []);
	const enqueueLiveGiftAnimation = (0, import_react.useCallback)((incoming, options) => {
		__vitePreload(async () => {
			const { downloadGiftToLocalCache } = await import("./giftMediaCache-85JlIBUC.js").then((n) => n.s);
			return { downloadGiftToLocalCache };
		}, __vite__mapDeps([0,1,2,3,4,5])).then(({ downloadGiftToLocalCache }) => {
			downloadGiftToLocalCache(incoming.gift);
		});
		setActiveGiftAnimations((current) => {
			if (current.some((item) => item.id === incoming.id)) return current;
			const maxConcurrent = getMaxConcurrentLiveGifts();
			const now = Date.now();
			if (options?.immediate) {
				liveGiftStartedAtRef.current.set(incoming.id, now);
				liveGiftHeartbeatsRef.current.set(incoming.id, now);
				const immediateCap = Math.max(maxConcurrent, 2);
				if (current.length < immediateCap) return [...current, incoming];
				const evicted = current[0];
				if (evicted) {
					liveGiftStartedAtRef.current.delete(evicted.id);
					liveGiftHeartbeatsRef.current.delete(evicted.id);
					liveGiftDurationMapRef.current.delete(evicted.id);
				}
				return [...current.slice(1), incoming];
			}
			if (current.length < maxConcurrent) {
				liveGiftStartedAtRef.current.set(incoming.id, now);
				liveGiftHeartbeatsRef.current.set(incoming.id, now);
				return [...current, incoming];
			}
			if (!giftQueueRef.current.some((item) => item.id === incoming.id)) giftQueueRef.current = [...giftQueueRef.current, incoming].slice(0, 25);
			return current;
		});
	}, [getMaxConcurrentLiveGifts]);
	const handleGiftOverlayComplete = (0, import_react.useCallback)((completedEventId) => {
		setActiveGiftAnimations((current) => {
			const targetId = completedEventId || current[0]?.id;
			if (!targetId) return current;
			liveGiftStartedAtRef.current.delete(targetId);
			liveGiftHeartbeatsRef.current.delete(targetId);
			liveGiftDurationMapRef.current.delete(targetId);
			const remaining = current.filter((item) => item.id !== targetId);
			const maxConcurrent = getMaxConcurrentLiveGifts();
			while (remaining.length < maxConcurrent && giftQueueRef.current.length > 0) {
				const nextQueued = giftQueueRef.current.shift();
				if (nextQueued && !remaining.some((item) => item.id === nextQueued.id)) {
					const now = Date.now();
					liveGiftStartedAtRef.current.set(nextQueued.id, now);
					liveGiftHeartbeatsRef.current.set(nextQueued.id, now);
					remaining.push(nextQueued);
				}
			}
			const upcoming = giftQueueRef.current[0];
			if (upcoming) __vitePreload(async () => {
				const { downloadGiftToLocalCache } = await import("./giftMediaCache-85JlIBUC.js").then((n) => n.s);
				return { downloadGiftToLocalCache };
			}, __vite__mapDeps([0,1,2,3,4,5])).then(({ downloadGiftToLocalCache }) => {
				downloadGiftToLocalCache(upcoming.gift);
			});
			return remaining;
		});
	}, [getMaxConcurrentLiveGifts]);
	const handleLiveGiftDurationDetected = (0, import_react.useCallback)((eventId, durationMs) => {
		if (Number.isFinite(durationMs) && durationMs > 0) liveGiftDurationMapRef.current.set(eventId, durationMs);
		liveGiftHeartbeatsRef.current.set(eventId, Date.now());
	}, []);
	const handleLiveGiftPlaybackProgress = (0, import_react.useCallback)((eventId, _currentTimeMs, durationMs) => {
		if (Number.isFinite(durationMs) && durationMs > 0) liveGiftDurationMapRef.current.set(eventId, durationMs);
		liveGiftHeartbeatsRef.current.set(eventId, Date.now());
	}, []);
	const syncedLiveGiftIdsRef = (0, import_react.useRef)("");
	(0, import_react.useEffect)(() => {
		if (!activeStream?.id) return;
		let cancelled = false;
		hydrateGiftMediaCacheIndex().then(() => {
			if (cancelled || !publishedCatalogGifts.length) return;
			const key = publishedCatalogGifts.map((g) => g.id).join("|");
			if (syncedLiveGiftIdsRef.current === key) return;
			syncedLiveGiftIdsRef.current = key;
			syncAdminGiftsCache(publishedCatalogGifts);
		});
		return () => {
			cancelled = true;
		};
	}, [activeStream?.id, publishedCatalogGifts]);
	const [sessionGivers, setSessionGivers] = (0, import_react.useState)([]);
	const isAndroidNative = (0, import_react.useMemo)(() => Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android", []);
	const [activeFilterPreset, setActiveFilterPreset] = (0, import_react.useState)(() => Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android" ? "normal" : "neon");
	const [filterIntensity, setFilterIntensity] = (0, import_react.useState)(100);
	const [showFilterDrawer, setShowFilterDrawer] = (0, import_react.useState)(false);
	const [showSettingsModal, setShowSettingsModal] = (0, import_react.useState)(false);
	const [showShareModal, setShowShareModal] = (0, import_react.useState)(false);
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	const isHost = activeRole === "host";
	const isModerator = moderatorIds.includes(currentUser.id);
	const canModerate = isHost || isModerator;
	(0, import_react.useEffect)(() => {
		if (!activeStream) return;
		if (blockedUserIds.includes(currentUser.id)) {
			showToast("You are blocked from this live stream by the host! ⛔");
			closeLiveStream();
		} else if (kickedUserIds.includes(currentUser.id)) {
			showToast("You were kicked from this live session! 🚫");
			closeLiveStream();
		}
	}, [
		activeStream?.id,
		blockedUserIds,
		kickedUserIds,
		currentUser.id
	]);
	const [isBroadcastEnded, setIsBroadcastEnded] = (0, import_react.useState)(false);
	const [endCountdown, setEndCountdown] = (0, import_react.useState)(5);
	(0, import_react.useEffect)(() => {
		if (!activeStream?.id || isHost) return;
		let firestoreDocSeen = false;
		let pendingEndTimer = null;
		const cancelPendingEnd = () => {
			if (pendingEndTimer) {
				clearTimeout(pendingEndTimer);
				pendingEndTimer = null;
			}
			setIsBroadcastEnded(false);
			setEndCountdown(5);
		};
		const scheduleConfirmedEnd = (delayMs) => {
			if (pendingEndTimer) return;
			pendingEndTimer = setTimeout(() => {
				pendingEndTimer = null;
				setIsBroadcastEnded(true);
			}, delayMs);
		};
		const unsubDoc = onSnapshot(doc(db, "liveStreams", activeStream.id), (snapshot) => {
			if (snapshot.exists()) {
				firestoreDocSeen = true;
				const data = snapshot.data();
				if (data?.isActive === false) scheduleConfirmedEnd(400);
				else if (data?.isHostPresent === false) {
					if (typeof data?.autoCloseAtMs === "number" && data.autoCloseAtMs > 0) scheduleConfirmedEnd(2e3);
				} else if (data?.isActive === true && data?.isHostPresent !== false) cancelPendingEnd();
			} else if (firestoreDocSeen && !snapshot.metadata.fromCache) scheduleConfirmedEnd(1200);
		}, () => {});
		const unsubWsDiscovery = realtimeSocket.onDiscoveryUpdate((ev) => {
			if (ev.type === "live:remove" && ev.streamId === activeStream.id) scheduleConfirmedEnd(2500);
			else if (ev.type === "live:upsert" && ev.stream?.id === activeStream.id) {
				if (ev.stream.isActive === false) scheduleConfirmedEnd(500);
				else if (ev.stream.isHostPresent === false && typeof ev.stream.autoCloseAtMs === "number" && ev.stream.autoCloseAtMs > 0) scheduleConfirmedEnd(2e3);
				else if (ev.stream.isHostPresent !== false && ev.stream.isActive !== false) cancelPendingEnd();
			}
		});
		return () => {
			if (pendingEndTimer) {
				clearTimeout(pendingEndTimer);
				pendingEndTimer = null;
			}
			unsubDoc();
			unsubWsDiscovery();
		};
	}, [activeStream?.id, isHost]);
	(0, import_react.useEffect)(() => {
		if (!isBroadcastEnded) return;
		if (endCountdown <= 0) {
			closeLiveStream();
			return;
		}
		const timer = setTimeout(() => {
			setEndCountdown((prev) => prev - 1);
		}, 1e3);
		return () => clearTimeout(timer);
	}, [
		isBroadcastEnded,
		endCountdown,
		closeLiveStream
	]);
	const handleToggleModerator = (targetUserId) => {
		if (!isHost || !activeStream) {
			showToast("Only the stream Host can assign moderators! 👑");
			return;
		}
		if (moderatorIds.includes(targetUserId)) {
			const next = moderatorIds.filter((id) => id !== targetUserId);
			setModeratorIds(next);
			updateLiveStreamFields(activeStream.id, { moderatorIds: next }).catch(() => {});
			showToast("Removed as Moderator 🛡️");
		} else {
			if (moderatorIds.length >= 10) {
				showToast("Maximum 10 moderators limit reached! ⚠️");
				return;
			}
			const next = [...moderatorIds, targetUserId];
			setModeratorIds(next);
			updateLiveStreamFields(activeStream.id, { moderatorIds: next }).catch(() => {});
			showToast("Assigned as Live Stream Moderator! 🛡️ (Permanent until removed)");
		}
	};
	const handleKickUser = (targetUserId, targetDisplayName) => {
		if (!canModerate || !activeStream) return;
		if (targetUserId === activeStream.host.id || targetDisplayName === activeStream.host.displayName) {
			showToast("Cannot kick the stream Host! 👑");
			return;
		}
		const nextKicked = Array.from(/* @__PURE__ */ new Set([...kickedUserIds, targetUserId]));
		setKickedUserIds(nextKicked);
		updateLiveStreamFields(activeStream.id, { kickedUserIds: nextKicked }).catch(() => {});
		showToast(`Kicked ${targetDisplayName} from this live session! 🚫`);
		setComments((prev) => [...prev, {
			id: `sys_kick_${Date.now()}`,
			user: "System",
			text: `🛡️ ${targetDisplayName} was kicked from the stream by ${isHost ? "Host" : "Moderator"}.`
		}]);
	};
	const handleBlockUser = (targetUserId, targetDisplayName) => {
		if (!canModerate || !activeStream) return;
		if (targetUserId === activeStream.host.id || targetDisplayName === activeStream.host.displayName) {
			showToast("Cannot block the stream Host! 👑");
			return;
		}
		const nextBlocked = Array.from(/* @__PURE__ */ new Set([...blockedUserIds, targetUserId]));
		const nextKicked = Array.from(/* @__PURE__ */ new Set([...kickedUserIds, targetUserId]));
		setBlockedUserIds(nextBlocked);
		setKickedUserIds(nextKicked);
		updateLiveStreamFields(activeStream.id, {
			blockedUserIds: nextBlocked,
			kickedUserIds: nextKicked
		}).catch(() => {});
		showToast(`Permanently blocked ${targetDisplayName}! ⛔`);
		setComments((prev) => [...prev, {
			id: `sys_block_${Date.now()}`,
			user: "System",
			text: `⛔ ${targetDisplayName} was permanently blocked by host.`
		}]);
	};
	const handleClearChat = () => {
		setComments([{
			id: `clear_${Date.now()}`,
			user: "System",
			text: canModerate ? `🧹 Comment history was cleared by ${isHost ? "Host" : "Moderator"}.` : "🧹 Your chat feed was cleared."
		}]);
		showToast("Chat cleared! 🧹");
	};
	const handleToggleFollowUser = async (targetUser) => {
		if (!targetUser?.id || targetUser.id === currentUser.id) return;
		const isNowFollowing = await toggleFollowUser(targetUser);
		const isMutual = isNowFollowing && followerUserIds.includes(targetUser.id);
		showToast(isMutual ? `You and ${targetUser.displayName} are now Friends! 🤝` : isNowFollowing ? `Following ${targetUser.displayName}! 💜` : `Unfollowed ${targetUser.displayName}`);
	};
	const handleCommentClick = (comment) => {
		if (comment.isAiBot || comment.senderId === "alpha_mate_gemini_ai") return;
		const isTargetHost = Boolean(activeStream) && (comment.senderId && comment.senderId === activeStream?.host?.id || comment.user === activeStream?.host?.displayName);
		const matchedViewer = realViewersList.find((v) => comment.senderId && v.id === comment.senderId || v.displayName === comment.user);
		const targetUser = isTargetHost && activeStream ? activeStream.host : matchedViewer ? {
			...matchedViewer,
			avatar: safeImageSrc(matchedViewer.avatar || comment.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
			level: Number(comment.level ?? matchedViewer.level ?? 0),
			vipTier: Number(comment.vipLevel ?? matchedViewer.vipTier ?? 0)
		} : {
			id: comment.senderId || `user_${comment.user.replace(/[^a-zA-Z0-9]/g, "_")}`,
			uniqueId: comment.senderId || `user_${comment.user.replace(/[^a-zA-Z0-9]/g, "_")}`,
			username: comment.user.replace(/[^a-zA-Z0-9]/g, "").toLowerCase() || "user",
			displayName: comment.user,
			avatar: comment.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
			bio: "Alpha Mate Member",
			followersCount: 0,
			followingCount: 0,
			likesCount: 0,
			level: Number(comment.level ?? 0),
			xp: 0,
			nextLevelXp: 5e4,
			vipTier: Number(comment.vipLevel ?? 0),
			coins: 0,
			diamonds: 0,
			isVerified: false,
			isHost: false
		};
		setSelectedUserForActionSheet(targetUser);
		setShowUserActionSheet(true);
	};
	const currentPreset = CAMERA_FILTER_PRESETS.find((p) => p.id === activeFilterPreset) || CAMERA_FILTER_PRESETS[0];
	const commentsEndRef = (0, import_react.useRef)(null);
	const liveCommentInputRef = (0, import_react.useRef)(null);
	const [showLiveEmojiPicker, setShowLiveEmojiPicker] = (0, import_react.useState)(false);
	const [replyingToLiveComment, setReplyingToLiveComment] = (0, import_react.useState)(null);
	const hostVideoRef = (0, import_react.useRef)(null);
	const localHostStreamRef = (0, import_react.useRef)(null);
	const remoteVideoRef = (0, import_react.useRef)(null);
	const remoteAudioRef = (0, import_react.useRef)(null);
	const remoteStreamRef = (0, import_react.useRef)(null);
	const subscribedSfuKeyRef = (0, import_react.useRef)(null);
	const liveRootRef = (0, import_react.useRef)(null);
	const lastHandledRefreshTickRef = (0, import_react.useRef)(liveRefreshTick);
	const lastTapRef = (0, import_react.useRef)(0);
	const lastHeartSentAtRef = (0, import_react.useRef)(0);
	const [coHostState, setCoHostState] = (0, import_react.useState)(null);
	const [partnerMediaStream, setPartnerMediaStream] = (0, import_react.useState)(null);
	const [partnerTrackTick, setPartnerTrackTick] = (0, import_react.useState)(0);
	const [partnerIsVideoOn, setPartnerIsVideoOn] = (0, import_react.useState)(true);
	const [partnerIsMicOn, setPartnerIsMicOn] = (0, import_react.useState)(true);
	const [pkState, setPkState] = (0, import_react.useState)(null);
	const [pkRemainingSec, setPkRemainingSec] = (0, import_react.useState)(0);
	const [pkRequestPending, setPkRequestPending] = (0, import_react.useState)(false);
	const [pkWinnerBanner, setPkWinnerBanner] = (0, import_react.useState)(null);
	const [activeLiveGuest, setActiveLiveGuest] = (0, import_react.useState)(null);
	const [showCoHostModal, setShowCoHostModal] = (0, import_react.useState)(false);
	const [showGuestModal, setShowGuestModal] = (0, import_react.useState)(false);
	const [incomingCoHostInvite, setIncomingCoHostInvite] = (0, import_react.useState)(null);
	const [incomingPkRequest, setIncomingPkRequest] = (0, import_react.useState)(null);
	const [incomingGuestInvite, setIncomingGuestInvite] = (0, import_react.useState)(null);
	const [pendingCoHostInviteIds, setPendingCoHostInviteIds] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
	const [pendingGuestInviteIds, setPendingGuestInviteIds] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
	const partnerVideoRef = (0, import_react.useRef)(null);
	const partnerAudioRef = (0, import_react.useRef)(null);
	const partnerStreamRef = (0, import_react.useRef)(null);
	const subscribedPartnerSfuKeyRef = (0, import_react.useRef)(null);
	const seenLiveSignalIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const seenPkScoreEventIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const pkScorePersistTimerRef = (0, import_react.useRef)(null);
	const coHostStateRef = (0, import_react.useRef)(null);
	coHostStateRef.current = coHostState;
	const pkStateRef = (0, import_react.useRef)(null);
	pkStateRef.current = pkState;
	const isHostRef = (0, import_react.useRef)(isHost);
	isHostRef.current = isHost;
	const isInCoHost1v1 = Boolean(coHostState?.partnerStreamId);
	const isPkActive = Boolean(pkState?.status === "active" && pkRemainingSec > 0);
	const freeSoloHosts = (0, import_react.useMemo)(() => getFreeSoloLiveHosts(liveStreams, activeStream?.id || "", activeStream?.host?.id || currentUser.id), [
		liveStreams,
		activeStream?.id,
		activeStream?.host?.id,
		currentUser.id
	]);
	const showToast = (msg) => {
		setToastMessage(msg);
		setTimeout(() => setToastMessage(null), 2500);
	};
	const attachStreamToVideoSafely = (0, import_react.useCallback)((videoEl, stream, muted = true) => {
		if (!videoEl || !stream || !videoEl.isConnected) return;
		const apply = () => {
			if (!videoEl.isConnected) return;
			try {
				if (videoEl.srcObject !== stream) videoEl.srcObject = stream;
				videoEl.muted = muted;
				const playPromise = videoEl.play();
				if (playPromise && typeof playPromise.catch === "function") playPromise.catch(() => {});
			} catch {}
		};
		if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") window.requestAnimationFrame(apply);
		else apply();
	}, []);
	const detachVideoElementSafely = (0, import_react.useCallback)((videoEl) => {
		if (!videoEl) return;
		try {
			videoEl.pause();
			if (videoEl.srcObject !== null) videoEl.srcObject = null;
			videoEl.removeAttribute("src");
			videoEl.load();
		} catch {}
	}, []);
	const isCameraActive = activeRole === "host" ? isHostVideoOn : isRemoteVideoOn;
	const isMicActive = activeRole === "host" ? isHostMicOn : isRemoteMicOn;
	(0, import_react.useEffect)(() => {
		if (activeRole === "viewer" && isRemoteVideoOn && remoteVideoRef.current && (remoteMediaStream || remoteStreamRef.current)) attachStreamToVideoSafely(remoteVideoRef.current, remoteMediaStream || remoteStreamRef.current, true);
		if (activeRole === "host" && isHostVideoOn && hostVideoRef.current && localHostStreamRef.current) attachStreamToVideoSafely(hostVideoRef.current, localHostStreamRef.current, true);
		if (isInCoHost1v1 && partnerIsVideoOn && partnerVideoRef.current && (partnerMediaStream || partnerStreamRef.current)) attachStreamToVideoSafely(partnerVideoRef.current, partnerMediaStream || partnerStreamRef.current, true);
	}, [
		activeRole,
		isHostVideoOn,
		isRemoteVideoOn,
		isInCoHost1v1,
		partnerIsVideoOn,
		remoteMediaStream,
		remoteTrackTick,
		partnerMediaStream,
		partnerTrackTick,
		attachStreamToVideoSafely
	]);
	(0, import_react.useEffect)(() => {
		const streamId = activeStream?.id;
		if (!streamId || activeRole !== "viewer") return;
		const handleTrackEvent = (e) => {
			const detail = e.detail;
			if (!detail || detail.streamId !== streamId || !detail.stream) return;
			remoteStreamRef.current = detail.stream;
			setRemoteMediaStream(detail.stream);
			setRemoteTrackTick((t) => t + 1);
		};
		window.addEventListener("alphamate-live-remote-track", handleTrackEvent);
		return () => window.removeEventListener("alphamate-live-remote-track", handleTrackEvent);
	}, [activeStream?.id, activeRole]);
	(0, import_react.useEffect)(() => {
		if (activeRole !== "viewer") return;
		const audioEl = remoteAudioRef.current;
		const source = remoteMediaStream || remoteStreamRef.current;
		if (!audioEl || !source) return;
		let audioOnly = new MediaStream(source.getAudioTracks());
		const syncAudioTracks = () => {
			const currentAudioTracks = source.getAudioTracks();
			audioOnly = new MediaStream(currentAudioTracks);
			audioEl.srcObject = audioOnly;
			audioEl.autoplay = true;
			audioEl.muted = isRemoteAudioMuted;
			audioEl.volume = 1;
			currentAudioTracks.forEach((track) => {
				track.enabled = true;
			});
		};
		const attemptAudioPlayback = () => {
			if (isRemoteAudioMuted) {
				setAutoplayBlocked(false);
				return;
			}
			if (source.getAudioTracks().length === 0) return;
			audioEl.muted = false;
			audioEl.volume = 1;
			audioEl.play().then(() => setAutoplayBlocked(false)).catch(() => setAutoplayBlocked(true));
		};
		const onAddTrack = () => {
			syncAudioTracks();
			setRemoteTrackTick((t) => t + 1);
			attemptAudioPlayback();
		};
		const onPlaying = () => setAutoplayBlocked(false);
		syncAudioTracks();
		source.getAudioTracks().forEach((track) => track.addEventListener("unmute", attemptAudioPlayback));
		source.addEventListener("addtrack", onAddTrack);
		audioEl.addEventListener("canplay", attemptAudioPlayback);
		audioEl.addEventListener("playing", onPlaying);
		attemptAudioPlayback();
		return () => {
			source.removeEventListener("addtrack", onAddTrack);
			source.getAudioTracks().forEach((track) => track.removeEventListener("unmute", attemptAudioPlayback));
			audioEl.removeEventListener("canplay", attemptAudioPlayback);
			audioEl.removeEventListener("playing", onPlaying);
			audioEl.pause();
			audioEl.srcObject = null;
		};
	}, [
		activeRole,
		activeStream?.id,
		isRemoteAudioMuted,
		remoteMediaStream,
		remoteTrackTick,
		streamStatus
	]);
	const schedulePersistPkScores = (0, import_react.useCallback)((nextPk) => {
		if (!isHostRef.current || !activeStream?.id) return;
		if (pkScorePersistTimerRef.current) clearTimeout(pkScorePersistTimerRef.current);
		pkScorePersistTimerRef.current = setTimeout(() => {
			pkScorePersistTimerRef.current = null;
			if (!activeStream?.id) return;
			updateLiveStreamFields(activeStream.id, {
				pkLeftScore: Math.max(0, Math.floor(nextPk.hostAScore)),
				pkRightScore: Math.max(0, Math.floor(nextPk.hostBScore))
			}).catch(() => {});
		}, 300);
	}, [activeStream?.id]);
	const awardPkPoints = (0, import_react.useCallback)((delta, source, customEventId) => {
		const currentPk = pkStateRef.current;
		if (!currentPk || currentPk.status !== "active" || Date.now() >= currentPk.endsAtMs) return;
		if (!activeStream?.id || delta <= 0) return;
		const safeDelta = Math.max(1, Math.floor(delta));
		const targetSide = activeStream.id === currentPk.hostAStreamId ? "hostA" : "hostB";
		const eventId = customEventId || `pk_pts_${source}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
		if (seenPkScoreEventIdsRef.current.has(eventId)) return;
		seenPkScoreEventIdsRef.current.add(eventId);
		setPkState((prev) => {
			if (!prev || prev.matchId !== currentPk.matchId || prev.status !== "active") return prev;
			const updated = {
				...prev,
				hostAScore: prev.hostAScore + (targetSide === "hostA" ? safeDelta : 0),
				hostBScore: prev.hostBScore + (targetSide === "hostB" ? safeDelta : 0)
			};
			pkStateRef.current = updated;
			if (isHostRef.current) schedulePersistPkScores(updated);
			return updated;
		});
		const payload = {
			eventId,
			matchId: currentPk.matchId,
			side: targetSide,
			delta: safeDelta,
			source,
			sentAtMs: Date.now()
		};
		Array.from(new Set([currentPk.hostAStreamId, currentPk.hostBStreamId].filter(Boolean))).forEach((sid) => {
			sendLiveSignalToStream(sid, "pk_score", payload);
		});
	}, [activeStream?.id, schedulePersistPkScores]);
	const handleIncomingLiveSignal = (0, import_react.useCallback)((signalType, payload, signalId, sentAtMs) => {
		if (!activeStream?.id) return;
		const dedupKey = signalId || `${signalType}_${payload?.inviteId || payload?.requestId || payload?.eventId || sentAtMs || ""}`;
		if (dedupKey && seenLiveSignalIdsRef.current.has(dedupKey)) return;
		if (dedupKey) seenLiveSignalIdsRef.current.add(dedupKey);
		const myUid = auth.currentUser?.uid || currentUser.id;
		const amHost = isHostRef.current;
		if (signalType === "cohost_invite") {
			if (!amHost) return;
			if (coHostStateRef.current || pkStateRef.current?.status === "active") return;
			const fromStreamId = String(payload.fromStreamId || "");
			if (!fromStreamId || fromStreamId === activeStream.id) return;
			setIncomingCoHostInvite({
				inviteId: String(payload.inviteId || dedupKey),
				fromStreamId,
				fromHost: sanitizeCompactUser(payload.fromHost),
				createdAtMs: Number(payload.createdAtMs || sentAtMs || Date.now())
			});
			return;
		}
		if (signalType === "cohost_accept") {
			if (!amHost) return;
			const partnerStreamId = String(payload.fromStreamId || "");
			if (!partnerStreamId || partnerStreamId === activeStream.id) return;
			const partnerHost = sanitizeCompactUser(payload.fromHost);
			const nextCoHost = {
				sessionId: String(payload.sessionId || `cohost_${Date.now()}`),
				partnerStreamId,
				partnerHost,
				role: "hostA",
				startedAtMs: Number(payload.startedAtMs || Date.now())
			};
			setCoHostState(nextCoHost);
			setPendingCoHostInviteIds(/* @__PURE__ */ new Set());
			setShowCoHostModal(false);
			persistOwnLiveCoHostState(activeStream.id, nextCoHost);
			showToast(`1v1 Co-Host connected with ${partnerHost.displayName}! 🤝`);
			return;
		}
		if (signalType === "cohost_reject") {
			if (!amHost) return;
			const fromHostId = String(payload.fromHostId || "");
			if (fromHostId) setPendingCoHostInviteIds((prev) => {
				const next = new Set(prev);
				next.delete(fromHostId);
				return next;
			});
			showToast(`${String(payload.fromHostName || "Host")} declined your Co-Host invite.`);
			return;
		}
		if (signalType === "cohost_end") {
			setCoHostState(null);
			setPkState(null);
			setPkRequestPending(false);
			setIncomingPkRequest(null);
			if (amHost) persistOwnLiveCoHostState(activeStream.id, null);
			showToast("1v1 Co-Host session ended.");
			return;
		}
		if (signalType === "pk_request") {
			if (!amHost || !coHostStateRef.current) return;
			if (pkStateRef.current?.status === "active") return;
			setIncomingPkRequest({
				requestId: String(payload.requestId || dedupKey),
				sessionId: String(payload.sessionId || coHostStateRef.current.sessionId),
				fromStreamId: String(payload.fromStreamId || coHostStateRef.current.partnerStreamId),
				fromHostId: String(payload.fromHostId || coHostStateRef.current.partnerHost.id),
				fromHostName: String(payload.fromHostName || coHostStateRef.current.partnerHost.displayName),
				fromHostAvatar: String(payload.fromHostAvatar || coHostStateRef.current.partnerHost.avatar),
				durationMs: Number(payload.durationMs || 3e5),
				createdAtMs: Number(payload.createdAtMs || Date.now())
			});
			return;
		}
		if (signalType === "pk_accept") {
			const startedAtMs = Number(payload.startedAtMs || Date.now());
			const endsAtMs = Number(payload.endsAtMs || startedAtMs + 3e5);
			const nextPk = {
				matchId: String(payload.matchId || `pk_${startedAtMs}`),
				sessionId: String(payload.sessionId || coHostStateRef.current?.sessionId || ""),
				status: "active",
				startedAtMs,
				endsAtMs,
				hostAId: String(payload.hostAId || ""),
				hostBId: String(payload.hostBId || ""),
				hostAStreamId: String(payload.hostAStreamId || ""),
				hostBStreamId: String(payload.hostBStreamId || ""),
				hostAScore: 0,
				hostBScore: 0
			};
			setPkState(nextPk);
			setPkRemainingSec(Math.max(0, Math.ceil((endsAtMs - Date.now()) / 1e3)));
			setPkRequestPending(false);
			setPkWinnerBanner(null);
			if (amHost) persistOwnLivePkState(activeStream.id, nextPk, true);
			showToast("⚔️ 5-Minute PK Match Started! Double-tap screen or send gifts!");
			return;
		}
		if (signalType === "pk_reject") {
			if (!amHost) return;
			setPkRequestPending(false);
			showToast(`${String(payload.fromHostName || "Co-Host")} declined the PK request.`);
			return;
		}
		if (signalType === "pk_score") {
			const eventId = String(payload.eventId || dedupKey);
			if (!eventId || seenPkScoreEventIdsRef.current.has(eventId)) return;
			seenPkScoreEventIdsRef.current.add(eventId);
			const delta = Math.max(1, Math.floor(Number(payload.delta || 1)));
			const side = payload.side === "hostA" ? "hostA" : "hostB";
			const matchId = String(payload.matchId || "");
			setPkState((prev) => {
				if (!prev || prev.status !== "active") return prev;
				if (matchId && prev.matchId !== matchId) return prev;
				const updated = {
					...prev,
					hostAScore: prev.hostAScore + (side === "hostA" ? delta : 0),
					hostBScore: prev.hostBScore + (side === "hostB" ? delta : 0)
				};
				pkStateRef.current = updated;
				if (amHost) schedulePersistPkScores(updated);
				return updated;
			});
			return;
		}
		if (signalType === "guest_invite") {
			if (amHost) return;
			if (String(payload.targetUserId || "") !== myUid) return;
			setIncomingGuestInvite({
				inviteId: String(payload.inviteId || dedupKey),
				streamId: String(payload.streamId || activeStream.id),
				hostId: String(payload.hostId || activeStream.host.id),
				hostName: String(payload.hostName || activeStream.host.displayName),
				hostAvatar: String(payload.hostAvatar || activeStream.host.avatar),
				targetUserId: myUid,
				createdAtMs: Number(payload.createdAtMs || Date.now())
			});
			return;
		}
		if (signalType === "guest_accept") {
			const guest = sanitizeCompactUser(payload.guestUser);
			if (!guest.id) return;
			setActiveLiveGuest(guest);
			setPendingGuestInviteIds((prev) => {
				const next = new Set(prev);
				next.delete(guest.id);
				return next;
			});
			if (amHost) {
				updateLiveStreamFields(activeStream.id, { liveGuest: guest }).catch(() => {});
				showToast(`${guest.displayName} joined as Live Guest! 🎉`);
			}
			return;
		}
		if (signalType === "guest_reject") {
			if (!amHost) return;
			const uid = String(payload.userId || "");
			if (uid) setPendingGuestInviteIds((prev) => {
				const next = new Set(prev);
				next.delete(uid);
				return next;
			});
			showToast(`${String(payload.userName || "Viewer")} declined your Guest invite.`);
			return;
		}
		if (signalType === "guest_end") {
			setActiveLiveGuest(null);
			if (amHost) updateLiveStreamFields(activeStream.id, { liveGuest: null }).catch(() => {});
		}
	}, [
		activeStream?.id,
		activeStream?.host?.id,
		activeStream?.host?.displayName,
		activeStream?.host?.avatar,
		currentUser.id,
		schedulePersistPkScores
	]);
	const handleInviteCoHost = (0, import_react.useCallback)((targetStream) => {
		if (!activeStream?.id || !isHost) return;
		if (coHostState) {
			showToast("You are already in a 1v1 Co-Host session!");
			return;
		}
		const inviteId = `cohost_inv_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
		setPendingCoHostInviteIds((prev) => new Set(prev).add(targetStream.host.id));
		sendLiveSignalToStream(targetStream.id, "cohost_invite", {
			inviteId,
			fromStreamId: activeStream.id,
			fromHost: sanitizeCompactUser(activeStream.host),
			createdAtMs: Date.now()
		});
		showToast(`Co-Host invite sent to ${targetStream.host.displayName}! 🤝`);
	}, [
		activeStream?.id,
		activeStream?.host,
		isHost,
		coHostState
	]);
	const handleAcceptCoHostInvite = (0, import_react.useCallback)(() => {
		if (!incomingCoHostInvite || !activeStream?.id || !isHost) return;
		const sessionId = `cohost_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
		const startedAtMs = Date.now();
		const nextCoHostB = {
			sessionId,
			partnerStreamId: incomingCoHostInvite.fromStreamId,
			partnerHost: incomingCoHostInvite.fromHost,
			role: "hostB",
			startedAtMs
		};
		setCoHostState(nextCoHostB);
		setIncomingCoHostInvite(null);
		persistOwnLiveCoHostState(activeStream.id, nextCoHostB);
		sendLiveSignalToStream(incomingCoHostInvite.fromStreamId, "cohost_accept", {
			inviteId: incomingCoHostInvite.inviteId,
			sessionId,
			fromStreamId: activeStream.id,
			fromHost: sanitizeCompactUser(activeStream.host),
			startedAtMs
		});
		showToast(`1v1 Co-Host started with ${incomingCoHostInvite.fromHost.displayName}! 🎬`);
	}, [
		incomingCoHostInvite,
		activeStream?.id,
		activeStream?.host,
		isHost
	]);
	const handleRejectCoHostInvite = (0, import_react.useCallback)(() => {
		if (!incomingCoHostInvite || !activeStream?.id) return;
		sendLiveSignalToStream(incomingCoHostInvite.fromStreamId, "cohost_reject", {
			inviteId: incomingCoHostInvite.inviteId,
			fromHostId: activeStream.host.id,
			fromHostName: activeStream.host.displayName
		});
		setIncomingCoHostInvite(null);
	}, [
		incomingCoHostInvite,
		activeStream?.id,
		activeStream?.host
	]);
	const handleEndCoHostSession = (0, import_react.useCallback)(() => {
		const active = coHostStateRef.current;
		if (!activeStream?.id) return;
		setCoHostState(null);
		setPkState(null);
		setPkRequestPending(false);
		setPkWinnerBanner(null);
		setShowCoHostModal(false);
		if (isHost) {
			persistOwnLiveCoHostState(activeStream.id, null);
			if (active?.partnerStreamId) sendLiveSignalToStream(active.partnerStreamId, "cohost_end", {
				sessionId: active.sessionId,
				fromStreamId: activeStream.id
			});
		}
		showToast("Ended 1v1 Co-Host session");
	}, [activeStream?.id, isHost]);
	const handleRequestPkMatch = (0, import_react.useCallback)(() => {
		const active = coHostStateRef.current;
		if (!active || !activeStream?.id || !isHost) return;
		if (pkStateRef.current?.status === "active" || pkRequestPending) return;
		const requestId = `pk_req_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
		setPkRequestPending(true);
		sendLiveSignalToStream(active.partnerStreamId, "pk_request", {
			requestId,
			sessionId: active.sessionId,
			fromStreamId: activeStream.id,
			fromHostId: activeStream.host.id,
			fromHostName: activeStream.host.displayName,
			fromHostAvatar: activeStream.host.avatar,
			durationMs: LIVE_PK_DURATION_MS,
			createdAtMs: Date.now()
		});
		showToast(`PK Match request sent to ${active.partnerHost.displayName}! ⚔️`);
	}, [
		activeStream?.id,
		activeStream?.host,
		isHost,
		pkRequestPending
	]);
	const handleAcceptPkRequest = (0, import_react.useCallback)(() => {
		const req = incomingPkRequest;
		const active = coHostStateRef.current;
		if (!req || !active || !activeStream?.id || !isHost) return;
		const startedAtMs = Date.now();
		const endsAtMs = startedAtMs + LIVE_PK_DURATION_MS;
		const matchId = `pk_${startedAtMs}_${Math.random().toString(36).slice(2, 6)}`;
		const hostAId = active.role === "hostA" ? activeStream.host.id : active.partnerHost.id;
		const hostBId = active.role === "hostB" ? activeStream.host.id : active.partnerHost.id;
		const hostAStreamId = active.role === "hostA" ? activeStream.id : active.partnerStreamId;
		const hostBStreamId = active.role === "hostB" ? activeStream.id : active.partnerStreamId;
		const nextPk = {
			matchId,
			sessionId: active.sessionId,
			status: "active",
			startedAtMs,
			endsAtMs,
			hostAId,
			hostBId,
			hostAStreamId,
			hostBStreamId,
			hostAScore: 0,
			hostBScore: 0
		};
		setIncomingPkRequest(null);
		setPkState(nextPk);
		setPkRemainingSec(Math.ceil(LIVE_PK_DURATION_MS / 1e3));
		setPkWinnerBanner(null);
		persistOwnLivePkState(activeStream.id, nextPk, true);
		sendLiveSignalToStream(active.partnerStreamId, "pk_accept", {
			requestId: req.requestId,
			matchId,
			sessionId: active.sessionId,
			startedAtMs,
			endsAtMs,
			hostAId,
			hostBId,
			hostAStreamId,
			hostBStreamId
		});
		showToast("⚔️ 5-Minute PK Match Started!");
	}, [
		incomingPkRequest,
		activeStream?.id,
		activeStream?.host?.id,
		isHost
	]);
	const handleRejectPkRequest = (0, import_react.useCallback)(() => {
		const req = incomingPkRequest;
		if (!req || !activeStream?.id) return;
		sendLiveSignalToStream(req.fromStreamId, "pk_reject", {
			requestId: req.requestId,
			fromHostName: activeStream.host.displayName
		});
		setIncomingPkRequest(null);
	}, [
		incomingPkRequest,
		activeStream?.id,
		activeStream?.host?.displayName
	]);
	const handleInviteLiveGuest = (0, import_react.useCallback)((viewer) => {
		if (!activeStream?.id || !isHost || !viewer?.id) return;
		const inviteId = `guest_inv_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
		setPendingGuestInviteIds((prev) => new Set(prev).add(viewer.id));
		sendLiveSignalToStream(activeStream.id, "guest_invite", {
			inviteId,
			streamId: activeStream.id,
			hostId: activeStream.host.id,
			hostName: activeStream.host.displayName,
			hostAvatar: activeStream.host.avatar,
			targetUserId: viewer.id,
			createdAtMs: Date.now()
		});
		showToast(`Guest invite sent to ${viewer.displayName}! 🎤`);
	}, [
		activeStream?.id,
		activeStream?.host,
		isHost
	]);
	const handleAcceptGuestInvite = (0, import_react.useCallback)(() => {
		if (!incomingGuestInvite || !activeStream?.id) return;
		const guestUser = sanitizeCompactUser({
			...currentUser,
			id: auth.currentUser?.uid || currentUser.id
		});
		setIncomingGuestInvite(null);
		setActiveLiveGuest(guestUser);
		sendLiveSignalToStream(activeStream.id, "guest_accept", {
			inviteId: incomingGuestInvite.inviteId,
			guestUser
		});
		showToast("You joined as a Live Guest! 🎉");
	}, [
		incomingGuestInvite,
		activeStream?.id,
		currentUser
	]);
	const handleRejectGuestInvite = (0, import_react.useCallback)(() => {
		if (!incomingGuestInvite || !activeStream?.id) return;
		sendLiveSignalToStream(activeStream.id, "guest_reject", {
			inviteId: incomingGuestInvite.inviteId,
			userId: auth.currentUser?.uid || currentUser.id,
			userName: currentUser.displayName
		});
		setIncomingGuestInvite(null);
	}, [
		incomingGuestInvite,
		activeStream?.id,
		currentUser
	]);
	const handleRemoveLiveGuest = (0, import_react.useCallback)(() => {
		if (!activeStream?.id || !isHost) return;
		setActiveLiveGuest(null);
		updateLiveStreamFields(activeStream.id, { liveGuest: null }).catch(() => {});
		sendLiveSignalToStream(activeStream.id, "guest_end", { streamId: activeStream.id });
		showToast("Guest removed from stage.");
	}, [activeStream?.id, isHost]);
	(0, import_react.useEffect)(() => {
		seenLiveSignalIdsRef.current.clear();
		seenPkScoreEventIdsRef.current.clear();
		setCoHostState(null);
		setPartnerMediaStream(null);
		setPkState(null);
		setPkRemainingSec(0);
		setPkRequestPending(false);
		setPkWinnerBanner(null);
		setActiveLiveGuest(null);
		setIncomingCoHostInvite(null);
		setIncomingPkRequest(null);
		setIncomingGuestInvite(null);
		setPendingCoHostInviteIds(/* @__PURE__ */ new Set());
		setPendingGuestInviteIds(/* @__PURE__ */ new Set());
	}, [activeStream?.id]);
	(0, import_react.useEffect)(() => {
		if (!activeStream?.id) return;
		const unsub = onSnapshot(doc(db, "liveStreams", activeStream.id), (snap) => {
			if (!snap.exists()) return;
			const data = snap.data();
			if (data?.liveGuest?.id) setActiveLiveGuest(sanitizeCompactUser(data.liveGuest));
			else if (data?.liveGuest === null) setActiveLiveGuest(null);
			if (!isHostRef.current) {
				if (data?.isCoHostConnected && data?.coHostStreamId && data?.coHost?.id) setCoHostState((prev) => {
					if (prev && prev.partnerStreamId === data.coHostStreamId && prev.sessionId === (data.coHostSessionId || prev.sessionId)) return prev;
					return {
						sessionId: String(data.coHostSessionId || `cohost_${data.coHostStreamId}`),
						partnerStreamId: String(data.coHostStreamId),
						partnerHost: sanitizeCompactUser(data.coHost),
						role: data.coHostRole === "hostB" ? "hostB" : "hostA",
						startedAtMs: Number(data.pkStartedAtMs || Date.now())
					};
				});
				else if (data?.isCoHostConnected === false) setCoHostState(null);
				if (data?.isPkMatchActive && data?.pkMatchId && typeof data?.pkEndsAtMs === "number" && data.pkEndsAtMs > Date.now()) setPkState((prev) => {
					const incomingLeft = Math.max(0, Number(data.pkLeftScore || 0));
					const incomingRight = Math.max(0, Number(data.pkRightScore || 0));
					if (prev && prev.matchId === data.pkMatchId) return {
						...prev,
						hostAScore: Math.max(prev.hostAScore, incomingLeft),
						hostBScore: Math.max(prev.hostBScore, incomingRight)
					};
					return {
						matchId: String(data.pkMatchId),
						sessionId: String(data.coHostSessionId || ""),
						status: "active",
						startedAtMs: Number(data.pkStartedAtMs || Date.now()),
						endsAtMs: Number(data.pkEndsAtMs),
						hostAId: String(data.pkHostAId || ""),
						hostBId: String(data.pkHostBId || ""),
						hostAStreamId: String(data.pkHostAStreamId || ""),
						hostBStreamId: String(data.pkHostBStreamId || ""),
						hostAScore: incomingLeft,
						hostBScore: incomingRight
					};
				});
				else if (data?.isPkMatchActive === false && pkStateRef.current?.status === "active") setPkState(null);
			}
		}, () => {});
		return () => unsub();
	}, [activeStream?.id]);
	(0, import_react.useEffect)(() => {
		const partnerStreamId = coHostState?.partnerStreamId;
		const partnerHost = coHostState?.partnerHost;
		if (!partnerStreamId || !partnerHost) {
			subscribedPartnerSfuKeyRef.current = null;
			partnerStreamRef.current = null;
			setPartnerMediaStream(null);
			return;
		}
		let cancelled = false;
		subscribedPartnerSfuKeyRef.current = null;
		const subscribePartnerRtc = async (sfuSessionId, publishedTracks, meta) => {
			const inferredEngine = meta?.rtcEngine === "agora" || meta?.rtcEngine === "cloudflare_sfu" ? meta.rtcEngine : sfuSessionId.startsWith("agora:") || Boolean(meta?.agoraChannelName) ? "agora" : "cloudflare_sfu";
			const effectiveSessionKey = sfuSessionId || (meta?.agoraChannelName ? `agora:${meta.agoraChannelName}` : "");
			const key = `${inferredEngine}:${effectiveSessionKey}:${(publishedTracks || []).map((t) => t.trackName).join(",")}`;
			if (!effectiveSessionKey && inferredEngine !== "agora") return;
			if (subscribedPartnerSfuKeyRef.current === key) return;
			subscribedPartnerSfuKeyRef.current = key;
			try {
				const { stream, isVideoOn, isMicOn } = await liveRtcRouter.subscribeToRemoteBroadcast(partnerStreamId, partnerHost, {
					rtcEngine: inferredEngine,
					sfuSessionId: effectiveSessionKey,
					publishedTracks,
					isVideoOn: meta?.isVideoOn,
					isMicOn: meta?.isMicOn,
					preserveLocalHostStream: true,
					onStreamReconnected: (reconnected) => {
						if (cancelled) return;
						partnerStreamRef.current = reconnected;
						setPartnerMediaStream(reconnected);
						setPartnerTrackTick((t) => t + 1);
						attachStreamToVideoSafely(partnerVideoRef.current, reconnected, true);
					},
					onTrackAdded: (_track, updatedStream) => {
						if (cancelled) return;
						partnerStreamRef.current = updatedStream;
						setPartnerMediaStream(updatedStream);
						setPartnerTrackTick((t) => t + 1);
					}
				}, (st) => {
					if (!cancelled) {
						setPartnerIsVideoOn(st.isVideoOn);
						setPartnerIsMicOn(st.isMicOn);
					}
				});
				if (cancelled) return;
				partnerStreamRef.current = stream;
				setPartnerMediaStream(stream);
				setPartnerTrackTick((t) => t + 1);
				setPartnerIsVideoOn(isVideoOn);
				setPartnerIsMicOn(isMicOn);
				attachStreamToVideoSafely(partnerVideoRef.current, stream, true);
			} catch {
				subscribedPartnerSfuKeyRef.current = null;
			}
		};
		const handlePartnerTrackEvent = (e) => {
			const detail = e.detail;
			if (!detail || detail.streamId !== partnerStreamId || !detail.stream) return;
			partnerStreamRef.current = detail.stream;
			setPartnerMediaStream(detail.stream);
			setPartnerTrackTick((t) => t + 1);
		};
		window.addEventListener("alphamate-live-remote-track", handlePartnerTrackEvent);
		let partnerDocSeen = false;
		const unsubPartnerDoc = onSnapshot(doc(db, "liveStreams", partnerStreamId), (snap) => {
			if (cancelled) return;
			if (!snap.exists()) {
				if (partnerDocSeen && isHostRef.current && activeStream?.id) {
					setCoHostState(null);
					setPkState(null);
					persistOwnLiveCoHostState(activeStream.id, null);
					showToast(`${partnerHost.displayName} ended their live stream.`);
				}
				return;
			}
			partnerDocSeen = true;
			const data = snap.data();
			if (data?.isActive === false && isHostRef.current && activeStream?.id) {
				setCoHostState(null);
				setPkState(null);
				persistOwnLiveCoHostState(activeStream.id, null);
				showToast(`${partnerHost.displayName} ended their live stream.`);
				return;
			}
			setPartnerIsVideoOn(data.isVideoOn !== false);
			setPartnerIsMicOn(data.isMicOn !== false);
			if (data?.pkMatchId && pkStateRef.current?.matchId === data.pkMatchId) {
				const pLeft = Math.max(0, Number(data.pkLeftScore || 0));
				const pRight = Math.max(0, Number(data.pkRightScore || 0));
				setPkState((prev) => {
					if (!prev || prev.matchId !== data.pkMatchId) return prev;
					if (pLeft <= prev.hostAScore && pRight <= prev.hostBScore) return prev;
					return {
						...prev,
						hostAScore: Math.max(prev.hostAScore, pLeft),
						hostBScore: Math.max(prev.hostBScore, pRight)
					};
				});
			}
			const hasAgora = data.rtcEngine === "agora" || Boolean(data.agoraChannelName) || String(data.sfuSessionId || "").startsWith("agora:");
			if (data.sfuSessionId && Array.isArray(data.publishedTracks) && data.publishedTracks.length > 0 || hasAgora) subscribePartnerRtc(data.sfuSessionId || (data.agoraChannelName ? `agora:${data.agoraChannelName}` : ""), Array.isArray(data.publishedTracks) ? data.publishedTracks : [], data);
		}, () => {});
		return () => {
			cancelled = true;
			window.removeEventListener("alphamate-live-remote-track", handlePartnerTrackEvent);
			unsubPartnerDoc();
			subscribedPartnerSfuKeyRef.current = null;
			partnerStreamRef.current = null;
			setPartnerMediaStream(null);
			detachVideoElementSafely(partnerVideoRef.current);
			liveRtcRouter.unsubscribeFromRemoteBroadcast(partnerStreamId).catch(() => {});
		};
	}, [
		coHostState?.partnerStreamId,
		coHostState?.partnerHost?.id,
		activeStream?.id,
		attachStreamToVideoSafely,
		detachVideoElementSafely
	]);
	(0, import_react.useEffect)(() => {
		if (!isInCoHost1v1) return;
		const audioEl = partnerAudioRef.current;
		const source = partnerMediaStream || partnerStreamRef.current;
		if (!audioEl || !source) return;
		const shouldMute = activeRole === "viewer" && isRemoteAudioMuted;
		const syncPartnerAudio = () => {
			const tracks = source.getAudioTracks();
			audioEl.srcObject = new MediaStream(tracks);
			audioEl.autoplay = true;
			audioEl.muted = shouldMute;
			audioEl.volume = 1;
			tracks.forEach((t) => {
				t.enabled = true;
			});
		};
		const attemptPlay = () => {
			if (shouldMute || source.getAudioTracks().length === 0) return;
			audioEl.muted = false;
			audioEl.volume = 1;
			audioEl.play().catch(() => {});
		};
		const onAddTrack = () => {
			syncPartnerAudio();
			attemptPlay();
		};
		syncPartnerAudio();
		source.addEventListener("addtrack", onAddTrack);
		audioEl.addEventListener("canplay", attemptPlay);
		attemptPlay();
		return () => {
			source.removeEventListener("addtrack", onAddTrack);
			audioEl.removeEventListener("canplay", attemptPlay);
			audioEl.pause();
			audioEl.srcObject = null;
		};
	}, [
		isInCoHost1v1,
		activeRole,
		isRemoteAudioMuted,
		partnerMediaStream,
		partnerTrackTick
	]);
	(0, import_react.useEffect)(() => {
		if (!pkState || pkState.status !== "active") {
			setPkRemainingSec(0);
			return;
		}
		const updateCountdown = () => {
			const remaining = Math.max(0, Math.ceil((pkState.endsAtMs - Date.now()) / 1e3));
			setPkRemainingSec(remaining);
			if (remaining <= 0) {
				const latest = pkStateRef.current;
				const leftScore = latest?.hostAScore ?? pkState.hostAScore;
				const rightScore = latest?.hostBScore ?? pkState.hostBScore;
				const hostAName = coHostStateRef.current?.role === "hostA" ? activeStream?.host?.displayName || "Host A" : coHostStateRef.current?.partnerHost?.displayName || "Host A";
				const hostBName = coHostStateRef.current?.role === "hostB" ? activeStream?.host?.displayName || "Host B" : coHostStateRef.current?.partnerHost?.displayName || "Host B";
				setPkWinnerBanner({
					winnerName: leftScore > rightScore ? hostAName : hostBName,
					isDraw: leftScore === rightScore,
					leftScore,
					rightScore
				});
				setPkState(null);
				if (isHostRef.current && activeStream?.id) persistOwnLivePkState(activeStream.id, null, Boolean(coHostStateRef.current));
				setTimeout(() => setPkWinnerBanner(null), 6500);
				return false;
			}
			return true;
		};
		if (!updateCountdown()) return;
		const interval = setInterval(() => {
			if (!updateCountdown()) clearInterval(interval);
		}, 1e3);
		return () => clearInterval(interval);
	}, [
		pkState?.matchId,
		pkState?.endsAtMs,
		pkState?.status,
		activeStream?.id,
		activeStream?.host?.displayName
	]);
	(0, import_react.useEffect)(() => {
		const streamId = activeStream?.id;
		if (!streamId) return;
		const uid = auth.currentUser?.uid || currentUser.id;
		const profile = {
			id: uid,
			uniqueId: currentUser.uniqueId || uid,
			username: currentUser.username || currentUser.displayName,
			displayName: currentUser.displayName,
			avatar: currentUser.avatar,
			level: currentUser.level,
			vipTier: currentUser.vipTier,
			countryFlag: currentUser.countryFlag,
			isVerified: currentUser.isVerified,
			isHost: activeStream.host?.id === uid,
			joinedAtMs: Date.now()
		};
		realtimeSocket.joinRoom("live", streamId, profile, totalHeartCount);
		joinLiveStreamViewer(streamId, profile).catch(() => {});
		seenLiveViewerIdsRef.current = /* @__PURE__ */ new Set([uid]);
		liveViewersSeededRef.current = false;
		currentUser.displayName, currentUser.vipTier;
		const heartbeatTimer = setInterval(() => {
			joinLiveStreamViewer(streamId, profile).catch(() => {});
		}, 25e3);
		const unsubWsRoom = realtimeSocket.onRoomEvent("live", streamId, (ev) => {
			if (ev.type === "room:state_init" || ev.type === "room:viewers") {
				const incomingViewers = Array.isArray(ev.viewers) ? ev.viewers : [];
				setWsViewers(incomingViewers);
				if (ev.type === "room:state_init" || !liveViewersSeededRef.current) {
					liveViewersSeededRef.current = true;
					incomingViewers.forEach((v) => {
						if (v?.id) seenLiveViewerIdsRef.current.add(v.id);
					});
				} else for (const v of incomingViewers) {
					if (!v?.id || v.id === uid || seenLiveViewerIdsRef.current.has(v.id)) continue;
					seenLiveViewerIdsRef.current.add(v.id);
					const nowMs = Date.now();
					setComments((prev) => [...prev.slice(-149), {
						id: `join_${streamId}_${v.id}_${nowMs}`,
						senderId: v.id,
						user: v.displayName || "Viewer",
						avatar: v.avatar,
						text: "joined the live stream ✨",
						vipLevel: Number(v.vipTier || 0),
						level: Number(v.level || 0),
						isEntryNotice: true,
						createdAtMs: nowMs
					}]);
					v.displayName, v.id, Number(v.vipTier || 0);
					break;
				}
			} else if (ev.type === "room:signal" && (ev.signal?.type === "stream_ended" || ev.signal?.type === "host_left") && !isHost) setIsBroadcastEnded(true);
			else if (ev.type === "room:signal" && ev.roomId === streamId && ev.signal?.type === "gift_combo" && ev.senderId !== (auth.currentUser?.uid || currentUser.id)) {
				const sig = ev.signal;
				const localNow = Date.now();
				const wsEventId = String(sig.eventId || "").trim() || `ws_gift_${streamId}_${ev.senderId}_${localNow}`;
				if (sig.gift && !seenLiveGiftEventIdsRef.current.has(wsEventId)) {
					seenLiveGiftEventIdsRef.current.add(wsEventId);
					const incomingGift = sig.gift;
					const resolvedGift = resolveGiftWithOfficialCatalog({ gift: incomingGift }, publishedCatalogGiftsRef.current);
					enqueueLiveGiftAnimation({
						id: wsEventId,
						gift: resolvedGift,
						senderName: String(sig.senderName || "Viewer"),
						senderAvatar: sig.senderAvatar ? String(sig.senderAvatar) : void 0,
						senderVipTier: Number(sig.senderVipTier || 1),
						recipientName: String(sig.recipientName || activeStream.host.displayName || "Host"),
						comboCount: Number(sig.comboCount || 1),
						quantity: Number(sig.quantity || 1),
						timestamp: localNow,
						streamId
					});
				}
			} else if (ev.type === "room:signal" && ev.roomId === streamId && ev.signal?.type && [
				"cohost_invite",
				"cohost_accept",
				"cohost_reject",
				"cohost_end",
				"pk_request",
				"pk_accept",
				"pk_reject",
				"pk_score",
				"guest_invite",
				"guest_accept",
				"guest_reject",
				"guest_end"
			].includes(String(ev.signal.type))) handleIncomingLiveSignal(ev.signal.type, ev.signal, ev.signal.signalId ? String(ev.signal.signalId) : void 0, Date.now());
		});
		const unsubFirestoreViewers = subscribeToLiveStreamViewers(streamId, (list) => {
			setFirestoreViewers(list);
		});
		const handleLeavePage = () => {
			leaveLiveStreamViewer(streamId, uid).catch(() => {});
		};
		window.addEventListener("pagehide", handleLeavePage);
		return () => {
			clearInterval(heartbeatTimer);
			window.removeEventListener("pagehide", handleLeavePage);
			unsubWsRoom();
			unsubFirestoreViewers();
			realtimeSocket.leaveRoom("live", streamId);
			leaveLiveStreamViewer(streamId, uid).catch(() => {});
		};
	}, [
		activeStream?.id,
		currentUser.id,
		isHost
	]);
	const realViewersList = (0, import_react.useMemo)(() => {
		if (!activeStream) return [];
		const byId = /* @__PURE__ */ new Map();
		const addEntry = (raw) => {
			if (!raw?.id || byId.has(raw.id)) return;
			byId.set(raw.id, {
				id: raw.id,
				uniqueId: raw.uniqueId || raw.id,
				username: raw.username || (raw.displayName || "viewer").replace(/\s+/g, "_"),
				displayName: raw.displayName || "Viewer",
				avatar: safeImageSrc(raw.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
				bio: "Alpha Mate live viewer",
				followersCount: 0,
				followingCount: 0,
				likesCount: 0,
				level: Number(raw.level ?? 0),
				xp: 0,
				nextLevelXp: 5e4,
				vipTier: Number(raw.vipTier ?? 0),
				countryFlag: raw.countryFlag,
				coins: 0,
				diamonds: 0,
				isVerified: Boolean(raw.isVerified),
				isHost: raw.id === activeStream.host?.id || Boolean(raw.isHost)
			});
		};
		if (activeStream.host) addEntry({
			...activeStream.host,
			isHost: true
		});
		wsViewers.forEach(addEntry);
		firestoreViewers.forEach(addEntry);
		const selfId = auth.currentUser?.uid || currentUser.id;
		if (selfId) addEntry({
			...currentUser,
			id: selfId,
			isHost: selfId === activeStream.host?.id
		});
		return Array.from(byId.values());
	}, [
		activeStream,
		wsViewers,
		firestoreViewers,
		currentUser
	]);
	(0, import_react.useEffect)(() => {
		if (!activeStream?.id) return;
		const count = Math.max(1, realViewersList.length);
		setViewerCount(count);
		if (isHost && activeStream.viewerCount !== count) updateLiveStreamFields(activeStream.id, { viewerCount: count }).catch(() => {});
	}, [
		activeStream?.id,
		realViewersList.length,
		isHost
	]);
	(0, import_react.useEffect)(() => {
		if (!activeStream?.id) return;
		const offCount = subscribeToLiveHeartCount("live", activeStream.id, setTotalHeartCount, (e) => console.warn("[Live hearts]", e));
		const offEvents = subscribeToLiveHeartEvents("live", activeStream.id, (event) => {
			if (event.senderId !== auth.currentUser?.uid) {
				spawnHeart();
				spawnHeart();
			}
		}, (e) => console.warn("[Live heart events]", e));
		return () => {
			offCount();
			offEvents();
		};
	}, [activeStream?.id, liveRefreshTick]);
	(0, import_react.useEffect)(() => {
		if (!activeStream) return;
		let isMounted = true;
		const handlePageHide = () => {
			if (activeRole === "host") {
				detachVideoElementSafely(hostVideoRef.current);
				realtimeSocket.sendRoomSignal("live", activeStream.id, { type: "stream_ended" });
				realtimeSocket.removeLiveStream(activeStream.id);
				liveRtcRouter.stopHostBroadcast(activeStream.id, true).catch(() => {});
				deleteLiveStreamFromFirestore(activeStream.id).catch(() => {});
			} else {
				detachVideoElementSafely(remoteVideoRef.current);
				liveRtcRouter.unsubscribeFromRemoteBroadcast(activeStream.id, true).catch(() => {});
			}
		};
		window.addEventListener("pagehide", handlePageHide);
		window.addEventListener("beforeunload", handlePageHide);
		if (activeRole === "viewer") {
			p2pStreamingEngine.stopLocalMediaStream();
			setStreamStatus("connecting");
			setStreamError(null);
			subscribedSfuKeyRef.current = null;
			remoteStreamRef.current = null;
			const attemptViewerSubscribe = async (sfuSessionId, publishedTracks, meta) => {
				const inferredEngine = meta?.rtcEngine === "agora" || meta?.rtcEngine === "cloudflare_sfu" ? meta.rtcEngine : sfuSessionId.startsWith("agora:") || Boolean(meta?.agoraChannelName) ? "agora" : "cloudflare_sfu";
				const effectiveSessionKey = sfuSessionId || (meta?.agoraChannelName ? `agora:${meta.agoraChannelName}` : "");
				const trackKey = `${inferredEngine}:${effectiveSessionKey}:${(publishedTracks || []).map((t) => t.trackName).join(",")}`;
				if (subscribedSfuKeyRef.current === trackKey) return;
				subscribedSfuKeyRef.current = trackKey;
				setStreamStatus("connecting");
				setStreamError(null);
				try {
					const { stream, isVideoOn, isMicOn } = await liveRtcRouter.subscribeToRemoteBroadcast(activeStream.id, activeStream.host, {
						rtcEngine: inferredEngine,
						sfuSessionId: effectiveSessionKey,
						publishedTracks,
						isVideoOn: meta?.isVideoOn,
						isMicOn: meta?.isMicOn,
						onConnectionStateChange: (connState) => {
							if (!isMounted) return;
							if (connState === "disconnected" || connState === "connecting" || connState === "reconnecting") {
								setStreamStatus("connecting");
								setStreamError(null);
							} else if (connState === "connected") {
								setStreamStatus("live");
								setStreamError(null);
							} else if (connState === "failed") {
								setStreamStatus("error");
								setStreamError("Network Error — Alpha Mate could not reconnect. Tap Retry.");
							}
						},
						onStreamReconnected: (reconnectedStream) => {
							if (!isMounted) return;
							remoteStreamRef.current = reconnectedStream;
							setRemoteMediaStream(reconnectedStream);
							setRemoteTrackTick((t) => t + 1);
							setStreamStatus("live");
							setStreamError(null);
							attachStreamToVideoSafely(remoteVideoRef.current, reconnectedStream, true);
						},
						onTrackAdded: (_track, updatedStream) => {
							if (!isMounted) return;
							remoteStreamRef.current = updatedStream;
							setRemoteMediaStream(updatedStream);
							setRemoteTrackTick((t) => t + 1);
						}
					}, (state) => {
						if (isMounted) {
							setIsRemoteVideoOn(state.isVideoOn);
							setIsRemoteMicOn(state.isMicOn);
						}
					});
					if (!isMounted) return;
					remoteStreamRef.current = stream;
					setRemoteMediaStream(stream);
					setRemoteTrackTick((t) => t + 1);
					setIsRemoteVideoOn(isVideoOn);
					setIsRemoteMicOn(isMicOn);
					setStreamStatus("live");
					attachStreamToVideoSafely(remoteVideoRef.current, stream, true);
				} catch (err) {
					if (!isMounted) return;
					subscribedSfuKeyRef.current = null;
					setStreamStatus("error");
					setStreamError("Alpha Mate is reconnecting your Live connection…");
				}
			};
			if (activeStream.sfuSessionId && activeStream.publishedTracks?.length || activeStream.rtcEngine === "agora" || activeStream.agoraChannelName) attemptViewerSubscribe(activeStream.sfuSessionId || (activeStream.agoraChannelName ? `agora:${activeStream.agoraChannelName}` : ""), activeStream.publishedTracks || [], activeStream);
			let firestoreDocSeen = false;
			const unsubDoc = onSnapshot(doc(db, "liveStreams", activeStream.id), (snapshot) => {
				if (!isMounted) return;
				if (!snapshot.exists()) {
					if (firestoreDocSeen) {
						setIsBroadcastEnded(true);
						liveRtcRouter.unsubscribeFromRemoteBroadcast(activeStream.id).catch(() => {});
					}
					return;
				}
				firestoreDocSeen = true;
				const data = snapshot.data();
				if (data?.isActive === false) {
					setIsBroadcastEnded(true);
					liveRtcRouter.unsubscribeFromRemoteBroadcast(activeStream.id).catch(() => {});
					return;
				}
				setIsRemoteVideoOn(data.isVideoOn !== false);
				setIsRemoteMicOn(data.isMicOn !== false);
				if (typeof data.viewerCount === "number" && realViewersList.length <= 1) setViewerCount((prev) => Math.max(prev, data.viewerCount));
				if (Array.isArray(data.moderatorIds)) setModeratorIds(data.moderatorIds);
				if (Array.isArray(data.kickedUserIds)) setKickedUserIds(data.kickedUserIds);
				if (Array.isArray(data.blockedUserIds)) setBlockedUserIds(data.blockedUserIds);
				const hasAgoraChannel = data.rtcEngine === "agora" || Boolean(data.agoraChannelName) || String(data.sfuSessionId || "").startsWith("agora:");
				if (data.sfuSessionId && Array.isArray(data.publishedTracks) && data.publishedTracks.length > 0 || hasAgoraChannel) attemptViewerSubscribe(data.sfuSessionId || (data.agoraChannelName ? `agora:${data.agoraChannelName}` : ""), Array.isArray(data.publishedTracks) ? data.publishedTracks : [], data);
				else if (!subscribedSfuKeyRef.current) {
					setStreamStatus("error");
					setStreamError("Host media stream is not active yet.");
				}
			});
			const unsubWsLiveMeta = realtimeSocket.onDiscoveryUpdate((ev) => {
				if (!isMounted) return;
				if (ev.type === "live:remove" && ev.streamId === activeStream.id) {
					setIsBroadcastEnded(true);
					liveRtcRouter.unsubscribeFromRemoteBroadcast(activeStream.id).catch(() => {});
				} else if (ev.type === "live:upsert" && ev.stream?.id === activeStream.id) {
					const item = ev.stream;
					if (typeof item.isVideoOn === "boolean") setIsRemoteVideoOn(item.isVideoOn);
					if (typeof item.isMicOn === "boolean") setIsRemoteMicOn(item.isMicOn);
					const hasAgoraItem = item.rtcEngine === "agora" || Boolean(item.agoraChannelName) || String(item.sfuSessionId || "").startsWith("agora:");
					if (item.sfuSessionId && Array.isArray(item.publishedTracks) && item.publishedTracks.length > 0 || hasAgoraItem) attemptViewerSubscribe(item.sfuSessionId || (item.agoraChannelName ? `agora:${item.agoraChannelName}` : ""), Array.isArray(item.publishedTracks) ? item.publishedTracks : [], item);
				}
			});
			return () => {
				isMounted = false;
				unsubDoc();
				unsubWsLiveMeta();
				window.removeEventListener("pagehide", handlePageHide);
				window.removeEventListener("beforeunload", handlePageHide);
				subscribedSfuKeyRef.current = null;
				remoteStreamRef.current = null;
				setRemoteMediaStream(null);
				detachVideoElementSafely(remoteVideoRef.current);
				liveRtcRouter.unsubscribeFromRemoteBroadcast(activeStream.id).catch(() => {});
			};
		} else {
			setStreamStatus("connecting");
			setStreamError(null);
			let earlyPublishedKey = "";
			let latestPublishedPayload = null;
			const announceStreamReady = async (sfuSessionId, publishedTracks, stream, rtcEngine = "cloudflare_sfu", agoraChannelName) => {
				const key = `${rtcEngine}:${sfuSessionId}:${publishedTracks.map((t) => t.trackName).join(",")}`;
				if (earlyPublishedKey === key || !isMounted) return;
				earlyPublishedKey = key;
				localHostStreamRef.current = stream;
				attachStreamToVideoSafely(hostVideoRef.current, stream, true);
				const streamPayload = {
					...activeStream,
					host: {
						...activeStream.host,
						id: auth.currentUser?.uid || activeStream.host.id
					},
					isActive: true,
					rtcEngine,
					...agoraChannelName ? { agoraChannelName } : {},
					sfuSessionId,
					publishedTracks,
					isVideoOn: isHostVideoOn,
					isMicOn: isHostMicOn,
					lastSeenAtMs: Date.now()
				};
				latestPublishedPayload = streamPayload;
				await publishLiveStream(streamPayload);
			};
			const wsHeartbeatTimer = setInterval(() => {
				if (!isMounted || !latestPublishedPayload) return;
				realtimeSocket.announceLiveStream({
					...latestPublishedPayload,
					isHostPresent: true,
					hostLeftAtMs: null,
					autoCloseAtMs: null,
					lastSeenAtMs: Date.now()
				});
			}, 6e3);
			const initHostCameraAndSfu = async () => {
				try {
					const result = await liveRtcRouter.startSoloLiveHost({
						streamId: activeStream.id,
						hostId: auth.currentUser?.uid || currentUser.id,
						facing: facingMode,
						isVideoOn: isHostVideoOn,
						isMicOn: isHostMicOn,
						preferredEngine: activeStream.rtcEngine,
						onPublishedEarly: (early) => {
							announceStreamReady(early.sfuSessionId, early.publishedTracks, early.stream, early.rtcEngine, early.agoraChannelName).catch(() => {});
						},
						onConnectionStateChange: (connState) => {
							if (!isMounted) return;
							if (connState === "disconnected" || connState === "connecting" || connState === "reconnecting") {
								setStreamStatus("connecting");
								setStreamError(null);
							} else if (connState === "connected") {
								setStreamStatus("live");
								setStreamError(null);
							} else if (connState === "failed") {
								setStreamStatus("error");
								setStreamError("Live WebRTC connection lost after reconnect attempts. Tap Retry.");
							}
						},
						onReconnected: ({ stream }) => {
							if (!isMounted) return;
							localHostStreamRef.current = stream;
							attachStreamToVideoSafely(hostVideoRef.current, stream, true);
							setStreamStatus("live");
							setStreamError(null);
							showToast("Live stream reconnected!");
						}
					});
					if (!isMounted) {
						await liveRtcRouter.stopHostBroadcast(activeStream.id);
						return;
					}
					await announceStreamReady(result.sfuSessionId, result.publishedTracks, result.stream, result.rtcEngine, result.agoraChannelName);
					if (!isMounted) return;
					setStreamStatus("live");
				} catch (err) {
					if (!isMounted) return;
					const errMsg = String(err?.message || "");
					const isPermissionDenied = err?.code === "MEDIA_PERMISSION_DENIED" || err?.code === "MEDIA_DEVICE_NOT_FOUND" || err?.code === "MEDIA_UNAVAILABLE" || err?.name === "NotAllowedError" || err?.name === "PermissionDeniedError" || err?.name === "SecurityError" || /permission denied|permission dismissed|not allowed/i.test(errMsg);
					if (err?.code === "SFU_NOT_CONFIGURED" || err?.code === "AGORA_NOT_CONFIGURED" || err?.status === 503) console.warn("[Solo Live Host] RTC engine unavailable:", errMsg || err);
					else if (isPermissionDenied) console.warn("[Solo Live Host] Camera/microphone permission or device unavailable:", errMsg || err);
					else console.error("[Solo Live Host] Broadcast publish failed:", err);
					setStreamStatus("error");
					setStreamError(isPermissionDenied ? errMsg || "Camera and microphone permission was denied. Please allow access in your browser or device settings, then tap Retry." : err instanceof Error ? err.message : "Alpha Mate Live could not connect. Please try again.");
				}
			};
			initHostCameraAndSfu();
			return () => {
				isMounted = false;
				clearInterval(wsHeartbeatTimer);
				window.removeEventListener("pagehide", handlePageHide);
				window.removeEventListener("beforeunload", handlePageHide);
				detachVideoElementSafely(hostVideoRef.current);
				liveRtcRouter.stopHostBroadcast(activeStream.id).catch(() => {});
			};
		}
	}, [
		activeRole,
		activeStream?.id,
		retryToken,
		attachStreamToVideoSafely,
		detachVideoElementSafely
	]);
	const handleFlipCamera = async () => {
		if (activeRole !== "host" || !activeStream) return;
		const nextFacing = facingMode === "user" ? "environment" : "user";
		try {
			const newStream = await liveRtcRouter.flipCamera(activeStream.id);
			setFacingMode(nextFacing);
			if (newStream) {
				localHostStreamRef.current = newStream;
				attachStreamToVideoSafely(hostVideoRef.current, newStream, true);
			}
			showToast(nextFacing === "user" ? "Front Camera 🤳" : "Rear Camera 📷");
		} catch (err) {
			console.warn("Flip camera error", err);
			showToast("Unable to switch camera on this device.");
		}
	};
	const handleToggleHostMic = () => {
		if (!activeStream) return;
		const nextState = !isHostMicOn;
		setIsHostMicOn(nextState);
		liveRtcRouter.setHostMicState(activeStream.id, nextState);
		updateLiveStreamFields(activeStream.id, { isMicOn: nextState }).catch(() => {});
		showToast(nextState ? "Microphone Active 🎙️" : "Microphone Muted 🔇");
	};
	const handleToggleHostVideo = () => {
		if (!activeStream) return;
		const nextState = !isHostVideoOn;
		setIsHostVideoOn(nextState);
		liveRtcRouter.setHostCameraState(activeStream.id, nextState);
		updateLiveStreamFields(activeStream.id, { isVideoOn: nextState }).catch(() => {});
		showToast(nextState ? "Camera Video Active 📹" : "Camera is Off 📷🚫");
	};
	const handleToggleRolePerspective = () => {
		if (!isHostByUser) return;
		const nextRole = activeRole === "host" ? "viewer" : "host";
		setActiveRole(nextRole);
		showToast(nextRole === "host" ? "Switched to Host HUD 🎙️" : "Switched to Viewer Mode 👁️");
	};
	const handleUnmuteRemoteAudio = () => {
		setIsRemoteAudioMuted(false);
		setAutoplayBlocked(false);
		audioManager.unlock();
		if (activeStream?.id) liveRtcRouter.resumeViewerAudio(activeStream.id);
		if (remoteVideoRef.current) {
			remoteVideoRef.current.muted = true;
			remoteVideoRef.current.play().catch(() => {});
		}
		if (remoteAudioRef.current) {
			remoteAudioRef.current.muted = false;
			remoteAudioRef.current.play().catch(() => setAutoplayBlocked(true));
		}
		if (partnerAudioRef.current) {
			partnerAudioRef.current.muted = false;
			partnerAudioRef.current.play().catch(() => {});
		}
		showToast("Host Audio Playing 🔊");
	};
	(0, import_react.useEffect)(() => {
		if (liveRefreshTick <= 0 || liveRefreshTick === lastHandledRefreshTickRef.current) return;
		lastHandledRefreshTickRef.current = liveRefreshTick;
		if (!activeStream?.id) return;
		setStreamError(null);
		setStreamStatus("connecting");
		subscribedSfuKeyRef.current = null;
		setRetryToken((n) => n + 1);
		if (activeRole === "viewer" && !isRemoteAudioMuted) remoteAudioRef.current?.play().then(() => setAutoplayBlocked(false)).catch(() => {});
		showToast("Broadcast & network refreshed");
	}, [
		liveRefreshTick,
		activeStream?.id,
		activeRole,
		isRemoteAudioMuted
	]);
	(0, import_react.useEffect)(() => {
		commentsEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [comments]);
	(0, import_react.useEffect)(() => {
		const timer = setInterval(() => {
			setDurationSecs((d) => d + 1);
		}, 1e3);
		return () => {
			clearInterval(timer);
		};
	}, []);
	const formatTime = (secs) => {
		const m = Math.floor(secs / 60);
		const s = secs % 60;
		return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
	};
	const spawnHeart = (clientX, clientY) => {
		const colors = [
			"#EC4899",
			"#A855F7",
			"#F43F5E",
			"#C084FC",
			"#F59E0B",
			"#38BDF8"
		];
		const newHeart = {
			id: Date.now() + Math.random(),
			x: clientX ? clientX - 20 + (Math.random() * 30 - 15) : Math.floor(Math.random() * 60) - 30,
			y: clientY ? clientY - 40 : 0,
			color: colors[Math.floor(Math.random() * colors.length)]
		};
		setHearts((prev) => [...prev, newHeart]);
		setTimeout(() => {
			setHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
		}, 1800);
	};
	const handleScreenTouchOrClick = (e) => {
		if (activeRole === "viewer" && remoteVideoRef.current) remoteVideoRef.current.play().catch(() => {});
		if (activeRole === "viewer" && remoteAudioRef.current && !isRemoteAudioMuted) remoteAudioRef.current.play().catch(() => setAutoplayBlocked(true));
		const now = Date.now();
		if (now - lastTapRef.current < 320) {
			const clientX = "touches" in e && e.touches[0] ? e.touches[0].clientX : e.clientX;
			const clientY = "touches" in e && e.touches[0] ? e.touches[0].clientY : e.clientY;
			spawnHeart(clientX, clientY);
			spawnHeart(clientX ? clientX + 15 : void 0, clientY ? clientY - 15 : void 0);
			lastHeartSentAtRef.current = Date.now();
			if (activeStream?.id) {
				sendLiveHeart("live", activeStream.id).catch((err) => console.warn("[Live heart send]", err));
				awardPkPoints(1, "heart");
			}
			lastTapRef.current = 0;
		} else lastTapRef.current = now;
	};
	(0, import_react.useEffect)(() => {
		if (!activeStream?.id) return;
		const currentStreamId = activeStream.id;
		liveMessagesHydratedRef.current = false;
		const unsubscribe = subscribeToLiveStreamMessages(currentStreamId, (remoteComments) => {
			if (remoteComments && remoteComments.length > 0) {
				remoteComments.forEach((rc) => {
					if (!rc?.isSystemSignal || !rc?.signalType) return;
					const sigKey = String(rc.signalId || rc.id || "").trim();
					const sentMs = Number(rc.sentAtMs || (rc.createdAt?.toMillis ? rc.createdAt.toMillis() : Date.now()));
					if (!liveMessagesHydratedRef.current) {
						if (sentMs < streamJoinedAtRef.current - 6e3) {
							if (sigKey) seenLiveSignalIdsRef.current.add(sigKey);
							return;
						}
					}
					handleIncomingLiveSignal(rc.signalType, rc.signalPayload || {}, sigKey, sentMs);
				});
				const visibleRemoteComments = remoteComments.filter((rc) => !rc?.isSystemSignal);
				const mappedRemote = visibleRemoteComments.map((rc, idx) => ({
					id: rc.id,
					senderId: rc.senderId,
					user: rc.user || "Viewer",
					avatar: rc.avatar,
					text: rc.text || "",
					vipLevel: rc.vipLevel ?? 0,
					level: rc.level ?? 0,
					isGiftHighlight: rc.isGiftHighlight,
					isEntryNotice: rc.isEntryNotice,
					createdAtMs: Number(rc.sentAtMs || (rc.createdAt?.toMillis ? rc.createdAt.toMillis() : streamJoinedAtRef.current + idx))
				}));
				setComments((prev) => {
					const localOnly = prev.filter((c) => c.isAiBot || c.isEntryNotice && String(c.id).startsWith("join_"));
					if (localOnly.length === 0) return mappedRemote;
					return [...mappedRemote, ...localOnly].sort((a, b) => (a.createdAtMs ?? 0) - (b.createdAtMs ?? 0)).slice(-150);
				});
				if (!liveMessagesHydratedRef.current) {
					liveMessagesHydratedRef.current = true;
					visibleRemoteComments.forEach((rc) => {
						if (rc.isGiftHighlight) {
							const key = String(rc.giftEventId || rc.id || "").trim();
							if (key) seenLiveGiftEventIdsRef.current.add(key);
						}
					});
				} else visibleRemoteComments.forEach((rc) => {
					if (!rc.isGiftHighlight || !rc.giftId && !rc.giftName) return;
					const eventKey = String(rc.giftEventId || rc.id || "").trim();
					if (!eventKey || seenLiveGiftEventIdsRef.current.has(eventKey)) return;
					const sentMs = Number(rc.sentAtMs || (rc.createdAt?.toMillis ? rc.createdAt.toMillis() : Date.now()));
					if (sentMs < streamJoinedAtRef.current - 12e4) {
						seenLiveGiftEventIdsRef.current.add(eventKey);
						return;
					}
					seenLiveGiftEventIdsRef.current.add(eventKey);
					const resolvedGift = resolveGiftWithOfficialCatalog({
						id: rc.giftId ? String(rc.giftId) : void 0,
						name: rc.giftName ? String(rc.giftName) : void 0,
						icon: rc.giftIcon ? String(rc.giftIcon) : void 0,
						coins: Math.max(1, Number(rc.giftCoins) || 100)
					}, publishedCatalogGiftsRef.current);
					enqueueLiveGiftAnimation({
						id: eventKey,
						gift: resolvedGift,
						senderName: String(rc.user || "Viewer"),
						senderAvatar: rc.avatar ? String(rc.avatar) : void 0,
						senderVipTier: Number(rc.vipLevel || 0),
						recipientName: String(rc.recipientName || activeStream.host?.displayName || "Host"),
						comboCount: Math.max(1, Number(rc.comboCount || 1)),
						quantity: Math.max(1, Number(rc.quantity || 1)),
						timestamp: sentMs,
						streamId: currentStreamId
					});
				});
			} else if (!liveMessagesHydratedRef.current) liveMessagesHydratedRef.current = true;
		});
		return () => {
			unsubscribe();
		};
	}, [
		activeStream?.id,
		liveRefreshTick,
		enqueueLiveGiftAnimation,
		handleIncomingLiveSignal
	]);
	const handleSendComment = (e) => {
		e.preventDefault();
		const trimmedInput = inputComment.trim();
		if (!trimmedInput || !activeStream?.id) return;
		const corrected = applyChatAutoCorrect(trimmedInput);
		const mentionTag = replyingToLiveComment ? `@${replyingToLiveComment.user.replace(/\s+/g, "")}` : "";
		const rawText = mentionTag && !corrected.toLowerCase().startsWith(mentionTag.toLowerCase()) ? `${mentionTag} ${corrected}` : corrected;
		const uid = auth.currentUser?.uid || currentUser.id;
		const nowMs = Date.now();
		const newComment = {
			id: String(nowMs),
			senderId: uid,
			user: currentUser.displayName,
			avatar: currentUser.avatar,
			text: rawText,
			vipLevel: currentUser.vipTier ?? 0,
			level: currentUser.level ?? 0,
			createdAtMs: nowMs
		};
		comments.slice(-10).map((c) => ({
			role: c.isAiBot ? "model" : "user",
			text: c.isAiBot ? c.text : `${c.user}: ${c.text}`
		}));
		setComments((prev) => [...prev.slice(-149), newComment]);
		setInputComment("");
		setReplyingToLiveComment(null);
		setShowLiveEmojiPicker(false);
		sendLiveStreamMessage(activeStream.id, {
			user: currentUser.displayName,
			avatar: currentUser.avatar,
			text: newComment.text,
			vipLevel: currentUser.vipTier ?? 0,
			level: currentUser.level ?? 0,
			senderId: uid
		}).catch((err) => console.warn("Failed to send live comment:", err));
	};
	(0, import_react.useEffect)(() => {
		streamJoinedAtRef.current = Date.now();
		seenLiveGiftEventIdsRef.current.clear();
		liveMessagesHydratedRef.current = false;
		liveGiftStartedAtRef.current.clear();
		liveGiftHeartbeatsRef.current.clear();
		giftQueueRef.current = [];
		comboTrackingRef.current = null;
		setActiveGiftAnimations([]);
		setActiveGiftCombo(null);
		setComboRemainingMs(0);
		clearActiveGiftBanner();
		audioManager.stopAll();
		return () => {
			liveGiftStartedAtRef.current.clear();
			liveGiftHeartbeatsRef.current.clear();
			giftQueueRef.current = [];
			comboTrackingRef.current = null;
			setActiveGiftAnimations([]);
			setActiveGiftCombo(null);
			setComboRemainingMs(0);
			clearActiveGiftBanner();
			audioManager.stopAll();
		};
	}, [activeStream?.id, clearActiveGiftBanner]);
	(0, import_react.useEffect)(() => {
		if (activeGiftAnimations.length === 0) return;
		const pruneExpired = () => {
			const now = Date.now();
			const expiredIds = [];
			for (const item of activeGiftAnimations) {
				const startedAt = liveGiftStartedAtRef.current.get(item.id) || item.timestamp || now;
				const lastActiveAt = liveGiftHeartbeatsRef.current.get(item.id) || startedAt;
				const coinsVal = Number(item.gift?.costInCoins ?? item.gift?.coins ?? 0);
				if (!Boolean(item.gift?.advancedConfig)) {
					const hardCeiling = coinsVal <= 100 ? 4500 : 14e3;
					const inactivityLimit = coinsVal <= 100 ? 3500 : 6e3;
					if (now - startedAt >= hardCeiling || now - lastActiveAt >= inactivityLimit) expiredIds.push(item.id);
				} else {
					const detectedMs = liveGiftDurationMapRef.current.get(item.id) || Number(item.gift?.advancedConfig?.durationMs || 1e4);
					const hardCeiling = Math.min(45e3, Math.max(14e3, detectedMs + 1e4));
					if (now - startedAt >= hardCeiling || now - lastActiveAt >= 14e3) expiredIds.push(item.id);
				}
			}
			if (expiredIds.length > 0) expiredIds.forEach((id) => handleGiftOverlayComplete(id));
		};
		const failSafePoll = setInterval(pruneExpired, 1500);
		window.addEventListener("focus", pruneExpired);
		window.addEventListener("pageshow", pruneExpired);
		document.addEventListener("visibilitychange", pruneExpired);
		return () => {
			clearInterval(failSafePoll);
			window.removeEventListener("focus", pruneExpired);
			window.removeEventListener("pageshow", pruneExpired);
			document.removeEventListener("visibilitychange", pruneExpired);
		};
	}, [activeGiftAnimations, handleGiftOverlayComplete]);
	(0, import_react.useEffect)(() => {
		if (!activeGiftCombo) {
			setComboRemainingMs(0);
			return;
		}
		const updateRemaining = () => {
			const left = activeGiftCombo.expiresAt - Date.now();
			if (left <= 0) {
				comboTrackingRef.current = null;
				setActiveGiftCombo(null);
				setComboRemainingMs(0);
				return false;
			}
			setComboRemainingMs(left);
			return true;
		};
		if (!updateRemaining()) return;
		const timer = setInterval(() => {
			if (!updateRemaining()) clearInterval(timer);
		}, 80);
		const onResume = () => {
			updateRemaining();
		};
		window.addEventListener("focus", onResume);
		window.addEventListener("pageshow", onResume);
		document.addEventListener("visibilitychange", onResume);
		return () => {
			clearInterval(timer);
			window.removeEventListener("focus", onResume);
			window.removeEventListener("pageshow", onResume);
			document.removeEventListener("visibilitychange", onResume);
		};
	}, [activeGiftCombo]);
	(0, import_react.useEffect)(() => {
		if (!activeGiftBanner) return;
		const now = Date.now();
		if (activeGiftBanner.context === "live" && Boolean(activeStream?.id) && activeGiftBanner.streamId === activeStream?.id && activeGiftBanner.createdAtMs >= streamJoinedAtRef.current - 500 && now - activeGiftBanner.createdAtMs < 3500 && !seenGiftBannerIdsRef.current.has(activeGiftBanner.id) && activeStream?.id) {
			seenGiftBannerIdsRef.current.add(activeGiftBanner.id);
			enqueueLiveGiftAnimation({
				id: `ext_gift_${activeGiftBanner.id}`,
				gift: activeGiftBanner.gift,
				senderName: activeGiftBanner.sender,
				senderAvatar: activeGiftBanner.senderAvatar,
				senderVipTier: activeGiftBanner.senderVipTier ?? 0,
				recipientName: activeGiftBanner.recipient,
				comboCount: 1,
				quantity: activeGiftBanner.quantity || 1,
				timestamp: activeGiftBanner.createdAtMs,
				streamId: activeStream.id
			});
		}
		clearActiveGiftBanner();
	}, [
		activeGiftBanner,
		activeStream?.id,
		clearActiveGiftBanner,
		enqueueLiveGiftAnimation
	]);
	const handleSendSelectedGift = (customMultiplier, overrideGift) => {
		if (!activeStream?.id) return;
		const giftToSend = overrideGift || selectedGift;
		const qty = customMultiplier || giftQuantityMultiplier;
		const unitCost = giftToSend.costInCoins ?? giftToSend.coins;
		const requiredCoins = unitCost * qty;
		if (coins < requiredCoins) {
			showToast(`Insufficient coins! You need ${requiredCoins.toLocaleString()} coins for ${qty}x ${giftToSend.name}. Recharge in Wallet 💰`);
			return;
		}
		const recipientId = giftRecipientUser ? giftRecipientUser.id : activeStream.host.id || "host_01";
		const recipientName = giftRecipientUser ? giftRecipientUser.displayName : activeStream.host.displayName || "Host";
		if (!sendLiveGift(giftToSend, recipientId, qty, recipientName, {
			context: "live",
			streamId: activeStream.id
		})) return;
		clearActiveGiftBanner();
		const now = Date.now();
		const prevCombo = comboTrackingRef.current;
		const isSameComboChain = prevCombo !== null && prevCombo.giftId === giftToSend.id && now - prevCombo.lastTapAt < GIFT_COMBO_WINDOW_MS;
		const nextCombo = isSameComboChain ? prevCombo.count + 1 : 1;
		const nextTotalCoins = (isSameComboChain ? prevCombo.totalCoins : 0) + requiredCoins;
		const startedAt = isSameComboChain ? prevCombo.startedAt : now;
		comboTrackingRef.current = {
			giftId: giftToSend.id,
			count: nextCombo,
			totalCoins: nextTotalCoins,
			startedAt,
			lastTapAt: now
		};
		setActiveGiftCombo({
			gift: giftToSend,
			recipientId,
			recipientName,
			comboCount: nextCombo,
			unitQuantity: qty,
			totalCoins: nextTotalCoins,
			startedAt,
			lastSentAt: now,
			expiresAt: now + GIFT_COMBO_WINDOW_MS
		});
		setComboRemainingMs(GIFT_COMBO_WINDOW_MS);
		const giftEventId = `live_gift_${now}_${Math.random().toString(36).slice(2, 7)}`;
		seenLiveGiftEventIdsRef.current.add(giftEventId);
		const hydratedGiftToSend = resolveGiftWithOfficialCatalog({ gift: giftToSend }, publishedCatalogGiftsRef.current);
		realtimeSocket.sendRoomSignal("live", activeStream.id, {
			type: "gift_combo",
			eventId: giftEventId,
			streamId: activeStream.id,
			gift: hydratedGiftToSend,
			senderName: currentUser.displayName,
			senderAvatar: currentUser.avatar,
			senderVipTier: currentUser.vipTier ?? 0,
			recipientName,
			comboCount: nextCombo,
			quantity: qty,
			timestamp: now
		});
		enqueueLiveGiftAnimation({
			id: giftEventId,
			gift: hydratedGiftToSend,
			senderName: currentUser.displayName,
			senderAvatar: currentUser.avatar,
			senderVipTier: currentUser.vipTier ?? 0,
			recipientName,
			comboCount: nextCombo,
			quantity: qty,
			timestamp: now,
			streamId: activeStream.id
		}, { immediate: true });
		const giftChatText = `sent ${giftToSend.name} ${qty > 1 ? `x${qty} ` : ""}to ${recipientName}! ${giftToSend.icon} (+${requiredCoins.toLocaleString()} 💰)${nextCombo > 1 ? ` [Combo x${nextCombo} 🔥]` : ""}`;
		const senderUid = auth.currentUser?.uid || currentUser.id;
		setComments((prev) => [...prev, {
			id: giftEventId,
			senderId: senderUid,
			user: currentUser.displayName,
			avatar: currentUser.avatar,
			text: giftChatText,
			vipLevel: currentUser.vipTier ?? 0,
			level: currentUser.level ?? 0,
			isGiftHighlight: true
		}]);
		sendLiveStreamMessage(activeStream.id, {
			user: currentUser.displayName,
			avatar: currentUser.avatar,
			text: giftChatText,
			vipLevel: currentUser.vipTier ?? 0,
			level: currentUser.level ?? 0,
			isGiftHighlight: true,
			senderId: senderUid,
			giftEventId,
			giftId: giftToSend.id,
			giftName: giftToSend.name,
			giftIcon: giftToSend.icon,
			giftCoins: unitCost,
			recipientName,
			quantity: qty,
			comboCount: nextCombo,
			sentAtMs: now
		}).catch(() => {});
		spawnHeart();
		spawnHeart();
		awardPkPoints(requiredCoins, "gift", `pk_gift_${giftEventId}`);
		setSessionGivers((prev) => {
			const existingIdx = prev.findIndex((g) => g.user.id === currentUser.id);
			let updated;
			if (existingIdx !== -1) updated = prev.map((g, idx) => idx === existingIdx ? {
				...g,
				totalCoins: g.totalCoins + requiredCoins,
				giftCount: g.giftCount + qty,
				lastGiftName: giftToSend.name,
				lastGiftIcon: giftToSend.icon
			} : g);
			else updated = [...prev, {
				user: currentUser,
				totalCoins: requiredCoins,
				giftCount: qty,
				lastGiftName: giftToSend.name,
				lastGiftIcon: giftToSend.icon
			}];
			return updated.sort((a, b) => b.totalCoins - a.totalCoins);
		});
		showToast(`Sent ${qty > 1 ? `${qty}x ` : ""}${giftToSend.name} to ${recipientName}! ${giftToSend.icon} ${nextCombo > 1 ? `(Combo x${nextCombo} 🔥)` : ""}`);
	};
	const handleShareBroadcast = async () => {
		const url = window.location.href;
		if (await copyToClipboard(url)) showToast("Live stream link copied to clipboard! 🔗");
		setShowShareModal(true);
	};
	const handleExitLiveStream = () => {
		const active = coHostStateRef.current;
		if (isHost && activeStream?.id && active?.partnerStreamId) {
			persistOwnLiveCoHostState(activeStream.id, null);
			sendLiveSignalToStream(active.partnerStreamId, "cohost_end", {
				sessionId: active.sessionId,
				fromStreamId: activeStream.id
			});
		}
		closeLiveStream();
	};
	if (!activeStream) return null;
	const hostVipTier = activeStream.host.vipTier ?? 0;
	const hostLevel = activeStream.host.level ?? 0;
	const leftCoHostMeta = coHostState && coHostState.role === "hostB" ? {
		user: coHostState.partnerHost,
		isPrimary: false,
		isVideoOn: partnerIsVideoOn,
		isMicOn: partnerIsMicOn
	} : {
		user: activeStream.host,
		isPrimary: true,
		isVideoOn: isCameraActive,
		isMicOn: isMicActive
	};
	const rightCoHostMeta = coHostState && coHostState.role === "hostB" ? {
		user: activeStream.host,
		isPrimary: true,
		isVideoOn: isCameraActive,
		isMicOn: isMicActive
	} : {
		user: coHostState?.partnerHost || activeStream.host,
		isPrimary: false,
		isVideoOn: partnerIsVideoOn,
		isMicOn: partnerIsMicOn
	};
	const pkLeftScoreVal = pkState?.hostAScore ?? 0;
	const pkRightScoreVal = pkState?.hostBScore ?? 0;
	const pkTotalPoints = pkLeftScoreVal + pkRightScoreVal;
	const pkLeftPct = pkTotalPoints > 0 ? Math.max(12, Math.min(88, Math.round(pkLeftScoreVal / pkTotalPoints * 100))) : 50;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: liveRootRef,
		onDoubleClick: (e) => {
			if (activeRole === "viewer" && remoteVideoRef.current) remoteVideoRef.current.play().catch(() => {});
			if (activeRole === "viewer" && remoteAudioRef.current && !isRemoteAudioMuted) remoteAudioRef.current.play().then(() => setAutoplayBlocked(false)).catch(() => {});
			spawnHeart(e.clientX, e.clientY);
			spawnHeart(e.clientX + 10, e.clientY - 20);
			if (Date.now() - lastHeartSentAtRef.current > 180) {
				lastHeartSentAtRef.current = Date.now();
				if (activeStream?.id) {
					sendLiveHeart("live", activeStream.id).catch((err) => console.warn("[Live heart send]", err));
					awardPkPoints(1, "heart");
				}
			}
		},
		onTouchStart: handleScreenTouchOrClick,
		className: `relative w-full h-full bg-black text-white overflow-hidden flex flex-col justify-between select-none ${isAndroidNative ? "am-live-gpu-safe" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PullToRefresh, {
				scrollContainerRef: liveRootRef,
				label: "Refreshing broadcast...",
				onRefresh: () => refreshScope("live_stream")
			}),
			activeRole === "viewer" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
				ref: remoteAudioRef,
				autoPlay: true,
				playsInline: true,
				preload: "auto",
				className: "fixed w-px h-px opacity-0 pointer-events-none",
				"aria-hidden": "true"
			}),
			isInCoHost1v1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
				ref: partnerAudioRef,
				autoPlay: true,
				playsInline: true,
				preload: "auto",
				className: "fixed w-px h-px opacity-0 pointer-events-none",
				"aria-hidden": "true"
			}),
			toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#180E2C]/95 border border-[#A855F7]/40 text-white text-xs font-bold shadow-2xl backdrop-blur-md flex items-center gap-2 animate-bounce pointer-events-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: toastMessage })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-0 bg-[#0A0614] overflow-hidden",
				children: !isInCoHost1v1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full h-full",
					children: [activeRole === "host" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						ref: hostVideoRef,
						autoPlay: true,
						playsInline: true,
						muted: true,
						className: `w-full h-full object-cover transition-transform duration-200 ${facingMode === "user" ? "scale-x-[-1]" : "scale-x-100"} ${isCameraActive ? "opacity-100" : "opacity-0 pointer-events-none"}`,
						style: currentPreset.id !== "normal" && filterIntensity > 0 ? { filter: currentPreset.cssFilter(filterIntensity) } : void 0
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						ref: remoteVideoRef,
						autoPlay: true,
						playsInline: true,
						muted: true,
						className: `w-full h-full object-cover ${isCameraActive ? "opacity-100" : "opacity-0 pointer-events-none"}`
					}), isCameraActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/60 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none",
						style: { background: "radial-gradient(circle, rgba(121, 40, 202, 0.24) 0%, rgba(121, 40, 202, 0) 70%)" }
					})] })]
				}), !isCameraActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-0 z-[1] overflow-hidden bg-[#0A0614]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: getHdImageUrl(activeStream.host.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
							alt: activeStream.host.displayName,
							className: "w-full h-full object-cover object-center select-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-black/60 via-black/25 to-black/80 pointer-events-none" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute top-20 left-4 z-10 px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/10 text-white text-[11px] font-semibold flex items-center gap-1.5 pointer-events-none shadow-lg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoOff, { className: "w-3.5 h-3.5 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Host Camera is Off" })]
						})
					]
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-full h-full",
					style: { background: "radial-gradient(circle at 50% 25%, rgba(121, 40, 202, 0.35), rgba(10, 6, 20, 0.98) 70%)" }
				})
			}),
			activeGiftAnimations.filter((ev) => ev.streamId === activeStream.id).map((giftEv, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftAnimationOverlay, {
				layer: "background",
				slotIndex: idx,
				preserveVoiceAudio: true,
				roomSpeakerMuted: activeRole === "viewer" && isRemoteAudioMuted,
				currentEvent: giftEv,
				onComplete: handleGiftOverlayComplete,
				onDurationDetected: handleLiveGiftDurationDetected,
				onProgress: handleLiveGiftPlaybackProgress
			}, `live_bg_${giftEv.id}`)),
			!isMicActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute top-20 right-4 z-30 px-3 py-1 rounded-full bg-rose-600/90 text-white text-[11px] font-black flex items-center gap-1.5 shadow-lg border border-rose-400/40 animate-pulse",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeRole === "host" ? "Microphone Muted 🔇" : "Host is Muted 🔇" })]
			}),
			activeRole === "viewer" && streamStatus === "live" && autoplayBlocked && !isBroadcastEnded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: handleUnmuteRemoteAudio,
				className: "absolute top-24 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] border border-white/30 text-white text-xs font-black shadow-2xl flex items-center gap-2 cursor-pointer animate-bounce",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tap to Unmute Host Audio" })]
			}),
			streamStatus === "connecting" && !isBroadcastEnded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute top-20 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1.5 rounded-full bg-black/75 border border-[#A855F7]/40 text-purple-200 text-[11px] font-bold backdrop-blur-md flex items-center gap-2 pointer-events-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-amber-400 animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeRole === "host" ? "Alpha Mate is connecting your Live..." : "Connecting to Live Broadcast..." })]
			}),
			streamStatus === "error" && !isBroadcastEnded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-3xl bg-[#160B2A] border border-rose-500/40 p-6 text-center shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center mx-auto mb-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-6 h-6 text-rose-400" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-black text-white mb-1.5",
							children: activeRole === "host" ? /permission|camera|microphone/i.test(streamError || "") ? "Camera & Mic Permission Required" : "Could Not Start Live Stream" : "Stream Connection Unavailable"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-300 leading-relaxed mb-5",
							children: streamError || "Network Error — please check your connection and try again."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: closeLiveStream,
								className: "flex-1 h-11 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold hover:bg-zinc-700 cursor-pointer",
								children: "Exit"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									setStreamStatus("connecting");
									setStreamError(null);
									setRetryToken((n) => n + 1);
									refreshScope("live_stream");
								},
								className: "flex-1 h-11 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold cursor-pointer",
								children: "Retry"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute right-6 bottom-28 z-20 pointer-events-none w-20 h-56 flex flex-col items-center justify-end",
				children: hearts.map((heart) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute animate-float-heart",
					style: {
						transform: `translateX(${heart.x}px)`,
						color: heart.color
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-7 h-7 fill-current drop-shadow-[0_0_8px_currentColor]" })
				}, heart.id))
			}),
			activeGiftAnimations.filter((ev) => ev.streamId === activeStream.id).map((giftEv, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftAnimationOverlay, {
				layer: "foreground",
				slotIndex: idx,
				preserveVoiceAudio: true,
				roomSpeakerMuted: activeRole === "viewer" && isRemoteAudioMuted,
				currentEvent: giftEv,
				onComplete: handleGiftOverlayComplete,
				onDurationDetected: handleLiveGiftDurationDetected,
				onProgress: handleLiveGiftPlaybackProgress
			}, `live_fg_${giftEv.id}`)),
			!showGiftDrawer && !isBroadcastEnded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveGiftComboCounter, {
				combo: activeGiftCombo,
				remainingMs: comboRemainingMs,
				windowMs: GIFT_COMBO_WINDOW_MS,
				canAffordNext: activeGiftCombo ? coins >= activeGiftCombo.gift.coins * activeGiftCombo.unitQuantity : false,
				isHostBarLayout: activeRole === "host",
				onRapidSend: () => {
					if (activeGiftCombo) handleSendSelectedGift(activeGiftCombo.unitQuantity, activeGiftCombo.gift);
				},
				onDismiss: () => {
					comboTrackingRef.current = null;
					setActiveGiftCombo(null);
					setComboRemainingMs(0);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-[45] pt-2.5 px-2 sm:px-3 shrink-0 flex items-start justify-between gap-1.5 pointer-events-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-start gap-1 flex-1 min-w-0 max-w-[56%] sm:max-w-[60%] pointer-events-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => {
							if (activeRole === "viewer") {
								setSelectedUserForActionSheet(activeStream.host);
								setShowUserActionSheet(true);
							}
						},
						className: `flex items-center gap-1.5 p-1 pl-1.5 pr-2 rounded-full bg-black/65 backdrop-blur-md border border-white/10 shadow-lg min-w-0 max-w-full ${activeRole === "viewer" ? "cursor-pointer hover:border-[#A855F7]/40" : ""}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
								avatarUrl: activeStream.host.avatar,
								vipTier: hostVipTier,
								size: "sm",
								showCrownBadge: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-black text-white truncate max-w-[65px] sm:max-w-[85px]",
											children: activeStream.host.displayName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
											level: hostLevel,
											size: "xs",
											className: "shrink-0"
										}),
										hostVipTier > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "hidden xs:inline px-1 py-0.2 rounded bg-[#7928CA]/30 text-[#C084FC] text-[8px] font-black shrink-0",
											children: ["VIP ", hostVipTier]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 text-[9px] text-zinc-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatTime(durationSecs) })]
								})]
							}),
							!isHost && activeStream?.host?.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: (e) => {
									e.stopPropagation();
									handleToggleFollowUser(activeStream.host);
								},
								className: `ml-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold transition-all cursor-pointer shrink-0 ${isFollowing && hostFollowsMe ? "bg-emerald-500/25 text-emerald-200 border border-emerald-400/40" : isFollowing ? "bg-zinc-700 text-zinc-200" : "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-sm"}`,
								children: isFollowing && hostFollowsMe ? "Friends" : isFollowing ? "Following" : hostFollowsMe ? "Follow Back" : "+ Follow"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopGiversLeaderboard, {
						givers: sessionGivers,
						currentUser,
						onSelectUser: (targetUser) => {
							setSelectedUserForActionSheet(targetUser);
							setShowUserActionSheet(true);
						},
						onOpenGiftDrawer: () => setShowGiftDrawer(true)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-end gap-1 shrink-0 max-w-[44%] sm:max-w-none pointer-events-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setShowViewersModal(true),
							className: "flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/10 hover:border-[#A855F7]/40 text-[10px] font-bold text-zinc-200 hover:text-white cursor-pointer transition-all",
							title: "View Live Audience",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3 h-3 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: viewerCount.toLocaleString() })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: (e) => {
								e.stopPropagation();
								spawnHeart();
								if (activeStream?.id) {
									sendLiveHeart("live", activeStream.id).catch((err) => console.warn("[Live heart send]", err));
									awardPkPoints(1, "heart");
								}
							},
							className: "inline-flex items-center gap-1 px-2 py-1 rounded-full bg-pink-500/15 border border-pink-400/40 text-pink-200 hover:bg-pink-500/25 active:scale-95 transition-all cursor-pointer shrink-0",
							title: "Send a heart",
							"aria-label": "Send a heart",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3.5 h-3.5 fill-pink-500 text-pink-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-black tabular-nums",
								children: totalHeartCount.toLocaleString()
							})]
						}),
						isInCoHost1v1 && activeRole === "host" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: isPkActive || pkRequestPending,
							onClick: (e) => {
								e.stopPropagation();
								handleRequestPkMatch();
							},
							className: `inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black shadow-lg transition-all shrink-0 ${isPkActive ? "bg-gradient-to-r from-amber-500 to-rose-600 text-white border border-amber-300/60" : pkRequestPending ? "bg-amber-500/25 text-amber-200 border border-amber-400/40 cursor-wait" : "bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white border border-white/30 active:scale-95 cursor-pointer"}`,
							title: "Request 5-Minute PK Match",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isPkActive ? formatTime(pkRemainingSec) : pkRequestPending ? "PK..." : "PK" })]
						}),
						isHostByUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: handleToggleRolePerspective,
							className: "px-1.5 py-1 rounded-full bg-[#180E2C]/90 border border-[#A855F7]/40 text-[9px] font-bold text-[#C084FC] hover:text-white transition-colors cursor-pointer flex items-center gap-0.5",
							title: "Toggle between Host Controls and Viewer Mode",
							children: [activeRole === "host" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3 h-3 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3 h-3 text-cyan-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden xs:inline",
								children: activeRole === "host" ? "Host" : "Viewer"
							})]
						}),
						isHost && activeStream?.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NetworkLatencyMonitor, {
							mode: "solo_live",
							sessionId: activeStream.id,
							enabled: isHost
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshScopeButton, {
							scope: "live_stream",
							compact: true,
							className: "w-7 h-7",
							title: "Refresh Broadcast & Network"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: handleExitLiveStream,
							className: "w-7 h-7 rounded-full bg-black/65 backdrop-blur-md border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer",
							title: "Leave Stream",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
						})
					]
				})]
			}),
			isInCoHost1v1 && coHostState && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-20 w-full h-[50vh] shrink-0 mt-1 bg-[#140926] border-y border-purple-500/40 overflow-hidden shadow-2xl",
				children: [
					isPkActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute top-0 inset-x-0 z-30 pointer-events-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative h-5 w-full flex overflow-hidden bg-black/60 border-b border-white/15",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-gradient-to-r from-[#7928CA] via-[#EC4899] to-pink-400 transition-all duration-300 flex items-center pl-2",
									style: { width: `${pkLeftPct}%` },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-black text-white drop-shadow tabular-nums",
										children: pkLeftScoreVal.toLocaleString()
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-gradient-to-l from-amber-500 via-orange-500 to-rose-500 transition-all duration-300 flex items-center justify-end pr-2",
									style: { width: `${100 - pkLeftPct}%` },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-black text-white drop-shadow tabular-nums",
										children: pkRightScoreVal.toLocaleString()
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-2.5 py-0.5 rounded-full bg-[#120722]/95 border border-amber-400/70 text-[10px] font-black text-amber-300 flex items-center gap-1 shadow-lg",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3 h-3 text-pink-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-nums",
										children: formatTime(pkRemainingSec)
									})]
								})
							]
						})
					}),
					pkWinnerBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 z-40 bg-black/65 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center pointer-events-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 rounded-2xl bg-gradient-to-br from-[#231042] to-[#120824] border border-amber-400/60 shadow-2xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-7 h-7 text-amber-400 mx-auto mb-1" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-black text-white",
									children: pkWinnerBanner.isDraw ? "PK Match Draw! 🤝" : `${pkWinnerBanner.winnerName} Wins! 🏆`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-bold text-amber-300 mt-0.5 tabular-nums",
									children: [
										pkWinnerBanner.leftScore.toLocaleString(),
										" vs ",
										pkWinnerBanner.rightScore.toLocaleString()
									]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-full h-full grid grid-cols-2 gap-[2px] bg-purple-500/30",
						children: [{
							side: "left",
							meta: leftCoHostMeta,
							score: pkLeftScoreVal
						}, {
							side: "right",
							meta: rightCoHostMeta,
							score: pkRightScoreVal
						}].map(({ side, meta, score }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full h-full bg-[#0C0618] overflow-hidden",
							children: [
								meta.isPrimary ? activeRole === "host" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
									ref: hostVideoRef,
									autoPlay: true,
									playsInline: true,
									muted: true,
									className: `w-full h-full object-cover ${facingMode === "user" ? "scale-x-[-1]" : "scale-x-100"} ${meta.isVideoOn ? "opacity-100" : "opacity-0"}`,
									style: currentPreset.id !== "normal" && filterIntensity > 0 ? { filter: currentPreset.cssFilter(filterIntensity) } : void 0
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
									ref: remoteVideoRef,
									autoPlay: true,
									playsInline: true,
									muted: true,
									className: `w-full h-full object-cover ${meta.isVideoOn ? "opacity-100" : "opacity-0"}`
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
									ref: partnerVideoRef,
									autoPlay: true,
									playsInline: true,
									muted: true,
									className: `w-full h-full object-cover ${meta.isVideoOn ? "opacity-100" : "opacity-0"}`
								}),
								!meta.isVideoOn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute inset-0 bg-[#0D071B]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: getHdImageUrl(meta.user.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
										alt: meta.user.displayName,
										className: "w-full h-full object-cover object-center"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-black/35" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between gap-1 pointer-events-none",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: safeImageSrc(meta.user.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
												alt: meta.user.displayName,
												className: "w-5 h-5 rounded-full object-cover border border-white/40 shrink-0"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-black text-white truncate",
												children: meta.user.displayName
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
												level: meta.user.level ?? 0,
												size: "xs",
												className: "shrink-0"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 shrink-0",
										children: [!meta.isMicOn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-3 h-3 text-rose-400" }), isPkActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-1.5 py-0.5 rounded-full bg-black/70 border border-pink-400/50 text-[9px] font-black text-pink-200 tabular-nums",
											children: ["🔥 ", score.toLocaleString()]
										})]
									})]
								})
							]
						}, side))
					}),
					activeRole === "host" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: (e) => {
							e.stopPropagation();
							handleEndCoHostSession();
						},
						className: "absolute bottom-2 left-1/2 -translate-x-1/2 z-30 px-2.5 py-0.5 rounded-full bg-black/75 hover:bg-rose-600/90 border border-white/20 text-[9px] font-black text-white cursor-pointer transition-colors",
						children: "End 1v1"
					})
				]
			}),
			activeLiveGuest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-30 px-3 pt-1 flex items-center justify-end pointer-events-none",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-950/85 border border-cyan-400/45 text-[10px] font-bold text-cyan-100 shadow-lg",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: safeImageSrc(activeLiveGuest.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
							alt: activeLiveGuest.displayName,
							className: "w-4 h-4 rounded-full object-cover border border-cyan-300"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Guest: ", activeLiveGuest.displayName] }),
						isHost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleRemoveLiveGuest,
							className: "ml-1 text-rose-300 hover:text-white cursor-pointer",
							title: "Remove Guest",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-40 px-2.5 shrink-0 flex flex-col justify-end pointer-events-auto",
				style: { paddingBottom: "calc(var(--app-keyboard-inset, 0px) + max(0.625rem, var(--app-safe-bottom, 0px)))" },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `${isInCoHost1v1 ? "h-[24vh]" : "h-[35vh]"} flex flex-col mb-1.5 pointer-events-auto`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "shrink-0 flex items-start justify-between gap-2 mb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "inline-block px-2.5 py-1 rounded-xl bg-purple-900/75 backdrop-blur-md border border-[#A855F7]/40 text-[10.5px] text-purple-100 font-semibold leading-snug shadow-md",
								children: "👋 Welcome to Alpha Mate Live! Tap any comment to view profile & actions! 💜"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleClearChat,
								className: "shrink-0 flex items-center gap-1 text-[8.5px] font-bold text-rose-200 hover:text-white px-2 py-1 rounded-full bg-rose-950/75 border border-rose-500/35 cursor-pointer transition-colors",
								title: "Clear Chat",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-2.5 h-2.5 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Clear" })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 min-h-0 overflow-y-auto pr-1.5 scrollbar-none flex flex-col pointer-events-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-auto space-y-1 flex flex-col items-start",
								children: [comments.map((msg) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => handleCommentClick(msg),
									className: `inline-flex items-center gap-1.5 max-w-[95%] px-2.5 py-1 rounded-xl backdrop-blur-md border text-[11px] text-white shadow-sm transition-all ${msg.isAiBot ? "bg-indigo-950/75 border-indigo-400/45 text-indigo-50 cursor-default" : msg.isGiftHighlight ? "bg-gradient-to-r from-amber-500/25 via-pink-500/20 to-purple-600/30 border-amber-400/60 shadow-[0_0_12px_rgba(251,191,36,0.3)] animate-pulse cursor-pointer" : msg.isEntryNotice ? "bg-gradient-to-r from-purple-950/70 to-pink-950/60 border-purple-400/40 text-amber-200 cursor-pointer" : "bg-black/55 border-white/5 hover:border-[#A855F7]/40 hover:bg-black/75 cursor-pointer"}`,
									title: msg.isAiBot ? "Alpha AI Live Assistant" : "Tap to view user profile & controls",
									children: [
										msg.isAiBot ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: GEMINI_ASSISTANT_AVATAR,
											alt: GEMINI_ASSISTANT_NAME,
											className: "w-4 h-4 rounded-full shrink-0 border border-indigo-300/50"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
											level: msg.level ?? 0,
											size: "xs",
											className: "shrink-0"
										}),
										msg.isGiftHighlight ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-1 py-0.2 rounded bg-gradient-to-r from-amber-400 to-pink-500 text-black text-[8px] font-black uppercase shadow",
											children: "🎁 GIFT"
										}) : msg.vipLevel && msg.vipLevel > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-1 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[8px] font-bold uppercase border border-amber-500/40",
											children: ["VIP ", msg.vipLevel]
										}) : null,
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `font-black shrink-0 ${msg.isAiBot ? "text-indigo-200" : msg.isGiftHighlight ? "text-amber-300" : msg.isEntryNotice ? "text-amber-200" : "text-[#C084FC]"}`,
											children: [msg.user, ":"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `break-words ${msg.isAiBot ? "text-white" : msg.isGiftHighlight ? "text-white font-semibold" : "text-zinc-100"}`,
											children: splitTextWithMentions(msg.text).map((seg, i) => seg.isMention ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-cyan-300 font-bold",
												children: seg.text
											}, i) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: seg.text }, i))
										}),
										!msg.isAiBot && msg.user !== "System" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: (e) => {
												e.stopPropagation();
												const handle = `@${msg.user.replace(/\s+/g, "")}`;
												setReplyingToLiveComment({
													user: msg.user,
													text: msg.text
												});
												setInputComment((prev) => prev.toLowerCase().startsWith(handle.toLowerCase()) ? prev : `${handle} ${prev}`.trimStart());
												liveCommentInputRef.current?.focus();
											},
											className: "ml-1 px-1.5 py-0.5 rounded-full bg-white/10 hover:bg-purple-500/35 text-[9px] text-cyan-200 font-bold cursor-pointer shrink-0 flex items-center gap-0.5",
											title: `Mention & reply to ${msg.user}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reply, { className: "w-2.5 h-2.5" })
										})
									]
								}, msg.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: commentsEndRef })]
							})
						})]
					}),
					replyingToLiveComment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-1.5 flex items-center justify-between gap-2 px-2.5 py-1 rounded-xl bg-purple-950/85 border border-purple-400/35 text-[10px] text-purple-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "truncate",
							children: ["Replying to ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", {
								className: "text-cyan-300",
								children: ["@", replyingToLiveComment.user.replace(/\s+/g, "")]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setReplyingToLiveComment(null),
							className: "text-zinc-300 hover:text-white cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })
						})]
					}),
					showLiveEmojiPicker && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-1.5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmojiPickerPopover, {
							onSelect: (emoji) => {
								setInputComment((prev) => prev + emoji);
								liveCommentInputRef.current?.focus();
							},
							onClose: () => setShowLiveEmojiPicker(false)
						})
					}),
					activeRole === "viewer" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: handleShareBroadcast,
								className: "w-8.5 h-8.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-zinc-300 hover:text-white active:scale-95 transition-all cursor-pointer shrink-0",
								title: "Share Broadcast",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4 text-zinc-200" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									const nextMute = !isRemoteAudioMuted;
									setIsRemoteAudioMuted(nextMute);
									showToast(nextMute ? "Host Audio Muted 🔇" : "Host Audio Playing 🔊");
								},
								className: `w-8.5 h-8.5 rounded-full backdrop-blur-md border flex items-center justify-center active:scale-95 transition-all cursor-pointer shrink-0 ${isRemoteAudioMuted ? "bg-rose-950/80 border-rose-500/50 text-rose-300" : "bg-black/60 border-white/15 text-zinc-200 hover:text-white"}`,
								title: isRemoteAudioMuted ? "Unmute Host Audio" : "Mute Host Audio",
								children: isRemoteAudioMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4 text-rose-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-[#C084FC]" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSendComment,
								className: "flex-1 flex items-center relative",
								children: [
									false,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										ref: liveCommentInputRef,
										type: "text",
										autoCorrect: "on",
										spellCheck: true,
										autoCapitalize: "sentences",
										placeholder: "Say something nice...",
										value: inputComment,
										onChange: (e) => setInputComment(e.target.value),
										className: `w-full h-9 pl-3 pr-16 rounded-full bg-[#190F2E]/95 backdrop-blur-md border border-purple-400/40 text-white placeholder-zinc-300 text-[13px] font-medium caret-pink-400 focus:outline-none focus:border-[#EC4899]`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowLiveEmojiPicker((prev) => !prev),
										className: "absolute right-8.5 w-6.5 h-6.5 rounded-full flex items-center justify-center text-amber-300 hover:bg-white/10 transition-colors cursor-pointer",
										title: "Emoji",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smile, { className: "w-3.5 h-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "absolute right-1 w-7 h-7 rounded-full bg-[#7928CA] flex items-center justify-center text-white hover:bg-[#A855F7] transition-colors cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3 h-3" })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setShowLuckyDrawModal(true),
								className: "w-8.5 h-8.5 rounded-full bg-gradient-to-tr from-amber-400 via-[#EC4899] to-[#7928CA] p-[1.5px] shadow-lg shadow-amber-500/40 active:scale-95 transition-transform cursor-pointer shrink-0",
								title: "Lucky Draw Wheel",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-full h-full rounded-full bg-[#1A0D30] flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-300 animate-spin-slow" })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setShowGiftDrawer(true),
								className: "w-8.5 h-8.5 rounded-full bg-gradient-to-tr from-[#7928CA] via-[#EC4899] to-[#F59E0B] p-[1.5px] shadow-lg shadow-[#EC4899]/40 active:scale-95 transition-transform cursor-pointer shrink-0",
								title: "Gift Box",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-full h-full rounded-full bg-[#180E2B] flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4 text-amber-300 animate-pulse" })
								})
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 w-full",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleSendComment,
									className: "flex-1 min-w-0 flex items-center relative",
									children: [
										false,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											ref: liveCommentInputRef,
											type: "text",
											autoCorrect: "on",
											spellCheck: true,
											autoCapitalize: "sentences",
											placeholder: "Chat as Host...",
											value: inputComment,
											onChange: (e) => setInputComment(e.target.value),
											className: `w-full h-8.5 pl-3 pr-14 rounded-full bg-[#190F2E]/95 backdrop-blur-md border border-purple-400/40 text-white placeholder-zinc-300 text-[12.5px] font-medium caret-pink-400 focus:outline-none focus:border-[#EC4899]`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setShowLiveEmojiPicker((prev) => !prev),
											className: "absolute right-7.5 w-6 h-6 rounded-full flex items-center justify-center text-amber-300 hover:bg-white/10 transition-colors cursor-pointer",
											title: "Emoji",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smile, { className: "w-3.5 h-3.5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											className: "absolute right-1 w-6.5 h-6.5 rounded-full bg-[#7928CA] flex items-center justify-center text-white hover:bg-[#A855F7] transition-colors cursor-pointer",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-2.5 h-2.5" })
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowCoHostModal(true),
									className: `relative h-8.5 px-2.5 rounded-full border flex items-center gap-1 text-[10px] font-black shrink-0 active:scale-95 transition-all cursor-pointer ${isInCoHost1v1 ? "bg-gradient-to-r from-emerald-600 to-teal-500 border-emerald-300/60 text-white shadow-md" : "bg-gradient-to-r from-[#7928CA] to-[#EC4899] border-pink-400/50 text-white shadow-md"}`,
									title: "Invite Co-Host (1v1 Live)",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isInCoHost1v1 ? "1v1" : "Co-Host" }),
										!isInCoHost1v1 && freeSoloHosts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-0.5 px-1 rounded-full bg-black/40 text-[8.5px] font-black text-emerald-300",
											children: freeSoloHosts.length
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowGuestModal(true),
									className: `h-8.5 px-2.5 rounded-full border flex items-center gap-1 text-[10px] font-black shrink-0 active:scale-95 transition-all cursor-pointer ${activeLiveGuest ? "bg-cyan-600 border-cyan-300/60 text-white shadow-md" : "bg-[#1A1030]/95 border-cyan-400/45 text-cyan-200 hover:text-white"}`,
									title: "Invite Viewer as Guest",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Guest" })]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-6 gap-1 w-full",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setShowFilterDrawer(true),
									className: `h-8.5 rounded-lg border flex flex-col items-center justify-center p-0.5 transition-all cursor-pointer min-w-0 ${activeFilterPreset !== "normal" ? "bg-gradient-to-tr from-[#7928CA] to-[#EC4899] border-[#EC4899] text-white shadow-md" : "bg-black/65 backdrop-blur-md border-white/15 text-zinc-300 hover:text-white"}`,
									title: "Filters",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "w-3 h-3 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[7.5px] font-bold tracking-tight truncate max-w-full",
										children: "Filter"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: handleToggleHostVideo,
									className: `h-8.5 rounded-lg border flex flex-col items-center justify-center p-0.5 transition-all cursor-pointer min-w-0 ${isHostVideoOn ? "bg-black/65 backdrop-blur-md border-white/15 text-white" : "bg-rose-950/80 border-rose-500/50 text-rose-300"}`,
									title: "Toggle Video Camera",
									children: [isHostVideoOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-3 h-3 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoOff, { className: "w-3 h-3 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[7.5px] font-bold tracking-tight truncate max-w-full",
										children: isHostVideoOn ? "Cam" : "Off"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: handleToggleHostMic,
									className: `h-8.5 rounded-lg border flex flex-col items-center justify-center p-0.5 transition-all cursor-pointer min-w-0 ${isHostMicOn ? "bg-black/65 backdrop-blur-md border-white/15 text-white" : "bg-rose-950/80 border-rose-500/50 text-rose-300"}`,
									title: "Toggle Microphone",
									children: [isHostMicOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-3 h-3 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-3 h-3 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[7.5px] font-bold tracking-tight truncate max-w-full",
										children: isHostMicOn ? "Mic" : "Muted"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: handleFlipCamera,
									className: "h-8.5 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 flex flex-col items-center justify-center p-0.5 text-zinc-200 hover:text-white active:scale-95 transition-all cursor-pointer min-w-0",
									title: "Rotate / Flip Camera",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3 h-3 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[7.5px] font-bold tracking-tight truncate max-w-full",
										children: "Rotate"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: handleShareBroadcast,
									className: "h-8.5 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 flex flex-col items-center justify-center p-0.5 text-zinc-200 hover:text-white active:scale-95 transition-all cursor-pointer min-w-0",
									title: "Share Broadcast",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-3 h-3 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[7.5px] font-bold tracking-tight truncate max-w-full",
										children: "Share"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setShowSettingsModal(true),
									className: "h-8.5 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 flex flex-col items-center justify-center p-0.5 text-zinc-200 hover:text-white active:scale-95 transition-all cursor-pointer min-w-0",
									title: "Settings",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-3 h-3 text-zinc-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[7.5px] font-bold tracking-tight truncate max-w-full",
										children: "Config"
									})]
								})
							]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FastGiftDrawer, {
				isOpen: showGiftDrawer,
				mode: "live",
				gifts: publishedCatalogGifts,
				selectedGift,
				coins,
				recipientLabel: giftRecipientUser ? `To: ${giftRecipientUser.displayName}` : "To Host 👑",
				quantityMultiplier: giftQuantityMultiplier,
				playbackMode: giftPlaybackMode,
				onChangePlaybackMode: handleChangeGiftPlaybackMode,
				onSelectGift: setSelectedGift,
				onSelectQuantity: setGiftQuantityMultiplier,
				onSend: (opts) => {
					handleSendSelectedGift();
					if (!opts?.keepDrawerOpen) setShowGiftDrawer(false);
				},
				onClose: () => {
					setShowGiftDrawer(false);
					setGiftRecipientUser(null);
				},
				onRecharge: () => setCurrentScreen("wallet"),
				onOpenLuckyDraw: () => {
					setShowGiftDrawer(false);
					setShowLuckyDrawModal(true);
				}
			}),
			showShareModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-3xl bg-[#171030] border border-[#A855F7]/30 p-5 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-base font-bold text-white flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Share Broadcast" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setShowShareModal(false),
								className: "text-zinc-400 hover:text-white cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-zinc-300 mb-4",
							children: [
								"Invite friends to watch ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-white",
									children: activeStream.host.displayName
								}),
								"'s live stream!"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-3 mb-4",
							children: [
								{
									name: "Copy Link",
									icon: "🔗",
									action: () => {
										copyToClipboard(window.location.href);
										showToast("Link copied! 📋");
									}
								},
								{
									name: "WhatsApp",
									icon: "💬",
									action: () => {
										window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(`Watch ${activeStream.host.displayName} live on Alpha Mate!`)}`, "_blank");
									}
								},
								{
									name: "Telegram",
									icon: "✈️",
									action: () => {
										window.open(`https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent("Live on Alpha Mate!")}`, "_blank");
									}
								},
								{
									name: "Twitter/X",
									icon: "🐦",
									action: () => {
										window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent("Live on Alpha Mate!")}&url=${encodeURIComponent(window.location.href)}`, "_blank");
									}
								}
							].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: item.action,
								className: "flex flex-col items-center justify-center p-3 rounded-2xl bg-[#120924] border border-white/5 hover:border-[#A855F7]/40 transition-all cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-2xl mb-1",
									children: item.icon
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-semibold text-zinc-300",
									children: item.name
								})]
							}, item.name))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setShowShareModal(false),
							className: "w-full h-10 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold hover:text-white cursor-pointer",
							children: "Done"
						})
					]
				})
			}),
			showSettingsModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-3xl bg-[#171030] border border-[#A855F7]/30 p-5 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-base font-bold text-white flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-4 h-4 text-[#A855F7]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Stream Settings" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setShowSettingsModal(false),
								className: "text-zinc-400 hover:text-white cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 mb-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between p-3 rounded-xl bg-[#110A22]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 text-xs text-white",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlipHorizontal, { className: "w-4 h-4 text-[#A855F7]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Camera Direction" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: handleFlipCamera,
										className: "px-3 py-1 rounded-lg bg-[#7928CA]/30 border border-[#A855F7]/40 text-xs font-bold text-[#C084FC]",
										children: facingMode === "user" ? "Front" : "Rear"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between p-3 rounded-xl bg-[#110A22]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-white",
										children: "Stream Quality"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30",
										children: "1080p 60FPS"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between p-3 rounded-xl bg-[#110A22]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-white",
										children: "AI Noise Cancellation"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2.5 py-1 rounded-lg bg-purple-500/20 text-purple-300 text-xs font-bold border border-purple-500/30",
										children: "Active"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setShowSettingsModal(false),
							className: "w-full h-10 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold cursor-pointer",
							children: "Save & Return"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraFilterOverlay, {
				activePresetId: activeFilterPreset,
				intensity: filterIntensity,
				isOverlayOpen: showFilterDrawer,
				onSelectPreset: (presetId) => setActiveFilterPreset(presetId),
				onChangeIntensity: (val) => setFilterIntensity(val),
				onClose: () => setShowFilterDrawer(false)
			}),
			selectedUserForActionSheet && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserActionSheetModal, {
				isOpen: showUserActionSheet,
				onClose: () => {
					setShowUserActionSheet(false);
					setSelectedUserForActionSheet(null);
				},
				user: selectedUserForActionSheet,
				isViewerHost: isHost,
				isViewerModerator: isModerator,
				hostUser: activeStream.host,
				moderatorIds,
				onToggleModerator: handleToggleModerator,
				onKickUser: handleKickUser,
				onBlockUser: handleBlockUser,
				onSendGift: (target) => {
					setGiftRecipientUser(target);
					setShowGiftDrawer(true);
				},
				onDirectMessage: (target) => {
					startDirectMessage(target);
				},
				onVisitProfile: (target) => {
					if (target.id === currentUser.id || target.id === auth.currentUser?.uid) setCurrentScreen("profile");
					else openPublicUserProfile(target);
				},
				isFollowing: followingUserIds.includes(selectedUserForActionSheet.id),
				followsMe: followerUserIds.includes(selectedUserForActionSheet.id),
				onToggleFollow: handleToggleFollowUser,
				currentUserId: currentUser.id
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoomViewersModal, {
				isOpen: showViewersModal,
				onClose: () => setShowViewersModal(false),
				viewers: realViewersList,
				hostUser: activeStream.host,
				moderatorIds,
				totalViewerCount: viewerCount,
				isPartyRoom: false,
				canInviteToSeat: false,
				onSelectUser: (viewer) => {
					setShowViewersModal(false);
					setSelectedUserForActionSheet(viewer);
					setShowUserActionSheet(true);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LuckyDrawModal, {
				isOpen: showLuckyDrawModal,
				onClose: () => setShowLuckyDrawModal(false),
				userCoins: coins,
				hostName: activeStream.host.displayName,
				onWinCoins: (amount, rewardName) => {
					addCoins(amount, `Lucky Draw: Won ${rewardName} (${amount} Coins)`);
					showToast(`Won ${amount.toLocaleString()} Coins from Lucky Draw! 🪙✨`);
					setComments((prev) => [...prev, {
						id: `comment_luck_${Date.now()}`,
						user: currentUser.displayName,
						text: `🎉 Won ${amount.toLocaleString()} Coins in Lucky Draw!`,
						vipLevel: currentUser.vipTier,
						isGiftHighlight: true
					}]);
				},
				onSendBonusGiftToHost: (coinsWon) => {
					const halfCoins = Math.floor(coinsWon / 2);
					if (halfCoins > 0) {
						const bonusGift = {
							id: `gift_lucky_${Date.now()}`,
							name: "Lucky Share",
							icon: "🍀",
							coins: halfCoins,
							animationType: "sparkle",
							description: `Lucky Draw Prize Shared with ${activeStream.host.displayName}!`
						};
						if (sendLiveGift(bonusGift, activeStream.host.id, 1, activeStream.host.displayName, {
							context: "live",
							streamId: activeStream.id
						})) showToast(`Sent ${halfCoins.toLocaleString()} Lucky Bonus Coins to ${activeStream.host.displayName}! 🎁`);
					}
				}
			}),
			isBroadcastEnded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-3xl bg-[#140827] border border-[#EC4899]/40 p-6 text-center shadow-2xl flex flex-col items-center animate-scale-up",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-16 h-16 rounded-full bg-rose-500/20 border-2 border-rose-500/80 flex items-center justify-center mb-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-8 h-8 text-rose-400 animate-pulse" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-3 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300 font-extrabold text-[10px] uppercase tracking-wider mb-2",
							children: "Host Left"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-bold text-white mb-1",
							children: "Host has left this live broadcast"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-zinc-400 mb-5",
							children: [
								"Room is auto-closing in ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[#EC4899] font-bold",
									children: [endCountdown, "s"]
								}),
								"..."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-2 w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: closeLiveStream,
								className: "flex-1 py-3 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold shadow-lg shadow-[#7928CA]/30 cursor-pointer hover:brightness-110 active:scale-95 transition-all",
								children: [
									"Leave Now (",
									endCountdown,
									"s)"
								]
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoHostInviteModal, {
				isOpen: showCoHostModal,
				freeSoloHosts,
				pendingInviteHostIds: pendingCoHostInviteIds,
				isInCoHost: isInCoHost1v1,
				partnerHostName: coHostState?.partnerHost?.displayName,
				onInviteHost: handleInviteCoHost,
				onEndCoHost: handleEndCoHostSession,
				onClose: () => setShowCoHostModal(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GuestInviteModal, {
				isOpen: showGuestModal,
				viewers: realViewersList,
				hostId: activeStream.host.id,
				activeGuest: activeLiveGuest,
				pendingGuestIds: pendingGuestInviteIds,
				onInviteGuest: handleInviteLiveGuest,
				onRemoveGuest: handleRemoveLiveGuest,
				onClose: () => setShowGuestModal(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IncomingCoHostInvitePopup, {
				invite: incomingCoHostInvite,
				onAccept: handleAcceptCoHostInvite,
				onReject: handleRejectCoHostInvite
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IncomingPkRequestPopup, {
				request: incomingPkRequest,
				onAccept: handleAcceptPkRequest,
				onReject: handleRejectPkRequest
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IncomingGuestInvitePopup, {
				invite: incomingGuestInvite,
				onAccept: handleAcceptGuestInvite,
				onReject: handleRejectGuestInvite
			})
		]
	});
};
export { LiveStreamScreen };
