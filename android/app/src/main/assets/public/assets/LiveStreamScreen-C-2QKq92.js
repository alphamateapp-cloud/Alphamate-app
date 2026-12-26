const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/giftAnimationEngine-DTdHTqKM.js","assets/rolldown-runtime-DQp2zzRu.js","assets/vendor-capacitor-D47W6Yzz.js","assets/vendor-firebase-UUq_qwwi.js","assets/firebase-CLsra1_k.js","assets/imageHd-D9_FUHqa.js","assets/vendor-react-D5Zd01UL.js","assets/levelData-BFCis1NE.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { o as __vitePreload, s as Capacitor } from "./vendor-capacitor-D47W6Yzz.js";
import { Ct as LiveBeautyPipeline, Dt as realtimeSocket, Ht as audioManager, St as LIVE_BEAUTY_PRESETS, _ as useApp, bt as p2pStreamingEngine, c as copyToClipboard, h as RefreshScopeButton, m as PullToRefresh, nt as liveRtcRouter, on as formatLeaderboardScore, rt as partyRtcRouter, s as LevelBadgeIcon, wt as isBeautyConfigActive, xt as DEFAULT_LIVE_BEAUTY_CONFIG } from "./index-CcWP2ids.js";
import { A as Sun, Bt as Lock, C as TrendingUp, Cn as ExternalLink, Cr as Aperture, F as Smile, Jn as ChevronRight, L as SlidersHorizontal, Ot as Mic, P as Sparkles, R as SlidersVertical, Rn as Clock, Rt as LogOut, St as Music, Vt as LockOpen, X as Share2, Z as Settings, Zn as Check, _ as UserPlus, a as WifiOff, at as RotateCcw, d as Video, dn as FlipHorizontal, et as Send, f as VideoOff, fn as Flame, h as UserX, jn as Crown, k as Swords, kt as MicOff, l as VolumeX, nt as ScanFace, on as Gift, ot as Reply, p as Users, pt as Plus, qt as LayoutGrid, r as X, s as WandSparkles, t as ZoomIn, tn as Heart, u as Volume2, ut as Radio, vr as ArrowRightLeft, vt as Pencil, w as Trash2, wt as Move, x as Trophy, xn as Eye } from "./vendor-icons-DBNWhXIh.js";
import { n as VipAvatarFrame } from "./VipAvatarFrame-Bmrv1INS.js";
import { G as joinLiveStreamViewer, It as subscribeToLiveStreamMessages, K as leaveLiveStreamViewer, Lt as subscribeToLiveStreamViewers, _ as db, d as auth, en as updateLiveStreamFields, h as clearLiveStreamMessages, pt as sendLiveStreamMessage, tn as updateLiveStreamMessageText, v as deleteLiveStreamFromFirestore, y as deleteLiveStreamMessage } from "./firebase-CLsra1_k.js";
import { At as increment, Ct as writeBatch, Dt as doc, Et as collection, at as deleteDoc, ft as onSnapshot, lt as getDocs, ot as getDoc, xt as updateDoc, yt as setDoc } from "./vendor-firebase-UUq_qwwi.js";
import { a as EmojiPickerPopover, i as splitTextWithMentions, n as preventSubmitWhileComposing, r as applyChatAutoCorrect, t as NATIVE_CHAT_INPUT_PROPS } from "./nativeKeyboardProps-Dj7IrsAX.js";
import { c as FastGiftDrawer, d as PartyMusicPlayerModal, f as partyMusicPlayer, i as subscribeToLiveHeartEvents, l as RoomViewersModal, n as sendLiveHeart, o as FLOATING_COMBO_WINDOW_MS, p as PartyMusicVinylWidget, r as subscribeToLiveHeartCount, s as FloatingGiftComboButton, t as getCurrentLiveHeartCount, u as UserActionSheetModal } from "./liveHeartService-Dur0cCpv.js";
import { i as sanitizePartyMusicTrackForFirestore, o as uploadLocalPartyMusicTrack } from "./partyMusicService-Bz2tJI0V.js";
import { i as GiftAnimationOverlay } from "./GiftBoxMedia-C4P7ntaC.js";
import { n as getHdImageUrl, o as safeImageSrc, s as sanitizeStoredAvatarUrl, t as DEFAULT_AVATAR_URL } from "./imageHd-D9_FUHqa.js";
import { T as hydrateGiftMediaCacheIndex, d as resolveGiftWithOfficialCatalog, j as syncAdminGiftsCache } from "./giftAnimationEngine-DTdHTqKM.js";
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
var BEAUTY_SLIDERS = [
	{
		key: "skinSmooth",
		label: "Skin Smooth",
		hint: "Poreless silky skin, sharp eyes",
		icon: Sparkles
	},
	{
		key: "skinBrighten",
		label: "Natural Brighten",
		hint: "True-tone clean glow (no tint)",
		icon: Sun
	},
	{
		key: "clarity",
		label: "HD Eye Clarity",
		hint: "Crisp eyes, lashes & hair detail",
		icon: Aperture
	},
	{
		key: "studioLight",
		label: "Studio Light",
		hint: "Soft ring-light shadow fill",
		icon: WandSparkles
	},
	{
		key: "naturalRadiance",
		label: "Soft Radiance",
		hint: "Fresh healthy skin finish",
		icon: SlidersVertical
	},
	{
		key: "faceContour",
		label: "Face Contour",
		hint: "Subtle V-line optical slim",
		icon: ScanFace
	}
];
var QUICK_ZOOM_LEVELS = [
	1,
	1.3,
	1.6,
	2,
	2.5
];
/**
* TikTok / Snapchat-style Real-Time GPU Beauty Engine & Camera Zoom Studio Drawer.
* - Default is 100% Normal straight camera (no color tint, no zoom).
* - Uses a clear upper viewport while open so the Host can inspect live skin smoothing & framing in HD.
*/
var CameraFilterOverlay = ({ config, isOverlayOpen, initialTab = "beauty", isComparingOriginal = false, onChangeConfig, onCompareOriginalChange, onOpenDrawer, onClose }) => {
	const [activeTab, setActiveTab] = (0, import_react.useState)(initialTab);
	const [activeSliderKey, setActiveSliderKey] = (0, import_react.useState)("skinSmooth");
	import_react.useEffect(() => {
		if (isOverlayOpen) setActiveTab(initialTab);
	}, [isOverlayOpen, initialTab]);
	const activePreset = LIVE_BEAUTY_PRESETS.find((p) => p.id === config.presetId) || LIVE_BEAUTY_PRESETS[0];
	const hasAnyEnhancement = isBeautyConfigActive(config);
	const hasZoom = config.zoom > 1.01;
	const handleSelectPreset = (presetId) => {
		const preset = LIVE_BEAUTY_PRESETS.find((p) => p.id === presetId) || LIVE_BEAUTY_PRESETS[0];
		onChangeConfig({
			...config,
			presetId: preset.id,
			...preset.values
		});
	};
	const handleResetBeauty = () => {
		onChangeConfig({
			...DEFAULT_LIVE_BEAUTY_CONFIG,
			zoom: config.zoom,
			panX: config.panX,
			panY: config.panY,
			fitMode: config.fitMode
		});
	};
	const handleResetZoom = () => {
		onChangeConfig({
			...config,
			zoom: 1,
			panX: 0,
			panY: 0,
			fitMode: "fill"
		});
	};
	const currentSliderMeta = BEAUTY_SLIDERS.find((s) => s.key === activeSliderKey) || BEAUTY_SLIDERS[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [hasAnyEnhancement && !isOverlayOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute top-16 left-3 z-20 pointer-events-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: onOpenDrawer,
			className: "flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10px] font-bold text-white shadow-lg cursor-pointer hover:bg-black/70 active:scale-95 transition-all",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3 text-amber-300" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activePreset.id !== "normal" ? activePreset.name : "Beauty" }),
				config.skinSmooth > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-zinc-300 font-mono",
					children: [config.skinSmooth, "%"]
				}),
				hasZoom && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "px-1.5 py-0.2 rounded-full bg-white/15 text-cyan-200 font-mono",
					children: [config.zoom.toFixed(1), "x"]
				})
			]
		})
	}), isOverlayOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-[75] flex flex-col justify-end pointer-events-auto",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex-1 bg-black/15",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md mx-auto rounded-t-3xl bg-[#110C1F]/92 backdrop-blur-xl border-t border-white/15 px-4 pt-3.5 pb-[max(1.25rem,var(--app-safe-bottom,0px))] shadow-[0_-12px_40px_rgba(0,0,0,0.6)] select-none",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 pb-3 border-b border-white/10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 bg-white/8 p-1 rounded-xl border border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setActiveTab("beauty"),
						className: `px-3 py-1.5 rounded-lg text-[11px] font-extrabold flex items-center gap-1.5 cursor-pointer transition-all ${activeTab === "beauty" ? "bg-gradient-to-r from-amber-400 to-pink-500 text-black shadow" : "text-zinc-300 hover:text-white"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Beauty Engine" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setActiveTab("zoom"),
						className: `px-3 py-1.5 rounded-lg text-[11px] font-extrabold flex items-center gap-1.5 cursor-pointer transition-all ${activeTab === "zoom" ? "bg-gradient-to-r from-cyan-400 to-purple-500 text-black shadow" : "text-zinc-300 hover:text-white"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Zoom ", hasZoom ? `${config.zoom.toFixed(1)}x` : ""] })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5",
					children: [
						activeTab === "beauty" && hasAnyEnhancement && onCompareOriginalChange && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onPointerDown: () => onCompareOriginalChange(true),
							onPointerUp: () => onCompareOriginalChange(false),
							onPointerLeave: () => onCompareOriginalChange(false),
							onPointerCancel: () => onCompareOriginalChange(false),
							title: "Hold to compare Original camera",
							className: `px-2.5 py-1.5 rounded-full text-[10px] font-bold flex items-center gap-1 border cursor-pointer transition-all ${isComparingOriginal ? "bg-amber-400 text-black border-amber-300" : "bg-white/10 text-zinc-200 border-white/15 hover:bg-white/15"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isComparingOriginal ? "Original" : "Compare" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: activeTab === "beauty" ? handleResetBeauty : handleResetZoom,
							title: "Reset",
							className: "px-2.5 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-[10px] font-bold text-zinc-200 flex items-center gap-1 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "w-7.5 h-7.5 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-200 cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})
					]
				})]
			}), activeTab === "beauty" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-3 space-y-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none",
						children: LIVE_BEAUTY_PRESETS.map((preset) => {
							const isSelected = config.presetId === preset.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleSelectPreset(preset.id),
								className: "flex flex-col items-center gap-1 shrink-0 cursor-pointer focus:outline-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `relative w-14 h-14 rounded-2xl p-[2px] transition-all ${isSelected ? "bg-gradient-to-tr from-amber-400 via-pink-500 to-cyan-400 scale-105 shadow-lg shadow-pink-500/30" : "bg-white/15 hover:bg-white/25"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "w-full h-full rounded-[14px] flex flex-col items-center justify-center relative overflow-hidden",
										style: { background: preset.swatch },
										children: [isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-4.5 h-4.5 rounded-full bg-black/75 border border-white/60 flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 text-amber-300 stroke-[3]" })
										}), preset.id === "normal" && !isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9px] font-black text-zinc-300 tracking-tight",
											children: "OFF"
										})]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-[10px] font-bold transition-colors ${isSelected ? "text-amber-300" : "text-zinc-300"}`,
									children: preset.name
								})]
							}, preset.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none",
						children: BEAUTY_SLIDERS.map((slider) => {
							const Icon = slider.icon;
							const val = config[slider.key];
							const isSelected = activeSliderKey === slider.key;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveSliderKey(slider.key),
								className: `px-2.5 py-1.5 rounded-xl border text-[10.5px] font-bold flex items-center gap-1.5 shrink-0 cursor-pointer transition-all ${isSelected ? "bg-white text-black border-white shadow" : val > 0 ? "bg-amber-400/15 text-amber-200 border-amber-400/40" : "bg-white/6 text-zinc-300 border-white/10 hover:bg-white/12"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3 h-3" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: slider.label }),
									val > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-[9.5px] font-mono font-black ${isSelected ? "text-pink-600" : "text-amber-300"}`,
										children: val
									})
								]
							}, slider.key);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 rounded-2xl bg-white/6 border border-white/10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-extrabold text-white",
									children: currentSliderMeta.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-2 text-[10px] text-zinc-400",
									children: currentSliderMeta.hint
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-mono font-black text-amber-300 tabular-nums",
									children: [config[activeSliderKey], "%"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 0,
								max: 100,
								step: 1,
								value: config[activeSliderKey],
								onChange: (e) => {
									const nextVal = Number(e.target.value);
									onChangeConfig({
										...config,
										[activeSliderKey]: nextVal
									});
								},
								className: "w-full h-2 bg-white/15 rounded-lg appearance-none cursor-pointer accent-amber-400"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1.5 flex items-center justify-between text-[9.5px] text-zinc-400",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "0% Natural" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "50% Balanced" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "100% Max Smooth" })
								]
							})
						]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-3.5 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onChangeConfig({
								...config,
								fitMode: "fill"
							}),
							className: `py-2 px-3 rounded-xl text-[11px] font-extrabold border cursor-pointer transition-all ${config.fitMode !== "wide" ? "bg-cyan-400 text-black border-cyan-300 shadow" : "bg-white/6 text-zinc-300 border-white/10 hover:bg-white/12"}`,
							children: "Full Screen"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onChangeConfig({
								...config,
								fitMode: "wide"
							}),
							className: `py-2 px-3 rounded-xl text-[11px] font-extrabold border cursor-pointer transition-all ${config.fitMode === "wide" ? "bg-purple-500 text-white border-purple-400 shadow" : "bg-white/6 text-zinc-300 border-white/10 hover:bg-white/12"}`,
							children: "Fit Frame"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 rounded-2xl bg-white/6 border border-white/10 space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "w-4 h-4 text-cyan-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-extrabold text-white",
										children: "Camera Zoom"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 text-[11px] font-mono font-black tabular-nums",
									children: [config.zoom.toFixed(2), "x"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 1,
								max: 3,
								step: .05,
								value: config.zoom,
								onChange: (e) => {
									const nextZoom = Number(e.target.value);
									onChangeConfig({
										...config,
										zoom: nextZoom,
										panX: nextZoom <= 1.01 ? 0 : config.panX,
										panY: nextZoom <= 1.01 ? 0 : config.panY
									});
								},
								className: "w-full h-2 bg-white/15 rounded-lg appearance-none cursor-pointer accent-cyan-400"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-5 gap-1.5",
								children: QUICK_ZOOM_LEVELS.map((z) => {
									const active = Math.abs(config.zoom - z) < .06;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onChangeConfig({
											...config,
											zoom: z,
											panX: z <= 1.01 ? 0 : config.panX,
											panY: z <= 1.01 ? 0 : config.panY
										}),
										className: `py-1.5 rounded-xl text-[10.5px] font-black cursor-pointer transition-all ${active ? "bg-cyan-400 text-black shadow" : "bg-white/8 text-zinc-200 hover:bg-white/15 border border-white/10"}`,
										children: z === 1 ? "1.0x" : `${z.toFixed(1)}x`
									}, z);
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 rounded-2xl bg-white/6 border border-white/10 space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Move, { className: "w-3.5 h-3.5 text-purple-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-extrabold text-white",
									children: "Adjust Zoom Position"
								})]
							}), !hasZoom && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-zinc-400",
								children: "Zoom above 1.0x to move"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: hasZoom ? "space-y-2" : "space-y-2 opacity-40 pointer-events-none",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-[10px] text-zinc-300 mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Left ↔ Right" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono",
									children: [Math.round(config.panX * 100), "%"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: -1,
								max: 1,
								step: .05,
								value: config.panX,
								onChange: (e) => onChangeConfig({
									...config,
									panX: Number(e.target.value)
								}),
								className: "w-full h-1.5 bg-white/15 rounded-lg appearance-none cursor-pointer accent-purple-400"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-[10px] text-zinc-300 mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Down ↕ Up" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono",
									children: [Math.round(config.panY * 100), "%"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: -1,
								max: 1,
								step: .05,
								value: config.panY,
								onChange: (e) => onChangeConfig({
									...config,
									panY: Number(e.target.value)
								}),
								className: "w-full h-1.5 bg-white/15 rounded-lg appearance-none cursor-pointer accent-purple-400"
							})] })]
						})]
					})
				]
			})]
		})]
	})] });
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
var LIVE_PK_QUALIFY_WINDOW_MS = 12e4;
var LIVE_PK_MULTIPLIER_WINDOW_END_MS = 18e4;
function getQualifiedPkMultiplier(first2MinCoins) {
	const safeCoins = Math.max(0, Number(first2MinCoins) || 0);
	if (safeCoins >= 500) return 3;
	if (safeCoins >= 300) return 2;
	return 1;
}
function getPkPhaseState(startedAtMs, endsAtMs, nowMs, first2MinCoinsA, first2MinCoinsB) {
	const qualifiedA = getQualifiedPkMultiplier(first2MinCoinsA);
	const qualifiedB = getQualifiedPkMultiplier(first2MinCoinsB);
	const elapsedMs = Math.max(0, nowMs - startedAtMs);
	const remainingMs = Math.max(0, endsAtMs - nowMs);
	const remainingSec = Math.ceil(remainingMs / 1e3);
	if (remainingMs <= 0) return {
		phase: "ended",
		elapsedMs,
		remainingSec: 0,
		phaseRemainingSec: 0,
		qualifiedA,
		qualifiedB,
		activeMultiplierA: 1,
		activeMultiplierB: 1
	};
	if (elapsedMs < 12e4) return {
		phase: "qualifying",
		elapsedMs,
		remainingSec,
		phaseRemainingSec: Math.max(0, Math.ceil((LIVE_PK_QUALIFY_WINDOW_MS - elapsedMs) / 1e3)),
		qualifiedA,
		qualifiedB,
		activeMultiplierA: 1,
		activeMultiplierB: 1
	};
	if (elapsedMs < 18e4) return {
		phase: "bonus",
		elapsedMs,
		remainingSec,
		phaseRemainingSec: Math.max(0, Math.ceil((LIVE_PK_MULTIPLIER_WINDOW_END_MS - elapsedMs) / 1e3)),
		qualifiedA,
		qualifiedB,
		activeMultiplierA: qualifiedA,
		activeMultiplierB: qualifiedB
	};
	return {
		phase: "final",
		elapsedMs,
		remainingSec,
		phaseRemainingSec: 0,
		qualifiedA,
		qualifiedB,
		activeMultiplierA: 1,
		activeMultiplierB: 1
	};
}
function sanitizePkContributors(raw) {
	if (!Array.isArray(raw)) return [];
	const dedup = /* @__PURE__ */ new Map();
	for (const item of raw) {
		const id = String(item?.id || "").trim();
		if (!id) continue;
		const coins = Math.max(0, Math.floor(Number(item?.coins) || 0));
		const points = Math.max(coins, Math.floor(Number(item?.points) || coins));
		const existing = dedup.get(id);
		if (!existing || points > existing.points || coins > existing.coins) dedup.set(id, {
			id,
			displayName: String(item?.displayName || "Viewer").trim().slice(0, 60) || "Viewer",
			avatar: safeImageSrc(item?.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
			level: Math.max(0, Number(item?.level) || 0),
			vipTier: Math.max(0, Number(item?.vipTier) || 0),
			coins,
			points,
			giftCount: Math.max(1, Math.floor(Number(item?.giftCount) || 1)),
			...typeof item?.lastGiftIcon === "string" && item.lastGiftIcon ? { lastGiftIcon: item.lastGiftIcon.slice(0, 12) } : {}
		});
	}
	return Array.from(dedup.values()).sort((a, b) => b.points - a.points || b.coins - a.coins).slice(0, 20);
}
function upsertPkContributor(list, incoming) {
	const id = String(incoming.id || "").trim();
	if (!id || incoming.coinsDelta <= 0) return list;
	const safeCoins = Math.max(0, Math.floor(incoming.coinsDelta));
	const safePoints = Math.max(safeCoins, Math.floor(incoming.pointsDelta));
	const safeGifts = Math.max(1, Math.floor(incoming.giftCountDelta || 1));
	const next = list.map((c) => ({ ...c }));
	const idx = next.findIndex((c) => c.id === id);
	if (idx !== -1) next[idx] = {
		...next[idx],
		displayName: incoming.displayName || next[idx].displayName,
		avatar: safeImageSrc(incoming.avatar, next[idx].avatar) || next[idx].avatar,
		level: typeof incoming.level === "number" ? incoming.level : next[idx].level,
		vipTier: typeof incoming.vipTier === "number" ? incoming.vipTier : next[idx].vipTier,
		coins: next[idx].coins + safeCoins,
		points: next[idx].points + safePoints,
		giftCount: next[idx].giftCount + safeGifts,
		lastGiftIcon: incoming.lastGiftIcon || next[idx].lastGiftIcon
	};
	else next.push({
		id,
		displayName: String(incoming.displayName || "Viewer").trim().slice(0, 60) || "Viewer",
		avatar: safeImageSrc(incoming.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
		level: Math.max(0, Number(incoming.level) || 0),
		vipTier: Math.max(0, Number(incoming.vipTier) || 0),
		coins: safeCoins,
		points: safePoints,
		giftCount: safeGifts,
		...incoming.lastGiftIcon ? { lastGiftIcon: incoming.lastGiftIcon.slice(0, 12) } : {}
	});
	return next.sort((a, b) => b.points - a.points || b.coins - a.coins).slice(0, 20);
}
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
			coHostPartnerMuted: false,
			isPkMatchActive: false,
			isPK: false,
			pkStatus: "idle",
			pkMatchId: null,
			pkStartedAtMs: null,
			pkEndsAtMs: null,
			pkLeftScore: 0,
			pkRightScore: 0,
			pkFirst2MinCoinsA: 0,
			pkFirst2MinCoinsB: 0,
			pkContributorsA: [],
			pkContributorsB: [],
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
		coHostPartnerMuted: false,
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
* Persists the current host's 5-minute PK Match state, 2x/3x qualification coins,
* scores, and top per-match contributors onto their liveStreams/{streamId} doc.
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
			pkRightScore: 0,
			pkFirst2MinCoinsA: 0,
			pkFirst2MinCoinsB: 0,
			pkContributorsA: [],
			pkContributorsB: []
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
		pkFirst2MinCoinsA: Math.max(0, Math.floor(pk.hostAFirst2MinCoins || 0)),
		pkFirst2MinCoinsB: Math.max(0, Math.floor(pk.hostBFirst2MinCoins || 0)),
		pkContributorsA: sanitizePkContributors(pk.hostAContributors).slice(0, 15),
		pkContributorsB: sanitizePkContributors(pk.hostBContributors).slice(0, 15),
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
var PkContributorsModal = ({ isOpen, initialSide, leftHostName, leftHostAvatar, rightHostName, rightHostAvatar, leftContributors, rightContributors, leftScore, rightScore, onSelectUser, onClose }) => {
	const [activeSide, setActiveSide] = import_react.useState(initialSide);
	import_react.useEffect(() => {
		if (isOpen) setActiveSide(initialSide);
	}, [isOpen, initialSide]);
	if (!isOpen) return null;
	const list = activeSide === "left" ? leftContributors : rightContributors;
	const isLeadingSide = activeSide === "left" ? leftScore > rightScore : rightScore > leftScore;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[90] bg-black/75 backdrop-blur-sm flex items-end justify-center",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-t-3xl bg-[#130A24] border-t border-amber-400/35 p-4 pb-6 shadow-2xl max-h-[72vh] flex flex-col",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-1 bg-white/20 rounded-full mx-auto mb-3" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between mb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-black text-white",
						children: "PK Match Contributors"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-zinc-400",
						children: "Ranked by this PK match only (separate from stream leaderboard)"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer",
						"aria-label": "Close PK contributors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-black/40 border border-white/10 mb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setActiveSide("left"),
						className: `min-h-[42px] px-2.5 py-1.5 rounded-xl flex items-center gap-2 transition-colors cursor-pointer ${activeSide === "left" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow" : "text-zinc-300 hover:bg-white/5"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: leftHostAvatar,
							alt: leftHostName,
							referrerPolicy: "no-referrer",
							className: "w-6 h-6 rounded-full object-cover border border-white/40 shrink-0"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold truncate",
								children: leftHostName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10px] opacity-85 tabular-nums",
								children: [leftScore.toLocaleString(), " pts"]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setActiveSide("right"),
						className: `min-h-[42px] px-2.5 py-1.5 rounded-xl flex items-center gap-2 transition-colors cursor-pointer ${activeSide === "right" ? "bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow" : "text-zinc-300 hover:bg-white/5"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: rightHostAvatar,
							alt: rightHostName,
							referrerPolicy: "no-referrer",
							className: "w-6 h-6 rounded-full object-cover border border-white/40 shrink-0"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold truncate",
								children: rightHostName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10px] opacity-85 tabular-nums",
								children: [rightScore.toLocaleString(), " pts"]
							})]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto space-y-2 pr-0.5",
					children: list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-10 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-8 h-8 text-amber-400/50 mx-auto mb-2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-zinc-200",
								children: "No match gifts yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400 mt-1",
								children: "Send a gift during this PK match to claim #1 and MVP!"
							})
						]
					}) : list.map((contributor, index) => {
						const rank = index + 1;
						const isMvp = rank === 1 && isLeadingSide;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onSelectUser?.(contributor),
							className: "w-full flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors cursor-pointer text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `w-6 h-6 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 tabular-nums ${rank === 1 ? "bg-gradient-to-br from-amber-300 to-amber-500 text-[#1D1002]" : rank === 2 ? "bg-gradient-to-br from-slate-200 to-slate-400 text-slate-950" : rank === 3 ? "bg-gradient-to-br from-orange-300 to-amber-700 text-white" : "bg-white/10 text-zinc-300"}`,
										children: rank
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: contributor.avatar,
											alt: contributor.displayName,
											referrerPolicy: "no-referrer",
											className: `w-10 h-10 rounded-full object-cover ${rank === 1 ? "ring-2 ring-amber-400" : rank === 2 ? "ring-2 ring-slate-300" : rank === 3 ? "ring-2 ring-orange-400" : "border border-white/20"}`
										}), isMvp && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-amber-400 text-[#1D1002] text-[8px] font-black tracking-wide shadow",
											children: "MVP"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-white truncate",
												children: contributor.displayName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
												level: contributor.level,
												size: "xs",
												className: "shrink-0"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] text-zinc-400 tabular-nums",
											children: [
												contributor.coins.toLocaleString(),
												" coins · ",
												contributor.giftCount,
												" ",
												contributor.giftCount === 1 ? "gift" : "gifts"
											]
										})]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-black text-amber-300 tabular-nums",
									children: contributor.points.toLocaleString()
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-zinc-400",
									children: "PK pts"
								})]
							})]
						}, contributor.id);
					})
				})
			]
		})
	});
};
var LiveHostExitModal = ({ mode, partnerHostName, onEndPkTo1v1, onExitToSolo, onConfirmCloseBroadcast, onCancel }) => {
	if (!mode) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[95] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4",
		onClick: onCancel,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-full max-w-xs rounded-3xl bg-[#160B2B] border border-purple-400/40 p-5 text-center shadow-2xl",
			onClick: (e) => e.stopPropagation(),
			children: mode === "pk" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-600 flex items-center justify-center mx-auto mb-3 shadow-lg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-6 h-6 text-white" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-base font-black text-white mb-1",
					children: "Cancel PK Match?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-zinc-300 mb-5 leading-relaxed",
					children: [
						"Do you want to cancel this PK match with",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold text-amber-300",
							children: partnerHostName || "Co-Host"
						}),
						"? You will stay connected in 1v1 Co-Host."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onCancel,
						className: "flex-1 min-h-[44px] rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold cursor-pointer",
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onEndPkTo1v1,
						className: "flex-1 min-h-[44px] rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-black cursor-pointer active:scale-[0.98]",
						children: "Yes, Cancel PK"
					})]
				})
			] }) : mode === "cohost_1v1" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center mx-auto mb-3 shadow-lg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-6 h-6 text-purple-300" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-base font-black text-white mb-1",
					children: "Return to Solo Live?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-zinc-300 mb-5 leading-relaxed",
					children: [
						"Do you want to leave 1v1 Co-Host with",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold text-purple-300",
							children: partnerHostName || "Co-Host"
						}),
						" and return to Solo Live?"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onCancel,
						className: "flex-1 min-h-[44px] rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold cursor-pointer",
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onExitToSolo,
						className: "flex-1 min-h-[44px] rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-black cursor-pointer active:scale-[0.98]",
						children: "Return to Solo"
					})]
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center mx-auto mb-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-6 h-6 text-rose-400" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-base font-black text-white mb-1",
					children: "End Broadcast?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-300 mb-5 leading-relaxed",
					children: "Do you want to end this broadcast? All viewers will be disconnected."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onCancel,
						className: "flex-1 min-h-[44px] rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold cursor-pointer",
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onConfirmCloseBroadcast,
						className: "flex-1 min-h-[44px] rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black cursor-pointer active:scale-[0.98]",
						children: "Yes, End Broad"
					})]
				})
			] })
		})
	});
};
var GUEST_INVITE_STORAGE_TTL_MS = 3e5;
var GUEST_HEARTBEAT_INTERVAL_MS = 18e3;
function sanitizeShortString(value, maxLen, fallback = "") {
	const str = String(value ?? "").trim();
	if (!str) return fallback;
	return str.slice(0, maxLen);
}
function sanitizeSafeAvatar(value) {
	return sanitizeStoredAvatarUrl(typeof value === "string" ? value : "", 2048, DEFAULT_AVATAR_URL);
}
function shortStableHash(input) {
	let hash1 = 2166136261;
	let hash2 = 2654435761;
	for (let i = 0; i < input.length; i += 1) {
		const ch = input.charCodeAt(i);
		hash1 = Math.imul(hash1 ^ ch, 16777619) >>> 0;
		hash2 = Math.imul(hash2 ^ ch + i, 2246822507) >>> 0;
	}
	return `${hash1.toString(36).padStart(6, "0").slice(0, 5)}${hash2.toString(36).padStart(6, "0").slice(0, 5)}`;
}
/**
* Generates a collision-free, Agora/SFU-safe personal publish stream ID for a Solo Live Guest.
* Format: `lg_<hash10>_<sanitizedUid>` (strictly <= 54 chars and matches `^[a-zA-Z0-9_-]+$`).
*/
function buildGuestPublishStreamId(streamId, userId) {
	const safeUid = String(userId || "guest").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 36) || "guest";
	return `lg_${shortStableHash(`${streamId}:${safeUid}`)}_${safeUid}`.slice(0, 54);
}
function getGuestSlotDocId(slotIndex) {
	return `slot_${Math.max(0, Math.min(7, Math.floor(slotIndex)))}`;
}
function isInviteEffectivelyPending(invite, nowMs = Date.now()) {
	if (!invite) return false;
	if (invite.status !== "pending") return false;
	return Number(invite.expiresAtMs || 0) > nowMs - 6e4;
}
/**
* Real-time subscription to all active Guest slots (`slot_0`..`slot_7`) on a Solo Live stream.
*/
function subscribeToLiveGuests(streamId, onUpdate, onError) {
	if (!streamId) {
		onUpdate([]);
		return () => {};
	}
	const guestsRef = collection(db, "liveStreams", streamId, "guests");
	return onSnapshot(guestsRef, (snapshot) => {
		const list = [];
		snapshot.forEach((docSnap) => {
			const data = docSnap.data();
			if (typeof data.slotIndex !== "number" || !data.userId || !data.publishStreamId) return;
			list.push({
				slotIndex: Math.floor(data.slotIndex),
				streamId: String(data.streamId || streamId),
				hostId: String(data.hostId || ""),
				userId: String(data.userId),
				uniqueId: data.uniqueId ? String(data.uniqueId) : void 0,
				username: data.username ? String(data.username) : void 0,
				displayName: String(data.displayName || "Guest"),
				avatar: data.avatar ? String(data.avatar) : DEFAULT_AVATAR_URL,
				level: typeof data.level === "number" ? data.level : 1,
				vipTier: typeof data.vipTier === "number" ? data.vipTier : 0,
				countryFlag: data.countryFlag ? String(data.countryFlag) : void 0,
				isVerified: Boolean(data.isVerified),
				publishStreamId: String(data.publishStreamId),
				rtcEngine: data.rtcEngine === "agora" || data.rtcEngine === "cloudflare_sfu" || data.rtcEngine === "builtin_webrtc" ? data.rtcEngine : void 0,
				sfuSessionId: data.sfuSessionId ? String(data.sfuSessionId) : void 0,
				agoraChannelName: data.agoraChannelName ? String(data.agoraChannelName) : void 0,
				publishedTracks: Array.isArray(data.publishedTracks) ? data.publishedTracks : void 0,
				isMicOn: data.hostMicLocked ? false : Boolean(data.isMicOn),
				isVideoOn: data.hostCameraLocked ? false : Boolean(data.isVideoOn),
				hostMicLocked: Boolean(data.hostMicLocked),
				hostCameraLocked: Boolean(data.hostCameraLocked),
				spotlightStatus: data.spotlightStatus === "active" || data.spotlightStatus === "requested" ? data.spotlightStatus : "none",
				spotlightRequestedAtMs: typeof data.spotlightRequestedAtMs === "number" ? data.spotlightRequestedAtMs : void 0,
				connectionStatus: data.connectionStatus === "connected" || data.connectionStatus === "reconnecting" ? data.connectionStatus : "connecting",
				giftCoinsReceived: Math.max(0, Number(data.giftCoinsReceived || 0)),
				joinedAtMs: Number(data.joinedAtMs || Date.now()),
				lastHeartbeatMs: Number(data.lastHeartbeatMs || Date.now()),
				updatedAtMs: Number(data.updatedAtMs || Date.now())
			});
		});
		list.sort((a, b) => a.slotIndex - b.slotIndex);
		onUpdate(list);
	}, (err) => {
		console.warn("[LiveGuestService] Guests listener error:", err);
		onError?.(err);
	});
}
/**
* Host subscribes to all guest invitations on their stream (for live status tracking).
*/
function subscribeToHostGuestInvites(streamId, onUpdate) {
	if (!streamId) {
		onUpdate([]);
		return () => {};
	}
	const invitesRef = collection(db, "liveStreams", streamId, "guestInvites");
	return onSnapshot(invitesRef, (snapshot) => {
		const list = [];
		snapshot.forEach((docSnap) => {
			const data = docSnap.data();
			if (!data.inviteeId || !data.inviteId) return;
			list.push({
				inviteId: String(data.inviteId),
				streamId: String(data.streamId || streamId),
				hostId: String(data.hostId || ""),
				hostName: String(data.hostName || "Host"),
				hostUniqueId: data.hostUniqueId ? String(data.hostUniqueId) : void 0,
				hostAvatar: data.hostAvatar ? String(data.hostAvatar) : DEFAULT_AVATAR_URL,
				roomTitle: data.roomTitle ? String(data.roomTitle) : void 0,
				inviteeId: String(data.inviteeId),
				inviteeName: data.inviteeName ? String(data.inviteeName) : void 0,
				inviteeAvatar: data.inviteeAvatar ? String(data.inviteeAvatar) : DEFAULT_AVATAR_URL,
				status: data.status || "pending",
				slotIndex: typeof data.slotIndex === "number" ? data.slotIndex : -1,
				createdAtMs: Number(data.createdAtMs || Date.now()),
				expiresAtMs: Number(data.expiresAtMs || 0),
				updatedAtMs: Number(data.updatedAtMs || Date.now())
			});
		});
		list.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
		onUpdate(list);
	}, (err) => {
		console.warn("[LiveGuestService] Host invites listener error:", err);
	});
}
/**
* Viewer subscribes strictly to their own single guest invite document (quota-efficient & rule-compliant).
*/
function subscribeToMyGuestInvite(streamId, myUserId, onUpdate) {
	if (!streamId || !myUserId) {
		onUpdate(null);
		return () => {};
	}
	const inviteRef = doc(db, "liveStreams", streamId, "guestInvites", myUserId);
	return onSnapshot(inviteRef, (snap) => {
		if (!snap.exists()) {
			onUpdate(null);
			return;
		}
		const data = snap.data();
		if (!data.inviteId || !data.inviteeId) {
			onUpdate(null);
			return;
		}
		onUpdate({
			inviteId: String(data.inviteId),
			streamId: String(data.streamId || streamId),
			hostId: String(data.hostId || ""),
			hostName: String(data.hostName || "Host"),
			hostUniqueId: data.hostUniqueId ? String(data.hostUniqueId) : void 0,
			hostAvatar: data.hostAvatar ? String(data.hostAvatar) : DEFAULT_AVATAR_URL,
			roomTitle: data.roomTitle ? String(data.roomTitle) : void 0,
			inviteeId: String(data.inviteeId),
			inviteeName: data.inviteeName ? String(data.inviteeName) : void 0,
			inviteeAvatar: data.inviteeAvatar ? String(data.inviteeAvatar) : DEFAULT_AVATAR_URL,
			status: data.status || "pending",
			slotIndex: typeof data.slotIndex === "number" ? data.slotIndex : -1,
			createdAtMs: Number(data.createdAtMs || Date.now()),
			expiresAtMs: Number(data.expiresAtMs || 0),
			updatedAtMs: Number(data.updatedAtMs || Date.now())
		});
	}, (err) => {
		console.warn("[LiveGuestService] Viewer invite listener error:", err);
	});
}
/**
* Host sends a real-time Guest Invitation to a specific viewer.
* Guards against: inviting self, already seated guest, duplicate active pending invite, or full stage (8/8).
*/
async function sendSoloLiveGuestInvite(params) {
	const { stream, hostUser, targetUser, currentGuests, preferredSlotIndex } = params;
	const streamId = String(stream.id || "").trim();
	const targetId = String(targetUser.id || "").trim();
	const hostId = String(auth.currentUser?.uid || stream.host?.id || hostUser.id || "").trim();
	if (!streamId || !targetId || !hostId) return {
		ok: false,
		reason: "Invalid stream or user."
	};
	if (targetId === hostId) return {
		ok: false,
		reason: "You cannot invite yourself."
	};
	if (currentGuests.some((g) => g.userId === targetId)) return {
		ok: false,
		reason: `${targetUser.displayName} is already on the Guest Stage.`
	};
	if (currentGuests.length >= 8) return {
		ok: false,
		reason: "All 8 Guest video slots are currently full."
	};
	try {
		const nowMs = Date.now();
		const inviteRef = doc(db, "liveStreams", streamId, "guestInvites", targetId);
		const existingSnap = await getDoc(inviteRef);
		if (existingSnap.exists()) {
			const existing = existingSnap.data();
			const createdAt = Number(existing.createdAtMs || 0);
			if (existing.status === "pending" && nowMs - createdAt < 45e3) return {
				ok: false,
				reason: `${targetUser.displayName} already has a pending invitation.`
			};
		}
		const inviteId = `ginv_${nowMs}_${Math.random().toString(36).slice(2, 8)}`;
		const slotIdx = typeof preferredSlotIndex === "number" && preferredSlotIndex >= 0 && preferredSlotIndex < 8 ? Math.floor(preferredSlotIndex) : -1;
		const invitePayload = {
			inviteId,
			streamId,
			hostId,
			hostName: sanitizeShortString(hostUser.displayName || stream.host?.displayName, 80, "Host"),
			hostUniqueId: sanitizeShortString(hostUser.uniqueId || stream.host?.uniqueId || hostId, 80, hostId),
			hostAvatar: sanitizeSafeAvatar(hostUser.avatar || stream.host?.avatar),
			roomTitle: sanitizeShortString(stream.title, 120, "Solo Live"),
			inviteeId: targetId,
			inviteeName: sanitizeShortString(targetUser.displayName, 80, "Viewer"),
			inviteeAvatar: sanitizeSafeAvatar(targetUser.avatar),
			status: "pending",
			slotIndex: slotIdx,
			createdAtMs: nowMs,
			expiresAtMs: nowMs + GUEST_INVITE_STORAGE_TTL_MS,
			updatedAtMs: nowMs
		};
		if (existingSnap.exists()) await updateDoc(inviteRef, {
			inviteId: invitePayload.inviteId,
			status: "pending",
			slotIndex: invitePayload.slotIndex,
			createdAtMs: invitePayload.createdAtMs,
			expiresAtMs: invitePayload.expiresAtMs,
			updatedAtMs: invitePayload.updatedAtMs,
			hostName: invitePayload.hostName,
			hostAvatar: invitePayload.hostAvatar,
			roomTitle: invitePayload.roomTitle,
			inviteeName: invitePayload.inviteeName,
			inviteeAvatar: invitePayload.inviteeAvatar
		});
		else await setDoc(inviteRef, invitePayload);
		realtimeSocket.sendRoomSignal("live", streamId, {
			type: "multi_guest_invite",
			invite: invitePayload
		});
		return {
			ok: true,
			invite: invitePayload
		};
	} catch (err) {
		console.error("[LiveGuestService] sendSoloLiveGuestInvite failed:", err);
		return {
			ok: false,
			reason: err?.code === "permission-denied" ? "Permission denied while sending Guest invite. Please refresh and retry." : "Failed to send Guest invitation. Please try again."
		};
	}
}
/**
* Host cancels an active pending invitation.
*/
async function cancelSoloLiveGuestInvite(streamId, inviteeId) {
	if (!streamId || !inviteeId) return;
	const inviteRef = doc(db, "liveStreams", streamId, "guestInvites", inviteeId);
	await updateDoc(inviteRef, {
		status: "cancelled",
		updatedAtMs: Date.now()
	}).catch(() => {});
	realtimeSocket.sendRoomSignal("live", streamId, {
		type: "multi_guest_invite_cancelled",
		inviteeId
	});
}
/**
* Viewer rejects or expires an incoming Guest Invitation.
*/
async function declineOrExpireGuestInvite(streamId, inviteeId, status) {
	if (!streamId || !inviteeId) return;
	const inviteRef = doc(db, "liveStreams", streamId, "guestInvites", inviteeId);
	await updateDoc(inviteRef, {
		status,
		updatedAtMs: Date.now()
	}).catch(() => {});
}
/**
* Viewer accepts a Guest Invitation cleanly without multi-doc Enterprise transaction contention.
* Guarantees:
* - Always uses authenticated Firebase Auth UID.
* - Invite is valid and not expired (with cross-device clock-skew tolerance).
* - Viewer cannot occupy duplicate slots.
* - Maximum 8 Guests strictly enforced; automatic slot retry if two viewers race on the same slot.
*/
async function acceptSoloLiveGuestInvite(params) {
	const { streamId, hostId, inviteeUser, preferredSlotIndex, initialRtcEngine } = params;
	const uid = String(auth.currentUser?.uid || inviteeUser.id || "").trim();
	const cleanStreamId = String(streamId || "").trim();
	if (!cleanStreamId || !uid) return {
		ok: false,
		reason: "Please sign in again to join as Guest."
	};
	const inviteRef = doc(db, "liveStreams", cleanStreamId, "guestInvites", uid);
	const guestsColRef = collection(db, "liveStreams", cleanStreamId, "guests");
	try {
		const [inviteSnap, guestsSnap] = await Promise.all([getDoc(inviteRef), getDocs(guestsColRef)]);
		const nowMs = Date.now();
		const occupiedSlots = /* @__PURE__ */ new Set();
		let existingMySeat = null;
		guestsSnap.forEach((docSnap) => {
			const data = docSnap.data();
			if (typeof data.slotIndex === "number") occupiedSlots.add(Math.floor(data.slotIndex));
			if (data.userId === uid) existingMySeat = data;
		});
		if (existingMySeat) {
			if (inviteSnap.exists() && inviteSnap.data()?.status === "pending") await updateDoc(inviteRef, {
				status: "accepted",
				updatedAtMs: nowMs
			}).catch(() => {});
			return {
				ok: true,
				seat: existingMySeat
			};
		}
		if (!inviteSnap.exists()) return {
			ok: false,
			reason: "This invitation was cancelled or expired."
		};
		const inviteData = inviteSnap.data();
		if (inviteData.status !== "pending" && inviteData.status !== "accepted") return {
			ok: false,
			reason: "This invitation was cancelled or already declined."
		};
		if (inviteData.status === "pending" && Number(inviteData.expiresAtMs || 0) > 0 && Number(inviteData.expiresAtMs || 0) + 12e4 <= nowMs) {
			await updateDoc(inviteRef, {
				status: "expired",
				updatedAtMs: nowMs
			}).catch(() => {});
			return {
				ok: false,
				reason: "This guest invitation has expired."
			};
		}
		const requestedSlot = typeof preferredSlotIndex === "number" && preferredSlotIndex >= 0 && preferredSlotIndex < 8 ? Math.floor(preferredSlotIndex) : typeof inviteData.slotIndex === "number" && inviteData.slotIndex >= 0 && inviteData.slotIndex < 8 ? Math.floor(inviteData.slotIndex) : -1;
		const candidateSlots = [];
		if (requestedSlot >= 0 && !occupiedSlots.has(requestedSlot)) candidateSlots.push(requestedSlot);
		for (let i = 0; i < 8; i += 1) if (!occupiedSlots.has(i) && !candidateSlots.includes(i)) candidateSlots.push(i);
		if (candidateSlots.length === 0) return {
			ok: false,
			reason: "All 8 Guest slots are currently occupied."
		};
		const resolvedHostId = String(inviteData.hostId || hostId || "").trim();
		if (!resolvedHostId) return {
			ok: false,
			reason: "Host information is missing for this live stream."
		};
		const publishStreamId = buildGuestPublishStreamId(cleanStreamId, uid);
		const parsedLevel = Number(inviteeUser.level);
		const safeLevel = Number.isFinite(parsedLevel) ? Math.max(0, Math.min(200, Math.floor(parsedLevel))) : 1;
		const parsedVip = Number(inviteeUser.vipTier);
		const safeVip = Number.isFinite(parsedVip) ? Math.max(0, Math.min(20, Math.floor(parsedVip))) : 0;
		const safeFlag = inviteeUser.countryFlag ? sanitizeShortString(inviteeUser.countryFlag, 16) : "";
		const safeRtcEngine = initialRtcEngine === "agora" || initialRtcEngine === "cloudflare_sfu" || initialRtcEngine === "builtin_webrtc" ? initialRtcEngine : void 0;
		let claimedSeat = null;
		let lastClaimErr = null;
		for (const slotIdx of candidateSlots) {
			const seatDoc = {
				slotIndex: slotIdx,
				streamId: cleanStreamId,
				hostId: resolvedHostId,
				userId: uid,
				uniqueId: sanitizeShortString(inviteeUser.uniqueId || uid, 128, uid),
				username: sanitizeShortString(inviteeUser.username || inviteeUser.displayName, 80, "guest"),
				displayName: sanitizeShortString(inviteeUser.displayName, 80, "Guest"),
				avatar: sanitizeSafeAvatar(inviteeUser.avatar),
				level: safeLevel,
				vipTier: safeVip,
				...safeFlag ? { countryFlag: safeFlag } : {},
				isVerified: Boolean(inviteeUser.isVerified),
				publishStreamId,
				...safeRtcEngine ? { rtcEngine: safeRtcEngine } : {},
				isMicOn: true,
				isVideoOn: true,
				hostMicLocked: false,
				hostCameraLocked: false,
				spotlightStatus: "none",
				connectionStatus: "connecting",
				giftCoinsReceived: 0,
				joinedAtMs: nowMs,
				lastHeartbeatMs: nowMs,
				updatedAtMs: nowMs
			};
			try {
				const slotRef = doc(db, "liveStreams", cleanStreamId, "guests", getGuestSlotDocId(slotIdx));
				await setDoc(slotRef, seatDoc);
				claimedSeat = seatDoc;
				break;
			} catch (slotErr) {
				lastClaimErr = slotErr;
				continue;
			}
		}
		if (!claimedSeat) {
			console.error("[LiveGuestService] Failed to claim any Guest slot:", lastClaimErr);
			return {
				ok: false,
				reason: String(lastClaimErr?.code || "") === "permission-denied" ? "Could not verify guest seat permission. Ask the Host to invite again." : "Could not join Guest Stage. Please try again."
			};
		}
		if (inviteData.status === "pending") await updateDoc(inviteRef, {
			status: "accepted",
			updatedAtMs: Date.now()
		}).catch(() => {});
		realtimeSocket.sendRoomSignal("live", cleanStreamId, {
			type: "multi_guest_accepted",
			inviteeId: uid,
			seat: claimedSeat
		});
		return {
			ok: true,
			seat: claimedSeat
		};
	} catch (err) {
		console.error("[LiveGuestService] Failed to accept guest invite:", err);
		return {
			ok: false,
			reason: err?.code === "permission-denied" ? "Permission error while joining Guest Stage. Please ask Host to re-invite." : "Could not join Guest Stage. Please check connection and try again."
		};
	}
}
/**
* Seated Guest updates their own media/RTC/heartbeat fields (Firestore rules block overriding Host locks).
*/
async function updateOwnGuestSeatState(streamId, slotIndex, updates) {
	if (!streamId || slotIndex < 0 || slotIndex >= 8) return;
	const slotRef = doc(db, "liveStreams", streamId, "guests", getGuestSlotDocId(slotIndex));
	const payload = { updatedAtMs: Date.now() };
	if (typeof updates.isMicOn === "boolean") payload.isMicOn = updates.isMicOn;
	if (typeof updates.isVideoOn === "boolean") payload.isVideoOn = updates.isVideoOn;
	if (typeof updates.publishStreamId === "string") payload.publishStreamId = updates.publishStreamId.slice(0, 64);
	if (updates.rtcEngine === "agora" || updates.rtcEngine === "cloudflare_sfu" || updates.rtcEngine === "builtin_webrtc") payload.rtcEngine = updates.rtcEngine;
	if (typeof updates.sfuSessionId === "string") payload.sfuSessionId = updates.sfuSessionId.slice(0, 256);
	if (typeof updates.agoraChannelName === "string") payload.agoraChannelName = updates.agoraChannelName.slice(0, 96);
	if (Array.isArray(updates.publishedTracks)) payload.publishedTracks = updates.publishedTracks.slice(0, 4);
	if (updates.connectionStatus === "connecting" || updates.connectionStatus === "connected" || updates.connectionStatus === "reconnecting") payload.connectionStatus = updates.connectionStatus;
	if (typeof updates.lastHeartbeatMs === "number") payload.lastHeartbeatMs = updates.lastHeartbeatMs;
	await updateDoc(slotRef, payload);
}
/**
* Host moderation actions on a seated Guest (server-enforced locks + Spotlight permissions).
*/
async function hostControlLiveGuest(streamId, slotIndex, action, allCurrentGuests) {
	if (!streamId || slotIndex < 0 || slotIndex >= 8) return;
	const nowMs = Date.now();
	const slotRef = doc(db, "liveStreams", streamId, "guests", getGuestSlotDocId(slotIndex));
	if (action === "lock_mute") {
		await updateDoc(slotRef, {
			hostMicLocked: true,
			isMicOn: false,
			updatedAtMs: nowMs
		});
		return;
	}
	if (action === "unlock_mute") {
		await updateDoc(slotRef, {
			hostMicLocked: false,
			updatedAtMs: nowMs
		});
		return;
	}
	if (action === "lock_camera_off") {
		await updateDoc(slotRef, {
			hostCameraLocked: true,
			isVideoOn: false,
			updatedAtMs: nowMs
		});
		return;
	}
	if (action === "unlock_camera") {
		await updateDoc(slotRef, {
			hostCameraLocked: false,
			updatedAtMs: nowMs
		});
		return;
	}
	if (action === "request_spotlight") {
		const batch = writeBatch(db);
		if (Array.isArray(allCurrentGuests)) allCurrentGuests.forEach((g) => {
			if (g.slotIndex !== slotIndex && g.spotlightStatus !== "none") batch.update(doc(db, "liveStreams", streamId, "guests", getGuestSlotDocId(g.slotIndex)), {
				spotlightStatus: "none",
				updatedAtMs: nowMs
			});
		});
		batch.update(slotRef, {
			spotlightStatus: "requested",
			spotlightRequestedAtMs: nowMs,
			updatedAtMs: nowMs
		});
		await batch.commit();
		return;
	}
	if (action === "remove_spotlight") await updateDoc(slotRef, {
		spotlightStatus: "none",
		updatedAtMs: nowMs
	});
}
/**
* Seated Guest responds to Host's Spotlight Permission Request (or steps down from Spotlight).
*/
async function respondToSpotlightRequest(streamId, slotIndex, accept) {
	if (!streamId || slotIndex < 0 || slotIndex >= 8) return;
	const slotRef = doc(db, "liveStreams", streamId, "guests", getGuestSlotDocId(slotIndex));
	await updateDoc(slotRef, {
		spotlightStatus: accept ? "active" : "none",
		updatedAtMs: Date.now()
	});
}
/**
* Removes a Guest from their slot (called by Host removing Guest OR Guest leaving seat).
*/
async function removeLiveGuestSlot(streamId, slotIndex) {
	if (!streamId || slotIndex < 0 || slotIndex >= 8) return;
	const slotRef = doc(db, "liveStreams", streamId, "guests", getGuestSlotDocId(slotIndex));
	await deleteDoc(slotRef).catch(() => {});
}
/**
* Cleans up all Guest slots and pending invitations when Host ends Solo Live.
*/
async function cleanupLiveGuestsOnStreamEnd(streamId) {
	if (!streamId) return;
	try {
		const [guestsSnap, invitesSnap] = await Promise.all([getDocs(collection(db, "liveStreams", streamId, "guests")), getDocs(collection(db, "liveStreams", streamId, "guestInvites"))]);
		if (guestsSnap.empty && invitesSnap.empty) return;
		const batch = writeBatch(db);
		guestsSnap.forEach((docSnap) => batch.delete(docSnap.ref));
		invitesSnap.forEach((docSnap) => batch.delete(docSnap.ref));
		await batch.commit();
	} catch (err) {
		console.warn("[LiveGuestService] End-stream guest cleanup failed:", err);
	}
}
/**
* Atomically increments the live received gift coin counter for either the Host or a seated Guest.
* Distinct from user wallet balance — reflects total gift coins received during this Live session.
*/
async function incrementLiveParticipantGiftCoins(params) {
	const { streamId, hostId, recipientId, guests, deltaCoins } = params;
	const safeDelta = Math.max(0, Math.floor(Number(deltaCoins || 0)));
	if (!streamId || !recipientId || safeDelta <= 0) return;
	try {
		if (recipientId === hostId) {
			await updateDoc(doc(db, "liveStreams", streamId), {
				hostGiftCoinsReceived: increment(safeDelta),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
			return;
		}
		const guestSeat = guests.find((g) => g.userId === recipientId);
		if (guestSeat) await updateDoc(doc(db, "liveStreams", streamId, "guests", getGuestSlotDocId(guestSeat.slotIndex)), {
			giftCoinsReceived: increment(safeDelta),
			updatedAtMs: Date.now()
		});
	} catch (err) {
		console.warn("[LiveGuestService] Failed to increment participant gift coin counter:", err);
	}
}
// src/hooks/useMultiGuestRtc.ts
/**
* Manages simultaneous remote RTC subscriptions for up to 8 Solo Live Guests.
*
* Isolation & Reliability Guarantees:
* - Always passes `preserveLocalHostStream: true` so the Host broadcast (or a seated Guest's own
*   upstream video/audio) is NEVER interrupted.
* - Never subscribes to the local user's own `publishStreamId` (prevents audio echo/feedback).
* - Automatically cleans up stale subscriptions when a Guest leaves, is removed, or reconnects
*   with a new SFU session ID.
* - Never gets stuck in `reconnecting` or permanently `failed`: uses bounded exponential backoff,
*   stuck-state watchdogs, WebSocket `multi_guest_rtc_sync_request` refresh, and instant healing
*   whenever the browser comes back online or the WebSocket reconnects.
*/
function useMultiGuestRtc(params) {
	const { enabled, parentStreamId, guests, currentUserId } = params;
	const [remoteStreamsByUserId, setRemoteStreamsByUserId] = (0, import_react.useState)({});
	const [connectionStatesByUserId, setConnectionStatesByUserId] = (0, import_react.useState)({});
	const [trackTick, setTrackTick] = (0, import_react.useState)(0);
	const activeSubsRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const latestGuestsByUserIdRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const parentStreamIdRef = (0, import_react.useRef)(parentStreamId);
	parentStreamIdRef.current = parentStreamId;
	const clearEntryTimers = (entry) => {
		if (entry.retryTimer) {
			clearTimeout(entry.retryTimer);
			entry.retryTimer = null;
		}
		if (entry.stuckTimer) {
			clearTimeout(entry.stuckTimer);
			entry.stuckTimer = null;
		}
	};
	const requestFreshGuestSync = () => {
		const streamId = parentStreamIdRef.current;
		if (!streamId) return;
		realtimeSocket.sendRoomSignal("live", streamId, {
			type: "multi_guest_rtc_sync_request",
			sentAtMs: Date.now()
		});
	};
	(0, import_react.useEffect)(() => {
		if (!enabled) return;
		const handleRemoteTrack = (e) => {
			const detail = e.detail;
			if (!detail || !detail.streamId || !detail.stream) return;
			for (const [userId, entry] of activeSubsRef.current.entries()) if (!entry.cancelled && entry.publishStreamId === detail.streamId) {
				setRemoteStreamsByUserId((prev) => ({
					...prev,
					[userId]: detail.stream
				}));
				setTrackTick((t) => t + 1);
				const guest = latestGuestsByUserIdRef.current.get(userId);
				if (detail.mediaType === "audio" && detail.action !== "unpublished" && guest && guest.isMicOn && !guest.hostMicLocked) {
					liveRtcRouter.setViewerAudioMuted(entry.publishStreamId, false);
					liveRtcRouter.resumeViewerAudio(entry.publishStreamId);
				}
				break;
			}
		};
		window.addEventListener("alphamate-live-remote-track", handleRemoteTrack);
		return () => window.removeEventListener("alphamate-live-remote-track", handleRemoteTrack);
	}, [enabled]);
	const startGuestSubscribeRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!enabled) {
			const entries = Array.from(activeSubsRef.current.values());
			activeSubsRef.current.clear();
			latestGuestsByUserIdRef.current.clear();
			entries.forEach((entry) => {
				entry.cancelled = true;
				clearEntryTimers(entry);
				liveRtcRouter.unsubscribeFromRemoteBroadcast(entry.publishStreamId).catch(() => {});
			});
			setRemoteStreamsByUserId({});
			setConnectionStatesByUserId({});
			return;
		}
		const desiredByUserId = /* @__PURE__ */ new Map();
		latestGuestsByUserIdRef.current.clear();
		guests.forEach((guest) => {
			if (!guest.userId || !guest.publishStreamId) return;
			if (currentUserId && guest.userId === currentUserId) return;
			latestGuestsByUserIdRef.current.set(guest.userId, guest);
			const hasAgora = (guest.rtcEngine === "agora" || Boolean(guest.agoraChannelName) || typeof guest.sfuSessionId === "string" && guest.sfuSessionId.startsWith("agora:")) && Boolean(guest.sfuSessionId || guest.agoraChannelName);
			const hasBuiltin = guest.rtcEngine === "builtin_webrtc" || typeof guest.sfuSessionId === "string" && guest.sfuSessionId.startsWith("builtin_webrtc:");
			const hasSfu = Boolean(guest.sfuSessionId && guest.publishedTracks && guest.publishedTracks.length > 0);
			if (!hasAgora && !hasBuiltin && !hasSfu) return;
			const trackSig = [...guest.publishedTracks || []].map((t) => `${t.kind}:${t.trackName}`).sort().join(",");
			const effectiveAgoraKey = guest.sfuSessionId || (guest.agoraChannelName ? `agora:${guest.agoraChannelName}` : "");
			const sessionKey = hasAgora ? `${guest.publishStreamId}|agora|${effectiveAgoraKey}` : hasBuiltin ? `${guest.publishStreamId}|builtin_webrtc|${guest.sfuSessionId || `builtin_webrtc:${guest.publishStreamId}`}` : `${guest.publishStreamId}|cloudflare_sfu|${guest.sfuSessionId || ""}|${trackSig}`;
			desiredByUserId.set(guest.userId, {
				guest,
				sessionKey
			});
		});
		const toRemove = [];
		activeSubsRef.current.forEach((entry, userId) => {
			const desired = desiredByUserId.get(userId);
			if (!desired || desired.sessionKey !== entry.sessionKey) {
				entry.cancelled = true;
				clearEntryTimers(entry);
				toRemove.push(userId);
				liveRtcRouter.unsubscribeFromRemoteBroadcast(entry.publishStreamId).catch(() => {});
			}
		});
		if (toRemove.length > 0) {
			toRemove.forEach((uid) => activeSubsRef.current.delete(uid));
			setRemoteStreamsByUserId((prev) => {
				const next = { ...prev };
				let changed = false;
				toRemove.forEach((uid) => {
					if (uid in next) {
						delete next[uid];
						changed = true;
					}
				});
				return changed ? next : prev;
			});
			setConnectionStatesByUserId((prev) => {
				const next = { ...prev };
				let changed = false;
				toRemove.forEach((uid) => {
					if (uid in next) {
						delete next[uid];
						changed = true;
					}
				});
				return changed ? next : prev;
			});
		}
		const startGuestSubscribe = (initialGuest, entry) => {
			if (entry.cancelled || activeSubsRef.current.get(entry.userId) !== entry) return;
			clearEntryTimers(entry);
			const guest = latestGuestsByUserIdRef.current.get(initialGuest.userId) || initialGuest;
			const userId = guest.userId;
			entry.lastState = entry.retryCount > 0 ? "reconnecting" : "connecting";
			setConnectionStatesByUserId((prev) => prev[userId] === entry.lastState ? prev : {
				...prev,
				[userId]: entry.lastState
			});
			const isAgoraGuest = guest.rtcEngine === "agora" || Boolean(guest.agoraChannelName) || typeof guest.sfuSessionId === "string" && guest.sfuSessionId.startsWith("agora:");
			const isBuiltinGuest = !isAgoraGuest && (guest.rtcEngine === "builtin_webrtc" || typeof guest.sfuSessionId === "string" && guest.sfuSessionId.startsWith("builtin_webrtc:"));
			const resolvedRtcEngine = isAgoraGuest ? "agora" : isBuiltinGuest ? "builtin_webrtc" : "cloudflare_sfu";
			const resolvedSfuSessionId = isAgoraGuest ? guest.sfuSessionId || (guest.agoraChannelName ? `agora:${guest.agoraChannelName}` : "") : isBuiltinGuest ? guest.sfuSessionId || `builtin_webrtc:${guest.publishStreamId}` : guest.sfuSessionId;
			const shouldBeAudible = guest.isMicOn && !guest.hostMicLocked;
			if (isAgoraGuest && shouldBeAudible) liveRtcRouter.setViewerAudioMuted(guest.publishStreamId, false);
			const scheduleStuckRecovery = (delayMs) => {
				if (entry.cancelled || entry.stuckTimer || entry.retryTimer) return;
				entry.stuckTimer = setTimeout(() => {
					entry.stuckTimer = null;
					if (entry.cancelled || activeSubsRef.current.get(userId) !== entry) return;
					if (entry.lastState === "connected") return;
					entry.retryCount += 1;
					requestFreshGuestSync();
					const freshGuest = latestGuestsByUserIdRef.current.get(userId) || guest;
					startGuestSubscribe(freshGuest, entry);
				}, delayMs);
			};
			liveRtcRouter.subscribeToRemoteBroadcast(guest.publishStreamId, {
				id: guest.userId,
				displayName: guest.displayName,
				avatar: guest.avatar
			}, {
				parentStreamId: parentStreamIdRef.current,
				rtcEngine: resolvedRtcEngine,
				sfuSessionId: resolvedSfuSessionId,
				publishedTracks: guest.publishedTracks,
				isVideoOn: guest.isVideoOn && !guest.hostCameraLocked,
				isMicOn: shouldBeAudible,
				preserveLocalHostStream: true,
				onConnectionStateChange: (state) => {
					if (entry.cancelled || activeSubsRef.current.get(userId) !== entry) return;
					entry.lastState = state;
					if (state === "connected") {
						entry.retryCount = 0;
						if (entry.stuckTimer) {
							clearTimeout(entry.stuckTimer);
							entry.stuckTimer = null;
						}
						const latest = latestGuestsByUserIdRef.current.get(userId) || guest;
						if (latest.isMicOn && !latest.hostMicLocked) {
							liveRtcRouter.setViewerAudioMuted(guest.publishStreamId, false);
							liveRtcRouter.resumeViewerAudio(guest.publishStreamId);
						}
					} else if (state === "reconnecting" || state === "disconnected") scheduleStuckRecovery(8500);
					else if (state === "failed") scheduleStuckRecovery(1800);
					setConnectionStatesByUserId((prev) => prev[userId] === state ? prev : {
						...prev,
						[userId]: state
					});
				},
				onStreamReconnected: (reconnectedStream) => {
					if (entry.cancelled || activeSubsRef.current.get(userId) !== entry) return;
					entry.retryCount = 0;
					entry.lastState = "connected";
					if (entry.stuckTimer) {
						clearTimeout(entry.stuckTimer);
						entry.stuckTimer = null;
					}
					setRemoteStreamsByUserId((prev) => ({
						...prev,
						[userId]: reconnectedStream
					}));
					setConnectionStatesByUserId((prev) => ({
						...prev,
						[userId]: "connected"
					}));
					setTrackTick((t) => t + 1);
					if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("alphamate-unlock-live-audio", { detail: { forceRestart: true } }));
				},
				onTrackAdded: (track, updatedStream) => {
					if (entry.cancelled || activeSubsRef.current.get(userId) !== entry) return;
					setRemoteStreamsByUserId((prev) => ({
						...prev,
						[userId]: updatedStream
					}));
					setTrackTick((t) => t + 1);
					if (track.kind === "audio" && typeof window !== "undefined") {
						const latest = latestGuestsByUserIdRef.current.get(userId) || guest;
						if (latest.isMicOn && !latest.hostMicLocked) {
							liveRtcRouter.setViewerAudioMuted(guest.publishStreamId, false);
							liveRtcRouter.resumeViewerAudio(guest.publishStreamId);
						}
						window.dispatchEvent(new CustomEvent("alphamate-unlock-live-audio"));
					}
				}
			}).then((res) => {
				if (entry.cancelled || activeSubsRef.current.get(userId) !== entry) {
					liveRtcRouter.unsubscribeFromRemoteBroadcast(guest.publishStreamId).catch(() => {});
					return;
				}
				entry.retryCount = 0;
				entry.lastState = "connected";
				clearEntryTimers(entry);
				setRemoteStreamsByUserId((prev) => ({
					...prev,
					[userId]: res.stream
				}));
				setConnectionStatesByUserId((prev) => ({
					...prev,
					[userId]: "connected"
				}));
				setTrackTick((t) => t + 1);
				const latest = latestGuestsByUserIdRef.current.get(userId) || guest;
				if (latest.isMicOn && !latest.hostMicLocked) {
					liveRtcRouter.setViewerAudioMuted(guest.publishStreamId, false);
					liveRtcRouter.resumeViewerAudio(guest.publishStreamId);
				}
				if (typeof window !== "undefined") {
					window.dispatchEvent(new CustomEvent("alphamate-unlock-live-audio"));
					window.setTimeout(() => {
						if (!entry.cancelled && activeSubsRef.current.get(userId) === entry) window.dispatchEvent(new CustomEvent("alphamate-unlock-live-audio"));
					}, 600);
				}
			}).catch((err) => {
				if (entry.cancelled || activeSubsRef.current.get(userId) !== entry) return;
				console.warn(`[MultiGuestRTC] Failed to subscribe to guest ${guest.displayName}:`, err);
				entry.retryCount += 1;
				entry.lastState = "reconnecting";
				setConnectionStatesByUserId((prev) => ({
					...prev,
					[userId]: "reconnecting"
				}));
				if (entry.retryCount % 2 === 1) requestFreshGuestSync();
				const delayMs = Math.min(5500, 900 * Math.min(entry.retryCount, 6));
				entry.retryTimer = setTimeout(() => {
					entry.retryTimer = null;
					if (entry.cancelled || activeSubsRef.current.get(userId) !== entry) return;
					const freshGuest = latestGuestsByUserIdRef.current.get(userId) || guest;
					startGuestSubscribe(freshGuest, entry);
				}, delayMs);
			});
		};
		startGuestSubscribeRef.current = startGuestSubscribe;
		desiredByUserId.forEach(({ guest, sessionKey }, userId) => {
			if (activeSubsRef.current.get(userId)) {
				if (guest.isMicOn && !guest.hostMicLocked) {
					liveRtcRouter.setViewerAudioMuted(guest.publishStreamId, false);
					liveRtcRouter.resumeViewerAudio(guest.publishStreamId);
				}
				return;
			}
			const entry = {
				publishStreamId: guest.publishStreamId,
				sessionKey,
				userId,
				cancelled: false,
				retryTimer: null,
				stuckTimer: null,
				retryCount: 0,
				lastState: "connecting"
			};
			activeSubsRef.current.set(userId, entry);
			startGuestSubscribe(guest, entry);
		});
	}, [
		enabled,
		guests,
		currentUserId
	]);
	(0, import_react.useEffect)(() => {
		if (!enabled) return;
		const healUnhealthyGuests = () => {
			let hadUnhealthy = false;
			activeSubsRef.current.forEach((entry, userId) => {
				if (entry.cancelled) return;
				if (entry.lastState !== "connected") {
					hadUnhealthy = true;
					clearEntryTimers(entry);
					entry.retryCount = 0;
					const freshGuest = latestGuestsByUserIdRef.current.get(userId);
					if (freshGuest && startGuestSubscribeRef.current) startGuestSubscribeRef.current(freshGuest, entry);
				} else {
					const freshGuest = latestGuestsByUserIdRef.current.get(userId);
					if (freshGuest && freshGuest.isMicOn && !freshGuest.hostMicLocked) {
						liveRtcRouter.setViewerAudioMuted(entry.publishStreamId, false);
						liveRtcRouter.resumeViewerAudio(entry.publishStreamId, false);
					}
				}
			});
			if (hadUnhealthy) requestFreshGuestSync();
		};
		const handleOnline = () => healUnhealthyGuests();
		const unsubWsConn = realtimeSocket.onConnectionChange((status) => {
			if (status === "connected") healUnhealthyGuests();
		});
		window.addEventListener("online", handleOnline);
		return () => {
			window.removeEventListener("online", handleOnline);
			unsubWsConn();
		};
	}, [enabled]);
	(0, import_react.useEffect)(() => {
		return () => {
			const entries = Array.from(activeSubsRef.current.values());
			activeSubsRef.current.clear();
			latestGuestsByUserIdRef.current.clear();
			entries.forEach((entry) => {
				entry.cancelled = true;
				clearEntryTimers(entry);
				liveRtcRouter.unsubscribeFromRemoteBroadcast(entry.publishStreamId).catch(() => {});
			});
		};
	}, []);
	return {
		remoteStreamsByUserId,
		connectionStatesByUserId,
		trackTick
	};
}
// src/components/live/SoloLiveGuestStage.tsx
function formatCompactCoins(val) {
	const n = Math.max(0, Math.floor(Number(val || 0)));
	if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
	if (n >= 1e4) return `${(n / 1e3).toFixed(1)}K`;
	return n.toLocaleString();
}
/**
* Persistent, layout-independent remote audio channel for a seated Multi-Guest.
* Mounted at the top level of SoloLiveGuestStage (strictly keyed by guest.userId)
* so adding/removing other guests or toggling Spotlight NEVER unmounts or pauses
* a participant's voice stream on Android/iOS WebView.
*/
var RemoteGuestAudioChannel = import_react.memo(({ publishStreamId, rtcEngine, mediaStream, isMicOn, hostMicLocked, isRoomAudioMuted, trackTick, onGuestAudioAutoplayBlocked }) => {
	const audioRef = (0, import_react.useRef)(null);
	const shouldHearGuest = isMicOn && !hostMicLocked && !isRoomAudioMuted;
	(0, import_react.useEffect)(() => {
		const audioEl = audioRef.current;
		if (!audioEl || !publishStreamId) return;
		if (liveRtcRouter.isStreamAudioManagedByEngine(publishStreamId) || rtcEngine === "agora") {
			audioEl.muted = true;
			audioEl.pause();
			if (audioEl.srcObject) {
				audioEl.srcObject = null;
				audioEl.dataset.attachedAudioSig = "";
			}
			liveRtcRouter.setViewerAudioMuted(publishStreamId, !shouldHearGuest);
			if (shouldHearGuest) liveRtcRouter.resumeViewerAudio(publishStreamId);
			const onUnlockAgora = (ev) => {
				if (!shouldHearGuest) return;
				const forceRestart = Boolean(ev?.detail?.forceRestart);
				liveRtcRouter.setViewerAudioMuted(publishStreamId, false);
				liveRtcRouter.resumeViewerAudio(publishStreamId, forceRestart);
			};
			const agoraWatchdog = window.setInterval(() => {
				if (!shouldHearGuest) return;
				if (liveRtcRouter.isStreamAudioManagedByEngine(publishStreamId)) {
					liveRtcRouter.setViewerAudioMuted(publishStreamId, false);
					liveRtcRouter.resumeViewerAudio(publishStreamId, false);
				}
			}, 2500);
			window.addEventListener("alphamate-unlock-live-audio", onUnlockAgora);
			window.addEventListener("pointerdown", onUnlockAgora, { passive: true });
			window.addEventListener("touchstart", onUnlockAgora, { passive: true });
			window.addEventListener("click", onUnlockAgora, { passive: true });
			return () => {
				window.clearInterval(agoraWatchdog);
				window.removeEventListener("alphamate-unlock-live-audio", onUnlockAgora);
				window.removeEventListener("pointerdown", onUnlockAgora);
				window.removeEventListener("touchstart", onUnlockAgora);
				window.removeEventListener("click", onUnlockAgora);
			};
		}
		if (!shouldHearGuest || !mediaStream) {
			audioEl.muted = true;
			audioEl.volume = 0;
			if (!mediaStream) {
				audioEl.pause();
				audioEl.srcObject = null;
				audioEl.dataset.attachedAudioSig = "";
			}
			return;
		}
		const syncAudioTracks = (forceRebind = false) => {
			const liveAudioTracks = mediaStream.getAudioTracks().filter((t) => t.readyState === "live");
			liveAudioTracks.forEach((t) => {
				t.enabled = true;
			});
			const audioSig = liveAudioTracks.map((t) => t.id).join(",");
			const prevSig = audioEl.dataset.attachedAudioSig || "";
			if (liveAudioTracks.length > 0 && (forceRebind || prevSig !== audioSig || !audioEl.srcObject)) {
				audioEl.srcObject = new MediaStream(liveAudioTracks);
				audioEl.dataset.attachedAudioSig = audioSig;
			}
			audioEl.autoplay = true;
			audioEl.muted = false;
			audioEl.volume = 1;
			return liveAudioTracks.length > 0;
		};
		const attemptPlay = (forceRebind = false) => {
			if (!shouldHearGuest) return;
			if (!syncAudioTracks(forceRebind)) return;
			audioEl.muted = false;
			audioEl.volume = 1;
			const p = audioEl.play();
			if (p && typeof p.catch === "function") p.catch(() => {
				onGuestAudioAutoplayBlocked?.();
			});
		};
		const onAddTrack = () => {
			syncAudioTracks();
			attemptPlay();
		};
		const onUnlockGesture = (ev) => {
			if (!shouldHearGuest) return;
			const forceRestart = Boolean(ev?.detail?.forceRestart);
			if (forceRestart || audioEl.paused || audioEl.muted || !audioEl.srcObject) attemptPlay(forceRestart);
		};
		const handleTrackUnmute = () => attemptPlay();
		syncAudioTracks();
		const tracks = mediaStream.getAudioTracks();
		tracks.forEach((t) => t.addEventListener("unmute", handleTrackUnmute));
		mediaStream.addEventListener("addtrack", onAddTrack);
		audioEl.addEventListener("canplay", handleTrackUnmute);
		window.addEventListener("alphamate-unlock-live-audio", onUnlockGesture);
		window.addEventListener("pointerdown", onUnlockGesture, { passive: true });
		window.addEventListener("touchstart", onUnlockGesture, { passive: true });
		window.addEventListener("click", onUnlockGesture, { passive: true });
		attemptPlay();
		const watchdog = window.setInterval(() => {
			if (shouldHearGuest && audioEl.isConnected && (audioEl.paused || audioEl.muted || !audioEl.srcObject)) attemptPlay();
		}, 2500);
		return () => {
			window.clearInterval(watchdog);
			mediaStream.removeEventListener("addtrack", onAddTrack);
			tracks.forEach((t) => t.removeEventListener("unmute", handleTrackUnmute));
			audioEl.removeEventListener("canplay", handleTrackUnmute);
			window.removeEventListener("alphamate-unlock-live-audio", onUnlockGesture);
			window.removeEventListener("pointerdown", onUnlockGesture);
			window.removeEventListener("touchstart", onUnlockGesture);
			window.removeEventListener("click", onUnlockGesture);
		};
	}, [
		publishStreamId,
		rtcEngine,
		mediaStream,
		shouldHearGuest,
		trackTick,
		onGuestAudioAutoplayBlocked
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			const audioEl = audioRef.current;
			if (audioEl) {
				audioEl.pause();
				audioEl.srcObject = null;
				audioEl.dataset.attachedAudioSig = "";
			}
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
		ref: audioRef,
		autoPlay: true,
		playsInline: true,
		preload: "auto",
		className: "fixed w-px h-px opacity-0 pointer-events-none",
		"aria-hidden": "true"
	});
});
RemoteGuestAudioChannel.displayName = "RemoteGuestAudioChannel";
var ParticipantVideoTile = import_react.memo(({ tile, variant, trackTick, isCurrentUserHost, onTapGift, onTapTile, onHostRemoveSpotlight }) => {
	const videoRef = (0, import_react.useRef)(null);
	const [videoFrameReady, setVideoFrameReady] = (0, import_react.useState)(false);
	const hasLiveVideoTrack = Boolean(tile.mediaStream && tile.mediaStream.getVideoTracks().some((t) => t.readyState === "live" && t.enabled !== false));
	const wantVideo = tile.isVideoOn && !tile.hostCameraLocked && Boolean(tile.mediaStream) && hasLiveVideoTrack;
	(0, import_react.useEffect)(() => {
		if (!wantVideo) setVideoFrameReady(false);
	}, [wantVideo]);
	(0, import_react.useEffect)(() => {
		const videoEl = videoRef.current;
		if (!videoEl) return;
		if (tile.mediaStream && wantVideo) {
			const liveVideoTracks = tile.mediaStream.getVideoTracks().filter((t) => t.readyState === "live" && t.enabled !== false);
			const videoSig = liveVideoTracks.map((t) => t.id).join(",");
			const prevSig = videoEl.dataset.attachedVideoSig || "";
			if (liveVideoTracks.length > 0 && (prevSig !== videoSig || !videoEl.srcObject)) {
				setVideoFrameReady(false);
				videoEl.srcObject = tile.isLocalSelf ? tile.mediaStream : new MediaStream(liveVideoTracks);
				videoEl.dataset.attachedVideoSig = videoSig;
				liveVideoTracks.forEach((track) => {
					track.onunmute = () => {
						if (videoEl.isConnected && videoEl.paused) videoEl.play().catch(() => {});
					};
				});
			}
			videoEl.muted = true;
			if (videoEl.readyState >= 2 && videoEl.videoWidth > 0) setVideoFrameReady(true);
			if (videoEl.paused || videoEl.readyState < 2) {
				const p = videoEl.play();
				if (p && typeof p.catch === "function") p.catch(() => {});
			}
		} else {
			videoEl.srcObject = null;
			videoEl.dataset.attachedVideoSig = "";
			setVideoFrameReady(false);
		}
	}, [
		tile.mediaStream,
		tile.isLocalSelf,
		wantVideo,
		trackTick
	]);
	const isCompact = variant === "compact";
	const isMain = variant === "main";
	const safeAvatar = getHdImageUrl(safeImageSrc(tile.avatar, DEFAULT_AVATAR_URL), DEFAULT_AVATAR_URL);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		onClick: onTapTile,
		className: `relative w-full h-full overflow-hidden rounded-xl bg-[#140A29] select-none cursor-pointer group ${tile.isSpotlight ? "ring-2 ring-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.35)]" : tile.isHost ? "ring-1 ring-[#EC4899]/60 shadow-[0_0_12px_rgba(236,72,153,0.2)]" : tile.isLocalSelf ? "ring-1 ring-cyan-400/70" : "ring-1 ring-white/15"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				ref: videoRef,
				autoPlay: true,
				playsInline: true,
				muted: true,
				onLoadedData: () => setVideoFrameReady(true),
				onPlaying: () => setVideoFrameReady(true),
				className: `w-full h-full object-cover ${tile.isMirrored ? "scale-x-[-1]" : ""} ${wantVideo && videoFrameReady ? "opacity-100" : "opacity-0 pointer-events-none"}`,
				style: tile.videoFilterStyle
			}),
			(!wantVideo || !videoFrameReady) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-[2] w-full h-full bg-[#120826] overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: safeAvatar,
						alt: tile.displayName,
						referrerPolicy: "no-referrer",
						onError: (e) => {
							const img = e.currentTarget;
							if (img.dataset.fallbackApplied === "1") return;
							img.dataset.fallbackApplied = "1";
							img.src = "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png";
						},
						className: "w-full h-full object-cover object-center select-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-black/25 pointer-events-none" }),
					(!tile.isVideoOn || tile.hostCameraLocked) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 flex items-center justify-center pointer-events-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-black/65 border border-white/15 text-[8.5px] font-bold text-white shadow-md",
							children: tile.hostCameraLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isCompact ? "Cam Lock" : "Camera Locked" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoOff, { className: "w-2.5 h-2.5 text-rose-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isCompact ? "Cam Off" : "Camera Off" })] })
						})
					}),
					tile.isVideoOn && !tile.hostCameraLocked && !hasLiveVideoTrack && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 flex items-center justify-center pointer-events-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-2 py-0.5 rounded-full bg-black/60 text-[8.5px] font-semibold text-purple-100 animate-pulse",
							children: tile.connectionState === "failed" || tile.connectionState === "reconnecting" || tile.connectionState === "disconnected" ? "Reconnecting…" : "Connecting…"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-black/70 to-transparent pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/85 via-black/45 to-transparent pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute top-1 left-1 right-1 z-20 flex items-start justify-between gap-1 pointer-events-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 min-w-0 flex-wrap",
					children: [tile.isHost ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "px-1.5 py-0.5 rounded-md bg-gradient-to-r from-amber-500 to-pink-500 text-black text-[8px] font-black flex items-center gap-0.5 shadow",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-2.5 h-2.5 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HOST" })]
					}) : tile.isSpotlight ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "px-1.5 py-0.5 rounded-md bg-gradient-to-r from-amber-400 to-orange-500 text-black text-[8px] font-black flex items-center gap-0.5 shadow",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-2.5 h-2.5 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "SPOTLIGHT" })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "px-1 py-0.5 rounded bg-black/55 border border-white/15 text-[7.5px] font-black text-zinc-200",
						children: ["#", typeof tile.slotIndex === "number" ? tile.slotIndex + 1 : 1]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: `px-1.5 py-0.5 rounded-full bg-black/65 border border-amber-400/35 text-amber-300 font-black tabular-nums flex items-center gap-0.5 ${isCompact ? "text-[7.5px]" : "text-[9px]"}`,
						title: "Gift coins received in this live",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🪙" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatCompactCoins(tile.giftCoinsReceived) })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 shrink-0 pointer-events-auto",
					children: [
						isCurrentUserHost && tile.isSpotlight && onHostRemoveSpotlight && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: (e) => {
								e.stopPropagation();
								onHostRemoveSpotlight();
							},
							title: "Remove Spotlight (return to Guest Grid)",
							className: "px-1.5 py-0.5 rounded-md bg-amber-500/90 hover:bg-amber-400 text-black text-[8px] font-black cursor-pointer shadow",
							children: "Grid"
						}),
						tile.connectionState === "failed" && !tile.isLocalSelf && !tile.isHost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-4 h-4 rounded-full bg-rose-600/90 text-white flex items-center justify-center",
							title: "Guest connection unstable",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-2.5 h-2.5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `rounded-full flex items-center justify-center border ${isCompact ? "w-4 h-4" : "w-5 h-5"} ${tile.hostMicLocked ? "bg-rose-600/95 border-rose-300 text-white" : !tile.isMicOn ? "bg-black/75 border-rose-500/50 text-rose-400" : "bg-emerald-500/85 border-emerald-200/60 text-black"}`,
							title: tile.hostMicLocked ? "Microphone Locked by Host" : tile.isMicOn ? "Microphone Live" : "Microphone Muted",
							children: tile.hostMicLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: isCompact ? "w-2 h-2" : "w-2.5 h-2.5" }) : tile.isMicOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: isCompact ? "w-2 h-2" : "w-2.5 h-2.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: isCompact ? "w-2 h-2" : "w-2.5 h-2.5" })
						}),
						isCurrentUserHost && !tile.isHost && !isCompact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-5 h-5 rounded-full bg-black/65 border border-purple-400/50 text-purple-200 flex items-center justify-center",
							title: "Tap to manage Guest",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-2.5 h-2.5" })
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-x-1 bottom-1 z-20 flex items-end justify-between gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1 pointer-events-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `font-extrabold text-white truncate drop-shadow ${isCompact ? "text-[8.5px] leading-tight" : "text-[10.5px] leading-tight"}`,
								children: tile.displayName
							}), tile.isLocalSelf && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[7px] font-black px-1 rounded bg-cyan-500/80 text-black shrink-0",
								children: "YOU"
							})]
						}),
						!isCompact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 mt-0.5 flex-wrap",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
									level: tile.level,
									size: "xs"
								}),
								tile.vipTier > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-1 py-[1px] rounded bg-purple-600/80 border border-purple-300/40 text-[7px] font-black text-white",
									children: ["VIP ", tile.vipTier]
								}),
								isMain && tile.uniqueId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[8px] font-mono text-zinc-300/90 truncate max-w-[90px]",
									children: ["ID:", tile.uniqueId]
								})
							]
						}),
						isCompact && (tile.vipTier > 0 || tile.level > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 mt-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[7px] font-black px-1 rounded bg-purple-900/85 text-purple-200 border border-purple-400/30",
								children: ["Lv.", tile.level]
							}), tile.vipTier > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[7px] font-black px-1 rounded bg-amber-500/80 text-black",
								children: ["V", tile.vipTier]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: (e) => {
						e.stopPropagation();
						onTapGift();
					},
					title: `Send Gift to ${tile.displayName}`,
					"aria-label": `Send Gift to ${tile.displayName}`,
					className: `shrink-0 rounded-full bg-gradient-to-tr from-[#7928CA] via-[#EC4899] to-amber-400 text-white flex items-center justify-center shadow-md border border-white/25 hover:brightness-110 active:scale-90 transition-transform cursor-pointer ${isCompact ? "w-5 h-5" : "w-6 h-6"}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: isCompact ? "w-2.5 h-2.5" : "w-3 h-3" })
				})]
			})
		]
	});
});
/**
* Dynamic 1-to-9 Participant Solo Live Guest Stage.
* Strictly renders inside the upper 43% (`h-[43vh]`) area below the top header so comments
* and Host/Guest bottom action bars have generous breathing room and are NEVER overlapped.
*
* Layouts:
* - Layout A (1 Host + 1 Guest = 2): 50/50 side-by-side 1v1 split
* - Layout B (1 Host + 2 Guests = 3): Prominent Main section + 2 stacked balanced Guest sections
* - Layout C (1 Host + 3 Guests = 4): Clean 2x2 equal grid
* - Layout D (1 Host + 4..8 Guests = 5..9): Prominent Main section + 8-slot (4x2) compact Guest Grid with empty slot placeholders
*/
var SoloLiveGuestStage = ({ hostUser, hostVideoStream, hostIsVideoOn, hostIsMicOn, hostIsMirrored, hostVideoFilterStyle, hostGiftCoinsReceived, guests, currentUserId, isCurrentUserHost, myLocalGuestStream, myLocalGuestFacing, remoteGuestStreamsByUserId, remoteGuestConnStates, trackTick, isRoomAudioMuted, onTapGiftParticipant, onTapParticipantProfile, onHostManageGuest, onHostRemoveSpotlight, onHostTapEmptySlot, onGuestAudioAutoplayBlocked }) => {
	const hostTile = {
		id: hostUser.id,
		uniqueId: hostUser.uniqueId || hostUser.id,
		displayName: hostUser.displayName || "Host",
		avatar: hostUser.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
		level: Math.max(0, Number(hostUser.level ?? 1)),
		vipTier: Math.max(0, Number(hostUser.vipTier ?? 0)),
		isHost: true,
		isLocalSelf: isCurrentUserHost,
		isSpotlight: false,
		isSpotlightRequested: false,
		mediaStream: hostVideoStream,
		isVideoOn: hostIsVideoOn,
		isMicOn: hostIsMicOn,
		hostMicLocked: false,
		hostCameraLocked: false,
		giftCoinsReceived: hostGiftCoinsReceived,
		isMirrored: hostIsMirrored,
		videoFilterStyle: hostVideoFilterStyle
	};
	const guestTiles = guests.map((g) => {
		const isSelf = Boolean(currentUserId && g.userId === currentUserId);
		const stream = isSelf ? myLocalGuestStream : remoteGuestStreamsByUserId[g.userId] || null;
		return {
			id: g.userId,
			uniqueId: g.uniqueId || g.userId,
			displayName: g.displayName || "Guest",
			avatar: g.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
			level: Math.max(0, Number(g.level ?? 1)),
			vipTier: Math.max(0, Number(g.vipTier ?? 0)),
			isHost: false,
			isLocalSelf: isSelf,
			isSpotlight: g.spotlightStatus === "active",
			isSpotlightRequested: g.spotlightStatus === "requested",
			slotIndex: g.slotIndex,
			guestSeat: g,
			mediaStream: stream,
			isVideoOn: g.isVideoOn && !g.hostCameraLocked,
			isMicOn: g.isMicOn && !g.hostMicLocked,
			hostMicLocked: g.hostMicLocked,
			hostCameraLocked: g.hostCameraLocked,
			giftCoinsReceived: g.giftCoinsReceived,
			isMirrored: isSelf && myLocalGuestFacing === "user",
			connectionState: isSelf ? "connected" : remoteGuestConnStates[g.userId]
		};
	});
	const spotlightTile = guestTiles.find((t) => t.isSpotlight) || null;
	const mainTile = spotlightTile || hostTile;
	const secondaryTiles = spotlightTile ? [hostTile, ...guestTiles.filter((t) => t.id !== spotlightTile.id)] : guestTiles;
	const guestCount = guestTiles.length;
	const handleTileTap = (tile) => {
		if (isCurrentUserHost && tile.guestSeat) {
			onHostManageGuest(tile.guestSeat);
			return;
		}
		onTapParticipantProfile({
			id: tile.id,
			displayName: tile.displayName,
			avatar: tile.avatar,
			uniqueId: tile.uniqueId,
			level: tile.level,
			vipTier: tile.vipTier,
			isHost: tile.isHost
		});
	};
	const handleGiftTap = (tile) => {
		onTapGiftParticipant({
			id: tile.id,
			displayName: tile.displayName,
			avatar: tile.avatar,
			uniqueId: tile.uniqueId,
			level: tile.level,
			vipTier: tile.vipTier,
			isHost: tile.isHost
		});
	};
	const guestBySlotIndex = /* @__PURE__ */ new Map();
	if (guestCount >= 4) {
		if (spotlightTile) guestTiles.forEach((gt) => {
			if (gt.id === spotlightTile.id && typeof gt.slotIndex === "number") guestBySlotIndex.set(gt.slotIndex, hostTile);
			else if (typeof gt.slotIndex === "number") guestBySlotIndex.set(gt.slotIndex, gt);
		});
		else guestTiles.forEach((gt) => {
			if (typeof gt.slotIndex === "number") guestBySlotIndex.set(gt.slotIndex, gt);
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full h-full px-1.5 pt-1 pb-1 flex flex-col gap-1.5 bg-[#090414]/90",
		children: [
			guestTiles.filter((t) => !t.isLocalSelf && Boolean(t.guestSeat?.publishStreamId)).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RemoteGuestAudioChannel, {
				publishStreamId: t.guestSeat.publishStreamId,
				rtcEngine: t.guestSeat?.rtcEngine || (t.guestSeat?.agoraChannelName || t.guestSeat?.sfuSessionId?.startsWith("agora:") ? "agora" : void 0),
				mediaStream: t.mediaStream,
				isMicOn: t.isMicOn,
				hostMicLocked: t.hostMicLocked,
				isRoomAudioMuted,
				trackTick,
				onGuestAudioAutoplayBlocked
			}, t.id)),
			guestCount === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-1.5 w-full h-full",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticipantVideoTile, {
					tile: mainTile,
					variant: "split",
					trackTick,
					isRoomAudioMuted,
					isCurrentUserHost,
					onTapGift: () => handleGiftTap(mainTile),
					onTapTile: () => handleTileTap(mainTile),
					onHostRemoveSpotlight: mainTile.guestSeat ? () => onHostRemoveSpotlight(mainTile.guestSeat) : void 0,
					onGuestAudioAutoplayBlocked
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticipantVideoTile, {
					tile: secondaryTiles[0],
					variant: "split",
					trackTick,
					isRoomAudioMuted,
					isCurrentUserHost,
					onTapGift: () => handleGiftTap(secondaryTiles[0]),
					onTapTile: () => handleTileTap(secondaryTiles[0]),
					onGuestAudioAutoplayBlocked
				})]
			}),
			guestCount === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-12 gap-1.5 w-full h-full",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-span-7 h-full min-h-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticipantVideoTile, {
						tile: mainTile,
						variant: "main",
						trackTick,
						isRoomAudioMuted,
						isCurrentUserHost,
						onTapGift: () => handleGiftTap(mainTile),
						onTapTile: () => handleTileTap(mainTile),
						onHostRemoveSpotlight: mainTile.guestSeat ? () => onHostRemoveSpotlight(mainTile.guestSeat) : void 0,
						onGuestAudioAutoplayBlocked
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-span-5 h-full min-h-0 grid grid-rows-2 gap-1.5",
					children: secondaryTiles.slice(0, 2).map((tile) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-h-0 h-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticipantVideoTile, {
							tile,
							variant: "grid",
							trackTick,
							isRoomAudioMuted,
							isCurrentUserHost,
							onTapGift: () => handleGiftTap(tile),
							onTapTile: () => handleTileTap(tile),
							onGuestAudioAutoplayBlocked
						})
					}, tile.id))
				})]
			}),
			guestCount === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 grid-rows-2 gap-1.5 w-full h-full",
				children: [mainTile, ...secondaryTiles.slice(0, 3)].map((tile) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-h-0 h-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticipantVideoTile, {
						tile,
						variant: "grid",
						trackTick,
						isRoomAudioMuted,
						isCurrentUserHost,
						onTapGift: () => handleGiftTap(tile),
						onTapTile: () => handleTileTap(tile),
						onHostRemoveSpotlight: tile.isSpotlight && tile.guestSeat ? () => onHostRemoveSpotlight(tile.guestSeat) : void 0,
						onGuestAudioAutoplayBlocked
					})
				}, tile.id))
			}),
			guestCount >= 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-1.5 w-full h-full min-h-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-[48%] w-full min-h-0 shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticipantVideoTile, {
						tile: mainTile,
						variant: "main",
						trackTick,
						isRoomAudioMuted,
						isCurrentUserHost,
						onTapGift: () => handleGiftTap(mainTile),
						onTapTile: () => handleTileTap(mainTile),
						onHostRemoveSpotlight: mainTile.guestSeat ? () => onHostRemoveSpotlight(mainTile.guestSeat) : void 0,
						onGuestAudioAutoplayBlocked
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 min-h-0 grid grid-cols-4 grid-rows-2 gap-1",
					children: Array.from({ length: 8 }, (_, slotIdx) => {
						const occupiedTile = guestBySlotIndex.get(slotIdx);
						if (occupiedTile) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "min-h-0 h-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticipantVideoTile, {
								tile: occupiedTile,
								variant: "compact",
								trackTick,
								isRoomAudioMuted,
								isCurrentUserHost,
								onTapGift: () => handleGiftTap(occupiedTile),
								onTapTile: () => handleTileTap(occupiedTile),
								onGuestAudioAutoplayBlocked
							})
						}, `slot-${slotIdx}-${occupiedTile.id}`);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: !isCurrentUserHost,
							onClick: () => isCurrentUserHost && onHostTapEmptySlot(slotIdx),
							className: `w-full h-full rounded-xl border border-dashed flex flex-col items-center justify-center gap-0.5 transition-all ${isCurrentUserHost ? "border-purple-400/40 bg-[#1A0E34]/80 hover:bg-[#26144D] hover:border-pink-400/60 cursor-pointer active:scale-95" : "border-white/10 bg-[#120926]/65 cursor-default"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `w-6 h-6 rounded-full flex items-center justify-center ${isCurrentUserHost ? "bg-gradient-to-tr from-[#7928CA]/40 to-[#EC4899]/40 text-pink-300 border border-pink-400/30" : "bg-white/5 text-zinc-500"}`,
								children: isCurrentUserHost ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3 h-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[7.5px] font-bold text-zinc-400",
								children: isCurrentUserHost ? `Invite #${slotIdx + 1}` : `Slot ${slotIdx + 1}`
							})]
						}, `empty-slot-${slotIdx}`);
					})
				})]
			})
		]
	});
};
// src/components/live/SoloLiveGuestModals.tsx
var LOCAL_INVITE_COUNTDOWN_SECS = 45;
var ViewerIncomingGuestInvitePopup = ({ invite, accepting, errorMessage, onAccept, onReject, onExpire }) => {
	const [secondsLeft, setSecondsLeft] = (0, import_react.useState)(LOCAL_INVITE_COUNTDOWN_SECS);
	const inviteRef = import_react.useRef(invite);
	inviteRef.current = invite;
	const onExpireRef = import_react.useRef(onExpire);
	onExpireRef.current = onExpire;
	const activeInviteId = invite && invite.status === "pending" ? invite.inviteId : "";
	(0, import_react.useEffect)(() => {
		if (!activeInviteId) {
			setSecondsLeft(0);
			return;
		}
		const startedAt = Date.now();
		setSecondsLeft(LOCAL_INVITE_COUNTDOWN_SECS);
		const timer = window.setInterval(() => {
			const elapsedSec = Math.floor((Date.now() - startedAt) / 1e3);
			const remaining = Math.max(0, LOCAL_INVITE_COUNTDOWN_SECS - elapsedSec);
			setSecondsLeft(remaining);
			if (remaining <= 0) {
				window.clearInterval(timer);
				if (inviteRef.current && inviteRef.current.inviteId === activeInviteId) onExpireRef.current(inviteRef.current);
			}
		}, 500);
		return () => window.clearInterval(timer);
	}, [activeInviteId]);
	if (!invite || invite.status !== "pending" || secondsLeft <= 0) return null;
	const progressPct = Math.max(0, Math.min(100, secondsLeft / LOCAL_INVITE_COUNTDOWN_SECS * 100));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed top-14 inset-x-3 z-[90] flex justify-center pointer-events-none animate-in fade-in slide-in-from-top-4 duration-200",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pointer-events-auto w-full max-w-sm rounded-2xl bg-gradient-to-b from-[#231047]/98 to-[#130829]/98 backdrop-blur-xl border border-pink-400/65 shadow-[0_12px_40px_rgba(236,72,153,0.45)] overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-1 w-full bg-white/10 overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full bg-gradient-to-r from-[#7928CA] via-[#EC4899] to-cyan-400 transition-all duration-500",
					style: { width: `${progressPct}%` }
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 mb-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pink-500/25 border border-pink-400/45 text-pink-100 text-[10px] font-black tracking-wide",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-3 h-3 text-pink-300 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GUEST VIDEO INVITATION" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "px-2 py-0.5 rounded-full bg-black/50 border border-amber-400/40 text-amber-300 text-[10px] font-black tabular-nums",
							children: [secondsLeft, "s"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 rounded-full p-[2px] bg-gradient-to-tr from-amber-400 via-pink-500 to-cyan-400 shadow",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: safeImageSrc(invite.hostAvatar, DEFAULT_AVATAR_URL),
									alt: invite.hostName,
									referrerPolicy: "no-referrer",
									onError: (e) => {
										const img = e.currentTarget;
										if (img.dataset.fallbackApplied === "1") return;
										img.dataset.fallbackApplied = "1";
										img.src = DEFAULT_AVATAR_URL;
									},
									className: "w-full h-full rounded-full object-cover bg-[#120826]"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute -bottom-0.5 -right-0.5 w-4.5 h-4.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-black flex items-center justify-center border border-[#120826] shadow",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-2.5 h-2.5 fill-current" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-[13px] font-black text-white leading-tight truncate",
									children: [invite.hostName, " invited you!"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-purple-100/90 leading-snug mt-0.5",
									children: "Accept to join the Host on live video stage, or reject to stay in audience."
								}),
								(invite.hostUniqueId || invite.roomTitle) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[9.5px] text-zinc-400 truncate mt-0.5",
									children: [
										invite.roomTitle ? `Live: ${invite.roomTitle}` : "",
										invite.roomTitle && invite.hostUniqueId ? " • " : "",
										invite.hostUniqueId ? `ID: ${invite.hostUniqueId}` : ""
									]
								})
							]
						})]
					}),
					errorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2.5 px-2.5 py-1.5 rounded-xl bg-rose-500/20 border border-rose-400/45 text-[10.5px] font-bold text-rose-200 leading-snug",
						children: errorMessage
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: accepting,
							onClick: () => onReject(invite),
							className: "h-9.5 rounded-xl bg-white/10 hover:bg-rose-500/25 border border-white/15 text-zinc-100 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reject" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: accepting,
							onClick: () => onAccept(invite),
							className: "h-9.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 hover:brightness-110 active:scale-95 text-black font-black text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-600/35 cursor-pointer disabled:opacity-60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: accepting ? "Joining…" : "Accept & Join" })]
						})]
					})
				]
			})]
		})
	});
};
var GuestSpotlightRequestPopup = ({ isOpen, hostUser, responding, onAccept, onReject }) => {
	if (!isOpen) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[72] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm rounded-3xl bg-gradient-to-b from-[#271447] to-[#130829] border border-amber-400/50 shadow-[0_0_40px_rgba(251,191,36,0.3)] overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 w-full bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5 flex flex-col items-center text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-[10px] font-black tracking-wide mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "MAIN SCREEN SPOTLIGHT REQUEST" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: safeImageSrc(hostUser.avatar, DEFAULT_AVATAR_URL),
						alt: hostUser.displayName,
						referrerPolicy: "no-referrer",
						className: "w-16 h-16 rounded-full object-cover border-2 border-amber-400 shadow-lg mb-3"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "text-base font-black text-white",
						children: [hostUser.displayName, " wants to give you Spotlight!"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-zinc-300 leading-relaxed",
						children: "Accepting moves your video to the Main Screen while the Host and other Guests stay visible. The Host can return you to the Guest Grid anytime."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 grid grid-cols-2 gap-2.5 w-full",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: responding,
							onClick: onReject,
							className: "h-11 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-zinc-200 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Decline" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: responding,
							onClick: onAccept,
							className: "h-11 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 hover:brightness-110 active:scale-95 text-black font-black text-xs flex items-center justify-center gap-1.5 shadow-lg cursor-pointer disabled:opacity-60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: responding ? "Switching…" : "Accept Spotlight" })]
						})]
					})
				]
			})]
		})
	});
};
var HostGuestControlModal = ({ guest, isOpen, busyAction, onClose, onGiveSpotlight, onRemoveSpotlight, onToggleMicLock, onToggleCameraLock, onRemoveGuest, onSendGift, onOpenUserProfile }) => {
	if (!isOpen || !guest) return null;
	const isSpotlightActive = guest.spotlightStatus === "active";
	const isSpotlightPending = guest.spotlightStatus === "requested";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[65] bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-150",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-sm rounded-t-3xl sm:rounded-3xl bg-[#140B28] border border-purple-500/35 shadow-2xl overflow-hidden pb-[max(1rem,var(--app-safe-bottom,0px))]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 w-full bg-gradient-to-r from-[#7928CA] via-[#EC4899] to-amber-400" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 flex items-center justify-between border-b border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs font-black tracking-wide text-white",
							children: ["HOST GUEST CONTROLS • SLOT #", guest.slotIndex + 1]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "w-7 h-7 rounded-full bg-white/10 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: safeImageSrc(guest.avatar, DEFAULT_AVATAR_URL),
								alt: guest.displayName,
								referrerPolicy: "no-referrer",
								className: "w-12 h-12 rounded-full object-cover border-2 border-purple-400/50 shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-sm font-black text-white truncate",
										children: guest.displayName
									}), isSpotlightActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-1.5 py-0.5 rounded bg-amber-400 text-black text-[8.5px] font-black",
										children: "SPOTLIGHT"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 mt-1 flex-wrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
											level: guest.level || 1,
											size: "xs"
										}),
										(guest.vipTier || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-1.5 py-0.5 rounded bg-purple-600/50 text-purple-200 text-[9px] font-bold",
											children: ["VIP ", guest.vipTier]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-1.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-[9.5px] font-black tabular-nums",
											children: ["🪙 ", guest.giftCoinsReceived.toLocaleString()]
										})
									]
								})]
							})]
						}),
						isSpotlightActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: busyAction !== null,
							onClick: () => onRemoveSpotlight(guest),
							className: "w-full h-11 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-200 font-bold text-xs flex items-center justify-between px-3.5 cursor-pointer disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Remove Spotlight (Move to Guest Grid)" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-black text-amber-300",
								children: "Active"
							})]
						}) : isSpotlightPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: busyAction !== null,
							onClick: () => onRemoveSpotlight(guest),
							className: "w-full h-11 rounded-xl bg-amber-950/60 hover:bg-amber-900/60 border border-amber-400/40 text-amber-200 font-bold text-xs flex items-center justify-between px-3.5 cursor-pointer disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-amber-400 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Spotlight Requested — Tap to Cancel" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-amber-300",
								children: "Pending"
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: busyAction !== null,
							onClick: () => onGiveSpotlight(guest),
							className: "w-full h-11 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 hover:brightness-110 text-black font-black text-xs flex items-center justify-between px-3.5 shadow-lg cursor-pointer disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Give Spotlight (Main Screen)" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[9.5px] font-black px-2 py-0.5 rounded-full bg-black/20",
								children: "Ask Guest"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: busyAction !== null,
								onClick: () => onToggleMicLock(guest),
								className: `p-3 rounded-xl border text-left transition-all cursor-pointer disabled:opacity-50 ${guest.hostMicLocked ? "bg-emerald-500/15 border-emerald-400/45 text-emerald-200 hover:bg-emerald-500/25" : "bg-rose-500/15 border-rose-400/45 text-rose-200 hover:bg-rose-500/25"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between mb-1",
										children: [guest.hostMicLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-4 h-4 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-4 h-4 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-black/40",
											children: guest.hostMicLocked ? "Locked" : guest.isMicOn ? "Live" : "Muted"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-extrabold text-white",
										children: guest.hostMicLocked ? "Unmute Guest" : "Mute Guest"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[9.5px] text-zinc-400 mt-0.5 leading-tight",
										children: guest.hostMicLocked ? "Unlock so guest can speak" : "Locks mic off until you unlock"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: busyAction !== null,
								onClick: () => onToggleCameraLock(guest),
								className: `p-3 rounded-xl border text-left transition-all cursor-pointer disabled:opacity-50 ${guest.hostCameraLocked ? "bg-emerald-500/15 border-emerald-400/45 text-emerald-200 hover:bg-emerald-500/25" : "bg-rose-500/15 border-rose-400/45 text-rose-200 hover:bg-rose-500/25"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between mb-1",
										children: [guest.hostCameraLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-4 h-4 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoOff, { className: "w-4 h-4 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-black/40",
											children: guest.hostCameraLocked ? "Locked" : guest.isVideoOn ? "On" : "Off"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-extrabold text-white",
										children: guest.hostCameraLocked ? "Enable Camera" : "Disable Camera"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[9.5px] text-zinc-400 mt-0.5 leading-tight",
										children: guest.hostCameraLocked ? "Allow guest camera again" : "Locks cam off (shows DP)"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									onClose();
									onSendGift(guest);
								},
								className: "h-10 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send Gift" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									onClose();
									onOpenUserProfile(guest);
								},
								className: "h-10 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5 text-cyan-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Profile / Mod" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: busyAction !== null,
							onClick: () => onRemoveGuest(guest),
							className: "w-full h-11 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/50 text-rose-200 font-black text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-4 h-4 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Remove Guest from Live Stage" })]
						})
					]
				})
			]
		})
	});
};
var HostMultiGuestPanelModal = ({ isOpen, targetSlotIndex, guests, invites, audienceViewers, hostId, onClose, onInviteViewer, onCancelInvite, onManageGuest, onToggleMicLock, onToggleCameraLock, onRemoveGuest }) => {
	const [activeTab, setActiveTab] = (0, import_react.useState)("invite");
	const [nowMs, setNowMs] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		setActiveTab(targetSlotIndex !== null || guests.length === 0 ? "invite" : "seated");
		const timer = window.setInterval(() => setNowMs(Date.now()), 1e3);
		return () => window.clearInterval(timer);
	}, [
		isOpen,
		targetSlotIndex,
		guests.length
	]);
	if (!isOpen) return null;
	const seatedIds = new Set(guests.map((g) => g.userId));
	const pendingInviteByUserId = /* @__PURE__ */ new Map();
	invites.forEach((inv) => {
		if (isInviteEffectivelyPending(inv, nowMs)) pendingInviteByUserId.set(inv.inviteeId, inv);
	});
	const recentNonPendingInvites = invites.filter((inv) => !isInviteEffectivelyPending(inv, nowMs) && nowMs - inv.updatedAtMs < 18e4).slice(0, 6);
	const stageFull = guests.length >= 8;
	const invitableViewers = audienceViewers.filter((v) => v.id && v.id !== hostId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[64] bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-150",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#130A26] border border-purple-500/35 shadow-2xl overflow-hidden max-h-[82vh] flex flex-col pb-[max(0.75rem,var(--app-safe-bottom,0px))]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 w-full bg-gradient-to-r from-[#7928CA] via-[#EC4899] to-cyan-400" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 flex items-center justify-between border-b border-white/10 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 text-pink-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-black text-white leading-tight",
							children: [
								"Guest Video Stage (",
								guests.length,
								"/",
								8,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-zinc-400",
							children: targetSlotIndex !== null ? `Inviting viewer to Slot #${targetSlotIndex + 1}` : "1 Host + up to 8 Video Guests simultaneously"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "w-7 h-7 rounded-full bg-white/10 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 pt-2.5 pb-1 grid grid-cols-2 gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setActiveTab("invite"),
						className: `h-9 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${activeTab === "invite" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow" : "bg-white/5 text-zinc-300 hover:bg-white/10"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Invite Viewers (",
							invitableViewers.length,
							")"
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setActiveTab("seated"),
						className: `h-9 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${activeTab === "seated" ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow" : "bg-white/5 text-zinc-300 hover:bg-white/10"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Active Guests (",
							guests.length,
							"/8)"
						] })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-4 overflow-y-auto space-y-3 flex-1",
					children: activeTab === "invite" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						pendingInviteByUserId.size > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] font-black uppercase tracking-wider text-amber-300",
								children: "Pending Invitations"
							}), Array.from(pendingInviteByUserId.values()).map((inv) => {
								const secs = Math.max(0, Math.ceil((inv.createdAtMs + 45e3 - nowMs) / 1e3));
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 p-2.5 rounded-xl bg-amber-500/10 border border-amber-400/30",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: safeImageSrc(inv.inviteeAvatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
											alt: inv.inviteeName || "Viewer",
											className: "w-8 h-8 rounded-full object-cover shrink-0"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-white truncate",
												children: inv.inviteeName || "Viewer"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[10px] text-amber-300 font-semibold tabular-nums",
												children: [
													"Waiting for response • ",
													secs,
													"s"
												]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onCancelInvite(inv.inviteeId),
										className: "px-2.5 py-1 rounded-lg bg-white/10 hover:bg-rose-600/30 text-[10px] font-bold text-zinc-200 cursor-pointer shrink-0",
										children: "Cancel"
									})]
								}, inv.inviteId);
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-black uppercase tracking-wider text-purple-300",
									children: "Live Viewers"
								}), stageFull && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-bold text-rose-400",
									children: "All 8 Guest slots full"
								})]
							}), invitableViewers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-8 text-center rounded-2xl bg-white/5 border border-white/10 px-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-8 h-8 text-zinc-500 mx-auto mb-2" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-zinc-300",
										children: "No viewers in audience yet"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10.5px] text-zinc-400 mt-1",
										children: "You can also tap any viewer's name, photo, or comment and select \"Invite as Guest\"."
									})
								]
							}) : invitableViewers.map((viewer) => {
								const isSeated = seatedIds.has(viewer.id);
								const pendingInv = pendingInviteByUserId.get(viewer.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: safeImageSrc(viewer.avatar, DEFAULT_AVATAR_URL),
											alt: viewer.displayName,
											referrerPolicy: "no-referrer",
											className: "w-9 h-9 rounded-full object-cover shrink-0 border border-white/15"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-white truncate",
												children: viewer.displayName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1 mt-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
													level: viewer.level || 1,
													size: "xs"
												}), (viewer.vipTier || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[8.5px] font-black text-purple-300",
													children: ["VIP ", viewer.vipTier]
												})]
											})]
										})]
									}), isSeated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 text-[10px] font-black shrink-0",
										children: "On Stage"
									}) : pendingInv ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/35 text-amber-300 text-[10px] font-black shrink-0",
										children: "Invited…"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: stageFull,
										onClick: () => onInviteViewer(viewer, targetSlotIndex ?? void 0),
										className: "px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] hover:brightness-110 active:scale-95 text-white text-[11px] font-black flex items-center gap-1 cursor-pointer shrink-0 disabled:opacity-40 disabled:cursor-not-allowed",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Invite" })]
									})]
								}, viewer.id);
							})]
						}),
						recentNonPendingInvites.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 pt-2 border-t border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] font-black uppercase tracking-wider text-zinc-400",
								children: "Recent Invitation Activity"
							}), recentNonPendingInvites.map((inv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-[11px] px-2.5 py-1.5 rounded-lg bg-black/30 border border-white/5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-zinc-300 truncate",
									children: inv.inviteeName || "Viewer"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `font-black capitalize ${inv.status === "accepted" ? "text-emerald-400" : inv.status === "rejected" ? "text-rose-400" : "text-zinc-400"}`,
									children: inv.status
								})]
							}, inv.inviteId))]
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2",
						children: guests.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-8 text-center rounded-2xl bg-white/5 border border-white/10 px-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-8 h-8 text-zinc-500 mx-auto mb-2" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-zinc-300",
									children: "No Guests on stage yet"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10.5px] text-zinc-400 mt-1",
									children: "Switch to Invite Viewers or tap any viewer comment to bring up to 8 Guests live!"
								})
							]
						}) : guests.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-2.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onManageGuest(g),
								className: "flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: safeImageSrc(g.avatar, DEFAULT_AVATAR_URL),
										alt: g.displayName,
										className: "w-10 h-10 rounded-full object-cover border border-purple-400/40"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "absolute -bottom-1 -right-1 px-1 rounded bg-purple-700 text-[8px] font-black text-white border border-[#130A26]",
										children: ["#", g.slotIndex + 1]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-black text-white truncate",
											children: g.displayName
										}), g.spotlightStatus === "active" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-1 rounded bg-amber-400 text-black text-[7.5px] font-black",
											children: "MAIN"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 text-[10px] text-amber-300 font-bold mt-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["🪙 ", g.giftCoinsReceived.toLocaleString()] }),
											g.hostMicLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-rose-400 flex items-center gap-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5" }), " Mic"]
											}),
											g.hostCameraLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-rose-400 flex items-center gap-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5" }), " Cam"]
											})
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 shrink-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onToggleMicLock(g),
										title: g.hostMicLocked ? "Unlock Mic" : "Lock Mute Mic",
										className: `w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer border ${g.hostMicLocked ? "bg-rose-600/30 border-rose-400/50 text-rose-300" : "bg-white/10 border-white/15 text-emerald-300"}`,
										children: g.hostMicLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-3.5 h-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onToggleCameraLock(g),
										title: g.hostCameraLocked ? "Unlock Camera" : "Lock Camera Off",
										className: `w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer border ${g.hostCameraLocked ? "bg-rose-600/30 border-rose-400/50 text-rose-300" : "bg-white/10 border-white/15 text-cyan-300"}`,
										children: g.hostCameraLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-3.5 h-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onManageGuest(g),
										title: "Spotlight & Full Controls",
										className: "w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 flex items-center justify-center cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onRemoveGuest(g),
										title: "Remove Guest",
										className: "w-8 h-8 rounded-xl bg-rose-600/20 border border-rose-500/40 text-rose-300 flex items-center justify-center cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-3.5 h-3.5" })
									})
								]
							})]
						}, g.userId))
					})
				})
			]
		})
	});
};
// src/screens/LiveStreamScreen.tsx
var GIFT_COMBO_WINDOW_MS = 4200;
var LiveStreamScreen = () => {
	const { activeStream, liveStreams, openLiveStream, publishLiveStream, closeLiveStream, coins, addCoins, sendLiveGift, publishedCatalogGifts, activeGiftBanner, clearActiveGiftBanner, currentUser, setCurrentScreen, startDirectMessage, openPublicUserProfile, sendNotificationToUser, refreshScope, liveRefreshTick, followingUserIds, followerUserIds, toggleFollowUser } = useApp();
	const myEffectiveUid = auth.currentUser?.uid || currentUser.id;
	const broadcastSessionKey = `${activeStream?.id || ""}:${activeStream?.broadcastSessionId || activeStream?.broadcastStartedAtMs || ""}`;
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
	const isHostMicOnRef = (0, import_react.useRef)(true);
	isHostMicOnRef.current = isHostMicOn;
	const isHostVideoOnRef = (0, import_react.useRef)(true);
	isHostVideoOnRef.current = isHostVideoOn;
	const latestPublishedPayloadRef = (0, import_react.useRef)(null);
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
	const [localHostMediaStream, setLocalHostMediaStream] = (0, import_react.useState)(null);
	const [remoteTrackTick, setRemoteTrackTick] = (0, import_react.useState)(0);
	const [liveGuests, setLiveGuests] = (0, import_react.useState)([]);
	const liveGuestsRef = (0, import_react.useRef)([]);
	liveGuestsRef.current = liveGuests;
	const [hostGuestInvites, setHostGuestInvites] = (0, import_react.useState)([]);
	const [myIncomingGuestInvite, setMyIncomingGuestInvite] = (0, import_react.useState)(null);
	const [wsIncomingGuestInvite, setWsIncomingGuestInvite] = (0, import_react.useState)(null);
	const [hostGiftCoinsReceived, setHostGiftCoinsReceived] = (0, import_react.useState)(0);
	const [showMultiGuestPanel, setShowMultiGuestPanel] = (0, import_react.useState)(false);
	const [targetInviteSlotIndex, setTargetInviteSlotIndex] = (0, import_react.useState)(null);
	const [selectedGuestForHostControl, setSelectedGuestForHostControl] = (0, import_react.useState)(null);
	const [guestControlBusyAction, setGuestControlBusyAction] = (0, import_react.useState)(null);
	const [acceptingGuestInvite, setAcceptingGuestInvite] = (0, import_react.useState)(false);
	const [guestInviteAcceptError, setGuestInviteAcceptError] = (0, import_react.useState)(null);
	const [respondingSpotlight, setRespondingSpotlight] = (0, import_react.useState)(false);
	const [myLocalGuestStream, setMyLocalGuestStream] = (0, import_react.useState)(null);
	const [myLocalGuestFacing, setMyLocalGuestFacing] = (0, import_react.useState)("user");
	const [myLocalGuestMicOn, setMyLocalGuestMicOn] = (0, import_react.useState)(true);
	const [myLocalGuestVideoOn, setMyLocalGuestVideoOn] = (0, import_react.useState)(true);
	const [selectedGiftRecipientIds, setSelectedGiftRecipientIds] = (0, import_react.useState)([]);
	const [showOfficialWelcome, setShowOfficialWelcome] = (0, import_react.useState)(true);
	const [editingLiveComment, setEditingLiveComment] = (0, import_react.useState)(null);
	const [showClearChatOverlay, setShowClearChatOverlay] = (0, import_react.useState)(false);
	const clearChatOverlayTimerRef = (0, import_react.useRef)(null);
	const lastDoubleTapClearAtRef = (0, import_react.useRef)(0);
	const [durationSecs, setDurationSecs] = (0, import_react.useState)(0);
	const [hearts, setHearts] = (0, import_react.useState)([]);
	const [rawHeartCount, setRawHeartCount] = (0, import_react.useState)(0);
	const [heartCountBaseline, setHeartCountBaseline] = (0, import_react.useState)(() => Math.max(0, Number(activeStream?.heartCountBaseline || 0)));
	const totalHeartCount = Math.max(0, rawHeartCount - heartCountBaseline);
	const [comments, setComments] = (0, import_react.useState)([]);
	const [inputComment, setInputComment] = (0, import_react.useState)("");
	const [askAiMode, setAskAiMode] = (0, import_react.useState)(false);
	const [aiBotReplying, setAiBotReplying] = (0, import_react.useState)(false);
	const seenLiveViewerIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const liveViewersSeededRef = (0, import_react.useRef)(false);
	(0, import_react.useRef)(0);
	const ignoredHistoricalMsgIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const latestRemoteMsgIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const acceptedLiveMsgIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const [showGiftDrawer, setShowGiftDrawer] = (0, import_react.useState)(false);
	const [floatingLiveCombo, setFloatingLiveCombo] = (0, import_react.useState)(null);
	const [showLuckyDrawModal, setShowLuckyDrawModal] = (0, import_react.useState)(false);
	const [selectedGift, setSelectedGift] = (0, import_react.useState)(() => publishedCatalogGifts[0] || null);
	const publishedCatalogGiftsRef = (0, import_react.useRef)(publishedCatalogGifts);
	(0, import_react.useEffect)(() => {
		publishedCatalogGiftsRef.current = publishedCatalogGifts;
		if (!publishedCatalogGifts.length) {
			setSelectedGift(null);
			return;
		}
		setSelectedGift((current) => current && publishedCatalogGifts.find((gift) => gift.id === current.id) || publishedCatalogGifts[0]);
	}, [publishedCatalogGifts]);
	const giftPlaybackMode = "sequential";
	const getMaxConcurrentLiveGifts = (0, import_react.useCallback)(() => 1, []);
	const [activeGiftAnimations, setActiveGiftAnimations] = (0, import_react.useState)([]);
	const giftQueueRef = (0, import_react.useRef)([]);
	const seenLiveGiftEventIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const liveMessagesHydratedRef = (0, import_react.useRef)(false);
	const liveGiftStartedAtRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const liveGiftHeartbeatsRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const liveGiftDurationMapRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const [giftQuantityMultiplier, setGiftQuantityMultiplier] = (0, import_react.useState)(1);
	const streamJoinedAtRef = (0, import_react.useRef)(Date.now());
	const seenGiftBannerIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const comboTrackingRef = (0, import_react.useRef)(null);
	const enqueueLiveGiftAnimation = (0, import_react.useCallback)((incoming) => {
		__vitePreload(async () => {
			const { downloadGiftToLocalCache } = await import("./giftAnimationEngine-DTdHTqKM.js").then((n) => n.w);
			return { downloadGiftToLocalCache };
		}, __vite__mapDeps([0,1,2,3,4,5,6,7])).then(({ downloadGiftToLocalCache }) => {
			downloadGiftToLocalCache(incoming.gift);
		});
		setActiveGiftAnimations((current) => {
			if (current.some((item) => item.id === incoming.id)) return current;
			const maxConcurrent = getMaxConcurrentLiveGifts();
			const now = Date.now();
			if (current.length < maxConcurrent) {
				liveGiftStartedAtRef.current.set(incoming.id, now);
				liveGiftHeartbeatsRef.current.set(incoming.id, now);
				return [...current, incoming];
			}
			if (!giftQueueRef.current.some((item) => item.id === incoming.id)) giftQueueRef.current = [...giftQueueRef.current, incoming].slice(0, 200);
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
				const { downloadGiftToLocalCache } = await import("./giftAnimationEngine-DTdHTqKM.js").then((n) => n.w);
				return { downloadGiftToLocalCache };
			}, __vite__mapDeps([0,1,2,3,4,5,6,7])).then(({ downloadGiftToLocalCache }) => {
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
	const [beautyConfig, setBeautyConfig] = (0, import_react.useState)(() => ({ ...DEFAULT_LIVE_BEAUTY_CONFIG }));
	const [showFilterDrawer, setShowFilterDrawer] = (0, import_react.useState)(false);
	const [filterDrawerInitialTab, setFilterDrawerInitialTab] = (0, import_react.useState)("beauty");
	const [isComparingOriginal, setIsComparingOriginal] = (0, import_react.useState)(false);
	const [beautyMediaStream, setBeautyMediaStream] = (0, import_react.useState)(null);
	const [hostRawCameraTick, setHostRawCameraTick] = (0, import_react.useState)(0);
	const [hostVideoReady, setHostVideoReady] = (0, import_react.useState)(false);
	const [remoteVideoReady, setRemoteVideoReady] = (0, import_react.useState)(false);
	const [partnerVideoReady, setPartnerVideoReady] = (0, import_react.useState)(false);
	const beautyPipelineRef = (0, import_react.useRef)(null);
	const beautyPublishedTrackIdRef = (0, import_react.useRef)(null);
	const [showSettingsModal, setShowSettingsModal] = (0, import_react.useState)(false);
	const [showShareModal, setShowShareModal] = (0, import_react.useState)(false);
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const onAgoraAutoplayBlocked = () => {
			setAutoplayBlocked(true);
		};
		window.addEventListener("alphamate-audio-autoplay-blocked", onAgoraAutoplayBlocked);
		return () => {
			window.removeEventListener("alphamate-audio-autoplay-blocked", onAgoraAutoplayBlocked);
		};
	}, []);
	const isHost = Boolean(isHostByUser && activeRole === "host");
	const isModerator = Boolean(!isHost && activeStream?.id && (moderatorIds.includes(myEffectiveUid) || moderatorIds.includes(currentUser.id)));
	const canModerate = isHost || isModerator;
	(0, import_react.useEffect)(() => {
		if (!canModerate && showClearChatOverlay) {
			setShowClearChatOverlay(false);
			if (clearChatOverlayTimerRef.current) {
				clearTimeout(clearChatOverlayTimerRef.current);
				clearChatOverlayTimerRef.current = null;
			}
		}
	}, [canModerate, showClearChatOverlay]);
	(0, import_react.useEffect)(() => {
		if (!activeStream || isHost) return;
		if (blockedUserIds.includes(myEffectiveUid) || blockedUserIds.includes(currentUser.id)) {
			showToast("You are blocked from this live stream by the host! ⛔");
			closeLiveStream();
		} else if (kickedUserIds.includes(myEffectiveUid) || kickedUserIds.includes(currentUser.id)) {
			showToast("You were kicked from this live session! 🚫");
			closeLiveStream();
		}
	}, [
		activeStream?.id,
		blockedUserIds,
		kickedUserIds,
		currentUser.id,
		myEffectiveUid,
		isHost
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
		const seatedToKick = liveGuestsRef.current.find((g) => g.userId === targetUserId);
		if (seatedToKick) removeLiveGuestSlot(activeStream.id, seatedToKick.slotIndex);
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
		const seatedToBlock = liveGuestsRef.current.find((g) => g.userId === targetUserId);
		if (seatedToBlock) removeLiveGuestSlot(activeStream.id, seatedToBlock.slotIndex);
		showToast(`Permanently blocked ${targetDisplayName}! ⛔`);
		setComments((prev) => [...prev, {
			id: `sys_block_${Date.now()}`,
			user: "System",
			text: `⛔ ${targetDisplayName} was permanently blocked by host.`
		}]);
	};
	const handleClearChat = async () => {
		if (!canModerate || !activeStream?.id) return;
		const byRole = isHost ? "Host" : "Moderator";
		setShowClearChatOverlay(false);
		if (clearChatOverlayTimerRef.current) {
			clearTimeout(clearChatOverlayTimerRef.current);
			clearChatOverlayTimerRef.current = null;
		}
		latestRemoteMsgIdsRef.current.forEach((id) => ignoredHistoricalMsgIdsRef.current.add(id));
		setComments((prev) => {
			prev.forEach((c) => {
				if (c.id) ignoredHistoricalMsgIdsRef.current.add(c.id);
			});
			return [];
		});
		realtimeSocket.sendRoomSignal("live", activeStream.id, {
			type: "chat_cleared",
			byRole
		});
		await clearLiveStreamMessages(activeStream.id, false);
		showToast(`Comment history cleared by ${byRole}! 🧹`);
	};
	const handleStartEditOwnComment = (msg) => {
		setReplyingToLiveComment(null);
		setEditingLiveComment({
			id: msg.id,
			text: msg.text
		});
		setInputComment(msg.text);
		setShowLiveEmojiPicker(false);
		setTimeout(() => liveCommentInputRef.current?.focus(), 30);
	};
	const handleDeleteOwnComment = async (messageId) => {
		if (!activeStream?.id || !messageId) return;
		if (editingLiveComment?.id === messageId) {
			setEditingLiveComment(null);
			setInputComment("");
		}
		setComments((prev) => prev.filter((c) => c.id !== messageId));
		if (await deleteLiveStreamMessage(activeStream.id, messageId)) showToast("Comment deleted.");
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
	const isBeautyOrZoomActive = isBeautyConfigActive(beautyConfig);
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
	const pkStageBoundaryRef = (0, import_react.useRef)(null);
	const pkVideoFrameRef = (0, import_react.useRef)(null);
	const guestStageBoundaryRef = (0, import_react.useRef)(null);
	const [pkLowerTopPx, setPkLowerTopPx] = (0, import_react.useState)(0);
	const [guestLowerTopPx, setGuestLowerTopPx] = (0, import_react.useState)(0);
	const [giftBannerTopPx, setGiftBannerTopPx] = (0, import_react.useState)(0);
	const [showHostToolsMenu, setShowHostToolsMenu] = (0, import_react.useState)(false);
	const lastHandledRefreshTickRef = (0, import_react.useRef)(liveRefreshTick);
	const lastTapRef = (0, import_react.useRef)(0);
	const lastHeartSentAtRef = (0, import_react.useRef)(0);
	const [showLiveMusicModal, setShowLiveMusicModal] = (0, import_react.useState)(false);
	const [isLiveMusicPlaying, setIsLiveMusicPlaying] = (0, import_react.useState)(false);
	const [activeLiveMusicTrack, setActiveLiveMusicTrack] = (0, import_react.useState)(null);
	const [liveMusicStartedAtMs, setLiveMusicStartedAtMs] = (0, import_react.useState)(0);
	const [liveMusicPositionSec, setLiveMusicPositionSec] = (0, import_react.useState)(0);
	const [liveMusicQueue, setLiveMusicQueue] = (0, import_react.useState)([]);
	const [liveMusicLoop, setLiveMusicLoop] = (0, import_react.useState)(false);
	const [liveMusicUpdatedBy, setLiveMusicUpdatedBy] = (0, import_react.useState)("");
	const [liveSongRequests, setLiveSongRequests] = (0, import_react.useState)([]);
	const [liveMusicAutoplayBlocked, setLiveMusicAutoplayBlocked] = (0, import_react.useState)(false);
	const lastLiveMusicSignalAtRef = (0, import_react.useRef)(0);
	const liveLocalMusicBlobUrlsRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const liveMusicHistoryRef = (0, import_react.useRef)([]);
	const isLiveSpeakerOn = activeRole === "host" ? true : !isRemoteAudioMuted;
	const applyIncomingLiveMusicSnapshot = (0, import_react.useCallback)((raw) => {
		if (!raw || typeof raw !== "object") return;
		if (!("isMusicPlaying" in raw || "musicTrack" in raw || "musicStartedAtMs" in raw || "musicQueue" in raw || "musicLoop" in raw)) return;
		const incomingTrack = raw.musicTrack && raw.musicTrack.id ? raw.musicTrack : null;
		const incomingStartedAt = Number(raw.musicStartedAtMs || raw.sentAtMs || 0);
		if (incomingStartedAt >= lastLiveMusicSignalAtRef.current - 1500 || !incomingStartedAt) {
			if (incomingStartedAt > lastLiveMusicSignalAtRef.current) lastLiveMusicSignalAtRef.current = incomingStartedAt;
			setActiveLiveMusicTrack((prev) => {
				if (!incomingTrack) return null;
				if (incomingTrack.source === "local") {
					const cachedBlobUrl = liveLocalMusicBlobUrlsRef.current.get(incomingTrack.id) || (prev && prev.id === incomingTrack.id ? prev.streamUrl : "");
					if (cachedBlobUrl) return {
						...incomingTrack,
						streamUrl: cachedBlobUrl
					};
				}
				return incomingTrack;
			});
			setIsLiveMusicPlaying(Boolean(raw.isMusicPlaying && incomingTrack));
			setLiveMusicStartedAtMs(incomingStartedAt);
			setLiveMusicPositionSec(Math.max(0, Number(raw.musicPositionSec) || 0));
			setLiveMusicQueue(Array.isArray(raw.musicQueue) ? raw.musicQueue.slice(0, 15) : []);
			setLiveMusicLoop(Boolean(raw.musicLoop));
			setLiveMusicUpdatedBy(String(raw.musicUpdatedBy || ""));
		}
	}, []);
	(0, import_react.useEffect)(() => {
		if (!activeStream?.id) {
			setIsLiveMusicPlaying(false);
			setActiveLiveMusicTrack(null);
			setLiveMusicStartedAtMs(0);
			setLiveMusicPositionSec(0);
			setLiveMusicQueue([]);
			setLiveMusicLoop(false);
			setLiveMusicUpdatedBy("");
			setLiveSongRequests([]);
			lastLiveMusicSignalAtRef.current = 0;
			partyMusicPlayer.stopAll();
			return;
		}
		applyIncomingLiveMusicSnapshot(activeStream);
	}, [
		activeStream?.id,
		activeStream?.isMusicPlaying,
		activeStream?.musicTrack,
		activeStream?.musicStartedAtMs,
		activeStream?.musicPositionSec,
		activeStream?.musicQueue,
		activeStream?.musicLoop,
		activeStream?.musicUpdatedBy,
		applyIncomingLiveMusicSnapshot
	]);
	(0, import_react.useEffect)(() => {
		if (!activeStream?.id || isBroadcastEnded) {
			partyMusicPlayer.stopAll();
			return;
		}
		partyMusicPlayer.syncToRoomState({
			roomId: `live_${activeStream.id}`,
			isPlaying: Boolean(isLiveMusicPlaying && activeLiveMusicTrack),
			track: activeLiveMusicTrack,
			startedAtMs: liveMusicStartedAtMs,
			positionSec: liveMusicPositionSec,
			loop: liveMusicLoop,
			speakerOn: isLiveSpeakerOn
		});
	}, [
		activeStream?.id,
		isBroadcastEnded,
		isLiveMusicPlaying,
		activeLiveMusicTrack,
		liveMusicStartedAtMs,
		liveMusicPositionSec,
		liveMusicLoop,
		isLiveSpeakerOn
	]);
	(0, import_react.useEffect)(() => {
		const unsub = partyMusicPlayer.subscribe((snap) => {
			setLiveMusicAutoplayBlocked(Boolean(snap.isAutoplayBlocked));
		});
		return () => {
			unsub();
			partyMusicPlayer.stopAll();
		};
	}, []);
	const broadcastLiveMusicState = (0, import_react.useCallback)((next) => {
		if (!activeStream?.id) return;
		if (next.track?.source === "local" && next.track.streamUrl?.startsWith("blob:")) liveLocalMusicBlobUrlsRef.current.set(next.track.id, next.track.streamUrl);
		const cleanTrack = sanitizePartyMusicTrackForFirestore(next.track);
		const localPlayableTrack = cleanTrack && next.track?.source === "local" ? {
			...cleanTrack,
			streamUrl: next.track.streamUrl || liveLocalMusicBlobUrlsRef.current.get(cleanTrack.id) || ""
		} : cleanTrack;
		const cleanQueue = next.queue.slice(0, 15).map((t) => {
			if (t.source === "local" && t.streamUrl?.startsWith("blob:")) liveLocalMusicBlobUrlsRef.current.set(t.id, t.streamUrl);
			return sanitizePartyMusicTrackForFirestore(t);
		}).filter((t) => Boolean(t));
		const djName = (next.updatedBy || currentUser.displayName || "Host").slice(0, 64);
		lastLiveMusicSignalAtRef.current = Date.now();
		setActiveLiveMusicTrack(localPlayableTrack);
		setIsLiveMusicPlaying(Boolean(next.isPlaying && localPlayableTrack));
		setLiveMusicStartedAtMs(next.startedAtMs);
		setLiveMusicPositionSec(next.positionSec);
		setLiveMusicQueue(cleanQueue);
		setLiveMusicLoop(next.loop);
		setLiveMusicUpdatedBy(djName);
		realtimeSocket.sendRoomSignal("live", activeStream.id, {
			type: "live_music_sync",
			isPlaying: Boolean(next.isPlaying && cleanTrack),
			track: cleanTrack,
			startedAtMs: next.startedAtMs,
			positionSec: next.positionSec,
			queue: cleanQueue,
			loop: next.loop,
			updatedBy: djName,
			sentAtMs: Date.now()
		});
		updateLiveStreamFields(activeStream.id, {
			isMusicPlaying: Boolean(next.isPlaying && cleanTrack),
			musicTrack: cleanTrack,
			musicStartedAtMs: next.startedAtMs,
			musicPositionSec: next.positionSec,
			musicQueue: cleanQueue,
			musicLoop: next.loop,
			musicUpdatedBy: djName,
			nowPlaying: next.isPlaying && cleanTrack ? `${cleanTrack.title} — ${cleanTrack.artist}` : ""
		}).catch(() => {});
	}, [activeStream?.id, currentUser.displayName]);
	const handlePlayLiveTrack = (0, import_react.useCallback)(async (track) => {
		if (!canModerate || !activeStream?.id) {
			showToast("Only Host & Moderators can play live music directly — tap Request! 🎵");
			return;
		}
		if (activeLiveMusicTrack && activeLiveMusicTrack.id !== track.id) liveMusicHistoryRef.current = [...liveMusicHistoryRef.current.slice(-19), activeLiveMusicTrack];
		partyMusicPlayer.unlock();
		let playableTrack = track;
		if (track.source === "local" && (!track.streamUrl || track.streamUrl.startsWith("blob:"))) {
			showToast(`⏳ Sharing "${track.title}" to live viewers…`);
			playableTrack = await uploadLocalPartyMusicTrack(track);
		}
		broadcastLiveMusicState({
			isPlaying: true,
			track: playableTrack,
			startedAtMs: Date.now(),
			positionSec: 0,
			queue: liveMusicQueue,
			loop: liveMusicLoop,
			updatedBy: playableTrack.requestedBy ? `${currentUser.displayName} (for ${playableTrack.requestedBy})` : currentUser.displayName
		});
		showToast(`🎶 Playing live for everyone: ${playableTrack.title}`);
	}, [
		canModerate,
		activeStream?.id,
		activeLiveMusicTrack,
		broadcastLiveMusicState,
		liveMusicQueue,
		liveMusicLoop,
		currentUser.displayName
	]);
	const handleToggleLiveMusic = (0, import_react.useCallback)(() => {
		if (!canModerate || !activeStream?.id || !activeLiveMusicTrack) {
			setShowLiveMusicModal(true);
			return;
		}
		partyMusicPlayer.unlock();
		const nextPlaying = !isLiveMusicPlaying;
		const currentPos = nextPlaying ? liveMusicPositionSec : Math.max(0, partyMusicPlayer.getCurrentPositionSec());
		broadcastLiveMusicState({
			isPlaying: nextPlaying,
			track: activeLiveMusicTrack,
			startedAtMs: Date.now(),
			positionSec: currentPos,
			queue: liveMusicQueue,
			loop: liveMusicLoop,
			updatedBy: currentUser.displayName
		});
	}, [
		canModerate,
		activeStream?.id,
		activeLiveMusicTrack,
		isLiveMusicPlaying,
		liveMusicPositionSec,
		liveMusicQueue,
		liveMusicLoop,
		currentUser.displayName,
		broadcastLiveMusicState
	]);
	const handleStopLiveMusic = (0, import_react.useCallback)(() => {
		if (!canModerate || !activeStream?.id) return;
		broadcastLiveMusicState({
			isPlaying: false,
			track: null,
			startedAtMs: Date.now(),
			positionSec: 0,
			queue: liveMusicQueue,
			loop: liveMusicLoop,
			updatedBy: currentUser.displayName
		});
		showToast("Live music stopped ⏹️");
	}, [
		canModerate,
		activeStream?.id,
		broadcastLiveMusicState,
		liveMusicQueue,
		liveMusicLoop,
		currentUser.displayName
	]);
	const handleSkipPrevLiveMusic = (0, import_react.useCallback)(() => {
		if (!canModerate || !activeStream?.id) return;
		const prevTrack = liveMusicHistoryRef.current.pop();
		if (!prevTrack) {
			if (activeLiveMusicTrack) {
				partyMusicPlayer.unlock();
				broadcastLiveMusicState({
					isPlaying: true,
					track: activeLiveMusicTrack,
					startedAtMs: Date.now(),
					positionSec: 0,
					queue: liveMusicQueue,
					loop: liveMusicLoop,
					updatedBy: currentUser.displayName
				});
				showToast(`⏮️ Restarted: ${activeLiveMusicTrack.title}`);
			} else showToast("No previous track in history.");
			return;
		}
		const nextQueue = activeLiveMusicTrack ? [activeLiveMusicTrack, ...liveMusicQueue].slice(0, 15) : liveMusicQueue;
		partyMusicPlayer.unlock();
		broadcastLiveMusicState({
			isPlaying: true,
			track: prevTrack,
			startedAtMs: Date.now(),
			positionSec: 0,
			queue: nextQueue,
			loop: liveMusicLoop,
			updatedBy: currentUser.displayName
		});
		showToast(`⏮️ Previous: ${prevTrack.title}`);
	}, [
		canModerate,
		activeStream?.id,
		activeLiveMusicTrack,
		liveMusicQueue,
		liveMusicLoop,
		currentUser.displayName,
		broadcastLiveMusicState
	]);
	const handleSkipNextLiveMusic = (0, import_react.useCallback)(async () => {
		if (!canModerate || !activeStream?.id) return;
		if (liveMusicQueue.length === 0) {
			showToast("No songs in Up Next queue.");
			return;
		}
		if (activeLiveMusicTrack) liveMusicHistoryRef.current = [...liveMusicHistoryRef.current.slice(-19), activeLiveMusicTrack];
		const [nextTrack, ...restQueue] = liveMusicQueue;
		let playableNext = nextTrack.source === "local" ? {
			...nextTrack,
			streamUrl: nextTrack.streamUrl || liveLocalMusicBlobUrlsRef.current.get(nextTrack.id) || ""
		} : nextTrack;
		if (playableNext.source === "local" && (!playableNext.streamUrl || playableNext.streamUrl.startsWith("blob:"))) playableNext = await uploadLocalPartyMusicTrack(playableNext);
		partyMusicPlayer.unlock();
		broadcastLiveMusicState({
			isPlaying: true,
			track: playableNext,
			startedAtMs: Date.now(),
			positionSec: 0,
			queue: restQueue,
			loop: liveMusicLoop,
			updatedBy: playableNext.requestedBy ? `${currentUser.displayName} (for ${playableNext.requestedBy})` : currentUser.displayName
		});
		showToast(`⏭️ Up Next: ${playableNext.title}`);
	}, [
		canModerate,
		activeStream?.id,
		activeLiveMusicTrack,
		liveMusicQueue,
		liveMusicLoop,
		currentUser.displayName,
		broadcastLiveMusicState
	]);
	const handleToggleLiveMusicLoop = (0, import_react.useCallback)(() => {
		if (!canModerate || !activeStream?.id) return;
		const nextLoop = !liveMusicLoop;
		broadcastLiveMusicState({
			isPlaying: isLiveMusicPlaying,
			track: activeLiveMusicTrack,
			startedAtMs: liveMusicStartedAtMs || Date.now(),
			positionSec: isLiveMusicPlaying ? partyMusicPlayer.getCurrentPositionSec() : liveMusicPositionSec,
			queue: liveMusicQueue,
			loop: nextLoop,
			updatedBy: currentUser.displayName
		});
		showToast(nextLoop ? "🔁 Track Repeat ON" : "🔁 Track Repeat OFF");
	}, [
		canModerate,
		activeStream?.id,
		liveMusicLoop,
		isLiveMusicPlaying,
		activeLiveMusicTrack,
		liveMusicStartedAtMs,
		liveMusicPositionSec,
		liveMusicQueue,
		currentUser.displayName,
		broadcastLiveMusicState
	]);
	const handleAddToLiveMusicQueue = (0, import_react.useCallback)((track) => {
		if (!canModerate || !activeStream?.id) return;
		if (liveMusicQueue.length >= 15) {
			showToast("Queue is full (max 15 songs).");
			return;
		}
		broadcastLiveMusicState({
			isPlaying: isLiveMusicPlaying,
			track: activeLiveMusicTrack,
			startedAtMs: liveMusicStartedAtMs || Date.now(),
			positionSec: isLiveMusicPlaying ? partyMusicPlayer.getCurrentPositionSec() : liveMusicPositionSec,
			queue: [...liveMusicQueue, track],
			loop: liveMusicLoop,
			updatedBy: currentUser.displayName
		});
		showToast(`➕ Queued: ${track.title}`);
	}, [
		canModerate,
		activeStream?.id,
		liveMusicQueue,
		isLiveMusicPlaying,
		activeLiveMusicTrack,
		liveMusicStartedAtMs,
		liveMusicPositionSec,
		liveMusicLoop,
		currentUser.displayName,
		broadcastLiveMusicState
	]);
	const handleRemoveFromLiveMusicQueue = (0, import_react.useCallback)((_trackId, index) => {
		if (!canModerate || !activeStream?.id) return;
		broadcastLiveMusicState({
			isPlaying: isLiveMusicPlaying,
			track: activeLiveMusicTrack,
			startedAtMs: liveMusicStartedAtMs || Date.now(),
			positionSec: isLiveMusicPlaying ? partyMusicPlayer.getCurrentPositionSec() : liveMusicPositionSec,
			queue: liveMusicQueue.filter((_, i) => i !== index),
			loop: liveMusicLoop,
			updatedBy: currentUser.displayName
		});
	}, [
		canModerate,
		activeStream?.id,
		liveMusicQueue,
		isLiveMusicPlaying,
		activeLiveMusicTrack,
		liveMusicStartedAtMs,
		liveMusicPositionSec,
		liveMusicLoop,
		currentUser.displayName,
		broadcastLiveMusicState
	]);
	const handleRequestLiveMusicTrack = (0, import_react.useCallback)((track) => {
		if (!activeStream?.id) return;
		const cleanTrack = sanitizePartyMusicTrackForFirestore(track, currentUser.displayName);
		if (!cleanTrack) return;
		const reqId = `lmreq_${myEffectiveUid}_${Date.now()}`;
		realtimeSocket.sendRoomSignal("live", activeStream.id, {
			type: "live_music_request",
			requestId: reqId,
			track: cleanTrack,
			requesterId: myEffectiveUid,
			requesterName: currentUser.displayName,
			requestedAtMs: Date.now()
		});
		setLiveSongRequests((prev) => {
			if (prev.some((r) => r.track.id === cleanTrack.id && r.requesterId === myEffectiveUid)) return prev;
			return [{
				id: reqId,
				track: cleanTrack,
				requesterId: myEffectiveUid,
				requesterName: currentUser.displayName,
				requestedAtMs: Date.now()
			}, ...prev].slice(0, 12);
		});
		sendLiveStreamMessage(activeStream.id, {
			senderId: myEffectiveUid,
			user: currentUser.displayName,
			avatar: currentUser.avatar,
			text: `🎵 Requested song: "${cleanTrack.title}" — ${cleanTrack.artist}`,
			vipLevel: currentUser.vipTier ?? 0,
			level: currentUser.level ?? 1,
			sentAtMs: Date.now()
		}).catch(() => {});
		showToast(`🎵 Requested "${cleanTrack.title}" for the Live!`);
	}, [
		activeStream?.id,
		currentUser.avatar,
		currentUser.displayName,
		currentUser.level,
		currentUser.vipTier,
		myEffectiveUid
	]);
	const handleDismissLiveMusicRequest = (0, import_react.useCallback)((requestId) => {
		setLiveSongRequests((prev) => prev.filter((r) => r.id !== requestId));
	}, []);
	(0, import_react.useEffect)(() => {
		if (!activeStream?.id || !isHost) return;
		return partyMusicPlayer.onTrackEnded(() => {
			if (liveMusicLoop) return;
			if (liveMusicQueue.length > 0) {
				const [nextTrack, ...restQueue] = liveMusicQueue;
				broadcastLiveMusicState({
					isPlaying: true,
					track: nextTrack,
					startedAtMs: Date.now(),
					positionSec: 0,
					queue: restQueue,
					loop: false,
					updatedBy: nextTrack.requestedBy ? `${currentUser.displayName} (for ${nextTrack.requestedBy})` : currentUser.displayName
				});
			} else broadcastLiveMusicState({
				isPlaying: false,
				track: activeLiveMusicTrack,
				startedAtMs: Date.now(),
				positionSec: 0,
				queue: [],
				loop: false,
				updatedBy: currentUser.displayName
			});
		});
	}, [
		activeStream?.id,
		isHost,
		liveMusicLoop,
		liveMusicQueue,
		activeLiveMusicTrack,
		currentUser.displayName,
		broadcastLiveMusicState
	]);
	const [coHostState, setCoHostState] = (0, import_react.useState)(null);
	const [partnerMediaStream, setPartnerMediaStream] = (0, import_react.useState)(null);
	const [partnerTrackTick, setPartnerTrackTick] = (0, import_react.useState)(0);
	const [partnerIsVideoOn, setPartnerIsVideoOn] = (0, import_react.useState)(true);
	const [partnerIsMicOn, setPartnerIsMicOn] = (0, import_react.useState)(true);
	const [pkState, setPkState] = (0, import_react.useState)(null);
	const [pkRemainingSec, setPkRemainingSec] = (0, import_react.useState)(0);
	const [pkClockNowMs, setPkClockNowMs] = (0, import_react.useState)(() => Date.now());
	const [pkRequestPending, setPkRequestPending] = (0, import_react.useState)(false);
	const [pkWinnerBanner, setPkWinnerBanner] = (0, import_react.useState)(null);
	const [isPartnerMutedByHost, setIsPartnerMutedByHost] = (0, import_react.useState)(false);
	const [pkContributorsModalSide, setPkContributorsModalSide] = (0, import_react.useState)(null);
	const [hostExitModalMode, setHostExitModalMode] = (0, import_react.useState)(null);
	const [switchBroadConfirmTarget, setSwitchBroadConfirmTarget] = (0, import_react.useState)(null);
	const [isSwitchingBroad, setIsSwitchingBroad] = (0, import_react.useState)(false);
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
	const pkResultShownMatchIdRef = (0, import_react.useRef)(null);
	const pkBannerTimerRef = (0, import_react.useRef)(null);
	const pkScorePersistTimerRef = (0, import_react.useRef)(null);
	const coHostStateRef = (0, import_react.useRef)(null);
	coHostStateRef.current = coHostState;
	const pkStateRef = (0, import_react.useRef)(null);
	pkStateRef.current = pkState;
	const isHostRef = (0, import_react.useRef)(isHost);
	isHostRef.current = isHost;
	const isPartnerMutedByHostRef = (0, import_react.useRef)(isPartnerMutedByHost);
	isPartnerMutedByHostRef.current = isPartnerMutedByHost;
	const isInCoHost1v1 = Boolean(coHostState?.partnerStreamId);
	const isPkActive = Boolean(pkState?.status === "active" && pkRemainingSec > 0);
	(0, import_react.useEffect)(() => {
		if (!isInCoHost1v1) {
			setSwitchBroadConfirmTarget(null);
			setIsSwitchingBroad(false);
		}
	}, [isInCoHost1v1]);
	const handleConfirmSwitchBroad = (0, import_react.useCallback)(async () => {
		if (!switchBroadConfirmTarget || !activeStream || isSwitchingBroad) return;
		const { host: targetHost, streamId: targetStreamId } = switchBroadConfirmTarget;
		if (!targetStreamId || targetStreamId === activeStream.id) {
			setSwitchBroadConfirmTarget(null);
			return;
		}
		setIsSwitchingBroad(true);
		try {
			const existingCached = liveStreams.find((s) => s.id === targetStreamId || targetHost.id && s.host?.id === targetHost.id);
			let remoteDoc = null;
			try {
				const snap = await getDoc(doc(db, "liveStreams", targetStreamId));
				if (snap.exists()) remoteDoc = snap.data();
			} catch {}
			const currentCoHost = coHostStateRef.current;
			const currentPk = pkStateRef.current;
			const invertedRole = remoteDoc?.coHostRole === "hostA" || remoteDoc?.coHostRole === "hostB" ? remoteDoc.coHostRole : currentCoHost?.role === "hostB" ? "hostA" : "hostB";
			const hydratedHost = {
				...targetHost,
				...existingCached?.host || {},
				...remoteDoc?.host && typeof remoteDoc.host === "object" ? remoteDoc.host : {},
				id: String(remoteDoc?.host?.id || existingCached?.host?.id || targetHost.id),
				displayName: String(remoteDoc?.host?.displayName || existingCached?.host?.displayName || targetHost.displayName || "Host"),
				avatar: remoteDoc?.host?.avatar || existingCached?.host?.avatar || targetHost.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"
			};
			const hasActivePkNow = Boolean(currentPk && currentPk.status === "active" && currentPk.endsAtMs > Date.now());
			const validCategories = [
				"Live",
				"Gaming",
				"Music",
				"Chat",
				"Dancing",
				"PK Battle"
			];
			const rawCategory = remoteDoc?.category || existingCached?.category || activeStream.category;
			const safeCategory = validCategories.includes(rawCategory) ? rawCategory : hasActivePkNow ? "PK Battle" : "Live";
			const nextStream = {
				...existingCached || {},
				id: targetStreamId,
				host: hydratedHost,
				title: String(remoteDoc?.title || existingCached?.title || `${hydratedHost.displayName}'s Live`),
				category: safeCategory,
				tag: String(remoteDoc?.tag || existingCached?.tag || (hasActivePkNow ? "PK Battle" : "1v1 Live")),
				durationMinutes: Math.max(0, Number(remoteDoc?.durationMinutes ?? existingCached?.durationMinutes ?? 0)),
				thumbnail: String(remoteDoc?.thumbnail || existingCached?.thumbnail || hydratedHost.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
				viewerCount: Math.max(0, Number(remoteDoc?.viewerCount ?? existingCached?.viewerCount ?? 0)),
				isActive: true,
				isPK: hasActivePkNow || Boolean(remoteDoc?.isPK ?? existingCached?.isPK),
				pkOpponent: activeStream.host,
				pkLeftScore: hasActivePkNow ? currentPk.hostAScore : Number(remoteDoc?.pkLeftScore ?? existingCached?.pkLeftScore ?? 0),
				pkRightScore: hasActivePkNow ? currentPk.hostBScore : Number(remoteDoc?.pkRightScore ?? existingCached?.pkRightScore ?? 0),
				isCoHostConnected: true,
				coHostStreamId: activeStream.id,
				coHostSessionId: String(remoteDoc?.coHostSessionId || currentCoHost?.sessionId || existingCached?.coHostSessionId || ""),
				coHostRole: invertedRole,
				coHost: activeStream.host,
				isPkMatchActive: hasActivePkNow,
				pkMatchId: hasActivePkNow ? currentPk.matchId : remoteDoc?.pkMatchId || void 0,
				pkStartedAtMs: hasActivePkNow ? currentPk.startedAtMs : remoteDoc?.pkStartedAtMs || void 0,
				pkEndsAtMs: hasActivePkNow ? currentPk.endsAtMs : remoteDoc?.pkEndsAtMs || void 0,
				pkHostAId: hasActivePkNow ? currentPk.hostAId : remoteDoc?.pkHostAId || void 0,
				pkHostBId: hasActivePkNow ? currentPk.hostBId : remoteDoc?.pkHostBId || void 0,
				pkHostAStreamId: hasActivePkNow ? currentPk.hostAStreamId : remoteDoc?.pkHostAStreamId || void 0,
				pkHostBStreamId: hasActivePkNow ? currentPk.hostBStreamId : remoteDoc?.pkHostBStreamId || void 0,
				rtcEngine: remoteDoc?.rtcEngine || existingCached?.rtcEngine || activeStream.rtcEngine,
				agoraChannelName: remoteDoc?.agoraChannelName || existingCached?.agoraChannelName,
				broadcastSessionId: remoteDoc?.broadcastSessionId || existingCached?.broadcastSessionId,
				broadcastStartedAtMs: remoteDoc?.broadcastStartedAtMs || existingCached?.broadcastStartedAtMs,
				isVideoOn: typeof remoteDoc?.isVideoOn === "boolean" ? remoteDoc.isVideoOn : existingCached?.isVideoOn ?? true,
				isMicOn: typeof remoteDoc?.isMicOn === "boolean" ? remoteDoc.isMicOn : existingCached?.isMicOn ?? true
			};
			setSwitchBroadConfirmTarget(null);
			setShowGiftDrawer(false);
			setGiftRecipientUser(null);
			openLiveStream(nextStream);
		} finally {
			setIsSwitchingBroad(false);
		}
	}, [
		switchBroadConfirmTarget,
		activeStream,
		isSwitchingBroad,
		liveStreams,
		openLiveStream
	]);
	const buildLiveDiscoveryCoHostPatch = (0, import_react.useCallback)((overrideCoHost, overridePk) => {
		const nowMs = Date.now();
		const ch = overrideCoHost !== void 0 ? overrideCoHost : coHostStateRef.current;
		const pk = overridePk !== void 0 ? overridePk : pkStateRef.current;
		const hasPk = Boolean(pk && pk.status === "active" && pk.endsAtMs > nowMs);
		if (!ch || !ch.partnerStreamId || !ch.partnerHost?.id) return {
			liveMode: "solo",
			isCoHostConnected: false,
			coHost: null,
			pkOpponent: void 0,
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
			pkHostBStreamId: null,
			isVideoOn: isHostVideoOnRef.current,
			isMicOn: isHostMicOnRef.current,
			coHostUpdatedAtMs: nowMs
		};
		return {
			liveMode: hasPk ? "pk" : "1v1",
			isCoHostConnected: true,
			coHost: {
				...ch.partnerHost,
				id: ch.partnerHost.id
			},
			pkOpponent: {
				...ch.partnerHost,
				id: ch.partnerHost.id
			},
			coHostStreamId: ch.partnerStreamId,
			coHostSessionId: ch.sessionId,
			coHostRole: ch.role,
			isPkMatchActive: hasPk,
			isPK: hasPk,
			pkStatus: hasPk ? "active" : "connected",
			pkMatchId: hasPk && pk ? pk.matchId : null,
			pkStartedAtMs: hasPk && pk ? pk.startedAtMs : null,
			pkEndsAtMs: hasPk && pk ? pk.endsAtMs : null,
			pkLeftScore: hasPk && pk ? Math.max(0, Math.floor(pk.hostAScore)) : 0,
			pkRightScore: hasPk && pk ? Math.max(0, Math.floor(pk.hostBScore)) : 0,
			pkHostAId: hasPk && pk ? pk.hostAId : null,
			pkHostBId: hasPk && pk ? pk.hostBId : null,
			pkHostAStreamId: hasPk && pk ? pk.hostAStreamId : null,
			pkHostBStreamId: hasPk && pk ? pk.hostBStreamId : null,
			isVideoOn: isHostVideoOnRef.current,
			isMicOn: isHostMicOnRef.current,
			coHostUpdatedAtMs: nowMs
		};
	}, []);
	const announceLiveDiscoveryState = (0, import_react.useCallback)((overrideCoHost, overridePk) => {
		if (!isHostRef.current || !latestPublishedPayloadRef.current) return;
		const patch = buildLiveDiscoveryCoHostPatch(overrideCoHost, overridePk);
		const nextPayload = {
			...latestPublishedPayloadRef.current,
			...patch,
			isHostPresent: true,
			hostLeftAtMs: null,
			autoCloseAtMs: null,
			lastSeenAtMs: Date.now()
		};
		latestPublishedPayloadRef.current = nextPayload;
		realtimeSocket.announceLiveStream(nextPayload);
	}, [buildLiveDiscoveryCoHostPatch]);
	const myGuestSeat = (0, import_react.useMemo)(() => !isHost ? liveGuests.find((g) => g.userId === myEffectiveUid) || null : null, [
		isHost,
		liveGuests,
		myEffectiveUid
	]);
	const myGuestSeatRef = (0, import_react.useRef)(myGuestSeat);
	myGuestSeatRef.current = myGuestSeat;
	const isMultiGuestStageActive = !isInCoHost1v1 && liveGuests.length > 0;
	(0, import_react.useEffect)(() => {
		if (!isInCoHost1v1 && !isPkActive && !isMultiGuestStageActive) {
			setPkLowerTopPx(0);
			setGuestLowerTopPx(0);
			setGiftBannerTopPx(0);
			return;
		}
		const measureBoundary = () => {
			const rootEl = liveRootRef.current;
			if (!rootEl) return;
			const rootRect = rootEl.getBoundingClientRect();
			if (isInCoHost1v1 || isPkActive) {
				const videoEl = pkVideoFrameRef.current || pkStageBoundaryRef.current;
				if (videoEl) {
					const videoRect = videoEl.getBoundingClientRect();
					const nextPkLowerTop = Math.max(0, Math.round(videoRect.bottom - rootRect.top - 26));
					if (nextPkLowerTop > 40) setPkLowerTopPx((prev) => Math.abs(prev - nextPkLowerTop) >= 1 ? nextPkLowerTop : prev);
					const nextBannerTop = Math.max(40, Math.round(videoRect.top - rootRect.top + (isPkActive ? 26 : 8)));
					setGiftBannerTopPx((prev) => Math.abs(prev - nextBannerTop) >= 1 ? nextBannerTop : prev);
				}
			} else if (isMultiGuestStageActive) {
				const guestEl = guestStageBoundaryRef.current;
				if (guestEl) {
					const guestRect = guestEl.getBoundingClientRect();
					const nextGuestLowerTop = Math.max(0, Math.round(guestRect.bottom - rootRect.top));
					if (nextGuestLowerTop > 40) setGuestLowerTopPx((prev) => Math.abs(prev - nextGuestLowerTop) >= 1 ? nextGuestLowerTop : prev);
					const nextBannerTop = Math.max(40, Math.round(guestRect.top - rootRect.top + 6));
					setGiftBannerTopPx((prev) => Math.abs(prev - nextBannerTop) >= 1 ? nextBannerTop : prev);
				}
			}
		};
		measureBoundary();
		const rafId = window.requestAnimationFrame(measureBoundary);
		const timerId = window.setTimeout(measureBoundary, 180);
		let ro = null;
		if (typeof ResizeObserver !== "undefined") {
			ro = new ResizeObserver(measureBoundary);
			if (pkVideoFrameRef.current) ro.observe(pkVideoFrameRef.current);
			if (pkStageBoundaryRef.current) ro.observe(pkStageBoundaryRef.current);
			if (guestStageBoundaryRef.current) ro.observe(guestStageBoundaryRef.current);
			if (liveRootRef.current) ro.observe(liveRootRef.current);
		}
		window.addEventListener("resize", measureBoundary);
		return () => {
			window.cancelAnimationFrame(rafId);
			window.clearTimeout(timerId);
			ro?.disconnect();
			window.removeEventListener("resize", measureBoundary);
		};
	}, [
		isInCoHost1v1,
		isPkActive,
		isMultiGuestStageActive,
		Boolean(pkState?.startedAtMs)
	]);
	const handleGuestAudioAutoplayBlocked = (0, import_react.useCallback)(() => {
		setAutoplayBlocked(true);
	}, []);
	const { remoteStreamsByUserId: remoteGuestStreamsByUserId, connectionStatesByUserId: remoteGuestConnStates, trackTick: multiGuestTrackTick } = useMultiGuestRtc({
		enabled: isMultiGuestStageActive && Boolean(activeStream?.id),
		parentStreamId: activeStream?.id,
		guests: liveGuests,
		currentUserId: myEffectiveUid
	});
	const liveStageRecipients = (0, import_react.useMemo)(() => {
		if (!isMultiGuestStageActive || !activeStream?.host?.id) return [];
		const list = [{
			id: activeStream.host.id,
			displayName: activeStream.host.displayName || "Host",
			avatar: activeStream.host.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
			seatLabel: "Host",
			isHost: true,
			vipTier: activeStream.host.vipTier ?? 0
		}];
		liveGuests.forEach((g) => {
			list.push({
				id: g.userId,
				displayName: g.displayName || "Guest",
				avatar: g.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
				seatLabel: `Guest #${g.slotIndex + 1}`,
				isHost: false,
				vipTier: g.vipTier ?? 0
			});
		});
		return list;
	}, [
		isMultiGuestStageActive,
		activeStream?.host,
		liveGuests
	]);
	(0, import_react.useEffect)(() => {
		if (!isMultiGuestStageActive || liveStageRecipients.length === 0) {
			setSelectedGiftRecipientIds([]);
			return;
		}
		setSelectedGiftRecipientIds((prev) => {
			const validIds = new Set(liveStageRecipients.map((r) => r.id));
			const kept = prev.filter((id) => validIds.has(id));
			if (kept.length > 0) return kept;
			if (giftRecipientUser && validIds.has(giftRecipientUser.id)) return [giftRecipientUser.id];
			return [liveStageRecipients[0].id];
		});
	}, [
		isMultiGuestStageActive,
		liveStageRecipients,
		giftRecipientUser
	]);
	(0, import_react.useEffect)(() => {
		if (!selectedGuestForHostControl) return;
		const updated = liveGuests.find((g) => g.userId === selectedGuestForHostControl.userId) || null;
		if (!updated) setSelectedGuestForHostControl(null);
		else if (updated.updatedAtMs !== selectedGuestForHostControl.updatedAtMs) setSelectedGuestForHostControl(updated);
	}, [liveGuests, selectedGuestForHostControl]);
	const guestRtcSignalCacheRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const myActiveGuestRtcAnnounceRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const streamId = activeStream?.id;
		guestRtcSignalCacheRef.current.clear();
		if (!streamId) {
			setLiveGuests([]);
			return;
		}
		const unsub = subscribeToLiveGuests(streamId, (guests) => {
			const presentUids = new Set(guests.map((g) => g.userId));
			guestRtcSignalCacheRef.current.forEach((_val, cachedUid) => {
				if (!presentUids.has(cachedUid)) guestRtcSignalCacheRef.current.delete(cachedUid);
			});
			const merged = guests.map((g) => {
				const cached = guestRtcSignalCacheRef.current.get(g.userId);
				if (!cached) return g;
				const firestoreHasRtc = Boolean(g.sfuSessionId || g.agoraChannelName || g.publishedTracks && g.publishedTracks.length > 0);
				const wsIsNewer = cached.sentAtMs > (g.updatedAtMs || 0);
				if (!firestoreHasRtc || wsIsNewer) return {
					...g,
					...cached.publishStreamId ? { publishStreamId: cached.publishStreamId } : {},
					...cached.rtcEngine ? { rtcEngine: cached.rtcEngine } : {},
					...cached.sfuSessionId ? { sfuSessionId: cached.sfuSessionId } : {},
					...cached.agoraChannelName ? { agoraChannelName: cached.agoraChannelName } : {},
					...cached.publishedTracks && cached.publishedTracks.length > 0 ? { publishedTracks: cached.publishedTracks } : {},
					...wsIsNewer && typeof cached.isMicOn === "boolean" && !g.hostMicLocked ? { isMicOn: cached.isMicOn } : {},
					...wsIsNewer && typeof cached.isVideoOn === "boolean" && !g.hostCameraLocked ? { isVideoOn: cached.isVideoOn } : {}
				};
				return g;
			});
			setLiveGuests(merged);
		});
		return () => unsub();
	}, [activeStream?.id]);
	(0, import_react.useEffect)(() => {
		if (!activeStream?.id) {
			setShowOfficialWelcome(false);
			return;
		}
		setShowOfficialWelcome(true);
		const welcomeTimer = window.setTimeout(() => {
			setShowOfficialWelcome(false);
		}, 5e3);
		return () => window.clearTimeout(welcomeTimer);
	}, [broadcastSessionKey]);
	(0, import_react.useEffect)(() => {
		const streamId = activeStream?.id;
		if (!streamId) {
			setHostGuestInvites([]);
			setMyIncomingGuestInvite(null);
			setWsIncomingGuestInvite(null);
			return;
		}
		if (isHost) {
			setMyIncomingGuestInvite(null);
			setWsIncomingGuestInvite(null);
			return subscribeToHostGuestInvites(streamId, setHostGuestInvites);
		}
		setHostGuestInvites([]);
		return subscribeToMyGuestInvite(streamId, myEffectiveUid, (inv) => {
			setMyIncomingGuestInvite(inv);
			if (inv && inv.status !== "pending") setWsIncomingGuestInvite((prev) => prev && prev.inviteId === inv.inviteId ? null : prev);
		});
	}, [
		activeStream?.id,
		isHost,
		myEffectiveUid
	]);
	const effectiveIncomingGuestInvite = (0, import_react.useMemo)(() => {
		if (myIncomingGuestInvite && myIncomingGuestInvite.status === "pending") return myIncomingGuestInvite;
		if (wsIncomingGuestInvite && wsIncomingGuestInvite.status === "pending" && (!myIncomingGuestInvite || myIncomingGuestInvite.inviteId !== wsIncomingGuestInvite.inviteId)) return wsIncomingGuestInvite;
		return null;
	}, [myIncomingGuestInvite, wsIncomingGuestInvite]);
	const resolvedHostRtcEngineRef = (0, import_react.useRef)(activeStream?.rtcEngine);
	if (activeStream?.rtcEngine) resolvedHostRtcEngineRef.current = activeStream.rtcEngine;
	else if (activeStream?.agoraChannelName || String(activeStream?.sfuSessionId || "").startsWith("agora:")) resolvedHostRtcEngineRef.current = "agora";
	else if (String(activeStream?.sfuSessionId || "").startsWith("builtin_webrtc:")) resolvedHostRtcEngineRef.current = "builtin_webrtc";
	const recoverAllLiveAudioPlayback = (0, import_react.useCallback)((forceRestartAgora = false) => {
		audioManager.unlock();
		if (activeRole === "viewer" && !isRemoteAudioMuted) {
			if (activeStream?.id) {
				liveRtcRouter.setViewerAudioMuted(activeStream.id, false);
				liveRtcRouter.resumeViewerAudio(activeStream.id, forceRestartAgora);
			}
			if (remoteAudioRef.current && activeStream?.id && !liveRtcRouter.isStreamAudioManagedByEngine(activeStream.id)) {
				remoteAudioRef.current.muted = false;
				remoteAudioRef.current.volume = 1;
				remoteAudioRef.current.play().catch(() => {});
			}
		}
		liveGuestsRef.current.forEach((g) => {
			if (g.userId !== myEffectiveUid && g.publishStreamId && g.isMicOn && !g.hostMicLocked) {
				if (!(activeRole === "viewer" && isRemoteAudioMuted)) {
					liveRtcRouter.setViewerAudioMuted(g.publishStreamId, false);
					liveRtcRouter.resumeViewerAudio(g.publishStreamId, forceRestartAgora);
				}
			}
		});
		if (activeRole === "host" || !isRemoteAudioMuted) {
			liveRtcRouter.resumeAllViewerAudio(forceRestartAgora);
			if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("alphamate-unlock-live-audio", { detail: { forceRestart: forceRestartAgora } }));
		}
	}, [
		activeRole,
		activeStream?.id,
		isRemoteAudioMuted,
		myEffectiveUid
	]);
	const myGuestPublishId = myGuestSeat?.publishStreamId || "";
	const myGuestSlotIndex = typeof myGuestSeat?.slotIndex === "number" ? myGuestSeat.slotIndex : -1;
	(0, import_react.useEffect)(() => {
		if (isHost || !activeStream?.id || !myGuestPublishId || myGuestSlotIndex < 0) {
			setMyLocalGuestStream(null);
			return;
		}
		let cancelled = false;
		const streamId = activeStream.id;
		const publishStreamId = myGuestPublishId;
		const slotIdx = myGuestSlotIndex;
		const recoveryTimers = [];
		let publishedRtcSnapshot = null;
		const scheduleAudioRecoveryBurst = () => {
			if (cancelled) return;
			recoverAllLiveAudioPlayback(true);
			recoveryTimers.push(window.setTimeout(() => {
				if (!cancelled) recoverAllLiveAudioPlayback(true);
			}, 450), window.setTimeout(() => {
				if (!cancelled) recoverAllLiveAudioPlayback(true);
			}, 1250));
		};
		const pushSeatMediaState = (fields, retriesLeft = 2) => {
			if (cancelled) return;
			updateOwnGuestSeatState(streamId, slotIdx, fields).catch((err) => {
				if (cancelled) return;
				if (retriesLeft > 0) {
					const retryDelay = retriesLeft === 2 ? 450 : 1200;
					recoveryTimers.push(window.setTimeout(() => {
						if (!cancelled) pushSeatMediaState(fields, retriesLeft - 1);
					}, retryDelay));
				} else console.warn("[Solo Live Guest] Seat RTC state update failed after retries:", err);
			});
		};
		const broadcastGuestRtcReady = (meta) => {
			if (cancelled) return;
			publishedRtcSnapshot = {
				rtcEngine: meta.rtcEngine,
				sfuSessionId: meta.sfuSessionId,
				agoraChannelName: meta.agoraChannelName,
				publishedTracks: meta.publishedTracks
			};
			const sendNow = () => {
				if (cancelled || !publishedRtcSnapshot?.rtcEngine) return;
				realtimeSocket.sendRoomSignal("live", streamId, {
					type: "multi_guest_rtc_ready",
					userId: myEffectiveUid,
					slotIndex: slotIdx,
					publishStreamId,
					rtcEngine: publishedRtcSnapshot.rtcEngine,
					sfuSessionId: publishedRtcSnapshot.sfuSessionId,
					agoraChannelName: publishedRtcSnapshot.agoraChannelName,
					publishedTracks: publishedRtcSnapshot.publishedTracks,
					...typeof meta.isMicOn === "boolean" ? { isMicOn: meta.isMicOn } : {},
					...typeof meta.isVideoOn === "boolean" ? { isVideoOn: meta.isVideoOn } : {},
					sentAtMs: Date.now()
				});
			};
			myActiveGuestRtcAnnounceRef.current = sendNow;
			sendNow();
		};
		const startGuestPublisher = async () => {
			try {
				const preferredGuestEngine = resolvedHostRtcEngineRef.current;
				const result = await liveRtcRouter.startSoloLiveHost({
					streamId: publishStreamId,
					hostId: myEffectiveUid,
					parentStreamId: streamId,
					isGuestPublisher: true,
					facing: "user",
					isVideoOn: true,
					isMicOn: true,
					preferredEngine: preferredGuestEngine,
					onLocalStreamReady: (localStream) => {
						if (cancelled) return;
						setMyLocalGuestStream(localStream);
						scheduleAudioRecoveryBurst();
					},
					onPublishedEarly: (early) => {
						if (cancelled) return;
						setMyLocalGuestStream(early.stream);
						broadcastGuestRtcReady({
							rtcEngine: early.rtcEngine,
							sfuSessionId: early.sfuSessionId,
							agoraChannelName: early.agoraChannelName,
							publishedTracks: early.publishedTracks
						});
						pushSeatMediaState({
							rtcEngine: early.rtcEngine,
							sfuSessionId: early.sfuSessionId,
							agoraChannelName: early.agoraChannelName,
							publishedTracks: early.publishedTracks,
							connectionStatus: "connected",
							lastHeartbeatMs: Date.now()
						});
					},
					onConnectionStateChange: (connState) => {
						if (cancelled) return;
						pushSeatMediaState({
							connectionStatus: connState === "connected" ? "connected" : connState === "reconnecting" || connState === "disconnected" ? "reconnecting" : "connecting",
							lastHeartbeatMs: Date.now()
						});
					},
					onReconnected: ({ stream, sfuSessionId, publishedTracks }) => {
						if (cancelled) return;
						setMyLocalGuestStream(stream);
						const activeEngine = liveRtcRouter.getHostEngine(publishStreamId);
						broadcastGuestRtcReady({
							rtcEngine: activeEngine,
							...sfuSessionId ? { sfuSessionId } : {},
							...publishedTracks && publishedTracks.length > 0 ? { publishedTracks } : {}
						});
						pushSeatMediaState({
							...sfuSessionId ? { sfuSessionId } : {},
							...publishedTracks && publishedTracks.length > 0 ? { publishedTracks } : {},
							connectionStatus: "connected",
							lastHeartbeatMs: Date.now()
						});
						scheduleAudioRecoveryBurst();
					}
				});
				if (cancelled) {
					liveRtcRouter.stopHostBroadcast(publishStreamId).catch(() => {});
					return;
				}
				setMyLocalGuestStream(result.stream);
				setMyLocalGuestMicOn(result.isMicOn);
				setMyLocalGuestVideoOn(result.isVideoOn);
				broadcastGuestRtcReady({
					rtcEngine: result.rtcEngine,
					sfuSessionId: result.sfuSessionId,
					agoraChannelName: result.agoraChannelName,
					publishedTracks: result.publishedTracks,
					isMicOn: result.isMicOn,
					isVideoOn: result.isVideoOn
				});
				pushSeatMediaState({
					rtcEngine: result.rtcEngine,
					sfuSessionId: result.sfuSessionId,
					agoraChannelName: result.agoraChannelName,
					publishedTracks: result.publishedTracks,
					isMicOn: result.isMicOn,
					isVideoOn: result.isVideoOn,
					connectionStatus: "connected",
					lastHeartbeatMs: Date.now()
				});
				scheduleAudioRecoveryBurst();
			} catch (err) {
				if (cancelled) return;
				console.warn("[Solo Live Guest] Could not publish camera/mic stream:", err);
				const msg = String(err?.message || "");
				const isPerm = err?.code === "MEDIA_PERMISSION_DENIED" || err?.name === "NotAllowedError" || /permission/i.test(msg);
				showToast(isPerm ? "Camera/Mic permission denied. Please allow access to join as Video Guest." : "Could not connect Guest video stream. Leaving seat cleanly.");
				removeLiveGuestSlot(streamId, slotIdx);
			}
		};
		startGuestPublisher();
		const hbTimer = window.setInterval(() => {
			if (cancelled) return;
			pushSeatMediaState({
				...publishedRtcSnapshot || {},
				lastHeartbeatMs: Date.now()
			}, 0);
		}, GUEST_HEARTBEAT_INTERVAL_MS);
		const unsubWsGuestReconnect = realtimeSocket.onConnectionChange((status) => {
			if (!cancelled && status === "connected" && myActiveGuestRtcAnnounceRef.current) myActiveGuestRtcAnnounceRef.current();
		});
		const handleGuestPageHide = () => {
			realtimeSocket.sendRoomSignal("live", streamId, {
				type: "multi_guest_left",
				userId: myEffectiveUid,
				slotIndex: slotIdx,
				sentAtMs: Date.now()
			});
			liveRtcRouter.stopHostBroadcast(publishStreamId, true).catch(() => {});
		};
		window.addEventListener("pagehide", handleGuestPageHide);
		return () => {
			cancelled = true;
			myActiveGuestRtcAnnounceRef.current = null;
			unsubWsGuestReconnect();
			recoveryTimers.forEach((t) => window.clearTimeout(t));
			window.clearInterval(hbTimer);
			window.removeEventListener("pagehide", handleGuestPageHide);
			realtimeSocket.sendRoomSignal("live", streamId, {
				type: "multi_guest_left",
				userId: myEffectiveUid,
				slotIndex: slotIdx,
				sentAtMs: Date.now()
			});
			setMyLocalGuestStream(null);
			liveRtcRouter.stopHostBroadcast(publishStreamId).catch(() => {});
		};
	}, [
		isHost,
		activeStream?.id,
		myGuestPublishId,
		myGuestSlotIndex,
		myEffectiveUid
	]);
	const prevHostMicLockedRef = (0, import_react.useRef)(false);
	const prevHostCamLockedRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (!myGuestSeat) {
			prevHostMicLockedRef.current = false;
			prevHostCamLockedRef.current = false;
			return;
		}
		if (myGuestSeat.hostMicLocked) {
			liveRtcRouter.setHostMicState(myGuestSeat.publishStreamId, false);
			setMyLocalGuestMicOn(false);
			if (!prevHostMicLockedRef.current) showToast("🔒 Host muted and locked your microphone.");
		} else if (prevHostMicLockedRef.current) showToast("🔓 Host unlocked your microphone. You can unmute now.");
		prevHostMicLockedRef.current = myGuestSeat.hostMicLocked;
		if (myGuestSeat.hostCameraLocked) {
			liveRtcRouter.setHostCameraState(myGuestSeat.publishStreamId, false);
			setMyLocalGuestVideoOn(false);
			if (!prevHostCamLockedRef.current) showToast("🔒 Host disabled and locked your camera.");
		} else if (prevHostCamLockedRef.current) showToast("🔓 Host unlocked your camera. You can enable it now.");
		prevHostCamLockedRef.current = myGuestSeat.hostCameraLocked;
	}, [
		myGuestSeat?.hostMicLocked,
		myGuestSeat?.hostCameraLocked,
		myGuestSeat?.publishStreamId
	]);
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
	const handleSendMultiGuestInvite = async (targetUser, preferredSlot) => {
		if (!isHost || !activeStream) return;
		if (isInCoHost1v1) {
			showToast("End 1v1 Co-Host first before inviting Multi-Guests.");
			return;
		}
		const resolvedTarget = String(targetUser.id || "").startsWith("user_") ? realViewersList.find((v) => v.displayName === targetUser.displayName) || targetUser : targetUser;
		const res = await sendSoloLiveGuestInvite({
			stream: activeStream,
			hostUser: {
				...currentUser,
				id: myEffectiveUid
			},
			targetUser: resolvedTarget,
			currentGuests: liveGuests,
			preferredSlotIndex: preferredSlot
		});
		if (!res.ok) {
			showToast(res.reason || "Could not send Guest invitation.");
			return;
		}
		showToast(`Guest invitation sent to ${resolvedTarget.displayName}! 🎥`);
		setTargetInviteSlotIndex(null);
	};
	const handleAcceptMultiGuestInvite = async (invite) => {
		if (!activeStream?.id || acceptingGuestInvite) return;
		setAcceptingGuestInvite(true);
		setGuestInviteAcceptError(null);
		try {
			const res = await acceptSoloLiveGuestInvite({
				streamId: activeStream.id,
				hostId: invite.hostId || activeStream.host.id,
				inviteeUser: {
					...currentUser,
					id: myEffectiveUid
				},
				preferredSlotIndex: invite.slotIndex,
				initialRtcEngine: resolvedHostRtcEngineRef.current || activeStream.rtcEngine
			});
			if (!res.ok) {
				const reason = res.reason || "Could not join Guest Stage. Please try again.";
				setGuestInviteAcceptError(reason);
				showToast(reason);
				if (/cancelled|expired|declined/i.test(reason)) {
					setWsIncomingGuestInvite(null);
					setMyIncomingGuestInvite(null);
				}
			} else {
				setGuestInviteAcceptError(null);
				setWsIncomingGuestInvite(null);
				setMyIncomingGuestInvite(null);
				if (res.seat) {
					const claimed = res.seat;
					setLiveGuests((prev) => {
						return [...prev.filter((g) => g.userId !== claimed.userId && g.slotIndex !== claimed.slotIndex), claimed].sort((a, b) => a.slotIndex - b.slotIndex);
					});
				}
				showToast("Joined Live Guest Video Stage! 🎥✨");
			}
		} finally {
			setAcceptingGuestInvite(false);
		}
	};
	const handleRejectMultiGuestInvite = async (invite) => {
		if (!activeStream?.id) return;
		setGuestInviteAcceptError(null);
		setWsIncomingGuestInvite(null);
		setMyIncomingGuestInvite(null);
		await declineOrExpireGuestInvite(activeStream.id, myEffectiveUid, "rejected");
		showToast("Guest invitation declined.");
	};
	const handleExpireMultiGuestInvite = (0, import_react.useCallback)((invite) => {
		if (!activeStream?.id || invite.status !== "pending") return;
		setGuestInviteAcceptError(null);
		setWsIncomingGuestInvite((prev) => prev?.inviteId === invite.inviteId ? null : prev);
		setMyIncomingGuestInvite((prev) => prev?.inviteId === invite.inviteId ? null : prev);
		declineOrExpireGuestInvite(activeStream.id, myEffectiveUid, "expired");
	}, [activeStream?.id, myEffectiveUid]);
	const handleGuestToggleMic = async () => {
		if (!activeStream?.id || !myGuestSeat) return;
		if (myGuestSeat.hostMicLocked) {
			showToast("🔒 Your microphone is locked by the Host.");
			return;
		}
		const nextMic = !myLocalGuestMicOn;
		setMyLocalGuestMicOn(nextMic);
		liveRtcRouter.setHostMicState(myGuestSeat.publishStreamId, nextMic);
		realtimeSocket.sendRoomSignal("live", activeStream.id, {
			type: "live_media_state",
			scope: "guest",
			userId: myEffectiveUid,
			slotIndex: myGuestSeat.slotIndex,
			isMicOn: nextMic,
			sentAtMs: Date.now()
		});
		realtimeSocket.sendRoomSignal("live", activeStream.id, {
			type: "multi_guest_media_state",
			userId: myEffectiveUid,
			slotIndex: myGuestSeat.slotIndex,
			isMicOn: nextMic,
			sentAtMs: Date.now()
		});
		await updateOwnGuestSeatState(activeStream.id, myGuestSeat.slotIndex, { isMicOn: nextMic }).catch(() => {});
		showToast(nextMic ? "Guest Mic On 🎙️" : "Guest Mic Muted 🔇");
	};
	const handleGuestToggleCamera = async () => {
		if (!activeStream?.id || !myGuestSeat) return;
		if (myGuestSeat.hostCameraLocked) {
			showToast("🔒 Your camera is disabled by the Host.");
			return;
		}
		const nextCam = !myLocalGuestVideoOn;
		setMyLocalGuestVideoOn(nextCam);
		liveRtcRouter.setHostCameraState(myGuestSeat.publishStreamId, nextCam);
		realtimeSocket.sendRoomSignal("live", activeStream.id, {
			type: "live_media_state",
			scope: "guest",
			userId: myEffectiveUid,
			slotIndex: myGuestSeat.slotIndex,
			isVideoOn: nextCam,
			sentAtMs: Date.now()
		});
		realtimeSocket.sendRoomSignal("live", activeStream.id, {
			type: "multi_guest_media_state",
			userId: myEffectiveUid,
			slotIndex: myGuestSeat.slotIndex,
			isVideoOn: nextCam,
			sentAtMs: Date.now()
		});
		await updateOwnGuestSeatState(activeStream.id, myGuestSeat.slotIndex, { isVideoOn: nextCam }).catch(() => {});
		showToast(nextCam ? "Guest Camera On 📹" : "Guest Camera Off 📷");
	};
	const handleGuestFlipCamera = async () => {
		if (!myGuestSeat) return;
		const nextFacing = myLocalGuestFacing === "user" ? "environment" : "user";
		try {
			const flipped = await liveRtcRouter.flipCamera(myGuestSeat.publishStreamId);
			setMyLocalGuestFacing(nextFacing);
			if (flipped) setMyLocalGuestStream(flipped);
			showToast(nextFacing === "user" ? "Front Camera 🤳" : "Rear Camera 📷");
		} catch {
			showToast("Unable to switch camera on this device.");
		}
	};
	const handleGuestLeaveSeat = async () => {
		if (!activeStream?.id || !myGuestSeat) return;
		const slotIdx = myGuestSeat.slotIndex;
		const pubId = myGuestSeat.publishStreamId;
		realtimeSocket.sendRoomSignal("live", activeStream.id, {
			type: "multi_guest_left",
			userId: myEffectiveUid,
			slotIndex: slotIdx,
			sentAtMs: Date.now()
		});
		await removeLiveGuestSlot(activeStream.id, slotIdx);
		await liveRtcRouter.stopHostBroadcast(pubId).catch(() => {});
		setMyLocalGuestStream(null);
		window.setTimeout(() => recoverAllLiveAudioPlayback(true), 350);
		showToast("Left Guest Video Stage. Returned to audience.");
	};
	const handleRespondToSpotlight = async (accept) => {
		if (!activeStream?.id || !myGuestSeat || respondingSpotlight) return;
		setRespondingSpotlight(true);
		try {
			await respondToSpotlightRequest(activeStream.id, myGuestSeat.slotIndex, accept);
			showToast(accept ? "✨ You are now on the Main Spotlight Screen!" : "Spotlight request declined.");
		} catch {
			showToast("Could not update Spotlight status.");
		} finally {
			setRespondingSpotlight(false);
		}
	};
	const handleHostGuestAction = async (guest, action) => {
		if (!isHost || !activeStream?.id) return;
		setGuestControlBusyAction(action);
		try {
			if (action === "spotlight") {
				await hostControlLiveGuest(activeStream.id, guest.slotIndex, "request_spotlight", liveGuests);
				showToast(`Spotlight permission request sent to ${guest.displayName} ✨`);
			} else if (action === "remove_spotlight") {
				await hostControlLiveGuest(activeStream.id, guest.slotIndex, "remove_spotlight", liveGuests);
				showToast(`${guest.displayName} returned to Guest Grid.`);
			} else if (action === "toggle_mic") {
				const nextLock = !guest.hostMicLocked;
				await hostControlLiveGuest(activeStream.id, guest.slotIndex, nextLock ? "lock_mute" : "unlock_mute");
				showToast(nextLock ? `🔒 Muted & locked ${guest.displayName}'s mic.` : `🔓 Unlocked ${guest.displayName}'s mic.`);
			} else if (action === "toggle_cam") {
				const nextLock = !guest.hostCameraLocked;
				await hostControlLiveGuest(activeStream.id, guest.slotIndex, nextLock ? "lock_camera_off" : "unlock_camera");
				showToast(nextLock ? `🔒 Disabled & locked ${guest.displayName}'s camera.` : `🔓 Enabled ${guest.displayName}'s camera.`);
			} else if (action === "remove") {
				await removeLiveGuestSlot(activeStream.id, guest.slotIndex);
				setSelectedGuestForHostControl(null);
				showToast(`Removed ${guest.displayName} from Guest Stage.`);
			}
		} catch (err) {
			console.warn("[HostGuestControl] Action failed:", err);
			showToast("Action failed. Please try again.");
		} finally {
			setGuestControlBusyAction(null);
		}
	};
	const openGiftDrawerForParticipant = (participant) => {
		setGiftRecipientUser({
			id: participant.id,
			uniqueId: participant.uniqueId || participant.id,
			username: participant.displayName.toLowerCase().replace(/\s+/g, "") || "user",
			displayName: participant.displayName,
			avatar: participant.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
			bio: "",
			followersCount: 0,
			followingCount: 0,
			likesCount: 0,
			level: participant.level ?? 1,
			xp: 0,
			nextLevelXp: 1e3,
			vipTier: participant.vipTier ?? 0,
			coins: 0,
			diamonds: 0,
			isVerified: false,
			isHost: Boolean(participant.isHost)
		});
		if (isMultiGuestStageActive) setSelectedGiftRecipientIds([participant.id]);
		setShowGiftDrawer(true);
	};
	const handleToggleGiftRecipient = (0, import_react.useCallback)((userId) => {
		setSelectedGiftRecipientIds((prev) => prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]);
	}, []);
	const handleToggleSelectAllGiftRecipients = (0, import_react.useCallback)(() => {
		setSelectedGiftRecipientIds((prev) => {
			const allIds = liveStageRecipients.map((r) => r.id);
			if (allIds.length === 0) return [];
			return allIds.every((id) => prev.includes(id)) ? [] : allIds;
		});
	}, [liveStageRecipients]);
	const attachStreamToVideoSafely = (0, import_react.useCallback)((videoEl, stream, muted = true, videoOnly = false) => {
		if (!videoEl || !stream || !videoEl.isConnected) return;
		try {
			const liveVideoTracks = stream.getVideoTracks().filter((t) => t.readyState === "live" && t.enabled !== false);
			const videoSig = liveVideoTracks.map((t) => t.id).join(",");
			const prevSig = videoEl.dataset.attachedVideoSig || "";
			if (videoOnly) {
				if (liveVideoTracks.length === 0) {
					if (videoEl.srcObject !== null) videoEl.srcObject = null;
					videoEl.dataset.attachedVideoSig = "";
					return;
				}
				if (prevSig !== videoSig || !videoEl.srcObject) {
					videoEl.srcObject = new MediaStream(liveVideoTracks);
					videoEl.dataset.attachedVideoSig = videoSig;
				}
				liveVideoTracks.forEach((track) => {
					track.onunmute = () => {
						if (videoEl.isConnected && videoEl.paused) videoEl.play().catch(() => {});
					};
				});
			} else if (videoEl.srcObject !== stream || videoSig && prevSig !== videoSig) {
				videoEl.srcObject = stream;
				videoEl.dataset.attachedVideoSig = videoSig;
			}
			videoEl.muted = muted;
			if (videoEl.paused || videoEl.readyState < 2) {
				const playPromise = videoEl.play();
				if (playPromise && typeof playPromise.catch === "function") playPromise.catch(() => {});
			}
		} catch {}
	}, []);
	const detachVideoElementSafely = (0, import_react.useCallback)((videoEl) => {
		if (!videoEl) return;
		try {
			videoEl.pause();
			if (videoEl.srcObject !== null) videoEl.srcObject = null;
			videoEl.dataset.attachedVideoSig = "";
			videoEl.removeAttribute("src");
			videoEl.load();
		} catch {}
	}, []);
	const isCameraActive = activeRole === "host" ? isHostVideoOn : isRemoteVideoOn;
	const isMicActive = activeRole === "host" ? isHostMicOn : isRemoteMicOn;
	(0, import_react.useEffect)(() => {
		setBeautyConfig({ ...DEFAULT_LIVE_BEAUTY_CONFIG });
		setIsComparingOriginal(false);
		setBeautyMediaStream(null);
		beautyPublishedTrackIdRef.current = null;
		if (beautyPipelineRef.current) beautyPipelineRef.current.stop();
	}, [activeStream?.id]);
	(0, import_react.useEffect)(() => {
		const streamId = activeStream?.id;
		const rawStream = localHostStreamRef.current;
		const effectiveConfig = isComparingOriginal ? {
			...DEFAULT_LIVE_BEAUTY_CONFIG,
			zoom: beautyConfig.zoom,
			panX: beautyConfig.panX,
			panY: beautyConfig.panY,
			fitMode: beautyConfig.fitMode
		} : beautyConfig;
		if (!(activeRole === "host" && Boolean(streamId) && isHostVideoOn && Boolean(rawStream && rawStream.getVideoTracks()[0]?.readyState === "live") && isBeautyConfigActive(effectiveConfig)) || !rawStream || !streamId) {
			if (beautyPipelineRef.current?.isRunning()) beautyPipelineRef.current.stop();
			if (beautyPublishedTrackIdRef.current && streamId) {
				beautyPublishedTrackIdRef.current = null;
				liveRtcRouter.replaceHostVideoTrack(streamId, null).catch(() => {});
			}
			setBeautyMediaStream((prev) => prev ? null : prev);
			if (activeRole === "host" && isHostVideoOn && hostVideoRef.current && rawStream) attachStreamToVideoSafely(hostVideoRef.current, rawStream, true);
			return;
		}
		if (!beautyPipelineRef.current) beautyPipelineRef.current = new LiveBeautyPipeline();
		const pipeline = beautyPipelineRef.current;
		pipeline.updateConfig(effectiveConfig);
		let cancelled = false;
		pipeline.start(rawStream, effectiveConfig).then((processedStream) => {
			if (cancelled || !processedStream) return;
			setBeautyMediaStream((prev) => prev === processedStream ? prev : processedStream);
			if (hostVideoRef.current) attachStreamToVideoSafely(hostVideoRef.current, processedStream, true);
			const processedTrack = processedStream.getVideoTracks()[0] || null;
			if (processedTrack && beautyPublishedTrackIdRef.current !== processedTrack.id) {
				beautyPublishedTrackIdRef.current = processedTrack.id;
				liveRtcRouter.replaceHostVideoTrack(streamId, processedTrack).catch(() => {});
			}
		});
		return () => {
			cancelled = true;
		};
	}, [
		activeRole,
		activeStream?.id,
		isHostVideoOn,
		beautyConfig,
		isComparingOriginal,
		hostRawCameraTick,
		attachStreamToVideoSafely
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			beautyPipelineRef.current?.stop();
			beautyPipelineRef.current = null;
			beautyPublishedTrackIdRef.current = null;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const stream = beautyMediaStream || localHostMediaStream || localHostStreamRef.current;
		if (!Boolean(isHostVideoOn && stream && stream.getVideoTracks().some((t) => t.readyState === "live" && t.enabled !== false))) setHostVideoReady(false);
		else if (hostVideoRef.current && hostVideoRef.current.readyState >= 2 && hostVideoRef.current.videoWidth > 0) setHostVideoReady(true);
	}, [
		isHostVideoOn,
		beautyMediaStream,
		localHostMediaStream,
		hostRawCameraTick,
		isInCoHost1v1
	]);
	(0, import_react.useEffect)(() => {
		const stream = remoteMediaStream || remoteStreamRef.current;
		if (!Boolean(isRemoteVideoOn && stream && stream.getVideoTracks().some((t) => t.readyState === "live" && t.enabled !== false))) setRemoteVideoReady(false);
		else if (remoteVideoRef.current && remoteVideoRef.current.readyState >= 2 && remoteVideoRef.current.videoWidth > 0) setRemoteVideoReady(true);
	}, [
		isRemoteVideoOn,
		remoteMediaStream,
		remoteTrackTick,
		isInCoHost1v1
	]);
	(0, import_react.useEffect)(() => {
		const stream = partnerMediaStream || partnerStreamRef.current;
		if (!Boolean(isInCoHost1v1 && partnerIsVideoOn && stream && stream.getVideoTracks().some((t) => t.readyState === "live" && t.enabled !== false))) setPartnerVideoReady(false);
		else if (partnerVideoRef.current && partnerVideoRef.current.readyState >= 2 && partnerVideoRef.current.videoWidth > 0) setPartnerVideoReady(true);
	}, [
		isInCoHost1v1,
		partnerIsVideoOn,
		partnerMediaStream,
		partnerTrackTick
	]);
	(0, import_react.useEffect)(() => {
		const activeViewerStream = remoteMediaStream || remoteStreamRef.current;
		if (activeRole === "viewer" && isRemoteVideoOn && remoteVideoRef.current && activeViewerStream) attachStreamToVideoSafely(remoteVideoRef.current, activeViewerStream, true, true);
		const hostDisplayStream = beautyMediaStream || localHostMediaStream || localHostStreamRef.current;
		if (activeRole === "host" && isHostVideoOn && hostVideoRef.current && hostDisplayStream) attachStreamToVideoSafely(hostVideoRef.current, hostDisplayStream, true, false);
		if (isInCoHost1v1 && partnerIsVideoOn && partnerVideoRef.current && (partnerMediaStream || partnerStreamRef.current)) attachStreamToVideoSafely(partnerVideoRef.current, partnerMediaStream || partnerStreamRef.current, true, true);
	}, [
		activeRole,
		isHostVideoOn,
		isRemoteVideoOn,
		isInCoHost1v1,
		isMultiGuestStageActive,
		hostRawCameraTick,
		localHostMediaStream,
		partnerIsVideoOn,
		beautyMediaStream,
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
			if (detail.mediaType === "video" && detail.action === "unpublished") setRemoteVideoReady(false);
		};
		window.addEventListener("alphamate-live-remote-track", handleTrackEvent);
		return () => window.removeEventListener("alphamate-live-remote-track", handleTrackEvent);
	}, [activeStream?.id, activeRole]);
	(0, import_react.useEffect)(() => {
		if (activeRole !== "viewer" || !activeStream?.id) return;
		const streamId = activeStream.id;
		const audioEl = remoteAudioRef.current;
		const source = remoteMediaStream || remoteStreamRef.current;
		if (liveRtcRouter.isStreamAudioManagedByEngine(streamId)) {
			if (audioEl) {
				audioEl.muted = true;
				audioEl.pause();
				audioEl.srcObject = null;
				audioEl.dataset.attachedAudioSig = "";
			}
			liveRtcRouter.setViewerAudioMuted(streamId, isRemoteAudioMuted);
			if (!isRemoteAudioMuted) liveRtcRouter.resumeViewerAudio(streamId);
			const onUnlock = (ev) => {
				if (!isRemoteAudioMuted) {
					const forceRestart = Boolean(ev?.detail?.forceRestart);
					liveRtcRouter.setViewerAudioMuted(streamId, false);
					liveRtcRouter.resumeViewerAudio(streamId, forceRestart);
					setAutoplayBlocked(false);
				}
			};
			window.addEventListener("alphamate-unlock-live-audio", onUnlock);
			window.addEventListener("pointerdown", onUnlock, { passive: true });
			window.addEventListener("touchstart", onUnlock, { passive: true });
			window.addEventListener("click", onUnlock, { passive: true });
			return () => {
				window.removeEventListener("alphamate-unlock-live-audio", onUnlock);
				window.removeEventListener("pointerdown", onUnlock);
				window.removeEventListener("touchstart", onUnlock);
				window.removeEventListener("click", onUnlock);
			};
		}
		if (!audioEl || !source) return;
		const syncAudioTracks = () => {
			const liveAudioTracks = source.getAudioTracks().filter((t) => t.readyState === "live");
			liveAudioTracks.forEach((track) => {
				track.enabled = !isRemoteAudioMuted;
			});
			const audioSig = liveAudioTracks.map((t) => t.id).join(",");
			const prevSig = audioEl.dataset.attachedAudioSig || "";
			if (liveAudioTracks.length > 0 && (prevSig !== audioSig || !audioEl.srcObject)) {
				audioEl.srcObject = new MediaStream(liveAudioTracks);
				audioEl.dataset.attachedAudioSig = audioSig;
			}
			audioEl.autoplay = !isRemoteAudioMuted;
			audioEl.muted = isRemoteAudioMuted;
			audioEl.volume = isRemoteAudioMuted ? 0 : 1;
			return liveAudioTracks.length > 0;
		};
		const attemptAudioPlayback = () => {
			if (isRemoteAudioMuted) {
				setAutoplayBlocked(false);
				return;
			}
			if (!syncAudioTracks()) return;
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
		const onUnlockGesture = () => {
			if (isRemoteAudioMuted) return;
			if (audioEl.paused || audioEl.muted || !audioEl.srcObject) attemptAudioPlayback();
		};
		syncAudioTracks();
		const tracks = source.getAudioTracks();
		tracks.forEach((track) => track.addEventListener("unmute", attemptAudioPlayback));
		source.addEventListener("addtrack", onAddTrack);
		audioEl.addEventListener("canplay", attemptAudioPlayback);
		audioEl.addEventListener("playing", onPlaying);
		window.addEventListener("alphamate-unlock-live-audio", onUnlockGesture);
		window.addEventListener("pointerdown", onUnlockGesture, { passive: true });
		window.addEventListener("touchstart", onUnlockGesture, { passive: true });
		window.addEventListener("click", onUnlockGesture, { passive: true });
		attemptAudioPlayback();
		const watchdog = window.setInterval(() => {
			if (!isRemoteAudioMuted && audioEl.isConnected && (audioEl.paused || audioEl.muted)) attemptAudioPlayback();
		}, 2500);
		return () => {
			window.clearInterval(watchdog);
			source.removeEventListener("addtrack", onAddTrack);
			tracks.forEach((track) => track.removeEventListener("unmute", attemptAudioPlayback));
			audioEl.removeEventListener("canplay", attemptAudioPlayback);
			audioEl.removeEventListener("playing", onPlaying);
			window.removeEventListener("alphamate-unlock-live-audio", onUnlockGesture);
			window.removeEventListener("pointerdown", onUnlockGesture);
			window.removeEventListener("touchstart", onUnlockGesture);
			window.removeEventListener("click", onUnlockGesture);
		};
	}, [
		activeRole,
		activeStream?.id,
		isRemoteAudioMuted,
		remoteMediaStream,
		remoteTrackTick
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			const audioEl = remoteAudioRef.current;
			if (audioEl) {
				audioEl.pause();
				audioEl.srcObject = null;
				audioEl.dataset.attachedAudioSig = "";
			}
		};
	}, [activeRole, activeStream?.id]);
	const schedulePersistPkScores = (0, import_react.useCallback)((nextPk) => {
		if (!isHostRef.current || !activeStream?.id) return;
		if (pkScorePersistTimerRef.current) clearTimeout(pkScorePersistTimerRef.current);
		pkScorePersistTimerRef.current = setTimeout(() => {
			pkScorePersistTimerRef.current = null;
			if (!activeStream?.id) return;
			updateLiveStreamFields(activeStream.id, {
				pkLeftScore: Math.max(0, Math.floor(nextPk.hostAScore)),
				pkRightScore: Math.max(0, Math.floor(nextPk.hostBScore)),
				pkFirst2MinCoinsA: Math.max(0, Math.floor(nextPk.hostAFirst2MinCoins || 0)),
				pkFirst2MinCoinsB: Math.max(0, Math.floor(nextPk.hostBFirst2MinCoins || 0)),
				pkContributorsA: sanitizePkContributors(nextPk.hostAContributors).slice(0, 15),
				pkContributorsB: sanitizePkContributors(nextPk.hostBContributors).slice(0, 15)
			}).catch(() => {});
			announceLiveDiscoveryState(coHostStateRef.current, nextPk);
		}, 300);
	}, [activeStream?.id, announceLiveDiscoveryState]);
	const showPkResultCelebration = (0, import_react.useCallback)((result) => {
		if (result.matchId && pkResultShownMatchIdRef.current === result.matchId) return;
		if (result.matchId) pkResultShownMatchIdRef.current = result.matchId;
		if (pkBannerTimerRef.current) clearTimeout(pkBannerTimerRef.current);
		setPkWinnerBanner(result);
		pkBannerTimerRef.current = setTimeout(() => {
			setPkWinnerBanner(null);
		}, 9e3);
	}, []);
	const handleToggleMutePartnerHost = (0, import_react.useCallback)(() => {
		if (!isHostRef.current || !activeStream?.id || !coHostStateRef.current?.partnerStreamId) return;
		const partnerStreamId = coHostStateRef.current.partnerStreamId;
		const partnerName = coHostStateRef.current.partnerHost.displayName || "Co-Host";
		const nextMuted = !isPartnerMutedByHostRef.current;
		isPartnerMutedByHostRef.current = nextMuted;
		setIsPartnerMutedByHost(nextMuted);
		liveRtcRouter.setViewerAudioMuted(partnerStreamId, nextMuted);
		if (partnerAudioRef.current) {
			partnerAudioRef.current.muted = nextMuted;
			if (nextMuted) partnerAudioRef.current.pause();
			else {
				partnerAudioRef.current.volume = 1;
				partnerAudioRef.current.play().catch(() => {});
			}
		}
		const pStream = partnerStreamRef.current;
		if (pStream) pStream.getAudioTracks().forEach((t) => {
			t.enabled = !nextMuted;
		});
		updateLiveStreamFields(activeStream.id, { coHostPartnerMuted: nextMuted }).catch(() => {});
		sendLiveSignalToStream(activeStream.id, "cohost_partner_mute", {
			streamId: activeStream.id,
			muted: nextMuted,
			sentAtMs: Date.now()
		});
		showToast(nextMuted ? `Muted ${partnerName} for you & your viewers 🔇` : `Unmuted ${partnerName} for you & your viewers 🔊`);
	}, [activeStream?.id]);
	const awardPkPoints = (0, import_react.useCallback)((actualCoinsDelta, source, customEventId, contributor) => {
		if (source !== "gift") return;
		const currentPk = pkStateRef.current;
		const nowMs = Date.now();
		if (!currentPk || currentPk.status !== "active" || nowMs >= currentPk.endsAtMs) return;
		if (!activeStream?.id || actualCoinsDelta <= 0) return;
		const actualCoins = Math.max(1, Math.floor(actualCoinsDelta));
		const targetSide = activeStream.id === currentPk.hostAStreamId ? "hostA" : activeStream.id === currentPk.hostBStreamId ? "hostB" : coHostStateRef.current?.role === "hostB" ? "hostB" : "hostA";
		const eventId = customEventId || `pk_pts_gift_${nowMs}_${Math.random().toString(36).slice(2, 7)}`;
		if (seenPkScoreEventIdsRef.current.has(eventId)) return;
		seenPkScoreEventIdsRef.current.add(eventId);
		const phaseSnap = getPkPhaseState(currentPk.startedAtMs, currentPk.endsAtMs, nowMs, currentPk.hostAFirst2MinCoins || 0, currentPk.hostBFirst2MinCoins || 0);
		const activeMultiplier = targetSide === "hostA" ? phaseSnap.activeMultiplierA : phaseSnap.activeMultiplierB;
		const awardedPoints = actualCoins * activeMultiplier;
		const isFirst2Min = phaseSnap.phase === "qualifying";
		setPkState((prev) => {
			if (!prev || prev.matchId !== currentPk.matchId || prev.status !== "active") return prev;
			const updated = {
				...prev,
				hostAScore: prev.hostAScore + (targetSide === "hostA" ? awardedPoints : 0),
				hostBScore: prev.hostBScore + (targetSide === "hostB" ? awardedPoints : 0),
				hostAFirst2MinCoins: (prev.hostAFirst2MinCoins || 0) + (isFirst2Min && targetSide === "hostA" ? actualCoins : 0),
				hostBFirst2MinCoins: (prev.hostBFirst2MinCoins || 0) + (isFirst2Min && targetSide === "hostB" ? actualCoins : 0),
				hostAContributors: targetSide === "hostA" && contributor?.id ? upsertPkContributor(prev.hostAContributors || [], {
					id: contributor.id,
					displayName: contributor.displayName,
					avatar: contributor.avatar,
					level: contributor.level,
					vipTier: contributor.vipTier,
					coinsDelta: actualCoins,
					pointsDelta: awardedPoints,
					giftCountDelta: contributor.giftCount || 1,
					lastGiftIcon: contributor.lastGiftIcon
				}) : prev.hostAContributors || [],
				hostBContributors: targetSide === "hostB" && contributor?.id ? upsertPkContributor(prev.hostBContributors || [], {
					id: contributor.id,
					displayName: contributor.displayName,
					avatar: contributor.avatar,
					level: contributor.level,
					vipTier: contributor.vipTier,
					coinsDelta: actualCoins,
					pointsDelta: awardedPoints,
					giftCountDelta: contributor.giftCount || 1,
					lastGiftIcon: contributor.lastGiftIcon
				}) : prev.hostBContributors || []
			};
			pkStateRef.current = updated;
			if (isHostRef.current) schedulePersistPkScores(updated);
			return updated;
		});
		const payload = {
			eventId,
			matchId: currentPk.matchId,
			side: targetSide,
			actualCoins,
			delta: awardedPoints,
			multiplier: activeMultiplier,
			isFirst2Min,
			source: "gift",
			giftMeta: contributor?.giftName ? {
				giftName: contributor.giftName,
				giftIcon: contributor.lastGiftIcon || "🎁",
				giftThumbnailUrl: contributor.giftThumbnailUrl || "",
				quantity: contributor.giftCount || 1,
				comboCount: contributor.comboCount || 1,
				recipientName: contributor.recipientName || activeStream.host.displayName || "Host"
			} : void 0,
			contributor: contributor?.id ? {
				id: contributor.id,
				displayName: contributor.displayName,
				avatar: contributor.avatar,
				level: contributor.level ?? 0,
				vipTier: contributor.vipTier ?? 0,
				giftCount: contributor.giftCount || 1,
				lastGiftIcon: contributor.lastGiftIcon
			} : void 0,
			giftedFromStreamId: activeStream.id,
			sentAtMs: nowMs
		};
		Array.from(new Set([currentPk.hostAStreamId, currentPk.hostBStreamId].filter(Boolean))).forEach((sid) => {
			sendLiveSignalToStream(sid, "pk_score", payload);
		});
	}, [
		activeStream?.id,
		activeStream?.host?.displayName,
		schedulePersistPkScores
	]);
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
			coHostStateRef.current = nextCoHost;
			setPendingCoHostInviteIds(/* @__PURE__ */ new Set());
			setShowCoHostModal(false);
			persistOwnLiveCoHostState(activeStream.id, nextCoHost);
			announceLiveDiscoveryState(nextCoHost, null);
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
			coHostStateRef.current = null;
			setPkState(null);
			pkStateRef.current = null;
			setPkRequestPending(false);
			setIncomingPkRequest(null);
			setIsPartnerMutedByHost(false);
			if (amHost) {
				persistOwnLiveCoHostState(activeStream.id, null);
				announceLiveDiscoveryState(null, null);
			}
			showToast("1v1 Co-Host session ended.");
			return;
		}
		if (signalType === "cohost_partner_mute") {
			if (!amHost && (!payload.streamId || String(payload.streamId) === activeStream.id)) {
				const nextMuted = Boolean(payload.muted);
				isPartnerMutedByHostRef.current = nextMuted;
				setIsPartnerMutedByHost(nextMuted);
				if (coHostStateRef.current?.partnerStreamId) liveRtcRouter.setViewerAudioMuted(coHostStateRef.current.partnerStreamId, nextMuted);
			}
			return;
		}
		if (signalType === "live_media_state") {
			if (String(payload.scope || "host") === "guest") {
				const gUid = String(payload.userId || "");
				if (gUid) setLiveGuests((prev) => prev.map((g) => {
					if (g.userId !== gUid) return g;
					return {
						...g,
						...typeof payload.isVideoOn === "boolean" && !g.hostCameraLocked ? { isVideoOn: payload.isVideoOn } : {},
						...typeof payload.isMicOn === "boolean" && !g.hostMicLocked ? { isMicOn: payload.isMicOn } : {}
					};
				}));
				return;
			}
			const fromStreamId = String(payload.streamId || "");
			if (fromStreamId && fromStreamId === activeStream.id && !amHost) {
				if (typeof payload.isVideoOn === "boolean") {
					setIsRemoteVideoOn(payload.isVideoOn);
					if (!payload.isVideoOn) setRemoteVideoReady(false);
				}
				if (typeof payload.isMicOn === "boolean") setIsRemoteMicOn(payload.isMicOn);
			} else if (fromStreamId && coHostStateRef.current?.partnerStreamId && fromStreamId === coHostStateRef.current.partnerStreamId) {
				if (typeof payload.isVideoOn === "boolean") {
					setPartnerIsVideoOn(payload.isVideoOn);
					if (!payload.isVideoOn) setPartnerVideoReady(false);
				}
				if (typeof payload.isMicOn === "boolean") setPartnerIsMicOn(payload.isMicOn);
			}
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
				hostBScore: 0,
				hostAFirst2MinCoins: 0,
				hostBFirst2MinCoins: 0,
				hostAContributors: [],
				hostBContributors: []
			};
			pkResultShownMatchIdRef.current = null;
			setPkState(nextPk);
			pkStateRef.current = nextPk;
			setPkClockNowMs(Date.now());
			setPkRemainingSec(Math.max(0, Math.ceil((endsAtMs - Date.now()) / 1e3)));
			setPkRequestPending(false);
			setPkWinnerBanner(null);
			setPkContributorsModalSide(null);
			if (amHost) {
				persistOwnLivePkState(activeStream.id, nextPk, true);
				announceLiveDiscoveryState(coHostStateRef.current, nextPk);
			}
			showToast("⚔️ 5-Min PK Started! Hit 300 coins for 2x or 500+ for 3x in Minute 3!");
			return;
		}
		if (signalType === "pk_reject") {
			if (!amHost) return;
			setPkRequestPending(false);
			showToast(`${String(payload.fromHostName || "Co-Host")} declined the PK request.`);
			return;
		}
		if (signalType === "pk_result") {
			const leftScore = Math.max(0, Math.floor(Number(payload.leftScore || 0)));
			const rightScore = Math.max(0, Math.floor(Number(payload.rightScore || 0)));
			const isDraw = Boolean(payload.isDraw ?? leftScore === rightScore);
			const winnerSide = isDraw ? "draw" : payload.winnerSide === "left" || payload.winnerSide === "right" ? payload.winnerSide : leftScore > rightScore ? "left" : "right";
			const mvpSanitized = payload.mvpContributor ? sanitizePkContributors([payload.mvpContributor])[0] || null : null;
			showPkResultCelebration({
				matchId: payload.matchId ? String(payload.matchId) : void 0,
				winnerName: String(payload.winnerName || (winnerSide === "left" ? payload.leftHostName : payload.rightHostName) || "Winner"),
				leftHostName: String(payload.leftHostName || "Host A"),
				rightHostName: String(payload.rightHostName || "Host B"),
				winnerSide,
				isDraw,
				leftScore,
				rightScore,
				mvpContributor: mvpSanitized
			});
			setPkState(null);
			pkStateRef.current = null;
			setPkRemainingSec(0);
			setHostExitModalMode((prev) => prev === "pk" ? null : prev);
			if (amHost) {
				persistOwnLivePkState(activeStream.id, null, Boolean(coHostStateRef.current));
				announceLiveDiscoveryState(coHostStateRef.current, null);
			}
			return;
		}
		if (signalType === "pk_end") {
			setPkState(null);
			pkStateRef.current = null;
			setPkRemainingSec(0);
			setPkRequestPending(false);
			setPkWinnerBanner(null);
			setPkContributorsModalSide(null);
			setHostExitModalMode((prev) => prev === "pk" ? null : prev);
			if (amHost) {
				persistOwnLivePkState(activeStream.id, null, Boolean(coHostStateRef.current));
				announceLiveDiscoveryState(coHostStateRef.current, null);
			}
			showToast("PK Match ended — returned to 1v1 Co-Host!");
			return;
		}
		if (signalType === "pk_score") {
			if (payload.source === "heart") return;
			const eventId = String(payload.eventId || dedupKey);
			if (!eventId || seenPkScoreEventIdsRef.current.has(eventId)) return;
			seenPkScoreEventIdsRef.current.add(eventId);
			const actualCoins = Math.max(1, Math.floor(Number(payload.actualCoins || payload.delta || 1)));
			const pointsDelta = Math.max(actualCoins, Math.floor(Number(payload.delta || actualCoins)));
			const side = payload.side === "hostA" ? "hostA" : "hostB";
			const matchId = String(payload.matchId || "");
			const incomingContributor = payload.contributor?.id ? payload.contributor : null;
			setPkState((prev) => {
				if (!prev || prev.status !== "active") return prev;
				if (matchId && prev.matchId !== matchId) return prev;
				const isFirst2Min = typeof payload.isFirst2Min === "boolean" ? payload.isFirst2Min : Number(payload.sentAtMs || Date.now()) - prev.startedAtMs < 12e4;
				const updated = {
					...prev,
					hostAScore: prev.hostAScore + (side === "hostA" ? pointsDelta : 0),
					hostBScore: prev.hostBScore + (side === "hostB" ? pointsDelta : 0),
					hostAFirst2MinCoins: (prev.hostAFirst2MinCoins || 0) + (isFirst2Min && side === "hostA" ? actualCoins : 0),
					hostBFirst2MinCoins: (prev.hostBFirst2MinCoins || 0) + (isFirst2Min && side === "hostB" ? actualCoins : 0),
					hostAContributors: side === "hostA" && incomingContributor ? upsertPkContributor(prev.hostAContributors || [], {
						id: String(incomingContributor.id),
						displayName: String(incomingContributor.displayName || "Viewer"),
						avatar: incomingContributor.avatar,
						level: Number(incomingContributor.level ?? 0),
						vipTier: Number(incomingContributor.vipTier ?? 0),
						coinsDelta: actualCoins,
						pointsDelta,
						giftCountDelta: Number(incomingContributor.giftCount || 1),
						lastGiftIcon: incomingContributor.lastGiftIcon
					}) : prev.hostAContributors || [],
					hostBContributors: side === "hostB" && incomingContributor ? upsertPkContributor(prev.hostBContributors || [], {
						id: String(incomingContributor.id),
						displayName: String(incomingContributor.displayName || "Viewer"),
						avatar: incomingContributor.avatar,
						level: Number(incomingContributor.level ?? 0),
						vipTier: Number(incomingContributor.vipTier ?? 0),
						coinsDelta: actualCoins,
						pointsDelta,
						giftCountDelta: Number(incomingContributor.giftCount || 1),
						lastGiftIcon: incomingContributor.lastGiftIcon
					}) : prev.hostBContributors || []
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
		schedulePersistPkScores,
		announceLiveDiscoveryState,
		showPkResultCelebration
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
		coHostStateRef.current = nextCoHostB;
		setIncomingCoHostInvite(null);
		persistOwnLiveCoHostState(activeStream.id, nextCoHostB);
		announceLiveDiscoveryState(nextCoHostB, null);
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
		isHost,
		announceLiveDiscoveryState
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
	const handleCancelPkTo1v1 = (0, import_react.useCallback)(() => {
		const activeCoHost = coHostStateRef.current;
		const currentPk = pkStateRef.current;
		if (!activeStream?.id) return;
		setPkState(null);
		pkStateRef.current = null;
		setPkRemainingSec(0);
		setPkRequestPending(false);
		setPkWinnerBanner(null);
		setPkContributorsModalSide(null);
		setHostExitModalMode(null);
		if (isHost) {
			persistOwnLivePkState(activeStream.id, null, Boolean(activeCoHost));
			announceLiveDiscoveryState(activeCoHost, null);
			if (activeCoHost?.partnerStreamId) sendLiveSignalToStream(activeCoHost.partnerStreamId, "pk_end", {
				matchId: currentPk?.matchId || "",
				sessionId: activeCoHost.sessionId,
				fromStreamId: activeStream.id
			});
		}
		showToast("PK cancelled — both hosts returned to 1v1 Live.");
	}, [
		activeStream?.id,
		isHost,
		announceLiveDiscoveryState
	]);
	const handleEndCoHostSession = (0, import_react.useCallback)(() => {
		const active = coHostStateRef.current;
		if (!activeStream?.id) return;
		setCoHostState(null);
		coHostStateRef.current = null;
		setPkState(null);
		pkStateRef.current = null;
		setPkRemainingSec(0);
		setPkRequestPending(false);
		setPkWinnerBanner(null);
		setPkContributorsModalSide(null);
		setHostExitModalMode(null);
		setShowCoHostModal(false);
		if (isHost) {
			persistOwnLiveCoHostState(activeStream.id, null);
			announceLiveDiscoveryState(null, null);
			if (active?.partnerStreamId) sendLiveSignalToStream(active.partnerStreamId, "cohost_end", {
				sessionId: active.sessionId,
				fromStreamId: activeStream.id
			});
		}
		showToast("Returned to Solo Live");
	}, [
		activeStream?.id,
		isHost,
		announceLiveDiscoveryState
	]);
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
			hostBScore: 0,
			hostAFirst2MinCoins: 0,
			hostBFirst2MinCoins: 0,
			hostAContributors: [],
			hostBContributors: []
		};
		setIncomingPkRequest(null);
		setPkState(nextPk);
		pkStateRef.current = nextPk;
		setPkClockNowMs(startedAtMs);
		setPkRemainingSec(Math.ceil(LIVE_PK_DURATION_MS / 1e3));
		setPkWinnerBanner(null);
		setPkContributorsModalSide(null);
		persistOwnLivePkState(activeStream.id, nextPk, true);
		announceLiveDiscoveryState(active, nextPk);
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
		showToast("⚔️ 5-Min PK Started! 300 coins = 2x · 500+ coins = 3x in Minute 3!");
	}, [
		incomingPkRequest,
		activeStream?.id,
		activeStream?.host?.id,
		isHost,
		announceLiveDiscoveryState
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
		pkResultShownMatchIdRef.current = null;
		setSwitchBroadConfirmTarget(null);
		setPartnerMediaStream(null);
		setIsPartnerMutedByHost(false);
		setPkRequestPending(false);
		setPkWinnerBanner(null);
		setPkContributorsModalSide(null);
		setHostExitModalMode(null);
		setActiveLiveGuest(null);
		setIncomingCoHostInvite(null);
		setIncomingPkRequest(null);
		setIncomingGuestInvite(null);
		setPendingCoHostInviteIds(/* @__PURE__ */ new Set());
		setPendingGuestInviteIds(/* @__PURE__ */ new Set());
		if (!isHostRef.current && activeStream?.isCoHostConnected && activeStream?.coHostStreamId && activeStream?.coHost?.id) {
			const hydratedCoHost = {
				sessionId: String(activeStream.coHostSessionId || `cohost_${activeStream.coHostStreamId}`),
				partnerStreamId: String(activeStream.coHostStreamId),
				partnerHost: sanitizeCompactUser(activeStream.coHost),
				role: activeStream.coHostRole === "hostB" ? "hostB" : "hostA",
				startedAtMs: Number(activeStream.pkStartedAtMs || Date.now())
			};
			setCoHostState(hydratedCoHost);
			coHostStateRef.current = hydratedCoHost;
			if (activeStream.isPkMatchActive && activeStream.pkMatchId && typeof activeStream.pkEndsAtMs === "number" && activeStream.pkEndsAtMs > Date.now()) {
				const hydratedPk = {
					matchId: String(activeStream.pkMatchId),
					sessionId: hydratedCoHost.sessionId,
					status: "active",
					startedAtMs: Number(activeStream.pkStartedAtMs || Date.now()),
					endsAtMs: Number(activeStream.pkEndsAtMs),
					hostAId: String(activeStream.pkHostAId || (hydratedCoHost.role === "hostA" ? activeStream.host.id : hydratedCoHost.partnerHost.id)),
					hostBId: String(activeStream.pkHostBId || (hydratedCoHost.role === "hostB" ? activeStream.host.id : hydratedCoHost.partnerHost.id)),
					hostAStreamId: String(activeStream.pkHostAStreamId || (hydratedCoHost.role === "hostA" ? activeStream.id : hydratedCoHost.partnerStreamId)),
					hostBStreamId: String(activeStream.pkHostBStreamId || (hydratedCoHost.role === "hostB" ? activeStream.id : hydratedCoHost.partnerStreamId)),
					hostAScore: Math.max(0, Number(activeStream.pkLeftScore || 0)),
					hostBScore: Math.max(0, Number(activeStream.pkRightScore || 0)),
					hostAFirst2MinCoins: 0,
					hostBFirst2MinCoins: 0,
					hostAContributors: [],
					hostBContributors: []
				};
				setPkState(hydratedPk);
				pkStateRef.current = hydratedPk;
				setPkRemainingSec(Math.max(0, Math.ceil((hydratedPk.endsAtMs - Date.now()) / 1e3)));
			} else {
				setPkState(null);
				pkStateRef.current = null;
				setPkRemainingSec(0);
			}
		} else {
			setCoHostState(null);
			coHostStateRef.current = null;
			setPkState(null);
			pkStateRef.current = null;
			setPkRemainingSec(0);
		}
	}, [activeStream?.id]);
	(0, import_react.useEffect)(() => {
		if (isHostRef.current || !activeStream?.id) return;
		if (activeStream.isCoHostConnected && activeStream.coHostStreamId && activeStream.coHost?.id && (!coHostStateRef.current || coHostStateRef.current.partnerStreamId !== activeStream.coHostStreamId)) {
			const nextCoHost = {
				sessionId: String(activeStream.coHostSessionId || `cohost_${activeStream.coHostStreamId}`),
				partnerStreamId: String(activeStream.coHostStreamId),
				partnerHost: sanitizeCompactUser(activeStream.coHost),
				role: activeStream.coHostRole === "hostB" ? "hostB" : "hostA",
				startedAtMs: Number(activeStream.pkStartedAtMs || Date.now())
			};
			setCoHostState(nextCoHost);
			coHostStateRef.current = nextCoHost;
		}
		if (activeStream.isPkMatchActive && activeStream.pkMatchId && typeof activeStream.pkEndsAtMs === "number" && activeStream.pkEndsAtMs > Date.now()) setPkState((prev) => {
			const scoreA = Math.max(0, Number(activeStream.pkLeftScore || 0));
			const scoreB = Math.max(0, Number(activeStream.pkRightScore || 0));
			if (prev && prev.matchId === activeStream.pkMatchId) {
				if (scoreA <= prev.hostAScore && scoreB <= prev.hostBScore) return prev;
				return {
					...prev,
					hostAScore: Math.max(prev.hostAScore, scoreA),
					hostBScore: Math.max(prev.hostBScore, scoreB)
				};
			}
			const role = activeStream.coHostRole === "hostB" ? "hostB" : "hostA";
			const partnerId = activeStream.coHost?.id || "";
			const partnerStream = activeStream.coHostStreamId || "";
			return {
				matchId: String(activeStream.pkMatchId),
				sessionId: String(activeStream.coHostSessionId || ""),
				status: "active",
				startedAtMs: Number(activeStream.pkStartedAtMs || Date.now()),
				endsAtMs: Number(activeStream.pkEndsAtMs),
				hostAId: String(activeStream.pkHostAId || (role === "hostA" ? activeStream.host.id : partnerId)),
				hostBId: String(activeStream.pkHostBId || (role === "hostB" ? activeStream.host.id : partnerId)),
				hostAStreamId: String(activeStream.pkHostAStreamId || (role === "hostA" ? activeStream.id : partnerStream)),
				hostBStreamId: String(activeStream.pkHostBStreamId || (role === "hostB" ? activeStream.id : partnerStream)),
				hostAScore: scoreA,
				hostBScore: scoreB,
				hostAFirst2MinCoins: 0,
				hostBFirst2MinCoins: 0,
				hostAContributors: [],
				hostBContributors: []
			};
		});
	}, [
		activeStream?.id,
		activeStream?.isCoHostConnected,
		activeStream?.coHostStreamId,
		activeStream?.coHostSessionId,
		activeStream?.coHost?.id,
		activeStream?.isPkMatchActive,
		activeStream?.pkMatchId,
		activeStream?.pkEndsAtMs,
		activeStream?.pkLeftScore,
		activeStream?.pkRightScore
	]);
	(0, import_react.useEffect)(() => {
		if (!activeStream?.id) return;
		const unsub = onSnapshot(doc(db, "liveStreams", activeStream.id), (snap) => {
			if (!snap.exists()) return;
			const data = snap.data();
			if (typeof data?.hostGiftCoinsReceived === "number" && data.hostGiftCoinsReceived >= 0) setHostGiftCoinsReceived(Math.floor(data.hostGiftCoinsReceived));
			if (data?.liveGuest?.id) setActiveLiveGuest(sanitizeCompactUser(data.liveGuest));
			else if (data?.liveGuest === null) setActiveLiveGuest(null);
			if (!isHostRef.current) {
				if (typeof data?.isVideoOn === "boolean") {
					setIsRemoteVideoOn(data.isVideoOn);
					if (!data.isVideoOn) setRemoteVideoReady(false);
				}
				if (typeof data?.isMicOn === "boolean") setIsRemoteMicOn(data.isMicOn);
				if (typeof data?.coHostPartnerMuted === "boolean") {
					isPartnerMutedByHostRef.current = data.coHostPartnerMuted;
					setIsPartnerMutedByHost(data.coHostPartnerMuted);
				}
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
				else if (data?.isCoHostConnected === false) {
					setCoHostState(null);
					setIsPartnerMutedByHost(false);
				}
				if (data?.isPkMatchActive && data?.pkMatchId && typeof data?.pkEndsAtMs === "number" && data.pkEndsAtMs > Date.now()) setPkState((prev) => {
					const incomingLeft = Math.max(0, Number(data.pkLeftScore || 0));
					const incomingRight = Math.max(0, Number(data.pkRightScore || 0));
					const incomingFirst2A = Math.max(0, Number(data.pkFirst2MinCoinsA || 0));
					const incomingFirst2B = Math.max(0, Number(data.pkFirst2MinCoinsB || 0));
					const incomingContribA = sanitizePkContributors(data.pkContributorsA);
					const incomingContribB = sanitizePkContributors(data.pkContributorsB);
					if (prev && prev.matchId === data.pkMatchId) return {
						...prev,
						hostAScore: Math.max(prev.hostAScore, incomingLeft),
						hostBScore: Math.max(prev.hostBScore, incomingRight),
						hostAFirst2MinCoins: Math.max(prev.hostAFirst2MinCoins || 0, incomingFirst2A),
						hostBFirst2MinCoins: Math.max(prev.hostBFirst2MinCoins || 0, incomingFirst2B),
						hostAContributors: incomingContribA.length >= (prev.hostAContributors?.length || 0) ? incomingContribA : prev.hostAContributors || [],
						hostBContributors: incomingContribB.length >= (prev.hostBContributors?.length || 0) ? incomingContribB : prev.hostBContributors || []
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
						hostBScore: incomingRight,
						hostAFirst2MinCoins: incomingFirst2A,
						hostBFirst2MinCoins: incomingFirst2B,
						hostAContributors: incomingContribA,
						hostBContributors: incomingContribB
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
			const inferredEngine = meta?.rtcEngine === "agora" || meta?.rtcEngine === "cloudflare_sfu" || meta?.rtcEngine === "builtin_webrtc" ? meta.rtcEngine : sfuSessionId.startsWith("agora:") || Boolean(meta?.agoraChannelName) ? "agora" : sfuSessionId.startsWith("builtin_webrtc:") ? "builtin_webrtc" : "cloudflare_sfu";
			const effectiveSessionKey = sfuSessionId || (meta?.agoraChannelName ? `agora:${meta.agoraChannelName}` : inferredEngine === "builtin_webrtc" ? `builtin_webrtc:${partnerStreamId}` : "");
			const key = `${inferredEngine}:${effectiveSessionKey}:${(publishedTracks || []).map((t) => t.trackName).join(",")}`;
			if (!effectiveSessionKey && inferredEngine !== "agora" && inferredEngine !== "builtin_webrtc") return;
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
						attachStreamToVideoSafely(partnerVideoRef.current, reconnected, true, true);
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
				attachStreamToVideoSafely(partnerVideoRef.current, stream, true, true);
				const initialMute = isPartnerMutedByHostRef.current || activeRole === "viewer" && isRemoteAudioMuted;
				liveRtcRouter.setViewerAudioMuted(partnerStreamId, initialMute);
				if (!initialMute) liveRtcRouter.resumeViewerAudio(partnerStreamId);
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
			if (detail.mediaType === "video" && detail.action === "unpublished") setPartnerVideoReady(false);
		};
		window.addEventListener("alphamate-live-remote-track", handlePartnerTrackEvent);
		let partnerDocSeen = false;
		const unsubPartnerDoc = onSnapshot(doc(db, "liveStreams", partnerStreamId), (snap) => {
			if (cancelled) return;
			if (!snap.exists()) {
				if (partnerDocSeen && isHostRef.current && activeStream?.id) {
					setCoHostState(null);
					coHostStateRef.current = null;
					setPkState(null);
					pkStateRef.current = null;
					persistOwnLiveCoHostState(activeStream.id, null);
					announceLiveDiscoveryState(null, null);
					showToast(`${partnerHost.displayName} ended their live stream.`);
				}
				return;
			}
			partnerDocSeen = true;
			const data = snap.data();
			if (data?.isActive === false && isHostRef.current && activeStream?.id) {
				setCoHostState(null);
				coHostStateRef.current = null;
				setPkState(null);
				pkStateRef.current = null;
				persistOwnLiveCoHostState(activeStream.id, null);
				announceLiveDiscoveryState(null, null);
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
			const hasBuiltin = data.rtcEngine === "builtin_webrtc" || String(data.sfuSessionId || "").startsWith("builtin_webrtc:");
			if (data.sfuSessionId && Array.isArray(data.publishedTracks) && data.publishedTracks.length > 0 || hasAgora || hasBuiltin) subscribePartnerRtc(data.sfuSessionId || (data.agoraChannelName ? `agora:${data.agoraChannelName}` : hasBuiltin ? `builtin_webrtc:${partnerStreamId}` : ""), Array.isArray(data.publishedTracks) ? data.publishedTracks : [], data);
		}, () => {});
		return () => {
			cancelled = true;
			window.removeEventListener("alphamate-live-remote-track", handlePartnerTrackEvent);
			unsubPartnerDoc();
			subscribedPartnerSfuKeyRef.current = null;
			partnerStreamRef.current = null;
			setPartnerMediaStream(null);
			setPartnerVideoReady(false);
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
		if (!isInCoHost1v1 || !coHostState?.partnerStreamId) return;
		const partnerStreamId = coHostState.partnerStreamId;
		const shouldMute = isPartnerMutedByHost || activeRole === "viewer" && isRemoteAudioMuted;
		liveRtcRouter.setViewerAudioMuted(partnerStreamId, shouldMute);
		const audioEl = partnerAudioRef.current;
		if (liveRtcRouter.isStreamAudioManagedByEngine(partnerStreamId)) {
			if (audioEl) {
				audioEl.muted = true;
				audioEl.pause();
				audioEl.srcObject = null;
				audioEl.dataset.attachedAudioSig = "";
			}
			if (!shouldMute) liveRtcRouter.resumeViewerAudio(partnerStreamId);
			const onUnlockAgora = () => {
				if (!shouldMute) {
					liveRtcRouter.setViewerAudioMuted(partnerStreamId, false);
					liveRtcRouter.resumeViewerAudio(partnerStreamId);
					setAutoplayBlocked(false);
				}
			};
			window.addEventListener("alphamate-unlock-live-audio", onUnlockAgora);
			window.addEventListener("pointerdown", onUnlockAgora, { passive: true });
			window.addEventListener("touchstart", onUnlockAgora, { passive: true });
			window.addEventListener("click", onUnlockAgora, { passive: true });
			return () => {
				window.removeEventListener("alphamate-unlock-live-audio", onUnlockAgora);
				window.removeEventListener("pointerdown", onUnlockAgora);
				window.removeEventListener("touchstart", onUnlockAgora);
				window.removeEventListener("click", onUnlockAgora);
			};
		}
		const source = partnerMediaStream || partnerStreamRef.current;
		if (!audioEl || !source) return;
		const syncPartnerAudio = () => {
			const liveAudioTracks = source.getAudioTracks().filter((t) => t.readyState === "live");
			liveAudioTracks.forEach((t) => {
				t.enabled = !shouldMute;
			});
			const audioSig = liveAudioTracks.map((t) => t.id).join(",");
			const prevSig = audioEl.dataset.attachedAudioSig || "";
			if (liveAudioTracks.length > 0 && (prevSig !== audioSig || !audioEl.srcObject)) {
				audioEl.srcObject = new MediaStream(liveAudioTracks);
				audioEl.dataset.attachedAudioSig = audioSig;
			}
			audioEl.autoplay = !shouldMute;
			audioEl.muted = shouldMute;
			audioEl.volume = shouldMute ? 0 : 1;
			if (shouldMute) audioEl.pause();
			return liveAudioTracks.length > 0;
		};
		const attemptPlay = () => {
			if (shouldMute) return;
			if (!syncPartnerAudio()) return;
			audioEl.muted = false;
			audioEl.volume = 1;
			audioEl.play().then(() => setAutoplayBlocked(false)).catch(() => setAutoplayBlocked(true));
		};
		const onAddTrack = () => {
			syncPartnerAudio();
			attemptPlay();
		};
		const onPlaying = () => setAutoplayBlocked(false);
		const onUnlockGesture = () => {
			if (shouldMute) return;
			if (audioEl.paused || !audioEl.srcObject) attemptPlay();
		};
		syncPartnerAudio();
		const tracks = source.getAudioTracks();
		tracks.forEach((t) => t.addEventListener("unmute", attemptPlay));
		source.addEventListener("addtrack", onAddTrack);
		audioEl.addEventListener("canplay", attemptPlay);
		audioEl.addEventListener("playing", onPlaying);
		window.addEventListener("alphamate-unlock-live-audio", onUnlockGesture);
		window.addEventListener("pointerdown", onUnlockGesture, { passive: true });
		window.addEventListener("touchstart", onUnlockGesture, { passive: true });
		window.addEventListener("click", onUnlockGesture, { passive: true });
		attemptPlay();
		return () => {
			source.removeEventListener("addtrack", onAddTrack);
			tracks.forEach((t) => t.removeEventListener("unmute", attemptPlay));
			audioEl.removeEventListener("canplay", attemptPlay);
			audioEl.removeEventListener("playing", onPlaying);
			window.removeEventListener("alphamate-unlock-live-audio", onUnlockGesture);
			window.removeEventListener("pointerdown", onUnlockGesture);
			window.removeEventListener("touchstart", onUnlockGesture);
			window.removeEventListener("click", onUnlockGesture);
			audioEl.pause();
			audioEl.srcObject = null;
			audioEl.dataset.attachedAudioSig = "";
		};
	}, [
		isInCoHost1v1,
		coHostState?.partnerStreamId,
		isPartnerMutedByHost,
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
			const nowMs = Date.now();
			setPkClockNowMs(nowMs);
			const remaining = Math.max(0, Math.ceil((pkState.endsAtMs - nowMs) / 1e3));
			setPkRemainingSec(remaining);
			if (remaining <= 0) {
				const latest = pkStateRef.current;
				const leftScore = latest?.hostAScore ?? pkState.hostAScore;
				const rightScore = latest?.hostBScore ?? pkState.hostBScore;
				const hostAName = coHostStateRef.current?.role === "hostA" ? activeStream?.host?.displayName || "Host A" : coHostStateRef.current?.partnerHost?.displayName || "Host A";
				const hostBName = coHostStateRef.current?.role === "hostB" ? activeStream?.host?.displayName || "Host B" : coHostStateRef.current?.partnerHost?.displayName || "Host B";
				const isDraw = leftScore === rightScore;
				const winnerSide = isDraw ? "draw" : leftScore > rightScore ? "left" : "right";
				const winnerName = leftScore > rightScore ? hostAName : hostBName;
				const mvpContributor = winnerSide === "left" ? latest?.hostAContributors?.[0] || null : winnerSide === "right" ? latest?.hostBContributors?.[0] || null : null;
				const resultPayload = {
					matchId: latest?.matchId || pkState.matchId,
					winnerName,
					leftHostName: hostAName,
					rightHostName: hostBName,
					winnerSide,
					isDraw,
					leftScore,
					rightScore,
					mvpContributor
				};
				showPkResultCelebration(resultPayload);
				setPkState(null);
				pkStateRef.current = null;
				setHostExitModalMode((prev) => prev === "pk" ? null : prev);
				if (isHostRef.current && activeStream?.id) {
					persistOwnLivePkState(activeStream.id, null, Boolean(coHostStateRef.current));
					announceLiveDiscoveryState(coHostStateRef.current, null);
					Array.from(new Set([latest?.hostAStreamId || pkState.hostAStreamId, latest?.hostBStreamId || pkState.hostBStreamId].filter(Boolean))).forEach((sid) => {
						sendLiveSignalToStream(sid, "pk_result", {
							eventId: `pk_res_${resultPayload.matchId}`,
							...resultPayload,
							sentAtMs: Date.now()
						});
					});
				}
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
		activeStream?.host?.displayName,
		showPkResultCelebration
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
			} else if (ev.type === "room:signal" && ev.roomId === streamId && ev.signal?.type === "live_music_sync" && ev.senderId !== (auth.currentUser?.uid || currentUser.id)) {
				const sig = ev.signal;
				applyIncomingLiveMusicSnapshot({
					isMusicPlaying: Boolean(sig.isPlaying),
					musicTrack: sig.track || null,
					musicStartedAtMs: Number(sig.startedAtMs || sig.sentAtMs || Date.now()),
					musicPositionSec: Math.max(0, Number(sig.positionSec) || 0),
					musicQueue: Array.isArray(sig.queue) ? sig.queue : [],
					musicLoop: Boolean(sig.loop),
					musicUpdatedBy: String(sig.updatedBy || "")
				});
			} else if (ev.type === "room:signal" && ev.roomId === streamId && ev.signal?.type === "live_music_request" && ev.signal.track) {
				const sig = ev.signal;
				const reqId = String(sig.requestId || `lmreq_${Date.now()}`);
				const reqTrack = sig.track;
				setLiveSongRequests((prev) => {
					if (prev.some((r) => r.id === reqId)) return prev;
					return [{
						id: reqId,
						track: reqTrack,
						requesterId: String(sig.requesterId || ev.senderId || ""),
						requesterName: String(sig.requesterName || "Viewer"),
						requestedAtMs: Number(sig.requestedAtMs || Date.now())
					}, ...prev].slice(0, 12);
				});
				if (isHostRef.current) showToast(`🎵 ${String(sig.requesterName || "Viewer")} requested "${reqTrack.title}"`);
			} else if (ev.type === "room:signal" && ev.roomId === streamId && ev.signal?.type && [
				"cohost_invite",
				"cohost_accept",
				"cohost_reject",
				"cohost_end",
				"cohost_partner_mute",
				"live_media_state",
				"pk_request",
				"pk_accept",
				"pk_reject",
				"pk_score",
				"pk_result",
				"pk_end",
				"guest_invite",
				"guest_accept",
				"guest_reject",
				"guest_end"
			].includes(String(ev.signal.type))) handleIncomingLiveSignal(ev.signal.type, ev.signal, ev.signal.signalId ? String(ev.signal.signalId) : void 0, Date.now());
			else if (ev.type === "room:signal" && ev.roomId === streamId && ev.signal?.type === "multi_guest_invite" && ev.signal.invite) {
				const incoming = ev.signal.invite;
				const myAuthUid = auth.currentUser?.uid || currentUser.id;
				if (!isHostRef.current && (incoming.inviteeId === myAuthUid || incoming.inviteeId === currentUser.id)) {
					setGuestInviteAcceptError(null);
					setWsIncomingGuestInvite({
						...incoming,
						status: "pending"
					});
				}
			} else if (ev.type === "room:signal" && ev.roomId === streamId && ev.signal?.type === "multi_guest_invite_cancelled") {
				const myAuthUid = auth.currentUser?.uid || currentUser.id;
				if (ev.signal.inviteeId === myAuthUid || ev.signal.inviteeId === currentUser.id) {
					setGuestInviteAcceptError(null);
					setWsIncomingGuestInvite(null);
				}
			} else if (ev.type === "room:signal" && ev.roomId === streamId && ev.signal?.type === "multi_guest_accepted" && ev.signal.seat) {
				const incomingSeat = ev.signal.seat;
				if (typeof incomingSeat.slotIndex === "number" && incomingSeat.userId) setLiveGuests((prev) => {
					if (prev.some((g) => g.userId === incomingSeat.userId)) return prev;
					return [...prev.filter((g) => g.slotIndex !== incomingSeat.slotIndex), incomingSeat].sort((a, b) => a.slotIndex - b.slotIndex);
				});
			} else if (ev.type === "room:signal" && ev.roomId === streamId && ev.signal?.type === "multi_guest_rtc_ready" && ev.signal.userId) {
				const sig = ev.signal;
				const targetUid = String(sig.userId);
				const sentAtMs = Number(sig.sentAtMs || Date.now());
				const prevCached = guestRtcSignalCacheRef.current.get(targetUid);
				guestRtcSignalCacheRef.current.set(targetUid, {
					...prevCached,
					...sig.publishStreamId ? { publishStreamId: String(sig.publishStreamId) } : {},
					...sig.rtcEngine === "agora" || sig.rtcEngine === "cloudflare_sfu" || sig.rtcEngine === "builtin_webrtc" ? { rtcEngine: sig.rtcEngine } : {},
					...typeof sig.sfuSessionId === "string" && sig.sfuSessionId ? { sfuSessionId: sig.sfuSessionId } : {},
					...typeof sig.agoraChannelName === "string" && sig.agoraChannelName ? { agoraChannelName: sig.agoraChannelName } : {},
					...Array.isArray(sig.publishedTracks) && sig.publishedTracks.length > 0 ? { publishedTracks: sig.publishedTracks } : {},
					...typeof sig.isMicOn === "boolean" ? { isMicOn: sig.isMicOn } : {},
					...typeof sig.isVideoOn === "boolean" ? { isVideoOn: sig.isVideoOn } : {},
					sentAtMs: Math.max(sentAtMs, prevCached?.sentAtMs || 0)
				});
				setLiveGuests((prev) => prev.map((g) => {
					if (g.userId !== targetUid) return g;
					return {
						...g,
						...sig.publishStreamId ? { publishStreamId: String(sig.publishStreamId) } : {},
						...sig.rtcEngine === "agora" || sig.rtcEngine === "cloudflare_sfu" || sig.rtcEngine === "builtin_webrtc" ? { rtcEngine: sig.rtcEngine } : {},
						...typeof sig.sfuSessionId === "string" && sig.sfuSessionId ? { sfuSessionId: sig.sfuSessionId } : {},
						...typeof sig.agoraChannelName === "string" && sig.agoraChannelName ? { agoraChannelName: sig.agoraChannelName } : {},
						...Array.isArray(sig.publishedTracks) && sig.publishedTracks.length > 0 ? { publishedTracks: sig.publishedTracks } : {},
						...typeof sig.isMicOn === "boolean" && !g.hostMicLocked ? { isMicOn: sig.isMicOn } : {},
						...typeof sig.isVideoOn === "boolean" && !g.hostCameraLocked ? { isVideoOn: sig.isVideoOn } : {},
						connectionStatus: "connected",
						updatedAtMs: Math.max(sentAtMs, g.updatedAtMs || 0)
					};
				}));
			} else if (ev.type === "room:signal" && ev.roomId === streamId && ev.signal?.type === "multi_guest_media_state" && ev.signal.userId) {
				const sig = ev.signal;
				const targetUid = String(sig.userId);
				const sentAtMs = Number(sig.sentAtMs || Date.now());
				const prevCached = guestRtcSignalCacheRef.current.get(targetUid);
				if (prevCached) guestRtcSignalCacheRef.current.set(targetUid, {
					...prevCached,
					...typeof sig.isMicOn === "boolean" ? { isMicOn: sig.isMicOn } : {},
					...typeof sig.isVideoOn === "boolean" ? { isVideoOn: sig.isVideoOn } : {},
					sentAtMs: Math.max(sentAtMs, prevCached.sentAtMs)
				});
				setLiveGuests((prev) => prev.map((g) => {
					if (g.userId !== targetUid) return g;
					return {
						...g,
						...typeof sig.isMicOn === "boolean" && !g.hostMicLocked ? { isMicOn: sig.isMicOn } : {},
						...typeof sig.isVideoOn === "boolean" && !g.hostCameraLocked ? { isVideoOn: sig.isVideoOn } : {},
						updatedAtMs: Math.max(sentAtMs, g.updatedAtMs || 0)
					};
				}));
			} else if (ev.type === "room:signal" && ev.roomId === streamId && ev.signal?.type === "multi_guest_left" && ev.signal.userId) guestRtcSignalCacheRef.current.delete(String(ev.signal.userId));
			else if (ev.type === "room:signal" && ev.roomId === streamId && ev.signal?.type === "multi_guest_rtc_sync_request") {
				if (myActiveGuestRtcAnnounceRef.current) myActiveGuestRtcAnnounceRef.current();
			} else if (ev.type === "room:signal" && ev.roomId === streamId && ev.signal?.type === "chat_cleared") {
				latestRemoteMsgIdsRef.current.forEach((id) => ignoredHistoricalMsgIdsRef.current.add(id));
				setComments((prev) => {
					prev.forEach((c) => {
						if (c.id) ignoredHistoricalMsgIdsRef.current.add(c.id);
					});
					return [];
				});
			}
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
		const offCount = subscribeToLiveHeartCount("live", activeStream.id, setRawHeartCount, (e) => console.warn("[Live hearts]", e));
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
			if (!myGuestSeatRef.current) p2pStreamingEngine.stopLocalMediaStream();
			setStreamStatus("connecting");
			setStreamError(null);
			subscribedSfuKeyRef.current = null;
			remoteStreamRef.current = null;
			let viewerAutoRetryTimer = null;
			let viewerRetryCount = 0;
			const attemptViewerSubscribe = async (sfuSessionId, publishedTracks, meta) => {
				const inferredEngine = meta?.rtcEngine === "agora" || meta?.rtcEngine === "cloudflare_sfu" || meta?.rtcEngine === "builtin_webrtc" ? meta.rtcEngine : sfuSessionId.startsWith("agora:") || Boolean(meta?.agoraChannelName) ? "agora" : sfuSessionId.startsWith("builtin_webrtc:") ? "builtin_webrtc" : "cloudflare_sfu";
				const effectiveSessionKey = sfuSessionId || (meta?.agoraChannelName ? `agora:${meta.agoraChannelName}` : inferredEngine === "builtin_webrtc" ? `builtin_webrtc:${activeStream.id}` : "");
				const trackKey = `${inferredEngine}:${effectiveSessionKey}:${(publishedTracks || []).map((t) => t.trackName).join(",")}`;
				if (subscribedSfuKeyRef.current === trackKey) return;
				subscribedSfuKeyRef.current = trackKey;
				if (viewerAutoRetryTimer) {
					clearTimeout(viewerAutoRetryTimer);
					viewerAutoRetryTimer = null;
				}
				setStreamStatus("connecting");
				setStreamError(null);
				try {
					const { stream, isVideoOn, isMicOn } = await liveRtcRouter.subscribeToRemoteBroadcast(activeStream.id, activeStream.host, {
						rtcEngine: inferredEngine,
						sfuSessionId: effectiveSessionKey,
						publishedTracks,
						isVideoOn: meta?.isVideoOn,
						isMicOn: meta?.isMicOn,
						preserveLocalHostStream: Boolean(myGuestSeatRef.current),
						onConnectionStateChange: (connState) => {
							if (!isMounted) return;
							if (connState === "disconnected" || connState === "connecting" || connState === "reconnecting") {
								setStreamStatus("connecting");
								setStreamError(null);
							} else if (connState === "connected") {
								viewerRetryCount = 0;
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
							attachStreamToVideoSafely(remoteVideoRef.current, reconnectedStream, true, true);
						},
						onTrackAdded: (_track, updatedStream) => {
							if (!isMounted) return;
							remoteStreamRef.current = updatedStream;
							setRemoteMediaStream(updatedStream);
							setRemoteTrackTick((t) => t + 1);
							attachStreamToVideoSafely(remoteVideoRef.current, updatedStream, true, true);
						}
					}, (state) => {
						if (isMounted) {
							setIsRemoteVideoOn(state.isVideoOn);
							setIsRemoteMicOn(state.isMicOn);
						}
					});
					if (!isMounted) return;
					viewerRetryCount = 0;
					remoteStreamRef.current = stream;
					setRemoteMediaStream(stream);
					setRemoteTrackTick((t) => t + 1);
					setIsRemoteVideoOn(isVideoOn);
					setIsRemoteMicOn(isMicOn);
					setStreamStatus("live");
					attachStreamToVideoSafely(remoteVideoRef.current, stream, true, true);
				} catch {
					if (!isMounted) return;
					subscribedSfuKeyRef.current = null;
					if (viewerRetryCount < 6) {
						viewerRetryCount += 1;
						setStreamStatus("connecting");
						setStreamError(null);
						const delay = Math.min(4500, 1400 * viewerRetryCount);
						viewerAutoRetryTimer = setTimeout(() => {
							if (!isMounted) return;
							attemptViewerSubscribe(sfuSessionId, publishedTracks, meta);
						}, delay);
					} else {
						setStreamStatus("error");
						setStreamError("Live video connection timed out. Tap Retry.");
					}
				}
			};
			if (activeStream.sfuSessionId && activeStream.publishedTracks?.length || activeStream.rtcEngine === "agora" || activeStream.rtcEngine === "builtin_webrtc" || String(activeStream.sfuSessionId || "").startsWith("builtin_webrtc:") || activeStream.agoraChannelName) attemptViewerSubscribe(activeStream.sfuSessionId || (activeStream.agoraChannelName ? `agora:${activeStream.agoraChannelName}` : activeStream.rtcEngine === "builtin_webrtc" ? `builtin_webrtc:${activeStream.id}` : ""), activeStream.publishedTracks || [], activeStream);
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
				setModeratorIds(Array.isArray(data.moderatorIds) ? data.moderatorIds : []);
				setKickedUserIds(Array.isArray(data.kickedUserIds) ? data.kickedUserIds : []);
				setBlockedUserIds(Array.isArray(data.blockedUserIds) ? data.blockedUserIds : []);
				if (typeof data.heartCountBaseline === "number" && Number.isFinite(data.heartCountBaseline)) setHeartCountBaseline(Math.max(0, Math.floor(data.heartCountBaseline)));
				applyIncomingLiveMusicSnapshot(data);
				const hasAgoraChannel = data.rtcEngine === "agora" || Boolean(data.agoraChannelName) || String(data.sfuSessionId || "").startsWith("agora:");
				const hasBuiltinChannel = data.rtcEngine === "builtin_webrtc" || String(data.sfuSessionId || "").startsWith("builtin_webrtc:");
				if (hasAgoraChannel) resolvedHostRtcEngineRef.current = "agora";
				else if (hasBuiltinChannel) resolvedHostRtcEngineRef.current = "builtin_webrtc";
				else if (data.rtcEngine === "cloudflare_sfu" || data.sfuSessionId && !String(data.sfuSessionId).startsWith("agora:")) resolvedHostRtcEngineRef.current = "cloudflare_sfu";
				if (data.sfuSessionId && Array.isArray(data.publishedTracks) && data.publishedTracks.length > 0 || hasAgoraChannel || hasBuiltinChannel) attemptViewerSubscribe(data.sfuSessionId || (data.agoraChannelName ? `agora:${data.agoraChannelName}` : hasBuiltinChannel ? `builtin_webrtc:${activeStream.id}` : ""), Array.isArray(data.publishedTracks) ? data.publishedTracks : [], data);
				else if (!subscribedSfuKeyRef.current) {
					setStreamStatus("connecting");
					setStreamError(null);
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
					const hasBuiltinItem = item.rtcEngine === "builtin_webrtc" || String(item.sfuSessionId || "").startsWith("builtin_webrtc:");
					if (item.sfuSessionId && Array.isArray(item.publishedTracks) && item.publishedTracks.length > 0 || hasAgoraItem || hasBuiltinItem) attemptViewerSubscribe(item.sfuSessionId || (item.agoraChannelName ? `agora:${item.agoraChannelName}` : hasBuiltinItem ? `builtin_webrtc:${activeStream.id}` : ""), Array.isArray(item.publishedTracks) ? item.publishedTracks : [], item);
				}
			});
			return () => {
				isMounted = false;
				if (viewerAutoRetryTimer) {
					clearTimeout(viewerAutoRetryTimer);
					viewerAutoRetryTimer = null;
				}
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
			const hostSessionStartedAtMs = typeof activeStream.broadcastStartedAtMs === "number" && Number.isFinite(activeStream.broadcastStartedAtMs) && Date.now() - activeStream.broadcastStartedAtMs < 6e4 ? activeStream.broadcastStartedAtMs : Date.now();
			const hostSessionId = activeStream.broadcastSessionId || `live_${hostSessionStartedAtMs}_${Math.random().toString(36).slice(2, 7)}`;
			let hostHeartBaselineRef = Math.max(0, Number(activeStream.heartCountBaseline || 0));
			let earlyPublishedKey = "";
			let latestPublishedPayload = null;
			const announceStreamReady = async (sfuSessionId, publishedTracks, stream, rtcEngine = "builtin_webrtc", agoraChannelName) => {
				const key = `${rtcEngine}:${sfuSessionId}:${publishedTracks.map((t) => t.trackName).join(",")}`;
				if (earlyPublishedKey === key || !isMounted) return;
				earlyPublishedKey = key;
				localHostStreamRef.current = stream;
				setLocalHostMediaStream(stream);
				setHostRawCameraTick((t) => t + 1);
				attachStreamToVideoSafely(hostVideoRef.current, stream, true);
				const streamPayload = {
					...activeStream,
					host: {
						...activeStream.host,
						id: auth.currentUser?.uid || activeStream.host.id
					},
					broadcastSessionId: hostSessionId,
					broadcastStartedAtMs: hostSessionStartedAtMs,
					createdAt: new Date(hostSessionStartedAtMs).toISOString(),
					heartCountBaseline: hostHeartBaselineRef,
					hostGiftCoinsReceived: 0,
					totalGiftCoins: 0,
					moderatorIds: [],
					kickedUserIds: [],
					blockedUserIds: [],
					isActive: true,
					rtcEngine,
					...agoraChannelName ? { agoraChannelName } : {},
					sfuSessionId,
					publishedTracks,
					isVideoOn: isHostVideoOnRef.current,
					isMicOn: isHostMicOnRef.current,
					...buildLiveDiscoveryCoHostPatch(),
					lastSeenAtMs: Date.now()
				};
				latestPublishedPayload = streamPayload;
				latestPublishedPayloadRef.current = streamPayload;
				await publishLiveStream(streamPayload);
			};
			const wsHeartbeatTimer = setInterval(() => {
				if (!isMounted || !latestPublishedPayload) return;
				const livePayload = {
					...latestPublishedPayload,
					...buildLiveDiscoveryCoHostPatch(),
					isHostPresent: true,
					hostLeftAtMs: null,
					autoCloseAtMs: null,
					lastSeenAtMs: Date.now()
				};
				latestPublishedPayload = livePayload;
				latestPublishedPayloadRef.current = livePayload;
				realtimeSocket.announceLiveStream(livePayload);
			}, 6e3);
			const initHostCameraAndSfu = async () => {
				try {
					setDurationSecs(0);
					setComments([]);
					setSessionGivers([]);
					setHostGiftCoinsReceived(0);
					clearLiveStreamMessages(activeStream.id, true).catch(() => {});
					getCurrentLiveHeartCount(activeStream.id).then((currentHearts) => {
						if (!isMounted) return;
						hostHeartBaselineRef = currentHearts;
						setHeartCountBaseline(currentHearts);
						if (latestPublishedPayload) {
							latestPublishedPayload = {
								...latestPublishedPayload,
								heartCountBaseline: currentHearts
							};
							updateLiveStreamFields(activeStream.id, { heartCountBaseline: currentHearts }).catch(() => {});
						}
					}).catch(() => {});
					const result = await liveRtcRouter.startSoloLiveHost({
						streamId: activeStream.id,
						hostId: auth.currentUser?.uid || currentUser.id,
						facing: facingMode,
						isVideoOn: isHostVideoOn,
						isMicOn: isHostMicOn,
						preferredEngine: activeStream.rtcEngine,
						onLocalStreamReady: (localStream) => {
							if (!isMounted) return;
							localHostStreamRef.current = localStream;
							setLocalHostMediaStream(localStream);
							setHostRawCameraTick((t) => t + 1);
							attachStreamToVideoSafely(hostVideoRef.current, localStream, true, false);
						},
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
							setLocalHostMediaStream(stream);
							setHostRawCameraTick((t) => t + 1);
							attachStreamToVideoSafely(hostVideoRef.current, stream, true, false);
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
					if (latestPublishedPayload) realtimeSocket.announceLiveStream({
						...latestPublishedPayload,
						isHostPresent: true,
						lastSeenAtMs: Date.now()
					});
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
				setLocalHostMediaStream(null);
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
				setLocalHostMediaStream(newStream);
				beautyPublishedTrackIdRef.current = null;
				setHostRawCameraTick((t) => t + 1);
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
		isHostMicOnRef.current = nextState;
		setIsHostMicOn(nextState);
		liveRtcRouter.setHostMicState(activeStream.id, nextState);
		const mediaSignal = {
			type: "live_media_state",
			scope: "host",
			streamId: activeStream.id,
			isMicOn: nextState,
			sentAtMs: Date.now()
		};
		realtimeSocket.sendRoomSignal("live", activeStream.id, mediaSignal);
		if (coHostStateRef.current?.partnerStreamId) realtimeSocket.sendRoomSignal("live", coHostStateRef.current.partnerStreamId, mediaSignal);
		updateLiveStreamFields(activeStream.id, { isMicOn: nextState }).catch(() => {});
		announceLiveDiscoveryState();
		showToast(nextState ? "Microphone Active 🎙️" : "Microphone Muted 🔇");
	};
	const handleToggleHostVideo = () => {
		if (!activeStream) return;
		const nextState = !isHostVideoOn;
		isHostVideoOnRef.current = nextState;
		setIsHostVideoOn(nextState);
		if (!nextState) setHostVideoReady(false);
		liveRtcRouter.setHostCameraState(activeStream.id, nextState);
		const mediaSignal = {
			type: "live_media_state",
			scope: "host",
			streamId: activeStream.id,
			isVideoOn: nextState,
			sentAtMs: Date.now()
		};
		realtimeSocket.sendRoomSignal("live", activeStream.id, mediaSignal);
		if (coHostStateRef.current?.partnerStreamId) realtimeSocket.sendRoomSignal("live", coHostStateRef.current.partnerStreamId, mediaSignal);
		updateLiveStreamFields(activeStream.id, { isVideoOn: nextState }).catch(() => {});
		announceLiveDiscoveryState();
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
		if (activeStream?.id) {
			liveRtcRouter.setViewerAudioMuted(activeStream.id, false);
			liveRtcRouter.resumeViewerAudio(activeStream.id);
		}
		if (coHostStateRef.current?.partnerStreamId && !isPartnerMutedByHostRef.current) {
			liveRtcRouter.setViewerAudioMuted(coHostStateRef.current.partnerStreamId, false);
			liveRtcRouter.resumeViewerAudio(coHostStateRef.current.partnerStreamId);
		}
		liveGuests.forEach((g) => {
			if (g.userId !== myEffectiveUid && g.publishStreamId) {
				liveRtcRouter.setViewerAudioMuted(g.publishStreamId, false);
				liveRtcRouter.resumeViewerAudio(g.publishStreamId);
			}
		});
		liveRtcRouter.resumeAllViewerAudio();
		window.dispatchEvent(new CustomEvent("alphamate-unlock-live-audio"));
		if (remoteVideoRef.current) {
			remoteVideoRef.current.muted = true;
			remoteVideoRef.current.play().catch(() => {});
		}
		if (remoteAudioRef.current && activeStream?.id && !liveRtcRouter.isStreamAudioManagedByEngine(activeStream.id)) {
			remoteAudioRef.current.muted = false;
			remoteAudioRef.current.play().catch(() => setAutoplayBlocked(true));
		}
		if (partnerAudioRef.current && coHostStateRef.current?.partnerStreamId && !isPartnerMutedByHostRef.current && !liveRtcRouter.isStreamAudioManagedByEngine(coHostStateRef.current.partnerStreamId)) {
			partnerAudioRef.current.muted = false;
			partnerAudioRef.current.play().catch(() => setAutoplayBlocked(true));
		}
		showToast(isInCoHost1v1 ? "1v1 Live Audio Playing 🔊" : isMultiGuestStageActive ? "Live Audio Playing 🔊" : "Host Audio Playing 🔊");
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
		if (!activeStream?.id) {
			setDurationSecs(0);
			return;
		}
		const startedAtMs = !isHost && typeof activeStream.broadcastStartedAtMs === "number" && Number.isFinite(activeStream.broadcastStartedAtMs) && activeStream.broadcastStartedAtMs <= Date.now() + 5e3 && Date.now() - activeStream.broadcastStartedAtMs < 432e5 ? activeStream.broadcastStartedAtMs : null;
		const initialSecs = startedAtMs ? Math.max(0, Math.floor((Date.now() - startedAtMs) / 1e3)) : 0;
		setDurationSecs(initialSecs);
		const timer = setInterval(() => {
			setDurationSecs((d) => d + 1);
		}, 1e3);
		return () => {
			clearInterval(timer);
		};
	}, [broadcastSessionKey, isHost]);
	const formatTime = (secs) => {
		const m = Math.floor(secs / 60);
		const s = secs % 60;
		return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
	};
	const triggerHostModeratorClearOverlay = (0, import_react.useCallback)((target) => {
		if (!canModerate || isBroadcastEnded) return;
		if (target?.closest?.("button, input, textarea, a, [role=\"button\"], [data-no-doubletap-clear=\"true\"]")) return;
		const now = Date.now();
		if (now - lastDoubleTapClearAtRef.current < 400) return;
		lastDoubleTapClearAtRef.current = now;
		setShowClearChatOverlay(true);
		if (clearChatOverlayTimerRef.current) clearTimeout(clearChatOverlayTimerRef.current);
		clearChatOverlayTimerRef.current = setTimeout(() => {
			setShowClearChatOverlay(false);
			clearChatOverlayTimerRef.current = null;
		}, 5500);
	}, [canModerate, isBroadcastEnded]);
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
		if (activeRole === "viewer" && remoteAudioRef.current && !isRemoteAudioMuted && activeStream?.id && !liveRtcRouter.isStreamAudioManagedByEngine(activeStream.id)) remoteAudioRef.current.play().then(() => setAutoplayBlocked(false)).catch(() => setAutoplayBlocked(true));
		if (activeRole === "host" || !isRemoteAudioMuted) {
			window.dispatchEvent(new CustomEvent("alphamate-unlock-live-audio"));
			liveRtcRouter.resumeAllViewerAudio();
			if (isInCoHost1v1 && coHostStateRef.current?.partnerStreamId && !isPartnerMutedByHostRef.current) {
				const pId = coHostStateRef.current.partnerStreamId;
				liveRtcRouter.resumeViewerAudio(pId);
				if (partnerAudioRef.current && !liveRtcRouter.isStreamAudioManagedByEngine(pId)) {
					partnerAudioRef.current.muted = false;
					partnerAudioRef.current.play().then(() => setAutoplayBlocked(false)).catch(() => {});
				}
			}
			if (isMultiGuestStageActive) liveGuests.forEach((g) => {
				if (g.userId !== myEffectiveUid && g.publishStreamId) liveRtcRouter.resumeViewerAudio(g.publishStreamId);
			});
			if (activeRole === "host" && autoplayBlocked) setAutoplayBlocked(false);
		}
		const now = Date.now();
		if (now - lastTapRef.current < 320) {
			const clientX = "touches" in e && e.touches[0] ? e.touches[0].clientX : e.clientX;
			const clientY = "touches" in e && e.touches[0] ? e.touches[0].clientY : e.clientY;
			spawnHeart(clientX, clientY);
			spawnHeart(clientX ? clientX + 15 : void 0, clientY ? clientY - 15 : void 0);
			triggerHostModeratorClearOverlay(e.target);
			lastHeartSentAtRef.current = Date.now();
			if (activeStream?.id) sendLiveHeart("live", activeStream.id).catch((err) => console.warn("[Live heart send]", err));
			lastTapRef.current = 0;
		} else lastTapRef.current = now;
	};
	(0, import_react.useEffect)(() => {
		if (!activeStream?.id) return;
		const currentStreamId = activeStream.id;
		liveMessagesHydratedRef.current = false;
		ignoredHistoricalMsgIdsRef.current.clear();
		latestRemoteMsgIdsRef.current.clear();
		acceptedLiveMsgIdsRef.current.clear();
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
				latestRemoteMsgIdsRef.current = new Set(visibleRemoteComments.map((rc) => String(rc.id || "")).filter(Boolean));
				if (!liveMessagesHydratedRef.current) {
					liveMessagesHydratedRef.current = true;
					visibleRemoteComments.forEach((rc) => {
						if (rc.isGiftHighlight) {
							const key = String(rc.giftEventId || rc.id || "").trim();
							if (key) seenLiveGiftEventIdsRef.current.add(key);
						}
						const rcId = String(rc.id || "");
						const rcSentMs = Number(rc.sentAtMs || 0);
						const isOwnBrandNewMsg = Boolean(rc.senderId) && (rc.senderId === myEffectiveUid || rc.senderId === currentUser.id) && rcSentMs >= streamJoinedAtRef.current;
						if (rcId && !isOwnBrandNewMsg) ignoredHistoricalMsgIdsRef.current.add(rcId);
						else if (rcId && isOwnBrandNewMsg) acceptedLiveMsgIdsRef.current.add(rcId);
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
				const mappedRemote = visibleRemoteComments.filter((rc) => {
					if (rc.isGiftHighlight || rc.giftId || rc.giftName) return false;
					const rcId = String(rc.id || "");
					if (!rcId || ignoredHistoricalMsgIdsRef.current.has(rcId)) return false;
					if (!acceptedLiveMsgIdsRef.current.has(rcId)) {
						const sentMs = Number(rc.sentAtMs || (rc.createdAt?.toMillis ? rc.createdAt.toMillis() : 0));
						if (sentMs > 0 && sentMs < streamJoinedAtRef.current - 15e3) {
							ignoredHistoricalMsgIdsRef.current.add(rcId);
							return false;
						}
						acceptedLiveMsgIdsRef.current.add(rcId);
					}
					return true;
				}).map((rc, idx) => ({
					id: rc.id,
					senderId: rc.senderId,
					user: rc.user || "Viewer",
					avatar: rc.avatar,
					text: rc.text || "",
					vipLevel: rc.vipLevel ?? 0,
					level: rc.level ?? 0,
					isGiftHighlight: rc.isGiftHighlight,
					isEntryNotice: rc.isEntryNotice,
					isEdited: Boolean(rc.isEdited),
					createdAtMs: Number(rc.sentAtMs || (rc.createdAt?.toMillis ? rc.createdAt.toMillis() : streamJoinedAtRef.current + idx))
				}));
				setComments((prev) => {
					const localOnly = prev.filter((c) => c.isAiBot || c.isEntryNotice && String(c.id).startsWith("join_"));
					if (localOnly.length === 0) return mappedRemote;
					return [...mappedRemote, ...localOnly].sort((a, b) => (a.createdAtMs ?? 0) - (b.createdAtMs ?? 0)).slice(-150);
				});
			} else {
				latestRemoteMsgIdsRef.current.clear();
				if (!liveMessagesHydratedRef.current) liveMessagesHydratedRef.current = true;
				else setComments((prev) => prev.filter((c) => c.isAiBot));
			}
		});
		return () => {
			unsubscribe();
		};
	}, [
		broadcastSessionKey,
		liveRefreshTick,
		enqueueLiveGiftAnimation,
		handleIncomingLiveSignal,
		myEffectiveUid,
		currentUser.id
	]);
	const handleSendComment = (e) => {
		e.preventDefault();
		const trimmedInput = inputComment.trim();
		if (!trimmedInput || !activeStream?.id) return;
		const corrected = applyChatAutoCorrect(trimmedInput);
		if (editingLiveComment) {
			const targetId = editingLiveComment.id;
			setEditingLiveComment(null);
			setInputComment("");
			setShowLiveEmojiPicker(false);
			setComments((prev) => prev.map((c) => c.id === targetId ? {
				...c,
				text: corrected,
				isEdited: true
			} : c));
			updateLiveStreamMessageText(activeStream.id, targetId, corrected).then((ok) => {
				if (ok) showToast("Comment updated!");
			});
			return;
		}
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
			senderId: uid,
			sentAtMs: nowMs
		}).catch((err) => console.warn("Failed to send live comment:", err));
	};
	(0, import_react.useEffect)(() => {
		streamJoinedAtRef.current = Date.now();
		seenLiveGiftEventIdsRef.current.clear();
		seenLiveViewerIdsRef.current.clear();
		liveViewersSeededRef.current = false;
		liveMessagesHydratedRef.current = false;
		ignoredHistoricalMsgIdsRef.current.clear();
		latestRemoteMsgIdsRef.current.clear();
		acceptedLiveMsgIdsRef.current.clear();
		liveGiftStartedAtRef.current.clear();
		liveGiftHeartbeatsRef.current.clear();
		giftQueueRef.current = [];
		comboTrackingRef.current = null;
		setComments([]);
		setSessionGivers([]);
		setHostGiftCoinsReceived(0);
		setRawHeartCount(0);
		setHeartCountBaseline(Math.max(0, Number(activeStream?.heartCountBaseline || 0)));
		setModeratorIds(Array.isArray(activeStream?.moderatorIds) ? activeStream.moderatorIds : []);
		setKickedUserIds(Array.isArray(activeStream?.kickedUserIds) ? activeStream.kickedUserIds : []);
		setBlockedUserIds(Array.isArray(activeStream?.blockedUserIds) ? activeStream.blockedUserIds : []);
		setShowClearChatOverlay(false);
		setEditingLiveComment(null);
		setReplyingToLiveComment(null);
		setShowOfficialWelcome(true);
		setActiveGiftAnimations([]);
		clearActiveGiftBanner();
		audioManager.stopAll();
		return () => {
			if (clearChatOverlayTimerRef.current) {
				clearTimeout(clearChatOverlayTimerRef.current);
				clearChatOverlayTimerRef.current = null;
			}
			liveGiftStartedAtRef.current.clear();
			liveGiftHeartbeatsRef.current.clear();
			giftQueueRef.current = [];
			comboTrackingRef.current = null;
			setActiveGiftAnimations([]);
			clearActiveGiftBanner();
			audioManager.stopAll();
		};
	}, [broadcastSessionKey, clearActiveGiftBanner]);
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
	(0, import_react.useEffect)(() => {
		setFloatingLiveCombo(null);
	}, [activeStream?.id]);
	(0, import_react.useEffect)(() => {
		if (showGiftDrawer) setFloatingLiveCombo(null);
	}, [showGiftDrawer]);
	const handleSendSelectedGift = (customMultiplier, overrideGift, comboContext) => {
		if (!activeStream?.id) return false;
		const giftToSend = overrideGift || selectedGift;
		if (!giftToSend) {
			showToast("No gifts are available right now.");
			return false;
		}
		const qty = customMultiplier || giftQuantityMultiplier;
		const unitCost = giftToSend.costInCoins ?? giftToSend.coins;
		const directRecipient = giftRecipientUser || activeStream.host;
		const multiTargets = comboContext?.lockedTargets && comboContext.lockedTargets.length > 0 ? comboContext.lockedTargets : isMultiGuestStageActive && liveStageRecipients.length > 0 && selectedGiftRecipientIds.length > 0 ? liveStageRecipients.filter((r) => selectedGiftRecipientIds.includes(r.id)).map((r) => ({
			id: r.id,
			displayName: r.displayName,
			streamId: activeStream.id
		})) : [{
			id: directRecipient?.id || activeStream.host.id || "host_01",
			displayName: directRecipient?.displayName || activeStream.host.displayName || "Host",
			streamId: activeStream.id
		}];
		if (multiTargets.length === 0) {
			showToast("Please select at least one recipient.");
			return false;
		}
		const perTargetCoins = unitCost * qty;
		const requiredCoins = perTargetCoins * multiTargets.length;
		if (coins < requiredCoins) {
			showToast(`Insufficient coins! You need ${requiredCoins.toLocaleString()} coins for ${multiTargets.length > 1 ? `${multiTargets.length} recipients × ` : ""}${qty}x ${giftToSend.name}. Recharge in Wallet 💰`);
			return false;
		}
		const succeededTargets = [];
		for (const target of multiTargets) if (sendLiveGift(giftToSend, target.id, qty, target.displayName, {
			context: "live",
			streamId: target.streamId
		})) {
			succeededTargets.push(target);
			incrementLiveParticipantGiftCoins({
				streamId: target.streamId,
				hostId: target.streamId === activeStream.id ? activeStream.host.id : target.id,
				recipientId: target.id,
				guests: target.streamId === activeStream.id ? liveGuests : [],
				deltaCoins: perTargetCoins
			});
		}
		if (succeededTargets.length === 0) return false;
		const totalActualCoins = perTargetCoins * succeededTargets.length;
		const primaryTarget = succeededTargets[0];
		const allStageSelected = isMultiGuestStageActive && liveStageRecipients.length > 1 && succeededTargets.length === liveStageRecipients.length;
		const recipientName = succeededTargets.length === 1 ? primaryTarget.displayName : allStageSelected ? `All Stage (${succeededTargets.length})` : `${succeededTargets.length} participants`;
		clearActiveGiftBanner();
		const now = Date.now();
		const prevCombo = comboTrackingRef.current;
		const isSameComboChain = prevCombo !== null && prevCombo.giftId === giftToSend.id && now - prevCombo.lastTapAt < Math.max(GIFT_COMBO_WINDOW_MS, 5600);
		const nextCombo = typeof comboContext?.forcedComboCount === "number" ? Math.min(100, Math.max(1, comboContext.forcedComboCount)) : isSameComboChain ? Math.min(100, prevCombo.count + 1) : 1;
		const nextTotalCoins = (isSameComboChain ? prevCombo.totalCoins : 0) + totalActualCoins;
		const startedAt = isSameComboChain ? prevCombo.startedAt : now;
		comboTrackingRef.current = {
			giftId: giftToSend.id,
			count: nextCombo,
			totalCoins: nextTotalCoins,
			startedAt,
			lastTapAt: now
		};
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
			quantity: qty * succeededTargets.length,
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
			quantity: qty * succeededTargets.length,
			timestamp: now,
			streamId: activeStream.id
		});
		const giftChatText = `sent ${giftToSend.name} ${qty > 1 ? `x${qty} ` : ""}to ${recipientName}! ${giftToSend.icon} (+${totalActualCoins.toLocaleString()} 💰)${nextCombo > 1 ? ` [Combo x${nextCombo} 🔥]` : ""}`;
		const senderUid = auth.currentUser?.uid || currentUser.id;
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
			quantity: qty * succeededTargets.length,
			comboCount: nextCombo,
			sentAtMs: now
		}).catch(() => {});
		spawnHeart();
		spawnHeart();
		awardPkPoints(totalActualCoins, "gift", `pk_gift_${giftEventId}`, {
			id: senderUid,
			displayName: currentUser.displayName,
			avatar: currentUser.avatar,
			level: currentUser.level ?? 0,
			vipTier: currentUser.vipTier ?? 0,
			giftCount: qty * succeededTargets.length,
			lastGiftIcon: giftToSend.icon,
			giftName: giftToSend.name,
			giftThumbnailUrl: hydratedGiftToSend.thumbnailUrl,
			comboCount: nextCombo,
			recipientName,
			recipientHostId: primaryTarget.id
		});
		setSessionGivers((prev) => {
			const existingIdx = prev.findIndex((g) => g.user.id === currentUser.id);
			let updated;
			if (existingIdx !== -1) updated = prev.map((g, idx) => idx === existingIdx ? {
				...g,
				totalCoins: g.totalCoins + totalActualCoins,
				giftCount: g.giftCount + qty * succeededTargets.length,
				lastGiftName: giftToSend.name,
				lastGiftIcon: giftToSend.icon
			} : g);
			else updated = [...prev, {
				user: currentUser,
				totalCoins: totalActualCoins,
				giftCount: qty * succeededTargets.length,
				lastGiftName: giftToSend.name,
				lastGiftIcon: giftToSend.icon
			}];
			return updated.sort((a, b) => b.totalCoins - a.totalCoins);
		});
		const comboSessionKey = `${giftToSend.id}_${succeededTargets.map((t) => t.id).join(",")}_${qty}`;
		setFloatingLiveCombo({
			sessionKey: comboSessionKey,
			gift: hydratedGiftToSend,
			comboCount: nextCombo,
			unitTapCost: totalActualCoins,
			recipientLabel: recipientName,
			lastTapAtMs: now,
			durationMs: FLOATING_COMBO_WINDOW_MS,
			quantity: qty,
			targets: succeededTargets
		});
		if (!comboContext?.fromFloatingCombo) showToast(`Sent ${qty > 1 ? `${qty}x ` : ""}${giftToSend.name} to ${recipientName}! ${giftToSend.icon}`);
		return true;
	};
	const handleLiveFloatingComboTap = () => {
		if (!floatingLiveCombo) return;
		if (floatingLiveCombo.comboCount >= 100) return;
		const nextCount = Math.min(100, floatingLiveCombo.comboCount + 1);
		handleSendSelectedGift(floatingLiveCombo.quantity, floatingLiveCombo.gift, {
			lockedTargets: floatingLiveCombo.targets,
			forcedComboCount: nextCount,
			fromFloatingCombo: true
		});
	};
	const handleShareBroadcast = async () => {
		const url = window.location.href;
		if (await copyToClipboard(url)) showToast("Live stream link copied to clipboard! 🔗");
		setShowShareModal(true);
	};
	const performCloseLiveStream = () => {
		const active = coHostStateRef.current;
		setHostExitModalMode(null);
		partyMusicPlayer.stopAll();
		if (isHost && activeStream?.id) {
			if (active?.partnerStreamId) {
				persistOwnLiveCoHostState(activeStream.id, null);
				sendLiveSignalToStream(active.partnerStreamId, "cohost_end", {
					sessionId: active.sessionId,
					fromStreamId: activeStream.id
				});
			}
			cleanupLiveGuestsOnStreamEnd(activeStream.id);
		} else if (!isHost && activeStream?.id && myGuestSeat) {
			removeLiveGuestSlot(activeStream.id, myGuestSeat.slotIndex);
			liveRtcRouter.stopHostBroadcast(myGuestSeat.publishStreamId, true).catch(() => {});
		}
		closeLiveStream();
	};
	const handleExitLiveStream = () => {
		if (!isHost) {
			performCloseLiveStream();
			return;
		}
		if (pkStateRef.current?.status === "active") {
			setHostExitModalMode("pk");
			return;
		}
		if (coHostStateRef.current) {
			setHostExitModalMode("cohost_1v1");
			return;
		}
		setHostExitModalMode("close_broadcast");
	};
	if (!activeStream) return null;
	const hostVipTier = activeStream.host.vipTier ?? 0;
	const hostLevel = activeStream.host.level ?? 0;
	const isThisBroadcastHostB = coHostState?.role === "hostB";
	const leftCoHostMeta = {
		user: activeStream.host,
		isPrimary: true,
		isVideoOn: isCameraActive,
		isMicOn: isMicActive
	};
	const rightCoHostMeta = {
		user: coHostState?.partnerHost || activeStream.host,
		isPrimary: false,
		isVideoOn: partnerIsVideoOn,
		isMicOn: partnerIsMicOn
	};
	const pkLeftScoreVal = isThisBroadcastHostB ? pkState?.hostBScore ?? 0 : pkState?.hostAScore ?? 0;
	const pkRightScoreVal = isThisBroadcastHostB ? pkState?.hostAScore ?? 0 : pkState?.hostBScore ?? 0;
	const pkTotalPoints = pkLeftScoreVal + pkRightScoreVal;
	const pkLeftPct = pkTotalPoints > 0 ? Math.max(12, Math.min(88, Math.round(pkLeftScoreVal / pkTotalPoints * 100))) : 50;
	const pkPhase = isPkActive && pkState ? getPkPhaseState(pkState.startedAtMs, pkState.endsAtMs, pkClockNowMs, pkState.hostAFirst2MinCoins || 0, pkState.hostBFirst2MinCoins || 0) : null;
	const pkLeftContributors = isThisBroadcastHostB ? pkState?.hostBContributors || [] : pkState?.hostAContributors || [];
	const pkRightContributors = isThisBroadcastHostB ? pkState?.hostAContributors || [] : pkState?.hostBContributors || [];
	const pkLeftFirst2MinCoins = isThisBroadcastHostB ? pkState?.hostBFirst2MinCoins || 0 : pkState?.hostAFirst2MinCoins || 0;
	const pkRightFirst2MinCoins = isThisBroadcastHostB ? pkState?.hostAFirst2MinCoins || 0 : pkState?.hostBFirst2MinCoins || 0;
	const pkLeftActiveMult = isThisBroadcastHostB ? pkPhase?.activeMultiplierB ?? 1 : pkPhase?.activeMultiplierA ?? 1;
	const pkRightActiveMult = isThisBroadcastHostB ? pkPhase?.activeMultiplierA ?? 1 : pkPhase?.activeMultiplierB ?? 1;
	const pkLeftQualifiedMult = isThisBroadcastHostB ? pkPhase?.qualifiedB ?? 1 : pkPhase?.qualifiedA ?? 1;
	const pkRightQualifiedMult = isThisBroadcastHostB ? pkPhase?.qualifiedA ?? 1 : pkPhase?.qualifiedB ?? 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: liveRootRef,
		onDoubleClick: (e) => {
			if (activeRole === "viewer" && remoteVideoRef.current) remoteVideoRef.current.play().catch(() => {});
			if (activeRole === "viewer" && remoteAudioRef.current && !isRemoteAudioMuted) remoteAudioRef.current.play().then(() => setAutoplayBlocked(false)).catch(() => {});
			if (activeRole === "host" || !isRemoteAudioMuted) window.dispatchEvent(new CustomEvent("alphamate-unlock-live-audio"));
			spawnHeart(e.clientX, e.clientY);
			spawnHeart(e.clientX + 10, e.clientY - 20);
			triggerHostModeratorClearOverlay(e.target);
			if (Date.now() - lastHeartSentAtRef.current > 180) {
				lastHeartSentAtRef.current = Date.now();
				if (activeStream?.id) sendLiveHeart("live", activeStream.id).catch((err) => console.warn("[Live heart send]", err));
			}
		},
		onTouchStart: handleScreenTouchOrClick,
		className: `relative w-full h-full bg-black text-white overflow-hidden flex flex-col justify-start select-none ${isAndroidNative ? "am-live-gpu-safe" : ""}`,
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
			canModerate && showClearChatOverlay && !isBroadcastEnded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-no-doubletap-clear": "true",
				className: "fixed top-20 left-1/2 -translate-x-1/2 z-[115] flex items-center gap-1.5 pl-3 pr-1.5 py-1.5 rounded-full bg-[#160B28]/95 border border-rose-500/45 shadow-[0_10px_30px_rgba(0,0,0,0.65)] backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-200",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: (e) => {
						e.stopPropagation();
						handleClearChat();
					},
					className: "flex items-center gap-1.5 text-[11px] font-bold text-rose-100 hover:text-white cursor-pointer pr-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5 text-rose-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "whitespace-nowrap",
						children: "Clear Comment History"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: (e) => {
						e.stopPropagation();
						setShowClearChatOverlay(false);
						if (clearChatOverlayTimerRef.current) {
							clearTimeout(clearChatOverlayTimerRef.current);
							clearChatOverlayTimerRef.current = null;
						}
					},
					className: "w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white cursor-pointer",
					"aria-label": "Dismiss clear comment history option",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })
				})]
			}),
			toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed top-16 left-1/2 -translate-x-1/2 z-[120] px-4 py-2 rounded-full bg-[#180E2C]/95 border border-[#A855F7]/40 text-white text-xs font-bold shadow-2xl backdrop-blur-md flex items-center gap-2 animate-bounce pointer-events-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: toastMessage })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-0 bg-[#0A0614] overflow-hidden",
				children: !isInCoHost1v1 && !isMultiGuestStageActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full h-full flex items-center justify-center bg-[#0A0614] overflow-hidden",
					children: [activeRole === "host" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						ref: hostVideoRef,
						autoPlay: true,
						playsInline: true,
						muted: true,
						onLoadedData: () => setHostVideoReady(true),
						onPlaying: () => setHostVideoReady(true),
						className: `w-full h-full ${beautyConfig.fitMode === "wide" ? "object-contain" : "object-cover"} ${facingMode === "user" ? "scale-x-[-1]" : "scale-x-100"} ${isCameraActive && hostVideoReady ? "opacity-100" : "opacity-0 pointer-events-none"}`
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						ref: remoteVideoRef,
						autoPlay: true,
						playsInline: true,
						muted: true,
						onLoadedData: () => setRemoteVideoReady(true),
						onPlaying: () => setRemoteVideoReady(true),
						className: `w-full h-full object-cover ${isCameraActive && remoteVideoReady ? "opacity-100" : "opacity-0 pointer-events-none"}`
					}), isCameraActive && (activeRole === "host" ? hostVideoReady : remoteVideoReady) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25 pointer-events-none" })]
				}), (!isCameraActive || !(activeRole === "host" ? hostVideoReady : remoteVideoReady)) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-0 z-[1] overflow-hidden bg-[#0A0614]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: getHdImageUrl(activeStream.host.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
							alt: activeStream.host.displayName,
							referrerPolicy: "no-referrer",
							className: "w-full h-full object-cover object-center select-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-black/75 pointer-events-none" }),
						!isCameraActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
				pkLowerViewport: isInCoHost1v1 || isPkActive || isMultiGuestStageActive,
				pkLowerTopPx: isMultiGuestStageActive ? guestLowerTopPx : pkLowerTopPx,
				bannerTopPx: giftBannerTopPx > 0 ? giftBannerTopPx : void 0,
				foregroundOverComments: true,
				currentEvent: giftEv,
				onComplete: handleGiftOverlayComplete,
				onDurationDetected: handleLiveGiftDurationDetected,
				onProgress: handleLiveGiftPlaybackProgress
			}, `live_bg_${giftEv.id}`)),
			(activeRole === "viewer" || isMultiGuestStageActive || isInCoHost1v1) && streamStatus === "live" && autoplayBlocked && !isBroadcastEnded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: handleUnmuteRemoteAudio,
				className: "absolute top-24 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] border border-white/30 text-white text-xs font-black shadow-2xl flex items-center gap-2 cursor-pointer animate-bounce",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isInCoHost1v1 ? "Tap to Enable Partner Voice" : isMultiGuestStageActive ? "Tap to Enable Guest Audio" : "Tap to Unmute Host Audio" })]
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
				pkLowerViewport: isInCoHost1v1 || isPkActive || isMultiGuestStageActive,
				pkLowerTopPx: isMultiGuestStageActive ? guestLowerTopPx : pkLowerTopPx,
				bannerTopPx: giftBannerTopPx > 0 ? giftBannerTopPx : void 0,
				foregroundOverComments: true,
				currentEvent: giftEv,
				onComplete: handleGiftOverlayComplete,
				onDurationDetected: handleLiveGiftDurationDetected,
				onProgress: handleLiveGiftPlaybackProgress
			}, `live_fg_${giftEv.id}`)),
			isInCoHost1v1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-[45] pt-1.5 pb-1 px-2 shrink-0 flex flex-col gap-1 pointer-events-none bg-gradient-to-b from-[#0E071B]/95 to-transparent",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-1.5 flex-nowrap min-w-0 pointer-events-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => {
							if (activeRole === "viewer") {
								setSelectedUserForActionSheet(activeStream.host);
								setShowUserActionSheet(true);
							}
						},
						className: `flex items-center gap-1.5 p-0.5 pl-1 pr-2 rounded-full bg-black/70 border border-white/10 shadow-md min-w-0 flex-1 max-w-[62%] ${activeRole === "viewer" ? "cursor-pointer hover:border-[#A855F7]/40" : ""}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
								avatarUrl: activeStream.host.avatar,
								vipTier: hostVipTier,
								size: "sm",
								showCrownBadge: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-black text-white truncate",
											children: activeStream.host.displayName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
											level: hostLevel,
											size: "xs",
											className: "shrink-0"
										}),
										hostVipTier > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "hidden sm:inline px-1 rounded bg-[#7928CA]/30 text-[#C084FC] text-[8px] font-black shrink-0 whitespace-nowrap",
											children: ["VIP ", hostVipTier]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 text-[9px] text-zinc-300 leading-none mt-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-nums",
										children: formatTime(durationSecs)
									})]
								})]
							}),
							!isHost && activeStream?.host?.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: (e) => {
									e.stopPropagation();
									handleToggleFollowUser(activeStream.host);
								},
								className: `px-2 py-0.5 rounded-full text-[9px] font-bold transition-all cursor-pointer shrink-0 whitespace-nowrap ${isFollowing && hostFollowsMe ? "bg-emerald-500/25 text-emerald-200 border border-emerald-400/40" : isFollowing ? "bg-zinc-700 text-zinc-200" : "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-sm"}`,
								children: isFollowing && hostFollowsMe ? "Friends" : isFollowing ? "Following" : hostFollowsMe ? "Follow" : "+ Follow"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 shrink-0 flex-nowrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setShowViewersModal(true),
								className: "flex items-center gap-1 px-2 py-1 rounded-full bg-black/70 border border-white/10 hover:border-[#A855F7]/40 text-[10px] font-bold text-zinc-200 hover:text-white cursor-pointer whitespace-nowrap",
								title: "View Live Audience",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3 h-3 text-[#C084FC] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums",
									children: viewerCount.toLocaleString()
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: (e) => {
									e.stopPropagation();
									spawnHeart();
									if (activeStream?.id) sendLiveHeart("live", activeStream.id).catch((err) => console.warn("[Live heart send]", err));
								},
								className: "inline-flex items-center gap-1 px-2 py-1 rounded-full bg-pink-500/15 border border-pink-400/40 text-pink-200 hover:bg-pink-500/25 active:scale-95 transition-all cursor-pointer shrink-0 whitespace-nowrap",
								title: "Send a heart",
								"aria-label": "Send a heart",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3 h-3 fill-pink-500 text-pink-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-black tabular-nums",
									children: totalHeartCount.toLocaleString()
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: handleExitLiveStream,
								className: "w-7 h-7 rounded-full bg-black/70 border border-white/15 flex items-center justify-center text-zinc-200 hover:text-white cursor-pointer shrink-0",
								title: "Leave Stream",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-1.5 flex-nowrap min-w-0 pointer-events-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-w-0 flex-1 overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopGiversLeaderboard, {
							givers: sessionGivers,
							currentUser,
							onSelectUser: (targetUser) => {
								setSelectedUserForActionSheet(targetUser);
								setShowUserActionSheet(true);
							},
							onOpenGiftDrawer: () => setShowGiftDrawer(true)
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 shrink-0 flex-nowrap",
						children: [
							activeRole === "host" && !isPkActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: pkRequestPending,
								onClick: (e) => {
									e.stopPropagation();
									handleRequestPkMatch();
								},
								className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black shadow-md transition-all shrink-0 whitespace-nowrap ${pkRequestPending ? "bg-amber-500/25 text-amber-200 border border-amber-400/40 cursor-wait" : "bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white border border-white/30 active:scale-95 cursor-pointer"}`,
								title: "Request 5-Minute PK Match",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums",
									children: pkRequestPending ? "PK..." : "PK"
								})]
							}),
							isHostByUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handleToggleRolePerspective,
								className: "px-1.5 py-0.5 rounded-full bg-[#180E2C]/90 border border-[#A855F7]/40 text-[9px] font-bold text-[#C084FC] hover:text-white transition-colors cursor-pointer flex items-center gap-0.5 shrink-0 whitespace-nowrap",
								title: "Toggle between Host Controls and Viewer Mode",
								children: [activeRole === "host" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3 h-3 text-emerald-400 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3 h-3 text-cyan-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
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
								className: "w-6 h-6 shrink-0",
								title: "Refresh Broadcast & Network"
							})
						]
					})]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
								if (activeStream?.id) sendLiveHeart("live", activeStream.id).catch((err) => console.warn("[Live heart send]", err));
							},
							className: "inline-flex items-center gap-1 px-2 py-1 rounded-full bg-pink-500/15 border border-pink-400/40 text-pink-200 hover:bg-pink-500/25 active:scale-95 transition-all cursor-pointer shrink-0",
							title: "Send a heart",
							"aria-label": "Send a heart",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3.5 h-3.5 fill-pink-500 text-pink-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-black tabular-nums",
								children: totalHeartCount.toLocaleString()
							})]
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
			isInCoHost1v1 && coHostState && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-20 w-full shrink-0 mt-0 flex flex-col",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: pkStageBoundaryRef,
					className: "w-full flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						ref: pkVideoFrameRef,
						className: "relative w-full h-[43vh] bg-[#140926] border-y border-purple-500/40 overflow-hidden shadow-2xl",
						children: [
							isPkActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute top-0 inset-x-0 z-30 pointer-events-none",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative h-5 w-full flex overflow-hidden bg-black/65 border-b border-white/15",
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
							pkWinnerBanner && (() => {
								const bannerLeftScore = isThisBroadcastHostB ? pkWinnerBanner.rightScore : pkWinnerBanner.leftScore;
								const bannerRightScore = isThisBroadcastHostB ? pkWinnerBanner.leftScore : pkWinnerBanner.rightScore;
								const bannerLeftHostName = isThisBroadcastHostB ? pkWinnerBanner.rightHostName : pkWinnerBanner.leftHostName;
								const bannerRightHostName = isThisBroadcastHostB ? pkWinnerBanner.leftHostName : pkWinnerBanner.rightHostName;
								const bannerWinnerSide = pkWinnerBanner.isDraw ? "draw" : isThisBroadcastHostB ? pkWinnerBanner.winnerSide === "left" ? "right" : "left" : pkWinnerBanner.winnerSide;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-0 z-40 pointer-events-none overflow-hidden",
									children: pkWinnerBanner.isDraw ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-full h-full bg-black/65 flex items-center justify-center p-4 text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-5 py-3.5 rounded-2xl bg-[#1A0D32]/95 border border-amber-400/70 shadow-2xl animate-pk-score-pop",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-3xl mb-1",
													children: "🤝✨"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-base font-black text-white tracking-wide",
													children: "PK MATCH DRAW!"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-1.5 flex items-center justify-center gap-3 text-lg font-black text-amber-300 tabular-nums",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bannerLeftScore.toLocaleString() }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs text-zinc-400",
															children: "VS"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bannerRightScore.toLocaleString() })
													]
												})
											]
										})
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-full h-full grid grid-cols-2",
										children: ["left", "right"].map((panelSide) => {
											const isWinnerPanel = bannerWinnerSide === panelSide;
											const sideScore = panelSide === "left" ? bannerLeftScore : bannerRightScore;
											const sideHostName = panelSide === "left" ? bannerLeftHostName : bannerRightHostName;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `relative flex flex-col items-center justify-center p-2 overflow-hidden ${isWinnerPanel ? "bg-gradient-to-b from-amber-500/30 via-yellow-500/15 to-black/75 border-r border-amber-400/40" : "bg-gradient-to-b from-sky-950/60 via-slate-900/55 to-black/80"}`,
												children: isWinnerPanel ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [[
													{
														left: "10%",
														delay: "0s",
														x: "-12px",
														icon: "🎉"
													},
													{
														left: "28%",
														delay: "0.35s",
														x: "14px",
														icon: "✨"
													},
													{
														left: "52%",
														delay: "0.15s",
														x: "-10px",
														icon: "🎊"
													},
													{
														left: "74%",
														delay: "0.55s",
														x: "16px",
														icon: "⭐"
													},
													{
														left: "88%",
														delay: "0.25s",
														x: "-14px",
														icon: "🎉"
													}
												].map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "absolute top-0 text-sm animate-pk-confetti pointer-events-none select-none",
													style: {
														left: c.left,
														animationDelay: c.delay,
														"--confetti-x": c.x
													},
													children: c.icon
												}, idx)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative z-10 flex flex-col items-center text-center",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1 mb-1",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-2xl sm:text-3xl animate-pk-win-joy drop-shadow-[0_0_12px_rgba(251,191,36,0.9)]",
																	children: "🥳"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "px-3 py-0.5 rounded-md bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-[#1E1102] text-xs font-black tracking-wider shadow-[0_0_20px_rgba(251,191,36,0.75)] flex items-center gap-1",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WIN" })]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-2xl sm:text-3xl animate-pk-win-joy drop-shadow-[0_0_12px_rgba(251,191,36,0.9)]",
																	style: { animationDelay: "0.2s" },
																	children: "😄"
																})
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "animate-pk-score-pop mb-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xl sm:text-2xl font-black text-amber-200 tabular-nums leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]",
																children: sideScore.toLocaleString()
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[9px] font-bold text-amber-100/90 truncate max-w-[135px] mt-0.5",
																children: sideHostName
															})]
														}),
														pkWinnerBanner.mvpContributor && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex flex-col items-center animate-mvp-spin",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "relative",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																		src: pkWinnerBanner.mvpContributor.avatar,
																		alt: pkWinnerBanner.mvpContributor.displayName,
																		referrerPolicy: "no-referrer",
																		className: "w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover ring-[3px] ring-amber-400 shadow-[0_0_28px_rgba(251,191,36,0.85)]"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-gradient-to-r from-amber-400 to-orange-500 text-[#1D0F02] text-[9.5px] font-black tracking-wider shadow-lg border border-yellow-200",
																		children: "MVP"
																	})]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "mt-2.5 text-[10px] font-black text-white truncate max-w-[130px] drop-shadow",
																	children: pkWinnerBanner.mvpContributor.displayName
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																	className: "text-[9.5px] font-bold text-amber-300 tabular-nums drop-shadow",
																	children: [pkWinnerBanner.mvpContributor.points.toLocaleString(), " pts"]
																})
															]
														})
													]
												})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [[
													{
														left: "18%",
														delay: "0s"
													},
													{
														left: "38%",
														delay: "0.45s"
													},
													{
														left: "62%",
														delay: "0.2s"
													},
													{
														left: "82%",
														delay: "0.65s"
													}
												].map((drop, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "absolute top-6 text-sm animate-pk-teardrop pointer-events-none select-none",
													style: {
														left: drop.left,
														animationDelay: drop.delay
													},
													children: "💧"
												}, idx)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative z-10 flex flex-col items-center text-center",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-4xl sm:text-5xl animate-pk-lose-cry drop-shadow-[0_4px_14px_rgba(56,189,248,0.6)] mb-1",
															children: "😭"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "px-3 py-0.5 rounded-md bg-slate-900/90 border border-sky-400/50 text-sky-200 text-xs font-black tracking-wider shadow-lg mb-1.5",
															children: "LOSE"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "animate-pk-score-pop",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xl sm:text-2xl font-black text-sky-200 tabular-nums leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]",
																children: sideScore.toLocaleString()
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[9px] font-bold text-slate-300 truncate max-w-[135px] mt-0.5",
																children: sideHostName
															})]
														})
													]
												})] })
											}, panelSide);
										})
									})
								});
							})(),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full h-full grid grid-cols-2 gap-[2px] bg-purple-500/30",
								children: [{
									side: "left",
									meta: leftCoHostMeta,
									score: pkLeftScoreVal,
									activeMult: pkLeftActiveMult,
									qualifiedMult: pkLeftQualifiedMult
								}, {
									side: "right",
									meta: rightCoHostMeta,
									score: pkRightScoreVal,
									activeMult: pkRightActiveMult,
									qualifiedMult: pkRightQualifiedMult
								}].map(({ side, meta, score, activeMult, qualifiedMult }) => {
									const tileVideoReady = meta.isPrimary ? activeRole === "host" ? hostVideoReady : remoteVideoReady : partnerVideoReady;
									const showLiveTileVideo = meta.isVideoOn && tileVideoReady;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative w-full h-full bg-[#0C0618] overflow-hidden",
										children: [
											meta.isPrimary ? activeRole === "host" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
												ref: hostVideoRef,
												autoPlay: true,
												playsInline: true,
												muted: true,
												onLoadedData: () => setHostVideoReady(true),
												onPlaying: () => setHostVideoReady(true),
												className: `w-full h-full object-cover ${facingMode === "user" ? "scale-x-[-1]" : "scale-x-100"} ${showLiveTileVideo ? "opacity-100" : "opacity-0 pointer-events-none"}`
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
												ref: remoteVideoRef,
												autoPlay: true,
												playsInline: true,
												muted: true,
												onLoadedData: () => setRemoteVideoReady(true),
												onPlaying: () => setRemoteVideoReady(true),
												className: `w-full h-full object-cover ${showLiveTileVideo ? "opacity-100" : "opacity-0 pointer-events-none"}`
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
												ref: partnerVideoRef,
												autoPlay: true,
												playsInline: true,
												muted: true,
												onLoadedData: () => setPartnerVideoReady(true),
												onPlaying: () => setPartnerVideoReady(true),
												className: `w-full h-full object-cover ${showLiveTileVideo ? "opacity-100" : "opacity-0 pointer-events-none"}`
											}),
											!showLiveTileVideo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "absolute inset-0 z-[1] bg-[#0D071B]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: getHdImageUrl(meta.user.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
													alt: meta.user.displayName,
													referrerPolicy: "no-referrer",
													className: "w-full h-full object-cover object-center select-none"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-black/20 pointer-events-none" })]
											}),
											!meta.isPrimary && activeRole === "host" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: (e) => {
													e.stopPropagation();
													handleToggleMutePartnerHost();
												},
												className: `absolute bottom-8 ${side === "left" ? "left-1.5" : "right-1.5"} z-30 flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-black shadow-lg border transition-all active:scale-95 cursor-pointer ${isPartnerMutedByHost ? "bg-rose-600/95 text-white border-rose-300/60" : "bg-black/70 text-zinc-100 border-white/20 hover:bg-black/85"}`,
												title: isPartnerMutedByHost ? "Unmute opponent for you & your audience" : "Mute opponent for you & your audience only",
												children: isPartnerMutedByHost ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Muted" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3 h-3 shrink-0 text-emerald-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mute" })] })
											}),
											!meta.isPrimary && activeRole === "viewer" && isPartnerMutedByHost && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `absolute bottom-8 ${side === "left" ? "left-1.5" : "right-1.5"} z-20 flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-600/90 border border-rose-300/50 text-[9px] font-black text-white pointer-events-none shadow-md`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Muted" })]
											}),
											isPkActive && pkPhase?.phase === "bonus" && activeMult > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `absolute ${!meta.isPrimary ? "top-14" : "top-6"} ${side === "left" ? "left-1.5" : "right-1.5"} z-20 px-2 py-0.5 rounded-md font-black text-[10px] tracking-wide shadow-lg flex items-center gap-1 pointer-events-none ${activeMult === 3 ? "bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-500 text-[#1D0F02] border border-yellow-100" : "bg-gradient-to-r from-[#EC4899] to-[#7928CA] text-white border border-pink-200/70"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [activeMult, "X ACTIVE"] })]
											}),
											(() => {
												const isSecondHostPane = !meta.isPrimary;
												const isFollowingSecondHost = Boolean(meta.user?.id && followingUserIds.includes(meta.user.id));
												const canFollowSecondHost = isSecondHostPane && Boolean(meta.user?.id) && meta.user.id !== myEffectiveUid;
												const canViewerSwitchToOpponentBroad = isSecondHostPane && !isHost && activeRole === "viewer" && !myGuestSeat && Boolean(meta.user?.id) && Boolean(coHostState?.partnerStreamId) && coHostState?.partnerStreamId !== activeStream.id;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: `absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-black/95 via-black/60 to-transparent flex items-center justify-between gap-1 z-20 ${canViewerSwitchToOpponentBroad || isSecondHostPane ? "pointer-events-auto" : "pointer-events-none"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1 min-w-0",
														children: [
															canViewerSwitchToOpponentBroad ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: (e) => {
																	e.stopPropagation();
																	if (coHostState?.partnerStreamId) setSwitchBroadConfirmTarget({
																		host: meta.user,
																		streamId: coHostState.partnerStreamId
																	});
																},
																className: "flex items-center gap-1 min-w-0 max-w-full px-1.5 py-0.5 rounded-full bg-black/70 hover:bg-[#7928CA]/80 border border-white/25 hover:border-pink-300/70 active:scale-95 transition-all cursor-pointer shadow-sm",
																title: `Switch to ${meta.user.displayName}'s Broad`,
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																		src: safeImageSrc(meta.user.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
																		alt: meta.user.displayName,
																		referrerPolicy: "no-referrer",
																		className: "w-4 h-4 rounded-full object-cover border border-white/45 shrink-0"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-[10px] font-black text-white truncate max-w-[62px] sm:max-w-[88px]",
																		children: meta.user.displayName
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "w-2.5 h-2.5 text-pink-300 shrink-0" })
																]
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-1 min-w-0",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																	src: safeImageSrc(meta.user.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
																	alt: meta.user.displayName,
																	referrerPolicy: "no-referrer",
																	className: "w-4.5 h-4.5 rounded-full object-cover border border-white/40 shrink-0"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-[10px] font-black text-white truncate max-w-[68px] sm:max-w-[92px]",
																	children: meta.user.displayName
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-0.5 shrink-0 pointer-events-none",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: `w-4 h-4 rounded-full flex items-center justify-center border ${meta.isMicOn ? "bg-black/55 border-emerald-400/45 text-emerald-300" : "bg-rose-600/85 border-rose-300/70 text-white"}`,
																	title: meta.isMicOn ? `${meta.user.displayName}'s Microphone is ON` : `${meta.user.displayName}'s Microphone is OFF`,
																	children: meta.isMicOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-2.5 h-2.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-2.5 h-2.5" })
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: `w-4 h-4 rounded-full flex items-center justify-center border ${meta.isVideoOn ? "bg-black/55 border-emerald-400/45 text-emerald-300" : "bg-rose-600/85 border-rose-300/70 text-white"}`,
																	title: meta.isVideoOn ? `${meta.user.displayName}'s Camera is ON` : `${meta.user.displayName}'s Camera is OFF`,
																	children: meta.isVideoOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-2.5 h-2.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoOff, { className: "w-2.5 h-2.5" })
																})]
															}),
															canFollowSecondHost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: (e) => {
																	e.stopPropagation();
																	handleToggleFollowUser(meta.user);
																},
																className: `w-4.5 h-4.5 rounded-full flex items-center justify-center shrink-0 transition-all active:scale-90 cursor-pointer shadow-md border ${isFollowingSecondHost ? "bg-emerald-500/30 border-emerald-400/60 text-emerald-200" : "bg-gradient-to-r from-[#7928CA] to-[#EC4899] border-white/35 text-white"}`,
																title: isFollowingSecondHost ? `Following ${meta.user.displayName}` : `Follow ${meta.user.displayName}`,
																"aria-label": isFollowingSecondHost ? `Following ${meta.user.displayName}` : `Follow ${meta.user.displayName}`,
																children: isFollowingSecondHost ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 stroke-[3]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-2.5 h-2.5 stroke-[3]" })
															})
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1 shrink-0 pointer-events-none",
														children: [isPkActive && pkPhase?.phase === "qualifying" && qualifiedMult > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-[9px] font-black text-amber-300",
															children: [qualifiedMult, "x Ready"]
														}), isPkActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] font-black text-pink-200 tabular-nums drop-shadow",
															children: score.toLocaleString()
														})]
													})]
												});
											})()
										]
									}, side);
								})
							})
						]
					}), isPkActive && pkPhase && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-full bg-[#120824]/95 border-b border-purple-500/35 px-2 py-1 flex flex-col gap-1 pointer-events-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: (e) => {
										e.stopPropagation();
										setPkContributorsModalSide("left");
									},
									className: "flex items-center gap-1 min-w-0 cursor-pointer group",
									title: "Tap to view all PK match contributors for left host",
									children: [
										0,
										1,
										2
									].map((slotIdx) => {
										const contrib = pkLeftContributors[slotIdx];
										const rank = slotIdx + 1;
										const isMvp = rank === 1 && pkLeftScoreVal > pkRightScoreVal && Boolean(contrib);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative shrink-0",
											children: [contrib ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: contrib.avatar,
												alt: contrib.displayName,
												referrerPolicy: "no-referrer",
												className: `w-6 h-6 rounded-full object-cover ${rank === 1 ? "ring-[1.5px] ring-amber-400" : rank === 2 ? "ring-[1.5px] ring-slate-300" : "ring-[1.5px] ring-orange-400"}`
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-6 h-6 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-[8px] font-bold text-zinc-500",
												children: rank
											}), contrib && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `absolute -bottom-1 left-1/2 -translate-x-1/2 px-1 rounded text-[7px] font-black leading-tight ${isMvp ? "bg-amber-400 text-[#1D0F02]" : rank === 1 ? "bg-amber-400 text-[#1D0F02]" : rank === 2 ? "bg-slate-200 text-slate-950" : "bg-orange-400 text-[#1D0F02]"}`,
												children: isMvp ? "MVP" : rank
											})]
										}, slotIdx);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-col items-center justify-center text-center min-w-0 px-1",
									children: pkPhase.phase === "qualifying" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[9px] font-black text-amber-300 whitespace-nowrap tabular-nums",
										children: ["2x/3x in ", formatTime(pkPhase.phaseRemainingSec)]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[8px] text-zinc-300 whitespace-nowrap tabular-nums",
										children: [
											pkLeftFirst2MinCoins,
											"/",
											pkLeftFirst2MinCoins >= 300 ? 500 : 300,
											" · ",
											pkRightFirst2MinCoins,
											"/",
											pkRightFirst2MinCoins >= 300 ? 500 : 300
										]
									})] }) : pkPhase.phase === "bonus" ? pkLeftActiveMult > 1 || pkRightActiveMult > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 text-[9.5px] font-black text-amber-300 whitespace-nowrap tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3 h-3 text-orange-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											pkLeftActiveMult > 1 ? `${pkLeftActiveMult}X` : "1x",
											" / ",
											pkRightActiveMult > 1 ? `${pkRightActiveMult}X` : "1x",
											" · ",
											formatTime(pkPhase.phaseRemainingSec)
										] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[8px] text-amber-200/85 whitespace-nowrap",
										children: "Score Multiplier Active"
									})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9px] font-bold text-zinc-400 whitespace-nowrap",
										children: "1x Normal Score"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9px] font-bold text-zinc-400 whitespace-nowrap",
										children: "Final Round · 1x Score"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: (e) => {
										e.stopPropagation();
										setPkContributorsModalSide("right");
									},
									className: "flex items-center gap-1 min-w-0 cursor-pointer group",
									title: "Tap to view all PK match contributors for right host",
									children: [
										2,
										1,
										0
									].map((slotIdx) => {
										const contrib = pkRightContributors[slotIdx];
										const rank = slotIdx + 1;
										const isMvp = rank === 1 && pkRightScoreVal > pkLeftScoreVal && Boolean(contrib);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative shrink-0",
											children: [contrib ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: contrib.avatar,
												alt: contrib.displayName,
												referrerPolicy: "no-referrer",
												className: `w-6 h-6 rounded-full object-cover ${rank === 1 ? "ring-[1.5px] ring-amber-400" : rank === 2 ? "ring-[1.5px] ring-slate-300" : "ring-[1.5px] ring-orange-400"}`
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-6 h-6 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-[8px] font-bold text-zinc-500",
												children: rank
											}), contrib && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `absolute -bottom-1 left-1/2 -translate-x-1/2 px-1 rounded text-[7px] font-black leading-tight ${isMvp ? "bg-amber-400 text-[#1D0F02]" : rank === 1 ? "bg-amber-400 text-[#1D0F02]" : rank === 2 ? "bg-slate-200 text-slate-950" : "bg-orange-400 text-[#1D0F02]"}`,
												children: isMvp ? "MVP" : rank
											})]
										}, slotIdx);
									})
								})
							]
						})
					})]
				})
			}),
			isMultiGuestStageActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: guestStageBoundaryRef,
				className: "relative z-20 w-full h-[43vh] shrink-0 mt-1 border-y border-purple-500/35 overflow-hidden shadow-2xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SoloLiveGuestStage, {
					hostUser: activeStream.host,
					hostVideoStream: activeRole === "host" ? beautyMediaStream || localHostMediaStream || localHostStreamRef.current : remoteMediaStream || remoteStreamRef.current,
					hostIsVideoOn: isCameraActive,
					hostIsMicOn: isMicActive,
					hostIsMirrored: activeRole === "host" && facingMode === "user",
					hostVideoFilterStyle: void 0,
					hostGiftCoinsReceived,
					guests: liveGuests,
					currentUserId: myEffectiveUid,
					isCurrentUserHost: isHost,
					myLocalGuestStream,
					myLocalGuestFacing,
					remoteGuestStreamsByUserId,
					remoteGuestConnStates,
					trackTick: remoteTrackTick + multiGuestTrackTick,
					isRoomAudioMuted: activeRole === "viewer" && isRemoteAudioMuted,
					onTapGiftParticipant: openGiftDrawerForParticipant,
					onTapParticipantProfile: (participant) => {
						setSelectedUserForActionSheet({
							id: participant.id,
							uniqueId: participant.uniqueId || participant.id,
							username: participant.displayName.toLowerCase().replace(/\s+/g, "") || "user",
							displayName: participant.displayName,
							avatar: participant.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
							bio: "",
							followersCount: 0,
							followingCount: 0,
							likesCount: 0,
							level: participant.level ?? 1,
							xp: 0,
							nextLevelXp: 1e3,
							vipTier: participant.vipTier ?? 0,
							coins: 0,
							diamonds: 0,
							isVerified: false,
							isHost: Boolean(participant.isHost)
						});
						setShowUserActionSheet(true);
					},
					onHostManageGuest: (guest) => setSelectedGuestForHostControl(guest),
					onHostRemoveSpotlight: (guest) => void handleHostGuestAction(guest, "remove_spotlight"),
					onHostTapEmptySlot: (slotIdx) => {
						setTargetInviteSlotIndex(slotIdx);
						setShowMultiGuestPanel(true);
					},
					onGuestAudioAutoplayBlocked: handleGuestAudioAutoplayBlocked
				})
			}),
			activeLiveGuest && !isMultiGuestStageActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
				className: "mt-auto px-2.5 shrink-0 flex flex-col justify-end pointer-events-none",
				style: { paddingBottom: "calc(var(--app-keyboard-inset, 0px) + max(0.625rem, var(--app-safe-bottom, 0px)))" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `relative z-30 ${isInCoHost1v1 || isMultiGuestStageActive ? "h-[26vh]" : "h-[36vh]"} flex flex-col mb-1.5 pointer-events-auto ${activeRole === "host" || Boolean(myGuestSeat) ? "pr-13" : ""}`,
					children: [showOfficialWelcome && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "shrink-0 flex items-start justify-between gap-2 mb-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "inline-block px-2.5 py-1 rounded-xl bg-purple-900/75 backdrop-blur-md border border-[#A855F7]/40 text-[10px] text-purple-100 font-semibold leading-snug shadow-md animate-in fade-in duration-200",
							children: "👋 Welcome to Alpha Mate Live! Tap any comment to view profile & actions! 💜"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 min-h-0 overflow-y-auto pr-1 scrollbar-none flex flex-col pointer-events-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-auto space-y-1 flex flex-col items-start",
							children: [comments.filter((msg) => !msg.isGiftHighlight).map((msg) => {
								const isOwnEditableComment = Boolean(msg.senderId && (msg.senderId === myEffectiveUid || msg.senderId === currentUser.id) && !msg.isGiftHighlight && !msg.isEntryNotice && !msg.isAiBot && msg.user !== "System" && !String(msg.id).startsWith("join_") && !String(msg.id).startsWith("sys_") && !String(msg.id).startsWith("clear_"));
								if (msg.isEntryNotice) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => handleCommentClick(msg),
									className: "inline-flex items-center gap-1 max-w-[88%] px-2 py-0.5 rounded-lg backdrop-blur-md bg-gradient-to-r from-purple-950/70 to-pink-950/55 border border-purple-400/35 text-[9.5px] text-amber-200 shadow-sm cursor-pointer hover:border-pink-400/60 transition-all",
									title: "Tap to view user profile & controls",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
											level: msg.level ?? 0,
											size: "xs",
											className: "shrink-0 scale-90"
										}),
										msg.vipLevel && msg.vipLevel > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-1 rounded bg-amber-500/20 text-amber-300 text-[7px] font-black border border-amber-500/40 shrink-0",
											children: ["V", msg.vipLevel]
										}) : null,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-amber-200 truncate max-w-[110px]",
											children: msg.user
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-purple-200/85 truncate",
											children: msg.text
										})
									]
								}, msg.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => handleCommentClick(msg),
									className: `flex flex-col items-start gap-0.5 max-w-[90%] px-2.5 py-1 rounded-xl backdrop-blur-md border text-white shadow-sm transition-all ${msg.isAiBot ? "bg-indigo-950/75 border-indigo-400/45 text-indigo-50 cursor-default" : msg.isGiftHighlight ? "bg-gradient-to-r from-amber-500/25 via-pink-500/20 to-purple-600/30 border-amber-400/60 shadow-[0_0_12px_rgba(251,191,36,0.3)] cursor-pointer" : "bg-black/55 border-white/10 hover:border-[#A855F7]/45 hover:bg-black/75 cursor-pointer"}`,
									title: msg.isAiBot ? "Alpha AI Live Assistant" : "Tap to view user profile & controls",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 w-full",
										children: [
											msg.isAiBot ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: GEMINI_ASSISTANT_AVATAR,
												alt: GEMINI_ASSISTANT_NAME,
												className: "w-3.5 h-3.5 rounded-full shrink-0 border border-indigo-300/50"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
												level: msg.level ?? 0,
												size: "xs",
												className: "shrink-0 scale-90"
											}),
											msg.isGiftHighlight ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-1 rounded bg-gradient-to-r from-amber-400 to-pink-500 text-black text-[7px] font-black uppercase shadow shrink-0",
												children: "🎁 GIFT"
											}) : msg.vipLevel && msg.vipLevel > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "px-1 rounded bg-amber-500/20 text-amber-300 text-[7px] font-bold uppercase border border-amber-500/40 shrink-0",
												children: ["VIP ", msg.vipLevel]
											}) : null,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[10px] font-extrabold leading-tight truncate ${msg.isAiBot ? "text-indigo-200" : msg.isGiftHighlight ? "text-amber-300" : "text-[#C084FC]"}`,
												children: msg.user
											}),
											msg.isEdited && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[8px] text-zinc-400 italic shrink-0",
												children: "(edited)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "ml-auto flex items-center gap-1 pl-1 shrink-0",
												children: [isOwnEditableComment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: (e) => {
														e.stopPropagation();
														handleStartEditOwnComment({
															id: msg.id,
															text: msg.text
														});
													},
													className: "w-4.5 h-4.5 rounded-full bg-white/10 hover:bg-purple-500/40 text-purple-200 flex items-center justify-center cursor-pointer",
													title: "Edit your comment",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-2.5 h-2.5" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: (e) => {
														e.stopPropagation();
														handleDeleteOwnComment(msg.id);
													},
													className: "w-4.5 h-4.5 rounded-full bg-white/10 hover:bg-rose-500/45 text-rose-300 flex items-center justify-center cursor-pointer",
													title: "Delete your comment",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-2.5 h-2.5" })
												})] }), !msg.isAiBot && msg.user !== "System" && !isOwnEditableComment && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: (e) => {
														e.stopPropagation();
														const handle = `@${msg.user.replace(/\s+/g, "")}`;
														setEditingLiveComment(null);
														setReplyingToLiveComment({
															user: msg.user,
															text: msg.text
														});
														setInputComment((prev) => prev.toLowerCase().startsWith(handle.toLowerCase()) ? prev : `${handle} ${prev}`.trimStart());
														liveCommentInputRef.current?.focus();
													},
													className: "px-1.5 py-0.5 rounded-full bg-white/10 hover:bg-purple-500/35 text-[8.5px] text-cyan-200 font-bold cursor-pointer flex items-center gap-0.5",
													title: `Mention & reply to ${msg.user}`,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reply, { className: "w-2.5 h-2.5" })
												})]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `text-[11.5px] leading-snug break-words w-full ${msg.isAiBot ? "text-white" : msg.isGiftHighlight ? "text-white font-semibold" : "text-zinc-100"}`,
										children: splitTextWithMentions(msg.text).map((seg, i) => seg.isMention ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-cyan-300 font-bold",
											children: seg.text
										}, i) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: seg.text }, i))
									})]
								}, msg.id);
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: commentsEndRef })]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-[45] pointer-events-auto",
					children: [
						editingLiveComment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-1.5 flex items-center justify-between gap-2 px-2.5 py-1 rounded-xl bg-amber-950/90 border border-amber-400/45 text-[10px] text-amber-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "truncate flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-3 h-3 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Editing your comment…" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setEditingLiveComment(null);
									setInputComment("");
								},
								className: "text-zinc-200 hover:text-white font-bold cursor-pointer px-1.5 py-0.5 rounded bg-white/10",
								children: "Cancel"
							})]
						}),
						replyingToLiveComment && !editingLiveComment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
						activeRole === "viewer" && myGuestSeat ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute right-0 bottom-11 z-[46] flex flex-col items-center gap-1.5 pointer-events-auto",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setShowGiftDrawer(true),
											className: "w-11 py-1.5 rounded-xl bg-gradient-to-b from-[#7928CA]/95 via-[#EC4899]/95 to-amber-500/95 border border-amber-200/60 flex flex-col items-center justify-center gap-0.5 text-white shadow-lg active:scale-95 transition-all cursor-pointer",
											title: "Send Gift",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-3.5 h-3.5 text-amber-200 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[8px] font-black leading-none tracking-tight",
												children: "Gift"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleShareBroadcast,
											className: "w-11 py-1.5 rounded-xl bg-[#160D2B]/88 backdrop-blur-md border border-white/15 flex flex-col items-center justify-center gap-0.5 text-zinc-100 hover:text-white shadow-lg active:scale-95 transition-all cursor-pointer",
											title: "Share Live",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-3.5 h-3.5 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[8px] font-bold leading-none tracking-tight",
												children: "Share"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												partyMusicPlayer.unlock();
												setShowLiveMusicModal(true);
											},
											className: `w-11 py-1.5 rounded-xl border backdrop-blur-md flex flex-col items-center justify-center gap-0.5 shadow-lg active:scale-95 transition-all cursor-pointer ${isLiveMusicPlaying ? "bg-gradient-to-b from-[#7928CA]/95 to-[#EC4899]/95 border-pink-300/60 text-white" : "bg-[#160D2B]/88 border-white/15 text-zinc-100 hover:text-white"}`,
											title: isLiveMusicPlaying && activeLiveMusicTrack ? `Now Playing: ${activeLiveMusicTrack.title}` : "Live Music",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: `w-3.5 h-3.5 shrink-0 ${isLiveMusicPlaying ? "text-amber-200 animate-pulse" : "text-pink-300"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[8px] font-bold leading-none tracking-tight",
												children: "Music"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleGuestLeaveSeat,
											className: "w-11 py-1.5 rounded-xl bg-rose-600/90 hover:bg-rose-500 border border-rose-300/60 flex flex-col items-center justify-center gap-0.5 text-white shadow-lg active:scale-95 transition-all cursor-pointer",
											title: "Leave Guest Seat",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-3.5 h-3.5 text-white shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[8px] font-black leading-none tracking-tight",
												children: "Leave"
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 w-full",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
											onSubmit: handleSendComment,
											className: "flex-1 min-w-0 flex items-center relative",
											children: [
												false,
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													ref: liveCommentInputRef,
													...NATIVE_CHAT_INPUT_PROPS,
													placeholder: "Chat as Guest...",
													value: inputComment,
													onChange: (e) => setInputComment(e.target.value),
													onKeyDown: preventSubmitWhileComposing,
													className: `w-full h-9 pl-3 pr-14 rounded-full bg-[#190F2E]/92 backdrop-blur-md border border-purple-400/40 text-white placeholder-zinc-300 text-[12px] font-medium caret-pink-400 focus:outline-none focus:border-[#EC4899]`
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setShowLiveEmojiPicker((prev) => !prev),
													className: "absolute right-8 w-6 h-6 rounded-full flex items-center justify-center text-amber-300 hover:bg-white/10 transition-colors cursor-pointer",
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
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: handleGuestToggleCamera,
											className: `w-8.5 h-8.5 rounded-full border backdrop-blur-md flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer ${myGuestSeat.hostCameraLocked ? "bg-rose-950/90 border-rose-400/60 text-rose-400" : myLocalGuestVideoOn ? "bg-black/65 border-white/15 text-emerald-400 hover:bg-black/80" : "bg-rose-950/90 border-rose-500/60 text-rose-400"}`,
											title: myGuestSeat.hostCameraLocked ? "Camera Disabled by Host" : myLocalGuestVideoOn ? "Turn Off Camera" : "Turn On Camera",
											children: myGuestSeat.hostCameraLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4" }) : myLocalGuestVideoOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoOff, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: handleGuestToggleMic,
											className: `w-8.5 h-8.5 rounded-full border backdrop-blur-md flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer ${myGuestSeat.hostMicLocked ? "bg-rose-950/90 border-rose-400/60 text-rose-400" : myLocalGuestMicOn ? "bg-black/65 border-white/15 text-emerald-400 hover:bg-black/80" : "bg-rose-950/90 border-rose-500/60 text-rose-400"}`,
											title: myGuestSeat.hostMicLocked ? "Microphone Locked by Host" : myLocalGuestMicOn ? "Mute Microphone" : "Unmute Microphone",
											children: myGuestSeat.hostMicLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4" }) : myLocalGuestMicOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: handleGuestFlipCamera,
											className: "w-8.5 h-8.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#C084FC] hover:text-white shrink-0 active:scale-95 transition-all cursor-pointer",
											title: "Rotate / Flip Camera",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												const nextMute = !isRemoteAudioMuted;
												setIsRemoteAudioMuted(nextMute);
												partyMusicPlayer.setSpeakerOn(!nextMute);
												if (!nextMute) partyMusicPlayer.unlock();
												showToast(nextMute ? "Room Audio Muted 🔇" : "Room Audio Playing 🔊");
											},
											className: `w-8.5 h-8.5 rounded-full border backdrop-blur-md flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer ${isRemoteAudioMuted ? "bg-rose-950/90 border-rose-500/60 text-rose-400" : "bg-black/65 border-white/15 text-[#C084FC] hover:text-white"}`,
											title: isRemoteAudioMuted ? "Unmute Room Audio" : "Mute Room Audio",
											children: isRemoteAudioMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" })
										})
									]
								}),
								isLiveMusicPlaying && activeLiveMusicTrack && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute right-13 bottom-12 z-[46] pointer-events-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyMusicVinylWidget, {
										isPlaying: isLiveMusicPlaying,
										trackTitle: activeLiveMusicTrack.title,
										canModerate,
										onOpenMusicModal: () => {
											partyMusicPlayer.unlock();
											setShowLiveMusicModal(true);
										}
									})
								})
							]
						}) : activeRole === "viewer" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full",
							children: [isLiveMusicPlaying && activeLiveMusicTrack && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute right-0 bottom-11 z-[46] flex flex-col items-end gap-1.5 pointer-events-auto",
								children: [liveMusicAutoplayBlocked && isLiveSpeakerOn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => partyMusicPlayer.unlock(),
									className: "px-2.5 py-1 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] border border-pink-300/60 text-[10px] font-bold text-white shadow-lg active:scale-95 transition-transform cursor-pointer whitespace-nowrap",
									children: "Tap to hear Music 🎵"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyMusicVinylWidget, {
									isPlaying: isLiveMusicPlaying,
									trackTitle: activeLiveMusicTrack.title,
									canModerate,
									onOpenMusicModal: () => {
										partyMusicPlayer.unlock();
										setShowLiveMusicModal(true);
									}
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
											partyMusicPlayer.setSpeakerOn(!nextMute);
											if (!nextMute) partyMusicPlayer.unlock();
											showToast(nextMute ? "Host Audio Muted 🔇" : "Host Audio Playing 🔊");
										},
										className: `w-8.5 h-8.5 rounded-full backdrop-blur-md border flex items-center justify-center active:scale-95 transition-all cursor-pointer shrink-0 ${isRemoteAudioMuted ? "bg-rose-950/80 border-rose-500/50 text-rose-300" : "bg-black/60 border-white/15 text-zinc-200 hover:text-white"}`,
										title: isRemoteAudioMuted ? "Unmute Host Audio" : "Mute Host Audio",
										children: isRemoteAudioMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4 text-rose-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-[#C084FC]" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											partyMusicPlayer.unlock();
											setShowLiveMusicModal(true);
										},
										className: `w-8.5 h-8.5 rounded-full backdrop-blur-md border flex items-center justify-center active:scale-95 transition-all cursor-pointer shrink-0 ${isLiveMusicPlaying ? "bg-gradient-to-tr from-[#7928CA] to-[#EC4899] border-pink-300/60 text-white shadow-md" : "bg-black/60 border-white/15 text-pink-300 hover:text-white"}`,
										title: isLiveMusicPlaying && activeLiveMusicTrack ? `Now Playing: ${activeLiveMusicTrack.title}` : "Live Music & Song Requests",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: `w-4 h-4 ${isLiveMusicPlaying ? "animate-pulse text-amber-200" : ""}` })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: handleSendComment,
										className: "flex-1 flex items-center relative",
										children: [
											false,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												ref: liveCommentInputRef,
												...NATIVE_CHAT_INPUT_PROPS,
												placeholder: "Say something nice...",
												value: inputComment,
												onChange: (e) => setInputComment(e.target.value),
												onKeyDown: preventSubmitWhileComposing,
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
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute right-0 bottom-11 z-[46] flex flex-col items-center gap-1.5 pointer-events-auto",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setShowCoHostModal(true),
											className: `relative w-11 py-1.5 rounded-xl border backdrop-blur-md flex flex-col items-center justify-center gap-0.5 shadow-lg active:scale-95 transition-all cursor-pointer ${isInCoHost1v1 ? "bg-gradient-to-b from-emerald-600/95 to-teal-600/95 border-emerald-300/60 text-white" : "bg-gradient-to-b from-[#7928CA]/90 to-[#EC4899]/90 border-pink-300/50 text-white"}`,
											title: "Invite Co-Host (1v1 Live)",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5 shrink-0" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[8px] font-black leading-none tracking-tight",
													children: isInCoHost1v1 ? "1v1" : "Co-Host"
												}),
												!isInCoHost1v1 && freeSoloHosts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "absolute -top-1 -right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-emerald-500 border border-[#120824] text-[8px] font-black text-white flex items-center justify-center shadow",
													children: freeSoloHosts.length
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isInCoHost1v1,
											onClick: () => {
												setTargetInviteSlotIndex(null);
												setShowMultiGuestPanel(true);
											},
											className: `w-11 py-1.5 rounded-xl border backdrop-blur-md flex flex-col items-center justify-center gap-0.5 shadow-lg active:scale-95 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${liveGuests.length > 0 ? "bg-gradient-to-b from-cyan-600/95 to-purple-600/95 border-cyan-300/60 text-white" : "bg-[#160D2B]/88 border-cyan-400/40 text-cyan-200 hover:text-white"}`,
											title: "Manage & Invite up to 8 Video Guests",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[8px] font-black leading-none tracking-tight",
												children: liveGuests.length > 0 ? `${liveGuests.length}/8` : "Guests"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												partyMusicPlayer.unlock();
												setShowLiveMusicModal(true);
											},
											className: `relative w-11 py-1.5 rounded-xl border backdrop-blur-md flex flex-col items-center justify-center gap-0.5 shadow-lg active:scale-95 transition-all cursor-pointer ${isLiveMusicPlaying ? "bg-gradient-to-b from-[#7928CA]/95 to-[#EC4899]/95 border-pink-300/65 text-white" : "bg-[#160D2B]/88 border-pink-400/35 text-pink-200 hover:text-white"}`,
											title: isLiveMusicPlaying && activeLiveMusicTrack ? `Playing: ${activeLiveMusicTrack.title}` : "Live Background Music",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: `w-3.5 h-3.5 shrink-0 ${isLiveMusicPlaying ? "text-amber-200 animate-pulse" : "text-pink-300"}` }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[8px] font-black leading-none tracking-tight",
													children: "Music"
												}),
												liveSongRequests.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "absolute -top-1 -right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-amber-500 border border-[#120824] text-[8px] font-black text-black flex items-center justify-center shadow",
													children: liveSongRequests.length
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleShareBroadcast,
											className: "w-11 py-1.5 rounded-xl bg-[#160D2B]/88 backdrop-blur-md border border-white/15 flex flex-col items-center justify-center gap-0.5 text-zinc-100 hover:text-white shadow-lg active:scale-95 transition-all cursor-pointer",
											title: "Share Broadcast",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-3.5 h-3.5 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[8px] font-bold leading-none tracking-tight",
												children: "Share"
											})]
										}),
										isMultiGuestStageActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setShowGiftDrawer(true),
											className: "w-11 py-1.5 rounded-xl bg-gradient-to-b from-[#7928CA]/95 via-[#EC4899]/95 to-amber-500/95 border border-amber-200/60 flex flex-col items-center justify-center gap-0.5 text-white shadow-lg active:scale-95 transition-all cursor-pointer",
											title: "Send Gift to Guests or All",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-3.5 h-3.5 text-amber-200 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[8px] font-black leading-none tracking-tight",
												children: "Gift"
											})]
										})
									]
								}),
								isLiveMusicPlaying && activeLiveMusicTrack && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute right-13 bottom-12 z-[46] pointer-events-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyMusicVinylWidget, {
										isPlaying: isLiveMusicPlaying,
										trackTitle: activeLiveMusicTrack.title,
										canModerate,
										onOpenMusicModal: () => {
											partyMusicPlayer.unlock();
											setShowLiveMusicModal(true);
										}
									})
								}),
								showHostToolsMenu && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "fixed inset-0 z-[55]",
									onClick: () => setShowHostToolsMenu(false)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute right-0 bottom-11 z-[60] w-44 rounded-2xl bg-[#160B2A]/95 backdrop-blur-xl border border-purple-400/35 shadow-[0_12px_36px_rgba(0,0,0,0.7)] p-1.5 flex flex-col gap-1 animate-in fade-in zoom-in-95 duration-150",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setShowHostToolsMenu(false);
												setFilterDrawerInitialTab("beauty");
												setShowFilterDrawer(true);
											},
											className: `w-full px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${isBeautyOrZoomActive ? "bg-gradient-to-r from-amber-500/25 to-pink-500/25 border border-amber-300/40 text-amber-200" : "hover:bg-white/10 text-zinc-100"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "w-4 h-4 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold truncate",
													children: "Beauty & Filters"
												})]
											}), isBeautyOrZoomActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-amber-400 shrink-0" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setShowHostToolsMenu(false);
												partyMusicPlayer.unlock();
												setShowLiveMusicModal(true);
											},
											className: `w-full px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${isLiveMusicPlaying ? "bg-gradient-to-r from-[#7928CA]/35 to-[#EC4899]/35 border border-pink-400/40 text-pink-100" : "hover:bg-white/10 text-zinc-100"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-4 h-4 text-pink-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold truncate",
													children: "Live Music DJ"
												})]
											}), isLiveMusicPlaying && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[9px] font-black text-amber-300 shrink-0",
												children: "ON"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setShowHostToolsMenu(false);
												setShowSettingsModal(true);
											},
											className: "w-full px-2.5 py-2 rounded-xl flex items-center gap-2 text-left text-zinc-100 hover:bg-white/10 transition-colors cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-4 h-4 text-[#C084FC] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold truncate",
												children: "Stream Settings"
											})]
										})
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 w-full",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
											onSubmit: handleSendComment,
											className: "flex-1 min-w-0 flex items-center relative",
											children: [
												false,
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													ref: liveCommentInputRef,
													...NATIVE_CHAT_INPUT_PROPS,
													placeholder: "Chat as Host...",
													value: inputComment,
													onChange: (e) => setInputComment(e.target.value),
													onKeyDown: preventSubmitWhileComposing,
													className: `w-full h-9 pl-3 pr-14 rounded-full bg-[#190F2E]/92 backdrop-blur-md border border-purple-400/40 text-white placeholder-zinc-300 text-[12px] font-medium caret-pink-400 focus:outline-none focus:border-[#EC4899]`
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setShowLiveEmojiPicker((prev) => !prev),
													className: "absolute right-8 w-6 h-6 rounded-full flex items-center justify-center text-amber-300 hover:bg-white/10 transition-colors cursor-pointer",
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
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: handleToggleHostVideo,
											className: `w-8.5 h-8.5 rounded-full border backdrop-blur-md flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer ${isHostVideoOn ? "bg-black/65 border-white/15 text-emerald-400 hover:bg-black/80" : "bg-rose-950/90 border-rose-500/60 text-rose-400"}`,
											title: isHostVideoOn ? "Turn Camera Off" : "Turn Camera On",
											children: isHostVideoOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoOff, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: handleToggleHostMic,
											className: `w-8.5 h-8.5 rounded-full border backdrop-blur-md flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer ${isHostMicOn ? "bg-black/65 border-white/15 text-emerald-400 hover:bg-black/80" : "bg-rose-950/90 border-rose-500/60 text-rose-400"}`,
											title: isHostMicOn ? "Mute Microphone" : "Unmute Microphone",
											children: isHostMicOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: handleFlipCamera,
											className: "w-8.5 h-8.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#C084FC] hover:text-white shrink-0 active:scale-95 transition-all cursor-pointer",
											title: "Rotate / Flip Camera",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setShowHostToolsMenu((prev) => !prev),
											className: `relative w-8.5 h-8.5 rounded-full border backdrop-blur-md flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer ${showHostToolsMenu || isBeautyOrZoomActive ? "bg-gradient-to-tr from-[#7928CA] to-[#EC4899] border-pink-300/60 text-white shadow-md" : "bg-black/65 border-white/15 text-zinc-200 hover:text-white"}`,
											title: "Beauty & Stream Settings",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "w-4 h-4" }), isBeautyOrZoomActive && !showHostToolsMenu && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-amber-400 ring-1 ring-black" })]
										})
									]
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FastGiftDrawer, {
				isOpen: showGiftDrawer,
				mode: "live",
				gifts: publishedCatalogGifts,
				selectedGift,
				coins,
				recipientLabel: giftRecipientUser ? `To: ${giftRecipientUser.displayName}` : `To: ${activeStream.host.displayName || "Host"} 👑`,
				seatedRecipients: isMultiGuestStageActive ? liveStageRecipients : void 0,
				selectedRecipientIds: isMultiGuestStageActive ? selectedGiftRecipientIds : void 0,
				onToggleRecipient: isMultiGuestStageActive ? handleToggleGiftRecipient : void 0,
				onToggleSelectAll: isMultiGuestStageActive ? handleToggleSelectAllGiftRecipients : void 0,
				quantityMultiplier: giftQuantityMultiplier,
				playbackMode: giftPlaybackMode,
				onSelectGift: setSelectedGift,
				onSelectQuantity: setGiftQuantityMultiplier,
				onSend: () => {
					if (handleSendSelectedGift()) {
						setShowGiftDrawer(false);
						setGiftRecipientUser(null);
					}
				},
				onClose: () => {
					setShowGiftDrawer(false);
					setGiftRecipientUser(null);
				},
				onRecharge: () => setCurrentScreen("wallet")
			}),
			!showGiftDrawer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloatingGiftComboButton, {
				session: floatingLiveCombo,
				coins,
				onComboTap: handleLiveFloatingComboTap,
				onExpire: () => setFloatingLiveCombo(null),
				bottomOffsetClassName: "bottom-[calc(var(--app-safe-bottom,0px)+84px)]"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyMusicPlayerModal, {
				roomLabel: "Live",
				isOpen: showLiveMusicModal,
				onClose: () => setShowLiveMusicModal(false),
				canControlRoomMusic: canModerate,
				isRoomMusicPlaying: isLiveMusicPlaying,
				currentTrack: activeLiveMusicTrack,
				musicQueue: liveMusicQueue,
				musicLoop: liveMusicLoop,
				musicUpdatedBy: liveMusicUpdatedBy,
				songRequests: liveSongRequests,
				isSpeakerOn: isLiveSpeakerOn,
				onPlayTrackForRoom: (track) => void handlePlayLiveTrack(track),
				onToggleRoomPlayPause: handleToggleLiveMusic,
				onStopRoomMusic: handleStopLiveMusic,
				onSkipPrev: handleSkipPrevLiveMusic,
				onSkipNext: () => void handleSkipNextLiveMusic(),
				onToggleLoop: handleToggleLiveMusicLoop,
				onAddToQueue: handleAddToLiveMusicQueue,
				onRemoveFromQueue: handleRemoveFromLiveMusicQueue,
				onRequestTrack: handleRequestLiveMusicTrack,
				onDismissRequest: handleDismissLiveMusicRequest
			}),
			switchBroadConfirmTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[95] bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-4",
				onClick: () => !isSwitchingBroad && setSwitchBroadConfirmTarget(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-3xl bg-[#160F2E] border border-[#A855F7]/35 p-5 shadow-2xl space-y-4",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs font-bold text-pink-300 uppercase tracking-wider",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Switch Broadcast" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isSwitchingBroad,
								onClick: () => setSwitchBroadConfirmTarget(null),
								className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3.5 bg-white/[0.05] border border-white/10 rounded-2xl p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: safeImageSrc(switchBroadConfirmTarget.host.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
								alt: switchBroadConfirmTarget.host.displayName,
								referrerPolicy: "no-referrer",
								className: "w-13 h-13 rounded-full object-cover border-2 border-pink-400/70 shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-black text-white truncate",
									children: switchBroadConfirmTarget.host.displayName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-zinc-300 mt-0.5 leading-snug",
									children: [
										"Leave ",
										activeStream.host.displayName,
										"'s broad and enter",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-pink-300 font-semibold",
											children: [switchBroadConfirmTarget.host.displayName, "'s broad"]
										}),
										" ",
										"to gift, double-tap & support them directly."
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: isSwitchingBroad,
								onClick: () => void handleConfirmSwitchBroad(),
								className: "w-full h-12 rounded-2xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] hover:brightness-110 active:scale-[0.98] transition-all text-white text-sm font-black flex items-center justify-center gap-2 shadow-lg cursor-pointer disabled:opacity-60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate px-2",
									children: isSwitchingBroad ? "Switching Broad..." : `Switch to ${switchBroadConfirmTarget.host.displayName}'s Broad`
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isSwitchingBroad,
									onClick: () => {
										const hostToView = switchBroadConfirmTarget.host;
										setSwitchBroadConfirmTarget(null);
										openPublicUserProfile(hostToView);
									},
									className: "h-10 rounded-xl bg-white/[0.07] hover:bg-white/12 border border-white/10 text-xs font-bold text-zinc-200 cursor-pointer",
									children: "View Profile"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isSwitchingBroad,
									onClick: () => setSwitchBroadConfirmTarget(null),
									className: "h-10 rounded-xl bg-white/[0.07] hover:bg-white/12 border border-white/10 text-xs font-bold text-zinc-300 cursor-pointer",
									children: "Cancel"
								})]
							})]
						})
					]
				})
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
									className: "p-3 rounded-xl bg-[#110A22] space-y-2.5 border border-white/5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-white",
												children: "Camera Framing"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setBeautyConfig((prev) => ({
														...prev,
														fitMode: "fill"
													})),
													className: `px-2.5 py-1 rounded-md text-[10px] font-bold transition-all cursor-pointer border ${beautyConfig.fitMode !== "wide" ? "bg-cyan-500/25 border-cyan-400 text-white" : "bg-white/5 border-white/10 text-zinc-400 hover:text-white"}`,
													children: "Full Screen"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setBeautyConfig((prev) => ({
														...prev,
														fitMode: "wide"
													})),
													className: `px-2.5 py-1 rounded-md text-[10px] font-bold transition-all cursor-pointer border ${beautyConfig.fitMode === "wide" ? "bg-cyan-500/25 border-cyan-400 text-white" : "bg-white/5 border-white/10 text-zinc-400 hover:text-white"}`,
													children: "Fit Frame"
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-white",
												children: "Camera Zoom (Straight = 1.0x)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-200 text-[11px] font-mono font-bold border border-cyan-400/30",
													children: [beautyConfig.zoom.toFixed(2), "x"]
												}), (beautyConfig.zoom > 1.01 || beautyConfig.fitMode !== "fill") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setBeautyConfig((prev) => ({
														...prev,
														zoom: 1,
														panX: 0,
														panY: 0,
														fitMode: "fill"
													})),
													className: "px-2 py-0.5 rounded-md bg-white/10 hover:bg-white/20 text-[10px] font-bold text-zinc-200 cursor-pointer",
													children: "Reset"
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "range",
											min: 1,
											max: 3,
											step: .05,
											value: beautyConfig.zoom,
											onChange: (e) => {
												const nextZoom = Number(e.target.value);
												setBeautyConfig((prev) => ({
													...prev,
													zoom: nextZoom,
													panX: nextZoom <= 1.01 ? 0 : prev.panX,
													panY: nextZoom <= 1.01 ? 0 : prev.panY
												}));
											},
											className: "w-full h-2 bg-white/15 rounded-lg appearance-none cursor-pointer accent-cyan-400"
										}),
										beautyConfig.zoom > 1.01 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-2.5 pt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between text-[10px] text-zinc-400 mb-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Left ↔ Right" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono",
													children: [Math.round(beautyConfig.panX * 100), "%"]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "range",
												min: -1,
												max: 1,
												step: .05,
												value: beautyConfig.panX,
												onChange: (e) => setBeautyConfig((prev) => ({
													...prev,
													panX: Number(e.target.value)
												})),
												className: "w-full h-1.5 bg-white/15 rounded-lg appearance-none cursor-pointer accent-purple-400"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between text-[10px] text-zinc-400 mb-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Down ↕ Up" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono",
													children: [Math.round(beautyConfig.panY * 100), "%"]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "range",
												min: -1,
												max: 1,
												step: .05,
												value: beautyConfig.panY,
												onChange: (e) => setBeautyConfig((prev) => ({
													...prev,
													panY: Number(e.target.value)
												})),
												className: "w-full h-1.5 bg-white/15 rounded-lg appearance-none cursor-pointer accent-purple-400"
											})] })]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between p-3 rounded-xl bg-[#110A22]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-white",
										children: "Beauty Engine"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setShowSettingsModal(false);
											setFilterDrawerInitialTab("beauty");
											setShowFilterDrawer(true);
										},
										className: "px-3 py-1 rounded-lg bg-amber-400/20 border border-amber-400/40 text-xs font-bold text-amber-200 cursor-pointer",
										children: beautyConfig.presetId === "normal" ? "Normal (Open)" : "Customize"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between p-3 rounded-xl bg-[#110A22]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-white",
										children: "Stream Quality"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30",
										children: "720p HD Portrait"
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
				config: beautyConfig,
				isOverlayOpen: showFilterDrawer,
				initialTab: filterDrawerInitialTab,
				isComparingOriginal,
				onChangeConfig: (next) => setBeautyConfig(next),
				onCompareOriginalChange: (comparing) => setIsComparingOriginal(comparing),
				onOpenDrawer: () => {
					setFilterDrawerInitialTab("beauty");
					setShowFilterDrawer(true);
				},
				onClose: () => {
					setIsComparingOriginal(false);
					setShowFilterDrawer(false);
				}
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
					openGiftDrawerForParticipant({
						id: target.id,
						displayName: target.displayName,
						avatar: target.avatar,
						uniqueId: target.uniqueId,
						level: target.level,
						vipTier: target.vipTier,
						isHost: target.id === activeStream.host.id
					});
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
				currentUserId: currentUser.id,
				canInviteAsGuest: isHost && !isInCoHost1v1,
				isAlreadyLiveGuest: liveGuests.some((g) => g.userId === selectedUserForActionSheet.id),
				hasPendingGuestInvite: hostGuestInvites.some((inv) => inv.inviteeId === selectedUserForActionSheet.id && isInviteEffectivelyPending(inv)),
				liveGuestSlotsFull: liveGuests.length >= 8,
				liveGuestCount: liveGuests.length,
				onInviteAsGuest: (target) => void handleSendMultiGuestInvite(target)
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
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PkContributorsModal, {
				isOpen: pkContributorsModalSide !== null,
				initialSide: pkContributorsModalSide || "left",
				leftHostName: leftCoHostMeta.user.displayName,
				leftHostAvatar: safeImageSrc(leftCoHostMeta.user.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
				rightHostName: rightCoHostMeta.user.displayName,
				rightHostAvatar: safeImageSrc(rightCoHostMeta.user.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
				leftContributors: pkLeftContributors,
				rightContributors: pkRightContributors,
				leftScore: pkLeftScoreVal,
				rightScore: pkRightScoreVal,
				onSelectUser: (c) => {
					setPkContributorsModalSide(null);
					setSelectedUserForActionSheet({
						id: c.id,
						uniqueId: c.id,
						username: c.displayName.toLowerCase().replace(/\s+/g, "") || "viewer",
						displayName: c.displayName,
						avatar: c.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
						bio: "",
						followersCount: 0,
						followingCount: 0,
						likesCount: 0,
						level: c.level,
						xp: 0,
						nextLevelXp: 1e3,
						vipTier: c.vipTier,
						coins: 0,
						diamonds: 0,
						isVerified: false,
						isHost: false
					});
					setShowUserActionSheet(true);
				},
				onClose: () => setPkContributorsModalSide(null)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveHostExitModal, {
				mode: hostExitModalMode,
				partnerHostName: coHostState?.partnerHost?.displayName,
				onEndPkTo1v1: handleCancelPkTo1v1,
				onExitToSolo: handleEndCoHostSession,
				onConfirmCloseBroadcast: performCloseLiveStream,
				onCancel: () => setHostExitModalMode(null)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ViewerIncomingGuestInvitePopup, {
				invite: !isHost && !myGuestSeat ? effectiveIncomingGuestInvite : null,
				accepting: acceptingGuestInvite,
				errorMessage: guestInviteAcceptError,
				onAccept: handleAcceptMultiGuestInvite,
				onReject: handleRejectMultiGuestInvite,
				onExpire: handleExpireMultiGuestInvite
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GuestSpotlightRequestPopup, {
				isOpen: Boolean(!isHost && myGuestSeat && myGuestSeat.spotlightStatus === "requested"),
				hostUser: activeStream.host,
				responding: respondingSpotlight,
				onAccept: () => void handleRespondToSpotlight(true),
				onReject: () => void handleRespondToSpotlight(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HostGuestControlModal, {
				guest: selectedGuestForHostControl,
				isOpen: Boolean(isHost && selectedGuestForHostControl),
				busyAction: guestControlBusyAction,
				onClose: () => setSelectedGuestForHostControl(null),
				onGiveSpotlight: (g) => void handleHostGuestAction(g, "spotlight"),
				onRemoveSpotlight: (g) => void handleHostGuestAction(g, "remove_spotlight"),
				onToggleMicLock: (g) => void handleHostGuestAction(g, "toggle_mic"),
				onToggleCameraLock: (g) => void handleHostGuestAction(g, "toggle_cam"),
				onRemoveGuest: (g) => void handleHostGuestAction(g, "remove"),
				onSendGift: (g) => openGiftDrawerForParticipant({
					id: g.userId,
					displayName: g.displayName,
					avatar: g.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
					uniqueId: g.uniqueId,
					level: g.level,
					vipTier: g.vipTier,
					isHost: false
				}),
				onOpenUserProfile: (g) => {
					setSelectedUserForActionSheet({
						id: g.userId,
						uniqueId: g.uniqueId || g.userId,
						username: g.username || g.displayName.toLowerCase().replace(/\s+/g, "") || "guest",
						displayName: g.displayName,
						avatar: g.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
						bio: "",
						followersCount: 0,
						followingCount: 0,
						likesCount: 0,
						level: g.level ?? 1,
						xp: 0,
						nextLevelXp: 1e3,
						vipTier: g.vipTier ?? 0,
						coins: 0,
						diamonds: 0,
						isVerified: Boolean(g.isVerified),
						isHost: false
					});
					setShowUserActionSheet(true);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HostMultiGuestPanelModal, {
				isOpen: Boolean(isHost && showMultiGuestPanel),
				targetSlotIndex: targetInviteSlotIndex,
				guests: liveGuests,
				invites: hostGuestInvites,
				audienceViewers: realViewersList,
				hostId: activeStream.host.id,
				onClose: () => {
					setShowMultiGuestPanel(false);
					setTargetInviteSlotIndex(null);
				},
				onInviteViewer: (viewer, slotIdx) => void handleSendMultiGuestInvite(viewer, slotIdx),
				onCancelInvite: (inviteeId) => void cancelSoloLiveGuestInvite(activeStream.id, inviteeId).then(() => showToast("Guest invitation cancelled.")),
				onManageGuest: (g) => {
					setShowMultiGuestPanel(false);
					setSelectedGuestForHostControl(g);
				},
				onToggleMicLock: (g) => void handleHostGuestAction(g, "toggle_mic"),
				onToggleCameraLock: (g) => void handleHostGuestAction(g, "toggle_cam"),
				onRemoveGuest: (g) => void handleHostGuestAction(g, "remove")
			})
		]
	});
};
export { LiveStreamScreen };
