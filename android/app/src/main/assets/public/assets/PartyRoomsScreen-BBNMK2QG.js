const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vendor-firebase-UUq_qwwi.js","assets/rolldown-runtime-DQp2zzRu.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { Dt as audioFilter, Et as VOICE_FILTER_PRESETS, G as uploadPartyRoomCover, Ot as realtimeSocket, Ut as audioManager, _ as useApp, _t as getPartyRoomAccessToken, a as PartyRoomAtmosphere, c as copyToClipboard, d as buildSocialShareUrls, f as isNativeShareSupported, gt as configurePartyRoomPrivacy, ht as agoraPartyEngine, i as PARTY_BACKGROUND_CATALOG, m as PullToRefresh, o as isValidPartyBackgroundTheme, on as formatGiftNumber, p as triggerNativePartyShare, r as DEFAULT_PARTY_BACKGROUND_THEME, rt as partyRtcRouter, s as LevelBadgeIcon, sn as formatLeaderboardScore, u as buildPartyRoomDeepLink, vt as resolvePartyMediaUrl, yt as uploadPartyBackgroundToBackend } from "./index-CVvnlJa1.js";
import { A as getCanonicalPartyRoomId, F as handleSnapshotListenerError, H as isFirestoreQuotaExceededError, N as handleBackgroundWriteError, Q as notifyFirestoreQuotaExceeded, R as incrementPartyParticipantCoinsAtomic, V as isFirestoreQuotaExceeded, Xt as togglePartySeatLockInFirestore, Z as mutatePartySeatsAtomic, _ as db, a as OperationType, at as releaseDisconnectedPartyUserSeatAtomic, bn as sanitizeAvatarString, d as auth, ht as setAllPartySeatsLockInFirestore, in as updatePartySeatMuteAtomic, nn as updatePartyRoomHeartbeat, tn as updatePartyRoomFields, ut as saveHostPartySettingsToFirestore } from "./firebase-DlDK1w4m.js";
import { PartyPrivatePasswordModal } from "./PartyPrivatePasswordModal-BCIEFYeu.js";
import { At as MessageSquare, B as SkipForward, Bt as Lock, C as TrendingUp, Cn as ExternalLink, Ct as Music2, Dn as Disc3, Dt as Minimize2, F as Smile, Fn as Coins, Ht as LoaderCircle, I as Smartphone, It as Mail, Jn as ChevronRight, K as ShieldCheck, Kt as Link2, M as Square, Mt as MessageCircle, On as Dices, Ot as Mic, P as Sparkles, Pn as Copy, Qt as Image$1, Rn as Clock, Rt as LogOut, Sn as EyeOff, St as Music, V as SkipBack, Vt as LockOpen, Wn as CircleCheck, Wt as ListMusic, X as Share2, Xn as ChevronDown, Yt as KeyRound, Zn as Check, an as Globe, at as RotateCcw, bt as Pause, cn as Gamepad2, ct as RefreshCw, et as Send, fn as Flame, ft as Power, h as UserX, ir as Bot, j as Star, jn as Crown, k as Swords, kt as MicOff, l as VolumeX, ln as FolderOpen, mt as Play, n as Zap, nn as Headphones, o as Waves, on as Gift, ot as Reply, p as Users, pr as AudioLines, pt as Plus, qn as ChevronUp, qt as LayoutGrid, r as X, s as WandSparkles, st as Repeat, tn as Heart, tt as Search, u as Volume2, ut as Radio, vt as Pencil, w as Trash2, x as Trophy, xn as Eye, xt as Palette, y as Upload } from "./vendor-icons-B3JCwiKM.js";
import { Ct as writeBatch, Dt as doc, Et as collection, Mt as serverTimestamp, St as where, _t as query, at as deleteDoc, ft as onSnapshot, it as addDoc, lt as getDocs, pt as orderBy, ut as limit, vt as runTransaction, xt as updateDoc, yt as setDoc } from "./vendor-firebase-UUq_qwwi.js";
import { i as VipFrameSvg, n as VipAvatarFrame, r as resolveVipFrameTier, t as VIP_TIER_CONFIGS } from "./VipAvatarFrame-Ck0_Vca9.js";
import { a as searchPartyMusic, c as formatLocalMusicDuration, d as removeSavedGalleryAudioTrack, i as sanitizePartyMusicTrackForFirestore, l as getLocalMusicBlobUrl, o as uploadLocalPartyMusicTrack, r as resolvePlayableStreamUrls, s as addGalleryAudioFilesDetailed, t as fetchTrendingPartyMusic, u as loadSavedGalleryAudioTracks } from "./partyMusicService-DkEZyVv6.js";
import { a as isValidAvatarUrl, n as getHdImageUrl, o as safeImageSrc, s as sanitizeStoredAvatarUrl, t as DEFAULT_AVATAR_URL } from "./imageHd-D9_FUHqa.js";
import { a as partyRoomDataService, c as UserActionSheetModal, i as subscribeToLiveHeartEvents, n as sendLiveHeart, o as FastGiftDrawer, r as subscribeToLiveHeartCount, s as RoomViewersModal } from "./liveHeartService-B15k_MMe.js";
import { l as registerPlugin, o as __vitePreload, r as App, s as Capacitor } from "./vendor-capacitor-D47W6Yzz.js";
import { i as GiftAnimationOverlay } from "./GiftBoxMedia-OFXS24BQ.js";
import { A as syncAdminGiftsCache, T as hydrateGiftMediaCacheIndex, d as resolveGiftWithOfficialCatalog, y as downloadGiftToLocalCache } from "./giftAnimationEngine-CDFZxloI.js";
import "./geminiChatService-7okxSZpW.js";
import { i as calculateGiftProgression } from "./levelData-BFCis1NE.js";
import { n as splitTextWithMentions, r as EmojiPickerPopover, t as applyChatAutoCorrect } from "./chatTextHelper-Deo9pfGB.js";
// src/components/party/PartySeatEmojiOverlay.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PARTY_SEAT_EMOJIS = [
	"😂",
	"🔥",
	"❤️",
	"👏",
	"🥳",
	"😎",
	"💃",
	"🎤",
	"👑",
	"🤩",
	"😭",
	"🙌",
	"😍",
	"🎵",
	"💥",
	"🌹"
];
/**
* Lightweight GPU-accelerated floating emoji overlay anchored to a single Party seat.
* Uses CSS transform + opacity only for smooth 60fps playback on low-end Android devices.
*/
var SeatEmojiFloater = ({ emojis }) => {
	if (!emojis || emojis.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-none absolute inset-0 z-40 overflow-visible flex items-center justify-center",
		children: emojis.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute text-3xl sm:text-4xl select-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.75)] will-change-transform animate-seat-emoji-float",
			style: {
				marginLeft: `${(idx % 3 - 1) * 10}px`,
				animationDuration: "2.1s"
			},
			children: item.emoji
		}, item.eventId))
	});
};
var SeatEmojiPickerModal = ({ seatLabel, onSelect, onClose }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[125] bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-3",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm rounded-3xl bg-[#180d30]/95 border border-purple-400/30 p-4 shadow-2xl",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between mb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "text-sm font-black text-white",
					children: "Seat Emoji Reaction"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] text-white/60",
					children: [
						"Animate on ",
						seatLabel,
						" for everyone in the room"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-4 gap-2",
				children: PARTY_SEAT_EMOJIS.map((emoji) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						onSelect(emoji);
						onClose();
					},
					className: "h-12 rounded-2xl bg-white/6 hover:bg-purple-500/30 active:scale-90 border border-white/10 flex items-center justify-center text-2xl transition-transform",
					children: emoji
				}, emoji))
			})]
		})
	});
};
// src/components/party/AnimatedSeatThemeFrame.tsx
var PARTY_SEAT_THEMES = [
	{
		id: "royal_gold_diya",
		name: "Crystal Gold",
		shortLabel: "Gold Orb",
		starFillFrom: "#FEF08A",
		starFillTo: "#D97706",
		starStroke: "#FDE68A",
		activeGlow: "0 0 14px rgba(251,191,36,0.85)",
		activeBorder: "border-amber-300/90 bg-amber-500/25"
	},
	{
		id: "royal_purple_lotus",
		name: "Crystal Violet",
		shortLabel: "Violet Orb",
		starFillFrom: "#F5D0FE",
		starFillTo: "#9333EA",
		starStroke: "#F0ABFC",
		activeGlow: "0 0 14px rgba(217,70,239,0.85)",
		activeBorder: "border-fuchsia-300/90 bg-fuchsia-500/25"
	},
	{
		id: "diamond_ice_blue",
		name: "Crystal Ice",
		shortLabel: "Ice Orb",
		starFillFrom: "#E0F2FE",
		starFillTo: "#0284C7",
		starStroke: "#7DD3FC",
		activeGlow: "0 0 14px rgba(56,189,248,0.88)",
		activeBorder: "border-sky-300/90 bg-sky-500/25"
	}
];
var isValidPartySeatTheme = (val) => val === "royal_gold_diya" || val === "royal_purple_lotus" || val === "diamond_ice_blue";
var ORB_PALETTES = {
	diamond_ice_blue: {
		glassCore: "rgba(12, 26, 32, 0.42)",
		glassMid: "rgba(30, 58, 66, 0.26)",
		glassEdge: "rgba(186, 238, 255, 0.24)",
		rimLight: "rgba(232, 250, 255, 0.92)",
		rimMid: "rgba(125, 226, 238, 0.56)",
		rimDark: "rgba(148, 205, 224, 0.22)",
		crescentStart: "#A7F3D0",
		crescentMid: "#67E8F9",
		crescentEnd: "#E0F2FE",
		glintStroke: "#E0F9FF",
		outerShadow: "0 4px 16px rgba(0, 0, 0, 0.34), 0 0 14px rgba(103, 232, 249, 0.22)",
		heroOuterShadow: "0 6px 20px rgba(0, 0, 0, 0.4), 0 0 22px rgba(103, 232, 249, 0.38)",
		reactiveAura: "rgba(103, 232, 249, 0.55)",
		iconGlow: "drop-shadow(0 1px 4px rgba(103, 232, 249, 0.42))"
	},
	royal_gold_diya: {
		glassCore: "rgba(28, 20, 10, 0.44)",
		glassMid: "rgba(66, 46, 18, 0.28)",
		glassEdge: "rgba(254, 240, 178, 0.24)",
		rimLight: "rgba(255, 249, 219, 0.94)",
		rimMid: "rgba(251, 191, 36, 0.62)",
		rimDark: "rgba(217, 119, 6, 0.24)",
		crescentStart: "#FEF08A",
		crescentMid: "#FBBF24",
		crescentEnd: "#FDBA74",
		glintStroke: "#FFFBEB",
		outerShadow: "0 4px 16px rgba(0, 0, 0, 0.34), 0 0 14px rgba(251, 191, 36, 0.24)",
		heroOuterShadow: "0 6px 20px rgba(0, 0, 0, 0.4), 0 0 22px rgba(251, 191, 36, 0.4)",
		reactiveAura: "rgba(251, 191, 36, 0.55)",
		iconGlow: "drop-shadow(0 1px 4px rgba(251, 191, 36, 0.42))"
	},
	royal_purple_lotus: {
		glassCore: "rgba(24, 12, 34, 0.44)",
		glassMid: "rgba(58, 26, 78, 0.28)",
		glassEdge: "rgba(245, 208, 254, 0.24)",
		rimLight: "rgba(253, 244, 255, 0.94)",
		rimMid: "rgba(217, 70, 239, 0.6)",
		rimDark: "rgba(147, 51, 234, 0.24)",
		crescentStart: "#F5D0FE",
		crescentMid: "#E879F9",
		crescentEnd: "#C084FC",
		glintStroke: "#FDF4FF",
		outerShadow: "0 4px 16px rgba(0, 0, 0, 0.34), 0 0 14px rgba(217, 70, 239, 0.26)",
		heroOuterShadow: "0 6px 20px rgba(0, 0, 0, 0.4), 0 0 22px rgba(217, 70, 239, 0.42)",
		reactiveAura: "rgba(217, 70, 239, 0.55)",
		iconGlow: "drop-shadow(0 1px 4px rgba(232, 121, 249, 0.45))"
	}
};
/**
* Translucent Glass-Bubble / Crystal-Orb Party Seat Container.
* When an occupied seat user has an equipped VIP Frame (vipTier 1-12),
* renders their exact Profile VIP Frame around their circular DP while
* preserving the seat's footprint, speaking rings, and action badges.
*/
var AnimatedSeatThemeFrame = ({ theme, sizeClass, role = "guest", compact = false, vipTier = 0, children }) => {
	const uid = (0, import_react.useId)().replace(/[^a-zA-Z0-9_-]/g, "");
	const palette = ORB_PALETTES[theme];
	const isHero = role !== "guest";
	const normalizedVipTier = Number.isFinite(vipTier) && vipTier >= 1 ? Math.min(12, Math.floor(vipTier)) : 0;
	const vipConfig = normalizedVipTier > 0 ? VIP_TIER_CONFIGS.find((c) => c.tier === normalizedVipTier) || null : null;
	if (vipConfig && normalizedVipTier > 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `relative ${sizeClass} rounded-full flex items-center justify-center shrink-0 overflow-visible`,
		title: `VIP ${normalizedVipTier} – ${vipConfig.name}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute -inset-1 rounded-full opacity-55 blur-[5px] z-0",
				style: { background: `radial-gradient(circle, ${vipConfig.primaryGlow} 0%, transparent 72%)` }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 w-[82%] h-[82%] rounded-full overflow-hidden bg-[#120826] shadow-inner",
				style: { boxShadow: `0 0 12px ${vipConfig.secondaryGlow}` },
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none select-none absolute -inset-[29%] z-20 flex items-center justify-center overflow-visible",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipFrameSvg, {
					vipTier: normalizedVipTier,
					idPrefix: `seat-vip-${uid}`
				})
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `relative ${sizeClass} rounded-full flex items-center justify-center shrink-0`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 w-full h-full rounded-full overflow-hidden backdrop-blur-[2px]",
			style: { boxShadow: isHero ? palette.heroOuterShadow : palette.outerShadow },
			children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				"aria-hidden": "true",
				viewBox: "0 0 100 100",
				fill: "none",
				xmlns: "http://www.w3.org/2000/svg",
				className: "pointer-events-none select-none absolute inset-0 w-full h-full z-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
							id: `orb-rim-${uid}`,
							x1: "12",
							y1: "8",
							x2: "88",
							y2: "92",
							gradientUnits: "userSpaceOnUse",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: palette.rimLight
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "48%",
									stopColor: palette.rimDark
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "78%",
									stopColor: palette.rimMid
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: palette.rimLight
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
							id: `orb-crescent-${uid}`,
							x1: "88",
							y1: "36",
							x2: "30",
							y2: "94",
							gradientUnits: "userSpaceOnUse",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: palette.crescentStart,
									stopOpacity: "0.1"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "42%",
									stopColor: palette.crescentMid,
									stopOpacity: "0.88"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "78%",
									stopColor: palette.crescentEnd,
									stopOpacity: "0.95"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: palette.crescentStart,
									stopOpacity: "0.06"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
							id: `orb-wash-${uid}`,
							cx: "74%",
							cy: "76%",
							r: "48%",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: palette.crescentMid,
									stopOpacity: "0.34"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "55%",
									stopColor: palette.crescentEnd,
									stopOpacity: "0.12"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: palette.crescentMid,
									stopOpacity: "0"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
							id: `orb-spec-${uid}`,
							x1: "14",
							y1: "14",
							x2: "54",
							y2: "42",
							gradientUnits: "userSpaceOnUse",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "#FFFFFF",
									stopOpacity: "0.58"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "55%",
									stopColor: "#FFFFFF",
									stopOpacity: "0.16"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "#FFFFFF",
									stopOpacity: "0"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
							id: `orb-glint-${uid}`,
							x1: "50",
							y1: "2",
							x2: "96",
							y2: "50",
							gradientUnits: "userSpaceOnUse",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: palette.glintStroke,
									stopOpacity: "0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "55%",
									stopColor: palette.glintStroke,
									stopOpacity: "0.95"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: palette.glintStroke,
									stopOpacity: "0"
								})
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "50",
						cy: "50",
						r: "48.5",
						fill: `url(#orb-wash-${uid})`,
						className: "animate-orb-crescent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M 16 36 A 39 39 0 0 1 64 13",
						stroke: `url(#orb-spec-${uid})`,
						strokeWidth: isHero ? "3.4" : "2.8",
						strokeLinecap: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M 88.5 46 A 39.5 39.5 0 0 1 32 86.2",
						stroke: `url(#orb-crescent-${uid})`,
						strokeWidth: isHero ? "4.8" : "4.2",
						strokeLinecap: "round",
						className: "animate-orb-crescent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "50",
						cy: "50",
						r: "48.4",
						stroke: `url(#orb-rim-${uid})`,
						strokeWidth: isHero ? "2.1" : "1.7"
					}),
					!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
						className: "animate-orb-glint",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M 54 1.8 A 48.2 48.2 0 0 1 94.6 32",
							stroke: `url(#orb-glint-${uid})`,
							strokeWidth: "2.1",
							strokeLinecap: "round"
						})
					})
				]
			})]
		})
	});
};
var AnimatedEmptySeatSofa = ({ theme, isLocked = false, isVip = false, compact = false }) => {
	const palette = ORB_PALETTES[theme];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full h-full rounded-full flex items-center justify-center overflow-hidden select-none",
		style: { background: `radial-gradient(circle at 32% 28%, ${palette.glassEdge} 0%, ${palette.glassMid} 44%, ${palette.glassCore} 100%)` },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			className: "pointer-events-none absolute -top-[18%] left-[12%] w-[76%] h-[48%] rounded-full",
			style: { background: "radial-gradient(ellipse at center, rgba(255,255,255,0.22) 0%, transparent 72%)" }
		}), isLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 36 36",
			fill: "none",
			xmlns: "http://www.w3.org/2000/svg",
			className: `relative z-10 animate-orb-icon-pulse ${isVip ? "w-[46%] h-[46%]" : compact ? "w-[48%] h-[48%]" : "w-[46%] h-[46%]"}`,
			style: { filter: palette.iconGlow },
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M12.5 15.5V12.2C12.5 9.15 14.96 6.7 18 6.7C21.04 6.7 23.5 9.15 23.5 12.2V15.5",
					stroke: "#FFFFFF",
					strokeWidth: "3.1",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "8.8",
					y: "15.2",
					width: "18.4",
					height: "14.1",
					rx: "3.4",
					fill: "#FFFFFF"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "18",
					cy: "21.2",
					r: "1.85",
					fill: palette.glassCore,
					fillOpacity: "0.82"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "17.15",
					y: "21.9",
					width: "1.7",
					height: "3.3",
					rx: "0.85",
					fill: palette.glassCore,
					fillOpacity: "0.82"
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 36 36",
			fill: "none",
			xmlns: "http://www.w3.org/2000/svg",
			className: `relative z-10 animate-orb-icon-pulse transition-transform duration-200 group-hover:scale-110 ${isVip ? "w-[44%] h-[44%]" : compact ? "w-[46%] h-[46%]" : "w-[44%] h-[44%]"}`,
			style: { filter: palette.iconGlow },
			"aria-hidden": "true",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "15.6",
				y: "7",
				width: "4.8",
				height: "22",
				rx: "2.2",
				fill: "#FFFFFF"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "7",
				y: "15.6",
				width: "22",
				height: "4.8",
				rx: "2.2",
				fill: "#FFFFFF"
			})]
		})]
	});
};
// src/components/party/PartyRemoteAudioPlayer.tsx
var PartyRemoteAudioPlayer = import_react.memo(({ peerId, stream, isSpeakerOn, onRegisterAudioEl, onAutoplayStateChange }) => {
	const audioRef = (0, import_react.useRef)(null);
	const isSpeakerOnRef = (0, import_react.useRef)(isSpeakerOn);
	isSpeakerOnRef.current = isSpeakerOn;
	(0, import_react.useEffect)(() => {
		const el = audioRef.current;
		onRegisterAudioEl(peerId, el);
		return () => {
			onRegisterAudioEl(peerId, null);
		};
	}, [peerId, onRegisterAudioEl]);
	(0, import_react.useEffect)(() => {
		const el = audioRef.current;
		if (!el) return;
		if (el.srcObject !== stream) el.srcObject = stream;
		const attemptPlay = () => {
			el.muted = !isSpeakerOnRef.current;
			el.volume = 1;
			const playPromise = el.play();
			if (playPromise && typeof playPromise.then === "function") playPromise.then(() => {
				onAutoplayStateChange(false);
			}).catch(() => {
				onAutoplayStateChange(true);
			});
		};
		const handleCanPlay = () => {
			if (isSpeakerOnRef.current && el.paused) attemptPlay();
		};
		const handlePlaying = () => {
			onAutoplayStateChange(false);
		};
		const handleUnmute = () => {
			attemptPlay();
		};
		const bindTrackListeners = (track) => {
			track.addEventListener("unmute", handleUnmute);
		};
		stream.getAudioTracks().forEach(bindTrackListeners);
		const handleAddTrack = (e) => {
			if (e.track?.kind === "audio") {
				bindTrackListeners(e.track);
				attemptPlay();
			}
		};
		stream.addEventListener("addtrack", handleAddTrack);
		el.addEventListener("canplay", handleCanPlay);
		el.addEventListener("loadedmetadata", handleCanPlay);
		el.addEventListener("playing", handlePlaying);
		attemptPlay();
		return () => {
			stream.removeEventListener("addtrack", handleAddTrack);
			el.removeEventListener("canplay", handleCanPlay);
			el.removeEventListener("loadedmetadata", handleCanPlay);
			el.removeEventListener("playing", handlePlaying);
			stream.getAudioTracks().forEach((track) => {
				track.removeEventListener("unmute", handleUnmute);
			});
		};
	}, [stream, onAutoplayStateChange]);
	(0, import_react.useEffect)(() => {
		const el = audioRef.current;
		if (!el) return;
		el.muted = !isSpeakerOn;
		el.volume = 1;
		if (isSpeakerOn && el.srcObject && el.paused) el.play().then(() => onAutoplayStateChange(false)).catch(() => onAutoplayStateChange(true));
	}, [isSpeakerOn, onAutoplayStateChange]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
		ref: audioRef,
		autoPlay: true,
		playsInline: true,
		"data-peer-id": peerId,
		"data-party-sfu": "true",
		preload: "auto",
		style: {
			position: "absolute",
			width: 1,
			height: 1,
			opacity: 0,
			pointerEvents: "none"
		}
	});
});
PartyRemoteAudioPlayer.displayName = "PartyRemoteAudioPlayer";
// src/components/party/PartyMusicVinylWidget.tsx
/**
* Vintage Spinning Vinyl Turntable & Woofer Speaker Widget
* Anchored in the lower-right corner above the Party Room comments input.
* - Spins smoothly like a classic record plate with an animated tonearm and pulsing woofer rings while playing.
* - Emits rising animated musical notes (♪ ♫ ♬) above the turntable during playback.
* - Host & Moderator can tap to open the music playlist; Viewers & Guests see it read-only.
*/
var PartyMusicVinylWidget = ({ isPlaying, trackTitle, canModerate, onOpenMusicModal }) => {
	const shortTitle = (trackTitle || "Party Beats").split("(")[0].trim();
	const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex flex-col items-center select-none",
		children: [
			isPlaying && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-16 h-16 overflow-visible",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute bottom-1 left-6 text-[13px] font-black text-amber-300 drop-shadow-[0_0_6px_rgba(251,191,36,0.9)] animate-music-note-a",
						style: { animationDelay: "0s" },
						children: "♪"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute bottom-0 left-8 text-[14px] font-black text-pink-400 drop-shadow-[0_0_7px_rgba(236,72,153,0.9)] animate-music-note-b",
						style: { animationDelay: "0.65s" },
						children: "♫"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute bottom-1 left-5 text-[11px] font-black text-purple-300 drop-shadow-[0_0_6px_rgba(192,132,252,0.95)] animate-music-note-a",
						style: { animationDelay: "1.35s" },
						children: "♬"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute bottom-0 left-7 text-[12px] font-black text-cyan-300 drop-shadow-[0_0_6px_rgba(56,189,248,0.85)] animate-music-note-b",
						style: { animationDelay: "1.95s" },
						children: "♪"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-[56px] h-[56px] sm:w-[60px] sm:h-[60px] flex items-center justify-center",
				children: [
					isPlaying && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "pointer-events-none absolute inset-0 rounded-full border border-[#EC4899]/70 animate-vinyl-woofer-ring"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "pointer-events-none absolute inset-0 rounded-full border border-amber-300/60 animate-vinyl-woofer-ring",
						style: { animationDelay: "0.88s" }
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `relative w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-full p-[3px] shadow-[0_6px_22px_rgba(0,0,0,0.75)] transition-opacity duration-300 ${isPlaying ? "bg-gradient-to-tr from-[#2A104A] via-[#7928CA] to-[#F59E0B] animate-vinyl-woofer-cone opacity-100" : "bg-gradient-to-tr from-zinc-800 via-zinc-700 to-zinc-800 opacity-70"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative w-full h-full rounded-full bg-[#0A0614] p-[2px] flex items-center justify-center overflow-hidden shadow-inner",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 100 100",
								className: "w-full h-full animate-vinyl-spin",
								style: { animationPlayState: isPlaying ? "running" : "paused" },
								"aria-hidden": "true",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
											id: "vinylPlateBase",
											cx: "50%",
											cy: "50%",
											r: "50%",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "0%",
													stopColor: "#1B1329"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "48%",
													stopColor: "#0C0814"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "78%",
													stopColor: "#171024"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "100%",
													stopColor: "#07040C"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
											id: "vinylSheen",
											x1: "0%",
											y1: "0%",
											x2: "100%",
											y2: "100%",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "0%",
													stopColor: "rgba(255,255,255,0.28)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "32%",
													stopColor: "rgba(236,72,153,0.08)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "52%",
													stopColor: "rgba(255,255,255,0)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "76%",
													stopColor: "rgba(251,191,36,0.2)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "100%",
													stopColor: "rgba(255,255,255,0.24)"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
											id: "vinylLabelGrad",
											cx: "35%",
											cy: "30%",
											r: "70%",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "0%",
													stopColor: "#FDE047"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "45%",
													stopColor: "#EC4899"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "100%",
													stopColor: "#6D28D9"
												})
											]
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "50",
										cy: "50",
										r: "48",
										fill: "url(#vinylPlateBase)",
										stroke: "rgba(255,255,255,0.16)",
										strokeWidth: "1.2"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "50",
										cy: "50",
										r: "42",
										fill: "none",
										stroke: "rgba(255,255,255,0.12)",
										strokeWidth: "0.7"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "50",
										cy: "50",
										r: "36.5",
										fill: "none",
										stroke: "rgba(236,72,153,0.18)",
										strokeWidth: "0.7"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "50",
										cy: "50",
										r: "31",
										fill: "none",
										stroke: "rgba(255,255,255,0.11)",
										strokeWidth: "0.7"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "50",
										cy: "50",
										r: "25.5",
										fill: "none",
										stroke: "rgba(251,191,36,0.18)",
										strokeWidth: "0.7"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M50,50 L15,18 A48,48 0 0,1 52,2 Z",
										fill: "url(#vinylSheen)",
										opacity: "0.75"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M50,50 L85,82 A48,48 0 0,1 48,98 Z",
										fill: "url(#vinylSheen)",
										opacity: "0.65"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "50",
										cy: "50",
										r: "17",
										fill: "url(#vinylLabelGrad)",
										stroke: "#FDE68A",
										strokeWidth: "1.2"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "50",
										cy: "50",
										r: "12.5",
										fill: "none",
										stroke: "rgba(255,255,255,0.45)",
										strokeWidth: "0.7",
										strokeDasharray: "3 2"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "50",
										cy: "50",
										r: "4.5",
										fill: "#0B0615",
										stroke: "#FCD34D",
										strokeWidth: "1.2"
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 36 44",
						"aria-hidden": "true",
						className: "pointer-events-none absolute -top-1 -right-1 w-6 h-7 overflow-visible transition-transform duration-500 ease-out",
						style: {
							transformOrigin: "26px 8px",
							transform: isPlaying ? "rotate(16deg)" : "rotate(-16deg)"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "26",
								cy: "8",
								r: "5",
								fill: "#1F1238",
								stroke: "#FBBF24",
								strokeWidth: "1.4"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "26",
								cy: "8",
								r: "1.8",
								fill: "#FDE68A"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M26 11 L23 26 L16 33",
								fill: "none",
								stroke: "#E5E7EB",
								strokeWidth: "2.1",
								strokeLinecap: "round",
								strokeLinejoin: "round"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: "11.5",
								y: "31",
								width: "6",
								height: "4",
								rx: "1.2",
								transform: "rotate(-40 14.5 33)",
								fill: "#F59E0B",
								stroke: "#FEF08A",
								strokeWidth: "0.7"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `mt-1 max-w-[74px] truncate text-[9px] font-bold tracking-tight drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)] ${isPlaying ? "text-amber-200/95" : "text-zinc-400/80"}`,
				children: isPlaying ? shortTitle : "Music"
			})
		]
	});
	if (onOpenMusicModal) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: onOpenMusicModal,
		className: "group flex flex-col items-center cursor-pointer active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4899] rounded-full",
		title: isPlaying ? `Now Playing: ${trackTitle} — Tap for Music DJ & Volume` : canModerate ? "Tap to search & play background music" : "Tap to open Party Music & Volume",
		"aria-label": `Music turntable: ${isPlaying ? `playing ${trackTitle}` : "idle"}. Tap to open Party Music.`,
		children: content
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-col items-center",
		title: isPlaying ? `Now Playing: ${trackTitle}` : "Room music paused",
		"aria-label": isPlaying ? `Music playing: ${trackTitle}` : "Room music paused",
		children: content
	});
};
// src/services/partyMusicPlayer.ts
var STORAGE_VOLUME_KEY = "alphamate_party_music_volume";
var STORAGE_MUTED_KEY = "alphamate_party_music_muted";
var STORAGE_DUCKING_KEY = "alphamate_party_music_ducking";
var DEFAULT_BACKGROUND_VOLUME = .58;
var VOICE_DUCK_MULTIPLIER = .52;
var VOICE_DUCK_RELEASE_MS = 580;
var MAX_SYNC_DRIFT_SEC = 2.2;
function clamp01(value) {
	if (!Number.isFinite(value)) return DEFAULT_BACKGROUND_VOLUME;
	return Math.max(0, Math.min(1, value));
}
function readStoredNumber(key, fallback) {
	try {
		const raw = window.localStorage.getItem(key);
		if (raw === null) return fallback;
		const parsed = Number(raw);
		return Number.isFinite(parsed) ? clamp01(parsed) : fallback;
	} catch {
		return fallback;
	}
}
function readStoredBool(key, fallback) {
	try {
		const raw = window.localStorage.getItem(key);
		if (raw === null) return fallback;
		return raw === "true";
	} catch {
		return fallback;
	}
}
/**
* Voice-Safe Synchronized Party Room Background Music Engine.
*
* Architecture highlights:
* - Plays streamed songs via HTML5 <audio> alongside Agora Party Voice without muting mics or speakers.
* - Uses timestamp-based playback sync (`startedAtMs` + `positionSec`) so Host, Seated Guests, and
*   Viewers (including late joiners) stay synchronized on the same beat.
* - Automatic Smart Voice Ducking gently lowers background music whenever anyone speaks, then
*   smoothly restores the user's chosen music volume when voices pause.
* - Optional CORS-clean Web Audio AnalyserNode tap exposes real-time music beat energy for the
*   Party Room frequency visualizer, with automatic fallback to direct HTTPS playback if CORS fails.
*/
var PartyMusicPlayer = class {
	constructor() {
		this.audioEl = null;
		this.audioCtx = null;
		this.sourceNode = null;
		this.gainNode = null;
		this.analyserNode = null;
		this.freqBuf = null;
		this.webAudioConnected = false;
		this.activeRoomSync = null;
		this.activeTrackId = null;
		this.activeUrlCandidate = "primary";
		this.activeTrack = null;
		this.previewTrack = null;
		this.isLoading = false;
		this.isAutoplayBlocked = false;
		this.errorMessage = null;
		this.speakerOn = true;
		this.localVolume = typeof window !== "undefined" ? readStoredNumber(STORAGE_VOLUME_KEY, DEFAULT_BACKGROUND_VOLUME) : DEFAULT_BACKGROUND_VOLUME;
		this.localMuted = typeof window !== "undefined" ? readStoredBool(STORAGE_MUTED_KEY, false) : false;
		this.voiceDuckingEnabled = typeof window !== "undefined" ? readStoredBool(STORAGE_DUCKING_KEY, true) : true;
		this.isCurrentlyDucked = false;
		this.duckReleaseTimer = null;
		this.listeners = /* @__PURE__ */ new Set();
		this.trackEndedListeners = /* @__PURE__ */ new Set();
		this.unlockListenersBound = false;
		this.pendingSyncSeekSec = null;
		this.lastEmitMs = 0;
	}
	ensureAudioElement(_useCors) {
		if (!this.audioEl) {
			const el = document.createElement("audio");
			el.preload = "auto";
			el.playsInline = true;
			el.setAttribute("playsinline", "true");
			el.setAttribute("webkit-playsinline", "true");
			el.volume = this.computeTargetGain();
			this.bindElementEvents(el);
			this.audioEl = el;
		}
		return this.audioEl;
	}
	teardownAudioElement() {
		if (this.sourceNode) {
			try {
				this.sourceNode.disconnect();
			} catch {}
			this.sourceNode = null;
		}
		if (this.gainNode) {
			try {
				this.gainNode.disconnect();
			} catch {}
			this.gainNode = null;
		}
		if (this.analyserNode) {
			try {
				this.analyserNode.disconnect();
			} catch {}
			this.analyserNode = null;
		}
		this.freqBuf = null;
		this.webAudioConnected = false;
		if (this.audioEl) {
			try {
				this.audioEl.pause();
				this.audioEl.removeAttribute("src");
				this.audioEl.load();
			} catch {}
			this.audioEl = null;
		}
	}
	tryAttachWebAudioGraph(el) {
		if (this.webAudioConnected || !el.crossOrigin) return;
		if (typeof window === "undefined") return;
		const AudioCtxCtor = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtxCtor) return;
		try {
			if (!this.audioCtx || this.audioCtx.state === "closed") this.audioCtx = new AudioCtxCtor();
			const ctx = this.audioCtx;
			const source = ctx.createMediaElementSource(el);
			const gain = ctx.createGain();
			const analyser = ctx.createAnalyser();
			analyser.fftSize = 128;
			analyser.smoothingTimeConstant = .78;
			gain.gain.value = this.computeTargetGain();
			el.volume = 1;
			source.connect(gain);
			gain.connect(analyser);
			analyser.connect(ctx.destination);
			this.sourceNode = source;
			this.gainNode = gain;
			this.analyserNode = analyser;
			this.freqBuf = new Uint8Array(analyser.frequencyBinCount);
			this.webAudioConnected = true;
		} catch {
			this.webAudioConnected = false;
			el.volume = this.computeTargetGain();
		}
	}
	bindElementEvents(el) {
		el.addEventListener("playing", () => {
			if (this.audioEl !== el) return;
			this.isLoading = false;
			this.isAutoplayBlocked = false;
			this.errorMessage = null;
			this.applyTargetGain(false);
			this.emit(true);
		});
		el.addEventListener("waiting", () => {
			if (this.audioEl !== el) return;
			this.isLoading = true;
			this.emit(true);
		});
		el.addEventListener("canplay", () => {
			if (this.audioEl !== el) return;
			this.isLoading = false;
			if (this.pendingSyncSeekSec !== null && Number.isFinite(el.duration) && el.duration > 1) {
				const clamped = Math.max(0, Math.min(el.duration - .5, this.pendingSyncSeekSec));
				if (Math.abs(el.currentTime - clamped) > MAX_SYNC_DRIFT_SEC) try {
					el.currentTime = clamped;
				} catch {}
				this.pendingSyncSeekSec = null;
			}
			if (Boolean(this.previewTrack || this.activeRoomSync?.isPlaying && this.activeRoomSync?.track) && el.paused && !this.isAutoplayBlocked) {
				this.applyTargetGain(false);
				el.play().then(() => {
					this.isAutoplayBlocked = false;
					this.errorMessage = null;
					this.emit(true);
				}).catch((err) => {
					if (err?.name === "NotAllowedError") {
						this.isAutoplayBlocked = true;
						this.emit(true);
					}
				});
			}
			this.emit(true);
		});
		el.addEventListener("timeupdate", () => {
			if (this.audioEl !== el) return;
			this.emit(false);
		});
		el.addEventListener("pause", () => {
			if (this.audioEl !== el) return;
			this.emit(true);
		});
		el.addEventListener("ended", () => {
			if (this.audioEl !== el) return;
			if (this.previewTrack) {
				this.stopPreview();
				return;
			}
			if (this.activeRoomSync?.loop && this.activeRoomSync.isPlaying) try {
				el.currentTime = 0;
				el.play().catch(() => {});
				return;
			} catch {}
			const endedTrack = this.activeTrack;
			this.emit(true);
			if (endedTrack) this.trackEndedListeners.forEach((cb) => {
				try {
					cb(endedTrack);
				} catch {}
			});
		});
		el.addEventListener("error", () => {
			if (this.audioEl !== el) return;
			const track = this.previewTrack || this.activeTrack;
			if (!track) return;
			if (this.activeUrlCandidate === "primary") {
				const { fallbackUrl } = resolvePlayableStreamUrls(track);
				if (fallbackUrl) {
					this.activeUrlCandidate = "fallback";
					this.loadAndPlayUrl(track, fallbackUrl, false, this.computeExpectedSyncSec());
					return;
				}
			}
			this.isLoading = false;
			this.errorMessage = "Could not stream this track. Try another song.";
			this.emit(true);
		});
	}
	bindAutoplayUnlockListeners() {
		if (this.unlockListenersBound || typeof window === "undefined") return;
		this.unlockListenersBound = true;
		const handleGesture = () => {
			this.unlock();
		};
		window.addEventListener("pointerdown", handleGesture, { passive: true });
		window.addEventListener("touchstart", handleGesture, { passive: true });
		window.addEventListener("keydown", handleGesture, { passive: true });
	}
	unlock() {
		if (this.audioCtx && this.audioCtx.state === "suspended") this.audioCtx.resume().catch(() => {});
		if (this.isAutoplayBlocked && this.audioEl) {
			if (Boolean(this.previewTrack || this.activeRoomSync?.isPlaying && this.activeRoomSync?.track) && this.audioEl.paused) {
				this.applyTargetGain(false);
				this.audioEl.play().then(() => {
					this.isAutoplayBlocked = false;
					this.errorMessage = null;
					this.emit(true);
				}).catch(() => {});
			}
		}
	}
	computeTargetGain() {
		if (!this.speakerOn || this.localMuted) return 0;
		return clamp01((this.previewTrack ? Math.max(.32, this.localVolume) : this.localVolume) * (!this.previewTrack && this.voiceDuckingEnabled && this.isCurrentlyDucked ? VOICE_DUCK_MULTIPLIER : 1));
	}
	applyTargetGain(smooth) {
		const target = this.computeTargetGain();
		if (this.webAudioConnected && this.gainNode && this.audioCtx && this.audioCtx.state !== "closed") {
			const now = this.audioCtx.currentTime;
			try {
				this.gainNode.gain.cancelScheduledValues(now);
				if (smooth) this.gainNode.gain.setTargetAtTime(target, now, .14);
				else this.gainNode.gain.setValueAtTime(target, now);
			} catch {
				this.gainNode.gain.value = target;
			}
			if (this.audioEl) this.audioEl.volume = 1;
			return;
		}
		if (this.audioEl) this.audioEl.volume = target;
	}
	computeExpectedSyncSec() {
		if (this.previewTrack) return 0;
		const sync = this.activeRoomSync;
		if (!sync || !sync.track) return 0;
		const basePos = Math.max(0, Number(sync.positionSec) || 0);
		if (!sync.isPlaying || !sync.startedAtMs) return basePos;
		const total = basePos + Math.max(0, (Date.now() - sync.startedAtMs) / 1e3);
		const dur = Math.max(10, Number(sync.track.durationSec) || 30);
		if (sync.loop && dur > 0) return total % dur;
		return Math.min(Math.max(0, dur - .5), total);
	}
	loadAndPlayUrl(_track, url, _useCors, targetStartSec) {
		this.bindAutoplayUnlockListeners();
		const el = this.ensureAudioElement(false);
		this.isLoading = true;
		this.errorMessage = null;
		this.pendingSyncSeekSec = targetStartSec > 1.5 ? targetStartSec : null;
		try {
			el.pause();
			el.src = url;
			el.load();
		} catch {}
		this.applyTargetGain(false);
		const playPromise = el.play();
		if (playPromise && typeof playPromise.then === "function") playPromise.then(() => {
			this.isAutoplayBlocked = false;
			this.isLoading = false;
			this.emit(true);
		}).catch((err) => {
			const errName = String(err?.name || "");
			if (errName === "NotAllowedError" || errName === "AbortError") {
				this.isAutoplayBlocked = errName === "NotAllowedError";
				this.isLoading = false;
				this.emit(true);
			} else {
				this.isLoading = false;
				this.emit(true);
			}
		});
		this.emit(true);
	}
	syncToRoomState(input) {
		this.speakerOn = input.speakerOn;
		this.activeRoomSync = input;
		if (this.previewTrack) {
			this.applyTargetGain(true);
			return;
		}
		if (!input.track || !input.isPlaying) {
			this.activeTrack = input.track;
			this.activeTrackId = input.track?.id || null;
			this.isLoading = false;
			this.isAutoplayBlocked = false;
			if (this.audioEl && !this.audioEl.paused) try {
				this.audioEl.pause();
			} catch {}
			this.emit(true);
			return;
		}
		const incomingTrack = input.track;
		const isSameTrack = this.activeTrackId === incomingTrack.id && Boolean(this.audioEl?.src);
		const expectedSec = this.computeExpectedSyncSec();
		if (!isSameTrack) {
			this.activeTrack = incomingTrack;
			this.activeTrackId = incomingTrack.id;
			const { primaryUrl, fallbackUrl } = resolvePlayableStreamUrls(incomingTrack);
			const isSameOriginOrProxy = !primaryUrl.startsWith("blob:") && (primaryUrl.startsWith("/api/") || typeof window !== "undefined" && primaryUrl.startsWith(window.location.origin));
			this.activeUrlCandidate = "primary";
			const chosenUrl = primaryUrl || fallbackUrl || "";
			if (!chosenUrl) {
				if (incomingTrack.source === "local") {
					getLocalMusicBlobUrl(incomingTrack.id).then((blobUrl) => {
						if (this.activeTrackId !== incomingTrack.id) return;
						if (blobUrl) this.loadAndPlayUrl({
							...incomingTrack,
							streamUrl: blobUrl
						}, blobUrl, false, expectedSec);
						else {
							this.isLoading = false;
							this.errorMessage = null;
							this.emit(true);
						}
					});
					return;
				}
				this.errorMessage = "No playable audio stream for this track.";
				this.emit(true);
				return;
			}
			this.loadAndPlayUrl(incomingTrack, chosenUrl, isSameOriginOrProxy, expectedSec);
			return;
		}
		this.activeTrack = incomingTrack;
		const el = this.audioEl;
		if (!el) return;
		this.applyTargetGain(true);
		if (Number.isFinite(el.duration) && el.duration > 1) {
			const clampedExpected = Math.max(0, Math.min(el.duration - .5, expectedSec));
			if (Math.abs(el.currentTime - clampedExpected) > MAX_SYNC_DRIFT_SEC) try {
				el.currentTime = clampedExpected;
			} catch {}
		}
		if (el.paused) {
			if (this.audioCtx && this.audioCtx.state === "suspended") this.audioCtx.resume().catch(() => {});
			el.play().then(() => {
				this.isAutoplayBlocked = false;
				this.emit(true);
			}).catch((err) => {
				if (err?.name === "NotAllowedError") {
					this.isAutoplayBlocked = true;
					this.emit(true);
				}
			});
		}
	}
	startPreview(track) {
		this.previewTrack = track;
		this.activeUrlCandidate = "primary";
		const { primaryUrl, fallbackUrl } = resolvePlayableStreamUrls(track);
		const isSameOriginOrProxy = !primaryUrl.startsWith("blob:") && (primaryUrl.startsWith("/api/") || typeof window !== "undefined" && primaryUrl.startsWith(window.location.origin));
		const chosenUrl = primaryUrl || fallbackUrl || "";
		if (!chosenUrl) {
			if (track.source === "local") getLocalMusicBlobUrl(track.id).then((blobUrl) => {
				if (this.previewTrack?.id !== track.id || !blobUrl) return;
				this.loadAndPlayUrl({
					...track,
					streamUrl: blobUrl
				}, blobUrl, false, 0);
			});
			return;
		}
		this.loadAndPlayUrl(track, chosenUrl, isSameOriginOrProxy, 0);
	}
	stopPreview() {
		if (!this.previewTrack) return;
		this.previewTrack = null;
		this.activeTrackId = null;
		if (this.audioEl) try {
			this.audioEl.pause();
		} catch {}
		if (this.activeRoomSync) this.syncToRoomState(this.activeRoomSync);
		else this.emit(true);
	}
	stopAll() {
		this.previewTrack = null;
		this.activeRoomSync = null;
		this.activeTrack = null;
		this.activeTrackId = null;
		this.isLoading = false;
		this.isAutoplayBlocked = false;
		this.errorMessage = null;
		if (this.duckReleaseTimer) {
			clearTimeout(this.duckReleaseTimer);
			this.duckReleaseTimer = null;
		}
		this.isCurrentlyDucked = false;
		if (this.audioEl) try {
			this.audioEl.pause();
			this.audioEl.removeAttribute("src");
			this.audioEl.load();
		} catch {}
		this.emit(true);
	}
	setSpeakerOn(on) {
		this.speakerOn = on;
		this.applyTargetGain(true);
		this.emit(true);
	}
	setLocalVolume(volume) {
		this.localVolume = clamp01(volume);
		if (this.localVolume > .01 && this.localMuted) {
			this.localMuted = false;
			try {
				window.localStorage.setItem(STORAGE_MUTED_KEY, "false");
			} catch {}
		}
		try {
			window.localStorage.setItem(STORAGE_VOLUME_KEY, String(this.localVolume));
		} catch {}
		this.applyTargetGain(false);
		this.emit(true);
	}
	setLocalMuted(muted) {
		this.localMuted = muted;
		try {
			window.localStorage.setItem(STORAGE_MUTED_KEY, String(muted));
		} catch {}
		this.applyTargetGain(false);
		this.emit(true);
	}
	setVoiceDuckingEnabled(enabled) {
		this.voiceDuckingEnabled = enabled;
		try {
			window.localStorage.setItem(STORAGE_DUCKING_KEY, String(enabled));
		} catch {}
		this.applyTargetGain(true);
		this.emit(true);
	}
	/**
	* Called reactively from PartyRoomsScreen when Host or any Seated Speaker talks.
	* Gently ducks background music while someone speaks and smoothly restores volume afterwards.
	*/
	setVoiceDuckingActive(isAnyoneSpeaking) {
		if (isAnyoneSpeaking) {
			if (this.duckReleaseTimer) {
				clearTimeout(this.duckReleaseTimer);
				this.duckReleaseTimer = null;
			}
			if (!this.isCurrentlyDucked) {
				this.isCurrentlyDucked = true;
				this.applyTargetGain(true);
				this.emit(false);
			}
			return;
		}
		if (this.isCurrentlyDucked && !this.duckReleaseTimer) this.duckReleaseTimer = setTimeout(() => {
			this.duckReleaseTimer = null;
			this.isCurrentlyDucked = false;
			this.applyTargetGain(true);
			this.emit(false);
		}, VOICE_DUCK_RELEASE_MS);
	}
	getCurrentPositionSec() {
		if (this.audioEl && Number.isFinite(this.audioEl.currentTime)) return this.audioEl.currentTime;
		return this.computeExpectedSyncSec();
	}
	/**
	* Real-time live energy tap (0..1) for PartyAudioVisualizer.
	* Zero allocations on the 60fps animation loop.
	*/
	getMusicEnergy() {
		if (!this.audioEl || this.audioEl.paused || !this.speakerOn || this.localMuted) return 0;
		if (this.webAudioConnected && this.analyserNode && this.freqBuf && this.audioCtx?.state === "running") {
			this.analyserNode.getByteFrequencyData(this.freqBuf);
			const bins = Math.min(24, this.freqBuf.length);
			let sum = 0;
			for (let i = 0; i < bins; i++) sum += this.freqBuf[i];
			const avg = sum / Math.max(1, bins) / 255;
			return Math.min(1, avg * 1.45);
		}
		const t = Date.now() * .006;
		const pulse = .55 + .35 * Math.sin(t) + .1 * Math.cos(t * 2.3);
		return Math.min(.85, Math.max(.18, this.computeTargetGain() * pulse * 1.1));
	}
	getSnapshot() {
		const el = this.audioEl;
		const isPlaying = Boolean(el && !el.paused && !el.ended);
		const active = this.previewTrack || this.activeTrack;
		const rawDuration = el && Number.isFinite(el.duration) && el.duration > 0 ? el.duration : active?.durationSec || 0;
		return {
			isPlaying,
			isLoading: this.isLoading,
			isAutoplayBlocked: this.isAutoplayBlocked,
			isPreviewMode: Boolean(this.previewTrack),
			previewTrackId: this.previewTrack?.id || null,
			currentTimeSec: el && Number.isFinite(el.currentTime) ? el.currentTime : 0,
			durationSec: rawDuration,
			localVolume: this.localVolume,
			localMuted: this.localMuted,
			voiceDuckingEnabled: this.voiceDuckingEnabled,
			isCurrentlyDucked: this.isCurrentlyDucked && this.voiceDuckingEnabled,
			errorMessage: this.errorMessage
		};
	}
	subscribe(listener) {
		this.listeners.add(listener);
		listener(this.getSnapshot());
		return () => {
			this.listeners.delete(listener);
		};
	}
	onTrackEnded(listener) {
		this.trackEndedListeners.add(listener);
		return () => {
			this.trackEndedListeners.delete(listener);
		};
	}
	emit(force) {
		const now = Date.now();
		if (!force && now - this.lastEmitMs < 240) return;
		this.lastEmitMs = now;
		const snap = this.getSnapshot();
		this.listeners.forEach((cb) => {
			try {
				cb(snap);
			} catch {}
		});
	}
};
var partyMusicPlayer = new PartyMusicPlayer();
// src/components/party/PartyMusicPlayerModal.tsx
var ONLINE_MUSIC_CATEGORIES = [
	{
		id: "all",
		label: "Trending"
	},
	{
		id: "urdu",
		label: "Urdu"
	},
	{
		id: "bollywood",
		label: "Bollywood"
	},
	{
		id: "punjabi",
		label: "Punjabi"
	},
	{
		id: "lofi",
		label: "Lo-Fi"
	},
	{
		id: "pop",
		label: "Pop"
	}
];
var PartyMusicPlayerModal = ({ isOpen, onClose, canControlRoomMusic, isRoomMusicPlaying, currentTrack, musicQueue, musicLoop, musicUpdatedBy, isSpeakerOn, onPlayTrackForRoom, onToggleRoomPlayPause, onStopRoomMusic, onSkipPrev, onSkipNext, onToggleLoop, onAddToQueue, onRemoveFromQueue, onRequestTrack }) => {
	const [activeTab, setActiveTab] = (0, import_react.useState)("gallery");
	const [localTracks, setLocalTracks] = (0, import_react.useState)([]);
	const [isImporting, setIsImporting] = (0, import_react.useState)(false);
	const [feedback, setFeedback] = (0, import_react.useState)(null);
	const [playback, setPlayback] = (0, import_react.useState)(() => partyMusicPlayer.getSnapshot());
	const [onlineQuery, setOnlineQuery] = (0, import_react.useState)("");
	const [onlineCategory, setOnlineCategory] = (0, import_react.useState)("all");
	const [onlineTracks, setOnlineTracks] = (0, import_react.useState)([]);
	const [isSearchingOnline, setIsSearchingOnline] = (0, import_react.useState)(false);
	const [onlineError, setOnlineError] = (0, import_react.useState)(null);
	const onlineSearchTimerRef = (0, import_react.useRef)(null);
	const onlineRequestSeqRef = (0, import_react.useRef)(0);
	const fileInputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		let active = true;
		loadSavedGalleryAudioTracks().then((tracks) => {
			if (active) setLocalTracks(tracks);
		});
		const unsub = partyMusicPlayer.subscribe(setPlayback);
		return () => {
			active = false;
			unsub();
			partyMusicPlayer.stopPreview();
			if (onlineSearchTimerRef.current !== null) window.clearTimeout(onlineSearchTimerRef.current);
			onlineRequestSeqRef.current += 1;
		};
	}, [isOpen]);
	(0, import_react.useEffect)(() => {
		if (!isOpen || activeTab !== "online") return;
		if (onlineQuery.trim()) return;
		let cancelled = false;
		const reqSeq = ++onlineRequestSeqRef.current;
		setIsSearchingOnline(true);
		setOnlineError(null);
		fetchTrendingPartyMusic(onlineCategory, 18).then((tracks) => {
			if (!cancelled && reqSeq === onlineRequestSeqRef.current) setOnlineTracks(tracks);
		}).catch(() => {
			if (!cancelled && reqSeq === onlineRequestSeqRef.current) setOnlineError("Could not load online tracks right now. Try searching by name.");
		}).finally(() => {
			if (!cancelled && reqSeq === onlineRequestSeqRef.current) setIsSearchingOnline(false);
		});
		return () => {
			cancelled = true;
		};
	}, [
		isOpen,
		activeTab,
		onlineCategory,
		onlineQuery
	]);
	if (!isOpen) return null;
	const showNotice = (msg) => {
		setFeedback(msg);
		setTimeout(() => setFeedback(null), 2800);
	};
	const runOnlineSearch = async (queryText) => {
		const trimmed = queryText.trim();
		const reqSeq = ++onlineRequestSeqRef.current;
		if (!trimmed) {
			setOnlineError(null);
			return;
		}
		setIsSearchingOnline(true);
		setOnlineError(null);
		try {
			const results = await searchPartyMusic(trimmed, "all", 20);
			if (reqSeq !== onlineRequestSeqRef.current) return;
			setOnlineTracks(results);
			if (results.length === 0) setOnlineError(`No songs found for "${trimmed}". Try another title or artist.`);
		} catch {
			if (reqSeq === onlineRequestSeqRef.current) setOnlineError("Music search unavailable right now. Please try again.");
		} finally {
			if (reqSeq === onlineRequestSeqRef.current) setIsSearchingOnline(false);
		}
	};
	const handleOnlineQueryChange = (value) => {
		setOnlineQuery(value);
		if (onlineSearchTimerRef.current !== null) window.clearTimeout(onlineSearchTimerRef.current);
		if (!value.trim()) return;
		onlineSearchTimerRef.current = window.setTimeout(() => {
			runOnlineSearch(value);
		}, 380);
	};
	const handlePickAudioFiles = async (e) => {
		const selectedFiles = Array.from(e.target.files || []);
		e.target.value = "";
		if (selectedFiles.length === 0) return;
		setIsImporting(true);
		try {
			const { added, skippedNames } = await addGalleryAudioFilesDetailed(selectedFiles);
			if (added.length === 0) {
				showNotice(skippedNames.length > 0 ? `Unsupported audio file: ${skippedNames[0]}` : "Please select valid audio files (MP3, M4A, WAV, OGG, AAC).");
				return;
			}
			setLocalTracks((prev) => [...added, ...prev]);
			setActiveTab("gallery");
			const skipSuffix = skippedNames.length > 0 ? ` (${skippedNames.length} unsupported skipped)` : "";
			showNotice(added.length === 1 ? `Added "${added[0].title}" from files!${skipSuffix}` : `Added ${added.length} audio files!${skipSuffix}`);
			if (canControlRoomMusic && !currentTrack) onPlayTrackForRoom(added[0]);
		} finally {
			setIsImporting(false);
		}
	};
	const handleDeleteLocalTrack = async (track) => {
		await removeSavedGalleryAudioTrack(track.id);
		setLocalTracks((prev) => prev.filter((t) => t.id !== track.id));
		if (currentTrack?.id === track.id) onStopRoomMusic();
		showNotice("Removed track from device library.");
	};
	const handlePlayTrack = (track) => {
		if (canControlRoomMusic) {
			onPlayTrackForRoom(track);
			showNotice(`Playing "${track.title}"`);
		} else if (playback.isPreviewMode && playback.previewTrackId === track.id) partyMusicPlayer.stopPreview();
		else partyMusicPlayer.startPreview(track);
	};
	const progressPct = playback.durationSec > 0 ? Math.min(100, playback.currentTimeSec / playback.durationSec * 100) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		onClick: onClose,
		className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-md max-h-[88dvh] rounded-t-3xl sm:rounded-3xl bg-gradient-to-b from-[#1A0E33] via-[#120923] to-[#0B0516] border border-[#A855F7]/35 shadow-2xl flex flex-col overflow-hidden text-white",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3.5 border-b border-white/10 flex items-center justify-between gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disc3, { className: `w-5 h-5 text-white ${isRoomMusicPlaying ? "animate-spin" : ""}` })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-black text-white truncate",
								children: "Party Music Gallery"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10.5px] text-zinc-400 truncate",
								children: "Import device songs or search music online"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close music player",
						className: "w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-200 cursor-pointer shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 bg-[#150B2B] border-b border-white/10 space-y-2.5 shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [currentTrack?.artworkUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: currentTrack.artworkUrl,
									alt: currentTrack.title,
									className: "w-11 h-11 rounded-xl object-cover border border-white/15 shrink-0"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-11 h-11 rounded-xl bg-gradient-to-br from-[#7928CA]/50 to-[#EC4899]/50 border border-white/15 flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music2, { className: "w-5 h-5 text-pink-200" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-black text-white truncate",
										children: currentTrack ? currentTrack.title : "No Track Playing"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] text-zinc-400 truncate",
										children: currentTrack ? `${currentTrack.artist}${musicUpdatedBy ? ` • by ${musicUpdatedBy}` : ""}` : "Import local music or search songs online below"
									})]
								})]
							}), canControlRoomMusic && currentTrack && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: [
									onSkipPrev && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: onSkipPrev,
										className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center text-zinc-200 cursor-pointer",
										title: "Previous track",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipBack, { className: "w-3.5 h-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: onToggleRoomPlayPause,
										className: "w-9 h-9 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white shadow cursor-pointer",
										title: isRoomMusicPlaying ? "Pause" : "Play",
										children: isRoomMusicPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 ml-0.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: onSkipNext,
										className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center text-zinc-200 cursor-pointer",
										title: "Next track",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, { className: "w-3.5 h-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: onToggleLoop,
										className: `w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${musicLoop ? "bg-emerald-500/25 text-emerald-300 border border-emerald-400/40" : "bg-white/10 text-zinc-300"}`,
										title: "Loop track",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "w-3.5 h-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: onStopRoomMusic,
										className: "w-8 h-8 rounded-full bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 flex items-center justify-center cursor-pointer",
										title: "Stop music",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "w-3.5 h-3.5" })
									})
								]
							})]
						}),
						currentTrack && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-1.5 w-full rounded-full bg-white/10 overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-gradient-to-r from-[#A855F7] to-[#EC4899] transition-all",
									style: { width: `${progressPct}%` }
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] text-zinc-400 tabular-nums",
									children: [
										formatLocalMusicDuration(playback.currentTimeSec),
										" /",
										" ",
										formatLocalMusicDuration(playback.durationSec || currentTrack.durationSec)
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 flex-1 max-w-[150px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => partyMusicPlayer.setLocalMuted(!playback.localMuted),
										className: "text-zinc-300 hover:text-white cursor-pointer",
										children: playback.localMuted || !isSpeakerOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-3.5 h-3.5 text-rose-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 text-[#C084FC]" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 0,
										max: 1,
										step: .05,
										value: playback.localVolume,
										onChange: (e) => partyMusicPlayer.setLocalVolume(Number(e.target.value)),
										className: "w-full accent-[#EC4899] cursor-pointer"
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: isImporting,
								onClick: () => fileInputRef.current?.click(),
								className: "w-full h-11 rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#A855F7] to-[#EC4899] hover:brightness-110 active:scale-[0.99] text-white text-xs font-black flex items-center justify-center gap-2 shadow-lg shadow-[#7928CA]/30 cursor-pointer disabled:opacity-60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isImporting ? "Importing Audio Files..." : "Import Music from Device / File Manager" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: fileInputRef,
								type: "file",
								accept: "audio/*,video/mp4,.mp3,.m4a,.wav,.ogg,.aac,.opus,.flac,.webm,.amr,.3gp",
								multiple: true,
								onChange: handlePickAudioFiles,
								className: "hidden"
							})]
						}),
						feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-[11px] text-emerald-200 font-semibold text-center",
							children: feedback
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 pt-3 pb-2 grid grid-cols-3 gap-1.5 shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActiveTab("gallery"),
							className: `h-9 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer ${activeTab === "gallery" ? "bg-[#2A184E] border border-[#A855F7]/50 text-white" : "bg-white/5 text-zinc-400 hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "truncate",
								children: [
									"My Files (",
									localTracks.length,
									")"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActiveTab("online"),
							className: `h-9 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer ${activeTab === "online" ? "bg-gradient-to-r from-[#7928CA]/80 to-[#EC4899]/80 border border-pink-400/50 text-white" : "bg-white/5 text-zinc-400 hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: "Search Online"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActiveTab("queue"),
							className: `h-9 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer ${activeTab === "queue" ? "bg-[#2A184E] border border-[#A855F7]/50 text-white" : "bg-white/5 text-zinc-400 hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListMusic, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "truncate",
								children: [
									"Queue (",
									musicQueue.length,
									")"
								]
							})]
						})
					]
				}),
				activeTab === "online" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 pb-2 space-y-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							runOnlineSearch(onlineQuery);
						},
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: onlineQuery,
									onChange: (e) => handleOnlineQueryChange(e.target.value),
									placeholder: "Search any song or artist by name...",
									className: "w-full h-9 pl-8 pr-8 rounded-xl bg-[#1A0F33] border border-[#A855F7]/30 text-xs text-white placeholder-zinc-400 focus:outline-none focus:border-[#EC4899]"
								}),
								onlineQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setOnlineQuery(""),
									className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: isSearchingOnline,
							className: "h-9 px-3 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold cursor-pointer shrink-0 disabled:opacity-60",
							children: "Search"
						})]
					}), !onlineQuery.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none",
						children: ONLINE_MUSIC_CATEGORIES.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setOnlineCategory(cat.id),
							className: `px-2.5 py-1 rounded-lg text-[10.5px] font-bold shrink-0 cursor-pointer transition-colors ${onlineCategory === cat.id ? "bg-[#EC4899] text-white" : "bg-white/5 text-zinc-300 hover:bg-white/10"}`,
							children: cat.label
						}, cat.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto px-4 pb-5 space-y-2",
					children: activeTab === "gallery" ? localTracks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-10 px-4 rounded-2xl bg-white/[0.03] border border-dashed border-white/15 text-center space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "w-9 h-9 text-[#C084FC] mx-auto" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-white",
								children: "No Device Music Added Yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400 leading-relaxed",
								children: "Tap \"Import Music from Device / File Manager\" above to select MP3, M4A, or WAV songs from your phone, or switch to Search Online."
							})
						]
					}) : localTracks.map((track) => {
						const isCurrent = currentTrack?.id === track.id;
						const isPreviewing = playback.previewTrackId === track.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `p-2.5 rounded-2xl border flex items-center justify-between gap-2 transition-colors ${isCurrent ? "bg-[#2A164F] border-[#EC4899]/60" : "bg-[#150D29] border-white/10 hover:border-[#A855F7]/40"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handlePlayTrack(track),
								className: "flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${isCurrent || isPreviewing ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white" : "bg-white/10 text-[#C084FC]"}`,
									children: isCurrent && isRoomMusicPlaying || isPreviewing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 ml-0.5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold text-white truncate",
										children: track.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10px] text-zinc-400 truncate",
										children: [
											track.artist,
											" • ",
											formatLocalMusicDuration(track.durationSec)
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 shrink-0",
								children: [canControlRoomMusic && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										onAddToQueue(track);
										showNotice(`Queued "${track.title}"`);
									},
									className: "w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-200 cursor-pointer",
									title: "Add to queue",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleDeleteLocalTrack(track),
									className: "w-8 h-8 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 flex items-center justify-center text-rose-300 cursor-pointer",
									title: "Remove from device library",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
								})]
							})]
						}, track.id);
					}) : activeTab === "online" ? isSearchingOnline ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-12 flex flex-col items-center justify-center gap-2 text-zinc-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-6 h-6 text-[#EC4899] animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-semibold",
							children: "Searching songs..."
						})]
					}) : onlineError && onlineTracks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-10 px-4 rounded-2xl bg-white/[0.03] border border-white/10 text-center space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-8 h-8 text-zinc-500 mx-auto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-300",
							children: onlineError
						})]
					}) : onlineTracks.map((track) => {
						const isCurrent = currentTrack?.id === track.id;
						const isPreviewing = playback.previewTrackId === track.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `p-2.5 rounded-2xl border flex items-center justify-between gap-2 transition-colors ${isCurrent ? "bg-[#2A164F] border-[#EC4899]/60" : "bg-[#150D29] border-white/10 hover:border-[#A855F7]/40"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handlePlayTrack(track),
								className: "flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative w-10 h-10 rounded-xl overflow-hidden bg-white/10 shrink-0 flex items-center justify-center",
									children: [track.artworkUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: track.artworkUrl,
										alt: track.title,
										className: "w-full h-full object-cover"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music2, { className: "w-4 h-4 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-0 bg-black/35 flex items-center justify-center",
										children: isCurrent && isRoomMusicPlaying || isPreviewing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-4 h-4 text-white" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 text-white ml-0.5" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold text-white truncate",
										children: track.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10px] text-zinc-400 truncate",
										children: [
											track.artist,
											" • ",
											formatLocalMusicDuration(track.durationSec)
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1 shrink-0",
								children: canControlRoomMusic ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										onAddToQueue(track);
										showNotice(`Queued "${track.title}"`);
									},
									className: "w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-200 cursor-pointer",
									title: "Add to queue",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" })
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										onRequestTrack(track);
										showNotice(`Requested "${track.title}"`);
									},
									className: "px-2.5 h-8 rounded-xl bg-[#7928CA]/40 hover:bg-[#7928CA]/65 border border-[#A855F7]/40 text-[10px] font-bold text-white flex items-center gap-1 cursor-pointer",
									title: "Request song for room",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Request" })]
								})
							})]
						}, track.id);
					}) : musicQueue.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-10 px-4 rounded-2xl bg-white/[0.03] border border-white/10 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold text-zinc-300",
							children: "Music Queue is Empty"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500 mt-1",
							children: "Tap the + icon on any local or online track to queue it next."
						})]
					}) : musicQueue.map((track, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-2.5 rounded-2xl bg-[#150D29] border border-white/10 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] font-black text-zinc-400 w-5 text-center",
								children: ["#", idx + 1]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-bold text-white truncate",
									children: track.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[10px] text-zinc-400 truncate",
									children: [
										track.artist,
										" • ",
										formatLocalMusicDuration(track.durationSec)
									]
								})]
							})]
						}), canControlRoomMusic && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onRemoveFromQueue(track.id, idx),
							className: "w-8 h-8 rounded-xl bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 flex items-center justify-center cursor-pointer shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
						})]
					}, `${track.id}_${idx}`))
				})
			]
		})
	});
};
// src/hooks/usePartyAudioAnalyser.ts
/**
* Real-time Web Audio API `AnalyserNode` hook for Party Rooms.
*
* - Taps every active local & remote Agora WebRTC `MediaStreamTrack` read-only into
*   a summing `GainNode` -> `AnalyserNode` (NEVER connected to `ctx.destination`, so
*   there is zero echo, zero feedback, and zero disruption to Agora Party Voice).
* - Exposes a zero-allocation `sampleSpectrum(outBars)` reader intended for 60fps
*   `requestAnimationFrame` canvas rendering with zero React state re-renders.
* - On Native Android Capacitor (where Agora audio runs natively outside WebRTC
*   browser tracks), gracefully blends real native Agora speaker volume telemetry
*   when `AnalyserNode` bins are zero.
*/
function usePartyAudioAnalyser({ roomId, isSpeakerOn, remoteStreams = [], fftSize = 128 }) {
	const ctxRef = (0, import_react.useRef)(null);
	const mixerGainRef = (0, import_react.useRef)(null);
	const analyserRef = (0, import_react.useRef)(null);
	const freqBufferRef = (0, import_react.useRef)(null);
	const connectedSourcesRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const smoothedBarsRef = (0, import_react.useRef)(null);
	const roomIdRef = (0, import_react.useRef)(roomId);
	roomIdRef.current = roomId;
	const isSpeakerOnRef = (0, import_react.useRef)(isSpeakerOn);
	isSpeakerOnRef.current = isSpeakerOn;
	const remoteStreamsRef = (0, import_react.useRef)(remoteStreams);
	remoteStreamsRef.current = remoteStreams;
	const ensureAnalyserGraph = (0, import_react.useCallback)(() => {
		if (typeof window === "undefined") return null;
		try {
			if (!ctxRef.current) {
				const AudioCtx = window.AudioContext || window.webkitAudioContext;
				if (!AudioCtx) return null;
				ctxRef.current = new AudioCtx();
			}
			const ctx = ctxRef.current;
			if (!mixerGainRef.current || !analyserRef.current) {
				const mixer = ctx.createGain();
				mixer.gain.setValueAtTime(1, ctx.currentTime);
				const analyser = ctx.createAnalyser();
				analyser.fftSize = fftSize;
				analyser.minDecibels = -86;
				analyser.maxDecibels = -16;
				analyser.smoothingTimeConstant = .76;
				mixer.connect(analyser);
				mixerGainRef.current = mixer;
				analyserRef.current = analyser;
				freqBufferRef.current = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
			}
			return analyserRef.current;
		} catch {
			return null;
		}
	}, [fftSize]);
	const disconnectAllSources = (0, import_react.useCallback)(() => {
		connectedSourcesRef.current.forEach((entry) => {
			try {
				entry.track.removeEventListener("ended", entry.onEnded);
				entry.source.disconnect();
			} catch {}
		});
		connectedSourcesRef.current.clear();
	}, []);
	const syncActiveStreamTracks = (0, import_react.useCallback)(() => {
		const activeRoomId = roomIdRef.current;
		if (!activeRoomId) {
			disconnectAllSources();
			return;
		}
		const desiredTracks = /* @__PURE__ */ new Map();
		const agoraTracks = agoraPartyEngine.getVisualizerAudioTracks(activeRoomId);
		for (const item of agoraTracks) if (item.track && item.track.readyState === "live") desiredTracks.set(item.id, item.track);
		if (isSpeakerOnRef.current && remoteStreamsRef.current.length > 0) for (const rs of remoteStreamsRef.current) {
			if (!rs?.stream) continue;
			for (const t of rs.stream.getAudioTracks()) if (t && t.readyState === "live") desiredTracks.set(`stream:${rs.peerId}:${t.id}`, t);
		}
		connectedSourcesRef.current.forEach((entry, key) => {
			const nextTrack = desiredTracks.get(key);
			if (!nextTrack || nextTrack !== entry.track || entry.track.readyState !== "live") {
				try {
					entry.track.removeEventListener("ended", entry.onEnded);
					entry.source.disconnect();
				} catch {}
				connectedSourcesRef.current.delete(key);
			}
		});
		if (desiredTracks.size === 0) return;
		const analyser = ensureAnalyserGraph();
		const ctx = ctxRef.current;
		const mixer = mixerGainRef.current;
		if (!analyser || !ctx || !mixer) return;
		if (ctx.state === "suspended") ctx.resume().catch(() => {});
		desiredTracks.forEach((track, key) => {
			if (connectedSourcesRef.current.has(key)) return;
			try {
				const singleTrackStream = new MediaStream([track]);
				const source = ctx.createMediaStreamSource(singleTrackStream);
				source.connect(mixer);
				const onEnded = () => {
					const current = connectedSourcesRef.current.get(key);
					if (current) {
						try {
							current.source.disconnect();
						} catch {}
						connectedSourcesRef.current.delete(key);
					}
				};
				track.addEventListener("ended", onEnded, { once: true });
				connectedSourcesRef.current.set(key, {
					track,
					source,
					onEnded
				});
			} catch {}
		});
	}, [disconnectAllSources, ensureAnalyserGraph]);
	(0, import_react.useEffect)(() => {
		if (!roomId) {
			disconnectAllSources();
			return;
		}
		ensureAnalyserGraph();
		syncActiveStreamTracks();
		const unsubscribeTracks = agoraPartyEngine.subscribeAudioTracks(() => {
			syncActiveStreamTracks();
		});
		const handleResumeGesture = () => {
			const ctx = ctxRef.current;
			if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
			syncActiveStreamTracks();
		};
		const handleVisibility = () => {
			if (document.visibilityState === "visible") handleResumeGesture();
		};
		window.addEventListener("pointerdown", handleResumeGesture, {
			capture: true,
			passive: true
		});
		window.addEventListener("touchstart", handleResumeGesture, {
			capture: true,
			passive: true
		});
		window.addEventListener("click", handleResumeGesture, {
			capture: true,
			passive: true
		});
		document.addEventListener("visibilitychange", handleVisibility);
		const syncTimer = window.setInterval(syncActiveStreamTracks, 2500);
		return () => {
			unsubscribeTracks();
			window.clearInterval(syncTimer);
			window.removeEventListener("pointerdown", handleResumeGesture, { capture: true });
			window.removeEventListener("touchstart", handleResumeGesture, { capture: true });
			window.removeEventListener("click", handleResumeGesture, { capture: true });
			document.removeEventListener("visibilitychange", handleVisibility);
			disconnectAllSources();
		};
	}, [
		roomId,
		ensureAnalyserGraph,
		syncActiveStreamTracks,
		disconnectAllSources
	]);
	(0, import_react.useEffect)(() => {
		if (!roomId) return;
		syncActiveStreamTracks();
	}, [
		roomId,
		isSpeakerOn,
		remoteStreams,
		syncActiveStreamTracks
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			disconnectAllSources();
			try {
				mixerGainRef.current?.disconnect();
				analyserRef.current?.disconnect();
			} catch {}
			if (ctxRef.current && ctxRef.current.state !== "closed") ctxRef.current.close().catch(() => {});
			ctxRef.current = null;
			mixerGainRef.current = null;
			analyserRef.current = null;
			freqBufferRef.current = null;
		};
	}, [disconnectAllSources]);
	return { sampleSpectrum: (0, import_react.useCallback)((outBars, nowMs, opts) => {
		const barCount = outBars.length;
		if (!smoothedBarsRef.current || smoothedBarsRef.current.length !== barCount) smoothedBarsRef.current = new Float32Array(barCount);
		const smoothed = smoothedBarsRef.current;
		const analyser = analyserRef.current;
		const freqBuf = freqBufferRef.current;
		const ctx = ctxRef.current;
		const activeRoomId = roomIdRef.current;
		let fftHasEnergy = false;
		let rawSum = 0;
		if (analyser && freqBuf && ctx && ctx.state === "running" && connectedSourcesRef.current.size > 0) {
			analyser.getByteFrequencyData(freqBuf);
			const usableBins = Math.max(8, Math.floor(freqBuf.length * .78));
			for (let i = 0; i < barCount; i++) {
				const t0 = i / barCount;
				const t1 = (i + 1) / barCount;
				const startBin = Math.min(usableBins - 1, Math.floor(Math.pow(t0, 1.38) * usableBins));
				const endBin = Math.max(startBin + 1, Math.min(usableBins, Math.ceil(Math.pow(t1, 1.38) * usableBins)));
				let peakBin = 0;
				let avgBin = 0;
				for (let b = startBin; b < endBin; b++) {
					const val = freqBuf[b];
					avgBin += val;
					if (val > peakBin) peakBin = val;
				}
				avgBin /= Math.max(1, endBin - startBin);
				const normalized = Math.min(1, (peakBin * .62 + avgBin * .38) / 255 * 1.18);
				if (normalized > .025) fftHasEnergy = true;
				rawSum += normalized;
				const prev = smoothed[i];
				const alpha = normalized > prev ? .58 : .2;
				smoothed[i] = prev + (normalized - prev) * alpha;
				outBars[i] = smoothed[i];
			}
		}
		const snapshot = activeRoomId ? agoraPartyEngine.getAudioEnergySnapshot(activeRoomId) : {
			peakVolume: 0,
			activeSpeakers: 0,
			speakerLevels: []
		};
		if (!fftHasEnergy) {
			const tSec = nowMs * .001;
			const nativeEnergy = snapshot.peakVolume;
			const musicEnergy = isSpeakerOnRef.current ? partyMusicPlayer.getMusicEnergy() : 0;
			const hasNativeVoice = nativeEnergy > .02;
			const hasLiveMusic = musicEnergy > .04;
			const ambientMusicFloor = hasLiveMusic ? Math.min(.42, .08 + musicEnergy * .45) : opts?.isMusicPlaying && isSpeakerOnRef.current ? .09 : .035;
			for (let i = 0; i < barCount; i++) {
				const normIdx = i / Math.max(1, barCount - 1);
				let target = ambientMusicFloor;
				if (hasNativeVoice) {
					const formantBell = Math.exp(-Math.pow((normIdx - .22) / .28, 2)) * .92 + Math.exp(-Math.pow((normIdx - .58) / .22, 2)) * .56;
					const harmonicWave = .68 + .22 * Math.sin(tSec * (7.2 + i % 5 * 1.4) + i * .85) + .1 * Math.cos(tSec * 11.5 - i * 1.3);
					const speakerBoost = snapshot.speakerLevels[i % Math.max(1, snapshot.speakerLevels.length)] ?? nativeEnergy;
					target = Math.min(1, Math.max(ambientMusicFloor, speakerBoost * formantBell * harmonicWave * 1.25));
				} else if (hasLiveMusic) {
					const bassBias = 1.15 - normIdx * .48;
					const rhythmicWave = .62 + .26 * Math.sin(tSec * (5.2 + i % 4 * 1.1) + i * .7) + .12 * Math.cos(tSec * 9.4 - i * 1.05);
					target = Math.min(.85, Math.max(.05, musicEnergy * bassBias * rhythmicWave * 1.35));
				} else target = ambientMusicFloor * (.45 + .55 * (.55 + .45 * Math.sin(tSec * 1.85 + normIdx * Math.PI * 2.2))) * (1 - normIdx * .35);
				const prev = smoothed[i];
				const alpha = target > prev ? .42 : .16;
				smoothed[i] = prev + (target - prev) * alpha;
				outBars[i] = smoothed[i];
				rawSum += outBars[i];
			}
		}
		const bassEnd = Math.max(1, Math.floor(barCount * .28));
		const midEnd = Math.max(bassEnd + 1, Math.floor(barCount * .68));
		let bassAcc = 0;
		let midAcc = 0;
		let trebleAcc = 0;
		for (let i = 0; i < barCount; i++) {
			const v = outBars[i];
			if (i < bassEnd) bassAcc += v;
			else if (i < midEnd) midAcc += v;
			else trebleAcc += v;
		}
		const bass = bassAcc / bassEnd;
		const mid = midAcc / Math.max(1, midEnd - bassEnd);
		const treble = trebleAcc / Math.max(1, barCount - midEnd);
		return {
			energy: Math.min(1, (bass * .42 + mid * .43 + treble * .15) * 1.15),
			bass,
			mid,
			treble,
			hasLiveSignal: fftHasEnergy || snapshot.peakVolume > .02,
			activeSpeakers: Math.max(snapshot.activeSpeakers, fftHasEnergy ? 1 : 0)
		};
	}, []) };
}
// src/components/party/PartyAudioVisualizer.tsx
var VISUALIZER_THEME_PALETTES = {
	royal_gold_diya: {
		barBottom: "rgba(180, 83, 9, 0.72)",
		barMid: "rgba(245, 158, 11, 0.92)",
		barTop: "rgba(254, 240, 138, 0.98)",
		peakCap: "#FB7185",
		crestStroke: "rgba(254, 240, 138, 0.48)",
		haloInner: "rgba(251, 191, 36, 0.28)",
		haloOuter: "rgba(245, 158, 11, 0)",
		baseline: "rgba(253, 224, 71, 0.26)"
	},
	royal_purple_lotus: {
		barBottom: "rgba(126, 34, 206, 0.72)",
		barMid: "rgba(192, 132, 252, 0.92)",
		barTop: "rgba(245, 208, 254, 0.98)",
		peakCap: "#F472B6",
		crestStroke: "rgba(240, 171, 252, 0.48)",
		haloInner: "rgba(217, 70, 239, 0.28)",
		haloOuter: "rgba(147, 51, 234, 0)",
		baseline: "rgba(232, 121, 249, 0.26)"
	},
	diamond_ice_blue: {
		barBottom: "rgba(2, 132, 199, 0.72)",
		barMid: "rgba(56, 189, 248, 0.92)",
		barTop: "rgba(224, 242, 254, 0.98)",
		peakCap: "#FFFFFF",
		crestStroke: "rgba(186, 230, 253, 0.52)",
		haloInner: "rgba(56, 189, 248, 0.30)",
		haloOuter: "rgba(14, 165, 233, 0)",
		baseline: "rgba(125, 211, 252, 0.28)"
	}
};
var HALF_BAR_COUNT = 16;
/**
* Real-Time Party Room Frequency Visualizer.
*
* Renders a zero-clutter, edge-feathered 60fps Canvas spectrum driven by the Web Audio API
* `AnalyserNode` (`usePartyAudioAnalyser`). Automatically harmonizes its palette, peak glints,
* and stage aura with the active Party Seat Theme (`Royal Gold Diya`, `Royal Purple Lotus`,
* `Diamond Ice Blue`) and publishes smoothed `--party-audio-energy` CSS variables to the stage
* so all seat frames animate in exact rhythmic sync with active stream audio.
*/
var PartyAudioVisualizer = import_react.memo(({ roomId, theme, isSpeakerOn, isMusicPlaying = false, remoteStreams = [], stageContainerRef, compact = false }) => {
	const canvasRef = (0, import_react.useRef)(null);
	const themeRef = (0, import_react.useRef)(theme);
	themeRef.current = theme;
	const isMusicPlayingRef = (0, import_react.useRef)(isMusicPlaying);
	isMusicPlayingRef.current = isMusicPlaying;
	const { sampleSpectrum } = usePartyAudioAnalyser({
		roomId,
		isSpeakerOn,
		remoteStreams,
		fftSize: 128
	});
	(0, import_react.useEffect)(() => {
		if (!roomId) return;
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx2d = canvas.getContext("2d");
		if (!ctx2d) return;
		const reducedMotionQuery = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
		const bandValues = new Float32Array(HALF_BAR_COUNT);
		const peakHold = new Float32Array(HALF_BAR_COUNT);
		const peakVel = new Float32Array(HALF_BAR_COUNT);
		let rafId = 0;
		let widthCss = 0;
		let heightCss = 0;
		let dpr = 1;
		let smoothedEnergy = 0;
		let smoothedBass = 0;
		let lastReducedDrawAt = 0;
		const syncCanvasSize = () => {
			const rect = canvas.getBoundingClientRect();
			widthCss = Math.max(120, Math.round(rect.width));
			heightCss = Math.max(20, Math.round(rect.height));
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			const targetW = Math.round(widthCss * dpr);
			const targetH = Math.round(heightCss * dpr);
			if (canvas.width !== targetW || canvas.height !== targetH) {
				canvas.width = targetW;
				canvas.height = targetH;
			}
		};
		syncCanvasSize();
		const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncCanvasSize) : null;
		resizeObserver?.observe(canvas);
		const drawFrame = (nowMs) => {
			rafId = window.requestAnimationFrame(drawFrame);
			if (document.hidden || widthCss <= 0 || heightCss <= 0) return;
			const isReducedMotion = Boolean(reducedMotionQuery?.matches);
			const minInterval = isReducedMotion ? 180 : 40;
			if (nowMs - lastReducedDrawAt < minInterval) return;
			lastReducedDrawAt = nowMs;
			const frame = sampleSpectrum(bandValues, nowMs, { isMusicPlaying: isMusicPlayingRef.current });
			const energyLerp = frame.energy > smoothedEnergy ? .32 : .14;
			smoothedEnergy += (frame.energy - smoothedEnergy) * energyLerp;
			smoothedBass += (frame.bass - smoothedBass) * .25;
			const palette = VISUALIZER_THEME_PALETTES[themeRef.current];
			ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx2d.clearRect(0, 0, widthCss, heightCss);
			const midX = widthCss * .5;
			const baselineY = heightCss - 3;
			const maxBarHeight = Math.max(8, heightCss - 7);
			const glowRadius = Math.max(48, widthCss * (.28 + smoothedBass * .16));
			const halo = ctx2d.createRadialGradient(midX, baselineY, 2, midX, baselineY, glowRadius);
			halo.addColorStop(0, palette.haloInner);
			halo.addColorStop(1, palette.haloOuter);
			ctx2d.save();
			ctx2d.globalAlpha = Math.min(1, .35 + smoothedEnergy * .85);
			ctx2d.fillStyle = halo;
			ctx2d.fillRect(0, 0, widthCss, heightCss);
			ctx2d.restore();
			const baseGrad = ctx2d.createLinearGradient(0, baselineY, widthCss, baselineY);
			baseGrad.addColorStop(0, "rgba(255,255,255,0)");
			baseGrad.addColorStop(.2, palette.baseline);
			baseGrad.addColorStop(.5, palette.barTop);
			baseGrad.addColorStop(.8, palette.baseline);
			baseGrad.addColorStop(1, "rgba(255,255,255,0)");
			ctx2d.fillStyle = baseGrad;
			ctx2d.globalAlpha = .45 + smoothedEnergy * .45;
			ctx2d.fillRect(0, baselineY, widthCss, 1);
			ctx2d.globalAlpha = 1;
			const step = widthCss * .92 / 32;
			const barW = Math.max(2.2, Math.min(4.6, step * .56));
			const barRadius = barW * .5;
			const barGrad = ctx2d.createLinearGradient(0, baselineY, 0, baselineY - maxBarHeight);
			barGrad.addColorStop(0, palette.barBottom);
			barGrad.addColorStop(.58, palette.barMid);
			barGrad.addColorStop(1, palette.barTop);
			const crestPointsLeft = [];
			const crestPointsRight = [];
			for (let i = 0; i < HALF_BAR_COUNT; i++) {
				const edgeTaper = 1 - Math.pow(i / HALF_BAR_COUNT, 1.8) * .32;
				const amp = Math.min(1, bandValues[i] * edgeTaper);
				const barH = Math.max(2.2, amp * maxBarHeight);
				if (barH >= peakHold[i]) {
					peakHold[i] = barH;
					peakVel[i] = 0;
				} else {
					peakVel[i] += .085;
					peakHold[i] = Math.max(barH, peakHold[i] - peakVel[i]);
				}
				const offsetFromCenter = (i + .5) * step;
				const xRight = midX + offsetFromCenter - barW * .5;
				const xLeft = midX - offsetFromCenter - barW * .5;
				const topY = baselineY - barH;
				crestPointsRight.push({
					x: midX + offsetFromCenter,
					y: topY - 1.2
				});
				crestPointsLeft.push({
					x: midX - offsetFromCenter,
					y: topY - 1.2
				});
				ctx2d.fillStyle = barGrad;
				ctx2d.beginPath();
				if (typeof ctx2d.roundRect === "function") {
					ctx2d.roundRect(xRight, topY, barW, barH, [
						barRadius,
						barRadius,
						1,
						1
					]);
					ctx2d.roundRect(xLeft, topY, barW, barH, [
						barRadius,
						barRadius,
						1,
						1
					]);
				} else {
					const r = Math.min(barRadius, barH * .5);
					for (const x of [xRight, xLeft]) {
						ctx2d.moveTo(x, topY + barH);
						ctx2d.lineTo(x, topY + r);
						ctx2d.quadraticCurveTo(x, topY, x + r, topY);
						ctx2d.lineTo(x + barW - r, topY);
						ctx2d.quadraticCurveTo(x + barW, topY, x + barW, topY + r);
						ctx2d.lineTo(x + barW, topY + barH);
						ctx2d.closePath();
					}
				}
				ctx2d.fill();
				if (peakHold[i] > 4.5 && !isReducedMotion) {
					const peakY = Math.max(1.5, baselineY - peakHold[i] - 2.2);
					ctx2d.fillStyle = palette.peakCap;
					ctx2d.globalAlpha = Math.min(.95, .3 + amp * .7);
					ctx2d.beginPath();
					ctx2d.arc(midX + offsetFromCenter, peakY, Math.min(1.6, barW * .38), 0, Math.PI * 2);
					ctx2d.arc(midX - offsetFromCenter, peakY, Math.min(1.6, barW * .38), 0, Math.PI * 2);
					ctx2d.fill();
					ctx2d.globalAlpha = 1;
				}
			}
			if (!isReducedMotion && crestPointsLeft.length > 1) {
				const orderedPoints = [...crestPointsLeft.reverse(), ...crestPointsRight];
				ctx2d.save();
				ctx2d.strokeStyle = palette.crestStroke;
				ctx2d.lineWidth = 1.1;
				ctx2d.lineJoin = "round";
				ctx2d.lineCap = "round";
				ctx2d.beginPath();
				ctx2d.moveTo(orderedPoints[0].x, orderedPoints[0].y);
				for (let p = 1; p < orderedPoints.length - 1; p++) {
					const xc = (orderedPoints[p].x + orderedPoints[p + 1].x) * .5;
					const yc = (orderedPoints[p].y + orderedPoints[p + 1].y) * .5;
					ctx2d.quadraticCurveTo(orderedPoints[p].x, orderedPoints[p].y, xc, yc);
				}
				const lastPt = orderedPoints[orderedPoints.length - 1];
				ctx2d.lineTo(lastPt.x, lastPt.y);
				ctx2d.stroke();
				ctx2d.restore();
			}
		};
		rafId = window.requestAnimationFrame(drawFrame);
		return () => {
			window.cancelAnimationFrame(rafId);
			resizeObserver?.disconnect();
			if (stageContainerRef?.current) {
				stageContainerRef.current.style.setProperty("--party-audio-energy", "0");
				stageContainerRef.current.style.setProperty("--party-audio-bass", "0");
			}
		};
	}, [
		roomId,
		sampleSpectrum,
		stageContainerRef
	]);
	if (!roomId) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-hidden": "true",
		className: `relative w-full max-w-sm mx-auto pointer-events-none select-none shrink-0 overflow-hidden ${compact ? "h-5 my-0.5" : "h-7 mt-1 mb-0.5"}`,
		style: {
			WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
			maskImage: "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)"
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
			ref: canvasRef,
			className: "w-full h-full block"
		})
	});
});
PartyAudioVisualizer.displayName = "PartyAudioVisualizer";
// src/components/party/SharePartyModal.tsx
var SharePartyModal = ({ isOpen, room, activeViewers, onClose, onToast }) => {
	const { currentUser, conversations, sendMessage } = useApp();
	const [copiedLink, setCopiedLink] = (0, import_react.useState)(false);
	const [sentConvIds, setSentConvIds] = (0, import_react.useState)([]);
	const [isSharingNative, setIsSharingNative] = (0, import_react.useState)(false);
	const sharePayload = (0, import_react.useMemo)(() => {
		if (!room) return null;
		return buildPartyRoomDeepLink(room, {
			displayName: currentUser.displayName,
			username: currentUser.username
		});
	}, [
		room,
		currentUser.displayName,
		currentUser.username
	]);
	const socialUrls = (0, import_react.useMemo)(() => {
		if (!sharePayload) return null;
		return buildSocialShareUrls(sharePayload);
	}, [sharePayload]);
	const nativeShareAvailable = (0, import_react.useMemo)(() => isNativeShareSupported(), []);
	if (!isOpen || !room || !sharePayload || !socialUrls) return null;
	const notify = (msg) => {
		if (onToast) onToast(msg);
	};
	const handleCopyDeepLink = async () => {
		await copyToClipboard(sharePayload.webUrl);
		setCopiedLink(true);
		notify("Party invite link copied!");
		window.setTimeout(() => setCopiedLink(false), 2200);
	};
	const handleNativeShare = async () => {
		if (isSharingNative) return;
		setIsSharingNative(true);
		try {
			const result = await triggerNativePartyShare(sharePayload);
			if (result === "shared") {
				notify("Party invitation shared!");
				onClose();
			} else if (result === "unsupported") await handleCopyDeepLink();
		} finally {
			setIsSharingNative(false);
		}
	};
	const handleInviteInAppFriend = (convId, friendName) => {
		if (sentConvIds.includes(convId)) return;
		sendMessage(convId, `🎙️ Join my live Party Room "${sharePayload.roomTitle}" on Alpha Mate!\n${sharePayload.webUrl}`);
		setSentConvIds((prev) => [...prev, convId]);
		notify(`Invited ${friendName} in chat!`);
	};
	const roomCover = getHdImageUrl(room.coverImageUrl || room.host?.avatar, DEFAULT_AVATAR_URL);
	const externalChannels = [
		{
			id: "whatsapp",
			label: "WhatsApp",
			href: socialUrls.whatsapp,
			accentClass: "bg-[#075E54]/80 border-[#25D366]/40 hover:bg-[#128C7E]/80 text-white",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
				className: "w-5 h-5 fill-current",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12.031 2C6.51 2 2.016 6.495 2.016 12.016c0 1.888.528 3.655 1.444 5.174L2 22l4.981-1.427a9.983 9.983 0 0 0 5.05 1.443c5.52 0 10.016-4.495 10.016-10.016C22.047 6.495 17.551 2 12.031 2zm5.787 14.184c-.244.685-1.22 1.258-1.704 1.334-.483.076-1.07.133-3.483-.827-2.875-1.144-4.717-4.04-4.86-4.23-.143-.19-1.16-1.545-1.16-2.946 0-1.402.734-2.09.994-2.376.26-.285.57-.356.76-.356.19 0 .38.002.547.01.176.01.412-.067.644.49.24.577.818 1.996.89 2.139.071.143.119.31.024.499-.095.19-.143.31-.285.475-.143.167-.3.372-.428.5-.143.143-.292.3-.125.586.167.285.742 1.223 1.593 1.98 1.093.974 2.016 1.277 2.302 1.42.285.143.452.12.619-.072.167-.19.714-.833.904-1.119.19-.285.38-.238.642-.143.262.095 1.666.785 1.951.928.285.143.475.214.547.333.071.119.071.69-.173 1.375z" })
			})
		},
		{
			id: "telegram",
			label: "Telegram",
			href: socialUrls.telegram,
			accentClass: "bg-[#1D4E78]/80 border-sky-400/35 hover:bg-[#22649B]/80 text-white",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" })
		},
		{
			id: "twitter",
			label: "X / Twitter",
			href: socialUrls.twitter,
			accentClass: "bg-zinc-900/90 border-white/20 hover:bg-zinc-800 text-white",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
				className: "w-4 h-4 fill-current",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" })
			})
		},
		{
			id: "facebook",
			label: "Facebook",
			href: socialUrls.facebook,
			accentClass: "bg-[#183B74]/85 border-blue-400/35 hover:bg-[#1E4B94]/85 text-white",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
				className: "w-4 h-4 fill-current",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13.5 22v-8.25h2.77l.42-3.22H13.5V8.48c0-.93.26-1.57 1.6-1.57h1.7V4.03c-.3-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.37H7.38v3.22h2.78V22h3.34z" })
			})
		},
		{
			id: "sms",
			label: "Messages",
			href: socialUrls.sms,
			accentClass: "bg-emerald-950/80 border-emerald-400/30 hover:bg-emerald-900/80 text-emerald-200",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4" })
		},
		{
			id: "email",
			label: "Email",
			href: socialUrls.email,
			accentClass: "bg-purple-950/80 border-purple-400/30 hover:bg-purple-900/80 text-purple-200",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-4 h-4" })
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-keep-dark": "true",
		onClick: onClose,
		className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#130B26]/98 border-t sm:border border-white/15 p-5 shadow-2xl animate-scale-up flex flex-col max-h-[86vh] text-white",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-1 rounded-full bg-white/20 mx-auto mb-3 sm:hidden" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between pb-3 border-b border-white/10 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#7928CA] via-[#EC4899] to-amber-400 flex items-center justify-center shrink-0 shadow-md",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4 text-white" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold text-white leading-tight",
								children: "Share Party"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400 truncate",
								children: "Invite friends straight into this live room"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close share party modal",
						className: "w-11 h-11 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer shrink-0 transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "overflow-y-auto pt-4 pb-2 space-y-4 flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-gradient-to-r from-[#211240] via-[#190F33] to-[#120A26] border border-white/10 flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: roomCover,
								alt: sharePayload.roomTitle,
								referrerPolicy: "no-referrer",
								className: "w-12 h-12 rounded-xl object-cover border border-[#EC4899]/50 shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-extrabold text-white truncate",
										children: sharePayload.roomTitle
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-zinc-300 truncate mt-0.5",
										children: ["Hosted by ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#C084FC] font-semibold",
											children: sharePayload.hostName
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mt-1 text-[10px] text-zinc-400",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 text-emerald-300 font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" }), "Live Now"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3 h-3 text-cyan-300" }),
													activeViewers.toLocaleString(),
													" listening"
												]
											})
										]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleNativeShare,
							disabled: isSharingNative,
							className: "w-full min-h-[48px] px-4 rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#EC4899] to-amber-500 text-white text-xs font-extrabold flex items-center justify-between shadow-lg shadow-[#EC4899]/25 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: nativeShareAvailable ? "Share via Device Sheet & Apps" : "Copy Deep Link to Share Anywhere" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-4 h-4 shrink-0 opacity-90" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5 mb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "w-3.5 h-3.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Direct Party Deep Link" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-1.5 rounded-2xl bg-[#0B0617] border border-white/10 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-zinc-300 font-mono truncate flex-1 pl-2 select-all",
								children: sharePayload.webUrl
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleCopyDeepLink,
								className: `min-h-[40px] px-3.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all cursor-pointer active:scale-95 ${copiedLink ? "bg-emerald-500 text-white" : "bg-white/10 hover:bg-white/20 text-white border border-white/10"}`,
								children: copiedLink ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copied" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy" })] })
							})]
						})] }),
						conversations.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5 mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Invite Alpha Mate Friends" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none",
							children: conversations.slice(0, 8).map((conv) => {
								const hasSent = sentConvIds.includes(conv.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleInviteInAppFriend(conv.id, conv.user.displayName),
									className: `flex flex-col items-center gap-1.5 p-2 rounded-2xl border transition-all cursor-pointer shrink-0 w-[68px] active:scale-95 ${hasSent ? "bg-emerald-500/15 border-emerald-400/45" : "bg-[#191032] border-white/10 hover:border-[#EC4899]/60"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: safeImageSrc(conv.user.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
											alt: conv.user.displayName,
											referrerPolicy: "no-referrer",
											className: "w-9 h-9 rounded-full object-cover border border-white/15"
										}), hasSent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-white shadow",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 stroke-[3]" })
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-semibold text-zinc-200 truncate w-full text-center",
										children: hasSent ? "Sent" : conv.user.displayName.split(" ")[0]
									})]
								}, conv.id);
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-bold uppercase tracking-wider text-zinc-400 block mb-2",
							children: "Share on External Apps"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-2.5",
							children: externalChannels.map((channel) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: channel.href,
								target: channel.id === "sms" || channel.id === "email" ? void 0 : "_blank",
								rel: channel.id === "sms" || channel.id === "email" ? void 0 : "noopener noreferrer",
								onClick: () => notify(`Opening ${channel.label}...`),
								className: `min-h-[60px] rounded-2xl border flex flex-col items-center justify-center gap-1.5 px-2 py-2.5 transition-all active:scale-95 ${channel.accentClass}`,
								children: [channel.icon, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10.5px] font-bold truncate max-w-full",
									children: channel.label
								})]
							}, channel.id))
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "mt-3 w-full min-h-[44px] rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 text-zinc-200 text-xs font-bold hover:text-white cursor-pointer transition-colors shrink-0",
					children: "Done"
				})
			]
		})
	});
};
// src/components/party/VoiceModulationModal.tsx
var PRESET_ICON_MAP = {
	normal: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4 h-4" }),
	robot: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "w-4 h-4" }),
	chipmunk: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }),
	deep_echo: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Waves, { className: "w-4 h-4" }),
	echo: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioLines, { className: "w-4 h-4" }),
	deep: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" }),
	studio: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "w-4 h-4" })
};
var VoiceModulationModal = ({ isOpen, activeFilter, isOnMic, isMicMuted, onSelectFilter, onClose, onToast }) => {
	const [isApplying, setIsApplying] = (0, import_react.useState)(null);
	const [isMonitorOn, setIsMonitorOn] = (0, import_react.useState)(() => audioFilter.isLocalMonitorActive());
	const [monitorError, setMonitorError] = (0, import_react.useState)(null);
	const [audioLevel, setAudioLevel] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		setMonitorError(null);
		setIsMonitorOn(audioFilter.isLocalMonitorActive());
		let rafId = 0;
		const tick = () => {
			setAudioLevel(audioFilter.getLiveAudioLevel());
			rafId = window.requestAnimationFrame(tick);
		};
		rafId = window.requestAnimationFrame(tick);
		return () => {
			window.cancelAnimationFrame(rafId);
			if (audioFilter.isLocalMonitorActive()) audioFilter.setLocalMonitor(false).catch(() => {});
			setIsMonitorOn(false);
		};
	}, [isOpen]);
	if (!isOpen) return null;
	const activeMeta = audioFilter.getPresetMeta(activeFilter);
	const handleToggleMonitor = async () => {
		setMonitorError(null);
		const nextEnabled = !isMonitorOn;
		try {
			const result = await audioFilter.setLocalMonitor(nextEnabled);
			setIsMonitorOn(result);
			if (result) onToast?.("Mic preview active — speak to hear your voice filter!");
		} catch (err) {
			setIsMonitorOn(false);
			setMonitorError(err?.message || "Allow microphone permission to test voice modulation.");
		}
	};
	const handlePresetTap = async (presetId) => {
		if (isApplying) return;
		setIsApplying(presetId);
		try {
			await onSelectFilter(presetId);
		} finally {
			setIsApplying(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-keep-dark": "true",
		onClick: onClose,
		className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#130B26]/98 border-t sm:border border-white/15 p-5 shadow-2xl animate-scale-up flex flex-col max-h-[88vh] text-white",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-1 rounded-full bg-white/20 mx-auto mb-3 sm:hidden" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between pb-3 border-b border-white/10 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#7928CA] via-[#EC4899] to-amber-400 flex items-center justify-center shrink-0 shadow-md",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "w-4 h-4 text-white" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold text-white leading-tight",
								children: "Voice Modulation Studio"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-zinc-400 truncate",
								children: ["Active: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#EC4899] font-semibold",
									children: activeMeta.label
								})]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close voice modulation",
						className: "w-11 h-11 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer shrink-0 transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "overflow-y-auto pt-3.5 pb-2 space-y-3.5 flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-[#1A1035] border border-white/10 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: `w-3.5 h-3.5 shrink-0 ${isMonitorOn ? "text-emerald-400 animate-pulse" : "text-zinc-400"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold text-white truncate",
										children: isMonitorOn ? "Live Preview Active" : "Hear Yourself (Test Mic)"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 h-2 w-full rounded-full bg-black/50 overflow-hidden flex items-center gap-0.5 px-0.5",
									children: Array.from({ length: 16 }).map((_, idx) => {
										const threshold = (idx + 1) / 16;
										const lit = audioLevel >= threshold * .85;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-1 flex-1 rounded-full transition-colors duration-75 ${lit ? idx > 11 ? "bg-pink-400" : idx > 6 ? "bg-amber-300" : "bg-emerald-400" : "bg-white/10"}` }, idx);
									})
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleToggleMonitor,
								className: `min-h-[40px] px-3.5 rounded-xl text-[11px] font-extrabold shrink-0 transition-all cursor-pointer active:scale-95 border ${isMonitorOn ? "bg-emerald-500/20 border-emerald-400/60 text-emerald-200 hover:bg-emerald-500/30" : "bg-white/10 border-white/15 text-white hover:bg-white/15"}`,
								children: isMonitorOn ? "Stop Test" : "Test Voice"
							})]
						}),
						monitorError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-3 py-2 rounded-xl bg-rose-500/15 border border-rose-400/30 text-[11px] text-rose-200",
							children: monitorError
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2.5",
							children: VOICE_FILTER_PRESETS.map((preset) => {
								const isActive = activeFilter === preset.id;
								const isLoading = isApplying === preset.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: Boolean(isApplying),
									onClick: () => handlePresetTap(preset.id),
									className: `relative p-3 rounded-2xl border text-left transition-all cursor-pointer active:scale-[0.98] disabled:opacity-75 ${isActive ? `bg-gradient-to-br ${preset.accentGradient} border-white/50 text-white shadow-lg` : "bg-[#110822] border-white/10 text-zinc-200 hover:border-[#A855F7]/50"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 mb-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-8 h-8 rounded-xl flex items-center justify-center ${isActive ? "bg-black/25 text-white" : "bg-white/5 text-[#C084FC]"}`,
												children: PRESET_ICON_MAP[preset.id]
											}), isActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-white bg-black/30 px-2 py-0.5 rounded-lg",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active" })]
											}) : isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-bold text-zinc-300",
												children: "Applying..."
											}) : null]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-extrabold leading-tight truncate",
											children: preset.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `text-[10px] leading-snug mt-1 line-clamp-2 ${isActive ? "text-white/90" : "text-zinc-400"}`,
											children: preset.description
										})
									]
								}, preset.id);
							})
						}),
						!isOnMic ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-3 py-2.5 rounded-xl bg-purple-500/15 border border-purple-400/30 text-[11px] text-purple-200",
							children: "Take an open seat (+) to broadcast your modulated voice live — your selected filter will activate automatically when you join the mic."
						}) : isMicMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-3 py-2.5 rounded-xl bg-amber-500/15 border border-amber-400/30 text-[11px] text-amber-200",
							children: [
								"Your microphone is currently muted. Unmute to broadcast ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold",
									children: activeMeta.label
								}),
								" live to the room."
							]
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex items-center gap-2 shrink-0",
					children: [activeFilter !== "normal" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => handlePresetTap("normal"),
						className: "min-h-[44px] px-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "flex-1 min-h-[44px] rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 text-white text-xs font-bold cursor-pointer transition-colors",
						children: "Done"
					})]
				})
			]
		})
	});
};
// src/services/partyChatService.ts
var VALID_MSG_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;
var VALID_MSG_TYPES = /* @__PURE__ */ new Set([
	"room",
	"host",
	"gift",
	"system"
]);
function sanitizeObject(input) {
	const result = {};
	for (const [key, val] of Object.entries(input)) {
		if (val === void 0) continue;
		if (val !== null && typeof val === "object" && Object.getPrototypeOf(val) === Object.prototype) result[key] = sanitizeObject(val);
		else result[key] = val;
	}
	return result;
}
function getMessagesCollectionRef(roomId, sessionId) {
	const cleanSession = typeof sessionId === "string" && VALID_MSG_ID_RE.test(sessionId.trim()) ? sessionId.trim() : "";
	if (cleanSession) return {
		colRef: collection(db, "partyRooms", roomId, "sessions", cleanSession, "messages"),
		path: `partyRooms/${roomId}/sessions/${cleanSession}/messages`
	};
	return {
		colRef: collection(db, "partyRooms", roomId, "messages"),
		path: `partyRooms/${roomId}/messages`
	};
}
function subscribeToPartyRoomMessages(roomId, callback, onError, sessionId) {
	if (!roomId) {
		callback([]);
		return () => {};
	}
	const { colRef, path } = getMessagesCollectionRef(roomId, sessionId);
	const messagesQuery = query(colRef, orderBy("createdAt", "asc"), limit(150));
	let disposed = false;
	let activeUnsub = null;
	let retriedAfterTokenRefresh = false;
	const attachListener = () => {
		if (disposed) return;
		activeUnsub = onSnapshot(messagesQuery, (snapshot) => {
			if (disposed) return;
			callback(snapshot.docs.map((item) => ({
				id: item.id,
				...item.data()
			})));
		}, (error) => {
			if (disposed) return;
			if (isFirestoreQuotaExceededError(error)) {
				notifyFirestoreQuotaExceeded();
				return;
			}
			if (error?.code === "permission-denied") {
				const currentUser = auth.currentUser;
				if (!currentUser) {
					console.warn(`Party chat listener detached while unauthenticated (${path}).`);
					return;
				}
				if (!retriedAfterTokenRefresh) {
					retriedAfterTokenRefresh = true;
					currentUser.getIdToken(true).then(() => {
						if (!disposed) {
							activeUnsub?.();
							attachListener();
						}
					}).catch(() => {
						if (!disposed) handleSnapshotListenerError(error, OperationType.LIST, path);
					});
					return;
				}
				handleSnapshotListenerError(error, OperationType.LIST, path);
				return;
			}
			onError?.(error);
		});
	};
	attachListener();
	return () => {
		disposed = true;
		activeUnsub?.();
		activeUnsub = null;
	};
}
async function sendPartyRoomMessage(roomId, message, sessionId) {
	const uid = auth.currentUser?.uid;
	if (!roomId || !uid || isFirestoreQuotaExceeded()) return;
	const { colRef, path } = getMessagesCollectionRef(roomId, sessionId);
	const { id: customId } = message;
	const rawAvatar = sanitizeAvatarString(message.sender?.avatar || auth.currentUser?.photoURL || void 0);
	const safeAvatar = rawAvatar.length <= 65e3 ? rawAvatar : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80";
	const safeType = VALID_MSG_TYPES.has(message.type) ? message.type : "room";
	const payload = {
		...sanitizeObject({
			senderId: uid,
			sender: sanitizeObject({
				id: uid,
				displayName: String(message.sender?.displayName || auth.currentUser?.displayName || "Alpha Mate User").trim().slice(0, 100) || "Alpha Mate User",
				avatar: safeAvatar,
				vipTier: typeof message.sender?.vipTier === "number" ? message.sender.vipTier : void 0,
				level: typeof message.sender?.level === "number" ? message.sender.level : void 0,
				isHost: typeof message.sender?.isHost === "boolean" ? message.sender.isHost : void 0
			}),
			text: String(message.text || "").slice(0, 1500),
			type: safeType,
			giftId: typeof message.giftId === "string" && message.giftId.trim() ? message.giftId.trim().slice(0, 64) : void 0,
			giftName: typeof message.giftName === "string" && message.giftName.trim() ? message.giftName.trim().slice(0, 128) : void 0,
			giftIcon: typeof message.giftIcon === "string" && message.giftIcon.trim() ? message.giftIcon.trim().slice(0, 512) : void 0,
			giftCoins: typeof message.giftCoins === "number" && Number.isFinite(message.giftCoins) ? Math.max(0, Math.min(5e7, Math.floor(message.giftCoins))) : void 0,
			quantity: typeof message.quantity === "number" && Number.isFinite(message.quantity) ? Math.max(1, Math.min(9999, Math.floor(message.quantity))) : void 0,
			recipientId: typeof message.recipientId === "string" && message.recipientId.trim() ? message.recipientId.trim().slice(0, 128) : void 0,
			recipientName: typeof message.recipientName === "string" && message.recipientName.trim() ? message.recipientName.trim().slice(0, 128) : void 0,
			replyTo: message.replyTo && typeof message.replyTo === "object" && typeof message.replyTo.messageId === "string" && message.replyTo.messageId.trim() ? sanitizeObject({
				messageId: message.replyTo.messageId.trim().slice(0, 128),
				senderId: typeof message.replyTo.senderId === "string" && message.replyTo.senderId.trim() ? message.replyTo.senderId.trim().slice(0, 128) : void 0,
				senderName: String(message.replyTo.senderName || "User").trim().slice(0, 100) || "User",
				text: String(message.replyTo.text || "").slice(0, 300),
				type: message.replyTo.type && VALID_MSG_TYPES.has(message.replyTo.type) ? message.replyTo.type : "room"
			}) : void 0
		}),
		createdAt: serverTimestamp()
	};
	const hasCustomId = Boolean(customId && VALID_MSG_ID_RE.test(customId));
	const docPath = hasCustomId ? `${path}/${customId}` : path;
	try {
		if (hasCustomId && customId) await setDoc(doc(colRef, customId), payload);
		else await addDoc(colRef, payload);
	} catch (error) {
		if (error?.code === "not-found") return;
		handleBackgroundWriteError(error, OperationType.CREATE, docPath);
	}
}
/**
* Permanently clears the current party-session comment history for everyone in the room.
* Caller must be the host or an authorized moderator; Firestore rules must enforce the same role check.
* Gift/system records are retained to avoid deleting gift accounting/animation history.
*/
async function clearPartyRoomCommentHistory(roomId, sessionId) {
	const currentUid = auth.currentUser?.uid;
	if (!currentUid) throw new Error("Please sign in to manage room comments.");
	if (!roomId) throw new Error("Party room not found.");
	const roomRef = doc(db, "partyRooms", roomId);
	const roomSnap = await __vitePreload(async () => {
		const { getDoc } = await import("./vendor-firebase-UUq_qwwi.js").then((n) => n.rt);
		return { getDoc };
	}, __vite__mapDeps([0,1])).then(({ getDoc }) => getDoc(roomRef));
	if (!roomSnap.exists()) throw new Error("Party room is no longer available.");
	const room = roomSnap.data();
	const isHost = room.host?.id === currentUid || room.hostId === currentUid || room.ownerId === currentUid;
	const isModerator = Array.isArray(room.moderatorIds) && room.moderatorIds.includes(currentUid);
	const currentEmail = auth.currentUser?.email?.toLowerCase() || "";
	const isOfficialAdmin = (currentEmail === "alphamateapp@gmail.com" || currentEmail === "faiziromeo102@gmail.com") && auth.currentUser?.emailVerified === true;
	if (!isHost && !isModerator && !isOfficialAdmin) throw new Error("Only the host or an authorized moderator can clear comments.");
	const { colRef } = getMessagesCollectionRef(roomId, sessionId);
	while (true) {
		const snapshot = await getDocs(query(colRef, where("type", "in", ["room", "host"]), limit(450)));
		if (snapshot.empty) break;
		const batch = writeBatch(db);
		snapshot.docs.forEach((item) => batch.delete(item.ref));
		await batch.commit();
	}
}
// src/services/partyPictureInPicture.ts
var NativePiP = registerPlugin("PartyPictureInPicture");
async function setPartyPictureInPictureEnabled(enabled) {
	if (!Capacitor.isNativePlatform()) return;
	try {
		await NativePiP.setEnabled({ enabled });
	} catch (error) {
		console.warn("Unable to update party PiP state:", error);
	}
}
async function enterPartyPictureInPicture() {
	if (!Capacitor.isNativePlatform()) return false;
	try {
		await NativePiP.enter();
		return true;
	} catch (error) {
		console.warn("Unable to enter party PiP:", error);
		return false;
	}
}
// src/services/partyBackgroundLifecycle.ts
/**
* Centralized Party Room Background/Foreground & Network Continuity Manager.
*
* Coordinates:
* - Native Android `alphamate:lifecycle` events dispatched from MainActivity.onStop / onResume
* - Capacitor `@capacitor/app` `appStateChange` events
* - Browser `document.visibilitychange` and `window` `online` / `offline` events
* - `realtimeSocket.setRoomPresenceState('party', roomId, 'background' | 'foreground')`
* - `agoraPartyEngine.handleForegroundResume` & native `PartyVoiceForegroundService` metadata
*
* CRITICAL GUARANTEE:
* Minimizing the app, switching apps, or locking the screen is NEVER treated as leaving
* the Party Room, vacating a seat, stopping Agora voice, or ending a host session.
*/
var PartyBackgroundLifecycleManager = class {
	constructor() {
		this.session = null;
		this.isBackgrounded = false;
		this.initialized = false;
		this.lastTransitionAtMs = 0;
	}
	ensureListenersBound() {
		if (this.initialized || typeof window === "undefined") return;
		this.initialized = true;
		window.addEventListener("alphamate:lifecycle", (ev) => {
			const detail = ev.detail;
			if (detail?.state === "background") this.handleEnterBackground("android_native_stop");
			else if (detail?.state === "foreground") this.handleReturnForeground("android_native_resume");
		});
		if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => {
			if (document.visibilityState === "hidden") this.handleEnterBackground("visibility_hidden");
			else if (document.visibilityState === "visible") this.handleReturnForeground("visibility_visible");
		});
		window.addEventListener("online", () => {
			if (!this.session) return;
			realtimeSocket.verifyAndRecoverConnection();
			partyRtcRouter.handleForegroundResume(this.session.roomId, "Network restored");
			this.session.onForegroundResume?.();
		});
		if (Capacitor.isNativePlatform()) App.addListener("appStateChange", ({ isActive }) => {
			if (isActive) this.handleReturnForeground("capacitor_app_active");
			else this.handleEnterBackground("capacitor_app_background");
		}).catch(() => {});
	}
	activatePartyRoom(session) {
		this.ensureListenersBound();
		this.session = { ...session };
		this.isBackgrounded = typeof document !== "undefined" && document.visibilityState === "hidden";
		partyRtcRouter.updateSessionMeta({
			roomTitle: session.roomTitle || "Alpha Mate Party Room",
			isHost: session.isHost,
			active: false
		});
		realtimeSocket.setRoomPresenceState("party", session.roomId, this.isBackgrounded ? "background" : "foreground", {
			isHost: session.isHost,
			isSeated: session.isSeated
		});
	}
	updatePartyRoomMeta(roomId, patch) {
		if (!this.session || this.session.roomId !== roomId) return;
		this.session = {
			...this.session,
			...patch
		};
		partyRtcRouter.updateSessionMeta({
			roomTitle: this.session.roomTitle || "Alpha Mate Party Room",
			isHost: this.session.isHost,
			active: false
		});
	}
	deactivatePartyRoom(roomId) {
		if (this.session && this.session.roomId === roomId) {
			this.session = null;
			this.isBackgrounded = false;
		}
	}
	isCurrentlyBackgrounded() {
		return this.isBackgrounded;
	}
	handleEnterBackground(_source) {
		if (!this.session) return;
		const now = Date.now();
		if (this.isBackgrounded && now - this.lastTransitionAtMs < 500) return;
		this.isBackgrounded = true;
		this.lastTransitionAtMs = now;
		realtimeSocket.setRoomPresenceState("party", this.session.roomId, "background", {
			isHost: this.session.isHost,
			isSeated: this.session.isSeated
		});
	}
	handleReturnForeground(source) {
		if (!this.session) return;
		const now = Date.now();
		if (!this.isBackgrounded && now - this.lastTransitionAtMs < 400) return;
		this.isBackgrounded = false;
		this.lastTransitionAtMs = now;
		const current = this.session;
		realtimeSocket.setRoomPresenceState("party", current.roomId, "foreground", {
			isHost: current.isHost,
			isSeated: current.isSeated
		});
		realtimeSocket.verifyAndRecoverConnection();
		partyRtcRouter.handleForegroundResume(current.roomId, `Foreground resume (${source})`);
		try {
			current.onForegroundResume?.();
		} catch {}
	}
};
var partyBackgroundLifecycle = new PartyBackgroundLifecycleManager();
// src/components/party/PartyLeaderboardModal.tsx
var PartyLeaderboardModal = ({ isOpen, onClose, currentUser, sessionGivers, topOverall = [], dailyTopGivers = [], topHosts = [], activeRoomTitle = "Party Room", onSelectUser, onOpenGiftDrawer }) => {
	const [activeTab, setActiveTab] = (0, import_react.useState)("top");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [visibleLimit, setVisibleLimit] = (0, import_react.useState)(30);
	const list = (0, import_react.useMemo)(() => {
		if (activeTab === "top") return [...topOverall.length > 0 ? topOverall : sessionGivers].sort((a, b) => b.totalCoins - a.totalCoins || (b.user.level || 0) - (a.user.level || 0));
		if (activeTab === "hosts") return [...topHosts].sort((a, b) => b.totalCoins - a.totalCoins || (b.user.level || 0) - (a.user.level || 0));
		return [...dailyTopGivers.length > 0 ? dailyTopGivers : sessionGivers].sort((a, b) => b.totalCoins - a.totalCoins || (b.user.level || 0) - (a.user.level || 0));
	}, [
		activeTab,
		topOverall,
		topHosts,
		dailyTopGivers,
		sessionGivers
	]);
	const filteredList = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		if (!q) return list;
		return list.filter((entry) => entry.user.displayName.toLowerCase().includes(q) || entry.user.username.toLowerCase().includes(q) || (entry.user.uniqueId || "").toLowerCase().includes(q));
	}, [list, searchQuery]);
	if (!isOpen) return null;
	const isSearching = searchQuery.trim().length > 0;
	const top3 = isSearching ? [] : filteredList.slice(0, 3);
	const contenders = isSearching ? filteredList : filteredList.slice(3);
	const visibleContenders = contenders.slice(0, visibleLimit);
	const totalSessionCoins = sessionGivers.reduce((acc, g) => acc + g.totalCoins, 0);
	const currentUserIndex = list.findIndex((g) => g.user.id === currentUser.id);
	const currentUserEntry = currentUserIndex !== -1 ? list[currentUserIndex] : null;
	const currentUserRank = currentUserIndex !== -1 ? currentUserIndex + 1 : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col justify-end animate-fadeIn select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md mx-auto rounded-t-3xl bg-[#140B28] border-t border-amber-500/40 p-4 pb-6 shadow-2xl flex flex-col max-h-[88vh] animate-slideUp",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between pb-3 border-b border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-600 flex items-center justify-center text-black shadow-lg shadow-amber-500/30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-5 h-5 fill-current" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-black text-white flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Party Leaderboard" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-400 animate-pulse" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-zinc-400",
							children: activeTab === "top" ? `Top Ranking • ${list.length} Real Users (${activeRoomTitle})` : activeTab === "hosts" ? `Host Ranking • ${list.length} Active & Platform Hosts` : `Gifter Ranking • ${list.length} Top Supporters`
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-black flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "💰" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatLeaderboardScore(totalSessionCoins) })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: onClose,
							className: "w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#0C061A] border border-white/5 mt-3 mb-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								setActiveTab("top");
								setVisibleLimit(30);
							},
							className: `py-1.5 rounded-xl text-[10.5px] font-black transition-all cursor-pointer flex items-center justify-center gap-1 ${activeTab === "top" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "text-zinc-400 hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Top" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								setActiveTab("hosts");
								setVisibleLimit(30);
							},
							className: `py-1.5 rounded-xl text-[10.5px] font-black transition-all cursor-pointer flex items-center justify-center gap-1 ${activeTab === "hosts" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "text-zinc-400 hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3 h-3 text-cyan-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hosts" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								setActiveTab("gifters");
								setVisibleLimit(30);
							},
							className: `py-1.5 rounded-xl text-[10.5px] font-black transition-all cursor-pointer flex items-center justify-center gap-1 ${activeTab === "gifters" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "text-zinc-400 hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3 h-3 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Gifters" })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mb-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: searchQuery,
						onChange: (e) => setSearchQuery(e.target.value),
						placeholder: "Search ranked users by name or ID...",
						className: "w-full h-8 pl-8 pr-3 rounded-xl bg-[#0C061A] border border-white/10 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-400/60"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-none",
					children: [top3.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-4 px-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-end justify-center gap-2 pt-6 pb-2",
							children: [
								top3[1] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => {
										onSelectUser(top3[1].user);
									},
									className: "flex flex-col items-center flex-1 cursor-pointer group",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative mb-1 flex items-center justify-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute -top-3.5 left-1/2 -translate-x-1/2 text-lg z-20 drop-shadow",
												children: "🥈"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
												avatarUrl: top3[1].user.avatar,
												vipTier: top3[1].user.vipTier ?? 0,
												size: "md",
												showCrownBadge: false
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-center gap-1 my-0.5 max-w-full",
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
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "w-full mt-2 h-16 rounded-t-xl bg-gradient-to-b from-slate-400/30 via-slate-600/30 to-slate-800/40 border-t-2 border-l border-r border-slate-300/50 flex flex-col items-center justify-center shadow-lg",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xl font-black text-slate-200",
												children: "2"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[8px] text-slate-400 font-bold uppercase",
												children: "Silver"
											})]
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 h-20" }),
								top3[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => {
										onSelectUser(top3[0].user);
									},
									className: "flex flex-col items-center flex-1 -mt-5 cursor-pointer group",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative mb-1 flex items-center justify-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute -top-6 left-1/2 -translate-x-1/2 text-2xl animate-bounce z-20 filter drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]",
												children: "👑"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
												avatarUrl: top3[0].user.avatar,
												vipTier: top3[0].user.vipTier ?? 0,
												size: "lg",
												showCrownBadge: true
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-center gap-1 my-0.5 max-w-full",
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
											className: "w-full mt-2 h-22 rounded-t-2xl bg-gradient-to-b from-amber-500/40 via-yellow-600/35 to-amber-900/40 border-t-2 border-l border-r border-amber-400/80 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(251,191,36,0.35)]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-4 h-4 text-amber-300 fill-current mb-0.5" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-2xl font-black text-amber-300",
													children: "1"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[8.5px] text-amber-200 font-black uppercase tracking-wider",
													children: "Champion"
												})
											]
										})
									]
								}) : null,
								top3[2] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => {
										onSelectUser(top3[2].user);
									},
									className: "flex flex-col items-center flex-1 cursor-pointer group",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative mb-1 flex items-center justify-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute -top-3.5 left-1/2 -translate-x-1/2 text-lg z-20 drop-shadow",
												children: "🥉"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
												avatarUrl: top3[2].user.avatar,
												vipTier: top3[2].user.vipTier ?? 0,
												size: "md",
												showCrownBadge: false
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-center gap-1 my-0.5 max-w-full",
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
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "w-full mt-2 h-13 rounded-t-xl bg-gradient-to-b from-amber-700/30 via-orange-800/30 to-amber-950/40 border-t-2 border-l border-r border-amber-700/50 flex flex-col items-center justify-center shadow-lg",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xl font-black text-amber-600",
												children: "3"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[8px] text-amber-400 font-bold uppercase",
												children: "Bronze"
											})]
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
								children: "No contributors ranked yet!"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] mt-1 text-zinc-400",
								children: "Be the first to send a gift and claim Rank #1 👑"
							})
						]
					}), visibleContenders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 pt-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[10px] font-black text-zinc-400 px-1 uppercase tracking-wider flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSearching ? `Matches (${filteredList.length})` : `All Ranked Users (4 - ${Math.min(filteredList.length, 3 + visibleContenders.length)} of ${filteredList.length})` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeTab === "hosts" ? "Host Score" : activeTab === "gifters" ? "Gifted" : "Score" })]
							}),
							visibleContenders.map((entry, idx) => {
								const rank = isSearching ? list.findIndex((x) => x.user.id === entry.user.id) + 1 : idx + 4;
								const isCurrentUser = entry.user.id === currentUser.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => onSelectUser(entry.user),
									className: `flex items-center justify-between p-2.5 rounded-2xl border transition-all cursor-pointer ${isCurrentUser ? "bg-gradient-to-r from-purple-900/50 to-pink-900/40 border-pink-500/60 shadow-md" : "bg-[#190F30]/70 border-white/5 hover:border-white/20"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "w-7 text-center text-xs font-black text-zinc-400 shrink-0 tabular-nums",
												children: ["#", rank]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: safeImageSrc(entry.user.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
													alt: entry.user.displayName,
													className: "w-9 h-9 rounded-full object-cover border border-white/10"
												}), entry.user.vipTier > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "absolute -bottom-1 -right-1 px-1 rounded bg-gradient-to-r from-amber-500 to-amber-700 text-[7px] font-black text-black",
													children: ["V", entry.user.vipTier]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-black text-white truncate max-w-[120px]",
															children: entry.user.displayName
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
															level: entry.user.level ?? 0,
															size: "xs"
														}),
														isCurrentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "px-1.5 py-0.2 rounded bg-pink-500/30 text-pink-300 text-[7.5px] font-black uppercase",
															children: "You"
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-zinc-400 truncate",
													children: entry.badge ? entry.badge : entry.giftCount ? `${entry.giftCount} gifts sent` : entry.roomTitle || `@${entry.user.username || "alpha"}`
												})]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-black text-amber-400 tabular-nums",
											children: [formatLeaderboardScore(entry.totalCoins), " 💰"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[9px] text-zinc-500 font-semibold",
											children: activeTab === "hosts" ? "Earned" : activeTab === "gifters" ? "Gifted" : "Total"
										})]
									})]
								}, `${entry.user.id}_${idx}`);
							}),
							contenders.length > visibleLimit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setVisibleLimit((prev) => prev + 30),
								className: "w-full py-2 rounded-xl bg-white/8 hover:bg-white/12 border border-white/10 text-[11px] font-bold text-purple-200 cursor-pointer",
								children: [
									"Show More (",
									contenders.length - visibleLimit,
									" remaining)"
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-3 border-t border-white/10 mt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between p-2.5 rounded-2xl bg-gradient-to-r from-[#221040] via-[#2A144E] to-[#1C0D34] border border-[#A855F7]/30 mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: safeImageSrc(currentUser.avatar, DEFAULT_AVATAR_URL),
								alt: currentUser.displayName,
								className: "w-8 h-8 rounded-full object-cover border border-amber-400 shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs font-black text-white flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate max-w-[110px]",
										children: currentUser.displayName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-zinc-400 shrink-0",
										children: currentUserRank ? `(Rank #${currentUserRank})` : "(Not ranked yet)"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] text-amber-300 font-bold truncate",
									children: currentUserEntry ? `${formatLeaderboardScore(currentUserEntry.totalCoins)} Coins Contributed` : "0 Coins contributed this session"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-right shrink-0",
							children: currentUserRank && currentUserRank <= 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "px-2 py-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 text-black text-[9px] font-black flex items-center gap-1 shadow",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3 h-3 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "TOP 3 PODIUM" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] text-pink-400 font-bold flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Climb Board" })]
							})
						})]
					}), onOpenGiftDrawer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => {
							onClose();
							onOpenGiftDrawer();
						},
						className: "w-full py-2.5 rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white font-black text-xs shadow-lg shadow-[#7928CA]/50 hover:brightness-110 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send Gift & Climb Party Leaderboard 🚀" })]
					})]
				})
			]
		})
	});
};
// src/components/party/PartyHostAnalyticsCard.tsx
function formatCompactNumber(value) {
	const safe = Math.max(0, Math.floor(Number(value) || 0));
	if (safe >= 1e6) return `${(safe / 1e6).toFixed(1)}M`;
	if (safe >= 1e3) return `${(safe / 1e3).toFixed(1)}k`;
	return safe.toLocaleString();
}
function formatElapsedTime(startMs, nowMs) {
	const elapsedSec = Math.max(0, Math.floor((nowMs - startMs) / 1e3));
	const hrs = Math.floor(elapsedSec / 3600);
	const mins = Math.floor(elapsedSec % 3600 / 60);
	const secs = elapsedSec % 60;
	if (hrs > 0) return `${hrs}h ${String(mins).padStart(2, "0")}m`;
	return `${mins}m ${String(secs).padStart(2, "0")}s`;
}
function formatAxisTick(timestampMs, startMs) {
	const diffMin = Math.max(0, Math.round((timestampMs - startMs) / 6e4));
	if (diffMin === 0) return "Start";
	if (diffMin < 60) return `${diffMin}m`;
	const h = Math.floor(diffMin / 60);
	const m = diffMin % 60;
	return m > 0 ? `${h}h${m}m` : `${h}h`;
}
function buildPolylinePoints(values, maxValue, width, height, padX, padY) {
	const usableW = Math.max(1, width - padX * 2);
	const usableH = Math.max(1, height - padY * 2);
	const safeMax = Math.max(1, maxValue);
	const count = values.length;
	if (count === 0) return [];
	if (count === 1) {
		const ratio = Math.min(1, Math.max(0, values[0] / safeMax));
		const y = padY + usableH - ratio * usableH;
		return [{
			x: padX,
			y
		}, {
			x: padX + usableW,
			y
		}];
	}
	return values.map((v, idx) => {
		const x = padX + idx / (count - 1) * usableW;
		const ratio = Math.min(1, Math.max(0, v / safeMax));
		return {
			x,
			y: padY + usableH - ratio * usableH
		};
	});
}
function pointsToLinePath(pts) {
	if (pts.length === 0) return "";
	return pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
}
function pointsToAreaPath(pts, baselineY) {
	if (pts.length === 0) return "";
	const line = pointsToLinePath(pts);
	const last = pts[pts.length - 1];
	const first = pts[0];
	return `${line} L ${last.x.toFixed(1)} ${baselineY.toFixed(1)} L ${first.x.toFixed(1)} ${baselineY.toFixed(1)} Z`;
}
var PartyHostAnalyticsCard = ({ isOpen, roomTitle, sessionStartMs, activeViewers, peakViewers, totalGiftCoins, totalHeartCount, sessionGivers, samples, onClose }) => {
	const [seriesMode, setSeriesMode] = (0, import_react.useState)("both");
	const currentRetentionPct = peakViewers > 0 ? Math.min(100, Math.round(activeViewers / Math.max(1, peakViewers, activeViewers) * 100)) : activeViewers > 0 ? 100 : 0;
	const totalGiftsCount = (0, import_react.useMemo)(() => {
		return sessionGivers.reduce((sum, entry) => sum + Math.max(1, Number(entry.giftCount || 1)), 0);
	}, [sessionGivers]);
	const avgViewers = (0, import_react.useMemo)(() => {
		if (samples.length === 0) return activeViewers;
		const sum = samples.reduce((acc, s) => acc + s.viewers, 0);
		return Math.round(sum / samples.length);
	}, [samples, activeViewers]);
	const topSupporter = sessionGivers[0] || null;
	const chartData = (0, import_react.useMemo)(() => {
		const effectiveSamples = samples.length > 0 ? samples : [{
			timestampMs: sessionStartMs,
			viewers: activeViewers,
			retentionPct: currentRetentionPct,
			giftCoins: totalGiftCoins,
			hearts: totalHeartCount
		}];
		const W = 320;
		const H = 132;
		const padX = 10;
		const padY = 14;
		const baselineY = 118;
		const retentionValues = effectiveSamples.map((s) => s.retentionPct);
		const giftValues = effectiveSamples.map((s) => s.giftCoins);
		const maxGiftCoins = Math.max(100, ...giftValues);
		const retentionPts = buildPolylinePoints(retentionValues, 100, W, H, padX, padY);
		const giftPts = buildPolylinePoints(giftValues, maxGiftCoins, W, H, padX, padY);
		const firstTs = effectiveSamples[0]?.timestampMs ?? sessionStartMs;
		const midTs = effectiveSamples[Math.floor(effectiveSamples.length / 2)]?.timestampMs ?? firstTs;
		const lastTs = effectiveSamples[effectiveSamples.length - 1]?.timestampMs ?? Date.now();
		return {
			W,
			H,
			padX,
			padY,
			baselineY,
			maxGiftCoins,
			retentionPts,
			giftPts,
			retentionLine: pointsToLinePath(retentionPts),
			retentionArea: pointsToAreaPath(retentionPts, baselineY),
			giftLine: pointsToLinePath(giftPts),
			giftArea: pointsToAreaPath(giftPts, baselineY),
			startLabel: formatAxisTick(firstTs, sessionStartMs),
			midLabel: effectiveSamples.length > 2 ? formatAxisTick(midTs, sessionStartMs) : "",
			endLabel: "Now",
			lastTs
		};
	}, [
		samples,
		sessionStartMs,
		activeViewers,
		currentRetentionPct,
		totalGiftCoins,
		totalHeartCount
	]);
	if (!isOpen) return null;
	const sessionDuration = formatElapsedTime(sessionStartMs, Math.max(Date.now(), chartData.lastTs));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-keep-dark": "true",
		onClick: onClose,
		className: "fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#120A22]/98 border-t sm:border border-white/12 p-5 shadow-2xl text-white flex flex-col max-h-[86vh]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-1 rounded-full bg-white/15 mx-auto mb-3 sm:hidden" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between pb-3 border-b border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-2xl bg-[#1D1236] border border-white/10 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "w-4 h-4 text-cyan-300" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold text-white leading-tight",
								children: "Session Insights"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400 truncate",
								children: roomTitle
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close session insights",
						className: "w-11 h-11 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer shrink-0 transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "overflow-y-auto pt-4 pb-1 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-2xl bg-[#191030] border border-white/8",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 text-cyan-300 mb-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-semibold uppercase tracking-wide text-zinc-400 truncate",
												children: "Retention"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-lg font-extrabold text-white tabular-nums leading-none",
											children: [currentRetentionPct, "%"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] text-zinc-400 mt-1 tabular-nums truncate",
											children: [
												activeViewers,
												" now · ",
												peakViewers,
												" peak"
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-2xl bg-[#191030] border border-white/8",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 text-amber-300 mb-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-semibold uppercase tracking-wide text-zinc-400 truncate",
												children: "Gifts"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-lg font-extrabold text-white tabular-nums leading-none",
											children: formatCompactNumber(totalGiftCoins)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] text-zinc-400 mt-1 tabular-nums truncate",
											children: [
												totalGiftsCount,
												" ",
												totalGiftsCount === 1 ? "gift" : "gifts"
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-2xl bg-[#191030] border border-white/8",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 text-pink-300 mb-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-semibold uppercase tracking-wide text-zinc-400 truncate",
												children: "Session"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-lg font-extrabold text-white tabular-nums leading-none",
											children: sessionDuration
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] text-zinc-400 mt-1 tabular-nums truncate flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-2.5 h-2.5 text-pink-400 fill-pink-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatCompactNumber(totalHeartCount) })]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-[#0E071B] border border-white/10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 mb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-xs font-bold text-white",
										children: "Session Trend"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-zinc-400",
										children: seriesMode === "both" ? "Audience retention & gifts over time" : seriesMode === "retention" ? "Audience retention percentage (0–100%)" : "Total gift coins received"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "inline-flex p-0.5 rounded-xl bg-white/5 border border-white/10 shrink-0",
										children: [
											{
												id: "both",
												label: "Both"
											},
											{
												id: "retention",
												label: "Retention"
											},
											{
												id: "gifts",
												label: "Gifts"
											}
										].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setSeriesMode(tab.id),
											className: `px-2 py-1 rounded-lg text-[10px] font-bold transition-colors cursor-pointer ${seriesMode === tab.id ? "bg-white/15 text-white" : "text-zinc-400 hover:text-zinc-200"}`,
											children: tab.label
										}, tab.id))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
										viewBox: `0 0 ${chartData.W} ${chartData.H}`,
										className: "w-full h-36 overflow-visible",
										role: "img",
										"aria-label": "Party room session statistics line chart",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
												id: "partyRetentionFill",
												x1: "0",
												y1: "0",
												x2: "0",
												y2: "1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "0%",
													stopColor: "#38BDF8",
													stopOpacity: "0.28"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "100%",
													stopColor: "#38BDF8",
													stopOpacity: "0.01"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
												id: "partyGiftsFill",
												x1: "0",
												y1: "0",
												x2: "0",
												y2: "1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "0%",
													stopColor: "#F59E0B",
													stopOpacity: "0.26"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "100%",
													stopColor: "#F59E0B",
													stopOpacity: "0.01"
												})]
											})] }),
											[
												0,
												.5,
												1
											].map((frac) => {
												const y = chartData.padY + (1 - frac) * (chartData.H - chartData.padY * 2);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
													x1: chartData.padX,
													x2: chartData.W - chartData.padX,
													y1: y,
													y2: y,
													stroke: "rgba(255,255,255,0.08)",
													strokeDasharray: "3 4",
													strokeWidth: "1"
												}, frac);
											}),
											(seriesMode === "both" || seriesMode === "retention") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
													d: chartData.retentionArea,
													fill: "url(#partyRetentionFill)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
													d: chartData.retentionLine,
													fill: "none",
													stroke: "#38BDF8",
													strokeWidth: "2.2",
													strokeLinecap: "round",
													strokeLinejoin: "round"
												}),
												chartData.retentionPts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
													cx: chartData.retentionPts[chartData.retentionPts.length - 1].x,
													cy: chartData.retentionPts[chartData.retentionPts.length - 1].y,
													r: "3.5",
													fill: "#38BDF8",
													stroke: "#0E071B",
													strokeWidth: "1.5"
												})
											] }),
											(seriesMode === "both" || seriesMode === "gifts") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
													d: chartData.giftArea,
													fill: "url(#partyGiftsFill)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
													d: chartData.giftLine,
													fill: "none",
													stroke: "#F59E0B",
													strokeWidth: "2.2",
													strokeLinecap: "round",
													strokeLinejoin: "round"
												}),
												chartData.giftPts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
													cx: chartData.giftPts[chartData.giftPts.length - 1].x,
													cy: chartData.giftPts[chartData.giftPts.length - 1].y,
													r: "3.5",
													fill: "#F59E0B",
													stroke: "#0E071B",
													strokeWidth: "1.5"
												})
											] })
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-[10px] text-zinc-500 mt-1 px-1 tabular-nums",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: chartData.startLabel }),
											chartData.midLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: chartData.midLabel }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-zinc-300 font-medium",
												children: chartData.endLabel
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between pt-2.5 mt-2.5 border-t border-white/8 text-[10.5px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-4",
										children: [(seriesMode === "both" || seriesMode === "retention") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5 text-zinc-300",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-0.5 rounded-full bg-sky-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Retention (",
												currentRetentionPct,
												"%)"
											] })]
										}), (seriesMode === "both" || seriesMode === "gifts") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5 text-zinc-300",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-0.5 rounded-full bg-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Gifts (",
												formatCompactNumber(totalGiftCoins),
												" coins)"
											] })]
										})]
									}), seriesMode === "gifts" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] text-zinc-500 tabular-nums",
										children: ["Peak ", formatCompactNumber(chartData.maxGiftCoins)]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2.5 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-2xl bg-[#160E2B] border border-white/8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-semibold text-zinc-400 block",
									children: "Average Audience"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-bold text-white tabular-nums mt-0.5 block",
									children: [avgViewers.toLocaleString(), " listeners"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-2xl bg-[#160E2B] border border-white/8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-semibold text-zinc-400 block",
									children: "Top Supporter"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-bold text-white truncate mt-0.5 block",
									children: topSupporter ? `${topSupporter.user.displayName} (${formatCompactNumber(topSupporter.totalCoins)})` : "No gifts yet"
								})]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "mt-4 w-full min-h-[44px] rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 text-zinc-200 text-xs font-bold hover:text-white cursor-pointer transition-colors",
					children: "Close"
				})
			]
		})
	});
};
// src/services/giftBoxService.ts
/**
* Create a real-time coin-funded Gift Box inside a Party Room.
* Atomically deducts coins from creator's wallet AND advances their Gifting Level & VIP!
*/
async function createPartyGiftBoxFirestore(params) {
	const uid = auth.currentUser?.uid;
	if (!uid) throw new Error("Please sign in to drop a Gift Box.");
	const safeCoins = Math.max(50, Math.round(Number(params.totalCoins) || 0));
	const safeWinners = Math.min(25, Math.max(2, Math.round(Number(params.maxWinners) || 5)));
	const durationSec = Math.min(180, Math.max(15, Math.round(Number(params.durationSec) || 60)));
	const nowMs = Date.now();
	const boxId = `gbox_${nowMs}_${Math.random().toString(36).slice(2, 7)}`;
	const userRef = doc(db, "users", uid);
	const boxRef = doc(db, "partyRooms", params.roomId, "giftBoxes", boxId);
	let senderNextCoins = 0;
	let senderNextLevel = 0;
	let senderNextVipTier = 0;
	let senderNextTotalCoinsSpent = 0;
	const box = {
		id: boxId,
		roomId: params.roomId,
		creatorId: uid,
		creatorName: String(params.creatorName || "Alpha Host").slice(0, 64),
		creatorAvatar: sanitizeStoredAvatarUrl(params.creatorAvatar || "", 6e4, ""),
		totalCoins: safeCoins,
		remainingCoins: safeCoins,
		maxWinners: safeWinners,
		claimedCount: 0,
		claimedByUids: [],
		claims: [],
		message: String(params.message || "Tap fast to win lucky coins! 🎁").slice(0, 120),
		status: "active",
		createdAtMs: nowMs,
		expiresAtMs: nowMs + durationSec * 1e3
	};
	await runTransaction(db, async (tx) => {
		const userSnap = await tx.get(userRef);
		const uData = userSnap.exists() ? userSnap.data() : {};
		const currentCoins = Number(uData.coins || 0);
		if (currentCoins < safeCoins) throw new Error(`Insufficient coins (${currentCoins.toLocaleString()} available).`);
		senderNextCoins = currentCoins - safeCoins;
		const prevSpent = Math.max(0, Number(uData.totalCoinsSpent ?? uData.xp ?? 0));
		const prevLevel = Math.max(0, Number(uData.level ?? 0));
		const prevVipTier = Math.max(0, Number(uData.vipTier ?? 0));
		const prog = calculateGiftProgression({
			currentTotalCoinsSpent: prevSpent,
			currentXp: Number(uData.xp ?? prevSpent),
			currentLevel: prevLevel,
			currentVipTier: prevVipTier,
			coinsAdded: safeCoins
		});
		senderNextTotalCoinsSpent = prog.nextTotalCoinsSpent;
		senderNextLevel = prog.nextLevel;
		senderNextVipTier = prog.nextVipTier;
		if (userSnap.exists()) tx.update(userRef, {
			coins: senderNextCoins,
			totalCoinsSpent: prog.nextTotalCoinsSpent,
			xp: prog.nextXp,
			level: prog.nextLevel,
			vipTier: prog.nextVipTier,
			nextLevelXp: prog.nextLevelXp,
			updatedAt: new Date(nowMs).toISOString()
		});
		tx.set(boxRef, box);
	});
	return {
		box,
		senderNextCoins,
		senderNextLevel,
		senderNextVipTier,
		senderNextTotalCoinsSpent
	};
}
/**
* Atomically claim a random coin share from an active Party Room Gift Box
* and credit the claimed coins directly into the claimant's Firestore wallet.
*/
async function claimPartyGiftBoxFirestore(params) {
	const uid = auth.currentUser?.uid;
	if (!uid) throw new Error("Please sign in to claim Gift Box coins.");
	const boxRef = doc(db, "partyRooms", params.roomId, "giftBoxes", params.boxId);
	const userRef = doc(db, "users", uid);
	let wonCoins = 0;
	let nextBalance = 0;
	await runTransaction(db, async (tx) => {
		const [boxSnap, userSnap] = await Promise.all([tx.get(boxRef), tx.get(userRef)]);
		if (!boxSnap.exists()) throw new Error("This Gift Box is no longer available.");
		const data = boxSnap.data();
		const nowMs = Date.now();
		const claimedUids = Array.isArray(data.claimedByUids) ? data.claimedByUids : [];
		const existingClaims = Array.isArray(data.claims) ? data.claims : [];
		if (claimedUids.includes(uid)) throw new Error("You already claimed coins from this Gift Box!");
		if (data.status !== "active" || data.remainingCoins <= 0 || data.claimedCount >= data.maxWinners || nowMs > data.expiresAtMs) throw new Error("All coins from this Gift Box have already been claimed!");
		const slotsLeft = Math.max(1, data.maxWinners - data.claimedCount);
		if (slotsLeft === 1) wonCoins = data.remainingCoins;
		else {
			const avg = data.remainingCoins / slotsLeft;
			const minShare = Math.max(1, Math.floor(avg * .4));
			const maxShare = Math.max(minShare, Math.min(data.remainingCoins - (slotsLeft - 1), Math.ceil(avg * 1.6)));
			wonCoins = minShare + Math.floor(Math.random() * (maxShare - minShare + 1));
		}
		const nextRemaining = Math.max(0, data.remainingCoins - wonCoins);
		const nextClaimedCount = data.claimedCount + 1;
		const nextStatus = nextRemaining <= 0 || nextClaimedCount >= data.maxWinners ? "finished" : "active";
		const newClaim = {
			userId: uid,
			displayName: String(params.claimerName || "Alpha User").slice(0, 64),
			avatar: sanitizeStoredAvatarUrl(params.claimerAvatar || "", 6e4, ""),
			amount: wonCoins,
			claimedAtMs: nowMs
		};
		tx.update(boxRef, {
			remainingCoins: nextRemaining,
			claimedCount: nextClaimedCount,
			claimedByUids: [...claimedUids, uid],
			claims: [...existingClaims, newClaim].slice(-25),
			status: nextStatus
		});
		const uData = userSnap.exists() ? userSnap.data() : {};
		nextBalance = Number(uData.coins || 0) + wonCoins;
		if (userSnap.exists()) tx.update(userRef, {
			coins: nextBalance,
			updatedAt: new Date(nowMs).toISOString()
		});
	});
	return {
		wonCoins,
		nextBalance
	};
}
function subscribeToPartyGiftBoxes(roomId, onUpdate) {
	if (!roomId || !auth.currentUser?.uid) {
		onUpdate([]);
		return () => {};
	}
	const path = `partyRooms/${roomId}/giftBoxes`;
	const q = query(collection(db, "partyRooms", roomId, "giftBoxes"), orderBy("createdAtMs", "desc"), limit(10));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		})));
	}, (err) => {
		handleSnapshotListenerError(err, OperationType.LIST, path);
	});
}
// src/components/party/PartyGiftBoxModal.tsx
var PRESET_COIN_AMOUNTS = [
	100,
	500,
	1e3,
	5e3
];
var PRESET_WINNERS = [
	3,
	5,
	10,
	15
];
var PartyGiftBoxModal = ({ isOpen, onClose, roomId, currentUserId, currentUserName, currentUserAvatar, currentCoins, activeBoxes, onBoxDropped, onBoxClaimed }) => {
	const [tab, setTab] = (0, import_react.useState)("active");
	const [totalCoins, setTotalCoins] = (0, import_react.useState)(500);
	const [maxWinners, setMaxWinners] = (0, import_react.useState)(5);
	const [message, setMessage] = (0, import_react.useState)("Tap fast to grab lucky coins! 🎁");
	const [isBusy, setIsBusy] = (0, import_react.useState)(false);
	const [claimingId, setClaimingId] = (0, import_react.useState)(null);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [successMsg, setSuccessMsg] = (0, import_react.useState)(null);
	const [nowMs, setNowMs] = (0, import_react.useState)(Date.now());
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		const t = setInterval(() => setNowMs(Date.now()), 1e3);
		return () => clearInterval(t);
	}, [isOpen]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		const hasOpen = activeBoxes.some((b) => b.status === "active" && b.remainingCoins > 0 && b.expiresAtMs > Date.now());
		setTab(hasOpen ? "active" : "drop");
		setErrorMsg(null);
		setSuccessMsg(null);
	}, [isOpen]);
	if (!isOpen) return null;
	const handleDropBox = async (e) => {
		e.preventDefault();
		setErrorMsg(null);
		setSuccessMsg(null);
		if (totalCoins < 50) {
			setErrorMsg("Minimum Gift Box amount is 50 Coins.");
			return;
		}
		if (totalCoins > currentCoins) {
			setErrorMsg(`Not enough coins! You have ${formatGiftNumber(currentCoins)} Coins.`);
			return;
		}
		setIsBusy(true);
		try {
			const res = await createPartyGiftBoxFirestore({
				roomId,
				creatorName: currentUserName,
				creatorAvatar: currentUserAvatar,
				totalCoins,
				maxWinners,
				durationSec: 90,
				message
			});
			onBoxDropped?.(res);
			setSuccessMsg(`Gift Box (${formatGiftNumber(totalCoins)} Coins) dropped! Everyone in the room can tap to claim!`);
			setTab("active");
		} catch (err) {
			setErrorMsg(err instanceof Error ? err.message : "Could not drop Gift Box.");
		} finally {
			setIsBusy(false);
		}
	};
	const handleClaimBox = async (box) => {
		setErrorMsg(null);
		setSuccessMsg(null);
		setClaimingId(box.id);
		try {
			const res = await claimPartyGiftBoxFirestore({
				roomId,
				boxId: box.id,
				claimerName: currentUserName,
				claimerAvatar: currentUserAvatar
			});
			onBoxClaimed?.({
				...res,
				box
			});
			setSuccessMsg(`🎉 You won +${formatGiftNumber(res.wonCoins)} Coins from ${box.creatorName}'s Gift Box!`);
		} catch (err) {
			setErrorMsg(err instanceof Error ? err.message : "Could not claim Gift Box.");
		} finally {
			setClaimingId(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		onClick: onClose,
		className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-md max-h-[88dvh] rounded-t-3xl sm:rounded-3xl bg-gradient-to-b from-[#231040] via-[#140A26] to-[#0A0515] border border-amber-400/40 shadow-2xl flex flex-col overflow-hidden text-white",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3.5 border-b border-white/10 flex items-center justify-between gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 via-orange-500 to-pink-500 flex items-center justify-center shadow-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-5 h-5 text-white" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-black text-white",
							children: "Lucky Gift Box"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[10.5px] text-amber-200/80",
							children: [
								"Wallet: ",
								formatGiftNumber(currentCoins),
								" Coins • Counts toward Level & VIP"
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 pt-3 pb-2 grid grid-cols-2 gap-1.5 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setTab("active"),
						className: `h-9 rounded-xl text-xs font-black cursor-pointer ${tab === "active" ? "bg-gradient-to-r from-amber-400 to-orange-500 text-black" : "bg-white/5 text-zinc-300 hover:bg-white/10"}`,
						children: [
							"Room Boxes (",
							activeBoxes.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setTab("drop"),
						className: `h-9 rounded-xl text-xs font-black cursor-pointer ${tab === "drop" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white" : "bg-white/5 text-zinc-300 hover:bg-white/10"}`,
						children: "Drop Gift Box 🎁"
					})]
				}),
				errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-4 mt-1 p-2.5 rounded-xl bg-rose-500/15 border border-rose-400/40 text-[11px] text-rose-200 font-semibold",
					children: errorMsg
				}),
				successMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-4 mt-1 p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-[11px] text-emerald-200 font-semibold",
					children: successMsg
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto px-4 py-3 space-y-3",
					children: tab === "active" ? activeBoxes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-10 px-4 rounded-2xl bg-white/[0.03] border border-dashed border-amber-400/25 text-center space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-9 h-9 text-amber-300 mx-auto" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-black text-white",
								children: "No Gift Boxes in this Room Yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400",
								children: "Drop a Lucky Gift Box to reward everyone in the party room and boost your Gifting Level!"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setTab("drop"),
								className: "px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-black text-xs font-black cursor-pointer",
								children: "Drop First Gift Box"
							})
						]
					}) : activeBoxes.map((box) => {
						const secondsLeft = Math.max(0, Math.ceil((box.expiresAtMs - nowMs) / 1e3));
						const alreadyClaimed = box.claimedByUids?.includes(currentUserId);
						const isOpenBox = box.status === "active" && box.remainingCoins > 0 && box.claimedCount < box.maxWinners && secondsLeft > 0;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `p-3.5 rounded-2xl border space-y-2.5 ${isOpenBox ? "bg-gradient-to-br from-amber-500/20 via-[#22123F] to-[#140A26] border-amber-400/50 shadow-lg" : "bg-[#150D29] border-white/10 opacity-80"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-black text-amber-300 truncate",
												children: [box.creatorName, "'s Gift Box"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `px-1.5 py-0.5 rounded text-[9px] font-black uppercase ${isOpenBox ? "bg-emerald-500/25 text-emerald-300" : "bg-zinc-700 text-zinc-300"}`,
												children: isOpenBox ? "LIVE" : "ENDED"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-200 mt-0.5",
											children: box.message
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-sm font-black text-amber-300 flex items-center gap-1 justify-end",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatGiftNumber(box.totalCoins) })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[9.5px] text-zinc-400 flex items-center gap-1 justify-end",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isOpenBox ? `${secondsLeft}s left` : "Finished" })]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-[10.5px] text-zinc-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3 h-3 text-purple-300" }),
											"Claimed ",
											box.claimedCount,
											"/",
											box.maxWinners
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Remaining: ",
										formatGiftNumber(box.remainingCoins),
										" Coins"
									] })]
								}),
								isOpenBox ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: alreadyClaimed || claimingId === box.id,
									onClick: () => handleClaimBox(box),
									className: `w-full h-10 rounded-xl text-xs font-black uppercase tracking-wide cursor-pointer transition-all ${alreadyClaimed ? "bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 cursor-default" : "bg-gradient-to-r from-amber-400 via-orange-400 to-pink-500 text-black shadow-lg active:scale-95"}`,
									children: alreadyClaimed ? "Claimed ✓" : claimingId === box.id ? "Opening Box..." : "Tap to Open & Win Coins! 🎁"
								}) : null,
								Array.isArray(box.claims) && box.claims.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-white/10 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10px] font-bold text-zinc-400 flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-3 h-3 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Winners" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-1.5",
										children: box.claims.slice(0, 6).map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-2 py-0.5 rounded-lg bg-white/5 border border-white/10 text-[10px] text-zinc-200",
											children: [
												c.displayName,
												": ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "text-amber-300",
													children: ["+", formatGiftNumber(c.amount)]
												})
											]
										}, `${c.userId}_${idx}`))
									})]
								})
							]
						}, box.id);
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleDropBox,
						className: "space-y-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[10.5px] font-bold uppercase tracking-wider text-zinc-400 block mb-1.5",
									children: "Total Coins in Box"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-4 gap-1.5 mb-2",
									children: PRESET_COIN_AMOUNTS.map((amt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTotalCoins(amt),
										className: `h-9 rounded-xl text-xs font-black border cursor-pointer ${totalCoins === amt ? "bg-amber-400 text-black border-amber-300" : "bg-white/5 text-white border-white/10 hover:bg-white/10"}`,
										children: formatGiftNumber(amt)
									}, amt))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 50,
									step: 50,
									value: totalCoins,
									onChange: (e) => setTotalCoins(Math.max(0, Number(e.target.value) || 0)),
									className: "w-full h-10 rounded-xl bg-[#0D071A] border border-white/15 px-3 text-xs text-white focus:outline-none focus:border-amber-400",
									placeholder: "Custom coin amount (min 50)"
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[10.5px] font-bold uppercase tracking-wider text-zinc-400 block mb-1.5",
								children: "Number of Lucky Winners"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-4 gap-1.5",
								children: PRESET_WINNERS.map((cnt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setMaxWinners(cnt),
									className: `h-9 rounded-xl text-xs font-black border cursor-pointer ${maxWinners === cnt ? "bg-[#7928CA] text-white border-[#C084FC]" : "bg-white/5 text-zinc-200 border-white/10 hover:bg-white/10"}`,
									children: [cnt, " Users"]
								}, cnt))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[10.5px] font-bold uppercase tracking-wider text-zinc-400 block mb-1.5",
								children: "Greeting Message"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 100,
								value: message,
								onChange: (e) => setMessage(e.target.value),
								className: "w-full h-10 rounded-xl bg-[#0D071A] border border-white/15 px-3 text-xs text-white focus:outline-none focus:border-amber-400"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: isBusy || totalCoins > currentCoins,
								className: "w-full h-11 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 text-black text-xs font-black uppercase tracking-wider shadow-xl cursor-pointer disabled:opacity-50",
								children: isBusy ? "Dropping Gift Box..." : `Drop ${formatGiftNumber(totalCoins)} Coins Gift Box 🎁`
							})
						]
					})
				})
			]
		})
	});
};
// src/components/party/PartyLudoGameModal.tsx
var MAIN_TRACK = [
	[6, 1],
	[6, 2],
	[6, 3],
	[6, 4],
	[6, 5],
	[5, 6],
	[4, 6],
	[3, 6],
	[2, 6],
	[1, 6],
	[0, 6],
	[0, 7],
	[0, 8],
	[1, 8],
	[2, 8],
	[3, 8],
	[4, 8],
	[5, 8],
	[6, 9],
	[6, 10],
	[6, 11],
	[6, 12],
	[6, 13],
	[6, 14],
	[7, 14],
	[8, 14],
	[8, 13],
	[8, 12],
	[8, 11],
	[8, 10],
	[8, 9],
	[9, 8],
	[10, 8],
	[11, 8],
	[12, 8],
	[13, 8],
	[14, 8],
	[14, 7],
	[14, 6],
	[13, 6],
	[12, 6],
	[11, 6],
	[10, 6],
	[9, 6],
	[8, 5],
	[8, 4],
	[8, 3],
	[8, 2],
	[8, 1],
	[8, 0],
	[7, 0],
	[6, 0]
];
var HOME_STRETCH = {
	red: [
		[7, 1],
		[7, 2],
		[7, 3],
		[7, 4],
		[7, 5]
	],
	green: [
		[1, 7],
		[2, 7],
		[3, 7],
		[4, 7],
		[5, 7]
	],
	yellow: [
		[7, 13],
		[7, 12],
		[7, 11],
		[7, 10],
		[7, 9]
	],
	blue: [
		[13, 7],
		[12, 7],
		[11, 7],
		[10, 7],
		[9, 7]
	]
};
var YARD_SLOTS = {
	red: [
		[2, 2],
		[2, 3],
		[3, 2],
		[3, 3]
	],
	green: [
		[2, 11],
		[2, 12],
		[3, 11],
		[3, 12]
	],
	yellow: [
		[11, 11],
		[11, 12],
		[12, 11],
		[12, 12]
	],
	blue: [
		[11, 2],
		[11, 3],
		[12, 2],
		[12, 3]
	]
};
var SAFE_TRACK_INDICES = /* @__PURE__ */ new Set([
	0,
	8,
	13,
	21,
	26,
	34,
	39,
	47
]);
var COLOR_START_INDEX = {
	red: 0,
	green: 13,
	yellow: 26,
	blue: 39
};
function playLudoSfx(type, enabled) {
	if (!enabled || typeof window === "undefined") return;
	try {
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return;
		const ctx = new AudioCtx();
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.connect(gain);
		gain.connect(ctx.destination);
		const now = ctx.currentTime;
		if (type === "dice") {
			osc.type = "triangle";
			osc.frequency.setValueAtTime(340, now);
			osc.frequency.exponentialRampToValueAtTime(620, now + .08);
			gain.gain.setValueAtTime(.12, now);
			gain.gain.exponentialRampToValueAtTime(.001, now + .1);
			osc.start(now);
			osc.stop(now + .11);
		} else if (type === "move") {
			osc.type = "sine";
			osc.frequency.setValueAtTime(520, now);
			osc.frequency.exponentialRampToValueAtTime(760, now + .07);
			gain.gain.setValueAtTime(.1, now);
			gain.gain.exponentialRampToValueAtTime(.001, now + .08);
			osc.start(now);
			osc.stop(now + .09);
		} else if (type === "capture") {
			osc.type = "sawtooth";
			osc.frequency.setValueAtTime(680, now);
			osc.frequency.exponentialRampToValueAtTime(220, now + .22);
			gain.gain.setValueAtTime(.14, now);
			gain.gain.exponentialRampToValueAtTime(.001, now + .24);
			osc.start(now);
			osc.stop(now + .25);
		} else {
			osc.type = "triangle";
			osc.frequency.setValueAtTime(523, now);
			osc.frequency.setValueAtTime(659, now + .12);
			osc.frequency.setValueAtTime(784, now + .24);
			osc.frequency.setValueAtTime(1046, now + .36);
			gain.gain.setValueAtTime(.14, now);
			gain.gain.exponentialRampToValueAtTime(.001, now + .55);
			osc.start(now);
			osc.stop(now + .56);
		}
		setTimeout(() => ctx.close().catch(() => {}), 700);
	} catch {}
}
function getTokenBoardCoords(color, tokenIdx, step) {
	if (step < 0) return YARD_SLOTS[color][tokenIdx];
	if (step >= 56) {
		if (color === "red") return [7, 6];
		if (color === "green") return [6, 7];
		if (color === "yellow") return [7, 8];
		return [8, 7];
	}
	if (step >= 51) return HOME_STRETCH[color][step - 51];
	return MAIN_TRACK[(COLOR_START_INDEX[color] + step) % 52];
}
function getTrackIndex(color, step) {
	if (step < 0 || step >= 51) return null;
	return (COLOR_START_INDEX[color] + step) % 52;
}
var PartyLudoGameModal = ({ isOpen, onClose, playerName, roomTitle }) => {
	const [mode, setMode] = (0, import_react.useState)("2p_ai");
	const [soundOn, setSoundOn] = (0, import_react.useState)(true);
	const [turnIdx, setTurnIdx] = (0, import_react.useState)(0);
	const [diceValue, setDiceValue] = (0, import_react.useState)(null);
	const [isRolling, setIsRolling] = (0, import_react.useState)(false);
	const [winner, setWinner] = (0, import_react.useState)(null);
	const [statusText, setStatusText] = (0, import_react.useState)("Roll the dice to start!");
	const [tokens, setTokens] = (0, import_react.useState)({
		red: [
			-1,
			-1,
			-1,
			-1
		],
		green: [
			-1,
			-1,
			-1,
			-1
		],
		yellow: [
			-1,
			-1,
			-1,
			-1
		],
		blue: [
			-1,
			-1,
			-1,
			-1
		]
	});
	const players = (0, import_react.useMemo)(() => {
		const shortYou = (playerName || "You").slice(0, 12);
		if (mode === "2p_ai") return [{
			color: "red",
			label: shortYou,
			isBot: false,
			hex: "#EF4444",
			bgClass: "bg-red-500",
			borderClass: "border-red-300",
			startIndex: 0
		}, {
			color: "yellow",
			label: "Alpha Bot",
			isBot: true,
			hex: "#EAB308",
			bgClass: "bg-amber-400",
			borderClass: "border-amber-200",
			startIndex: 26
		}];
		if (mode === "2p_pass") return [{
			color: "red",
			label: shortYou,
			isBot: false,
			hex: "#EF4444",
			bgClass: "bg-red-500",
			borderClass: "border-red-300",
			startIndex: 0
		}, {
			color: "yellow",
			label: "Friend 2",
			isBot: false,
			hex: "#EAB308",
			bgClass: "bg-amber-400",
			borderClass: "border-amber-200",
			startIndex: 26
		}];
		if (mode === "4p_pass") return [
			{
				color: "red",
				label: shortYou,
				isBot: false,
				hex: "#EF4444",
				bgClass: "bg-red-500",
				borderClass: "border-red-300",
				startIndex: 0
			},
			{
				color: "green",
				label: "Player 2",
				isBot: false,
				hex: "#22C55E",
				bgClass: "bg-emerald-500",
				borderClass: "border-emerald-300",
				startIndex: 13
			},
			{
				color: "yellow",
				label: "Player 3",
				isBot: false,
				hex: "#EAB308",
				bgClass: "bg-amber-400",
				borderClass: "border-amber-200",
				startIndex: 26
			},
			{
				color: "blue",
				label: "Player 4",
				isBot: false,
				hex: "#3B82F6",
				bgClass: "bg-blue-500",
				borderClass: "border-blue-300",
				startIndex: 39
			}
		];
		return [
			{
				color: "red",
				label: shortYou,
				isBot: false,
				hex: "#EF4444",
				bgClass: "bg-red-500",
				borderClass: "border-red-300",
				startIndex: 0
			},
			{
				color: "green",
				label: "Bot Green",
				isBot: true,
				hex: "#22C55E",
				bgClass: "bg-emerald-500",
				borderClass: "border-emerald-300",
				startIndex: 13
			},
			{
				color: "yellow",
				label: "Bot Gold",
				isBot: true,
				hex: "#EAB308",
				bgClass: "bg-amber-400",
				borderClass: "border-amber-200",
				startIndex: 26
			},
			{
				color: "blue",
				label: "Bot Blue",
				isBot: true,
				hex: "#3B82F6",
				bgClass: "bg-blue-500",
				borderClass: "border-blue-300",
				startIndex: 39
			}
		];
	}, [mode, playerName]);
	const activePlayer = players[turnIdx % players.length];
	const botTimerRef = (0, import_react.useRef)(null);
	const resetGame = (nextMode = mode) => {
		if (botTimerRef.current) clearTimeout(botTimerRef.current);
		setMode(nextMode);
		setTokens({
			red: [
				-1,
				-1,
				-1,
				-1
			],
			green: [
				-1,
				-1,
				-1,
				-1
			],
			yellow: [
				-1,
				-1,
				-1,
				-1
			],
			blue: [
				-1,
				-1,
				-1,
				-1
			]
		});
		setTurnIdx(0);
		setDiceValue(null);
		setIsRolling(false);
		setWinner(null);
		setStatusText("Roll the dice to start!");
	};
	const getMovableTokenIndices = (color, roll, state = tokens) => {
		const arr = state[color];
		const movable = [];
		arr.forEach((step, idx) => {
			if (step === -1 && roll === 6) movable.push(idx);
			else if (step >= 0 && step < 56 && step + roll <= 56) movable.push(idx);
		});
		return movable;
	};
	const movableIndices = (0, import_react.useMemo)(() => {
		if (!diceValue || winner) return [];
		return getMovableTokenIndices(activePlayer.color, diceValue, tokens);
	}, [
		diceValue,
		winner,
		activePlayer.color,
		tokens
	]);
	const advanceTurn = (extraTurn, msg) => {
		setDiceValue(null);
		setStatusText(msg);
		if (!extraTurn) setTurnIdx((prev) => (prev + 1) % players.length);
	};
	const moveToken = (tokenIdx, rollVal) => {
		if (winner) return;
		const color = activePlayer.color;
		const currentStep = tokens[color][tokenIdx];
		const nextStep = currentStep === -1 ? 0 : currentStep + rollVal;
		if (nextStep > 56) return;
		const nextTokens = {
			red: [...tokens.red],
			green: [...tokens.green],
			yellow: [...tokens.yellow],
			blue: [...tokens.blue]
		};
		nextTokens[color][tokenIdx] = nextStep;
		let capturedOpponent = false;
		const landedTrack = getTrackIndex(color, nextStep);
		if (landedTrack !== null && !SAFE_TRACK_INDICES.has(landedTrack)) players.forEach((p) => {
			if (p.color === color) return;
			nextTokens[p.color] = nextTokens[p.color].map((oppStep) => {
				if (getTrackIndex(p.color, oppStep) === landedTrack) {
					capturedOpponent = true;
					return -1;
				}
				return oppStep;
			});
		});
		setTokens(nextTokens);
		const reachedHome = nextStep === 56;
		if (nextTokens[color].every((s) => s === 56)) {
			playLudoSfx("win", soundOn);
			setWinner(activePlayer);
			setDiceValue(null);
			setStatusText(`🏆 ${activePlayer.label} wins the Ludo match!`);
			return;
		}
		if (capturedOpponent) {
			playLudoSfx("capture", soundOn);
			advanceTurn(true, `💥 ${activePlayer.label} captured a piece! Bonus roll!`);
		} else if (reachedHome) {
			playLudoSfx("win", soundOn);
			advanceTurn(true, `🎯 ${activePlayer.label} reached Home! Bonus roll!`);
		} else if (rollVal === 6) {
			playLudoSfx("move", soundOn);
			advanceTurn(true, `🎲 ${activePlayer.label} rolled 6! Roll again!`);
		} else {
			playLudoSfx("move", soundOn);
			const nextPlayer = players[(turnIdx + 1) % players.length];
			advanceTurn(false, `${nextPlayer.label}'s turn — tap Roll!`);
		}
	};
	const handleRollDice = () => {
		if (isRolling || diceValue !== null || winner) return;
		setIsRolling(true);
		playLudoSfx("dice", soundOn);
		setTimeout(() => {
			const rolled = 1 + Math.floor(Math.random() * 6);
			setIsRolling(false);
			const valid = getMovableTokenIndices(activePlayer.color, rolled, tokens);
			if (valid.length === 0) {
				setDiceValue(rolled);
				setStatusText(`${activePlayer.label} rolled ${rolled} — no valid moves.`);
				botTimerRef.current = setTimeout(() => {
					const nextPlayer = players[(turnIdx + 1) % players.length];
					advanceTurn(false, `${nextPlayer.label}'s turn!`);
				}, 700);
			} else if (valid.length === 1 && !activePlayer.isBot) {
				setDiceValue(rolled);
				setStatusText(`${activePlayer.label} rolled ${rolled}!`);
				botTimerRef.current = setTimeout(() => moveToken(valid[0], rolled), 360);
			} else {
				setDiceValue(rolled);
				setStatusText(`${activePlayer.label} rolled ${rolled} — pick a glowing token!`);
			}
		}, 340);
	};
	(0, import_react.useEffect)(() => {
		if (!isOpen || winner || !activePlayer.isBot) return;
		if (diceValue === null && !isRolling) botTimerRef.current = setTimeout(() => {
			handleRollDice();
		}, 650);
		else if (diceValue !== null && movableIndices.length > 0) botTimerRef.current = setTimeout(() => {
			const chosen = movableIndices.find((idx) => tokens[activePlayer.color][idx] + diceValue === 56) ?? movableIndices.find((idx) => tokens[activePlayer.color][idx] === -1) ?? movableIndices.reduce((best, idx) => tokens[activePlayer.color][idx] > tokens[activePlayer.color][best] ? idx : best);
			moveToken(chosen, diceValue);
		}, 650);
		return () => {
			if (botTimerRef.current) clearTimeout(botTimerRef.current);
		};
	}, [
		isOpen,
		winner,
		activePlayer,
		diceValue,
		isRolling,
		movableIndices.length
	]);
	if (!isOpen) return null;
	const tokensByCell = /* @__PURE__ */ new Map();
	players.forEach((p) => {
		tokens[p.color].forEach((step, idx) => {
			const [r, c] = getTokenBoardCoords(p.color, idx, step);
			const key = `${r}_${c}`;
			const list = tokensByCell.get(key) || [];
			list.push({
				color: p.color,
				idx,
				hex: p.hex,
				canMove: !p.isBot && p.color === activePlayer.color && diceValue !== null && movableIndices.includes(idx)
			});
			tokensByCell.set(key, list);
		});
	});
	const getCellStyle = (r, c) => {
		if (r < 6 && c < 6) return { bg: r >= 1 && r <= 4 && c >= 1 && c <= 4 ? "bg-white/95" : "bg-red-600" };
		if (r < 6 && c > 8) return { bg: r >= 1 && r <= 4 && c >= 10 && c <= 13 ? "bg-white/95" : "bg-emerald-600" };
		if (r > 8 && c > 8) return { bg: r >= 10 && r <= 13 && c >= 10 && c <= 13 ? "bg-white/95" : "bg-amber-500" };
		if (r > 8 && c < 6) return { bg: r >= 10 && r <= 13 && c >= 1 && c <= 4 ? "bg-white/95" : "bg-blue-600" };
		if (r >= 6 && r <= 8 && c >= 6 && c <= 8) {
			if (r === 7 && c === 7) return { bg: "bg-gradient-to-br from-amber-300 via-pink-500 to-purple-600" };
			if (r === 7 && c === 6) return { bg: "bg-red-500/90" };
			if (r === 6 && c === 7) return { bg: "bg-emerald-500/90" };
			if (r === 7 && c === 8) return { bg: "bg-amber-400/90" };
			if (r === 8 && c === 7) return { bg: "bg-blue-500/90" };
			return { bg: "bg-[#1D1338]" };
		}
		if (r === 7 && c >= 1 && c <= 5) return { bg: "bg-red-500/80" };
		if (c === 7 && r >= 1 && r <= 5) return { bg: "bg-emerald-500/80" };
		if (r === 7 && c >= 9 && c <= 13) return { bg: "bg-amber-400/80" };
		if (c === 7 && r >= 9 && r <= 13) return { bg: "bg-blue-500/80" };
		if (r === 6 && c === 1) return {
			bg: "bg-red-500",
			star: true
		};
		if (r === 1 && c === 8) return {
			bg: "bg-emerald-500",
			star: true
		};
		if (r === 8 && c === 13) return {
			bg: "bg-amber-400",
			star: true
		};
		if (r === 13 && c === 6) return {
			bg: "bg-blue-500",
			star: true
		};
		if (r === 2 && c === 6 || r === 6 && c === 12 || r === 12 && c === 8 || r === 8 && c === 2) return {
			bg: "bg-purple-200",
			star: true
		};
		return { bg: "bg-white/95" };
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		onClick: onClose,
		className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-3",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-md max-h-[94dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-gradient-to-b from-[#1E103A] via-[#120826] to-[#0A0515] border border-[#A855F7]/40 shadow-2xl p-3.5 text-white space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dices, { className: "w-5 h-5 text-white" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-black truncate",
								children: "Party Ludo Arena"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-zinc-400 truncate",
								children: roomTitle || "Alpha Mate Party Room"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSoundOn((s) => !s),
								className: "w-8 h-8 rounded-xl bg-white/10 hover:bg-white/15 flex items-center justify-center text-zinc-200 cursor-pointer",
								title: "Toggle sound",
								children: soundOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4 text-rose-400" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => resetGame(mode),
								className: "w-8 h-8 rounded-xl bg-white/10 hover:bg-white/15 flex items-center justify-center text-zinc-200 cursor-pointer",
								title: "Restart match",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								className: "w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-4 gap-1 rounded-xl bg-black/30 p-1 border border-white/10",
					children: [
						{
							id: "2p_ai",
							label: "2P Bot",
							icon: Bot
						},
						{
							id: "4p_ai",
							label: "4P Bot",
							icon: Bot
						},
						{
							id: "2p_pass",
							label: "2P Live",
							icon: Users
						},
						{
							id: "4p_pass",
							label: "4P Live",
							icon: Users
						}
					].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => resetGame(m.id),
						className: `h-8 rounded-lg text-[10px] font-black transition-all cursor-pointer ${mode === m.id ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow" : "text-zinc-400 hover:text-white"}`,
						children: m.label
					}, m.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-full aspect-square rounded-2xl overflow-hidden border-2 border-amber-400/50 shadow-2xl bg-[#110A22] grid grid-cols-[repeat(15,minmax(0,1fr))] grid-rows-[repeat(15,minmax(0,1fr))]",
					children: Array.from({ length: 225 }).map((_, flatIdx) => {
						const r = Math.floor(flatIdx / 15);
						const c = flatIdx % 15;
						const style = getCellStyle(r, c);
						const cellTokens = tokensByCell.get(`${r}_${c}`) || [];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `relative border-[0.5px] border-black/15 flex items-center justify-center ${style.bg}`,
							children: [
								style.star && cellTokens.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] text-amber-600 font-black select-none leading-none",
									children: "★"
								}),
								r === 7 && c === 7 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-3.5 h-3.5 text-white drop-shadow" }),
								cellTokens.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-0 flex flex-wrap items-center justify-center gap-[1px] p-[1px]",
									children: cellTokens.map((tk) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: !tk.canMove,
										onClick: () => tk.canMove && diceValue && moveToken(tk.idx, diceValue),
										style: { backgroundColor: tk.hex },
										className: `rounded-full border-2 border-white shadow-md transition-transform ${cellTokens.length > 1 ? "w-2.5 h-2.5" : "w-4 h-4"} ${tk.canMove ? "ring-2 ring-amber-300 animate-bounce scale-110 cursor-pointer z-10" : "cursor-default"}`,
										title: `${tk.color} token ${tk.idx + 1}`
									}, `${tk.color}_${tk.idx}`))
								})
							]
						}, `${r}_${c}`);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3 rounded-2xl bg-[#180E32] border border-white/10 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-3 h-3 rounded-full border border-white shrink-0",
								style: { backgroundColor: activePlayer.hex }
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-black text-white truncate",
								children: winner ? `Winner: ${winner.label}` : `${activePlayer.label}'s Turn`
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-300 mt-0.5 line-clamp-2",
							children: statusText
						})]
					}), winner ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => resetGame(mode),
						className: "h-12 px-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-black text-xs font-black uppercase cursor-pointer shrink-0",
						children: "Play Again"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: activePlayer.isBot || isRolling || diceValue !== null,
						onClick: handleRollDice,
						className: `h-12 min-w-[84px] px-3 rounded-2xl font-black text-sm flex items-center justify-center gap-1.5 shadow-lg transition-all cursor-pointer shrink-0 ${activePlayer.isBot || diceValue !== null ? "bg-white/10 text-zinc-300" : "bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 text-black active:scale-95"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dices, { className: `w-5 h-5 ${isRolling ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isRolling ? "..." : diceValue ?? "ROLL" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 sm:grid-cols-4 gap-1.5",
					children: players.map((p, idx) => {
						const homeCount = tokens[p.color].filter((s) => s === 56).length;
						const isTurn = !winner && turnIdx % players.length === idx;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `px-2.5 py-1.5 rounded-xl border flex items-center justify-between text-[10.5px] ${isTurn ? "bg-[#2A1752] border-amber-400/60 text-white" : "bg-white/[0.03] border-white/10 text-zinc-400"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1.5 truncate font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-2.5 h-2.5 rounded-full shrink-0",
									style: { backgroundColor: p.hex }
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: p.label
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-black text-amber-300 shrink-0",
								children: [homeCount, "/4"]
							})]
						}, p.color);
					})
				})
			]
		})
	});
};
// src/components/party/VipEntryBannerOverlay.tsx
function getVipEntryStyleProfile(vipTier) {
	const clampedTier = Math.max(1, Math.min(12, Math.floor(Number(vipTier) || 1)));
	const config = VIP_TIER_CONFIGS.find((c) => c.tier === clampedTier) || VIP_TIER_CONFIGS[0];
	if (clampedTier >= 9) {
		const accentHex = clampedTier === 9 ? "#BAE6FD" : clampedTier === 11 ? "#E879F9" : "#FDE047";
		const secondaryHex = clampedTier === 9 ? "#38BDF8" : clampedTier === 11 ? "#FACC15" : "#EC4899";
		return {
			prestigeClass: "sovereign",
			tierName: config.name,
			tierLabel: `VIP ${clampedTier}`,
			accentHex,
			secondaryHex,
			borderRgba: clampedTier === 9 ? "rgba(186, 230, 253, 0.5)" : clampedTier === 11 ? "rgba(232, 121, 249, 0.5)" : "rgba(253, 224, 71, 0.58)",
			surfaceGradient: clampedTier === 9 ? "linear-gradient(105deg, rgba(11, 22, 42, 0.95) 0%, rgba(16, 36, 68, 0.92) 55%, rgba(10, 18, 34, 0.95) 100%)" : clampedTier === 11 ? "linear-gradient(105deg, rgba(24, 10, 44, 0.95) 0%, rgba(50, 16, 82, 0.92) 55%, rgba(22, 10, 36, 0.95) 100%)" : "linear-gradient(105deg, rgba(24, 14, 10, 0.96) 0%, rgba(56, 26, 16, 0.92) 52%, rgba(28, 12, 34, 0.95) 100%)",
			sheenGradient: `linear-gradient(90deg, transparent 0%, ${accentHex}40 48%, rgba(255,255,255,0.45) 54%, transparent 100%)`,
			durationMs: 5200
		};
	}
	if (clampedTier >= 6) {
		const accentHex = clampedTier === 6 ? "#34D399" : clampedTier === 7 ? "#F87171" : "#C084FC";
		const secondaryHex = clampedTier === 6 ? "#10B981" : clampedTier === 7 ? "#F97316" : "#FACC15";
		return {
			prestigeClass: "imperial",
			tierName: config.name,
			tierLabel: `VIP ${clampedTier}`,
			accentHex,
			secondaryHex,
			borderRgba: clampedTier === 6 ? "rgba(52, 211, 153, 0.48)" : clampedTier === 7 ? "rgba(248, 113, 113, 0.5)" : "rgba(192, 132, 252, 0.5)",
			surfaceGradient: clampedTier === 6 ? "linear-gradient(105deg, rgba(8, 28, 24, 0.95) 0%, rgba(12, 46, 38, 0.92) 55%, rgba(8, 22, 20, 0.95) 100%)" : clampedTier === 7 ? "linear-gradient(105deg, rgba(34, 10, 16, 0.95) 0%, rgba(62, 16, 24, 0.92) 55%, rgba(28, 9, 16, 0.95) 100%)" : "linear-gradient(105deg, rgba(22, 10, 42, 0.95) 0%, rgba(44, 18, 76, 0.92) 55%, rgba(18, 10, 34, 0.95) 100%)",
			sheenGradient: `linear-gradient(90deg, transparent 0%, ${accentHex}38 50%, transparent 100%)`,
			durationMs: 4700
		};
	}
	if (clampedTier === 1 || clampedTier === 2) {
		const accentHex = clampedTier === 1 ? "#F59E0B" : "#E2E8F0";
		const secondaryHex = clampedTier === 1 ? "#FCD34D" : "#38BDF8";
		return {
			prestigeClass: "royal",
			tierName: config.name,
			tierLabel: `VIP ${clampedTier}`,
			accentHex,
			secondaryHex,
			borderRgba: clampedTier === 1 ? "rgba(245, 158, 11, 0.48)" : "rgba(226, 232, 240, 0.5)",
			surfaceGradient: clampedTier === 1 ? "linear-gradient(105deg, rgba(28, 16, 10, 0.94) 0%, rgba(52, 28, 14, 0.9) 55%, rgba(22, 12, 10, 0.94) 100%)" : "linear-gradient(105deg, rgba(14, 20, 36, 0.94) 0%, rgba(26, 40, 68, 0.9) 55%, rgba(12, 18, 32, 0.94) 100%)",
			sheenGradient: `linear-gradient(90deg, transparent 0%, ${accentHex}34 50%, transparent 100%)`,
			durationMs: 4e3
		};
	}
	const accentHex = clampedTier === 3 ? "#FACC15" : clampedTier === 4 ? "#38BDF8" : "#60A5FA";
	const secondaryHex = clampedTier === 3 ? "#F59E0B" : clampedTier === 4 ? "#7DD3FC" : "#3B82F6";
	return {
		prestigeClass: "royal",
		tierName: config.name,
		tierLabel: `VIP ${clampedTier}`,
		accentHex,
		secondaryHex,
		borderRgba: clampedTier === 3 ? "rgba(250, 204, 21, 0.45)" : clampedTier === 4 ? "rgba(56, 189, 248, 0.45)" : "rgba(96, 165, 250, 0.45)",
		surfaceGradient: clampedTier === 3 ? "linear-gradient(105deg, rgba(26, 18, 10, 0.94) 0%, rgba(48, 32, 12, 0.9) 55%, rgba(20, 14, 10, 0.94) 100%)" : "linear-gradient(105deg, rgba(10, 18, 38, 0.94) 0%, rgba(16, 32, 66, 0.9) 55%, rgba(10, 16, 32, 0.94) 100%)",
		sheenGradient: `linear-gradient(90deg, transparent 0%, ${accentHex}34 50%, transparent 100%)`,
		durationMs: 4300
	};
}
/** Crisp geometric tier crest emblem rendered on the right edge of the banner */
var VipPrestigeCrest = ({ prestigeClass, accentHex, secondaryHex }) => {
	if (prestigeClass === "sovereign") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 44 36",
		className: "w-10 h-8 shrink-0",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: "vipCrestSov",
				x1: "0",
				y1: "0",
				x2: "1",
				y2: "1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "0%",
					stopColor: accentHex
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "100%",
					stopColor: secondaryHex
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M2 19 L11 13 L9 20 L13 24 L4 23 Z M42 19 L33 13 L35 20 L31 24 L40 23 Z",
				fill: "url(#vipCrestSov)",
				opacity: "0.72"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M12 24 L10 11 L17 16 L22 7 L27 16 L34 11 L32 24 Z",
				fill: "url(#vipCrestSov)",
				stroke: "#FFFFFF",
				strokeOpacity: "0.45",
				strokeWidth: "0.9",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "12",
				y: "25.5",
				width: "20",
				height: "2.6",
				rx: "1.3",
				fill: accentHex
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "22",
				cy: "18",
				r: "2.1",
				fill: "#FFFFFF",
				opacity: "0.9"
			})
		]
	});
	if (prestigeClass === "imperial") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 38 36",
		className: "w-8 h-8 shrink-0",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: "vipCrestImp",
				x1: "0",
				y1: "0",
				x2: "1",
				y2: "1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "0%",
					stopColor: accentHex
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "100%",
					stopColor: secondaryHex
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				points: "19,4 31,14 19,32 7,14",
				fill: "url(#vipCrestImp)",
				fillOpacity: "0.22",
				stroke: accentHex,
				strokeWidth: "1.4",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				points: "19,9 26,15 19,26 12,15",
				fill: "url(#vipCrestImp)",
				opacity: "0.9"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M7 14 L31 14",
				stroke: "#FFFFFF",
				strokeOpacity: "0.45",
				strokeWidth: "0.9"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 36 36",
		className: "w-8 h-8 shrink-0",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M18 5 L21.4 13.4 L30 14.2 L23.5 19.8 L25.5 28.4 L18 23.8 L10.5 28.4 L12.5 19.8 L6 14.2 L14.6 13.4 Z",
			fill: accentHex,
			fillOpacity: "0.22",
			stroke: accentHex,
			strokeWidth: "1.4",
			strokeLinejoin: "round"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "18",
			cy: "18",
			r: "3",
			fill: accentHex
		})]
	});
};
/**
* Non-blocking VIP Entry Animation Overlay for Party Rooms.
* Sits in a dedicated upper-stage lane (z-[42], pointer-events-none) so it
* never overlaps header controls, seats, comments, or full-screen gift effects.
*/
var VipEntryBannerOverlay = ({ currentEvent, onComplete }) => {
	const [phase, setPhase] = (0, import_react.useState)("enter");
	const profile = (0, import_react.useMemo)(() => currentEvent ? getVipEntryStyleProfile(currentEvent.vipTier) : null, [currentEvent?.vipTier]);
	(0, import_react.useEffect)(() => {
		if (!currentEvent || !profile) return;
		setPhase("enter");
		audioManager.playVipEntrySfx(currentEvent.vipTier);
		const exitAtMs = Math.max(1200, profile.durationMs - 340);
		const exitTimer = window.setTimeout(() => {
			setPhase("exit");
		}, exitAtMs);
		const completeTimer = window.setTimeout(() => {
			onComplete(currentEvent.id);
		}, profile.durationMs);
		return () => {
			window.clearTimeout(exitTimer);
			window.clearTimeout(completeTimer);
		};
	}, [
		currentEvent?.id,
		profile,
		onComplete
	]);
	if (!currentEvent || !profile) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-keep-dark": "true",
		"aria-live": "polite",
		className: "pointer-events-none absolute inset-x-0 top-2 z-[42] flex justify-center px-3 select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `relative w-full max-w-[364px] rounded-2xl overflow-hidden backdrop-blur-md shadow-2xl ${phase === "exit" ? "animate-vip-entry-out" : "animate-vip-entry-in"}`,
			style: {
				background: profile.surfaceGradient,
				border: `1px solid ${profile.borderRgba}`,
				boxShadow: `0 12px 32px -10px rgba(0, 0, 0, 0.75), 0 0 24px -8px ${profile.accentHex}55`,
				"--vip-entry-duration": `${profile.durationMs}ms`
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute inset-y-0 left-0 w-1/2 animate-vip-entry-sheen",
					style: { background: profile.sheenGradient }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute -left-4 top-1/2 -translate-y-1/2 w-24 h-24 rounded-full blur-2xl opacity-35",
					style: { background: profile.accentHex }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 flex items-center gap-3 px-3.5 py-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
							avatarUrl: currentEvent.avatar,
							vipTier: currentEvent.vipTier,
							size: "sm",
							showCrownBadge: false,
							animated: false
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-[11px] font-semibold tracking-wide truncate",
								style: { color: profile.accentHex },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "shrink-0",
										children: profile.tierLabel
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "opacity-55",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: profile.tierName
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-0.5 flex items-baseline gap-1.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[13px] font-bold text-white truncate",
									children: currentEvent.displayName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-medium text-zinc-300 whitespace-nowrap shrink-0",
									children: "entered the room"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipPrestigeCrest, {
							prestigeClass: profile.prestigeClass,
							accentHex: profile.accentHex,
							secondaryHex: profile.secondaryHex
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative h-[2px] w-full bg-white/10 overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full w-full animate-vip-entry-progress",
						style: { background: `linear-gradient(90deg, ${profile.secondaryHex}, ${profile.accentHex})` }
					})
				})
			]
		}, currentEvent.id)
	});
};
// src/components/party/RoomPKInviteModal.tsx
var DEFAULT_OPPONENT_CANDIDATES = [
	{
		id: "room_opp_01",
		title: "Desi Anthems & Qawwali 🎶",
		level: 2,
		activeViewers: 86,
		totalGiftCoins: 14200,
		host: {
			id: "opp_host_kairo",
			uniqueId: "AM_482910",
			username: "DJ_Kairo",
			displayName: "DJ Kairo 🎧",
			avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
			bio: "Music Broadcaster & Remixer",
			followersCount: 28e3,
			followingCount: 150,
			likesCount: 19e4,
			level: 42,
			xp: 45e3,
			nextLevelXp: 55e3,
			vipTier: 5,
			coins: 15e3,
			diamonds: 6e3,
			isVerified: false
		},
		seats: [
			{
				seatIndex: 0,
				user: null,
				isMuted: false,
				isSpeaking: true,
				receivedCoins: 800
			},
			{
				seatIndex: 1,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 450
			},
			{
				seatIndex: 2,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 300
			},
			{
				seatIndex: 3,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 150
			},
			{
				seatIndex: 4,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 0
			},
			{
				seatIndex: 5,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 0
			},
			{
				seatIndex: 6,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 0
			},
			{
				seatIndex: 7,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 0
			}
		]
	},
	{
		id: "room_opp_02",
		title: "Acoustic Guitar Sessions 🎸",
		level: 1,
		activeViewers: 54,
		totalGiftCoins: 8900,
		host: {
			id: "opp_host_stargazer",
			uniqueId: "AM_771920",
			username: "StarGazer",
			displayName: "StarGazer 💫",
			avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
			bio: "Acoustic singer & writer",
			followersCount: 18e3,
			followingCount: 95,
			likesCount: 12e4,
			level: 35,
			xp: 32e3,
			nextLevelXp: 4e4,
			vipTier: 3,
			coins: 8500,
			diamonds: 3200,
			isVerified: false
		},
		seats: [
			{
				seatIndex: 0,
				user: null,
				isMuted: false,
				isSpeaking: true,
				receivedCoins: 600
			},
			{
				seatIndex: 1,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 200
			},
			{
				seatIndex: 2,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 0
			},
			{
				seatIndex: 3,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 0
			}
		]
	},
	{
		id: "room_opp_03",
		title: "Neon Cyber Lounge ⚡",
		level: 2,
		activeViewers: 112,
		totalGiftCoins: 23400,
		host: {
			id: "opp_host_cyberwolf",
			uniqueId: "AM_339182",
			username: "CyberWolf",
			displayName: "CyberWolf 🐺",
			avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=400&q=80",
			bio: "Night Owl EDM host",
			followersCount: 34e3,
			followingCount: 210,
			likesCount: 28e4,
			level: 48,
			xp: 52e3,
			nextLevelXp: 65e3,
			vipTier: 6,
			coins: 24e3,
			diamonds: 9800,
			isVerified: false
		},
		seats: [
			{
				seatIndex: 0,
				user: null,
				isMuted: false,
				isSpeaking: true,
				receivedCoins: 1200
			},
			{
				seatIndex: 1,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 900
			},
			{
				seatIndex: 2,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 500
			},
			{
				seatIndex: 3,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 350
			},
			{
				seatIndex: 4,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 0
			},
			{
				seatIndex: 5,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 0
			},
			{
				seatIndex: 6,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 0
			},
			{
				seatIndex: 7,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 0
			}
		]
	},
	{
		id: "room_opp_04",
		title: "Chai & Late Night Chitchat ☕",
		level: 1,
		activeViewers: 42,
		totalGiftCoins: 6500,
		host: {
			id: "opp_host_zainab",
			uniqueId: "AM_991820",
			username: "Zainab_Live",
			displayName: "Zainab Live 🌸",
			avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
			bio: "Late night poetry and stories",
			followersCount: 22e3,
			followingCount: 140,
			likesCount: 145e3,
			level: 38,
			xp: 39e3,
			nextLevelXp: 48e3,
			vipTier: 4,
			coins: 9200,
			diamonds: 3800,
			isVerified: false
		},
		seats: [
			{
				seatIndex: 0,
				user: null,
				isMuted: false,
				isSpeaking: true,
				receivedCoins: 400
			},
			{
				seatIndex: 1,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 150
			},
			{
				seatIndex: 2,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 0
			},
			{
				seatIndex: 3,
				user: null,
				isMuted: false,
				isSpeaking: false,
				receivedCoins: 0
			}
		]
	}
];
var RoomPKInviteModal = ({ isOpen, onClose, currentRoom, activePartyRooms, onSendChallenge, onSimulateIncoming }) => {
	const [selectedOpponent, setSelectedOpponent] = (0, import_react.useState)(null);
	const [isSending, setIsSending] = (0, import_react.useState)(false);
	const [sentSuccess, setSentSuccess] = (0, import_react.useState)(false);
	if (!isOpen) return null;
	const eligibleRooms = [...DEFAULT_OPPONENT_CANDIDATES, ...activePartyRooms.filter((r) => r.id !== currentRoom.id && (r.level === 1 || r.level === 2)).map((r) => ({
		id: r.id,
		title: r.title,
		host: r.host,
		seats: r.seats,
		level: r.level || 1,
		activeViewers: r.activeViewers || 25,
		totalGiftCoins: r.totalGiftCoins || 5e3
	}))];
	const handleSend = () => {
		if (!selectedOpponent) return;
		setIsSending(true);
		setTimeout(() => {
			setIsSending(false);
			setSentSuccess(true);
			setTimeout(() => {
				onSendChallenge(selectedOpponent);
				onClose();
				setSentSuccess(false);
			}, 700);
		}, 600);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md rounded-3xl bg-gradient-to-b from-[#1C0E34] via-[#120822] to-[#0A0414] border border-[#EC4899]/30 shadow-2xl overflow-hidden text-white flex flex-col max-h-[88vh]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 w-full bg-gradient-to-r from-[#EC4899] via-[#9333EA] to-[#38BDF8]" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 pt-4 pb-3 flex items-center justify-between border-b border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#EC4899] to-[#7928CA] flex items-center justify-center shadow-lg shadow-[#EC4899]/30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-5 h-5 text-white animate-pulse" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm sm:text-base font-black text-white flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Room vs Room PK" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-0.2 rounded-full bg-[#EC4899]/20 text-[#EC4899] text-[9.5px] font-bold border border-[#EC4899]/30",
								children: "5 Mins"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-zinc-400",
							children: "Invite an active 4-Seat or 8-Seat Room to battle"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-4 mt-3 px-3 py-2 rounded-2xl bg-[#1B0F33] border border-purple-500/20 flex items-center gap-2 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-[#F59E0B] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[10.5px] text-zinc-300 leading-snug",
						children: [
							"Battle duration is ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "5 minutes" }),
							". All viewer gifting in each room counts towards their room's score bar!"
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-4 mt-2 px-3 py-1.5 rounded-xl bg-purple-950/40 border border-purple-500/20 flex items-center justify-between text-[10px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-zinc-400",
						children: "Supported Room Tiers:"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 font-bold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-0.5 rounded-md bg-purple-600/30 text-purple-300 border border-purple-500/30",
								children: "Lv.1 (4 Seats)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-0.5 rounded-md bg-purple-600/30 text-purple-300 border border-purple-500/30",
								children: "Lv.2 (8 Seats)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-500 line-through",
								children: "16 Seats"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 flex-1 overflow-y-auto space-y-2 scrollbar-none max-h-64 sm:max-h-72",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-[11px] font-bold uppercase tracking-wider text-zinc-400 px-1 mb-1",
						children: [
							"Active Rooms Ready For PK (",
							eligibleRooms.length,
							")"
						]
					}), eligibleRooms.map((opp) => {
						const isSelected = selectedOpponent?.id === opp.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => setSelectedOpponent(opp),
							className: `p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${isSelected ? "bg-gradient-to-r from-[#7928CA]/30 via-[#EC4899]/25 to-[#1A0B2E] border-[#EC4899] shadow-lg shadow-[#EC4899]/20" : "bg-white/5 border-white/5 hover:border-purple-500/30 hover:bg-white/8"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
										avatarUrl: opp.host.avatar,
										vipTier: opp.host.vipTier || 2,
										size: "sm"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "absolute -bottom-1 -right-1 px-1 py-0.2 rounded bg-purple-900 border border-purple-400/50 text-[8px] font-mono font-bold text-amber-300",
										children: ["Lv.", opp.level]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-xs font-black text-white truncate max-w-[170px] sm:max-w-[210px] group-hover:text-pink-300 transition-colors",
										children: opp.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mt-0.5 text-[10.5px] text-zinc-400",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate text-zinc-300 font-semibold",
												children: opp.host.displayName
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-0.5 text-cyan-300",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opp.activeViewers })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-1.5 py-0.2 rounded bg-white/10 text-white font-bold text-[9px]",
												children: opp.level === 1 ? "4 Seats" : "8 Seats"
											})
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "shrink-0 ml-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `w-6 h-6 rounded-full flex items-center justify-center border transition-all ${isSelected ? "bg-gradient-to-tr from-[#EC4899] to-[#7928CA] border-[#EC4899] text-white shadow-md" : "border-white/20 bg-white/5 text-transparent"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" })
								})
							})]
						}, opp.id);
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 border-t border-white/10 bg-[#0F071B]/80 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: handleSend,
						disabled: !selectedOpponent || isSending || sentSuccess,
						className: `w-full h-12 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg ${sentSuccess ? "bg-emerald-600 text-white" : selectedOpponent ? "bg-gradient-to-r from-[#EC4899] via-[#9333EA] to-[#7928CA] text-white hover:opacity-95 shadow-[#EC4899]/30 active:scale-[0.98]" : "bg-zinc-800 text-zinc-500 cursor-not-allowed"}`,
						children: isSending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 animate-spin text-pink-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sending PK Challenge..." })] }) : sentSuccess ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Challenge Accepted! Launching Arena ⚔️" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-4 h-4 text-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedOpponent ? `Send Challenge to ${selectedOpponent.title.slice(0, 15)}...` : "Select a Room to Challenge" })] })
					}), onSimulateIncoming && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							onClose();
							onSimulateIncoming();
						},
						className: "w-full py-2 rounded-xl bg-purple-950/40 hover:bg-purple-900/40 border border-purple-500/25 text-purple-300 hover:text-white text-[10.5px] font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "⚡ Simulate Incoming PK Challenge From Another Room" })
					})]
				})
			]
		})
	});
};
// src/components/party/RoomPKIncomingModal.tsx
var RoomPKIncomingModal = ({ isOpen, challengerRoom, onAccept, onDecline }) => {
	if (!isOpen) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-sm rounded-3xl bg-gradient-to-b from-[#240D3A] via-[#140726] to-[#0A0314] border-2 border-[#EC4899] shadow-[0_0_40px_rgba(236,72,153,0.4)] p-6 text-white text-center overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-10 left-1/2 -translate-x-1/2 w-48 h-20 bg-[#EC4899]/30 blur-2xl rounded-full pointer-events-none" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative inline-flex items-center justify-center my-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-18 h-18 rounded-3xl bg-gradient-to-tr from-[#EC4899] via-[#9333EA] to-[#3B82F6] flex items-center justify-center shadow-xl shadow-[#EC4899]/50 animate-bounce",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-9 h-9 text-white stroke-[2.5]" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-[#F59E0B] text-black font-black text-[9px] uppercase tracking-wider shadow",
						children: "5 MINS PK"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EC4899]/20 border border-[#EC4899]/40 text-[#EC4899] text-xs font-bold my-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "INCOMING ROOM BATTLE!" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-lg font-black text-white tracking-tight mb-1",
					children: "Room vs Room Challenge!"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-300 leading-relaxed mb-4",
					children: "Another host has challenged your room to a 5-minute split-screen battle!"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3.5 rounded-2xl bg-[#1B0D30]/90 border border-[#EC4899]/40 flex items-center gap-3 text-left mb-5 shadow-inner",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
							avatarUrl: challengerRoom.host.avatar,
							vipTier: challengerRoom.host.vipTier || 4,
							size: "sm"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-pink-400 font-bold uppercase tracking-wider block",
								children: "Challenging Room"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-xs font-black text-white truncate",
								children: challengerRoom.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mt-0.5 text-[10px] text-zinc-400",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-300 font-semibold truncate",
										children: challengerRoom.host.displayName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-amber-300 font-bold",
										children: challengerRoom.level === 1 ? "4-Seat Room" : "8-Seat Room"
									})
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2 text-left mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-2 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[10px] leading-tight",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-white block",
								children: "5 Mins"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-zinc-400",
								children: "Tug-of-war timer"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-2 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-4 h-4 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[10px] leading-tight",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-white block",
								children: "Gifting Wars"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-zinc-400",
								children: "Top room wins"
							})]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: onAccept,
						className: "w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#EC4899] via-[#9333EA] to-[#7928CA] text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#EC4899]/40 hover:opacity-95 active:scale-95 transition-all cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Accept Room PK Battle ⚔️" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onDecline,
						className: "w-full py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white text-xs font-semibold transition-colors cursor-pointer",
						children: "Decline Challenge"
					})]
				})
			]
		})
	});
};
// src/components/party/RoomPKSplitStage.tsx
var RoomPKSplitStage = ({ myRoom, opponentRoom, mySeats, myPartyLevel, myRoomScore, opponentRoomScore, timeLeft, isHost, isHostSpeaking = false, onEndPK, onHostMicToggle, isHostMicMuted, onSeatClick }) => {
	const formatTimer = (seconds) => {
		const mins = Math.floor(seconds / 60);
		const secs = seconds % 60;
		return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
	};
	const totalScore = myRoomScore + opponentRoomScore;
	const myPercent = totalScore > 0 ? Math.round(myRoomScore / totalScore * 100) : 50;
	const oppPercent = 100 - myPercent;
	const displaySeatCount = myPartyLevel === 1 ? 4 : 8;
	const leftDisplaySeats = mySeats.slice(0, displaySeatCount);
	const rightDisplaySeats = opponentRoom.seats.slice(0, displaySeatCount);
	const isMyRoomLeading = myRoomScore > opponentRoomScore;
	const isOpponentLeading = opponentRoomScore > myRoomScore;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full z-10 flex flex-col bg-gradient-to-b from-[#16082A]/90 via-[#0C0418]/95 to-[#07020E] border-b border-[#A855F7]/30 shadow-2xl select-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-1.5 px-3 pb-1 flex items-center justify-between bg-black/50 backdrop-blur-md border-b border-white/10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 min-w-0 max-w-[32%]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2.5 h-2.5 rounded-full bg-[#EC4899] animate-ping shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "truncate text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-black text-[#EC4899] truncate block",
								children: myRoom.title.slice(0, 14)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[9px] font-bold text-pink-300 font-mono",
								children: [myRoomScore.toLocaleString(), " Coins"]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#EC4899] via-[#9333EA] to-[#3B82F6] flex items-center gap-1 shadow-md",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3 h-3 text-white animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] font-black tracking-widest text-white uppercase",
									children: "ROOM PK"
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `mt-0.5 text-xs font-mono font-black tracking-wider ${timeLeft <= 30 ? "text-rose-400 animate-bounce" : "text-amber-300"}`,
							children: ["⏱️ ", formatTimer(timeLeft)]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-end gap-2 min-w-0 max-w-[32%]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "truncate text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-black text-[#38BDF8] truncate block",
								children: opponentRoom.title.slice(0, 14)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[9px] font-bold text-sky-300 font-mono",
								children: [opponentRoomScore.toLocaleString(), " Coins"]
							})]
						}), isHost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: onEndPK,
							className: "w-6 h-6 rounded-full bg-white/10 hover:bg-rose-600/80 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors shrink-0",
							title: "End PK Battle",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-3 py-1 bg-[#0A0413] flex flex-col gap-0.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-[10px] font-black",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 text-[#EC4899]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3 h-3 fill-current" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: myRoomScore.toLocaleString() }),
							isMyRoomLeading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-1.5 py-0.2 rounded bg-[#EC4899]/30 text-[8px] font-black uppercase tracking-wider text-pink-200 border border-[#EC4899]/50 animate-pulse",
								children: "LEADING"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 text-[#38BDF8]",
						children: [
							isOpponentLeading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-1.5 py-0.2 rounded bg-[#38BDF8]/30 text-[8px] font-black uppercase tracking-wider text-sky-200 border border-[#38BDF8]/50 animate-pulse",
								children: "LEADING"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opponentRoomScore.toLocaleString() }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3 h-3 fill-current" })
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full h-3 rounded-full overflow-hidden bg-black/70 p-[1.5px] border border-white/15",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full h-full rounded-full flex overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-gradient-to-r from-[#7928CA] via-[#EC4899] to-[#F43F5E] transition-all duration-300 shadow-[0_0_12px_#EC4899]",
							style: { width: `${myPercent}%` }
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-gradient-to-r from-[#0284C7] to-[#38BDF8] transition-all duration-300 shadow-[0_0_12px_#38BDF8]",
							style: { width: `${oppPercent}%` }
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute top-0 bottom-0 w-2.5 bg-white rounded-full shadow-[0_0_8px_white] -translate-x-1/2 transition-all duration-300",
						style: { left: `${myPercent}%` }
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative grid grid-cols-2 gap-1.5 p-2 bg-[#080311]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-full bg-[#15072B] border-2 border-[#A855F7] flex items-center justify-center shadow-[0_0_18px_#EC4899] animate-pulse",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-black italic tracking-tighter bg-gradient-to-r from-[#EC4899] via-white to-[#38BDF8] bg-clip-text text-transparent",
								children: "VS"
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative rounded-2xl bg-gradient-to-b from-[#1C0D33]/90 to-[#120622]/95 border border-[#EC4899]/40 p-2 flex flex-col justify-between overflow-hidden shadow-lg",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between pb-1 border-b border-pink-500/20 mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2 py-0.5 rounded-full bg-[#EC4899] text-white text-[8px] font-black uppercase tracking-wider",
									children: "MY ROOM 🛡️"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] font-bold text-pink-300 truncate max-w-[85px]",
									children: myRoom.title
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mb-2 p-1 rounded-xl bg-black/30 border border-pink-500/15",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative shrink-0 cursor-pointer",
									onClick: onHostMicToggle,
									title: isHost ? "Toggle Mic" : void 0,
									children: [
										isHostSpeaking && !isHostMicMuted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-1 rounded-full border border-[#EC4899]/80 animate-ping opacity-75 pointer-events-none" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
											avatarUrl: myRoom.host.avatar,
											vipTier: resolveVipFrameTier(myRoom.host.vipTier, myRoom.host.vipFrame),
											size: "xs"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full flex items-center justify-center border border-black text-[6px] ${isHostMicMuted ? "bg-rose-600 text-white" : "bg-emerald-500 text-black"}`,
											children: isHostMicMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-2 h-2" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-2 h-2" })
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-2.5 h-2.5 text-amber-400 fill-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-black text-white truncate",
											children: myRoom.host.displayName
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 text-[8.5px] text-zinc-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
											level: myRoom.host.level ?? 0,
											size: "xs"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-pink-300 font-bold",
											children: "Host"
										})]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[8px] font-black tracking-wider uppercase text-zinc-400 mb-1",
								children: [
									"Seats (",
									leftDisplaySeats.filter((s) => s.user).length,
									"/",
									displaySeatCount,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `grid gap-1 ${displaySeatCount === 4 ? "grid-cols-2" : "grid-cols-4"}`,
								children: leftDisplaySeats.map((seat) => {
									const hasUser = !!seat.user;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										onClick: () => onSeatClick(seat),
										className: `relative p-1 rounded-xl border flex flex-col items-center justify-center cursor-pointer transition-all ${hasUser ? "bg-purple-950/60 border-purple-500/30 hover:border-pink-500" : "bg-black/40 border-dashed border-white/10 hover:border-white/30"}`,
										children: hasUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [
												seat.isSpeaking && !seat.isMuted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-1 rounded-full border border-emerald-400 animate-ping opacity-80 pointer-events-none" }),
												resolveVipFrameTier(seat.user.vipTier, seat.user.vipFrame) > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
													avatarUrl: seat.user.avatar,
													vipTier: resolveVipFrameTier(seat.user.vipTier, seat.user.vipFrame),
													size: "xs",
													showCrownBadge: false,
													animated: false
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: safeImageSrc(seat.user.avatar, DEFAULT_AVATAR_URL),
													alt: seat.user.displayName,
													className: `w-5 h-5 rounded-full object-cover border ${seat.isSpeaking && !seat.isMuted ? "border-emerald-400" : "border-pink-400"}`
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: `absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full flex items-center justify-center text-[5px] ${seat.isMuted ? "bg-rose-500 text-white" : "bg-emerald-500 text-black"}`,
													children: seat.isMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-1.5 h-1.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-1.5 h-1.5" })
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[7.5px] font-bold text-zinc-200 truncate max-w-[40px] mt-0.5",
											children: seat.user.displayName.split(" ")[0]
										})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "py-1 flex flex-col items-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[8px] text-zinc-500 font-bold",
												children: ["#", seat.seatIndex + 1]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[7px] text-zinc-600",
												children: "Empty"
											})]
										})
									}, seat.seatIndex);
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative rounded-2xl bg-gradient-to-b from-[#0D1E3A]/90 to-[#071326]/95 border border-[#38BDF8]/40 p-2 flex flex-col justify-between overflow-hidden shadow-lg",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between pb-1 border-b border-sky-500/20 mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] font-bold text-sky-300 truncate max-w-[85px]",
									children: opponentRoom.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2 py-0.5 rounded-full bg-[#38BDF8] text-black text-[8px] font-black uppercase tracking-wider",
									children: "CHALLENGER ⚔️"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mb-2 p-1 rounded-xl bg-black/30 border border-sky-500/15",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
										avatarUrl: opponentRoom.host.avatar,
										vipTier: resolveVipFrameTier(opponentRoom.host.vipTier, opponentRoom.host.vipFrame),
										size: "xs"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 text-black flex items-center justify-center border border-black text-[6px]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-2 h-2" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-2.5 h-2.5 text-amber-400 fill-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-black text-white truncate",
											children: opponentRoom.host.displayName
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 text-[8.5px] text-zinc-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
											level: opponentRoom.host.level ?? 0,
											size: "xs"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sky-300 font-bold",
											children: "Host"
										})]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[8px] font-black tracking-wider uppercase text-zinc-400 mb-1",
								children: [
									"Seats (",
									rightDisplaySeats.filter((s) => s.user).length,
									"/",
									displaySeatCount,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `grid gap-1 ${displaySeatCount === 4 ? "grid-cols-2" : "grid-cols-4"}`,
								children: rightDisplaySeats.map((seat) => {
									const hasUser = !!seat.user;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "relative p-1 rounded-xl border border-sky-500/20 bg-black/40 flex flex-col items-center justify-center",
										children: hasUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [resolveVipFrameTier(seat.user.vipTier, seat.user.vipFrame) > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
												avatarUrl: seat.user.avatar,
												vipTier: resolveVipFrameTier(seat.user.vipTier, seat.user.vipFrame),
												size: "xs",
												showCrownBadge: false,
												animated: false
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: safeImageSrc(seat.user.avatar, DEFAULT_AVATAR_URL),
												alt: seat.user.displayName,
												className: "w-5 h-5 rounded-full object-cover border border-sky-400"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 text-black flex items-center justify-center text-[5px]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-1.5 h-1.5" })
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[7.5px] font-bold text-zinc-200 truncate max-w-[40px] mt-0.5",
											children: seat.user.displayName.split(" ")[0]
										})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "py-1 flex flex-col items-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[8px] text-zinc-500 font-bold",
												children: ["#", seat.seatIndex + 1]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[7px] text-zinc-600",
												children: "Empty"
											})]
										})
									}, seat.seatIndex);
								})
							})
						]
					})
				]
			})
		]
	});
};
// src/components/party/RoomPKVictoryModal.tsx
var RoomPKVictoryModal = ({ isOpen, myRoomTitle, opponentRoomTitle, myScore, opponentScore, onRematch, onClose }) => {
	if (!isOpen) return null;
	const isMyRoomWinner = myScore > opponentScore;
	const isDraw = myScore === opponentScore;
	const winningTitle = isMyRoomWinner ? myRoomTitle : opponentRoomTitle;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-sm rounded-3xl bg-gradient-to-b from-[#25103E] via-[#140826] to-[#0B0316] border-2 border-amber-400 shadow-[0_0_50px_rgba(245,158,11,0.4)] p-6 text-white text-center overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-12 left-1/2 -translate-x-1/2 w-56 h-28 bg-amber-500/25 blur-3xl rounded-full pointer-events-none" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative inline-flex items-center justify-center my-3",
					children: isDraw ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-20 h-20 rounded-3xl bg-gradient-to-tr from-purple-600 to-pink-600 flex items-center justify-center shadow-2xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-10 h-10 text-white animate-pulse" })
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-22 h-22 rounded-3xl bg-gradient-to-tr from-amber-400 via-yellow-500 to-amber-600 flex items-center justify-center shadow-2xl shadow-amber-500/50 animate-bounce",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-12 h-12 text-black fill-black" })
					})
				}),
				isDraw ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs font-bold mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HONORABLE DRAW!" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-black text-white tracking-tight mb-1",
						children: "Tie Match!"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-300 mb-5",
						children: "Both rooms scored equally with legendary support from their audiences!"
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-black tracking-wider uppercase mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ROOM BATTLE CHAMPION" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 tracking-tight mb-1",
						children: [winningTitle, " WINS! 🏆🎉"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-300 mb-4",
						children: isMyRoomWinner ? "Your room conquered the arena with victorious gifting support!" : `${winningTitle} claimed victory in this 5-minute Room Battle!`
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2 text-left mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 rounded-2xl bg-gradient-to-b from-amber-950/40 to-black/60 border border-amber-400/40 flex flex-col justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[9px] font-black uppercase text-amber-300 tracking-wider",
								children: "WINNER"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-base animate-pulse",
								children: "👑🎉"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-xs font-black text-white truncate mb-1",
							children: isMyRoomWinner ? myRoomTitle : opponentRoomTitle
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 text-amber-300 font-mono font-bold text-xs flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3 h-3 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [(isMyRoomWinner ? myScore : opponentScore).toLocaleString(), " Coins"] })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 rounded-2xl bg-gradient-to-b from-rose-950/30 to-black/60 border border-rose-500/30 flex flex-col justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[9px] font-black uppercase text-rose-300 tracking-wider",
								children: "DEFEATED"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-base animate-bounce",
								children: "😭💔"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-xs font-black text-zinc-300 truncate mb-1",
							children: isMyRoomWinner ? opponentRoomTitle : myRoomTitle
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 text-rose-300 font-mono font-bold text-xs flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3 h-3 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [(isMyRoomWinner ? opponentScore : myScore).toLocaleString(), " Coins"] })]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: onRematch,
						className: "w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-500/30 hover:opacity-95 active:scale-95 transition-all cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rematch 5-Min Battle ⚔️" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "w-full py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white text-xs font-semibold transition-colors cursor-pointer",
						children: "Back to Normal Party Room"
					})]
				})
			]
		})
	});
};
// src/screens/PartyRoomsScreen.tsx
var VIP_GUEST_SEAT_INDEX = 100;
function getNormalSeatCountForLevel(level) {
	if (level === 1) return 4;
	if (level === 2) return 8;
	if (level === 3) return 12;
	return 16;
}
var PARTY_TIER_SETTINGS = [
	{
		level: 1,
		name: "Level 1 • 4 Seats",
		subLabel: "Host + VIP 1 + 4 Seats",
		hostCount: 1,
		guestCount: 4,
		totalSeats: 6,
		requiredLevel: 0,
		badge: "FREE (Lv. 0)",
		tagline: "All Users Free • Acoustic & Casual Chill Lounge",
		icon: "🎙️",
		accentColor: "#A855F7"
	},
	{
		level: 2,
		name: "Level 2 • 8 Seats",
		subLabel: "Host + VIP 1 + 8 Seats",
		hostCount: 1,
		guestCount: 8,
		totalSeats: 10,
		requiredLevel: 10,
		badge: "Unlocks at Lv. 10",
		tagline: "Popular Audio Club • 8 Live Guest Seats",
		icon: "🔥",
		accentColor: "#EC4899"
	},
	{
		level: 3,
		name: "Level 3 • 12 Seats",
		subLabel: "Host + VIP 1 + 12 Seats",
		hostCount: 1,
		guestCount: 12,
		totalSeats: 14,
		requiredLevel: 20,
		badge: "Unlocks at Lv. 20",
		tagline: "Premium Party Stage • 12 Live Guest Seats",
		icon: "💎",
		accentColor: "#38BDF8"
	},
	{
		level: 4,
		name: "Level 4 • 16 Seats",
		subLabel: "Host + VIP 1 + 16 Seats",
		hostCount: 1,
		guestCount: 16,
		totalSeats: 18,
		requiredLevel: 25,
		badge: "Unlocks at Lv. 25",
		tagline: "Grand Royal Festival Stage • 16 Live Guest Seats",
		icon: "👑",
		accentColor: "#F59E0B"
	}
];
var PartyRoomsScreen = ({ forceDiscoveryView = false }) => {
	const { partyRooms, activePartyRoom, openPartyRoom, closePartyRoom, createPartyRoom, updateActivePartyRoomLevel, updateActivePartyRoomTitle, updateActivePartyRoomBackground, toggleSeat, applyAuthoritativePartySeats, userSeatIndex, setUserSeatIndex, isMicMuted, setIsMicMuted, isPartyMinimized, setIsPartyMinimized, broadAdminConfig, currentUser, firebaseUser, loginWithFirebaseGoogle, sendLiveGift, publishedCatalogGifts, coins, setCurrentScreen, setActiveTab, activeGiftBanner, clearActiveGiftBanner, startDirectMessage, openPublicUserProfile, sendNotificationToUser, refreshScope, partyRefreshTick, adminModerationState, setActiveFeatureRestrictionModal, realUsers, followingUserIds, followerUserIds, toggleFollowUser, firestoreLeaderboardEntries, localLeaderboardOverrides, giftTransactions, openLeaderboard } = useApp();
	const [partyLevel, setPartyLevel] = (0, import_react.useState)(activePartyRoom?.level || 2);
	const [chatTab, setChatTab] = (0, import_react.useState)("ALL");
	const [inputChat, setInputChat] = (0, import_react.useState)("");
	const [isSpeakerOn, setIsSpeakerOn] = (0, import_react.useState)(true);
	const [isHostMicMuted, setIsHostMicMuted] = (0, import_react.useState)(false);
	const [isHostSpeaking, setIsHostSpeaking] = (0, import_react.useState)(false);
	const [isSelfSpeaking, setIsSelfSpeaking] = (0, import_react.useState)(false);
	const [partyAudioAutoplayBlocked, setPartyAudioAutoplayBlocked] = (0, import_react.useState)(false);
	const [partyVoiceError, setPartyVoiceError] = (0, import_react.useState)(null);
	const [partyVoiceReconnecting, setPartyVoiceReconnecting] = (0, import_react.useState)(null);
	const [partyVoiceRetryToken, setPartyVoiceRetryToken] = (0, import_react.useState)(0);
	const [remotePartyStreams, setRemotePartyStreams] = (0, import_react.useState)([]);
	const [activeVoiceParticipants, setActiveVoiceParticipants] = (0, import_react.useState)([]);
	const [wsPartyViewers, setWsPartyViewers] = (0, import_react.useState)([]);
	const [wsPartyViewerCount, setWsPartyViewerCount] = (0, import_react.useState)(0);
	const [roomUserGiftCoins, setRoomUserGiftCoins] = (0, import_react.useState)({});
	const roomGiftCoinsSessionKeyRef = (0, import_react.useRef)("");
	const [remoteSpeakingPeerIds, setRemoteSpeakingPeerIds] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [joinNotification, setJoinNotification] = (0, import_react.useState)(null);
	const partyAudioElsRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const roomSeenInListRef = (0, import_react.useRef)(false);
	const isSpeakerOnRef = (0, import_react.useRef)(isSpeakerOn);
	const isHostMicMutedRef = (0, import_react.useRef)(isHostMicMuted);
	const isMicMutedRef = (0, import_react.useRef)(isMicMuted);
	const userSeatIndexRef = (0, import_react.useRef)(userSeatIndex);
	const wasHostMutedRef = (0, import_react.useRef)(false);
	const wasSeatedRef = (0, import_react.useRef)(false);
	const voiceHasConnectedRef = (0, import_react.useRef)(false);
	const voiceParticipantsLoadedRef = (0, import_react.useRef)(false);
	const startupAutoRetryKeyRef = (0, import_react.useRef)("");
	const startupAutoRetryCountRef = (0, import_react.useRef)(0);
	const startupRetryTimerRef = (0, import_react.useRef)(null);
	const voiceReconnectTimerRef = (0, import_react.useRef)(null);
	const voiceReconnectAttemptRef = (0, import_react.useRef)(0);
	const initialParticipantsSeededRef = (0, import_react.useRef)(false);
	const notifiedJoinTimestampsRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const joinNotificationTimerRef = (0, import_react.useRef)(null);
	const lastSyncedViewerCountRef = (0, import_react.useRef)(-1);
	const lastSelfSpeakingSyncedRef = (0, import_react.useRef)(false);
	const partyRoomRootRef = (0, import_react.useRef)(null);
	const partyStageRef = (0, import_react.useRef)(null);
	const lastHandledPartyRefreshTickRef = (0, import_react.useRef)(partyRefreshTick);
	const lastVoiceRoomIdRef = (0, import_react.useRef)(null);
	const [isMusicPlaying, setIsMusicPlaying] = (0, import_react.useState)(false);
	const [activeMusicTrack, setActiveMusicTrack] = (0, import_react.useState)(null);
	const [musicStartedAtMs, setMusicStartedAtMs] = (0, import_react.useState)(0);
	const [musicPositionSec, setMusicPositionSec] = (0, import_react.useState)(0);
	const [musicQueue, setMusicQueue] = (0, import_react.useState)([]);
	const [musicLoop, setMusicLoop] = (0, import_react.useState)(false);
	const [musicUpdatedBy, setMusicUpdatedBy] = (0, import_react.useState)("");
	const [songRequests, setSongRequests] = (0, import_react.useState)([]);
	const [showMusicModal, setShowMusicModal] = (0, import_react.useState)(false);
	const [musicAutoplayBlocked, setMusicAutoplayBlocked] = (0, import_react.useState)(false);
	const lastMusicSignalAtRef = (0, import_react.useRef)(0);
	const [showGiftDrawer, setShowGiftDrawer] = (0, import_react.useState)(false);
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
	const [giftRecipientUser, setGiftRecipientUser] = (0, import_react.useState)(null);
	const [selectedGiftRecipientIds, setSelectedGiftRecipientIds] = (0, import_react.useState)([]);
	const [showMoreModal, setShowMoreModal] = (0, import_react.useState)(false);
	const [showSeatActionModal, setShowSeatActionModal] = (0, import_react.useState)(null);
	const [showShareModal, setShowShareModal] = (0, import_react.useState)(false);
	const [showExitConfirmModal, setShowExitConfirmModal] = (0, import_react.useState)(false);
	const [showGuestExitModal, setShowGuestExitModal] = (0, import_react.useState)(false);
	const [showEditRoomTitleModal, setShowEditRoomTitleModal] = (0, import_react.useState)(false);
	const [editRoomTitleInput, setEditRoomTitleInput] = (0, import_react.useState)("");
	const [isSavingRoomTitle, setIsSavingRoomTitle] = (0, import_react.useState)(false);
	const [liveRoomTitleOverride, setLiveRoomTitleOverride] = (0, import_react.useState)(null);
	const [selectedActingHostId, setSelectedActingHostId] = (0, import_react.useState)("auto");
	const [incomingSeatInvite, setIncomingSeatInvite] = (0, import_react.useState)(null);
	const [incomingSeatInviteSec, setIncomingSeatInviteSec] = (0, import_react.useState)(0);
	const [isRespondingSeatInvite, setIsRespondingSeatInvite] = (0, import_react.useState)(false);
	const [roomBackground, setRoomBackground] = (0, import_react.useState)(() => {
		try {
			const saved = window.localStorage.getItem("alphamate_party_bg_theme");
			if (isValidPartyBackgroundTheme(saved)) return saved;
		} catch {}
		return DEFAULT_PARTY_BACKGROUND_THEME;
	});
	const [seatTheme, setSeatTheme] = (0, import_react.useState)(() => {
		try {
			const saved = window.localStorage.getItem("alphamate_party_seat_theme");
			if (isValidPartySeatTheme(saved)) return saved;
		} catch {}
		return "diamond_ice_blue";
	});
	const [showBackgroundModal, setShowBackgroundModal] = (0, import_react.useState)(false);
	const [showGiftBoxModal, setShowGiftBoxModal] = (0, import_react.useState)(false);
	const [partyGiftBoxes, setPartyGiftBoxes] = (0, import_react.useState)([]);
	const [showLudoModal, setShowLudoModal] = (0, import_react.useState)(false);
	const [showChatEmojiPicker, setShowChatEmojiPicker] = (0, import_react.useState)(false);
	const [replyTarget, setReplyTarget] = (0, import_react.useState)(null);
	const [highlightedMsgId, setHighlightedMsgId] = (0, import_react.useState)(null);
	const [swipingMsgId, setSwipingMsgId] = (0, import_react.useState)(null);
	const [swipeOffsetPx, setSwipeOffsetPx] = (0, import_react.useState)(0);
	const swipeTouchStartRef = (0, import_react.useRef)(null);
	const chatInputRef = (0, import_react.useRef)(null);
	const [activeSeatEmojis, setActiveSeatEmojis] = (0, import_react.useState)([]);
	const [seatEmojiPickerTarget, setSeatEmojiPickerTarget] = (0, import_react.useState)(null);
	const seenSeatEmojiIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const [isBulkSeatLockBusy, setIsBulkSeatLockBusy] = (0, import_react.useState)(false);
	const [createIsPrivate, setCreateIsPrivate] = (0, import_react.useState)(false);
	const [createRoomPassword, setCreateRoomPassword] = (0, import_react.useState)("");
	const [showCreateRoomPassword, setShowCreateRoomPassword] = (0, import_react.useState)(false);
	const [pendingPrivateRoom, setPendingPrivateRoom] = (0, import_react.useState)(null);
	const [hostPrivacyPasswordInput, setHostPrivacyPasswordInput] = (0, import_react.useState)("");
	const [showHostPrivacyPassword, setShowHostPrivacyPassword] = (0, import_react.useState)(false);
	const [hostLastSavedRoomPassword, setHostLastSavedRoomPassword] = (0, import_react.useState)("");
	const [isUpdatingRoomPrivacy, setIsUpdatingRoomPrivacy] = (0, import_react.useState)(false);
	const [customPartyBg, setCustomPartyBg] = (0, import_react.useState)(null);
	const [isUploadingCustomBg, setIsUploadingCustomBg] = (0, import_react.useState)(false);
	const [isUpdatingLiveCover, setIsUpdatingLiveCover] = (0, import_react.useState)(false);
	const customPartyBgInputRef = (0, import_react.useRef)(null);
	const createCustomBgInputRef = (0, import_react.useRef)(null);
	const hostLiveCoverInputRef = (0, import_react.useRef)(null);
	const customBgUploadSeqRef = (0, import_react.useRef)(0);
	const pendingCustomBgUploadRef = (0, import_react.useRef)(null);
	const lastBgSignalAtRef = (0, import_react.useRef)(0);
	const activePartySessionIdRef = (0, import_react.useRef)(activePartyRoom?.sessionId);
	activePartySessionIdRef.current = activePartyRoom?.sessionId;
	(0, import_react.useEffect)(() => {
		if (!activePartyRoom?.id) {
			setPartyGiftBoxes([]);
			return;
		}
		return subscribeToPartyGiftBoxes(activePartyRoom.id, setPartyGiftBoxes);
	}, [activePartyRoom?.id]);
	(0, import_react.useEffect)(() => {
		if (!activePartyRoom) return;
		const handlePartyBackRequest = () => {
			if (showGiftDrawer) {
				setShowGiftDrawer(false);
				return;
			}
			if (showMusicModal) {
				setShowMusicModal(false);
				return;
			}
			if (showGiftBoxModal) {
				setShowGiftBoxModal(false);
				return;
			}
			if (showLudoModal) {
				setShowLudoModal(false);
				return;
			}
			if (showBackgroundModal) {
				setShowBackgroundModal(false);
				return;
			}
			if (showEditRoomTitleModal) {
				setShowEditRoomTitleModal(false);
				return;
			}
			if (showMoreModal) {
				setShowMoreModal(false);
				return;
			}
			if (showShareModal) {
				setShowShareModal(false);
				return;
			}
			if (showChatEmojiPicker) {
				setShowChatEmojiPicker(false);
				return;
			}
			if (activePartyRoom.host?.id === currentUser.id) setShowExitConfirmModal(true);
			else setShowGuestExitModal(true);
		};
		window.addEventListener("alphamate:party-back-request", handlePartyBackRequest);
		return () => {
			window.removeEventListener("alphamate:party-back-request", handlePartyBackRequest);
		};
	}, [
		activePartyRoom,
		currentUser.id,
		showGiftDrawer,
		showMusicModal,
		showGiftBoxModal,
		showLudoModal,
		showBackgroundModal,
		showEditRoomTitleModal,
		showMoreModal,
		showShareModal,
		showChatEmojiPicker
	]);
	const handleClearCustomPartyBg = () => {
		customBgUploadSeqRef.current += 1;
		pendingCustomBgUploadRef.current = null;
		setIsUploadingCustomBg(false);
		setCustomPartyBg(null);
		try {
			window.localStorage.removeItem("alphamate_custom_party_bg");
		} catch {}
		const myEffectiveUid = auth.currentUser?.uid || currentUser.id;
		const isRoomMod = !!activePartyRoom && (activePartyRoom.host?.id === myEffectiveUid || activePartyRoom.isHostPresent === false && activePartyRoom.actingHostId === myEffectiveUid || (activePartyRoom.moderatorIds || []).includes(myEffectiveUid));
		if (activePartyRoom?.id && isRoomMod) {
			const nowMs = Date.now();
			lastBgSignalAtRef.current = nowMs;
			updateActivePartyRoomBackground(activePartyRoom.id, {
				backgroundTheme: roomBackground,
				customBackgroundUrl: "",
				backgroundUpdatedAtMs: nowMs
			});
			updatePartyRoomFields(activePartyRoom.id, {
				customBackgroundUrl: "",
				backgroundTheme: roomBackground,
				backgroundUpdatedAtMs: nowMs
			}).catch(() => {});
			realtimeSocket.sendRoomSignal("party", activePartyRoom.id, {
				type: "party_background_sync",
				customBackgroundUrl: "",
				backgroundTheme: roomBackground,
				updatedAtMs: nowMs
			});
			realtimeSocket.announcePartyRoom({
				id: activePartyRoom.id,
				...activePartyRoom.sessionId ? { sessionId: activePartyRoom.sessionId } : {},
				backgroundTheme: roomBackground,
				customBackgroundUrl: "",
				backgroundUpdatedAtMs: nowMs,
				lastSeenAtMs: nowMs
			});
			if (activePartyRoom.host?.id === myEffectiveUid) saveHostPartySettingsToFirestore(activePartyRoom.host.id, {
				customBackgroundUrl: "",
				backgroundTheme: roomBackground
			}).catch(() => {});
		}
		showToast("Custom room background cleared for everyone.");
	};
	const handleSelectCustomPartyBg = (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file || !file.type.startsWith("image/")) {
			showToast("Please choose an image from your gallery.");
			return;
		}
		if (file.size > 12582912) {
			showToast("Background image must be 12 MB or smaller.");
			return;
		}
		const uploadSeq = ++customBgUploadSeqRef.current;
		let cloudResolved = false;
		const activeRoomId = activePartyRoom?.id || null;
		const activeRoomSessionId = activePartyRoom?.sessionId;
		const activeHostId = activePartyRoom?.host?.id || "";
		const myEffectiveUid = auth.currentUser?.uid || currentUser.id;
		const isRoomMod = !!activePartyRoom && (activeHostId === myEffectiveUid || activePartyRoom.isHostPresent === false && activePartyRoom.actingHostId === myEffectiveUid || (activePartyRoom.moderatorIds || []).includes(myEffectiveUid));
		const reader = new FileReader();
		reader.onload = () => {
			if (uploadSeq !== customBgUploadSeqRef.current || cloudResolved) return;
			const img = new Image();
			img.onload = () => {
				if (uploadSeq !== customBgUploadSeqRef.current || cloudResolved) return;
				try {
					const scale = Math.min(1, 1280 / Math.max(img.width, img.height));
					const canvas = document.createElement("canvas");
					canvas.width = Math.max(1, Math.round(img.width * scale));
					canvas.height = Math.max(1, Math.round(img.height * scale));
					const ctx = canvas.getContext("2d");
					if (!ctx) return;
					ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
					const dataUrl = canvas.toDataURL("image/jpeg", .85);
					if (uploadSeq === customBgUploadSeqRef.current && !cloudResolved) setCustomPartyBg(dataUrl);
				} catch {}
			};
			img.src = String(reader.result || "");
		};
		reader.readAsDataURL(file);
		setIsUploadingCustomBg(true);
		const uploadPromise = uploadPartyRoomCover(file).catch(() => uploadPartyBackgroundToBackend(file, activeRoomId || void 0)).then((uploadedUrl) => {
			const resolvedUrl = resolvePartyMediaUrl(uploadedUrl);
			if (!resolvedUrl) throw new Error("Could not generate a reachable background URL.");
			cloudResolved = true;
			if (uploadSeq !== customBgUploadSeqRef.current) return null;
			setCustomPartyBg(resolvedUrl);
			try {
				window.localStorage.setItem("alphamate_custom_party_bg", resolvedUrl);
			} catch {}
			if (activeRoomId && isRoomMod) {
				const nowMs = Date.now();
				lastBgSignalAtRef.current = nowMs;
				updateActivePartyRoomBackground(activeRoomId, {
					backgroundTheme: roomBackground,
					customBackgroundUrl: resolvedUrl,
					backgroundUpdatedAtMs: nowMs
				});
				updatePartyRoomFields(activeRoomId, {
					customBackgroundUrl: resolvedUrl,
					backgroundTheme: roomBackground,
					backgroundUpdatedAtMs: nowMs
				}).catch(() => {});
				realtimeSocket.sendRoomSignal("party", activeRoomId, {
					type: "party_background_sync",
					customBackgroundUrl: resolvedUrl,
					backgroundTheme: roomBackground,
					updatedAtMs: nowMs
				});
				realtimeSocket.announcePartyRoom({
					id: activeRoomId,
					...activeRoomSessionId ? { sessionId: activeRoomSessionId } : {},
					backgroundTheme: roomBackground,
					customBackgroundUrl: resolvedUrl,
					backgroundUpdatedAtMs: nowMs,
					lastSeenAtMs: nowMs
				});
				if (activeHostId === myEffectiveUid) saveHostPartySettingsToFirestore(activeHostId, {
					customBackgroundUrl: resolvedUrl,
					backgroundTheme: roomBackground
				}).catch(() => {});
				setShowBackgroundModal(false);
				showToast("Gallery background synced live for everyone! 🖼️");
			} else showToast("Gallery background ready for everyone! 🖼️");
			return resolvedUrl;
		}).catch((err) => {
			if (uploadSeq === customBgUploadSeqRef.current) showToast(err instanceof Error ? err.message : "Could not upload gallery background. Please retry.");
			return null;
		}).finally(() => {
			if (uploadSeq === customBgUploadSeqRef.current) setIsUploadingCustomBg(false);
			if (pendingCustomBgUploadRef.current === uploadPromise) pendingCustomBgUploadRef.current = null;
		});
		pendingCustomBgUploadRef.current = uploadPromise;
	};
	const handleChangeLiveRoomCover = (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file || !file.type.startsWith("image/")) {
			showToast("Please select an image from your gallery.");
			return;
		}
		if (file.size > 6291456) {
			showToast("Room cover image must be 6 MB or smaller.");
			return;
		}
		const targetRoomId = activePartyRoom?.id;
		if (!targetRoomId) return;
		setIsUpdatingLiveCover(true);
		uploadPartyRoomCover(file).then((uploadedUrl) => {
			updatePartyRoomFields(targetRoomId, { coverImageUrl: uploadedUrl }).catch(() => {});
			showToast("Room cover photo updated! 🖼️");
		}).catch((err) => {
			showToast(err instanceof Error ? err.message : "Could not update room cover.");
		}).finally(() => {
			setIsUpdatingLiveCover(false);
		});
	};
	const [showLeaderboardModal, setShowLeaderboardModal] = (0, import_react.useState)(false);
	const [showHostAnalyticsCard, setShowHostAnalyticsCard] = (0, import_react.useState)(false);
	const [sessionPeakViewers, setSessionPeakViewers] = (0, import_react.useState)(0);
	const [sessionAnalyticsSamples, setSessionAnalyticsSamples] = (0, import_react.useState)([]);
	const sessionMetricsRef = (0, import_react.useRef)({
		viewers: 0,
		peakViewers: 0,
		giftCoins: 0,
		hearts: 0
	});
	const lastSampleRecordedAtRef = (0, import_react.useRef)(0);
	const [showVoiceFilterModal, setShowVoiceFilterModal] = (0, import_react.useState)(false);
	const [activeVoiceFilter, setActiveVoiceFilter] = (0, import_react.useState)(() => audioFilter.getPreset());
	const [partyGivers, setPartyGivers] = (0, import_react.useState)([]);
	const getMaxConcurrentPartyGifts = (0, import_react.useCallback)(() => 1, []);
	const [activePartyGiftAnimations, setActivePartyGiftAnimations] = (0, import_react.useState)([]);
	const partyGiftQueueRef = (0, import_react.useRef)([]);
	const seenPartyGiftEventIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const partyMessagesHydratedRef = (0, import_react.useRef)(false);
	const partyGiftStartedAtRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const partyGiftHeartbeatsRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const partyGiftDurationMapRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const lastPartyResetKeyRef = (0, import_react.useRef)({
		roomId: "",
		sessionId: ""
	});
	const [activeVipEntry, setActiveVipEntry] = (0, import_react.useState)(null);
	const vipEntryQueueRef = (0, import_react.useRef)([]);
	const seenJoinSessionIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const activePresentUserIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const seenPresenceCommentKeysRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const selfEntryPlayedRoomRef = (0, import_react.useRef)("");
	const wsViewersSeededRef = (0, import_react.useRef)(false);
	const lastHostViewerPersistAtRef = (0, import_react.useRef)(0);
	const partyJoinedAtRef = (0, import_react.useRef)(Date.now());
	const seenPartyBannerIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const knownAvatarByUserIdRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const knownProfileByUserIdRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const isPlaceholderProfileName = (name) => {
		if (typeof name !== "string") return true;
		const trimmed = name.trim();
		if (!trimmed) return true;
		const lower = trimmed.toLowerCase();
		return lower === "u" || lower === "user" || lower === "guest" || lower === "unknown";
	};
	const cacheKnownUserProfile = (0, import_react.useCallback)((u) => {
		if (!u?.id) return;
		const validAv = isValidAvatarUrl(u.avatar) ? String(u.avatar).trim() : "";
		if (validAv) knownAvatarByUserIdRef.current.set(u.id, validAv);
		const prev = knownProfileByUserIdRef.current.get(u.id);
		const nextDisplayName = !isPlaceholderProfileName(u.displayName) ? String(u.displayName).trim() : !isPlaceholderProfileName(prev?.displayName) ? String(prev?.displayName).trim() : prev?.displayName || "Guest";
		knownProfileByUserIdRef.current.set(u.id, {
			displayName: nextDisplayName,
			avatar: validAv || prev?.avatar || knownAvatarByUserIdRef.current.get(u.id) || "",
			vipTier: typeof u.vipTier === "number" ? u.vipTier : prev?.vipTier,
			level: typeof u.level === "number" ? u.level : prev?.level,
			isHost: typeof u.isHost === "boolean" ? u.isHost : prev?.isHost
		});
	}, []);
	const resolveSeatDisplayName = (0, import_react.useCallback)((user, fallback = "Guest") => {
		if (!user) return fallback;
		if (!isPlaceholderProfileName(user.displayName)) return String(user.displayName).trim();
		const uid = user.id || "";
		if (uid) {
			const fromDirectory = realUsers.find((u) => u.id === uid);
			if (!isPlaceholderProfileName(fromDirectory?.displayName)) return String(fromDirectory.displayName).trim();
			const fromViewers = wsPartyViewers.find((v) => v.id === uid);
			if (!isPlaceholderProfileName(fromViewers?.displayName)) return String(fromViewers.displayName).trim();
			const fromVoice = activeVoiceParticipants.find((p) => p.userId === uid);
			if (!isPlaceholderProfileName(fromVoice?.displayName)) return String(fromVoice.displayName).trim();
			const fromCache = knownProfileByUserIdRef.current.get(uid);
			if (!isPlaceholderProfileName(fromCache?.displayName)) return String(fromCache.displayName).trim();
		}
		if (typeof user.username === "string") {
			const cleanHandle = user.username.trim().replace(/^@+/, "");
			if (!isPlaceholderProfileName(cleanHandle)) return cleanHandle;
		}
		return fallback;
	}, [
		realUsers,
		wsPartyViewers,
		activeVoiceParticipants
	]);
	const resolveStableUserAvatar = (0, import_react.useCallback)((userId, rawAvatar) => {
		if (isValidAvatarUrl(rawAvatar)) {
			const clean = String(rawAvatar).trim();
			if (userId) knownAvatarByUserIdRef.current.set(userId, clean);
			return clean;
		}
		if (userId) {
			const cached = knownAvatarByUserIdRef.current.get(userId);
			if (isValidAvatarUrl(cached)) return cached;
			const fromDirectory = realUsers.find((u) => u.id === userId)?.avatar;
			if (isValidAvatarUrl(fromDirectory)) {
				const clean = String(fromDirectory).trim();
				knownAvatarByUserIdRef.current.set(userId, clean);
				return clean;
			}
			const fromViewers = wsPartyViewers.find((v) => v.id === userId)?.avatar;
			if (isValidAvatarUrl(fromViewers)) {
				const clean = String(fromViewers).trim();
				knownAvatarByUserIdRef.current.set(userId, clean);
				return clean;
			}
		}
		return DEFAULT_AVATAR_URL;
	}, [realUsers, wsPartyViewers]);
	const resolveSeatVipTier = (0, import_react.useCallback)((user) => {
		if (!user) return 0;
		const uid = typeof user.id === "string" ? user.id.trim() : "";
		const selfUid = auth.currentUser?.uid || currentUser.id;
		if (uid && (uid === selfUid || uid === currentUser.id)) return resolveVipFrameTier(currentUser.vipTier, currentUser.vipFrame);
		if (uid) {
			const fromDirectory = realUsers.find((u) => u.id === uid);
			if (fromDirectory) {
				const dirTier = resolveVipFrameTier(fromDirectory.vipTier, fromDirectory.vipFrame);
				if (dirTier > 0) return dirTier;
			}
		}
		const directTier = resolveVipFrameTier(user.vipTier, user.vipFrame);
		if (directTier > 0) return directTier;
		if (uid) {
			const fromViewers = wsPartyViewers.find((v) => v.id === uid);
			const viewerTier = resolveVipFrameTier(fromViewers?.vipTier);
			if (viewerTier > 0) return viewerTier;
			const fromVoice = activeVoiceParticipants.find((p) => p.userId === uid);
			const voiceTier = resolveVipFrameTier(fromVoice?.vipTier);
			if (voiceTier > 0) return voiceTier;
			const fromCache = knownProfileByUserIdRef.current.get(uid);
			const cacheTier = resolveVipFrameTier(fromCache?.vipTier);
			if (cacheTier > 0) return cacheTier;
		}
		return 0;
	}, [
		currentUser.id,
		currentUser.vipTier,
		currentUser.vipFrame,
		realUsers,
		wsPartyViewers,
		activeVoiceParticipants
	]);
	const handleAvatarImgError = (0, import_react.useCallback)((userId) => (e) => {
		const img = e.currentTarget;
		if (Number(img.dataset.avatarRetry || "0") === 0 && userId) {
			const fallbackCandidate = knownAvatarByUserIdRef.current.get(userId) || realUsers.find((u) => u.id === userId)?.avatar || wsPartyViewers.find((v) => v.id === userId)?.avatar || "";
			if (isValidAvatarUrl(fallbackCandidate) && fallbackCandidate !== img.src) {
				img.dataset.avatarRetry = "1";
				img.src = fallbackCandidate;
				return;
			}
		}
		if (img.dataset.avatarFallback === "1") return;
		img.dataset.avatarFallback = "1";
		img.src = DEFAULT_AVATAR_URL;
	}, [realUsers, wsPartyViewers]);
	(0, import_react.useEffect)(() => {
		if (activePartyRoom?.host?.id) cacheKnownUserProfile({
			...activePartyRoom.host,
			isHost: true
		});
		if (Array.isArray(activePartyRoom?.seats)) activePartyRoom.seats.forEach((s) => {
			if (s?.user?.id) cacheKnownUserProfile(s.user);
		});
		wsPartyViewers.forEach((v) => {
			if (v?.id) cacheKnownUserProfile(v);
		});
		realUsers.forEach((u) => {
			if (u?.id && isValidAvatarUrl(u.avatar)) knownAvatarByUserIdRef.current.set(u.id, String(u.avatar).trim());
		});
	}, [
		activePartyRoom?.host,
		activePartyRoom?.seats,
		wsPartyViewers,
		realUsers,
		cacheKnownUserProfile
	]);
	const enqueueVipEntry = (0, import_react.useCallback)((incoming, options) => {
		if (Number(incoming.vipTier || 0) < 1) return;
		if (!options?.bypassCooldown) {
			const dedupeKey = options?.joinSessionId ? `js:${options.joinSessionId}` : `uid:${incoming.roomId}:${incoming.userId}`;
			if (seenJoinSessionIdsRef.current.has(dedupeKey)) return;
			seenJoinSessionIdsRef.current.add(dedupeKey);
			if (seenJoinSessionIdsRef.current.size > 1e3) {
				const oldest = seenJoinSessionIdsRef.current.values().next().value;
				if (oldest) seenJoinSessionIdsRef.current.delete(oldest);
			}
		}
		setActiveVipEntry((current) => {
			if (!current) return incoming;
			if (current.userId === incoming.userId && !options?.bypassCooldown) return current;
			if (!options?.bypassCooldown && vipEntryQueueRef.current.some((item) => item.userId === incoming.userId)) return current;
			const nextQueue = [...vipEntryQueueRef.current, incoming].sort((a, b) => b.vipTier - a.vipTier || a.timestamp - b.timestamp);
			vipEntryQueueRef.current = nextQueue.slice(0, 10);
			return current;
		});
	}, []);
	const handleVipEntryComplete = (0, import_react.useCallback)((completedId) => {
		setActiveVipEntry((current) => {
			if (current && current.id !== completedId) return current;
			return vipEntryQueueRef.current.shift() || null;
		});
	}, []);
	const enqueuePartyGiftAnimation = (0, import_react.useCallback)((incoming) => {
		downloadGiftToLocalCache(incoming.gift);
		setActivePartyGiftAnimations((current) => {
			if (current.some((item) => item.id === incoming.id)) return current;
			const maxConcurrent = getMaxConcurrentPartyGifts();
			if (current.length < maxConcurrent) {
				const now = Date.now();
				partyGiftStartedAtRef.current.set(incoming.id, now);
				partyGiftHeartbeatsRef.current.set(incoming.id, now);
				return [...current, incoming];
			}
			if (!partyGiftQueueRef.current.some((item) => item.id === incoming.id)) partyGiftQueueRef.current = [...partyGiftQueueRef.current, incoming].slice(0, 200);
			return current;
		});
	}, [getMaxConcurrentPartyGifts]);
	const handlePartyGiftOverlayComplete = (0, import_react.useCallback)((completedEventId) => {
		setActivePartyGiftAnimations((current) => {
			const targetId = completedEventId || current[0]?.id;
			if (!targetId) return current;
			partyGiftStartedAtRef.current.delete(targetId);
			partyGiftHeartbeatsRef.current.delete(targetId);
			partyGiftDurationMapRef.current.delete(targetId);
			const remaining = current.filter((item) => item.id !== targetId);
			const maxConcurrent = getMaxConcurrentPartyGifts();
			while (remaining.length < maxConcurrent && partyGiftQueueRef.current.length > 0) {
				const nextQueued = partyGiftQueueRef.current.shift();
				if (nextQueued && !remaining.some((item) => item.id === nextQueued.id)) {
					const now = Date.now();
					partyGiftStartedAtRef.current.set(nextQueued.id, now);
					partyGiftHeartbeatsRef.current.set(nextQueued.id, now);
					remaining.push(nextQueued);
				}
			}
			const upcoming = partyGiftQueueRef.current[0];
			if (upcoming) downloadGiftToLocalCache(upcoming.gift);
			return remaining;
		});
	}, [getMaxConcurrentPartyGifts]);
	const handlePartyGiftDurationDetected = (0, import_react.useCallback)((eventId, durationMs) => {
		if (Number.isFinite(durationMs) && durationMs > 0) partyGiftDurationMapRef.current.set(eventId, durationMs);
		partyGiftHeartbeatsRef.current.set(eventId, Date.now());
	}, []);
	const handlePartyGiftPlaybackProgress = (0, import_react.useCallback)((eventId, _currentTimeMs, durationMs) => {
		if (Number.isFinite(durationMs) && durationMs > 0) partyGiftDurationMapRef.current.set(eventId, durationMs);
		partyGiftHeartbeatsRef.current.set(eventId, Date.now());
	}, []);
	(0, import_react.useEffect)(() => {
		if (!activePartyRoom?.id) return;
		let cancelled = false;
		hydrateGiftMediaCacheIndex().then(() => {
			if (cancelled) return;
			const list = publishedCatalogGiftsRef.current;
			if (list && list.length > 0) syncAdminGiftsCache(list);
		});
		return () => {
			cancelled = true;
		};
	}, [activePartyRoom?.id, publishedCatalogGifts]);
	(0, import_react.useEffect)(() => {
		return audioFilter.subscribe(setActiveVoiceFilter);
	}, []);
	(0, import_react.useEffect)(() => {
		if (activePartyGiftAnimations.length === 0) return;
		const pruneExpired = () => {
			const now = Date.now();
			const expiredIds = [];
			for (const item of activePartyGiftAnimations) {
				const startedAt = partyGiftStartedAtRef.current.get(item.id) || item.timestamp || now;
				const lastActiveAt = partyGiftHeartbeatsRef.current.get(item.id) || startedAt;
				const coinsVal = Number(item.gift?.costInCoins ?? item.gift?.coins ?? 0);
				if (!Boolean(item.gift?.advancedConfig)) {
					const hardCeiling = coinsVal <= 100 ? 4500 : 14e3;
					const inactivityLimit = coinsVal <= 100 ? 3500 : 6e3;
					if (now - startedAt >= hardCeiling || now - lastActiveAt >= inactivityLimit) expiredIds.push(item.id);
				} else {
					const detectedMs = partyGiftDurationMapRef.current.get(item.id) || Number(item.gift?.advancedConfig?.durationMs || 1e4);
					const hardCeiling = Math.min(45e3, Math.max(14e3, detectedMs + 1e4));
					if (now - startedAt >= hardCeiling || now - lastActiveAt >= 14e3) expiredIds.push(item.id);
				}
			}
			if (expiredIds.length > 0) expiredIds.forEach((id) => handlePartyGiftOverlayComplete(id));
		};
		const failSafePoll = setInterval(pruneExpired, 1200);
		window.addEventListener("focus", pruneExpired);
		window.addEventListener("pageshow", pruneExpired);
		document.addEventListener("visibilitychange", pruneExpired);
		return () => {
			clearInterval(failSafePoll);
			window.removeEventListener("focus", pruneExpired);
			window.removeEventListener("pageshow", pruneExpired);
			document.removeEventListener("visibilitychange", pruneExpired);
		};
	}, [activePartyGiftAnimations, handlePartyGiftOverlayComplete]);
	(0, import_react.useEffect)(() => {
		const nextRoomId = activePartyRoom?.id || "";
		const nextSessionId = activePartyRoom?.sessionId || "";
		const prev = lastPartyResetKeyRef.current;
		const isSameRoomHydratingSession = nextRoomId !== "" && prev.roomId === nextRoomId && prev.sessionId === "" && nextSessionId !== "";
		lastPartyResetKeyRef.current = {
			roomId: nextRoomId,
			sessionId: nextSessionId
		};
		if (isSameRoomHydratingSession) return;
		partyJoinedAtRef.current = Date.now();
		seenPartyBannerIdsRef.current.clear();
		seenPartyGiftEventIdsRef.current.clear();
		partyMessagesHydratedRef.current = false;
		partyGiftStartedAtRef.current.clear();
		partyGiftHeartbeatsRef.current.clear();
		partyGiftQueueRef.current = [];
		lastSyncedViewerCountRef.current = -1;
		setActivePartyGiftAnimations([]);
		setActiveVipEntry(null);
		vipEntryQueueRef.current = [];
		seenJoinSessionIdsRef.current.clear();
		activePresentUserIdsRef.current.clear();
		seenPresenceCommentKeysRef.current.clear();
		setSelectedGiftRecipientIds([]);
		setGiftRecipientUser(null);
		if (!nextRoomId) {
			selfEntryPlayedRoomRef.current = "";
			setWsPartyViewerCount(0);
		}
		wsViewersSeededRef.current = false;
		lastHostViewerPersistAtRef.current = 0;
		clearActiveGiftBanner();
		setChatItems([]);
		setPartyGivers([]);
		setShowHostAnalyticsCard(false);
		setSessionPeakViewers(0);
		setSessionAnalyticsSamples([]);
		sessionMetricsRef.current = {
			viewers: 0,
			peakViewers: 0,
			giftCoins: 0,
			hearts: 0
		};
		lastSampleRecordedAtRef.current = 0;
		setTotalHeartCount(0);
		setHearts([]);
		setIsRoomPKActive(false);
		setShowRoomPKVictoryModal(false);
		setShowRoomPKInviteModal(false);
		setShowRoomPKIncomingModal(false);
		setActivePKChallenger(null);
		setRoomPKTimeLeft(300);
		setLeftRoomPKScore(0);
		setRightRoomPKScore(0);
		audioManager.stopAll();
		return () => {
			if (!activePartyRoom?.id) {
				setActivePartyGiftAnimations([]);
				clearActiveGiftBanner();
				audioManager.stopAll();
			}
		};
	}, [
		activePartyRoom?.id,
		activePartyRoom?.sessionId,
		clearActiveGiftBanner
	]);
	(0, import_react.useEffect)(() => {
		if (!activeGiftBanner) return;
		const now = Date.now();
		if (activeGiftBanner.context === "party" && Boolean(activePartyRoom?.id) && activeGiftBanner.roomId === activePartyRoom?.id && activeGiftBanner.createdAtMs >= partyJoinedAtRef.current - 500 && now - activeGiftBanner.createdAtMs < 3500 && !seenPartyBannerIdsRef.current.has(activeGiftBanner.id) && activePartyRoom?.id) {
			seenPartyBannerIdsRef.current.add(activeGiftBanner.id);
			enqueuePartyGiftAnimation({
				id: `party_ext_gift_${activeGiftBanner.id}`,
				gift: activeGiftBanner.gift,
				senderName: activeGiftBanner.sender,
				senderAvatar: activeGiftBanner.senderAvatar,
				senderVipTier: activeGiftBanner.senderVipTier || 1,
				recipientName: activeGiftBanner.recipient,
				comboCount: 1,
				quantity: activeGiftBanner.quantity || 1,
				timestamp: activeGiftBanner.createdAtMs,
				roomId: activePartyRoom.id
			});
		}
		clearActiveGiftBanner();
	}, [
		activeGiftBanner,
		activePartyRoom?.id,
		clearActiveGiftBanner
	]);
	const { topOverallRankings, dailyTopGivers, topPartyHosts } = (0, import_react.useMemo)(() => {
		const userById = /* @__PURE__ */ new Map();
		const addCandidateUser = (u) => {
			if (!u || !u.id || u.id.startsWith("lb_member_")) return;
			const existing = userById.get(u.id);
			if (!existing) userById.set(u.id, u);
			else userById.set(u.id, {
				...existing,
				...u,
				level: Math.max(existing.level || 0, u.level || 0),
				vipTier: Math.max(existing.vipTier || 0, u.vipTier || 0),
				diamonds: Math.max(existing.diamonds || 0, u.diamonds || 0),
				totalCoinsSpent: Math.max(existing.totalCoinsSpent || 0, u.totalCoinsSpent || 0),
				avatar: u.avatar || existing.avatar
			});
		};
		addCandidateUser(currentUser);
		(realUsers || []).forEach(addCandidateUser);
		(partyRooms || []).forEach((room) => {
			addCandidateUser(room.host);
			(room.seats || []).forEach((seat) => addCandidateUser(seat.user));
		});
		if (activePartyRoom) {
			addCandidateUser(activePartyRoom.host);
			(activePartyRoom.seats || []).forEach((seat) => addCandidateUser(seat.user));
		}
		partyGivers.forEach((g) => addCandidateUser(g.user));
		const lbById = /* @__PURE__ */ new Map();
		const mergeLb = (uid, rec, fallbackUser) => {
			if (!uid || uid.startsWith("lb_member_")) return;
			if (!userById.has(uid) && fallbackUser?.displayName) addCandidateUser({
				id: uid,
				uniqueId: fallbackUser.uniqueId || `AM_${uid.slice(0, 6).toUpperCase()}`,
				username: fallbackUser.username || "alpha",
				displayName: fallbackUser.displayName,
				avatar: fallbackUser.avatar || "",
				bio: "",
				followersCount: 0,
				followingCount: 0,
				likesCount: 0,
				level: Number(fallbackUser.level || 0),
				xp: 0,
				nextLevelXp: 100,
				vipTier: Number(fallbackUser.vipTier || 0),
				coins: 0,
				diamonds: Number(fallbackUser.diamonds || 0),
				isVerified: false
			});
			const prev = lbById.get(uid) || {
				receivedCoins: 0,
				sentCoins: 0,
				giftsCount: 0,
				sentGiftsCount: 0
			};
			lbById.set(uid, {
				receivedCoins: Math.max(prev.receivedCoins, Number(rec.received || 0)),
				sentCoins: Math.max(prev.sentCoins, Number(rec.sent || 0)),
				giftsCount: Math.max(prev.giftsCount, Number(rec.gifts || 0)),
				sentGiftsCount: Math.max(prev.sentGiftsCount, Number(rec.sentGifts || 0))
			});
		};
		(firestoreLeaderboardEntries || []).forEach((e) => {
			mergeLb(e.uid, {
				received: e.receivedGiftCoins || e.receivedDiamonds || 0,
				sent: e.sentGiftCoins || 0,
				gifts: e.giftsCount || 0,
				sentGifts: e.sentGiftsCount || 0
			}, {
				uniqueId: e.uniqueId,
				username: e.username,
				displayName: e.displayName,
				avatar: e.avatar,
				level: e.level,
				vipTier: e.vipTier,
				diamonds: e.receivedDiamonds
			});
		});
		Object.values(localLeaderboardOverrides || {}).forEach((e) => {
			mergeLb(e.uid, {
				received: e.receivedGiftCoins || e.receivedDiamonds || 0,
				sent: e.sentGiftCoins || 0,
				gifts: e.giftsCount || 0,
				sentGifts: e.sentGiftsCount || 0
			}, {
				uniqueId: e.uniqueId,
				username: e.username,
				displayName: e.displayName,
				avatar: e.avatar,
				level: e.level,
				vipTier: e.vipTier,
				diamonds: e.receivedDiamonds
			});
		});
		const txSentMap = /* @__PURE__ */ new Map();
		const txReceivedMap = /* @__PURE__ */ new Map();
		(giftTransactions || []).forEach((tx) => {
			const coinsAmt = Number(tx.totalCoins || 0);
			if (tx.senderId) {
				const prev = txSentMap.get(tx.senderId) || {
					coins: 0,
					count: 0
				};
				txSentMap.set(tx.senderId, {
					coins: prev.coins + coinsAmt,
					count: prev.count + (tx.quantity || 1)
				});
			}
			if (tx.recipientId) {
				const prev = txReceivedMap.get(tx.recipientId) || {
					coins: 0,
					count: 0
				};
				txReceivedMap.set(tx.recipientId, {
					coins: prev.coins + coinsAmt,
					count: prev.count + (tx.quantity || 1)
				});
			}
		});
		const sessionGiverMap = /* @__PURE__ */ new Map();
		partyGivers.forEach((g) => sessionGiverMap.set(g.user.id, g));
		const hostRoomMap = /* @__PURE__ */ new Map();
		(partyRooms || []).forEach((room) => {
			if (!room.host?.id) return;
			const prev = hostRoomMap.get(room.host.id);
			const roomCoins = Number(room.totalGiftCoins || 0);
			if (!prev || roomCoins >= prev.roomCoins) hostRoomMap.set(room.host.id, {
				roomTitle: room.title || "Live Party Room",
				roomId: room.id,
				roomCoins
			});
		});
		if (activePartyRoom?.host?.id) hostRoomMap.set(activePartyRoom.host.id, {
			roomTitle: activePartyRoom.title || "Live Party Room",
			roomId: activePartyRoom.id,
			roomCoins: Math.max(Number(activePartyRoom.totalGiftCoins || 0), hostRoomMap.get(activePartyRoom.host.id)?.roomCoins || 0)
		});
		const allUsers = Array.from(userById.values());
		const overall = allUsers.map((u) => {
			const lb = lbById.get(u.id);
			const sess = sessionGiverMap.get(u.id);
			const txS = txSentMap.get(u.id);
			const txR = txReceivedMap.get(u.id);
			const roomMeta = hostRoomMap.get(u.id);
			return {
				user: u,
				totalCoins: Math.max(lb?.receivedCoins || 0, txR?.coins || 0, roomMeta?.roomCoins || 0, Number(u.diamonds || 0)) + Math.max(lb?.sentCoins || 0, sess?.totalCoins || 0, txS?.coins || 0, Number(u.totalCoinsSpent || 0)),
				giftCount: Math.max(sess?.giftCount || 0, lb?.sentGiftsCount || 0, txS?.count || 0),
				roomTitle: roomMeta?.roomTitle,
				roomId: roomMeta?.roomId,
				badge: roomMeta ? `🎙️ Live Host • ${roomMeta.roomTitle}` : `Lv.${u.level || 0} • @${u.username || "alpha"}`
			};
		}).sort((a, b) => b.totalCoins - a.totalCoins || (b.user.level || 0) - (a.user.level || 0) || (b.user.followersCount || 0) - (a.user.followersCount || 0));
		const hosts = allUsers.map((u) => {
			const lb = lbById.get(u.id);
			const txR = txReceivedMap.get(u.id);
			const roomMeta = hostRoomMap.get(u.id);
			const earned = Math.max(roomMeta?.roomCoins || 0, lb?.receivedCoins || 0, txR?.coins || 0, Number(u.diamonds || 0));
			return {
				user: u,
				totalCoins: earned,
				roomTitle: roomMeta?.roomTitle || `Lv.${u.level || 0} Host`,
				roomId: roomMeta?.roomId,
				badge: roomMeta ? `🔴 LIVE • ${roomMeta.roomTitle}` : earned > 0 ? `${earned.toLocaleString()} Host Earnings` : `Lv.${u.level || 0} Creator`,
				_isLiveHost: Boolean(roomMeta)
			};
		}).sort((a, b) => b.totalCoins - a.totalCoins || Number(b._isLiveHost) - Number(a._isLiveHost) || (b.user.level || 0) - (a.user.level || 0)).map(({ _isLiveHost: _ignored, ...entry }) => entry);
		return {
			topOverallRankings: overall,
			dailyTopGivers: allUsers.map((u) => {
				const lb = lbById.get(u.id);
				const sess = sessionGiverMap.get(u.id);
				const txS = txSentMap.get(u.id);
				const gifted = Math.max(sess?.totalCoins || 0, lb?.sentCoins || 0, txS?.coins || 0, Number(u.totalCoinsSpent || 0));
				const giftCount = Math.max(sess?.giftCount || 0, lb?.sentGiftsCount || 0, txS?.count || 0);
				return {
					user: u,
					totalCoins: gifted,
					giftCount,
					badge: sess && sess.totalCoins > 0 ? `Room Gifter • ${sess.totalCoins.toLocaleString()} coins` : giftCount > 0 ? `${giftCount} gifts sent` : `Lv.${u.level || 0} Supporter`
				};
			}).sort((a, b) => b.totalCoins - a.totalCoins || (b.giftCount || 0) - (a.giftCount || 0) || (b.user.level || 0) - (a.user.level || 0)),
			topPartyHosts: hosts
		};
	}, [
		currentUser,
		realUsers,
		partyRooms,
		activePartyRoom,
		partyGivers,
		firestoreLeaderboardEntries,
		localLeaderboardOverrides,
		giftTransactions
	]);
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	const [chatFilter, setChatFilter] = (0, import_react.useState)("all");
	const [chatCollapsed, setChatCollapsed] = (0, import_react.useState)(false);
	const [isRoomPKActive, setIsRoomPKActive] = (0, import_react.useState)(false);
	const [showRoomPKInviteModal, setShowRoomPKInviteModal] = (0, import_react.useState)(false);
	const [showRoomPKIncomingModal, setShowRoomPKIncomingModal] = (0, import_react.useState)(false);
	const [showRoomPKVictoryModal, setShowRoomPKVictoryModal] = (0, import_react.useState)(false);
	const [activePKChallenger, setActivePKChallenger] = (0, import_react.useState)(null);
	const [roomPKTimeLeft, setRoomPKTimeLeft] = (0, import_react.useState)(300);
	const [leftRoomPKScore, setLeftRoomPKScore] = (0, import_react.useState)(0);
	const [rightRoomPKScore, setRightRoomPKScore] = (0, import_react.useState)(0);
	const [moderatorIds, setModeratorIds] = (0, import_react.useState)(activePartyRoom?.moderatorIds || []);
	const [kickedUserIds, setKickedUserIds] = (0, import_react.useState)(activePartyRoom?.kickedUserIds || []);
	const [blockedUserIds, setBlockedUserIds] = (0, import_react.useState)(activePartyRoom?.blockedUserIds || []);
	const [selectedUserForActionSheet, setSelectedUserForActionSheet] = (0, import_react.useState)(null);
	const [selectedUserSeatIndex, setSelectedUserSeatIndex] = (0, import_react.useState)(null);
	const [showUserActionSheet, setShowUserActionSheet] = (0, import_react.useState)(false);
	const [showViewersModal, setShowViewersModal] = (0, import_react.useState)(false);
	const [hearts, setHearts] = (0, import_react.useState)([]);
	const [totalHeartCount, setTotalHeartCount] = (0, import_react.useState)(0);
	const [activeViewers, setActiveViewers] = (0, import_react.useState)(activePartyRoom?.activeViewers || 0);
	const [speakingGuestIndex, setSpeakingGuestIndex] = (0, import_react.useState)(0);
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("Trending");
	const [showCreateModal, setShowCreateModal] = (0, import_react.useState)(false);
	const [newRoomTitle, setNewRoomTitle] = (0, import_react.useState)("Chill & Acoustic Lounge 💜");
	const [newRoomCover, setNewRoomCover] = (0, import_react.useState)("");
	const [isUploadingRoomCover, setIsUploadingRoomCover] = (0, import_react.useState)(false);
	const roomCoverInputRef = (0, import_react.useRef)(null);
	const [createRoomLevel, setCreateRoomLevel] = (0, import_react.useState)(currentUser.level >= 25 ? 4 : currentUser.level >= 20 ? 3 : currentUser.level >= 10 ? 2 : 1);
	const [createCategory, setCreateCategory] = (0, import_react.useState)("Music");
	const [createRoomError, setCreateRoomError] = (0, import_react.useState)(null);
	const [isLaunchingRoom, setIsLaunchingRoom] = (0, import_react.useState)(false);
	const [isSigningInToHost, setIsSigningInToHost] = (0, import_react.useState)(false);
	const lastVoiceModeRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (activePartyRoom?.level) setPartyLevel(activePartyRoom.level);
		if (activePartyRoom?.id) {
			setIsLaunchingRoom(false);
			setShowCreateModal(false);
			setCreateRoomError(null);
		}
	}, [activePartyRoom?.id, activePartyRoom?.level]);
	(0, import_react.useEffect)(() => {
		if (!isRoomPKActive) return;
		const timer = setInterval(() => {
			setRoomPKTimeLeft((prev) => {
				if (prev <= 1) {
					clearInterval(timer);
					setIsRoomPKActive(false);
					setShowRoomPKVictoryModal(true);
					return 0;
				}
				return prev - 1;
			});
		}, 1e3);
		return () => {
			clearInterval(timer);
		};
	}, [isRoomPKActive]);
	const commentsEndRef = (0, import_react.useRef)(null);
	const lastTapRef = (0, import_react.useRef)(0);
	const lastHeartSentAtRef = (0, import_react.useRef)(0);
	const showToast = (msg) => {
		setToastMessage(msg);
		setTimeout(() => setToastMessage(null), 2500);
	};
	const handleOpenRoomPK = () => {
		if (!canModerate) {
			showToast("Only Host & Moderators can start Room PK 🔒");
			return;
		}
		if (partyLevel >= 3) {
			showToast("Room PK is only allowed in 4-Seat and 8-Seat rooms! (12/16-Seat not supported) ⚠️");
			return;
		}
		if (isRoomPKActive) {
			showToast("Room PK is already in progress! ⚔️");
			return;
		}
		setShowRoomPKInviteModal(true);
	};
	const effectiveUserId = auth.currentUser?.uid || currentUser.id;
	const isHost = activePartyRoom ? activePartyRoom.host.id === effectiveUserId : false;
	const isOwnerAway = Boolean(activePartyRoom && (activePartyRoom.isHostPresent === false || activePartyRoom.ownerAway === true));
	const actingHostId = isOwnerAway ? activePartyRoom?.actingHostId || null : null;
	const actingHostName = isOwnerAway ? activePartyRoom?.actingHostName || (actingHostId ? resolveSeatDisplayName({ id: actingHostId }, "Acting Host") : null) : null;
	const isActingHost = Boolean(isOwnerAway && actingHostId && actingHostId === effectiveUserId);
	const hasRoomManagementPower = isHost || isActingHost;
	const isModerator = moderatorIds.includes(effectiveUserId);
	const canModerate = isHost || isActingHost || isModerator;
	const canModerateRef = (0, import_react.useRef)(canModerate);
	canModerateRef.current = canModerate;
	const isFollowingHost = Boolean(activePartyRoom?.host?.id && followingUserIds.includes(activePartyRoom.host.id));
	const isHostFollowingMe = Boolean(activePartyRoom?.host?.id && followerUserIds.includes(activePartyRoom.host.id));
	const canUseSpeakerMic = isHost || userSeatIndex !== null;
	const hostLevel = activePartyRoom?.host.level ?? currentUser.level;
	(0, import_react.useEffect)(() => {
		setLiveRoomTitleOverride(null);
	}, [activePartyRoom?.id, activePartyRoom?.title]);
	(0, import_react.useEffect)(() => {
		lastBgSignalAtRef.current = 0;
	}, [activePartyRoom?.id]);
	(0, import_react.useEffect)(() => {
		if (!activePartyRoom?.id) return;
		if (isValidPartySeatTheme(activePartyRoom.seatTheme)) setSeatTheme(activePartyRoom.seatTheme);
		else setSeatTheme("royal_gold_diya");
		const incomingBgTs = Number(activePartyRoom.backgroundUpdatedAtMs || 0);
		if (!(lastBgSignalAtRef.current > 0 && (incomingBgTs > 0 && incomingBgTs < lastBgSignalAtRef.current || incomingBgTs === 0 && Date.now() - lastBgSignalAtRef.current < 15e3)) && !isUploadingCustomBg) {
			if (isValidPartyBackgroundTheme(activePartyRoom.backgroundTheme)) setRoomBackground(activePartyRoom.backgroundTheme);
			else setRoomBackground(DEFAULT_PARTY_BACKGROUND_THEME);
			const syncedBg = typeof activePartyRoom.customBackgroundUrl === "string" ? activePartyRoom.customBackgroundUrl.trim() : "";
			if (syncedBg && (syncedBg.startsWith("https://") || syncedBg.startsWith("http://") || syncedBg.startsWith("/uploads/party-backgrounds/"))) setCustomPartyBg(resolvePartyMediaUrl(syncedBg));
			else setCustomPartyBg(null);
		}
		const incomingTrack = activePartyRoom.musicTrack && activePartyRoom.musicTrack.id ? activePartyRoom.musicTrack : null;
		const incomingStartedAt = Number(activePartyRoom.musicStartedAtMs || 0);
		if (incomingStartedAt >= lastMusicSignalAtRef.current - 1500 || !incomingStartedAt) {
			setActiveMusicTrack((prev) => {
				if (!incomingTrack) return null;
				if (incomingTrack.source === "local") {
					const cachedBlobUrl = localMusicBlobUrlsRef.current.get(incomingTrack.id) || (prev && prev.id === incomingTrack.id ? prev.streamUrl : "");
					if (cachedBlobUrl) return {
						...incomingTrack,
						streamUrl: cachedBlobUrl
					};
				}
				return incomingTrack;
			});
			setIsMusicPlaying(Boolean(activePartyRoom.isMusicPlaying && incomingTrack));
			setMusicStartedAtMs(incomingStartedAt);
			setMusicPositionSec(Math.max(0, Number(activePartyRoom.musicPositionSec) || 0));
			setMusicQueue(Array.isArray(activePartyRoom.musicQueue) ? activePartyRoom.musicQueue.slice(0, 15) : []);
			setMusicLoop(Boolean(activePartyRoom.musicLoop));
			setMusicUpdatedBy(String(activePartyRoom.musicUpdatedBy || ""));
		}
	}, [
		activePartyRoom?.id,
		activePartyRoom?.seatTheme,
		activePartyRoom?.backgroundTheme,
		activePartyRoom?.customBackgroundUrl,
		activePartyRoom?.backgroundUpdatedAtMs,
		isUploadingCustomBg,
		activePartyRoom?.isMusicPlaying,
		activePartyRoom?.musicTrack,
		activePartyRoom?.musicStartedAtMs,
		activePartyRoom?.musicPositionSec,
		activePartyRoom?.musicQueue,
		activePartyRoom?.musicLoop,
		activePartyRoom?.musicUpdatedBy
	]);
	(0, import_react.useEffect)(() => {
		if (!activePartyRoom?.id) {
			partyMusicPlayer.stopAll();
			setSongRequests([]);
			lastMusicSignalAtRef.current = 0;
			return;
		}
		partyMusicPlayer.syncToRoomState({
			roomId: activePartyRoom.id,
			isPlaying: Boolean(isMusicPlaying && activeMusicTrack),
			track: activeMusicTrack,
			startedAtMs: musicStartedAtMs,
			positionSec: musicPositionSec,
			loop: musicLoop,
			speakerOn: isSpeakerOn
		});
	}, [
		activePartyRoom?.id,
		isMusicPlaying,
		activeMusicTrack,
		musicStartedAtMs,
		musicPositionSec,
		musicLoop,
		isSpeakerOn
	]);
	(0, import_react.useEffect)(() => {
		const unsub = partyMusicPlayer.subscribe((snap) => {
			setMusicAutoplayBlocked(Boolean(snap.isAutoplayBlocked));
		});
		return () => {
			unsub();
			partyMusicPlayer.stopAll();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!activePartyRoom?.id) return;
		const anyRemotePresenceSpeaking = activeVoiceParticipants.some((p) => p.isSpeaking && !p.isMuted);
		const isAnyParticipantSpeaking = Boolean(isHostSpeaking || isSelfSpeaking || remoteSpeakingPeerIds.size > 0 || anyRemotePresenceSpeaking);
		partyMusicPlayer.setVoiceDuckingActive(isAnyParticipantSpeaking);
	}, [
		activePartyRoom?.id,
		isHostSpeaking,
		isSelfSpeaking,
		remoteSpeakingPeerIds,
		activeVoiceParticipants
	]);
	(0, import_react.useEffect)(() => {
		if (!canModerate) {
			setShowBackgroundModal(false);
			setShowMoreModal(false);
			setShowHostAnalyticsCard(false);
		}
	}, [canModerate]);
	(0, import_react.useEffect)(() => {
		if (!canUseSpeakerMic) setShowVoiceFilterModal(false);
	}, [canUseSpeakerMic]);
	const handleSelectSeatTheme = (0, import_react.useCallback)((nextTheme) => {
		if (!canModerate || !activePartyRoom?.id) {
			showToast("Only Host & Moderators can change seat themes 🔒");
			return;
		}
		setSeatTheme(nextTheme);
		try {
			window.localStorage.setItem("alphamate_party_seat_theme", nextTheme);
		} catch {}
		updatePartyRoomFields(activePartyRoom.id, { seatTheme: nextTheme }).catch(() => {});
		const meta = PARTY_SEAT_THEMES.find((t) => t.id === nextTheme);
		if (meta) showToast(`Seat Theme: ${meta.name} ⭐`);
	}, [canModerate, activePartyRoom?.id]);
	const handleSelectBackgroundTheme = (0, import_react.useCallback)((bgId, bgName) => {
		if (!canModerate || !activePartyRoom?.id) {
			showToast("Only Host & Moderators can change room themes 🔒");
			return;
		}
		customBgUploadSeqRef.current += 1;
		pendingCustomBgUploadRef.current = null;
		setIsUploadingCustomBg(false);
		const nowMs = Date.now();
		lastBgSignalAtRef.current = nowMs;
		setRoomBackground(bgId);
		setCustomPartyBg(null);
		try {
			window.localStorage.setItem("alphamate_party_bg_theme", bgId);
			window.localStorage.removeItem("alphamate_custom_party_bg");
		} catch {}
		updateActivePartyRoomBackground(activePartyRoom.id, {
			backgroundTheme: bgId,
			customBackgroundUrl: "",
			backgroundUpdatedAtMs: nowMs
		});
		updatePartyRoomFields(activePartyRoom.id, {
			backgroundTheme: bgId,
			customBackgroundUrl: "",
			backgroundUpdatedAtMs: nowMs
		}).catch(() => {});
		realtimeSocket.sendRoomSignal("party", activePartyRoom.id, {
			type: "party_background_sync",
			customBackgroundUrl: "",
			backgroundTheme: bgId,
			updatedAtMs: nowMs
		});
		realtimeSocket.announcePartyRoom({
			id: activePartyRoom.id,
			...activePartyRoom.sessionId ? { sessionId: activePartyRoom.sessionId } : {},
			backgroundTheme: bgId,
			customBackgroundUrl: "",
			backgroundUpdatedAtMs: nowMs,
			lastSeenAtMs: nowMs
		});
		if (activePartyRoom.host?.id === (auth.currentUser?.uid || currentUser.id)) saveHostPartySettingsToFirestore(activePartyRoom.host.id, {
			backgroundTheme: bgId,
			customBackgroundUrl: ""
		}).catch(() => {});
		showToast(`Background applied for everyone: ${bgName}`);
		setShowBackgroundModal(false);
	}, [
		canModerate,
		activePartyRoom?.id,
		activePartyRoom?.sessionId,
		activePartyRoom?.host?.id,
		currentUser.id,
		updateActivePartyRoomBackground
	]);
	const localMusicBlobUrlsRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const musicHistoryRef = (0, import_react.useRef)([]);
	const broadcastRoomMusicState = (0, import_react.useCallback)((next) => {
		if (!activePartyRoom?.id) return;
		if (next.track?.source === "local" && next.track.streamUrl?.startsWith("blob:")) localMusicBlobUrlsRef.current.set(next.track.id, next.track.streamUrl);
		const cleanTrack = sanitizePartyMusicTrackForFirestore(next.track);
		const localPlayableTrack = cleanTrack && next.track?.source === "local" ? {
			...cleanTrack,
			streamUrl: next.track.streamUrl || localMusicBlobUrlsRef.current.get(cleanTrack.id) || ""
		} : cleanTrack;
		const cleanQueue = next.queue.slice(0, 15).map((t) => {
			if (t.source === "local" && t.streamUrl?.startsWith("blob:")) localMusicBlobUrlsRef.current.set(t.id, t.streamUrl);
			return sanitizePartyMusicTrackForFirestore(t);
		}).filter((t) => Boolean(t));
		const djName = (next.updatedBy || currentUser.displayName || "Host").slice(0, 64);
		lastMusicSignalAtRef.current = Date.now();
		setActiveMusicTrack(localPlayableTrack);
		setIsMusicPlaying(Boolean(next.isPlaying && localPlayableTrack));
		setMusicStartedAtMs(next.startedAtMs);
		setMusicPositionSec(next.positionSec);
		setMusicQueue(cleanQueue);
		setMusicLoop(next.loop);
		setMusicUpdatedBy(djName);
		realtimeSocket.sendRoomSignal("party", activePartyRoom.id, {
			type: "party_music_sync",
			isPlaying: Boolean(next.isPlaying && cleanTrack),
			track: cleanTrack,
			startedAtMs: next.startedAtMs,
			positionSec: next.positionSec,
			queue: cleanQueue,
			loop: next.loop,
			updatedBy: djName,
			sentAtMs: Date.now()
		});
		updatePartyRoomFields(activePartyRoom.id, {
			isMusicPlaying: Boolean(next.isPlaying && cleanTrack),
			musicTrack: cleanTrack,
			musicStartedAtMs: next.startedAtMs,
			musicPositionSec: next.positionSec,
			musicQueue: cleanQueue,
			musicLoop: next.loop,
			musicUpdatedBy: djName,
			nowPlaying: next.isPlaying && cleanTrack ? `${cleanTrack.title} — ${cleanTrack.artist}` : ""
		}).catch(() => {});
	}, [activePartyRoom?.id, currentUser.displayName]);
	const handlePlayTrackForRoom = (0, import_react.useCallback)(async (track) => {
		if (!canModerate || !activePartyRoom?.id) {
			showToast("Only Host & Moderators can play room music directly — tap Request! 🎵");
			return;
		}
		if (activeMusicTrack && activeMusicTrack.id !== track.id) musicHistoryRef.current = [...musicHistoryRef.current.slice(-19), activeMusicTrack];
		partyMusicPlayer.unlock();
		let playableTrack = track;
		if (track.source === "local" && (!track.streamUrl || track.streamUrl.startsWith("blob:"))) {
			showToast(`⏳ Sharing "${track.title}" to room viewers…`);
			playableTrack = await uploadLocalPartyMusicTrack(track);
		}
		broadcastRoomMusicState({
			isPlaying: true,
			track: playableTrack,
			startedAtMs: Date.now(),
			positionSec: 0,
			queue: musicQueue,
			loop: musicLoop,
			updatedBy: playableTrack.requestedBy ? `${currentUser.displayName} (for ${playableTrack.requestedBy})` : currentUser.displayName
		});
		showToast(`🎶 Playing for everyone: ${playableTrack.title}`);
	}, [
		canModerate,
		activePartyRoom?.id,
		activeMusicTrack,
		broadcastRoomMusicState,
		musicQueue,
		musicLoop,
		currentUser.displayName
	]);
	const handleToggleRoomMusic = (0, import_react.useCallback)(() => {
		if (!canModerate || !activePartyRoom?.id) {
			setShowMusicModal(true);
			return;
		}
		if (!activeMusicTrack) {
			setShowMusicModal(true);
			return;
		}
		partyMusicPlayer.unlock();
		const nextPlaying = !isMusicPlaying;
		const currentPos = nextPlaying ? musicPositionSec : Math.max(0, partyMusicPlayer.getCurrentPositionSec());
		broadcastRoomMusicState({
			isPlaying: nextPlaying,
			track: activeMusicTrack,
			startedAtMs: Date.now(),
			positionSec: currentPos,
			queue: musicQueue,
			loop: musicLoop,
			updatedBy: currentUser.displayName
		});
	}, [
		canModerate,
		activePartyRoom?.id,
		activeMusicTrack,
		isMusicPlaying,
		musicPositionSec,
		musicQueue,
		musicLoop,
		currentUser.displayName,
		broadcastRoomMusicState
	]);
	const handleStopRoomMusic = (0, import_react.useCallback)(() => {
		if (!canModerate || !activePartyRoom?.id) return;
		broadcastRoomMusicState({
			isPlaying: false,
			track: null,
			startedAtMs: Date.now(),
			positionSec: 0,
			queue: musicQueue,
			loop: musicLoop,
			updatedBy: currentUser.displayName
		});
		showToast("Room music stopped ⏹️");
	}, [
		canModerate,
		activePartyRoom?.id,
		broadcastRoomMusicState,
		musicQueue,
		musicLoop,
		currentUser.displayName
	]);
	const handleSkipPrevMusic = (0, import_react.useCallback)(() => {
		if (!canModerate || !activePartyRoom?.id) return;
		const prevTrack = musicHistoryRef.current.pop();
		if (!prevTrack) {
			if (activeMusicTrack) {
				partyMusicPlayer.unlock();
				broadcastRoomMusicState({
					isPlaying: true,
					track: activeMusicTrack,
					startedAtMs: Date.now(),
					positionSec: 0,
					queue: musicQueue,
					loop: musicLoop,
					updatedBy: currentUser.displayName
				});
				showToast(`⏮️ Restarted: ${activeMusicTrack.title}`);
			} else showToast("No previous track in history.");
			return;
		}
		const nextQueue = activeMusicTrack ? [activeMusicTrack, ...musicQueue].slice(0, 15) : musicQueue;
		partyMusicPlayer.unlock();
		broadcastRoomMusicState({
			isPlaying: true,
			track: prevTrack,
			startedAtMs: Date.now(),
			positionSec: 0,
			queue: nextQueue,
			loop: musicLoop,
			updatedBy: currentUser.displayName
		});
		showToast(`⏮️ Previous: ${prevTrack.title}`);
	}, [
		canModerate,
		activePartyRoom?.id,
		activeMusicTrack,
		musicQueue,
		musicLoop,
		currentUser.displayName,
		broadcastRoomMusicState
	]);
	const handleSkipNextMusic = (0, import_react.useCallback)(async () => {
		if (!canModerate || !activePartyRoom?.id) return;
		if (musicQueue.length === 0) {
			showToast("No songs in Up Next queue.");
			return;
		}
		if (activeMusicTrack) musicHistoryRef.current = [...musicHistoryRef.current.slice(-19), activeMusicTrack];
		const [nextTrack, ...restQueue] = musicQueue;
		let playableNext = nextTrack.source === "local" ? {
			...nextTrack,
			streamUrl: nextTrack.streamUrl || localMusicBlobUrlsRef.current.get(nextTrack.id) || ""
		} : nextTrack;
		if (playableNext.source === "local" && (!playableNext.streamUrl || playableNext.streamUrl.startsWith("blob:"))) playableNext = await uploadLocalPartyMusicTrack(playableNext);
		partyMusicPlayer.unlock();
		broadcastRoomMusicState({
			isPlaying: true,
			track: playableNext,
			startedAtMs: Date.now(),
			positionSec: 0,
			queue: restQueue,
			loop: musicLoop,
			updatedBy: playableNext.requestedBy ? `${currentUser.displayName} (for ${playableNext.requestedBy})` : currentUser.displayName
		});
		showToast(`⏭️ Up Next: ${playableNext.title}`);
	}, [
		canModerate,
		activePartyRoom?.id,
		activeMusicTrack,
		musicQueue,
		musicLoop,
		currentUser.displayName,
		broadcastRoomMusicState
	]);
	const handleToggleMusicLoop = (0, import_react.useCallback)(() => {
		if (!canModerate || !activePartyRoom?.id) return;
		const nextLoop = !musicLoop;
		broadcastRoomMusicState({
			isPlaying: isMusicPlaying,
			track: activeMusicTrack,
			startedAtMs: musicStartedAtMs || Date.now(),
			positionSec: isMusicPlaying ? partyMusicPlayer.getCurrentPositionSec() : musicPositionSec,
			queue: musicQueue,
			loop: nextLoop,
			updatedBy: currentUser.displayName
		});
		showToast(nextLoop ? "🔁 Track Repeat ON" : "🔁 Track Repeat OFF");
	}, [
		canModerate,
		activePartyRoom?.id,
		musicLoop,
		isMusicPlaying,
		activeMusicTrack,
		musicStartedAtMs,
		musicPositionSec,
		musicQueue,
		currentUser.displayName,
		broadcastRoomMusicState
	]);
	const handleAddToMusicQueue = (0, import_react.useCallback)((track) => {
		if (!canModerate || !activePartyRoom?.id) return;
		if (musicQueue.length >= 15) {
			showToast("Queue is full (max 15 songs).");
			return;
		}
		const nextQueue = [...musicQueue, track];
		broadcastRoomMusicState({
			isPlaying: isMusicPlaying,
			track: activeMusicTrack,
			startedAtMs: musicStartedAtMs || Date.now(),
			positionSec: isMusicPlaying ? partyMusicPlayer.getCurrentPositionSec() : musicPositionSec,
			queue: nextQueue,
			loop: musicLoop,
			updatedBy: currentUser.displayName
		});
		showToast(`➕ Queued: ${track.title}`);
	}, [
		canModerate,
		activePartyRoom?.id,
		musicQueue,
		isMusicPlaying,
		activeMusicTrack,
		musicStartedAtMs,
		musicPositionSec,
		musicLoop,
		currentUser.displayName,
		broadcastRoomMusicState
	]);
	const handleRemoveFromMusicQueue = (0, import_react.useCallback)((_trackId, index) => {
		if (!canModerate || !activePartyRoom?.id) return;
		const nextQueue = musicQueue.filter((_, i) => i !== index);
		broadcastRoomMusicState({
			isPlaying: isMusicPlaying,
			track: activeMusicTrack,
			startedAtMs: musicStartedAtMs || Date.now(),
			positionSec: isMusicPlaying ? partyMusicPlayer.getCurrentPositionSec() : musicPositionSec,
			queue: nextQueue,
			loop: musicLoop,
			updatedBy: currentUser.displayName
		});
	}, [
		canModerate,
		activePartyRoom?.id,
		musicQueue,
		isMusicPlaying,
		activeMusicTrack,
		musicStartedAtMs,
		musicPositionSec,
		musicLoop,
		currentUser.displayName,
		broadcastRoomMusicState
	]);
	const handleRequestMusicTrack = (0, import_react.useCallback)((track) => {
		if (!activePartyRoom?.id) return;
		const cleanTrack = sanitizePartyMusicTrackForFirestore(track, currentUser.displayName);
		if (!cleanTrack) return;
		const reqId = `mreq_${effectiveUserId}_${Date.now()}`;
		realtimeSocket.sendRoomSignal("party", activePartyRoom.id, {
			type: "party_music_request",
			requestId: reqId,
			track: cleanTrack,
			requesterId: effectiveUserId,
			requesterName: currentUser.displayName,
			requestedAtMs: Date.now()
		});
		setSongRequests((prev) => {
			if (prev.some((r) => r.track.id === cleanTrack.id && r.requesterId === effectiveUserId)) return prev;
			return [{
				id: reqId,
				track: cleanTrack,
				requesterId: effectiveUserId,
				requesterName: currentUser.displayName,
				requestedAtMs: Date.now()
			}, ...prev].slice(0, 12);
		});
		sendPartyRoomMessage(activePartyRoom.id, {
			sender: {
				id: effectiveUserId,
				displayName: currentUser.displayName,
				avatar: currentUser.avatar,
				vipTier: currentUser.vipTier,
				level: currentUser.level,
				isHost: false
			},
			text: `🎵 Requested song: "${cleanTrack.title}" — ${cleanTrack.artist}`,
			type: "room"
		}, activePartyRoom.sessionId).catch(() => {});
		showToast(`🎵 Requested "${cleanTrack.title}" for the party!`);
	}, [
		activePartyRoom?.id,
		activePartyRoom?.sessionId,
		currentUser.avatar,
		currentUser.displayName,
		currentUser.level,
		currentUser.vipTier,
		effectiveUserId
	]);
	const handleDismissMusicRequest = (0, import_react.useCallback)((requestId) => {
		setSongRequests((prev) => prev.filter((r) => r.id !== requestId));
	}, []);
	(0, import_react.useEffect)(() => {
		if (!activePartyRoom?.id || !isHost) return;
		return partyMusicPlayer.onTrackEnded(() => {
			if (musicLoop) return;
			if (musicQueue.length > 0) {
				const [nextTrack, ...restQueue] = musicQueue;
				broadcastRoomMusicState({
					isPlaying: true,
					track: nextTrack,
					startedAtMs: Date.now(),
					positionSec: 0,
					queue: restQueue,
					loop: false,
					updatedBy: nextTrack.requestedBy ? `${currentUser.displayName} (for ${nextTrack.requestedBy})` : currentUser.displayName
				});
			} else broadcastRoomMusicState({
				isPlaying: false,
				track: activeMusicTrack,
				startedAtMs: Date.now(),
				positionSec: 0,
				queue: [],
				loop: false,
				updatedBy: currentUser.displayName
			});
		});
	}, [
		activePartyRoom?.id,
		isHost,
		musicLoop,
		musicQueue,
		activeMusicTrack,
		currentUser.displayName,
		broadcastRoomMusicState
	]);
	(0, import_react.useEffect)(() => {
		isSpeakerOnRef.current = isSpeakerOn;
	}, [isSpeakerOn]);
	(0, import_react.useEffect)(() => {
		isHostMicMutedRef.current = isHostMicMuted;
	}, [isHostMicMuted]);
	(0, import_react.useEffect)(() => {
		isMicMutedRef.current = isMicMuted;
	}, [isMicMuted]);
	(0, import_react.useEffect)(() => {
		userSeatIndexRef.current = userSeatIndex;
	}, [userSeatIndex]);
	(0, import_react.useEffect)(() => {
		if (!activePartyRoom?.id) return;
		const viewers = Math.max(0, Number(activeViewers) || 0);
		const giftCoins = Math.max(0, Number(activePartyRoom.totalGiftCoins) || 0);
		const heartsCount = Math.max(0, Number(totalHeartCount) || 0);
		const nextPeak = Math.max(sessionMetricsRef.current.peakViewers, viewers);
		const viewersChanged = viewers !== sessionMetricsRef.current.viewers;
		const giftsChanged = giftCoins !== sessionMetricsRef.current.giftCoins;
		sessionMetricsRef.current = {
			viewers,
			peakViewers: nextPeak,
			giftCoins,
			hearts: heartsCount
		};
		setSessionPeakViewers((prev) => nextPeak > prev ? nextPeak : prev);
		const now = Date.now();
		const retentionPct = nextPeak > 0 ? Math.min(100, Math.round(viewers / nextPeak * 100)) : viewers > 0 ? 100 : 0;
		if (lastSampleRecordedAtRef.current === 0 || (viewersChanged || giftsChanged) && now - lastSampleRecordedAtRef.current >= 3e3) {
			lastSampleRecordedAtRef.current = now;
			setSessionAnalyticsSamples((prev) => {
				const next = [...prev, {
					timestampMs: now,
					viewers,
					retentionPct,
					giftCoins,
					hearts: heartsCount
				}];
				return next.length > 24 ? next.slice(next.length - 24) : next;
			});
		}
	}, [
		activePartyRoom?.id,
		activePartyRoom?.sessionId,
		activePartyRoom?.totalGiftCoins,
		activeViewers,
		totalHeartCount
	]);
	(0, import_react.useEffect)(() => {
		if (!activePartyRoom?.id || !isHost) return;
		const interval = window.setInterval(() => {
			const now = Date.now();
			const { viewers, peakViewers, giftCoins, hearts: heartsCount } = sessionMetricsRef.current;
			const safePeak = Math.max(peakViewers, viewers);
			const retentionPct = safePeak > 0 ? Math.min(100, Math.round(viewers / safePeak * 100)) : viewers > 0 ? 100 : 0;
			lastSampleRecordedAtRef.current = now;
			setSessionAnalyticsSamples((prev) => {
				const next = [...prev, {
					timestampMs: now,
					viewers,
					retentionPct,
					giftCoins,
					hearts: heartsCount
				}];
				return next.length > 24 ? next.slice(next.length - 24) : next;
			});
		}, 15e3);
		return () => window.clearInterval(interval);
	}, [
		activePartyRoom?.id,
		activePartyRoom?.sessionId,
		isHost
	]);
	(0, import_react.useEffect)(() => {
		if (!activePartyRoom) {
			setModeratorIds([]);
			setKickedUserIds([]);
			setBlockedUserIds([]);
			return;
		}
		setModeratorIds(Array.isArray(activePartyRoom.moderatorIds) ? activePartyRoom.moderatorIds : []);
		setKickedUserIds(Array.isArray(activePartyRoom.kickedUserIds) ? activePartyRoom.kickedUserIds : []);
		setBlockedUserIds(Array.isArray(activePartyRoom.blockedUserIds) ? activePartyRoom.blockedUserIds : []);
	}, [
		activePartyRoom?.id,
		activePartyRoom?.moderatorIds,
		activePartyRoom?.kickedUserIds,
		activePartyRoom?.blockedUserIds
	]);
	(0, import_react.useEffect)(() => {
		if (!activePartyRoom) return;
		if (blockedUserIds.includes(effectiveUserId)) {
			showToast("You are blocked from this room by the host! ⛔");
			closePartyRoom(false);
		} else if (kickedUserIds.includes(effectiveUserId)) {
			showToast("You have been kicked from this session! 🚫");
			closePartyRoom(false);
		}
	}, [
		activePartyRoom?.id,
		blockedUserIds,
		kickedUserIds,
		effectiveUserId
	]);
	(0, import_react.useEffect)(() => {
		const roomId = activePartyRoom?.id;
		const hostId = activePartyRoom?.host?.id;
		if (!roomId || hostId === effectiveUserId) {
			roomSeenInListRef.current = false;
			return;
		}
		let closedAlready = false;
		let firestoreDocSeen = false;
		let pendingCloseTimer = null;
		const cancelPendingClose = () => {
			if (pendingCloseTimer) {
				clearTimeout(pendingCloseTimer);
				pendingCloseTimer = null;
			}
		};
		const scheduleConfirmedRoomClose = (delayMs) => {
			if (closedAlready || pendingCloseTimer) return;
			pendingCloseTimer = setTimeout(() => {
				pendingCloseTimer = null;
				if (closedAlready) return;
				closedAlready = true;
				showToast("Host closed the Party Room 🚪");
				closePartyRoom(false);
			}, delayMs);
		};
		const unsubRoomDoc = onSnapshot(doc(db, "partyRooms", roomId), (snap) => {
			if (snap.exists()) {
				firestoreDocSeen = true;
				roomSeenInListRef.current = true;
				const data = snap.data();
				if (data?.isActive !== false && data?.roomStatus !== "ended") {
					cancelPendingClose();
					const docBgTs = Number(data?.backgroundUpdatedAtMs || 0);
					const docCustomBg = typeof data?.customBackgroundUrl === "string" ? data.customBackgroundUrl.trim() : void 0;
					const docTheme = isValidPartyBackgroundTheme(data?.backgroundTheme) ? data.backgroundTheme : void 0;
					if (docCustomBg !== void 0 || docTheme !== void 0) {
						if (docBgTs === 0 || docBgTs >= lastBgSignalAtRef.current) {
							if (docBgTs > lastBgSignalAtRef.current) lastBgSignalAtRef.current = docBgTs;
							updateActivePartyRoomBackground(roomId, {
								...docTheme ? { backgroundTheme: docTheme } : {},
								...docCustomBg !== void 0 ? { customBackgroundUrl: docCustomBg ? resolvePartyMediaUrl(docCustomBg) : "" } : {},
								...docBgTs > 0 ? { backgroundUpdatedAtMs: docBgTs } : {}
							});
						}
					}
				} else scheduleConfirmedRoomClose(600);
			} else if (firestoreDocSeen && !snap.metadata.fromCache) scheduleConfirmedRoomClose(1500);
		}, () => {});
		const unsubWsDiscovery = realtimeSocket.onDiscoveryUpdate((ev) => {
			if (ev.type === "party:remove" && ev.roomId === roomId) scheduleConfirmedRoomClose(3e3);
			else if (ev.type === "party:upsert" && ev.room?.id === roomId && ev.room.isActive !== false) cancelPendingClose();
		});
		return () => {
			closedAlready = true;
			cancelPendingClose();
			unsubRoomDoc();
			unsubWsDiscovery();
		};
	}, [
		activePartyRoom?.id,
		activePartyRoom?.host?.id,
		effectiveUserId
	]);
	const activeViewersRef = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		activeViewersRef.current = activeViewers;
	}, [activeViewers]);
	(0, import_react.useEffect)(() => {
		const roomId = activePartyRoom?.id;
		if (!roomId || !isHost && !isActingHost) return;
		const lastHostFsHeartbeatAtRef = { current: Date.now() };
		if (isHost) updatePartyRoomHeartbeat(roomId, Math.max(1, activeViewersRef.current)).catch(() => {});
		else updatePartyRoomFields(roomId, {
			activeViewers: Math.max(1, activeViewersRef.current),
			lastSeenAtMs: Date.now()
		}).catch(() => {});
		const wsHeartbeat = setInterval(() => {
			const currentSessionId = activePartySessionIdRef.current;
			if (isHost) realtimeSocket.announcePartyRoom({
				id: roomId,
				...currentSessionId ? { sessionId: currentSessionId } : {},
				isActive: true,
				isHostPresent: true,
				ownerAway: false,
				actingHostId: null,
				actingHostName: null,
				hostLeftAtMs: null,
				autoCloseAtMs: null,
				activeViewers: Math.max(1, activeViewersRef.current),
				lastSeenAtMs: Date.now()
			});
			else if (isActingHost) realtimeSocket.announcePartyRoom({
				id: roomId,
				...currentSessionId ? { sessionId: currentSessionId } : {},
				isActive: true,
				isHostPresent: false,
				ownerAway: true,
				actingHostId: effectiveUserId,
				actingHostName: currentUser.displayName || "Acting Host",
				autoCloseAtMs: null,
				activeViewers: Math.max(1, activeViewersRef.current),
				lastSeenAtMs: Date.now()
			});
		}, 6e3);
		const fsHeartbeat = setInterval(() => {
			const now = Date.now();
			const minGapMs = partyBackgroundLifecycle.isCurrentlyBackgrounded() ? 28e3 : 14e3;
			if (now - lastHostFsHeartbeatAtRef.current < minGapMs) return;
			lastHostFsHeartbeatAtRef.current = now;
			if (isHost) updatePartyRoomHeartbeat(roomId, Math.max(1, activeViewersRef.current)).catch(() => {});
			else if (isActingHost) updatePartyRoomFields(roomId, {
				activeViewers: Math.max(1, activeViewersRef.current),
				lastSeenAtMs: Date.now()
			}).catch(() => {});
		}, 15e3);
		return () => {
			clearInterval(wsHeartbeat);
			clearInterval(fsHeartbeat);
		};
	}, [
		activePartyRoom?.id,
		isHost,
		isActingHost,
		effectiveUserId,
		currentUser.displayName
	]);
	(0, import_react.useEffect)(() => {
		if (!incomingSeatInvite) {
			setIncomingSeatInviteSec(0);
			return;
		}
		const tick = () => {
			const remainingMs = incomingSeatInvite.expiresAtMs - Date.now();
			if (remainingMs <= 0) {
				setIncomingSeatInvite(null);
				setIncomingSeatInviteSec(0);
				return;
			}
			setIncomingSeatInviteSec(Math.max(1, Math.ceil(remainingMs / 1e3)));
		};
		tick();
		const timer = setInterval(tick, 500);
		return () => clearInterval(timer);
	}, [incomingSeatInvite]);
	const handleTryCreatePartyRoom = () => {
		if (adminModerationState.isPartyRestricted && adminModerationState.partyRestriction) {
			setActiveFeatureRestrictionModal({
				scope: "party",
				detail: adminModerationState.partyRestriction
			});
			return;
		}
		const uid = auth.currentUser?.uid || currentUser.id;
		const existingMyRoom = partyRooms.find((r) => r.isActive !== false && r.host?.id === uid);
		if (existingMyRoom) {
			showToast("آپ کا پارٹی روم پہلے سے چل رہا ہے! آپ کو اسی روم میں لے جایا جا رہا ہے 🎙️");
			openPartyRoom(existingMyRoom);
			return;
		}
		try {
			const savedBgUrl = window.localStorage.getItem("alphamate_custom_party_bg")?.trim() || "";
			if (savedBgUrl && (savedBgUrl.startsWith("https://") || savedBgUrl.startsWith("/uploads/party-backgrounds/"))) setCustomPartyBg(resolvePartyMediaUrl(savedBgUrl));
			else setCustomPartyBg(null);
			const savedTheme = window.localStorage.getItem("alphamate_party_bg_theme")?.trim() || "";
			if (isValidPartyBackgroundTheme(savedTheme)) setRoomBackground(savedTheme);
		} catch {}
		setCreateRoomError(null);
		setShowCreateModal(true);
	};
	const handleExitClick = async () => {
		if (activePartyRoom?.host?.id === effectiveUserId) setShowExitConfirmModal(true);
		else if (userSeatIndex !== null) setShowGuestExitModal(true);
		else {
			const remainingCount = Math.max(0, realViewersList.filter((u) => u.id !== effectiveUserId).length);
			closePartyRoom(false, { remainingViewers: remainingCount });
		}
	};
	const handleToggleModerator = async (targetUserId) => {
		if (!isHost || !activePartyRoom) {
			showToast("Only the room Host can assign moderators! 👑");
			return;
		}
		let nextMods;
		const removing = moderatorIds.includes(targetUserId);
		if (removing) nextMods = moderatorIds.filter((id) => id !== targetUserId);
		else {
			if (moderatorIds.length >= 10) {
				showToast("Maximum 10 moderators limit reached! ⚠️");
				return;
			}
			nextMods = [...moderatorIds, targetUserId];
		}
		setModeratorIds(nextMods);
		await Promise.all([updatePartyRoomFields(activePartyRoom.id, { moderatorIds: nextMods }).catch(() => {}), saveHostPartySettingsToFirestore(activePartyRoom.host.id, { permanentModeratorIds: nextMods }).catch(() => {})]);
		realtimeSocket.sendRoomSignal("party", activePartyRoom.id, {
			type: "party_moderators_sync",
			moderatorIds: nextMods,
			updatedAtMs: Date.now()
		});
		showToast(removing ? "Removed as Moderator 🛡️" : "Assigned as Permanent Moderator! 🛡️");
	};
	const handleBulkSeatsLock = async (shouldLock) => {
		if (!isHost || !activePartyRoom?.id || isBulkSeatLockBusy) {
			if (!isHost) showToast("Only the Host can lock or open all seats! 👑");
			return;
		}
		setIsBulkSeatLockBusy(true);
		try {
			const res = await setAllPartySeatsLockInFirestore(activePartyRoom.id, shouldLock);
			if (!res.success) {
				showToast(res.reason === "HOST_ONLY" ? "Only the Host can change all seat locks." : "Could not update seats. Please try again.");
				return;
			}
			if (res.seats) realtimeSocket.announcePartyRoom({
				id: activePartyRoom.id,
				allSeatsLocked: shouldLock,
				lastSeenAtMs: Date.now()
			});
			realtimeSocket.sendRoomSignal("party", activePartyRoom.id, {
				type: "party_seats_lock_sync",
				allSeatsLocked: shouldLock,
				updatedAtMs: Date.now()
			});
			showToast(shouldLock ? "All guest seats locked 🔒" : "All guest seats opened 🔓");
		} finally {
			setIsBulkSeatLockBusy(false);
		}
	};
	const triggerSeatEmoji = (0, import_react.useCallback)((seatKey, emoji) => {
		if (!activePartyRoom?.id || !emoji) return;
		if (broadAdminConfig.allowSeatEmojis === false) {
			showToast("Seat emoji animations are disabled by Admin.");
			return;
		}
		const eventId = `se_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
		const item = {
			eventId,
			seatKey,
			emoji,
			senderName: currentUser.displayName,
			createdAtMs: Date.now()
		};
		seenSeatEmojiIdsRef.current.add(eventId);
		setActiveSeatEmojis((prev) => [...prev.slice(-17), item]);
		window.setTimeout(() => {
			setActiveSeatEmojis((prev) => prev.filter((e) => e.eventId !== eventId));
		}, 2200);
		realtimeSocket.sendRoomSignal("party", activePartyRoom.id, {
			type: "party_seat_emoji",
			eventId,
			seatKey,
			emoji,
			senderName: currentUser.displayName,
			createdAtMs: item.createdAtMs
		});
	}, [
		activePartyRoom?.id,
		broadAdminConfig.allowSeatEmojis,
		currentUser.displayName
	]);
	const handleJumpToQuotedMessage = (0, import_react.useCallback)((messageId) => {
		if (!messageId) return;
		const escapedId = messageId.replace(/"/g, "\\\"");
		const el = document.querySelector(`[data-party-msg-id="${escapedId}"]`);
		if (el) {
			el.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
			setHighlightedMsgId(messageId);
			window.setTimeout(() => {
				setHighlightedMsgId((curr) => curr === messageId ? null : curr);
			}, 1700);
		} else showToast("Original message is older than the visible chat window.");
	}, []);
	const handleAttemptJoinPartyRoom = (0, import_react.useCallback)((room) => {
		const uid = auth.currentUser?.uid || currentUser.id;
		const isRoomOwner = Boolean(uid && room.host?.id === uid);
		if (room.isPrivate && !isRoomOwner) {
			if (!getPartyRoomAccessToken(room.id, room.passwordVersion)) {
				setPendingPrivateRoom(room);
				return;
			}
		}
		openPartyRoom(room);
	}, [currentUser.id, openPartyRoom]);
	const handleKickUser = async (targetUserId, targetDisplayName) => {
		if (!canModerate || !activePartyRoom) return;
		if (targetUserId === activePartyRoom.host.id || targetDisplayName === activePartyRoom.host.displayName) {
			showToast("Cannot kick the room Host! 👑");
			return;
		}
		const nextKicked = Array.from(/* @__PURE__ */ new Set([...kickedUserIds, targetUserId]));
		setKickedUserIds(nextKicked);
		await mutatePartySeatsAtomic(activePartyRoom.id, (seats, roomData) => {
			const mergedKicked = Array.from(/* @__PURE__ */ new Set([...Array.isArray(roomData.kickedUserIds) ? roomData.kickedUserIds : [], targetUserId]));
			return {
				seats: seats.map((s) => s.user?.id === targetUserId || s.user?.displayName === targetDisplayName ? {
					...s,
					user: null,
					isSpeaking: false,
					isMuted: false,
					isHostMuted: false
				} : s),
				extraFields: { kickedUserIds: mergedKicked }
			};
		}).catch(() => {});
		await deleteDoc(doc(db, "partyRooms", activePartyRoom.id, "voiceParticipants", targetUserId)).catch(() => {});
		showToast(`Kicked ${targetDisplayName} from this live session! 🚫`);
		setChatItems((prev) => [...prev, {
			id: `sys_kick_${Date.now()}`,
			sender: {
				displayName: "System",
				avatar: "",
				isHost: false
			},
			text: `🛡️ ${targetDisplayName} was kicked from the room by ${isHost ? "Host" : "Moderator"}.`,
			type: "system"
		}]);
	};
	const handleBlockUser = async (targetUserId, targetDisplayName) => {
		if (!canModerate || !activePartyRoom) return;
		if (targetUserId === activePartyRoom.host.id || targetDisplayName === activePartyRoom.host.displayName) {
			showToast("Cannot block the room Host! 👑");
			return;
		}
		const nextBlocked = Array.from(/* @__PURE__ */ new Set([...blockedUserIds, targetUserId]));
		const nextKicked = Array.from(/* @__PURE__ */ new Set([...kickedUserIds, targetUserId]));
		setBlockedUserIds(nextBlocked);
		setKickedUserIds(nextKicked);
		await mutatePartySeatsAtomic(activePartyRoom.id, (seats, roomData) => {
			const mergedBlocked = Array.from(/* @__PURE__ */ new Set([...Array.isArray(roomData.blockedUserIds) ? roomData.blockedUserIds : [], targetUserId]));
			const mergedKicked = Array.from(/* @__PURE__ */ new Set([...Array.isArray(roomData.kickedUserIds) ? roomData.kickedUserIds : [], targetUserId]));
			return {
				seats: seats.map((s) => s.user?.id === targetUserId || s.user?.displayName === targetDisplayName ? {
					...s,
					user: null,
					isSpeaking: false,
					isMuted: false,
					isHostMuted: false
				} : s),
				extraFields: {
					blockedUserIds: mergedBlocked,
					kickedUserIds: mergedKicked
				}
			};
		}).catch(() => {});
		await deleteDoc(doc(db, "partyRooms", activePartyRoom.id, "voiceParticipants", targetUserId)).catch(() => {});
		showToast(`Permanently blocked ${targetDisplayName}! ⛔`);
		setChatItems((prev) => [...prev, {
			id: `sys_block_${Date.now()}`,
			sender: {
				displayName: "System",
				avatar: "",
				isHost: false
			},
			text: `⛔ ${targetDisplayName} was permanently blocked from future streams.`,
			type: "system"
		}]);
	};
	const handleToggleSeatMicByHostOrMod = async (seatIndex) => {
		if (!canModerate || !activePartyRoom) return;
		const targetIdx = activePartyRoom.seats.findIndex((s) => Number(s.seatIndex) === seatIndex);
		if (targetIdx === -1) return;
		const seat = activePartyRoom.seats[targetIdx];
		if (!seat || !seat.user) return;
		if (seat.user.id === activePartyRoom.host.id) {
			showToast("Cannot mute the room Host! 👑");
			return;
		}
		const nextMuted = !seat.isMuted;
		await updatePartySeatMuteAtomic(activePartyRoom.id, seatIndex, seat.user.id, nextMuted, nextMuted).catch(() => {});
		await updateDoc(doc(db, "partyRooms", activePartyRoom.id, "voiceParticipants", seat.user.id), { isMuted: nextMuted }).catch(() => {});
		showToast(nextMuted ? `Muted & locked ${seat.user.displayName}'s mic! 🔒🔇` : `Unmuted ${seat.user.displayName}'s mic! 🎙️`);
	};
	const handleRemoveGuestFromSeat = async (seatIndex, targetUser) => {
		if (!canModerate || !activePartyRoom) return;
		if (targetUser.id === activePartyRoom.host.id || targetUser.displayName === activePartyRoom.host.displayName) {
			showToast("Cannot remove the room Host! 👑");
			return;
		}
		await mutatePartySeatsAtomic(activePartyRoom.id, (seats) => ({ seats: seats.map((s) => s.user?.id === targetUser.id || Number(s.seatIndex) === seatIndex && s.user?.id === targetUser.id ? {
			...s,
			user: null,
			isSpeaking: false,
			isMuted: false,
			isHostMuted: false
		} : s) })).catch(() => {});
		await deleteDoc(doc(db, "partyRooms", activePartyRoom.id, "voiceParticipants", targetUser.id)).catch(() => {});
		const seatLabel = seatIndex === 100 ? "VIP 1" : `Seat #${seatIndex + 1}`;
		showToast(`Removed ${targetUser.displayName} from ${seatLabel}!`);
		setChatItems((prev) => [...prev, {
			id: `sys_remseat_${Date.now()}`,
			sender: {
				displayName: "System",
				avatar: "",
				isHost: false
			},
			text: `🪑 ${targetUser.displayName} was removed from ${seatLabel} by ${isHost ? "Host" : "Moderator"}.`,
			type: "system"
		}]);
	};
	const handleMuteAllGuests = async () => {
		if (!canModerate || !activePartyRoom) return;
		const guestIdsToMute = activePartyRoom.seats.filter((s) => s.user && s.user.id !== activePartyRoom.host.id).map((s) => s.user.id);
		await mutatePartySeatsAtomic(activePartyRoom.id, (seats) => ({ seats: seats.map((s) => s.user && s.user.id !== activePartyRoom.host.id ? {
			...s,
			isMuted: true,
			isHostMuted: true,
			isSpeaking: false
		} : s) })).catch(() => {});
		await Promise.all(guestIdsToMute.map((uid) => updateDoc(doc(db, "partyRooms", activePartyRoom.id, "voiceParticipants", uid), {
			isMuted: true,
			isSpeaking: false
		}).catch(() => {})));
		showToast("All guest microphones muted & locked! 🔇🔒");
		setChatItems((prev) => [...prev, {
			id: `sys_muteall_${Date.now()}`,
			sender: {
				displayName: "System",
				avatar: "",
				isHost: false
			},
			text: `🔇 All guest microphones were muted by ${isHost ? "Host" : "Moderator"}.`,
			type: "system"
		}]);
	};
	const handleUnmuteAllGuests = async () => {
		if (!canModerate || !activePartyRoom) return;
		const guestIdsToUnmute = activePartyRoom.seats.filter((s) => s.user && s.user.id !== activePartyRoom.host.id).map((s) => s.user.id);
		await mutatePartySeatsAtomic(activePartyRoom.id, (seats) => ({ seats: seats.map((s) => s.user && s.user.id !== activePartyRoom.host.id ? {
			...s,
			isMuted: false,
			isHostMuted: false
		} : s) })).catch(() => {});
		await Promise.all(guestIdsToUnmute.map((uid) => updateDoc(doc(db, "partyRooms", activePartyRoom.id, "voiceParticipants", uid), { isMuted: false }).catch(() => {})));
		showToast("All guest microphones unmuted! 🎙️");
	};
	const handleToggleSeatLock = async (seatIndex, shouldLock) => {
		if (!activePartyRoom) return;
		if (seatIndex === 100) {
			if (!isHost) {
				showToast("Only the Host can unlock or lock the VIP 1 seat! 👑");
				return;
			}
		} else if (!canModerate) return;
		if ((await togglePartySeatLockInFirestore(activePartyRoom.id, seatIndex, shouldLock)).success) {
			const seatLabel = seatIndex === 100 ? "VIP 1 seat" : `Seat ${seatIndex + 1}`;
			showToast(shouldLock ? `${seatLabel} locked 🔒` : `${seatLabel} unlocked 🔓`);
		} else showToast("Unable to update seat lock state.");
	};
	const handleAssignGuestToVipSeat = async (viewer) => {
		if (!activePartyRoom || !hasRoomManagementPower) {
			showToast("Only the Host or Acting Owner can invite a VIP Guest to VIP 1 👑");
			return;
		}
		if (viewer.id === activePartyRoom.host.id) {
			showToast("Host already occupies the Host throne! 👑");
			return;
		}
		const viewerName = resolveSeatDisplayName(viewer, "Guest");
		const inviteId = `inv_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
		const expiresAtMs = Date.now() + 3e4;
		realtimeSocket.sendRoomSignal("party", activePartyRoom.id, {
			type: "seat_invite",
			inviteId,
			targetUserId: viewer.id,
			targetName: viewerName,
			inviterId: effectiveUserId,
			inviterName: currentUser.displayName || "Host",
			inviterAvatar: currentUser.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
			seatIndex: 100,
			isVipSeat: true,
			expiresAtMs
		});
		if (viewer.id && viewer.id !== effectiveUserId) sendNotificationToUser({
			recipientId: viewer.id,
			type: "party_invite",
			category: "partyInvites",
			title: `👑 Invitation to VIP 1 Seat!`,
			message: `${currentUser.displayName} invited you to take the VIP 1 Guest Seat in "${activePartyRoom.title || "Party Room"}".`,
			screen: "party_room",
			roomId: activePartyRoom.id
		}).catch(() => {});
		setShowSeatActionModal(null);
		showToast(`VIP 1 invitation sent to ${viewerName}! Waiting for acceptance… 👑`);
	};
	const handleClearChat = async () => {
		if (!activePartyRoom?.id) return;
		if (!canModerate) {
			showToast("Only Host and Moderators can clear chat history! 🛡️");
			return;
		}
		try {
			await clearPartyRoomCommentHistory(activePartyRoom.id, activePartyRoom.sessionId);
			setChatItems((prev) => prev.filter((item) => item.type === "gift" || item.type === "system" || item.isAiBot));
			showToast("Comment history cleared for everyone in this room! 🧹");
		} catch (error) {
			showToast(error?.message || "Unable to clear comment history. Please try again.");
		}
	};
	const handleToggleFollowUser = async (targetUser) => {
		if (!targetUser?.id || targetUser.id === effectiveUserId) return;
		const targetName = resolveSeatDisplayName(targetUser, "User");
		const isNowFollowing = await toggleFollowUser(targetUser);
		const isMutualFriend = isNowFollowing && followerUserIds.includes(targetUser.id);
		showToast(isMutualFriend ? `You and ${targetName} are now Friends! 🤝💜` : isNowFollowing ? `Following ${targetName}! 💜` : `Unfollowed ${targetName}`);
	};
	const handleInviteViewerToSeat = async (viewer, preferredSeatIndex) => {
		if (!activePartyRoom || !canModerate) return;
		const levelCap = activePartyRoom.level === 4 ? 16 : activePartyRoom.level === 3 ? 12 : activePartyRoom.level === 1 ? 4 : 8;
		let targetSeatIndex = -1;
		if (typeof preferredSeatIndex === "number" && preferredSeatIndex >= 0 && preferredSeatIndex < levelCap) {
			const existingSeat = activePartyRoom.seats.find((s) => Number(s.seatIndex) === preferredSeatIndex);
			if (!existingSeat?.user && !existingSeat?.isLocked) targetSeatIndex = preferredSeatIndex;
		}
		if (targetSeatIndex < 0) for (let idx = 0; idx < levelCap; idx++) {
			const s = activePartyRoom.seats.find((seat) => Number(seat.seatIndex) === idx);
			if (!s || !s.user && !s.isLocked) {
				targetSeatIndex = idx;
				break;
			}
		}
		if (targetSeatIndex < 0) {
			showToast("No open unlocked seats available!");
			return;
		}
		const viewerName = resolveSeatDisplayName(viewer, "Guest");
		const inviteId = `inv_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
		const expiresAtMs = Date.now() + 3e4;
		realtimeSocket.sendRoomSignal("party", activePartyRoom.id, {
			type: "seat_invite",
			inviteId,
			targetUserId: viewer.id,
			targetName: viewerName,
			inviterId: effectiveUserId,
			inviterName: currentUser.displayName || "Host",
			inviterAvatar: currentUser.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
			seatIndex: targetSeatIndex,
			isVipSeat: false,
			expiresAtMs
		});
		if (viewer.id && viewer.id !== effectiveUserId) sendNotificationToUser({
			recipientId: viewer.id,
			type: "party_invite",
			category: "partyInvites",
			title: `🎙️ Seat #${targetSeatIndex + 1} Invitation`,
			message: `${currentUser.displayName} invited you to Seat #${targetSeatIndex + 1} in "${activePartyRoom.title || "Party Room"}".`,
			screen: "party_room",
			roomId: activePartyRoom.id
		}).catch(() => {});
		setShowViewersModal(false);
		setShowSeatActionModal(null);
		showToast(`Seat #${targetSeatIndex + 1} invitation sent to ${viewerName}! Waiting for acceptance… 🎙️`);
	};
	const handleRespondToSeatInvite = async (accepted) => {
		const invite = incomingSeatInvite;
		if (!invite || !activePartyRoom?.id || isRespondingSeatInvite) return;
		setIsRespondingSeatInvite(true);
		try {
			if (!accepted) {
				setIncomingSeatInvite(null);
				realtimeSocket.sendRoomSignal("party", activePartyRoom.id, {
					type: "seat_invite_response",
					inviteId: invite.inviteId,
					inviterId: invite.inviterId,
					targetUserId: effectiveUserId,
					targetName: currentUser.displayName || "Guest",
					seatIndex: invite.seatIndex,
					isVipSeat: invite.isVipSeat,
					status: "rejected"
				});
				showToast("Seat invitation declined");
				return;
			}
			audioManager.unlock();
			const res = await toggleSeat(invite.seatIndex, { allowVipInvite: invite.isVipSeat });
			setIncomingSeatInvite(null);
			if (res.success) {
				triggerSeatPopInEffect(invite.seatIndex, effectiveUserId, .78);
				realtimeSocket.sendRoomSignal("party", activePartyRoom.id, {
					type: "seat_invite_response",
					inviteId: invite.inviteId,
					inviterId: invite.inviterId,
					targetUserId: effectiveUserId,
					targetName: currentUser.displayName || "Guest",
					seatIndex: invite.seatIndex,
					isVipSeat: invite.isVipSeat,
					status: "accepted"
				});
				showToast(invite.isVipSeat ? "Accepted! Seated on VIP 1 (Mic Muted 🔇)" : `Accepted! Joined Seat #${invite.seatIndex + 1} (Mic Muted 🔇)`);
			} else showToast(res.reason === "SEAT_OCCUPIED" ? "That seat was just taken by another user." : res.reason === "SEAT_LOCKED" ? "Seat is currently locked." : "Unable to take seat right now.");
		} finally {
			setIsRespondingSeatInvite(false);
		}
	};
	const handleSaveRoomTitle = async () => {
		if (!activePartyRoom?.id || !hasRoomManagementPower || isSavingRoomTitle) return;
		const trimmed = editRoomTitleInput.trim().slice(0, 60);
		if (!trimmed) {
			showToast("Please enter a room name");
			return;
		}
		setIsSavingRoomTitle(true);
		try {
			setLiveRoomTitleOverride(trimmed);
			const ok = await updateActivePartyRoomTitle(trimmed);
			setShowEditRoomTitleModal(false);
			showToast(ok ? `Room name updated to "${trimmed}" ✨` : "Room name updated live ✨");
		} finally {
			setIsSavingRoomTitle(false);
		}
	};
	const handleCommentUserClick = (sender) => {
		if (sender.id === "alpha_mate_gemini_ai") return;
		const isTargetHost = sender.isHost || activePartyRoom && (sender.id && sender.id === activePartyRoom.host.id || sender.displayName === activePartyRoom.host.displayName);
		const matchedSeatUser = activePartyRoom?.seats.find((s) => s.user && (sender.id && s.user.id === sender.id || s.user.displayName === sender.displayName))?.user;
		const matchedViewer = realViewersList.find((v) => sender.id && v.id === sender.id || v.displayName === sender.displayName);
		const resolvedBase = matchedSeatUser || matchedViewer;
		const targetUser = isTargetHost && activePartyRoom ? activePartyRoom.host : resolvedBase ? {
			...resolvedBase,
			avatar: resolvedBase.avatar || sender.avatar,
			level: Number(sender.level ?? resolvedBase.level ?? 0),
			vipTier: Number(sender.vipTier ?? resolvedBase.vipTier ?? 0)
		} : {
			id: sender.id || `user_${sender.displayName.replace(/[^a-zA-Z0-9]/g, "_")}`,
			uniqueId: sender.id || `user_${sender.displayName.replace(/[^a-zA-Z0-9]/g, "_")}`,
			username: sender.displayName.replace(/[^a-zA-Z0-9]/g, "").toLowerCase() || "user",
			displayName: sender.displayName,
			avatar: sender.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
			bio: "Alpha Mate Member",
			followersCount: 0,
			followingCount: 0,
			likesCount: 0,
			level: Number(sender.level ?? 0),
			xp: 0,
			nextLevelXp: 5e4,
			vipTier: Number(sender.vipTier ?? 0),
			coins: 0,
			diamonds: 0,
			isVerified: false,
			isHost: false
		};
		const seatIdx = activePartyRoom?.seats.findIndex((s) => s.user && (s.user.id === targetUser.id || s.user.displayName === sender.displayName)) ?? -1;
		setSelectedUserForActionSheet(targetUser);
		setSelectedUserSeatIndex(seatIdx !== -1 ? seatIdx : null);
		setShowUserActionSheet(true);
	};
	const handleConvertRoomLevel = (targetLvl) => {
		if (!canModerate) {
			showToast("Only Host & Moderators can change seat capacity! 👑");
			return;
		}
		const tierConfig = PARTY_TIER_SETTINGS.find((t) => t.level === targetLvl);
		if (!tierConfig) return;
		const effectiveHostLevel = isHost ? currentUser.level : activePartyRoom?.host.level ?? 0;
		if (effectiveHostLevel < tierConfig.requiredLevel) {
			showToast(`🔒 Level ${tierConfig.requiredLevel} required for ${tierConfig.name}! (Host Level: Lv.${effectiveHostLevel})`);
			return;
		}
		if (partyLevel === targetLvl) {
			showToast(`Room is already set to ${tierConfig.name}!`);
			return;
		}
		if (targetLvl >= 3 && isRoomPKActive) {
			setIsRoomPKActive(false);
			showToast("Room PK concluded (12/16-Seat rooms do not support Room PK) ⚔️");
		}
		setPartyLevel(targetLvl);
		updateActivePartyRoomLevel(targetLvl);
		const upgradeMsg = {
			id: `sys_upgrade_${Date.now()}`,
			sender: {
				displayName: "Alpha System",
				avatar: "/alpha-mate-logo-emblem.png",
				vipTier: 8
			},
			text: `🚀 ${isHost ? "Host" : "Moderator"} ${currentUser.displayName} converted Party Room to ${tierConfig.name} (${tierConfig.subLabel})!`,
			type: "system",
			timestamp: "Just now"
		};
		setChatItems((prev) => [...prev, upgradeMsg]);
		showToast(`🎉 Room converted to ${tierConfig.name}! 🚀`);
	};
	const [chatItems, setChatItems] = (0, import_react.useState)([]);
	const [askAiMode, setAskAiMode] = (0, import_react.useState)(false);
	const [aiBotReplying, setAiBotReplying] = (0, import_react.useState)(false);
	const seenPartyWelcomeIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	(0, import_react.useRef)(0);
	(0, import_react.useMemo)(() => {
		return Array.from({ length: 16 }, (_, i) => ({
			seatIndex: i,
			user: null,
			isMuted: false,
			isSpeaking: false,
			receivedCoins: 0
		}));
	}, []);
	const voiceParticipantsById = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		activeVoiceParticipants.forEach((p) => {
			map.set(p.userId, p);
		});
		return map;
	}, [activeVoiceParticipants]);
	const activeGuestSeats = (0, import_react.useMemo)(() => {
		const targetSeatCount = getNormalSeatCountForLevel(partyLevel);
		const roomSeats = activePartyRoom?.seats || [];
		const seats = [];
		for (let i = 0; i < targetSeatCount; i++) {
			const serverSeat = roomSeats.find((s) => Number(s.seatIndex) === i);
			if (userSeatIndex === i) seats.push({
				seatIndex: i,
				user: {
					...currentUser,
					id: effectiveUserId
				},
				isMuted: isMicMuted,
				isHostMuted: !!serverSeat?.isHostMuted,
				isLocked: !!serverSeat?.isLocked,
				isSpeaking: !isMicMuted && isSelfSpeaking,
				receivedCoins: Number(serverSeat?.receivedCoins) || 0
			});
			else if (serverSeat && serverSeat.user) {
				const peerPresence = voiceParticipantsById.get(serverSeat.user.id);
				const peerMuted = Boolean(serverSeat.isMuted || serverSeat.isHostMuted || peerPresence?.isMuted);
				const peerSpeaking = !peerMuted && Boolean(peerPresence?.isSpeaking || remoteSpeakingPeerIds.has(serverSeat.user.id));
				seats.push({
					seatIndex: i,
					user: serverSeat.user,
					isMuted: peerMuted,
					isHostMuted: !!serverSeat.isHostMuted,
					isLocked: !!serverSeat.isLocked,
					isSpeaking: peerSpeaking,
					receivedCoins: Number(serverSeat.receivedCoins) || 0
				});
			} else seats.push({
				seatIndex: i,
				user: null,
				isMuted: false,
				isHostMuted: false,
				isLocked: !!serverSeat?.isLocked,
				isSpeaking: false,
				receivedCoins: 0
			});
		}
		return seats;
	}, [
		partyLevel,
		userSeatIndex,
		isMicMuted,
		isSelfSpeaking,
		currentUser,
		effectiveUserId,
		activePartyRoom?.seats,
		voiceParticipantsById,
		remoteSpeakingPeerIds
	]);
	const vipGuestSeat = (0, import_react.useMemo)(() => {
		const serverVip = (activePartyRoom?.seats || []).find((s) => Number(s.seatIndex) === 100);
		const isVipLocked = serverVip ? serverVip.isLocked !== false : true;
		if (userSeatIndex === 100) return {
			seatIndex: 100,
			user: {
				...currentUser,
				id: effectiveUserId
			},
			isMuted: isMicMuted,
			isHostMuted: !!serverVip?.isHostMuted,
			isLocked: false,
			isVipGuest: true,
			isSpeaking: !isMicMuted && isSelfSpeaking,
			receivedCoins: Number(serverVip?.receivedCoins) || 0
		};
		if (serverVip && serverVip.user) {
			const peerPresence = voiceParticipantsById.get(serverVip.user.id);
			const peerMuted = Boolean(serverVip.isMuted || serverVip.isHostMuted || peerPresence?.isMuted);
			const peerSpeaking = !peerMuted && Boolean(peerPresence?.isSpeaking || remoteSpeakingPeerIds.has(serverVip.user.id));
			return {
				seatIndex: 100,
				user: serverVip.user,
				isMuted: peerMuted,
				isHostMuted: !!serverVip.isHostMuted,
				isLocked: false,
				isVipGuest: true,
				isSpeaking: peerSpeaking,
				receivedCoins: Number(serverVip.receivedCoins) || 0
			};
		}
		return {
			seatIndex: 100,
			user: null,
			isMuted: false,
			isHostMuted: false,
			isLocked: isVipLocked,
			isVipGuest: true,
			isSpeaking: false,
			receivedCoins: Number(serverVip?.receivedCoins) || 0
		};
	}, [
		activePartyRoom?.seats,
		userSeatIndex,
		currentUser,
		effectiveUserId,
		isMicMuted,
		isSelfSpeaking,
		voiceParticipantsById,
		remoteSpeakingPeerIds
	]);
	const seatedGiftRecipients = (0, import_react.useMemo)(() => {
		if (!activePartyRoom?.id) return [];
		const seenIds = /* @__PURE__ */ new Set();
		const allSeated = [];
		if (activePartyRoom.isHostPresent !== false && activePartyRoom.host?.id) {
			const host = activePartyRoom.host;
			seenIds.add(host.id);
			allSeated.push({
				id: host.id,
				displayName: host.displayName || "Host",
				avatar: resolveStableUserAvatar(host.id, host.avatar),
				seatLabel: "Host",
				isHost: true,
				vipTier: host.vipTier
			});
		}
		if (vipGuestSeat.user?.id && !seenIds.has(vipGuestSeat.user.id)) {
			const vipUser = vipGuestSeat.user;
			seenIds.add(vipUser.id);
			allSeated.push({
				id: vipUser.id,
				displayName: vipUser.displayName || "VIP Guest",
				avatar: resolveStableUserAvatar(vipUser.id, vipUser.avatar),
				seatLabel: "VIP 1",
				vipTier: vipUser.vipTier
			});
		}
		for (const seat of activeGuestSeats) if (seat.user?.id && !seenIds.has(seat.user.id)) {
			seenIds.add(seat.user.id);
			allSeated.push({
				id: seat.user.id,
				displayName: seat.user.displayName || `Guest ${seat.seatIndex + 1}`,
				avatar: resolveStableUserAvatar(seat.user.id, seat.user.avatar),
				seatLabel: `Seat ${seat.seatIndex + 1}`,
				vipTier: seat.user.vipTier
			});
		}
		const otherSeated = allSeated.filter((r) => r.id !== effectiveUserId);
		return otherSeated.length > 0 ? otherSeated : allSeated;
	}, [
		activePartyRoom?.id,
		activePartyRoom?.isHostPresent,
		activePartyRoom?.host,
		vipGuestSeat.user,
		activeGuestSeats,
		effectiveUserId,
		resolveStableUserAvatar
	]);
	(0, import_react.useEffect)(() => {
		const validIds = new Set(seatedGiftRecipients.map((r) => r.id));
		setSelectedGiftRecipientIds((prev) => {
			const next = prev.filter((id) => validIds.has(id));
			return next.length === prev.length ? prev : next;
		});
	}, [seatedGiftRecipients]);
	const handleToggleGiftRecipient = (0, import_react.useCallback)((userId) => {
		if (!userId) return;
		setGiftRecipientUser(null);
		setSelectedGiftRecipientIds((prev) => prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]);
	}, []);
	const handleToggleSelectAllGiftRecipients = (0, import_react.useCallback)(() => {
		setGiftRecipientUser(null);
		setSelectedGiftRecipientIds((prev) => {
			const allIds = seatedGiftRecipients.map((r) => r.id);
			if (allIds.length === 0) return [];
			return allIds.every((id) => prev.includes(id)) ? [] : allIds;
		});
	}, [seatedGiftRecipients]);
	const prevSeatOccupantsRef = (0, import_react.useRef)({
		roomId: null,
		occupants: /* @__PURE__ */ new Map()
	});
	const recentPoppedSeatsRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const triggerSeatPopInEffect = (0, import_react.useCallback)((seatIndex, occupantId, volume = .74) => {
		if (!isSpeakerOnRef.current) return;
		const now = Date.now();
		const dedupeKey = `${seatIndex}:${occupantId}`;
		if (now - (recentPoppedSeatsRef.current.get(dedupeKey) || 0) < 1800) return;
		recentPoppedSeatsRef.current.set(dedupeKey, now);
		if (recentPoppedSeatsRef.current.size > 32) {
			for (const [k, ts] of recentPoppedSeatsRef.current.entries()) if (now - ts > 3e3) recentPoppedSeatsRef.current.delete(k);
		}
		audioManager.playSeatPopIn({ volume });
	}, []);
	(0, import_react.useEffect)(() => {
		const currentRoomId = activePartyRoom?.id || null;
		if (!currentRoomId || !activePartyRoom?.seats) {
			setUserSeatIndex(null);
			wasHostMutedRef.current = false;
			wasSeatedRef.current = false;
			prevSeatOccupantsRef.current = {
				roomId: null,
				occupants: /* @__PURE__ */ new Map()
			};
			return;
		}
		const nextOccupants = /* @__PURE__ */ new Map();
		for (const s of activePartyRoom.seats) nextOccupants.set(Number(s.seatIndex), s.user?.id || null);
		if (prevSeatOccupantsRef.current.roomId === currentRoomId) {
			let poppedInBatch = false;
			for (const [seatIdx, nextUid] of nextOccupants.entries()) if (!(prevSeatOccupantsRef.current.occupants.get(seatIdx) ?? null) && nextUid) {
				if (!poppedInBatch) {
					triggerSeatPopInEffect(seatIdx, nextUid, nextUid === effectiveUserId ? .76 : .52);
					poppedInBatch = true;
				} else recentPoppedSeatsRef.current.set(`${seatIdx}:${nextUid}`, Date.now());
			}
		}
		prevSeatOccupantsRef.current = {
			roomId: currentRoomId,
			occupants: nextOccupants
		};
		const mySeat = activePartyRoom.seats.find((s) => s.user?.id === effectiveUserId);
		const isNowSeated = Boolean(mySeat);
		const justEnteredSeat = !wasSeatedRef.current && isNowSeated;
		setUserSeatIndex(mySeat ? Number(mySeat.seatIndex) : null);
		const isRoomHost = activePartyRoom.host?.id === effectiveUserId;
		const nowHostMuted = Boolean(mySeat?.isHostMuted);
		if (!isRoomHost) {
			if (!mySeat) {
				if (!isMicMutedRef.current) setIsMicMuted(true);
				if (wasSeatedRef.current) partyRtcRouter.toggleMicrophone(false);
			} else if (justEnteredSeat) {
				const initialSeatMuted = Boolean(mySeat.isMuted || mySeat.isHostMuted);
				setIsMicMuted(initialSeatMuted);
				partyRtcRouter.toggleMicrophone(!initialSeatMuted);
			} else if (nowHostMuted && !isMicMutedRef.current) {
				setIsMicMuted(true);
				partyRtcRouter.toggleMicrophone(false);
			} else if (wasHostMutedRef.current && !nowHostMuted) {
				const nextMuted = Boolean(mySeat.isMuted);
				setIsMicMuted(nextMuted);
				partyRtcRouter.toggleMicrophone(!nextMuted);
			}
		}
		wasHostMutedRef.current = nowHostMuted;
		wasSeatedRef.current = isNowSeated;
	}, [
		activePartyRoom?.id,
		activePartyRoom?.seats,
		effectiveUserId,
		triggerSeatPopInEffect
	]);
	const occupiedGuestSeatsCount = (0, import_react.useMemo)(() => {
		return activeGuestSeats.filter((s) => s.user !== null).length;
	}, [activeGuestSeats]);
	const maxGuestSeats = getNormalSeatCountForLevel(partyLevel);
	const isRoomFull = occupiedGuestSeatsCount >= maxGuestSeats;
	const nextTargetTier = PARTY_TIER_SETTINGS.find((t) => t.level === partyLevel + 1) || null;
	const canHostUpgrade = Boolean(canModerate && nextTargetTier && (isHost ? currentUser.level : hostLevel) >= nextTargetTier.requiredLevel);
	const registerPartyAudioEl = (0, import_react.useCallback)((peerId, el) => {
		if (!el) partyAudioElsRef.current.delete(peerId);
		else partyAudioElsRef.current.set(peerId, el);
	}, []);
	const handleAutoplayStateChange = (0, import_react.useCallback)((blocked) => {
		setPartyAudioAutoplayBlocked(blocked);
	}, []);
	const unlockAllRemoteAudioPlayback = (0, import_react.useCallback)(async () => {
		partyRtcRouter.resumeAudioPlayback();
		audioManager.unlock();
		const targets = [];
		partyAudioElsRef.current.forEach((audioEl) => {
			if (!audioEl || !audioEl.srcObject) return;
			audioEl.muted = !isSpeakerOnRef.current;
			audioEl.volume = 1;
			targets.push(audioEl);
		});
		if (targets.length === 0) {
			setPartyAudioAutoplayBlocked(false);
			return;
		}
		const anyRejected = (await Promise.allSettled(targets.map((el) => el.play()))).some((r) => r.status === "rejected");
		setPartyAudioAutoplayBlocked(anyRejected);
	}, []);
	const mergeRoomUserGiftCoins = (0, import_react.useCallback)((incoming) => {
		if (!incoming || typeof incoming !== "object") return;
		setRoomUserGiftCoins((prev) => {
			let changed = false;
			const next = { ...prev };
			for (const [uidKey, rawVal] of Object.entries(incoming)) {
				const cleanUid = String(uidKey || "").trim();
				const val = Math.max(0, Math.floor(Number(rawVal) || 0));
				if (!cleanUid || val <= 0) continue;
				if (val > (next[cleanUid] || 0)) {
					next[cleanUid] = val;
					changed = true;
				}
			}
			return changed ? next : prev;
		});
	}, []);
	(0, import_react.useEffect)(() => {
		const roomId = activePartyRoom?.id || "";
		const sessionKey = roomId ? `${roomId}:${activePartyRoom?.sessionId || "default"}` : "";
		if (roomGiftCoinsSessionKeyRef.current !== sessionKey) {
			roomGiftCoinsSessionKeyRef.current = sessionKey;
			const seed = {};
			if (activePartyRoom?.participantGiftCoins && typeof activePartyRoom.participantGiftCoins === "object") for (const [k, v] of Object.entries(activePartyRoom.participantGiftCoins)) {
				const n = Math.max(0, Math.floor(Number(v) || 0));
				if (k && n > 0) seed[k] = n;
			}
			for (const s of activePartyRoom?.seats || []) {
				const seatUid = s?.user?.id;
				const seatCoins = Math.max(0, Math.floor(Number(s?.receivedCoins) || 0));
				if (seatUid && seatCoins > (seed[seatUid] || 0)) seed[seatUid] = seatCoins;
			}
			setRoomUserGiftCoins(seed);
			return;
		}
		if (!roomId) return;
		const incoming = {};
		if (activePartyRoom?.participantGiftCoins && typeof activePartyRoom.participantGiftCoins === "object") for (const [k, v] of Object.entries(activePartyRoom.participantGiftCoins)) {
			const n = Math.max(0, Math.floor(Number(v) || 0));
			if (k && n > 0) incoming[k] = n;
		}
		for (const s of activePartyRoom?.seats || []) {
			const seatUid = s?.user?.id;
			const seatCoins = Math.max(0, Math.floor(Number(s?.receivedCoins) || 0));
			if (seatUid && seatCoins > (incoming[seatUid] || 0)) incoming[seatUid] = seatCoins;
		}
		if (Object.keys(incoming).length > 0) mergeRoomUserGiftCoins(incoming);
	}, [
		activePartyRoom?.id,
		activePartyRoom?.sessionId,
		activePartyRoom?.participantGiftCoins,
		activePartyRoom?.seats,
		mergeRoomUserGiftCoins
	]);
	const historyGiftCoinsByUserId = (0, import_react.useMemo)(() => {
		const totals = {};
		for (const item of chatItems) {
			if (item.type !== "gift") continue;
			const recId = typeof item.recipientId === "string" ? String(item.recipientId).trim() : "";
			const rawCoins = Math.max(0, Math.floor(Number(item.giftCoins) || 0));
			const qty = Math.max(1, Math.floor(Number(item.quantity) || 1));
			if (!recId || rawCoins <= 0) continue;
			const perTarget = qty > 1 ? Math.floor(rawCoins / qty) : rawCoins;
			if (perTarget > 0) totals[recId] = (totals[recId] || 0) + perTarget;
		}
		return totals;
	}, [chatItems]);
	const getUserSessionGiftCoins = (0, import_react.useCallback)((userId) => {
		const uid = String(userId || "").trim();
		if (!uid) return 0;
		const fromState = Number(roomUserGiftCoins[uid]) || 0;
		const fromDoc = Number(activePartyRoom?.participantGiftCoins?.[uid]) || 0;
		const fromHistory = Number(historyGiftCoinsByUserId[uid]) || 0;
		return Math.max(0, fromState, fromDoc, fromHistory);
	}, [
		roomUserGiftCoins,
		activePartyRoom?.participantGiftCoins,
		historyGiftCoinsByUserId
	]);
	const formatSeatGiftCoins = (0, import_react.useCallback)((coins) => {
		const n = Math.max(0, Math.floor(Number(coins) || 0));
		if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
		if (n >= 1e4) return `${(n / 1e3).toFixed(1)}k`;
		if (n >= 1e3) return `${(n / 1e3).toFixed(1)}k`;
		return String(n);
	}, []);
	(0, import_react.useEffect)(() => {
		const roomId = activePartyRoom?.id;
		if (startupRetryTimerRef.current) {
			clearTimeout(startupRetryTimerRef.current);
			startupRetryTimerRef.current = null;
		}
		if (voiceReconnectTimerRef.current) {
			clearTimeout(voiceReconnectTimerRef.current);
			voiceReconnectTimerRef.current = null;
		}
		if (!roomId) {
			lastVoiceModeRef.current = null;
			startupAutoRetryKeyRef.current = "";
			startupAutoRetryCountRef.current = 0;
			voiceReconnectAttemptRef.current = 0;
			voiceHasConnectedRef.current = false;
			voiceParticipantsLoadedRef.current = false;
			setPartyVoiceError(null);
			setPartyVoiceReconnecting(null);
			setPartyAudioAutoplayBlocked(false);
			setIsHostMicMuted(false);
			setIsHostSpeaking(false);
			setIsSelfSpeaking(false);
			setRemotePartyStreams([]);
			setActiveVoiceParticipants([]);
			setRemoteSpeakingPeerIds(/* @__PURE__ */ new Set());
			initialParticipantsSeededRef.current = false;
			lastSelfSpeakingSyncedRef.current = false;
			wasHostMutedRef.current = false;
			wasSeatedRef.current = false;
			return;
		}
		const sessionIdentityKey = `${roomId}:${effectiveUserId}`;
		if (startupAutoRetryKeyRef.current !== sessionIdentityKey) {
			startupAutoRetryKeyRef.current = sessionIdentityKey;
			startupAutoRetryCountRef.current = 0;
		}
		const isNewRoom = lastVoiceRoomIdRef.current !== roomId;
		lastVoiceRoomIdRef.current = roomId;
		const isUserHost = activePartyRoom.host?.id === effectiveUserId;
		const myInitialSeat = activePartyRoom.seats?.find((s) => s.user?.id === effectiveUserId);
		const isSeatedNow = Boolean(myInitialSeat) || userSeatIndexRef.current !== null;
		const initialCanSpeak = isUserHost || isSeatedNow;
		const initialMuted = isUserHost ? isNewRoom ? false : isHostMicMuted : myInitialSeat ? Boolean(myInitialSeat.isMuted || myInitialSeat.isHostMuted) : true;
		let cancelled = false;
		if (voiceReconnectTimerRef.current) {
			clearTimeout(voiceReconnectTimerRef.current);
			voiceReconnectTimerRef.current = null;
		}
		if (isNewRoom) setIsHostMicMuted(false);
		voiceHasConnectedRef.current = false;
		voiceParticipantsLoadedRef.current = false;
		initialParticipantsSeededRef.current = false;
		notifiedJoinTimestampsRef.current.clear();
		lastSyncedViewerCountRef.current = -1;
		lastSelfSpeakingSyncedRef.current = false;
		setJoinNotification(null);
		lastVoiceModeRef.current = {
			key: sessionIdentityKey,
			canSpeak: initialCanSpeak,
			muted: initialMuted
		};
		setPartyVoiceError(null);
		setPartyVoiceReconnecting("Connecting Party Voice…");
		partyRtcRouter.startPartyVoice(roomId, effectiveUserId, initialMuted, !initialCanSpeak, {
			preferredEngine: activePartyRoom.rtcEngine,
			profile: {
				userId: effectiveUserId,
				uniqueId: currentUser.uniqueId || effectiveUserId,
				displayName: currentUser.displayName,
				avatar: currentUser.avatar,
				level: currentUser.level,
				vipTier: currentUser.vipTier,
				countryFlag: currentUser.countryFlag,
				isHost: isUserHost
			},
			roomParticipants: [...activePartyRoom.host?.id ? [{
				userId: activePartyRoom.host.id,
				uniqueId: activePartyRoom.host.uniqueId || activePartyRoom.host.id,
				displayName: activePartyRoom.host.displayName,
				avatar: activePartyRoom.host.avatar,
				level: activePartyRoom.host.level,
				vipTier: activePartyRoom.host.vipTier,
				isHost: true
			}] : [], ...(activePartyRoom.seats || []).filter((seat) => seat?.user?.id).map((seat) => ({
				userId: seat.user.id,
				uniqueId: seat.user.uniqueId || seat.user.id,
				displayName: seat.user.displayName,
				avatar: seat.user.avatar,
				level: seat.user.level,
				vipTier: seat.user.vipTier,
				isHost: false
			}))],
			onError: (err) => {
				if (cancelled) return;
				if (err?.code === "USER_RESTRICTED") {
					setPartyVoiceReconnecting(null);
					showToast(err?.message || "Unable to access this Party Room.");
					closePartyRoom(false);
					return;
				}
				if (err?.code === "AGORA_NOT_CONFIGURED") {
					setPartyVoiceReconnecting(null);
					setPartyVoiceError(err?.message || "Party voice server is not configured.");
					return;
				}
				console.warn("[Party Voice] Agora event notice:", err);
			},
			onConnectionStateChange: (connState) => {
				if (cancelled) return;
				if (connState === "connected") {
					voiceHasConnectedRef.current = true;
					voiceReconnectAttemptRef.current = 0;
					if (voiceReconnectTimerRef.current) {
						clearTimeout(voiceReconnectTimerRef.current);
						voiceReconnectTimerRef.current = null;
					}
					setPartyVoiceReconnecting(null);
					setPartyVoiceError(null);
				} else if (connState === "connecting") {
					if (!voiceHasConnectedRef.current) setPartyVoiceReconnecting("Connecting…");
					setPartyVoiceError(null);
				} else if (connState === "reconnecting") {
					setPartyVoiceReconnecting("Reconnecting…");
					setPartyVoiceError(null);
				} else if (connState === "failed" || connState === "disconnected") {
					setPartyVoiceError(null);
					setPartyVoiceReconnecting("Reconnecting…");
					if (!voiceReconnectTimerRef.current) voiceReconnectTimerRef.current = setTimeout(() => {
						voiceReconnectTimerRef.current = null;
						if (!cancelled && (typeof navigator === "undefined" || navigator.onLine !== false)) setPartyVoiceRetryToken((prev) => prev + 1);
					}, 3500);
				}
			},
			onSpeakingChange: (localSpeakingNow, remoteSpeakingSet) => {
				if (cancelled) return;
				if (isUserHost) {
					setIsHostSpeaking(!isHostMicMutedRef.current && localSpeakingNow);
					setIsSelfSpeaking(false);
				} else {
					setIsSelfSpeaking(userSeatIndexRef.current !== null && !isMicMutedRef.current && localSpeakingNow);
					setIsHostSpeaking(false);
				}
				setRemoteSpeakingPeerIds((prev) => {
					if (prev.size === remoteSpeakingSet.size && Array.from(remoteSpeakingSet).every((id) => prev.has(id))) return prev;
					return new Set(remoteSpeakingSet);
				});
			},
			onParticipantsChange: (participants) => {
				if (cancelled) return;
				voiceParticipantsLoadedRef.current = true;
				setActiveVoiceParticipants(participants);
				if (!initialParticipantsSeededRef.current) initialParticipantsSeededRef.current = true;
			}
		}).then(() => {
			if (cancelled) return;
			setPartyVoiceReconnecting(null);
			setPartyVoiceError(null);
		}).catch((error) => {
			if (cancelled) return;
			setPartyVoiceReconnecting(null);
			if (error?.code === "MIC_PERMISSION_REQUIRED" || error?.name === "NotAllowedError") {
				if (isUserHost) setIsHostMicMuted(true);
				else if (isSeatedNow) setIsMicMuted(true);
				showToast("Microphone permission denied — listening safely with mic muted 🔇");
				setPartyVoiceError("Microphone permission is disabled. Enable Microphone in Settings to speak.");
				return;
			}
			if (error?.code === "USER_RESTRICTED") {
				showToast(error?.message || "Unable to access this Party Room.");
				closePartyRoom(false);
				return;
			}
			if (error?.code === "AGORA_NOT_CONFIGURED" || error?.status === 503) {
				console.warn("[Party Voice] Agora backend unavailable:", error?.message || error);
				setPartyVoiceError(error?.message || "Party Voice service is temporarily unavailable.");
				return;
			}
			if ((!error?.nonRetryable || error?.code === "ROOM_NOT_FOUND") && (error?.code === "ROOM_NOT_FOUND" || error?.code === "AGORA_BACKEND_UNREACHABLE" || error?.code === "SFU_BACKEND_UNREACHABLE" || error?.code === "AGORA_TOKEN_FAILED" || typeof error?.status === "number" && error.status >= 500) && startupAutoRetryCountRef.current < 4) {
				startupAutoRetryCountRef.current += 1;
				setPartyVoiceReconnecting("Reconnecting…");
				startupRetryTimerRef.current = setTimeout(() => {
					startupRetryTimerRef.current = null;
					if (!cancelled) setPartyVoiceRetryToken((prev) => prev + 1);
				}, Math.min(8e3, 1800 * startupAutoRetryCountRef.current));
				return;
			}
			console.warn("[Party Voice] Unable to start Agora session:", error?.message || error);
			setPartyVoiceReconnecting("Reconnecting…");
			startupRetryTimerRef.current = setTimeout(() => {
				startupRetryTimerRef.current = null;
				if (!cancelled && (typeof navigator === "undefined" || navigator.onLine !== false)) setPartyVoiceRetryToken((prev) => prev + 1);
			}, 5e3);
		});
		return () => {
			cancelled = true;
			if (startupRetryTimerRef.current) {
				clearTimeout(startupRetryTimerRef.current);
				startupRetryTimerRef.current = null;
			}
			if (voiceReconnectTimerRef.current) {
				clearTimeout(voiceReconnectTimerRef.current);
				voiceReconnectTimerRef.current = null;
			}
		};
	}, [
		activePartyRoom?.id,
		activePartyRoom?.sessionId,
		effectiveUserId,
		partyVoiceRetryToken
	]);
	(0, import_react.useEffect)(() => {
		const roomId = activePartyRoom?.id;
		if (!roomId) {
			setWsPartyViewers([]);
			setWsPartyViewerCount(0);
			setJoinNotification(null);
			notifiedJoinTimestampsRef.current.clear();
			seenJoinSessionIdsRef.current.clear();
			activePresentUserIdsRef.current.clear();
			seenPresenceCommentKeysRef.current.clear();
			selfEntryPlayedRoomRef.current = "";
			lastSyncedViewerCountRef.current = -1;
			return;
		}
		let cancelled = false;
		const isUserHost = activePartyRoom.host?.id === effectiveUserId;
		const roomSessionId = activePartyRoom?.sessionId || void 0;
		const wsJoinProfile = {
			id: effectiveUserId,
			uniqueId: currentUser.uniqueId || effectiveUserId,
			username: currentUser.username || currentUser.displayName,
			displayName: currentUser.displayName,
			avatar: currentUser.avatar,
			level: currentUser.level,
			vipTier: currentUser.vipTier,
			countryFlag: currentUser.countryFlag,
			isVerified: currentUser.isVerified,
			isHost: isUserHost,
			joinedAtMs: Date.now()
		};
		partyRoomDataService.joinPartyRoom(roomId, wsJoinProfile, 0, roomSessionId);
		wsViewersSeededRef.current = false;
		seenPartyWelcomeIdsRef.current = /* @__PURE__ */ new Set([effectiveUserId]);
		currentUser.displayName, currentUser.vipTier;
		const selfVipTier = Number(currentUser.vipTier || 0);
		const selfEntryKey = `${roomId}:${effectiveUserId}`;
		if (selfVipTier >= 1 && selfEntryPlayedRoomRef.current !== selfEntryKey) {
			selfEntryPlayedRoomRef.current = selfEntryKey;
			const joinTs = Date.now();
			const localSelfJoinId = `self_${roomId}_${effectiveUserId}_${joinTs}`;
			activePresentUserIdsRef.current.add(effectiveUserId);
			enqueueVipEntry({
				id: localSelfJoinId,
				roomId,
				userId: effectiveUserId,
				displayName: currentUser.displayName || "VIP Member",
				avatar: safeImageSrc(currentUser.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
				vipTier: selfVipTier,
				level: Number(currentUser.level || 0),
				isHost: isUserHost,
				timestamp: joinTs
			}, { joinSessionId: localSelfJoinId });
		}
		const resolveCachedAvatarLive = (uid, rawAvatar) => {
			if (isValidAvatarUrl(rawAvatar)) {
				const clean = String(rawAvatar).trim();
				if (uid) knownAvatarByUserIdRef.current.set(uid, clean);
				return clean;
			}
			if (uid) {
				const cached = knownAvatarByUserIdRef.current.get(uid);
				if (isValidAvatarUrl(cached)) return cached;
			}
			return DEFAULT_AVATAR_URL;
		};
		const appendRoomPresenceComment = (kind, userInfo, dedupKey) => {
			if (!userInfo?.id || !dedupKey) return;
			if (seenPresenceCommentKeysRef.current.has(dedupKey)) return;
			seenPresenceCommentKeysRef.current.add(dedupKey);
			if (seenPresenceCommentKeysRef.current.size > 600) {
				const oldestKey = seenPresenceCommentKeysRef.current.values().next().value;
				if (oldestKey) seenPresenceCommentKeysRef.current.delete(oldestKey);
			}
			const nowMs = Date.now();
			const resolvedAvatar = resolveCachedAvatarLive(userInfo.id, userInfo.avatar);
			setChatItems((prev) => [...prev.slice(-149), {
				id: `presence_${kind}_${userInfo.id}_${nowMs}_${Math.random().toString(36).slice(2, 6)}`,
				sender: {
					id: userInfo.id,
					displayName: userInfo.displayName || "Guest",
					avatar: resolvedAvatar,
					vipTier: Number(userInfo.vipTier || 0),
					level: Number(userInfo.level || 0),
					isHost: Boolean(userInfo.isHost)
				},
				text: kind === "join" ? "joined the room." : "left the room.",
				type: "system",
				systemEvent: kind,
				timestamp: new Date(nowMs).toLocaleTimeString([], {
					hour: "2-digit",
					minute: "2-digit"
				}),
				createdAtMs: nowMs
			}]);
		};
		const unsubWsPartyRoom = partyRoomDataService.subscribeRoomBatch(roomId, (events) => {
			if (cancelled) return;
			let latestViewers = null;
			let latestViewerCount = null;
			let sawStateInit = false;
			for (const ev of events) {
				if (roomSessionId && ev.roomSessionId && ev.roomSessionId !== roomSessionId) continue;
				if (ev.type === "room:state_init") {
					latestViewers = Array.isArray(ev.viewers) ? ev.viewers : [];
					latestViewerCount = typeof ev.count === "number" ? ev.count : latestViewers.length;
					sawStateInit = true;
					if (ev.joinSessionId) seenJoinSessionIdsRef.current.add(`js:${ev.joinSessionId}`);
					if (ev.participantGiftCoins && typeof ev.participantGiftCoins === "object") mergeRoomUserGiftCoins(ev.participantGiftCoins);
					if (Array.isArray(ev.seats) && ev.seats.length > 0) applyAuthoritativePartySeats(roomId, ev.seats, Number(ev.seatVersion || 0), ev.participantGiftCoins);
				} else if (ev.type === "room:seat_update" && ev.roomId === roomId) {
					if (ev.participantGiftCoins && typeof ev.participantGiftCoins === "object") mergeRoomUserGiftCoins(ev.participantGiftCoins);
					if (Array.isArray(ev.seats)) applyAuthoritativePartySeats(roomId, ev.seats, Number(ev.seatVersion || 0), ev.participantGiftCoins);
				} else if (ev.type === "room:gift_coins" && ev.roomId === roomId) {
					if (ev.participantGiftCoins && typeof ev.participantGiftCoins === "object") mergeRoomUserGiftCoins(ev.participantGiftCoins);
				} else if (ev.type === "room:viewers") {
					latestViewers = Array.isArray(ev.viewers) ? ev.viewers : [];
					latestViewerCount = typeof ev.count === "number" ? ev.count : latestViewers.length;
				} else if (ev.type === "room:user_joined" && ev.roomId === roomId) {
					const joinedUser = ev.user;
					const joinSessionId = String(ev.joinSessionId || "").trim();
					if (typeof ev.count === "number") latestViewerCount = ev.count;
					if (joinedUser?.id) {
						cacheKnownUserProfile(joinedUser);
						setWsPartyViewers((prev) => {
							const filtered = prev.filter((v) => v.id !== joinedUser.id);
							return [joinedUser, ...filtered].slice(0, 80);
						});
						const alreadyPresent = activePresentUserIdsRef.current.has(joinedUser.id);
						const alreadySeenSession = joinSessionId ? seenJoinSessionIdsRef.current.has(`js:${joinSessionId}`) : false;
						activePresentUserIdsRef.current.add(joinedUser.id);
						if (joinedUser.id !== effectiveUserId && !alreadyPresent && !alreadySeenSession) {
							const nowMs = Date.now();
							if (joinSessionId) seenJoinSessionIdsRef.current.add(`js:${joinSessionId}`);
							const joinedVipTier = Number(joinedUser.vipTier || 0);
							if (!seenPartyWelcomeIdsRef.current.has(joinedUser.id)) {
								seenPartyWelcomeIdsRef.current.add(joinedUser.id);
								joinedUser.displayName, joinedUser.id;
							}
							appendRoomPresenceComment("join", {
								id: joinedUser.id,
								displayName: joinedUser.displayName || "Guest",
								avatar: joinedUser.avatar,
								vipTier: joinedVipTier,
								level: Number(joinedUser.level || 0),
								isHost: Boolean(joinedUser.isHost)
							}, `join:${joinSessionId || `${joinedUser.id}:${nowMs}`}`);
							if (joinedVipTier >= 1) enqueueVipEntry({
								id: joinSessionId ? `vip_join_${joinSessionId}` : `vip_join_${roomId}_${joinedUser.id}_${nowMs}`,
								roomId,
								userId: joinedUser.id,
								displayName: joinedUser.displayName || "VIP Guest",
								avatar: resolveCachedAvatarLive(joinedUser.id, joinedUser.avatar),
								vipTier: joinedVipTier,
								level: Number(joinedUser.level || 0),
								isHost: Boolean(joinedUser.isHost),
								timestamp: nowMs
							}, { joinSessionId: joinSessionId || void 0 });
							else {
								if (joinNotificationTimerRef.current) clearTimeout(joinNotificationTimerRef.current);
								setJoinNotification({
									id: joinSessionId || `${joinedUser.id}_${nowMs}`,
									name: joinedUser.displayName || "New Guest"
								});
								joinNotificationTimerRef.current = setTimeout(() => {
									setJoinNotification(null);
									joinNotificationTimerRef.current = null;
								}, 3500);
							}
						}
					}
				} else if (ev.type === "room:user_left" && ev.roomId === roomId) {
					if (typeof ev.count === "number") latestViewerCount = ev.count;
					if (ev.userId) {
						const isConfirmedDeparture = Boolean(ev.explicit || ev.confirmedLeave);
						setWsPartyViewers((prev) => prev.filter((v) => v.id !== ev.userId));
						if (isConfirmedDeparture) {
							activePresentUserIdsRef.current.delete(ev.userId);
							seenPartyWelcomeIdsRef.current.delete(ev.userId);
							if (ev.userId !== effectiveUserId) {
								const cachedProfile = knownProfileByUserIdRef.current.get(ev.userId);
								const resolvedName = typeof ev.displayName === "string" && ev.displayName.trim() || cachedProfile?.displayName || "Guest";
								const leaveKey = ev.joinSessionId ? `leave:${ev.userId}:${ev.joinSessionId}` : `leave:${ev.userId}:${Math.floor((ev.ts || Date.now()) / 2e3)}`;
								appendRoomPresenceComment("leave", {
									id: ev.userId,
									displayName: resolvedName,
									avatar: ev.avatar || cachedProfile?.avatar || "",
									vipTier: typeof ev.vipTier === "number" ? ev.vipTier : cachedProfile?.vipTier,
									level: typeof ev.level === "number" ? ev.level : cachedProfile?.level,
									isHost: typeof ev.isHost === "boolean" ? ev.isHost : cachedProfile?.isHost
								}, leaveKey);
							}
							if (ev.seatReleased && isUserHost && ev.userId !== effectiveUserId && !activePresentUserIdsRef.current.has(ev.userId)) releaseDisconnectedPartyUserSeatAtomic(roomId, ev.userId).catch(() => {});
						}
					}
				} else if (ev.type === "room:signal" && ev.roomId === roomId && ev.signal?.type === "vip_entry" && ev.senderId !== effectiveUserId) {
					const sig = ev.signal;
					const sigVipTier = Number(sig.vipTier || 0);
					const sigUserId = String(sig.userId || ev.senderId || "");
					const sigJoinId = typeof sig.joinSessionId === "string" ? sig.joinSessionId : "";
					if (sigUserId && sigVipTier >= 1 && !activePresentUserIdsRef.current.has(sigUserId)) {
						const localNow = Date.now();
						activePresentUserIdsRef.current.add(sigUserId);
						enqueueVipEntry({
							id: sigJoinId ? `vip_sig_${sigJoinId}` : `vip_sig_${roomId}_${sigUserId}_${localNow}`,
							roomId,
							userId: sigUserId,
							displayName: String(sig.displayName || "VIP Guest"),
							avatar: safeImageSrc(sig.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
							vipTier: sigVipTier,
							level: Number(sig.level || 0),
							isHost: Boolean(sig.isHost),
							timestamp: localNow
						}, { joinSessionId: sigJoinId || `legacy_${roomId}_${sigUserId}` });
					}
				} else if (ev.type === "room:signal" && ev.roomId === roomId && ev.signal?.type === "gift_combo" && ev.senderId !== effectiveUserId) {
					const sig = ev.signal;
					const localNow = Date.now();
					const wsEventId = String(sig.eventId || "").trim() || `party_ws_gift_${roomId}_${ev.senderId}_${localNow}`;
					if (Array.isArray(sig.mergedEventIds)) sig.mergedEventIds.forEach((mid) => {
						const cleanMid = String(mid || "").trim();
						if (cleanMid) seenPartyGiftEventIdsRef.current.add(cleanMid);
					});
					if (sig.gift && !seenPartyGiftEventIdsRef.current.has(wsEventId)) {
						seenPartyGiftEventIdsRef.current.add(wsEventId);
						const incomingGift = sig.gift;
						const resolvedGift = resolveGiftWithOfficialCatalog({ gift: incomingGift }, publishedCatalogGiftsRef.current);
						enqueuePartyGiftAnimation({
							id: wsEventId,
							gift: resolvedGift,
							senderName: String(sig.senderName || "Guest"),
							senderAvatar: sig.senderAvatar ? String(sig.senderAvatar) : void 0,
							senderVipTier: Number(sig.senderVipTier || 1),
							recipientName: String(sig.recipientName || activePartyRoom.host.displayName || "Host"),
							comboCount: Number(sig.comboCount || 1),
							quantity: Number(sig.quantity || 1),
							timestamp: localNow,
							roomId
						});
					}
				} else if (ev.type === "room:signal" && ev.roomId === roomId && ev.signal?.type === "party_music_sync" && ev.senderId !== effectiveUserId) {
					const sig = ev.signal;
					const sigTrack = sig.track && typeof sig.track === "object" && sig.track.id ? sig.track : null;
					lastMusicSignalAtRef.current = Number(sig.sentAtMs || Date.now());
					setActiveMusicTrack(sigTrack);
					setIsMusicPlaying(Boolean(sig.isPlaying && sigTrack));
					setMusicStartedAtMs(Number(sig.startedAtMs || Date.now()));
					setMusicPositionSec(Math.max(0, Number(sig.positionSec) || 0));
					if (Array.isArray(sig.queue)) setMusicQueue(sig.queue.slice(0, 15));
					if (typeof sig.loop === "boolean") setMusicLoop(sig.loop);
					if (typeof sig.updatedBy === "string") setMusicUpdatedBy(sig.updatedBy);
				} else if (ev.type === "room:signal" && ev.roomId === roomId && ev.signal?.type === "party_music_request" && ev.senderId !== effectiveUserId) {
					const sig = ev.signal;
					const reqTrack = sig.track && typeof sig.track === "object" && sig.track.id ? sig.track : null;
					if (reqTrack) {
						const reqId = String(sig.requestId || `mreq_${ev.senderId}_${Date.now()}`);
						const reqName = String(sig.requesterName || "Guest");
						setSongRequests((prev) => {
							if (prev.some((r) => r.id === reqId)) return prev;
							return [{
								id: reqId,
								track: reqTrack,
								requesterId: String(sig.requesterId || ev.senderId || ""),
								requesterName: reqName,
								requestedAtMs: Number(sig.requestedAtMs || Date.now())
							}, ...prev].slice(0, 12);
						});
						if (canModerateRef.current) showToast(`🎵 ${reqName} requested: ${reqTrack.title}`);
					}
				} else if (ev.type === "room:signal" && ev.roomId === roomId && ev.signal?.type === "party_title_updated") {
					const nextTitle = typeof ev.signal.title === "string" ? ev.signal.title.trim().slice(0, 60) : "";
					if (nextTitle) setLiveRoomTitleOverride(nextTitle);
				} else if (ev.type === "room:signal" && ev.roomId === roomId && ev.signal?.type === "party_ownership_transferred") {
					const actingName = typeof ev.signal.actingHostName === "string" && ev.signal.actingHostName.trim() ? ev.signal.actingHostName.trim() : "Acting Host";
					const isMeActing = ev.signal.actingHostId === effectiveUserId;
					showToast(isMeActing ? "👑 You are now temporarily managing this room while Host is away!" : `👑 Host is away — ${actingName} is now managing the room`);
					setChatItems((prev) => [...prev, {
						id: `sys_own_xfer_${Date.now()}`,
						sender: {
							displayName: "System",
							avatar: "",
							isHost: false
						},
						text: isMeActing ? "👑 Room Owner stepped out. You now have temporary room management controls until they return!" : `👑 Room Owner stepped out. ${actingName} is temporarily managing the room — party stays live!`,
						type: "system"
					}]);
				} else if (ev.type === "room:signal" && ev.roomId === roomId && ev.signal?.type === "party_owner_returned") {
					const hostName = typeof ev.signal.hostName === "string" && ev.signal.hostName.trim() ? ev.signal.hostName.trim() : activePartyRoom.host.displayName || "Host";
					if (ev.senderId !== effectiveUserId) showToast(`👑 ${hostName} returned and resumed room ownership!`);
					setChatItems((prev) => [...prev, {
						id: `sys_own_ret_${Date.now()}`,
						sender: {
							displayName: "System",
							avatar: "",
							isHost: false
						},
						text: `👑 Room Owner ${hostName} returned and resumed full room control!`,
						type: "system"
					}]);
				} else if (ev.type === "room:signal" && ev.roomId === roomId && ev.signal?.type === "seat_invite" && ev.signal?.targetUserId === effectiveUserId) {
					const sig = ev.signal;
					const seatIdx = Number(sig.seatIndex);
					if (Number.isFinite(seatIdx)) setIncomingSeatInvite({
						inviteId: String(sig.inviteId || `inv_${Date.now()}`),
						seatIndex: seatIdx,
						isVipSeat: Boolean(sig.isVipSeat || seatIdx === 100),
						inviterId: String(sig.inviterId || ev.senderId || ""),
						inviterName: String(sig.inviterName || activePartyRoom.host.displayName || "Host"),
						inviterAvatar: String(sig.inviterAvatar || activePartyRoom.host.avatar || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
						expiresAtMs: typeof sig.expiresAtMs === "number" && sig.expiresAtMs > Date.now() ? sig.expiresAtMs : Date.now() + 3e4
					});
				} else if (ev.type === "room:signal" && ev.roomId === roomId && ev.signal?.type === "seat_invite_response") {
					const sig = ev.signal;
					const targetName = String(sig.targetName || "Guest");
					const seatLabel = sig.isVipSeat ? "VIP 1" : `Seat #${Number(sig.seatIndex) + 1}`;
					if (sig.status === "accepted") {
						if (sig.inviterId === effectiveUserId) showToast(`✅ ${targetName} accepted your ${seatLabel} invitation!`);
						setChatItems((prev) => [...prev, {
							id: `sys_inv_acc_${Date.now()}`,
							sender: {
								displayName: "System",
								avatar: "",
								isHost: false
							},
							text: `🎙️ ${targetName} accepted the invitation and joined ${seatLabel}!`,
							type: "system"
						}]);
					} else if (sig.status === "rejected" && sig.inviterId === effectiveUserId) showToast(`❌ ${targetName} declined your ${seatLabel} invitation`);
				} else if (ev.type === "room:signal" && ev.roomId === roomId && ev.signal?.type === "party_seat_emoji" && ev.senderId !== effectiveUserId) {
					const sig = ev.signal;
					const eventId = String(sig.eventId || `se_ws_${ev.senderId}_${Date.now()}`);
					const seatKey = String(sig.seatKey || "");
					const emoji = String(sig.emoji || "").slice(0, 8);
					if (seatKey && emoji && !seenSeatEmojiIdsRef.current.has(eventId)) {
						seenSeatEmojiIdsRef.current.add(eventId);
						const item = {
							eventId,
							seatKey,
							emoji,
							senderName: typeof sig.senderName === "string" ? sig.senderName : void 0,
							createdAtMs: Number(sig.createdAtMs || Date.now())
						};
						setActiveSeatEmojis((prev) => [...prev.slice(-17), item]);
						window.setTimeout(() => {
							setActiveSeatEmojis((prev) => prev.filter((e) => e.eventId !== eventId));
						}, 2200);
					}
				} else if (ev.type === "room:signal" && ev.roomId === roomId && ev.signal?.type === "party_background_sync" && ev.senderId !== effectiveUserId) {
					const sig = ev.signal;
					const sigUpdatedAtMs = Math.max(Date.now(), Number(sig.updatedAtMs || 0));
					lastBgSignalAtRef.current = sigUpdatedAtMs;
					let resolvedCustomBg;
					if (typeof sig.customBackgroundUrl === "string") {
						const url = sig.customBackgroundUrl.trim();
						resolvedCustomBg = url ? resolvePartyMediaUrl(url) : "";
						setCustomPartyBg(resolvedCustomBg || null);
					}
					let resolvedTheme;
					if (isValidPartyBackgroundTheme(sig.backgroundTheme)) {
						resolvedTheme = sig.backgroundTheme;
						setRoomBackground(resolvedTheme);
					}
					updateActivePartyRoomBackground(roomId, {
						...resolvedTheme ? { backgroundTheme: resolvedTheme } : {},
						...resolvedCustomBg !== void 0 ? { customBackgroundUrl: resolvedCustomBg } : {},
						backgroundUpdatedAtMs: sigUpdatedAtMs
					});
				} else if (ev.type === "room:signal" && ev.roomId === roomId && ev.signal?.type === "party_moderators_sync" && ev.senderId !== effectiveUserId) {
					if (Array.isArray(ev.signal.moderatorIds)) setModeratorIds(ev.signal.moderatorIds.filter((id) => typeof id === "string").slice(0, 10));
				} else if (ev.type === "room:access_denied" && ev.roomId === roomId) {
					if (activePartyRoom.host?.id !== effectiveUserId) {
						showToast("Password verification required to join this Private Room 🔒");
						const roomSnapshot = activePartyRoom;
						closePartyRoom(false);
						setPendingPrivateRoom(roomSnapshot);
					}
				}
			}
			if (latestViewerCount !== null) setWsPartyViewerCount(latestViewerCount);
			if (latestViewers !== null) {
				setWsPartyViewers(latestViewers);
				if (sawStateInit || !wsViewersSeededRef.current) {
					wsViewersSeededRef.current = true;
					latestViewers.forEach((v) => {
						if (v?.id) {
							activePresentUserIdsRef.current.add(v.id);
							if (v.joinSessionId) seenJoinSessionIdsRef.current.add(`js:${v.joinSessionId}`);
							seenPartyWelcomeIdsRef.current.add(v.id);
						}
					});
				}
			}
		});
		partyBackgroundLifecycle.activatePartyRoom({
			roomId,
			roomSessionId,
			roomTitle: activePartyRoom.title || "Alpha Mate Party Room",
			isHost: isUserHost,
			isSeated: isUserHost || userSeatIndexRef.current !== null,
			isMuted: isUserHost ? isHostMicMutedRef.current : isMicMutedRef.current,
			onForegroundResume: () => {
				if (cancelled) return;
				unlockAllRemoteAudioPlayback().catch(() => {});
				if (isSpeakerOnRef.current) partyRtcRouter.setSpeaker(true).catch(() => {});
				if (isUserHost) {
					realtimeSocket.announcePartyRoom({
						id: roomId,
						...roomSessionId ? { sessionId: roomSessionId } : {},
						...activePartyRoom.rtcEngine ? { rtcEngine: activePartyRoom.rtcEngine } : {},
						isActive: true,
						isHostPresent: true,
						hostLeftAtMs: null,
						autoCloseAtMs: null,
						activeViewers: Math.max(1, activeViewersRef.current),
						lastSeenAtMs: Date.now()
					});
					updatePartyRoomHeartbeat(roomId, Math.max(1, activeViewersRef.current)).catch(() => {});
				}
			}
		});
		const handleNetworkOnline = () => {
			if (cancelled) return;
			partyRtcRouter.handleForegroundResume(roomId, "Network restored");
			unlockAllRemoteAudioPlayback().catch(() => {});
		};
		window.addEventListener("online", handleNetworkOnline);
		return () => {
			cancelled = true;
			partyBackgroundLifecycle.deactivatePartyRoom(roomId);
			unsubWsPartyRoom();
			partyRoomDataService.leavePartyRoom(roomId);
			if (joinNotificationTimerRef.current) {
				clearTimeout(joinNotificationTimerRef.current);
				joinNotificationTimerRef.current = null;
			}
			window.removeEventListener("online", handleNetworkOnline);
			partyRtcRouter.stopPartyVoice(roomId).catch(() => {});
		};
	}, [activePartyRoom?.id, effectiveUserId]);
	(0, import_react.useEffect)(() => {
		const roomId = activePartyRoom?.id;
		if (!roomId) return;
		partyBackgroundLifecycle.updatePartyRoomMeta(roomId, {
			roomTitle: activePartyRoom.title || "Alpha Mate Party Room",
			isHost,
			isSeated: isHost || userSeatIndex !== null,
			isMuted: isHost ? isHostMicMuted : isMicMuted
		});
	}, [
		activePartyRoom?.id,
		activePartyRoom?.title,
		isHost,
		userSeatIndex,
		isHostMicMuted,
		isMicMuted
	]);
	const prevMinimizedRef = (0, import_react.useRef)(isPartyMinimized);
	(0, import_react.useEffect)(() => {
		const roomId = activePartyRoom?.id;
		const wasMinimized = prevMinimizedRef.current;
		prevMinimizedRef.current = isPartyMinimized;
		if (!roomId) return;
		if (wasMinimized && !isPartyMinimized) {
			partyRtcRouter.recoverConnectionIfNeeded(roomId, "Returned from Keep mode");
			partyRtcRouter.resumeAudioPlayback();
			unlockAllRemoteAudioPlayback().catch(() => {});
			if (isSpeakerOnRef.current) partyRtcRouter.setSpeaker(true).catch(() => {});
		}
	}, [
		isPartyMinimized,
		activePartyRoom?.id,
		unlockAllRemoteAudioPlayback
	]);
	(0, import_react.useEffect)(() => {
		const roomId = activePartyRoom?.id;
		if (!roomId) {
			setIsHostSpeaking(false);
			setIsSelfSpeaking(false);
			return;
		}
		const isUserHost = activePartyRoom.host?.id === effectiveUserId;
		const canSpeak = isUserHost || userSeatIndex !== null;
		const muted = isUserHost ? isHostMicMuted : isMicMuted;
		const modeKey = `${roomId}:${effectiveUserId}`;
		const prevMode = lastVoiceModeRef.current;
		const didRoleChange = prevMode !== null && prevMode.key === modeKey && prevMode.canSpeak !== canSpeak;
		if (prevMode !== null && prevMode.key === modeKey && prevMode.canSpeak === canSpeak && prevMode.muted !== muted) {
			lastVoiceModeRef.current = {
				key: modeKey,
				canSpeak,
				muted
			};
			partyRtcRouter.toggleMicrophone(canSpeak && !muted);
		} else if (didRoleChange) {
			lastVoiceModeRef.current = {
				key: modeKey,
				canSpeak,
				muted
			};
			partyRtcRouter.setPartySpeakingMode(roomId, effectiveUserId, canSpeak, muted, {
				userId: effectiveUserId,
				uniqueId: currentUser.uniqueId || effectiveUserId,
				displayName: currentUser.displayName,
				avatar: currentUser.avatar,
				level: currentUser.level,
				vipTier: currentUser.vipTier,
				countryFlag: currentUser.countryFlag,
				isHost: isUserHost
			}).catch((err) => {
				if (err?.code === "MIC_PERMISSION_REQUIRED" || err?.name === "NotAllowedError" || err?.name === "NotFoundError" || err?.name === "NotReadableError" || /microphone|permission|device/i.test(String(err?.message || ""))) {
					if (!isUserHost && userSeatIndex !== null) {
						setIsMicMuted(true);
						updatePartySeatMuteAtomic(roomId, userSeatIndex, effectiveUserId, true).catch(() => {});
						showToast("Microphone permission required — seated with mic muted 🔇");
					} else {
						setIsHostMicMuted(true);
						showToast("Please enable Microphone permission in Android Settings to speak 🔇");
					}
					return;
				}
				if (err?.code === "AGORA_NOT_CONFIGURED" || err?.status === 503) console.warn("[Party Voice] Mic publish/mode switch unavailable:", err?.message || err);
				else console.error("[Party Voice] Mic publish/mode switch failed:", err);
				const msg = err?.message || "Unable to switch Party microphone mode. Tap Retry.";
				setPartyVoiceError(msg);
				showToast(msg);
			});
		}
		if (!canSpeak || muted) {
			setIsHostSpeaking(false);
			setIsSelfSpeaking(false);
			if (lastSelfSpeakingSyncedRef.current) {
				lastSelfSpeakingSyncedRef.current = false;
				partyRtcRouter.updatePartySpeakingIndicator(roomId, false);
			}
		}
	}, [
		activePartyRoom?.id,
		effectiveUserId,
		isHost,
		userSeatIndex,
		isMicMuted,
		isHostMicMuted
	]);
	(0, import_react.useEffect)(() => {
		const roomId = activePartyRoom?.id;
		if (!roomId) return;
		partyRtcRouter.syncRoomParticipants(roomId, [
			...activePartyRoom.host?.id ? [{
				userId: activePartyRoom.host.id,
				uniqueId: activePartyRoom.host.uniqueId || activePartyRoom.host.id,
				displayName: activePartyRoom.host.displayName,
				avatar: activePartyRoom.host.avatar,
				level: activePartyRoom.host.level,
				vipTier: activePartyRoom.host.vipTier,
				countryFlag: activePartyRoom.host.countryFlag,
				isHost: true
			}] : [],
			...(activePartyRoom.seats || []).filter((seat) => seat?.user?.id).map((seat) => ({
				userId: seat.user.id,
				uniqueId: seat.user.uniqueId || seat.user.id,
				displayName: seat.user.displayName,
				avatar: seat.user.avatar,
				level: seat.user.level,
				vipTier: seat.user.vipTier,
				countryFlag: seat.user.countryFlag,
				isHost: false
			})),
			...(wsPartyViewers || []).map((v) => ({
				userId: v.id,
				uniqueId: v.uniqueId || v.id,
				displayName: v.displayName,
				avatar: v.avatar,
				level: v.level,
				vipTier: v.vipTier,
				countryFlag: v.countryFlag,
				isHost: Boolean(v.isHost)
			}))
		]);
	}, [
		activePartyRoom?.id,
		activePartyRoom?.host,
		activePartyRoom?.seats,
		wsPartyViewers
	]);
	(0, import_react.useEffect)(() => {
		if (!activePartyRoom?.id) setRemoteSpeakingPeerIds((prev) => prev.size === 0 ? prev : /* @__PURE__ */ new Set());
	}, [activePartyRoom?.id]);
	(0, import_react.useEffect)(() => {
		const roomId = activePartyRoom?.id;
		if (!roomId) {
			setRemotePartyStreams([]);
			return;
		}
		setRemotePartyStreams(partyRtcRouter.getActivePartyRemoteStreams(roomId));
		const handleRemotePartyStream = (event) => {
			const detail = event.detail;
			if (!detail || detail.roomId !== roomId || !detail.stream || !detail.peerId) return;
			setRemotePartyStreams((prev) => {
				const existing = prev.find((item) => item.peerId === detail.peerId);
				if (existing && existing.stream === detail.stream) return prev;
				return [...prev.filter((item) => item.peerId !== detail.peerId), {
					peerId: detail.peerId,
					stream: detail.stream
				}];
			});
		};
		const handleRemotePartyStreamRemoved = (event) => {
			const detail = event.detail;
			if (!detail || detail.roomId !== roomId || !detail.peerId) return;
			setRemotePartyStreams((prev) => prev.filter((item) => item.peerId !== detail.peerId));
			partyAudioElsRef.current.delete(detail.peerId);
		};
		window.addEventListener("alphamate-party-remote-stream", handleRemotePartyStream);
		window.addEventListener("alphamate-party-remote-stream-removed", handleRemotePartyStreamRemoved);
		return () => {
			window.removeEventListener("alphamate-party-remote-stream", handleRemotePartyStream);
			window.removeEventListener("alphamate-party-remote-stream-removed", handleRemotePartyStreamRemoved);
			partyAudioElsRef.current.clear();
		};
	}, [activePartyRoom?.id]);
	(0, import_react.useEffect)(() => {
		if (!activePartyRoom?.id || !partyAudioAutoplayBlocked) return;
		const handleGestureUnlock = () => {
			unlockAllRemoteAudioPlayback().catch(() => {});
		};
		window.addEventListener("pointerdown", handleGestureUnlock, { passive: true });
		window.addEventListener("touchstart", handleGestureUnlock, { passive: true });
		window.addEventListener("click", handleGestureUnlock, { passive: true });
		return () => {
			window.removeEventListener("pointerdown", handleGestureUnlock);
			window.removeEventListener("touchstart", handleGestureUnlock);
			window.removeEventListener("click", handleGestureUnlock);
		};
	}, [
		activePartyRoom?.id,
		partyAudioAutoplayBlocked,
		unlockAllRemoteAudioPlayback
	]);
	(0, import_react.useEffect)(() => {
		if (partyRefreshTick <= 0 || partyRefreshTick === lastHandledPartyRefreshTickRef.current) return;
		lastHandledPartyRefreshTickRef.current = partyRefreshTick;
		if (!activePartyRoom?.id) return;
		setPartyVoiceError(null);
		setPartyVoiceRetryToken((prev) => prev + 1);
		unlockAllRemoteAudioPlayback().catch(() => {});
		showToast("Party Room & audio refreshed");
	}, [
		partyRefreshTick,
		activePartyRoom?.id,
		unlockAllRemoteAudioPlayback
	]);
	const realViewersList = (0, import_react.useMemo)(() => {
		if (!activePartyRoom) return [];
		const byId = /* @__PURE__ */ new Map();
		const seenUniqueIds = /* @__PURE__ */ new Set();
		const addUniqueViewer = (u) => {
			if (!u.id || byId.has(u.id)) return;
			const normUnique = u.uniqueId && u.uniqueId !== u.id ? String(u.uniqueId).trim() : "";
			if (normUnique && seenUniqueIds.has(normUnique)) return;
			if (normUnique) seenUniqueIds.add(normUnique);
			byId.set(u.id, u);
		};
		if (voiceParticipantsLoadedRef.current) {
			activeVoiceParticipants.forEach((p) => {
				const isHostPeer = p.isHost || p.userId === activePartyRoom.host?.id;
				const baseHost = isHostPeer ? activePartyRoom.host : void 0;
				addUniqueViewer({
					id: p.userId,
					uniqueId: p.uniqueId || baseHost?.uniqueId || p.userId,
					username: (p.displayName || baseHost?.username || "user").replace(/\s+/g, ""),
					displayName: p.displayName || baseHost?.displayName || "Alpha User",
					avatar: safeImageSrc(p.avatar || baseHost?.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
					bio: baseHost?.bio || "Alpha Mate live party member",
					followersCount: baseHost?.followersCount || 0,
					followingCount: baseHost?.followingCount || 0,
					likesCount: baseHost?.likesCount || 0,
					level: Number(p.level ?? baseHost?.level ?? 0),
					xp: baseHost?.xp || 0,
					nextLevelXp: baseHost?.nextLevelXp || 5e4,
					vipTier: p.vipTier ?? baseHost?.vipTier ?? 0,
					countryFlag: p.countryFlag || baseHost?.countryFlag,
					coins: baseHost?.coins || 0,
					diamonds: baseHost?.diamonds || 0,
					isVerified: baseHost?.isVerified || false,
					isHost: isHostPeer
				});
			});
			wsPartyViewers.forEach((v) => {
				const isHostPeer = v.isHost || v.id === activePartyRoom.host?.id;
				const baseHost = isHostPeer ? activePartyRoom.host : void 0;
				addUniqueViewer({
					id: v.id,
					uniqueId: v.uniqueId || baseHost?.uniqueId || v.id,
					username: (v.displayName || baseHost?.username || "user").replace(/\s+/g, ""),
					displayName: v.displayName || baseHost?.displayName || "Alpha User",
					avatar: safeImageSrc(v.avatar || baseHost?.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
					bio: baseHost?.bio || "Alpha Mate live party member",
					followersCount: baseHost?.followersCount || 0,
					followingCount: baseHost?.followingCount || 0,
					likesCount: baseHost?.likesCount || 0,
					level: Number(v.level ?? baseHost?.level ?? 0),
					xp: baseHost?.xp || 0,
					nextLevelXp: baseHost?.nextLevelXp || 5e4,
					vipTier: v.vipTier ?? baseHost?.vipTier ?? 0,
					countryFlag: v.countryFlag || baseHost?.countryFlag,
					coins: baseHost?.coins || 0,
					diamonds: baseHost?.diamonds || 0,
					isVerified: baseHost?.isVerified || false,
					isHost: isHostPeer
				});
			});
			if (effectiveUserId) addUniqueViewer({
				...currentUser,
				id: effectiveUserId,
				isHost: effectiveUserId === activePartyRoom.host?.id
			});
		} else {
			wsPartyViewers.forEach((v) => {
				const isHostPeer = v.isHost || v.id === activePartyRoom.host?.id;
				addUniqueViewer({
					...currentUser,
					id: v.id,
					uniqueId: v.uniqueId || v.id,
					displayName: v.displayName || "Alpha User",
					avatar: safeImageSrc(v.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
					level: Number(v.level ?? 0),
					vipTier: Number(v.vipTier ?? 0),
					isHost: isHostPeer
				});
			});
			if (effectiveUserId) addUniqueViewer({
				...currentUser,
				id: effectiveUserId,
				isHost: effectiveUserId === activePartyRoom.host?.id
			});
		}
		return Array.from(byId.values());
	}, [
		activePartyRoom,
		activeVoiceParticipants,
		wsPartyViewers,
		effectiveUserId,
		currentUser
	]);
	(0, import_react.useEffect)(() => {
		if (!activePartyRoom?.id) {
			setActiveViewers(0);
			return;
		}
		const realCount = Math.max(realViewersList.length, wsPartyViewerCount);
		setActiveViewers(realCount);
		if (!isHost) return;
		const now = Date.now();
		if (lastSyncedViewerCountRef.current !== realCount && now - lastHostViewerPersistAtRef.current >= 4e3) {
			lastSyncedViewerCountRef.current = realCount;
			lastHostViewerPersistAtRef.current = now;
			updatePartyRoomFields(activePartyRoom.id, {
				activeViewers: realCount,
				isHostPresent: true,
				hostLeftAtMs: null,
				autoCloseAtMs: null,
				lastSeenAtMs: now
			}).catch(() => {});
			partyRoomDataService.enqueueRoomAnnounce({
				id: activePartyRoom.id,
				activeViewers: realCount,
				isHostPresent: true,
				hostLeftAtMs: null,
				autoCloseAtMs: null,
				lastSeenAtMs: now
			});
		}
	}, [
		activePartyRoom?.id,
		realViewersList.length,
		wsPartyViewerCount,
		isHost
	]);
	(0, import_react.useEffect)(() => {
		setPartyPictureInPictureEnabled(Boolean(activePartyRoom?.id));
		return () => {
			setPartyPictureInPictureEnabled(false);
		};
	}, [activePartyRoom?.id]);
	(0, import_react.useEffect)(() => {
		if (!activePartyRoom?.id) return;
		const currentRoomId = activePartyRoom.id;
		const roomSessionId = activePartyRoom.sessionId;
		partyMessagesHydratedRef.current = false;
		let unsubscribed = false;
		const unsubscribe = subscribeToPartyRoomMessages(currentRoomId, (messages) => {
			if (unsubscribed) return;
			const mapped = messages.filter((message) => message.type !== "gift").map((message, idx) => ({
				id: message.id,
				sender: {
					...message.sender,
					id: message.sender?.id || message.senderId
				},
				text: message.text,
				type: message.type,
				giftName: message.giftName,
				giftIcon: message.giftIcon,
				giftCoins: message.giftCoins,
				timestamp: message.createdAt?.toDate ? message.createdAt.toDate().toLocaleTimeString([], {
					hour: "2-digit",
					minute: "2-digit"
				}) : "Just now",
				createdAtMs: message.createdAt?.toMillis ? message.createdAt.toMillis() : partyJoinedAtRef.current + idx,
				replyTo: message.replyTo && message.replyTo.messageId ? message.replyTo : void 0
			}));
			setChatItems((prev) => {
				const localAi = prev.filter((item) => item.isAiBot);
				if (localAi.length === 0) return mapped;
				return [...mapped, ...localAi].sort((a, b) => (a.createdAtMs ?? 0) - (b.createdAtMs ?? 0)).slice(-150);
			});
			if (!partyMessagesHydratedRef.current) {
				partyMessagesHydratedRef.current = true;
				messages.forEach((message) => {
					if (message.type === "gift" && message.id) seenPartyGiftEventIdsRef.current.add(String(message.id));
				});
			} else messages.forEach((message) => {
				if (message.type !== "gift") return;
				const msgEventId = String(message.id || "").trim();
				if (!msgEventId || seenPartyGiftEventIdsRef.current.has(msgEventId)) return;
				const createdMs = message.createdAt?.toMillis ? message.createdAt.toMillis() : Date.now();
				if (createdMs < partyJoinedAtRef.current - 12e4) {
					seenPartyGiftEventIdsRef.current.add(msgEventId);
					return;
				}
				seenPartyGiftEventIdsRef.current.add(msgEventId);
				const resolvedGift = resolveGiftWithOfficialCatalog({
					id: message.giftId ? String(message.giftId) : void 0,
					name: message.giftName ? String(message.giftName) : void 0,
					icon: message.giftIcon ? String(message.giftIcon) : void 0,
					coins: Math.max(1, Number(message.giftCoins) || 100)
				}, publishedCatalogGiftsRef.current);
				enqueuePartyGiftAnimation({
					id: msgEventId,
					gift: resolvedGift,
					senderName: String(message.sender?.displayName || "Guest"),
					senderAvatar: message.sender?.avatar ? String(message.sender.avatar) : void 0,
					senderVipTier: Number(message.sender?.vipTier || 0),
					recipientName: String(message.recipientName || activePartyRoom.host?.displayName || "Host"),
					comboCount: 1,
					quantity: Math.max(1, Number(message.quantity || 1)),
					timestamp: createdMs,
					roomId: currentRoomId
				});
			});
			const giverMap = /* @__PURE__ */ new Map();
			messages.forEach((message) => {
				if (message.type !== "gift") return;
				const giftCoins = Math.max(0, Number(message.giftCoins) || 0);
				if (giftCoins <= 0) return;
				const sid = String(message.sender?.id || message.senderId || message.sender?.displayName || "").trim();
				if (!sid) return;
				const qty = Math.max(1, Number(message.quantity) || 1);
				const existing = giverMap.get(sid);
				if (existing) {
					existing.totalCoins += giftCoins;
					existing.giftCount = (existing.giftCount || 0) + qty;
					if (message.giftName) existing.lastGiftName = message.giftName;
					if (message.giftIcon) existing.lastGiftIcon = message.giftIcon;
				} else {
					const matchedSeatUser = activePartyRoom.seats?.find((s) => s.user?.id === sid)?.user;
					const resolvedUser = sid === currentUser.id || sid === auth.currentUser?.uid ? {
						...currentUser,
						id: sid
					} : sid === activePartyRoom.host?.id ? activePartyRoom.host : matchedSeatUser || {
						id: sid,
						uniqueId: sid,
						username: String(message.sender?.displayName || "user").replace(/\s+/g, "").toLowerCase() || "user",
						displayName: String(message.sender?.displayName || "Supporter"),
						avatar: safeImageSrc(message.sender?.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
						bio: "Alpha Mate Member",
						followersCount: 0,
						followingCount: 0,
						likesCount: 0,
						level: Number(message.sender?.level ?? 0),
						xp: 0,
						nextLevelXp: 5e4,
						vipTier: Number(message.sender?.vipTier ?? 0),
						coins: 0,
						diamonds: 0,
						isVerified: false,
						isHost: Boolean(message.sender?.isHost)
					};
					giverMap.set(sid, {
						user: resolvedUser,
						totalCoins: giftCoins,
						giftCount: qty,
						lastGiftName: message.giftName,
						lastGiftIcon: message.giftIcon
					});
				}
			});
			setPartyGivers(Array.from(giverMap.values()).sort((a, b) => b.totalCoins - a.totalCoins));
		}, (error) => {
			if (!unsubscribed) showToast(`Room chat connection error: ${error.message}`);
		}, roomSessionId);
		return () => {
			unsubscribed = true;
			unsubscribe();
		};
	}, [
		activePartyRoom?.id,
		activePartyRoom?.sessionId,
		partyRefreshTick
	]);
	(0, import_react.useEffect)(() => {
		const roomId = activePartyRoom?.id;
		const roomSessionId = activePartyRoom?.sessionId;
		if (!roomId) {
			setTotalHeartCount(0);
			return;
		}
		const offCount = subscribeToLiveHeartCount("party", roomId, setTotalHeartCount, (e) => console.warn("[Party hearts]", e), roomSessionId);
		const offEvents = subscribeToLiveHeartEvents("party", roomId, (event) => {
			if (event.senderId !== auth.currentUser?.uid) {
				spawnHeart();
				spawnHeart();
			}
		}, (e) => console.warn("[Party heart events]", e), roomSessionId);
		return () => {
			offCount();
			offEvents();
		};
	}, [
		activePartyRoom?.id,
		activePartyRoom?.sessionId,
		partyRefreshTick
	]);
	(0, import_react.useEffect)(() => {
		commentsEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [chatItems, chatTab]);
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
		unlockAllRemoteAudioPlayback().catch(() => {});
		partyMusicPlayer.unlock();
		const now = Date.now();
		if (now - lastTapRef.current < 320) {
			const clientX = "touches" in e && e.touches[0] ? e.touches[0].clientX : e.clientX;
			const clientY = "touches" in e && e.touches[0] ? e.touches[0].clientY : e.clientY;
			spawnHeart(clientX, clientY);
			spawnHeart(clientX ? clientX + 15 : void 0, clientY ? clientY - 15 : void 0);
			lastHeartSentAtRef.current = Date.now();
			if (activePartyRoom?.id) sendLiveHeart("party", activePartyRoom.id, activePartyRoom.sessionId).catch((err) => console.warn("[Party heart send]", err));
			lastTapRef.current = 0;
		} else lastTapRef.current = now;
	};
	const handleSendChat = (e) => {
		e.preventDefault();
		const rawText = applyChatAutoCorrect(inputChat, true).trim();
		if (!activePartyRoom || !rawText) return;
		const currentReply = replyTarget ? {
			messageId: replyTarget.messageId,
			senderId: replyTarget.senderId,
			senderName: replyTarget.senderName,
			text: replyTarget.text.slice(0, 240),
			type: replyTarget.type || "room"
		} : void 0;
		const isHost = activePartyRoom.host?.id === currentUser.id;
		const nowMs = Date.now();
		const msgId = `chat_${nowMs}_${Math.random().toString(36).slice(2, 7)}`;
		const newMsg = {
			id: msgId,
			sender: {
				id: auth.currentUser?.uid || currentUser.id,
				displayName: currentUser.displayName,
				avatar: currentUser.avatar,
				vipTier: currentUser.vipTier ?? 0,
				level: currentUser.level ?? 0,
				isHost
			},
			text: rawText,
			type: isHost ? "host" : "room",
			timestamp: "Just now",
			createdAtMs: nowMs,
			replyTo: currentReply
		};
		chatItems.slice(-10).map((item) => ({
			role: item.isAiBot ? "model" : "user",
			text: item.isAiBot ? item.text : `${item.sender.displayName}: ${item.text}`
		}));
		setChatItems((prev) => [...prev.slice(-149), newMsg]);
		setInputChat("");
		setReplyTarget(null);
		setShowChatEmojiPicker(false);
		sendPartyRoomMessage(activePartyRoom.id, {
			id: msgId,
			sender: {
				id: currentUser.id,
				displayName: currentUser.displayName,
				avatar: currentUser.avatar,
				vipTier: currentUser.vipTier,
				level: currentUser.level,
				isHost
			},
			text: newMsg.text,
			type: isHost ? "host" : "room",
			...currentReply ? { replyTo: currentReply } : {}
		}, activePartyRoom.sessionId).catch((error) => showToast(error instanceof Error ? error.message : "Message could not be sent."));
	};
	const handleSendSelectedGift = (options) => {
		if (!activePartyRoom?.id) return;
		if (!selectedGift) {
			showToast("No gifts are available right now.");
			return;
		}
		const giftCost = selectedGift.costInCoins ?? selectedGift.coins;
		const validSelectedTargets = seatedGiftRecipients.filter((r) => selectedGiftRecipientIds.includes(r.id));
		const targets = validSelectedTargets.length > 0 ? validSelectedTargets.map((r) => ({
			id: r.id,
			displayName: r.displayName
		})) : giftRecipientUser ? [{
			id: giftRecipientUser.id,
			displayName: giftRecipientUser.displayName
		}] : seatedGiftRecipients.length === 1 ? [{
			id: seatedGiftRecipients[0].id,
			displayName: seatedGiftRecipients[0].displayName
		}] : [];
		if (targets.length === 0) {
			showToast("Select at least one seated user to send a gift 🎁");
			return;
		}
		const totalRequiredCoins = giftCost * targets.length;
		if (coins < totalRequiredCoins) {
			showToast(targets.length > 1 ? `Insufficient coins! You need ${totalRequiredCoins.toLocaleString()} coins (${targets.length} × ${giftCost.toLocaleString()}) for ${selectedGift.name}. Recharge in Wallet 💰` : `Insufficient coins! You need ${totalRequiredCoins.toLocaleString()} coins for ${selectedGift.name}. Recharge in Wallet 💰`);
			return;
		}
		const comboNum = Math.max(1, Number(options?.comboCount || 1));
		const keepDrawerOpen = Boolean(options?.keepDrawerOpen);
		const succeededTargets = [];
		for (const target of targets) {
			if (!sendLiveGift(selectedGift, target.id, 1, target.displayName, {
				context: "party",
				roomId: activePartyRoom.id
			})) break;
			succeededTargets.push(target);
		}
		if (succeededTargets.length === 0) return;
		clearActiveGiftBanner();
		const totalChargedCoins = giftCost * succeededTargets.length;
		const recipientSummary = succeededTargets.length === 1 ? succeededTargets[0].displayName : succeededTargets.length === 2 ? `${succeededTargets[0].displayName} & ${succeededTargets[1].displayName}` : seatedGiftRecipients.length > 2 && succeededTargets.length === seatedGiftRecipients.length ? `All Seated (${succeededTargets.length})` : `${succeededTargets[0].displayName}, ${succeededTargets[1].displayName} +${succeededTargets.length - 2}`;
		const now = Date.now();
		const giftEventId = `gift_${now}_${Math.random().toString(36).slice(2, 7)}`;
		seenPartyGiftEventIdsRef.current.add(giftEventId);
		spawnHeart();
		const hydratedGiftToSend = resolveGiftWithOfficialCatalog({ gift: selectedGift }, publishedCatalogGiftsRef.current);
		partyRoomDataService.enqueueGiftSignal(activePartyRoom.id, {
			eventId: giftEventId,
			gift: hydratedGiftToSend,
			senderName: currentUser.displayName,
			senderAvatar: currentUser.avatar,
			senderVipTier: currentUser.vipTier ?? 0,
			recipientName: recipientSummary,
			comboCount: comboNum,
			quantity: succeededTargets.length,
			timestamp: now
		});
		enqueuePartyGiftAnimation({
			id: giftEventId,
			gift: hydratedGiftToSend,
			senderName: currentUser.displayName,
			senderAvatar: currentUser.avatar,
			senderVipTier: currentUser.vipTier ?? 0,
			recipientName: recipientSummary,
			comboCount: comboNum,
			quantity: succeededTargets.length,
			timestamp: now,
			roomId: activePartyRoom.id
		});
		const giftMsgId = giftEventId;
		const comboSuffix = comboNum > 1 ? ` (Combo x${comboNum})` : "";
		const giftSyncText = `sent ${succeededTargets.length > 1 ? `${succeededTargets.length}× ` : ""}${selectedGift.name} to ${recipientSummary}${comboSuffix}`;
		sendPartyRoomMessage(activePartyRoom.id, {
			id: giftMsgId,
			sender: {
				id: auth.currentUser?.uid || currentUser.id,
				displayName: currentUser.displayName,
				avatar: currentUser.avatar,
				vipTier: currentUser.vipTier ?? 0,
				level: currentUser.level ?? 0
			},
			text: giftSyncText,
			type: "gift",
			giftId: selectedGift.id,
			giftName: selectedGift.name,
			giftIcon: selectedGift.icon,
			giftCoins: totalChargedCoins,
			quantity: succeededTargets.length,
			recipientId: succeededTargets[0].id,
			recipientName: recipientSummary
		}, activePartyRoom.sessionId).catch(() => {});
		const recipientCoinDeltas = succeededTargets.filter((target) => Boolean(target?.id)).map((target) => ({
			userId: target.id,
			deltaCoins: giftCost
		}));
		if (recipientCoinDeltas.length > 0) {
			const optimisticTotals = { ...roomUserGiftCoins };
			for (const item of recipientCoinDeltas) {
				const base = Math.max(Number(optimisticTotals[item.userId]) || 0, Number(activePartyRoom.participantGiftCoins?.[item.userId]) || 0);
				optimisticTotals[item.userId] = base + item.deltaCoins;
			}
			mergeRoomUserGiftCoins(optimisticTotals);
			realtimeSocket.syncPartyGiftCoins(activePartyRoom.id, recipientCoinDeltas, optimisticTotals, activePartyRoom.sessionId);
			incrementPartyParticipantCoinsAtomic(activePartyRoom.id, recipientCoinDeltas).then((res) => {
				if (res?.success && res.participantGiftCoins) mergeRoomUserGiftCoins(res.participantGiftCoins);
			}).catch(() => {});
		}
		setPartyGivers((prev) => {
			const mySenderId = auth.currentUser?.uid || currentUser.id;
			const existingIdx = prev.findIndex((g) => g.user.id === mySenderId || g.user.id === currentUser.id);
			let updated;
			if (existingIdx !== -1) updated = prev.map((g, idx) => idx === existingIdx ? {
				...g,
				totalCoins: g.totalCoins + totalChargedCoins,
				giftCount: (g.giftCount || 0) + succeededTargets.length,
				lastGiftName: selectedGift.name,
				lastGiftIcon: selectedGift.icon
			} : g);
			else updated = [...prev, {
				user: {
					...currentUser,
					id: mySenderId
				},
				totalCoins: totalChargedCoins,
				giftCount: succeededTargets.length,
				lastGiftName: selectedGift.name,
				lastGiftIcon: selectedGift.icon
			}];
			return updated.sort((a, b) => b.totalCoins - a.totalCoins);
		});
		if (isRoomPKActive) setLeftRoomPKScore((prev) => prev + totalChargedCoins);
		if (!keepDrawerOpen) {
			setShowGiftDrawer(false);
			setGiftRecipientUser(null);
			showToast(succeededTargets.length > 1 ? `Sent ${selectedGift.name} to ${recipientSummary} (${totalChargedCoins.toLocaleString()} 💰)! 🎁` : `Sent ${selectedGift.name} to ${recipientSummary}! 🎁`);
		} else if (comboNum === 1 || comboNum % 5 === 0) showToast(`🔥 Combo x${comboNum} ${selectedGift.name} → ${recipientSummary}!`);
	};
	const handleSeatClick = async (seat) => {
		if (!activePartyRoom) return;
		const isVipSeat = seat.seatIndex === 100;
		if (seat.user === null) {
			if (isVipSeat) {
				if (isHost) setShowSeatActionModal(100);
				else showToast(seat.isLocked ? "VIP 1 is locked — only the Host can unlock & assign a VIP Guest 👑" : "Only the Host can assign a VIP Guest to VIP 1 👑");
				return;
			}
			if (seat.isLocked) {
				if (canModerate) setShowSeatActionModal(seat.seatIndex);
				else showToast("This seat is locked by the Host 🔒");
				return;
			}
			if (kickedUserIds.includes(effectiveUserId) || blockedUserIds.includes(effectiveUserId)) {
				showToast("You cannot take a seat in this room! 🚫");
				return;
			}
			if (canModerate) {
				setShowSeatActionModal(seat.seatIndex);
				return;
			}
			audioManager.unlock();
			const res = await toggleSeat(seat.seatIndex);
			if (res.success) {
				triggerSeatPopInEffect(seat.seatIndex, effectiveUserId, .78);
				showToast(`Joined Seat ${seat.seatIndex + 1} (Mic Muted 🔇)`);
			} else if (res.reason === "IN_PROGRESS") return;
			else if (res.reason === "SEAT_LOCKED") showToast("This seat is locked by the Host 🔒");
			else if (res.reason === "SEAT_OCCUPIED") showToast("That seat was just taken by someone else.");
			else if (res.reason === "USER_RESTRICTED") showToast("You are restricted from taking a seat here. 🚫");
			else if (res.reason === "ROOM_CLOSED" || res.reason === "ROOM_NOT_FOUND") showToast("This Party Room is no longer active.");
			else if (res.reason === "SEAT_BUSY_RETRY") showToast("Room is busy — please tap the seat again.");
			else if (res.reason === "AUTH_REQUIRED") showToast("Please sign in to take a seat.");
			else showToast("Unable to join seat right now. Please tap again.");
			return;
		}
		if (seat.user.id === effectiveUserId || seat.user.id === currentUser.id) {
			setShowSeatActionModal(seat.seatIndex);
			return;
		}
		setSelectedUserForActionSheet(seat.user);
		setSelectedUserSeatIndex(seat.seatIndex);
		setShowUserActionSheet(true);
	};
	(0, import_react.useMemo)(() => {
		const nonGiftItems = chatItems.filter((c) => c.type !== "gift");
		if (chatTab === "ALL") return nonGiftItems;
		if (chatTab === "ROOM") return nonGiftItems.filter((c) => c.type === "room");
		if (chatTab === "HOST") return nonGiftItems.filter((c) => c.type === "host");
		if (chatTab === "SYSTEM") return nonGiftItems.filter((c) => c.type === "system");
		return nonGiftItems;
	}, [chatItems, chatTab]);
	const filteredRooms = (0, import_react.useMemo)(() => {
		let list = [...partyRooms];
		if (activeCategory === "Global") return list.filter((r) => r.country === "Global" || !r.country);
		if (activeCategory === "Pakistan") return list.filter((r) => r.country === "Pakistan");
		if (activeCategory === "UAE") return list.filter((r) => r.country === "UAE");
		if (activeCategory === "Saudi Arabia") return list.filter((r) => r.country === "Saudi Arabia");
		return list.sort((a, b) => {
			const scoreA = (a.totalGiftCoins || 0) * 1.5 + (a.activeViewers || 0) * 50;
			return (b.totalGiftCoins || 0) * 1.5 + (b.activeViewers || 0) * 50 - scoreA;
		});
	}, [partyRooms, activeCategory]);
	if (activePartyRoom && !forceDiscoveryView) {
		const effectiveRoomMusicPlaying = Boolean(isMusicPlaying && activeMusicTrack);
		const currentMusicTitle = activeMusicTrack?.title || activePartyRoom.nowPlaying || "Party Music";
		const remoteHostPresence = voiceParticipantsById.get(activePartyRoom.host.id);
		const isHostSeatedOnThrone = isHost || activePartyRoom.isHostPresent !== false && (wsPartyViewers.some((v) => v.id === activePartyRoom.host.id) || activePartyRoom.isHostPresent === true);
		const effectiveHostMicMuted = isHost ? isHostMicMuted : Boolean(remoteHostPresence ? remoteHostPresence.isMuted : false);
		const effectiveHostSpeaking = isHostSeatedOnThrone && !effectiveHostMicMuted && (isHost ? isHostSpeaking : Boolean(remoteHostPresence?.isSpeaking || remoteSpeakingPeerIds.has(activePartyRoom.host.id)));
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: partyRoomRootRef,
			onDoubleClick: (e) => {
				spawnHeart(e.clientX, e.clientY);
				spawnHeart(e.clientX + 10, e.clientY - 20);
				if (Date.now() - lastHeartSentAtRef.current > 180) {
					lastHeartSentAtRef.current = Date.now();
					if (activePartyRoom?.id) sendLiveHeart("party", activePartyRoom.id, activePartyRoom.sessionId).catch((err) => console.warn("[Party heart send]", err));
				}
			},
			onTouchStart: handleScreenTouchOrClick,
			className: "relative w-full h-full bg-[#080313] text-white flex flex-col overflow-hidden select-none z-40",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PullToRefresh, {
					scrollContainerRef: partyRoomRootRef,
					label: "Refreshing Party Room...",
					onRefresh: () => refreshScope("party_room")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed left-0 bottom-0 w-2 h-2 opacity-0 pointer-events-none overflow-hidden",
					children: remotePartyStreams.filter(({ peerId }) => peerId !== effectiveUserId && peerId !== auth.currentUser?.uid).map(({ peerId, stream }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyRemoteAudioPlayer, {
						peerId,
						stream,
						isSpeakerOn,
						onRegisterAudioEl: registerPartyAudioEl,
						onAutoplayStateChange: handleAutoplayStateChange
					}, peerId))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyRoomAtmosphere, {
					isMusicPlaying: effectiveRoomMusicPlaying,
					theme: roomBackground,
					customBackgroundUrl: customPartyBg,
					hostAvatar: getHdImageUrl(activePartyRoom.coverImageUrl || activePartyRoom.host.avatar)
				}),
				activePartyGiftAnimations.filter((ev) => ev.roomId === activePartyRoom.id).map((giftEv, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftAnimationOverlay, {
					layer: "background",
					slotIndex: idx,
					preserveVoiceAudio: true,
					roomSpeakerMuted: !isSpeakerOn,
					currentEvent: giftEv,
					onComplete: handlePartyGiftOverlayComplete,
					onDurationDetected: handlePartyGiftDurationDetected,
					onProgress: handlePartyGiftPlaybackProgress
				}, `party_bg_${giftEv.id}`)),
				toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#180E2C]/95 border border-[#A855F7]/40 text-white text-xs font-bold shadow-2xl backdrop-blur-md flex items-center gap-2 animate-bounce pointer-events-none max-w-[calc(100%-2rem)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: toastMessage })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute right-5 bottom-44 z-20 pointer-events-none w-20 h-48 flex flex-col items-center justify-end",
					children: hearts.map((heart) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute animate-float-heart",
						style: {
							transform: `translateX(${heart.x}px)`,
							color: heart.color
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-7 h-7 fill-current drop-shadow-[0_0_8px_currentColor]" })
					}, heart.id))
				}),
				activePartyGiftAnimations.filter((ev) => ev.roomId === activePartyRoom.id).map((giftEv, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftAnimationOverlay, {
					layer: "foreground",
					slotIndex: idx,
					preserveVoiceAudio: true,
					roomSpeakerMuted: !isSpeakerOn,
					currentEvent: giftEv,
					onComplete: handlePartyGiftOverlayComplete,
					onDurationDetected: handlePartyGiftDurationDetected,
					onProgress: handlePartyGiftPlaybackProgress
				}, `party_fg_${giftEv.id}`)),
				(() => {
					const liveBoxesCount = partyGiftBoxes.filter((b) => b.status === "active" && b.remainingCoins > 0 && b.expiresAtMs > Date.now()).length;
					const roomDisplayId = activePartyRoom.host.uniqueId || activePartyRoom.id.replace(/^party_host_/, "").slice(0, 8).toUpperCase();
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-[45] pt-2 px-3 pb-1 flex flex-col gap-1.5 bg-transparent shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-2xl bg-black/40 backdrop-blur-md border border-white/15 min-w-0 max-w-[60%] shadow-md",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: getHdImageUrl(activePartyRoom.coverImageUrl || activePartyRoom.host.avatar, DEFAULT_AVATAR_URL),
									alt: "Room cover",
									referrerPolicy: "no-referrer",
									onClick: () => {
										setSelectedUserForActionSheet(activePartyRoom.host);
										setSelectedUserSeatIndex(null);
										setShowUserActionSheet(true);
									},
									className: "w-9 h-9 rounded-xl object-cover border border-white/25 shrink-0 cursor-pointer"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-[12.5px] font-black text-white truncate leading-tight tracking-wide",
												children: liveRoomTitleOverride || activePartyRoom.title || resolveSeatDisplayName(activePartyRoom.host, "Party Room")
											}),
											hasRoomManagementPower && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setEditRoomTitleInput(liveRoomTitleOverride || activePartyRoom.title || "");
													setShowEditRoomTitleModal(true);
												},
												className: "w-5 h-5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white/90 shrink-0 cursor-pointer transition-colors",
												title: "Edit Room Name",
												"aria-label": "Edit Room Name",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-2.5 h-2.5" })
											}),
											!isHost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: async () => {
													const nextFollow = await toggleFollowUser(activePartyRoom.host);
													showToast(nextFollow && isHostFollowingMe ? "You & Host are now Friends! 🤝💜" : nextFollow ? "Following Host! 💜" : "Unfollowed Host");
												},
												className: `px-1.5 py-0.5 rounded-full text-[8.5px] font-bold transition-all cursor-pointer shrink-0 ${isFollowingHost ? isHostFollowingMe ? "bg-emerald-500/25 text-emerald-200 border border-emerald-400/40" : "bg-white/15 text-white/90 border border-white/20" : "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white"}`,
												children: isFollowingHost ? isHostFollowingMe ? "Friends" : "✓" : "+"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-0.5 flex items-center gap-1 text-[10px] text-zinc-300/90 tabular-nums min-w-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "truncate",
											children: ["ID:", roomDisplayId]
										})
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setShowViewersModal(true),
										className: "h-8 pl-1 pr-2.5 rounded-full bg-black/40 backdrop-blur-md border border-white/15 hover:bg-black/60 flex items-center gap-1.5 text-white cursor-pointer transition-colors",
										title: "View Live Audience",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: safeImageSrc(activePartyRoom.host.avatar, DEFAULT_AVATAR_URL),
											alt: activePartyRoom.host.displayName,
											referrerPolicy: "no-referrer",
											className: "w-6 h-6 rounded-full object-cover border border-amber-300/60"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-extrabold tabular-nums",
											children: activeViewers.toLocaleString()
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowShareModal(true),
										className: "w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/15 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer active:scale-90 transition-all",
										title: "Share Party Room",
										"aria-label": "Share Party Room",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-3.5 h-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setIsPartyMinimized(true);
											setActiveTab("party");
											setCurrentScreen("party");
											showToast("Party Room kept live in mini mode • BROAD section open 🎙️");
										},
										className: "h-8 px-2.5 rounded-full bg-purple-600/55 backdrop-blur-md border border-purple-300/40 hover:bg-purple-500/70 flex items-center gap-1 text-white cursor-pointer active:scale-95 transition-all shadow-md",
										title: "Keep Party Room running in background & open BROAD section",
										"aria-label": "Keep Party Room",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-black tracking-wide uppercase",
											children: "KEEP"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleExitClick,
										className: "w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/15 hover:bg-rose-500/35 flex items-center justify-center text-white cursor-pointer active:scale-90 transition-all",
										title: "Exit Party Room",
										"aria-label": "Exit Party Room",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, { className: "w-3.5 h-3.5" })
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openLeaderboard("hourly"),
									className: "h-6 px-2.5 rounded-full bg-black/38 backdrop-blur-md border border-white/12 hover:bg-black/55 flex items-center gap-1.5 text-white cursor-pointer transition-colors",
									title: "Global Ranking",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] leading-none",
										children: "🪙"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-extrabold text-amber-200 tabular-nums",
										children: (activePartyRoom.totalGiftCoins || 0).toLocaleString()
									})]
								}), liveBoxesCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowGiftBoxModal(true),
									className: "h-6 px-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-black text-[9.5px] font-black animate-pulse cursor-pointer flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"BOX (",
										liveBoxesCount,
										")"
									] })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openLeaderboard("hourly"),
								className: "h-6 px-2.5 rounded-full bg-black/38 backdrop-blur-md border border-white/12 hover:bg-black/55 flex items-center gap-1 text-[11px] font-bold text-white cursor-pointer transition-colors",
								title: "Global Top 100 Ranking",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-3 h-3 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Top 100" })]
							})]
						})]
					});
				})(),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative z-[42] h-0 overflow-visible pointer-events-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipEntryBannerOverlay, {
						currentEvent: activeVipEntry && activeVipEntry.roomId === activePartyRoom.id ? activeVipEntry : null,
						onComplete: handleVipEntryComplete
					})
				}),
				isOwnerAway && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative z-30 px-3 pt-1 flex justify-center pointer-events-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `px-3 py-1 rounded-full backdrop-blur-md border text-[10px] font-bold flex items-center gap-1.5 shadow-md ${isActingHost ? "bg-amber-500/20 border-amber-400/50 text-amber-200" : "bg-black/55 border-purple-400/35 text-purple-200"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3 h-3 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate max-w-[260px]",
							children: isActingHost ? "You are Acting Owner • Managing room while Host is away" : actingHostName ? `Host away • ${actingHostName} managing room` : "Host temporarily away • Room remains live"
						})]
					})
				}),
				(partyAudioAutoplayBlocked || musicAutoplayBlocked && effectiveRoomMusicPlaying) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative z-30 px-3 py-1.5 flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => {
							setIsSpeakerOn(true);
							isSpeakerOnRef.current = true;
							partyMusicPlayer.setSpeakerOn(true);
							partyMusicPlayer.unlock();
							unlockAllRemoteAudioPlayback();
						},
						className: "px-4 py-1.5 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-[11px] font-black shadow-lg border border-white/25 cursor-pointer flex items-center gap-1.5 animate-pulse",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: partyAudioAutoplayBlocked ? "Tap to Unmute Room Audio" : "Tap to Hear Room Music 🎵" })]
					})
				}),
				partyVoiceReconnecting && !partyVoiceError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative z-30 mt-0.5 flex justify-center pointer-events-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-3 py-0.5 rounded-full bg-amber-950/85 border border-amber-500/35 text-amber-200 text-[10px] font-semibold flex items-center gap-1.5 shadow",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: partyVoiceReconnecting })]
					})
				}),
				partyVoiceError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-30 mx-3 mt-1 px-3 py-1.5 rounded-xl bg-rose-950/90 border border-rose-500/40 text-rose-200 text-[10px] flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "leading-snug break-words",
						children: partyVoiceError
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setPartyVoiceError(null),
						className: "text-rose-300 hover:text-white font-bold cursor-pointer shrink-0",
						children: "Dismiss"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 flex-1 min-h-0 flex flex-col w-full overflow-hidden",
					children: [isRoomPKActive && activePKChallenger ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "shrink-0 w-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoomPKSplitStage, {
							myRoom: activePartyRoom,
							opponentRoom: activePKChallenger,
							mySeats: activeGuestSeats,
							myPartyLevel: partyLevel,
							myRoomScore: leftRoomPKScore,
							opponentRoomScore: rightRoomPKScore,
							timeLeft: roomPKTimeLeft,
							isHost,
							isHostSpeaking: effectiveHostSpeaking,
							onEndPK: () => {
								setIsRoomPKActive(false);
								setShowRoomPKVictoryModal(true);
							},
							onHostMicToggle: () => {
								if (isHost) {
									const nextState = !isHostMicMuted;
									setIsHostMicMuted(nextState);
									partyRtcRouter.toggleMicrophone(!nextState);
									showToast(nextState ? "Host Mic Muted 🔇" : "Host Mic Live 🎙️");
								}
							},
							isHostMicMuted: effectiveHostMicMuted,
							onSeatClick: handleSeatClick
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						ref: partyStageRef,
						className: `relative z-10 w-full shrink-0 flex flex-col items-center px-2.5 pt-2.5 pb-0.5 overflow-y-auto scrollbar-none transition-[max-height] duration-300 ${partyLevel === 4 ? "max-h-[58%]" : partyLevel === 3 ? "max-h-[54%]" : "max-h-[48%]"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-center gap-7 sm:gap-10 w-full max-w-sm mx-auto shrink-0 pt-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col items-center shrink-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [
												isHostSeatedOnThrone ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative cursor-pointer group",
													onClick: () => {
														if (isHost) {
															const nextState = !isHostMicMuted;
															setIsHostMicMuted(nextState);
															partyRtcRouter.toggleMicrophone(!nextState);
															showToast(nextState ? "Host Mic Muted 🔇" : "Host Mic Live 🎙️");
														} else {
															setSelectedUserForActionSheet(activePartyRoom.host);
															setSelectedUserSeatIndex(null);
															setShowUserActionSheet(true);
														}
													},
													children: [effectiveHostSpeaking && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-2 rounded-full border-2 border-[#EC4899]/75 animate-ping opacity-75 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-3 rounded-full border border-[#A855F7]/45 animate-pulse pointer-events-none" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatedSeatThemeFrame, {
														theme: seatTheme,
														role: "host",
														compact: partyLevel === 4,
														vipTier: resolveSeatVipTier(activePartyRoom.host),
														sizeClass: partyLevel === 4 ? "w-[50px] h-[50px] sm:w-[56px] sm:h-[56px]" : "w-[58px] h-[58px] sm:w-[64px] sm:h-[64px]",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "w-full h-full rounded-full overflow-hidden bg-[#120826] transition-transform group-hover:scale-[1.03]",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																src: resolveStableUserAvatar(activePartyRoom.host.id, activePartyRoom.host.avatar),
																alt: activePartyRoom.host.displayName,
																referrerPolicy: "no-referrer",
																loading: "eager",
																decoding: "async",
																onError: handleAvatarImgError(activePartyRoom.host.id),
																className: "w-full h-full object-cover"
															})
														})
													})]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatedSeatThemeFrame, {
													theme: seatTheme,
													role: "host",
													compact: partyLevel === 4,
													sizeClass: partyLevel === 4 ? "w-[50px] h-[50px] sm:w-[56px] sm:h-[56px]" : "w-[58px] h-[58px] sm:w-[64px] sm:h-[64px]",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "relative w-full h-full rounded-full overflow-hidden",
														title: "Host Seat Empty — Host is currently away",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatedEmptySeatSofa, {
															theme: seatTheme,
															isVip: true,
															compact: partyLevel === 4
														})
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: (e) => {
														e.stopPropagation();
														if (isHost) {
															const nextState = !isHostMicMuted;
															setIsHostMicMuted(nextState);
															partyRtcRouter.toggleMicrophone(!nextState);
															showToast(nextState ? "Host Mic Muted 🔇" : "Host Mic Live 🎙️");
														}
													},
													className: `absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center border border-white/40 shadow-md z-30 ${isHost ? "cursor-pointer" : "cursor-default"} ${effectiveHostMicMuted ? "bg-rose-600 text-white" : "bg-emerald-500 text-black"}`,
													title: effectiveHostMicMuted ? "Host Mic Muted" : "Host Mic On",
													"aria-label": effectiveHostMicMuted ? "Host Mic Muted" : "Host Mic On",
													children: effectiveHostMicMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-2.5 h-2.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-2.5 h-2.5" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SeatEmojiFloater, { emojis: activeSeatEmojis.filter((e) => e.seatKey === "host") }),
												isHost && isHostSeatedOnThrone && broadAdminConfig.allowSeatEmojis !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: (e) => {
														e.stopPropagation();
														setSeatEmojiPickerTarget({
															seatKey: "host",
															label: "Host Seat"
														});
													},
													className: "absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-500/90 hover:bg-amber-400 text-black border border-white/60 shadow-md flex items-center justify-center z-30 active:scale-90 transition-transform",
													title: "Send Seat Emoji",
													"aria-label": "Send Host Seat Emoji",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smile, { className: "w-3 h-3" })
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `${isHostSeatedOnThrone && resolveSeatVipTier(activePartyRoom.host) > 0 ? "mt-2" : "mt-1"} text-[10px] font-bold text-white/95 truncate max-w-[76px] drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]`,
											children: isHostSeatedOnThrone ? resolveSeatDisplayName(activePartyRoom.host, "Host") : "Host"
										}),
										isHostSeatedOnThrone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-0.5 flex items-center gap-0.5 px-1.5 py-0 rounded-full bg-black/50 border border-amber-400/25 text-amber-300 text-[8px] font-bold leading-tight tabular-nums",
											title: "Host session gift coins",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🎁" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatSeatGiftCoins(getUserSessionGiftCoins(activePartyRoom.host.id)) })]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => handleSeatClick(vipGuestSeat),
									className: "flex flex-col items-center shrink-0 cursor-pointer group transition-transform active:scale-95",
									title: vipGuestSeat.user ? `VIP 1 • ${vipGuestSeat.user.displayName}` : vipGuestSeat.isLocked ? "VIP 1 (Locked — Host only can unlock & assign)" : "VIP 1 (Unlocked — Host can assign a VIP Guest)",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [
												vipGuestSeat.user && vipGuestSeat.isSpeaking && !vipGuestSeat.isMuted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-2 rounded-full border-2 border-amber-400/80 animate-ping opacity-75 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-3 rounded-full border border-[#A855F7]/50 animate-pulse pointer-events-none" })] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatedSeatThemeFrame, {
													theme: seatTheme,
													role: "vip",
													compact: partyLevel === 4,
													vipTier: vipGuestSeat.user ? resolveSeatVipTier(vipGuestSeat.user) : 0,
													sizeClass: partyLevel === 4 ? "w-[50px] h-[50px] sm:w-[56px] sm:h-[56px]" : "w-[58px] h-[58px] sm:w-[64px] sm:h-[64px]",
													children: vipGuestSeat.user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-full h-full rounded-full overflow-hidden bg-[#120826] transition-transform group-hover:scale-[1.03]",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
															src: resolveStableUserAvatar(vipGuestSeat.user.id, vipGuestSeat.user.avatar),
															alt: vipGuestSeat.user.displayName,
															referrerPolicy: "no-referrer",
															loading: "eager",
															decoding: "async",
															onError: handleAvatarImgError(vipGuestSeat.user.id),
															className: "w-full h-full object-cover"
														})
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatedEmptySeatSofa, {
														theme: seatTheme,
														isLocked: vipGuestSeat.isLocked,
														isVip: true,
														compact: partyLevel === 4
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SeatEmojiFloater, { emojis: activeSeatEmojis.filter((e) => e.seatKey === "vip") }),
												vipGuestSeat.user && vipGuestSeat.user.id === effectiveUserId && broadAdminConfig.allowSeatEmojis !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: (e) => {
														e.stopPropagation();
														setSeatEmojiPickerTarget({
															seatKey: "vip",
															label: "VIP 1 Seat"
														});
													},
													className: "absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-500/90 hover:bg-amber-400 text-black border border-white/60 shadow-md flex items-center justify-center z-30 active:scale-90 transition-transform",
													title: "Send Seat Emoji",
													"aria-label": "Send VIP Seat Emoji",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smile, { className: "w-3 h-3" })
												}),
												vipGuestSeat.user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: `absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center border border-white/30 shadow-md z-30 ${vipGuestSeat.isMuted ? vipGuestSeat.isHostMuted ? "bg-rose-700 text-white ring-1 ring-amber-400" : "bg-rose-600 text-white" : "bg-emerald-500 text-black"}`,
													children: vipGuestSeat.isHostMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5 text-amber-300" }) : vipGuestSeat.isMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-2.5 h-2.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-2.5 h-2.5" })
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `${vipGuestSeat.user && resolveSeatVipTier(vipGuestSeat.user) > 0 ? "mt-2" : "mt-1"} text-[10px] font-bold text-amber-200/95 tracking-wide truncate max-w-[76px] drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]`,
											children: vipGuestSeat.user ? resolveSeatDisplayName(vipGuestSeat.user, "VIP 1") : "VIP 1"
										}),
										vipGuestSeat.user && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-0.5 flex items-center gap-0.5 px-1.5 py-0 rounded-full bg-black/50 border border-amber-400/25 text-amber-300 text-[8px] font-bold leading-tight tabular-nums",
											title: "VIP session gift coins",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🎁" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatSeatGiftCoins(getUserSessionGiftCoins(vipGuestSeat.user.id)) })]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyAudioVisualizer, {
								roomId: activePartyRoom.id,
								theme: seatTheme,
								isSpeakerOn,
								isMusicPlaying: effectiveRoomMusicPlaying,
								remoteStreams: remotePartyStreams,
								stageContainerRef: partyStageRef,
								compact: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-full mt-1.5 shrink-0",
								children: [
									partyLevel === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-4 gap-x-2.5 gap-y-2 max-w-sm mx-auto w-full px-1",
										children: activeGuestSeats.map((seat) => renderGuestSeat(seat, "lg"))
									}),
									partyLevel === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-4 gap-x-2.5 gap-y-2 max-w-sm mx-auto w-full px-1",
										children: activeGuestSeats.map((seat) => renderGuestSeat(seat, "md"))
									}),
									partyLevel === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-4 gap-x-2 gap-y-1.5 max-w-sm mx-auto w-full px-1",
										children: activeGuestSeats.map((seat) => renderGuestSeat(seat, "sm"))
									}),
									partyLevel === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-4 gap-x-2 gap-y-1 max-w-sm mx-auto w-full px-1",
										children: activeGuestSeats.map((seat) => renderGuestSeat(seat, "xs"))
									})
								]
							}),
							isRoomFull && nextTargetTier && canModerate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1.5 px-2.5 py-1 rounded-xl bg-black/55 border border-white/20 backdrop-blur-md flex items-center justify-between gap-2 max-w-xs mx-auto w-full shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] font-black text-white truncate",
										children: [
											"All ",
											maxGuestSeats,
											" Seats Full"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[8.5px] text-zinc-300 truncate",
										children: canHostUpgrade ? `Expand to ${nextTargetTier.name}` : `Req Lv.${nextTargetTier.requiredLevel}`
									})]
								}), canHostUpgrade && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleConvertRoomLevel(nextTargetTier.level),
									className: "px-2.5 py-1 rounded-lg bg-white text-black text-[9.5px] font-black hover:bg-zinc-200 active:scale-95 transition-all shrink-0 cursor-pointer flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-2.5 h-2.5 text-amber-500 fill-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Expand" })]
								})]
							})
						]
					}), (() => {
						const occupiedStageSpeakers = (isHostSeatedOnThrone ? 1 : 0) + activeGuestSeats.filter((s) => Boolean(s.user)).length + (vipGuestSeat?.user ? 1 : 0);
						const isMicLive = canUseSpeakerMic && (isHost ? !isHostMicMuted : !isMicMuted);
						const filteredChatItems = chatItems.filter((item) => {
							if (item.type === "gift") return false;
							if (chatFilter === "chat") return item.type === "room" || item.type === "host" || item.isAiBot;
							return true;
						});
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-40 flex-1 min-h-0 flex flex-col justify-end w-full",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute right-2.5 bottom-[72px] z-30 flex flex-col items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyMusicVinylWidget, {
											isPlaying: effectiveRoomMusicPlaying,
											trackTitle: currentMusicTitle,
											canModerate,
											onOpenMusicModal: () => {
												partyMusicPlayer.unlock();
												setShowMusicModal(true);
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setShowLudoModal(true),
											className: "w-10 h-10 rounded-2xl bg-black/40 backdrop-blur-md border border-white/15 hover:bg-white/15 flex items-center justify-center text-white shadow-lg active:scale-90 transition-all cursor-pointer",
											title: "Play Party Ludo",
											"aria-label": "Play Party Ludo",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gamepad2, { className: "w-5 h-5 text-emerald-300" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => openLeaderboard("hourly"),
											className: "px-2 py-0.5 rounded-full bg-black/45 backdrop-blur-md border border-amber-300/35 text-[9.5px] font-black text-amber-200 tabular-nums cursor-pointer",
											title: "Global Top 100 Ranking",
											children: ["Lv.", currentUser.level ?? 0]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 min-h-0 flex flex-col justify-end px-3 pt-1 pb-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 mb-1.5 pr-[60px] shrink-0",
											children: [
												[{
													id: "all",
													label: "All"
												}, {
													id: "chat",
													label: "Chat"
												}].map((tab) => {
													const active = chatFilter === tab.id;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															setChatFilter(tab.id);
															if (chatCollapsed) setChatCollapsed(false);
														},
														className: `h-7 px-3 rounded-xl text-[11px] font-bold backdrop-blur-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${active ? "bg-black/45 border-emerald-400/80 text-emerald-200" : "bg-black/35 border-white/12 text-zinc-200 hover:bg-black/50"}`,
														children: tab.label
													}, tab.id);
												}),
												canModerate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: handleClearChat,
													className: "w-7 h-7 rounded-xl bg-black/38 backdrop-blur-md border border-white/12 hover:bg-rose-500/30 hover:border-rose-400/50 flex items-center justify-center text-zinc-200 hover:text-white transition-colors cursor-pointer shrink-0",
													title: "Clear Comment History for Everyone",
													"aria-label": "Clear Comment History",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setChatCollapsed((v) => !v),
													className: "w-7 h-7 rounded-xl bg-black/38 backdrop-blur-md border border-white/12 hover:bg-black/55 flex items-center justify-center text-zinc-200 transition-colors cursor-pointer shrink-0",
													title: chatCollapsed ? "Show Comments" : "Minimize Comments",
													"aria-label": chatCollapsed ? "Show Comments" : "Minimize Comments",
													children: chatCollapsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3.5 h-3.5" })
												})
											]
										}),
										joinNotification && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mb-1 inline-flex items-center gap-1.5 w-fit max-w-[78%] px-2.5 py-1 rounded-xl bg-black/45 border border-emerald-400/35 text-emerald-100 text-[10.5px] font-semibold backdrop-blur-md animate-fadeIn pointer-events-none shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "truncate",
												children: [
													"👋 ",
													joinNotification.name,
													" entered the room"
												]
											})
										}, joinNotification.id),
										!chatCollapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 min-h-[60px] overflow-y-auto space-y-1.5 scrollbar-none pr-[60px] mb-1 [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_100%)]",
											children: [
												chatFilter === "all" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "px-3 py-2 rounded-2xl bg-black/38 backdrop-blur-[2px] border border-white/10 text-[11px] leading-snug text-emerald-300/95 max-w-full",
													children: "Welcome to Alpha Mate Party. Please be respectful, polite, and create a great live voice community."
												}),
												filteredChatItems.map((item) => {
													const canSwipeReply = !item.isAiBot && item.type !== "system";
													const isSwipingThis = swipingMsgId === item.id;
													const isHighlighted = highlightedMsgId === item.id;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														"data-party-msg-id": item.id,
														onTouchStart: (e) => {
															if (!canSwipeReply || e.touches.length !== 1) return;
															swipeTouchStartRef.current = {
																id: item.id,
																x: e.touches[0].clientX,
																y: e.touches[0].clientY
															};
														},
														onTouchMove: (e) => {
															const start = swipeTouchStartRef.current;
															if (!start || start.id !== item.id || e.touches.length !== 1) return;
															const dx = e.touches[0].clientX - start.x;
															const dy = Math.abs(e.touches[0].clientY - start.y);
															if (dx > 8 && dx > dy * 1.2) {
																setSwipingMsgId(item.id);
																setSwipeOffsetPx(Math.min(58, dx));
															}
														},
														onTouchEnd: () => {
															const start = swipeTouchStartRef.current;
															if (start && start.id === item.id && swipeOffsetPx >= 40) {
																setReplyTarget({
																	messageId: item.id,
																	senderId: item.sender.id,
																	senderName: item.sender.displayName,
																	text: item.text,
																	type: item.type
																});
																window.setTimeout(() => chatInputRef.current?.focus(), 40);
															}
															swipeTouchStartRef.current = null;
															setSwipingMsgId(null);
															setSwipeOffsetPx(0);
														},
														onTouchCancel: () => {
															swipeTouchStartRef.current = null;
															setSwipingMsgId(null);
															setSwipeOffsetPx(0);
														},
														style: isSwipingThis && swipeOffsetPx > 0 ? {
															transform: `translate3d(${swipeOffsetPx}px, 0, 0)`,
															transition: "none"
														} : void 0,
														onClick: () => handleCommentUserClick(item.sender),
														className: `flex items-start gap-1.5 text-xs leading-snug animate-fadeIn px-2.5 py-1.5 rounded-2xl backdrop-blur-[2px] border transition-all w-fit max-w-full ${item.isAiBot ? "bg-indigo-950/60 border-indigo-400/35 text-indigo-50 cursor-default" : item.systemEvent === "leave" ? "bg-black/38 border-rose-400/25 text-rose-100/90 cursor-pointer hover:bg-black/55" : item.systemEvent === "join" ? "bg-black/38 border-emerald-400/25 text-emerald-100/95 cursor-pointer hover:bg-black/55" : "text-zinc-100 cursor-pointer hover:bg-black/55 bg-black/38 border-white/10"} ${isHighlighted ? "animate-msg-jump-highlight border-amber-400/70" : ""}`,
														title: item.isAiBot ? "Alpha AI Party Assistant" : "Swipe right to reply • Tap for profile",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																src: item.isAiBot ? "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%0A%20%20%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%20%20%3ClinearGradient%20id%3D%22amAiBg%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%234F46E5%22%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2252%25%22%20stop-color%3D%22%237C3AED%22%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23DB2777%22%2F%3E%0A%20%20%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%3C%2Fdefs%3E%0A%20%20%20%20%20%20%3Crect%20width%3D%2296%22%20height%3D%2296%22%20rx%3D%2248%22%20fill%3D%22url(%23amAiBg)%22%2F%3E%0A%20%20%20%20%20%20%3Ccircle%20cx%3D%2248%22%20cy%3D%2248%22%20r%3D%2234%22%20fill%3D%22none%22%20stroke%3D%22rgba(255%2C255%2C255%2C0.22)%22%20stroke-width%3D%222.5%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M48%2022L69%2066H58.5L53.8%2055.5H42.2L37.5%2066H27L48%2022ZM45.2%2047.5H50.8L48%2040.8L45.2%2047.5Z%22%20fill%3D%22%23FFFFFF%22%2F%3E%0A%20%20%20%20%3C%2Fsvg%3E" : resolveStableUserAvatar(item.sender.id, item.sender.avatar),
																alt: item.sender.displayName,
																referrerPolicy: "no-referrer",
																onError: handleAvatarImgError(item.sender.id),
																className: "w-5 h-5 rounded-full object-cover shrink-0 mt-0.5 border border-white/20"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "min-w-0 flex-1",
																children: [item.replyTo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	onClick: (e) => {
																		e.stopPropagation();
																		handleJumpToQuotedMessage(item.replyTo.messageId);
																	},
																	className: "mb-1 flex flex-col items-start w-full max-w-[230px] pl-2 pr-2 py-1 rounded-lg bg-white/10 hover:bg-white/15 border-l-2 border-emerald-400 text-left transition-colors",
																	title: "Tap to jump to original message",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "text-[10.5px] font-extrabold text-emerald-300 truncate max-w-full",
																		children: ["↩ ", item.replyTo.senderName]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-[11px] text-white/80 truncate max-w-full",
																		children: item.replyTo.text
																	})]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "inline-flex items-center gap-1 flex-wrap leading-[1.35]",
																	children: [
																		item.sender.isHost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "px-1 rounded bg-amber-500/25 text-amber-300 text-[8.5px] font-black border border-amber-400/35",
																			children: "HOST"
																		}),
																		item.sender.vipTier && item.sender.vipTier > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: "px-1 rounded bg-[#7928CA]/35 text-[#E9D5FF] text-[8.5px] font-black border border-[#A855F7]/35",
																			children: ["VIP", item.sender.vipTier]
																		}),
																		!item.isAiBot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
																			level: item.sender.level ?? 0,
																			size: "xs"
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: `font-bold text-[13px] shrink-0 ${item.isAiBot ? "text-indigo-200" : item.systemEvent === "leave" ? "text-rose-200" : item.systemEvent === "join" ? "text-emerald-200" : "text-amber-200"}`,
																			children: item.systemEvent ? item.sender.displayName : `${item.sender.displayName}:`
																		}),
																		item.isAiBot ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "text-white text-[13px] break-words",
																			children: item.text
																		}) : item.type === "gift" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: "inline-flex items-center gap-1 text-amber-300 font-bold text-[12.5px]",
																			children: [
																				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.giftIcon }),
																				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.text }),
																				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																					className: "text-white/90 text-[10.5px] tabular-nums",
																					children: [
																						"(",
																						formatGiftNumber(item.giftCoins || 0),
																						" 🪙)"
																					]
																				})
																			]
																		}) : item.type === "system" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: `font-medium text-[12.5px] ${item.systemEvent === "leave" ? "text-rose-200/90" : "text-emerald-200"}`,
																			children: item.text
																		}) : item.type === "host" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "text-amber-100 font-semibold text-[13px] break-words",
																			children: splitTextWithMentions(item.text).map((seg, i) => seg.isMention ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																				className: "text-cyan-300 font-black",
																				children: seg.text
																			}, i) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: seg.text }, i))
																		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "text-white text-[13px] break-words",
																			children: splitTextWithMentions(item.text).map((seg, i) => seg.isMention ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																				className: "text-pink-300 font-black",
																				children: seg.text
																			}, i) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: seg.text }, i))
																		})
																	]
																})]
															}),
															canSwipeReply && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: (e) => {
																	e.stopPropagation();
																	setReplyTarget({
																		messageId: item.id,
																		senderId: item.sender.id,
																		senderName: item.sender.displayName,
																		text: item.text,
																		type: item.type
																	});
																	window.setTimeout(() => chatInputRef.current?.focus(), 40);
																},
																className: "p-1 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 shrink-0 cursor-pointer",
																title: `Reply to ${item.sender.displayName}`,
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reply, { className: "w-3 h-3" })
															})
														]
													}, item.id);
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: commentsEndRef })
											]
										}),
										replyTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mb-1 flex items-center justify-between gap-2 px-3 py-1.5 rounded-2xl bg-black/70 border border-emerald-400/45 border-l-4 border-l-emerald-400 text-[10.5px] text-white w-fit max-w-[88%] backdrop-blur-md",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1 text-emerald-300 font-extrabold text-[10px]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reply, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "truncate",
														children: ["Replying to ", replyTarget.senderName]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-white/75 text-[10px] truncate max-w-[220px]",
													children: replyTarget.text
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setReplyTarget(null),
												className: "w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-200 cursor-pointer shrink-0",
												"aria-label": "Cancel reply",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative z-40 w-full bg-gradient-to-t from-black/80 via-black/45 to-transparent px-3 pt-1.5 pb-[max(0.7rem,var(--app-safe-bottom,0px))] shrink-0 transition-transform duration-150 will-change-transform",
									style: { transform: "translateY(calc(-1 * var(--app-keyboard-inset, 0px)))" },
									children: [showChatEmojiPicker && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute bottom-full left-3 right-3 mb-2 z-50",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmojiPickerPopover, {
											onSelect: (emoji) => setInputChat((prev) => prev + emoji),
											onClose: () => setShowChatEmojiPicker(false)
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 w-full",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
												onSubmit: handleSendChat,
												className: "relative flex-1 min-w-0 flex items-center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													ref: chatInputRef,
													type: "text",
													autoCorrect: "on",
													autoCapitalize: "sentences",
													spellCheck: true,
													placeholder: replyTarget ? `Reply to ${replyTarget.senderName}...` : "Say...",
													value: inputChat,
													onChange: (e) => setInputChat(applyChatAutoCorrect(e.target.value, false)),
													className: "w-full h-10 pl-3.5 pr-16 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-white placeholder-zinc-300/80 text-[13px] focus:outline-none focus:border-emerald-400/60 focus:bg-black/60 transition-colors"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "absolute right-1.5 flex items-center gap-0.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setShowChatEmojiPicker((v) => !v),
														className: `w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${showChatEmojiPicker ? "bg-pink-500/30 text-amber-300" : "text-zinc-300 hover:text-white"}`,
														title: "Emoji Picker",
														"aria-label": "Emoji Picker",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smile, { className: "w-4 h-4" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "submit",
														"aria-label": "Send comment",
														title: "Send comment",
														className: `w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${inputChat.trim() ? "bg-emerald-500 text-black active:scale-90" : "bg-white/10 text-zinc-300 hover:text-white"}`,
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" })
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													const nextSpeakerOn = !isSpeakerOn;
													isSpeakerOnRef.current = nextSpeakerOn;
													setIsSpeakerOn(nextSpeakerOn);
													partyRtcRouter.setSpeaker(nextSpeakerOn).catch(() => {});
													if (nextSpeakerOn) unlockAllRemoteAudioPlayback().catch(() => {});
													showToast(nextSpeakerOn ? "Room Audio On 🔊" : "Room Audio Muted 🔇");
												},
												className: `relative w-10 h-10 rounded-full backdrop-blur-md border flex items-center justify-center cursor-pointer active:scale-90 transition-all shrink-0 ${isSpeakerOn ? "bg-black/45 border-white/15 text-white hover:bg-black/60" : "bg-rose-950/75 border-rose-400/50 text-rose-300"}`,
												title: isSpeakerOn ? `Mute Room Audio (${occupiedStageSpeakers} Live)` : "Unmute Room Audio",
												"aria-label": "Toggle Room Audio",
												children: isSpeakerOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4.5 h-4.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4.5 h-4.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													if (userSeatIndex !== null) {
														if (activePartyRoom.seats.find((s) => Number(s.seatIndex) === userSeatIndex)?.isHostMuted && isMicMuted) {
															showToast("Your mic was locked by Host/Moderator! 🔒");
															return;
														}
														const nextMuted = !isMicMuted;
														setIsMicMuted(nextMuted);
														partyRtcRouter.toggleMicrophone(!nextMuted);
														updatePartySeatMuteAtomic(activePartyRoom.id, userSeatIndex, effectiveUserId, nextMuted).catch(() => {});
														showToast(nextMuted ? "Mic Muted 🔇" : "Mic Live 🎙️");
													} else if (isHost) {
														const nextMuted = !isHostMicMuted;
														setIsHostMicMuted(nextMuted);
														partyRtcRouter.toggleMicrophone(!nextMuted);
														showToast(nextMuted ? "Host Mic Muted 🔇" : "Host Mic Live 🎙️");
													} else {
														const firstOpen = activeGuestSeats.find((s) => !s.user && !s.isLocked);
														if (firstOpen) handleSeatClick(firstOpen);
														else showToast("All seats are currently full or locked.");
													}
												},
												className: `relative w-10 h-10 rounded-full backdrop-blur-md border flex items-center justify-center cursor-pointer active:scale-90 transition-all shrink-0 ${canUseSpeakerMic ? isMicLive ? "bg-emerald-500/85 border-emerald-300/60 text-white shadow-md shadow-emerald-500/25" : "bg-rose-600/80 border-rose-300/40 text-white" : "bg-black/45 border-white/15 text-white hover:bg-black/60"}`,
												title: canUseSpeakerMic ? isMicLive ? "Mute Mic" : "Unmute Mic" : "Take an Open Seat",
												"aria-label": canUseSpeakerMic ? isMicLive ? "Mute Mic" : "Unmute Mic" : "Take Seat",
												children: canUseSpeakerMic ? isMicLive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4.5 h-4.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-4.5 h-4.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4.5 h-4.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setShowMoreModal(true),
												className: "w-10 h-10 rounded-full bg-black/45 backdrop-blur-md border border-white/15 hover:bg-black/65 flex items-center justify-center text-white cursor-pointer active:scale-90 transition-all shrink-0",
												title: canModerate ? "Host Controls & Room Options" : "Room Options",
												"aria-label": canModerate ? "Host Controls & Room Options" : "Room Options",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "w-4.5 h-4.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setGiftRecipientUser(null);
													setSelectedGiftRecipientIds((prev) => {
														const valid = prev.filter((id) => seatedGiftRecipients.some((r) => r.id === id));
														if (valid.length > 0) return valid;
														return seatedGiftRecipients.length > 0 ? [seatedGiftRecipients[0].id] : [];
													});
													setShowGiftDrawer(true);
												},
												className: "w-10 h-10 rounded-full bg-gradient-to-tr from-[#9333EA] via-[#EC4899] to-[#FBBF24] flex items-center justify-center text-white shadow-lg shadow-pink-500/35 cursor-pointer active:scale-90 transition-all shrink-0",
												title: "Send Virtual Gift",
												"aria-label": "Send Virtual Gift",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-5 h-5" })
											})
										]
									})]
								})
							]
						});
					})()]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyMusicPlayerModal, {
					isOpen: showMusicModal,
					onClose: () => setShowMusicModal(false),
					canControlRoomMusic: canModerate,
					isRoomMusicPlaying: effectiveRoomMusicPlaying,
					currentTrack: activeMusicTrack,
					musicQueue,
					musicLoop,
					musicUpdatedBy,
					songRequests,
					isSpeakerOn,
					onPlayTrackForRoom: handlePlayTrackForRoom,
					onToggleRoomPlayPause: handleToggleRoomMusic,
					onStopRoomMusic: handleStopRoomMusic,
					onSkipPrev: handleSkipPrevMusic,
					onSkipNext: handleSkipNextMusic,
					onToggleLoop: handleToggleMusicLoop,
					onAddToQueue: handleAddToMusicQueue,
					onRemoveFromQueue: handleRemoveFromMusicQueue,
					onRequestTrack: handleRequestMusicTrack,
					onDismissRequest: handleDismissMusicRequest
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyGiftBoxModal, {
					isOpen: showGiftBoxModal,
					onClose: () => setShowGiftBoxModal(false),
					roomId: activePartyRoom.id,
					currentUserId: auth.currentUser?.uid || currentUser.id,
					currentUserName: currentUser.displayName,
					currentUserAvatar: currentUser.avatar,
					currentCoins: coins,
					activeBoxes: partyGiftBoxes,
					onBoxDropped: (res) => {
						showToast(`🎁 Dropped ${formatGiftNumber(res.box.totalCoins)} Coins Gift Box! Level ${res.senderNextLevel}`);
						setChatItems((prev) => [...prev.slice(-149), {
							id: `gbox_msg_${Date.now()}`,
							sender: {
								id: currentUser.id,
								displayName: currentUser.displayName,
								avatar: currentUser.avatar,
								vipTier: res.senderNextVipTier,
								level: res.senderNextLevel,
								isHost: activePartyRoom.host?.id === currentUser.id
							},
							text: `dropped a ${formatGiftNumber(res.box.totalCoins)} Coins Lucky Gift Box! Tap BOX above to claim! 🎁`,
							type: "system",
							timestamp: "Just now",
							createdAtMs: Date.now()
						}]);
					},
					onBoxClaimed: (res) => {
						showToast(`🎉 Won +${formatGiftNumber(res.wonCoins)} Coins from Gift Box!`);
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyLudoGameModal, {
					isOpen: showLudoModal,
					onClose: () => setShowLudoModal(false),
					playerName: currentUser.displayName,
					roomTitle: activePartyRoom.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FastGiftDrawer, {
					isOpen: showGiftDrawer,
					mode: "party",
					gifts: publishedCatalogGifts,
					selectedGift,
					coins,
					recipientLabel: giftRecipientUser ? `To ${giftRecipientUser.displayName}` : void 0,
					seatedRecipients: seatedGiftRecipients,
					selectedRecipientIds: selectedGiftRecipientIds,
					onToggleRecipient: handleToggleGiftRecipient,
					onToggleSelectAll: handleToggleSelectAllGiftRecipients,
					onSelectGift: setSelectedGift,
					onSend: handleSendSelectedGift,
					onClose: () => setShowGiftDrawer(false),
					onRecharge: () => {
						setShowGiftDrawer(false);
						setIsPartyMinimized(true);
						setCurrentScreen("wallet");
					}
				}),
				selectedUserForActionSheet && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserActionSheetModal, {
					isOpen: showUserActionSheet,
					onClose: () => {
						setShowUserActionSheet(false);
						setSelectedUserForActionSheet(null);
						setSelectedUserSeatIndex(null);
					},
					user: selectedUserForActionSheet,
					isViewerHost: isHost,
					isViewerModerator: isModerator,
					hostUser: activePartyRoom.host,
					moderatorIds,
					onToggleModerator: handleToggleModerator,
					onKickUser: handleKickUser,
					onBlockUser: handleBlockUser,
					isSeated: selectedUserSeatIndex !== null,
					seatIndex: selectedUserSeatIndex,
					isSeatMuted: selectedUserSeatIndex !== null ? activePartyRoom.seats.find((s) => Number(s.seatIndex) === selectedUserSeatIndex)?.isMuted ?? false : false,
					isSeatHostMuted: selectedUserSeatIndex !== null ? activePartyRoom.seats.find((s) => Number(s.seatIndex) === selectedUserSeatIndex)?.isHostMuted ?? false : false,
					onToggleSeatMic: handleToggleSeatMicByHostOrMod,
					onRemoveFromSeat: handleRemoveGuestFromSeat,
					onSendGift: (target) => {
						setGiftRecipientUser(target);
						if (seatedGiftRecipients.some((r) => r.id === target.id)) setSelectedGiftRecipientIds([target.id]);
						else setSelectedGiftRecipientIds([]);
						setShowGiftDrawer(true);
					},
					onDirectMessage: (target) => {
						setShowUserActionSheet(false);
						setSelectedUserForActionSheet(null);
						startDirectMessage(target);
					},
					onVisitProfile: (target) => {
						setShowUserActionSheet(false);
						setSelectedUserForActionSheet(null);
						if (target.id === currentUser.id || target.id === effectiveUserId) {
							setIsPartyMinimized(true);
							setCurrentScreen("profile");
						} else openPublicUserProfile(target);
					},
					isFollowing: followingUserIds.includes(selectedUserForActionSheet.id),
					followsMe: followerUserIds.includes(selectedUserForActionSheet.id),
					onToggleFollow: handleToggleFollowUser,
					currentUserId: effectiveUserId
				}),
				showSeatActionModal !== null && (() => {
					const isVipModal = showSeatActionModal === 100;
					const targetSeat = isVipModal ? vipGuestSeat : activeGuestSeats.find((s) => s.seatIndex === showSeatActionModal);
					if (!targetSeat) return null;
					const isMyOwnSeat = targetSeat.user?.id === effectiveUserId;
					const assignableGuests = realViewersList.filter((v) => v.id !== activePartyRoom.host.id && v.id !== effectiveUserId && !blockedUserIds.includes(v.id) && !kickedUserIds.includes(v.id));
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full max-w-xs rounded-3xl bg-[#171030] border border-[#A855F7]/30 p-5 shadow-2xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between pb-3 border-b border-[#A855F7]/20",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-sm font-bold text-white flex items-center gap-1.5",
									children: [isVipModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isVipModal ? "VIP 1 — VIP Guest Seat" : `Seat #${targetSeat.seatIndex + 1}` })]
								}), isVipModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-amber-200/80 mt-0.5",
									children: "Host-only reserved circular VIP seat"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setShowSeatActionModal(null),
									className: "text-zinc-400 hover:text-white cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 space-y-2.5",
								children: [
									isMyOwnSeat && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => {
												if (targetSeat.isHostMuted && isMicMuted) {
													showToast("Your mic was locked by Host/Moderator! 🔒");
													return;
												}
												const nextMuted = !isMicMuted;
												setIsMicMuted(nextMuted);
												partyRtcRouter.toggleMicrophone(!nextMuted);
												updatePartySeatMuteAtomic(activePartyRoom.id, targetSeat.seatIndex, effectiveUserId, nextMuted).catch(() => {});
												setShowSeatActionModal(null);
												showToast(nextMuted ? "Mic Muted 🔇" : "Mic Live 🎙️");
											},
											className: "w-full h-10 rounded-xl bg-[#1F153B] border border-white/10 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer hover:border-[#A855F7]",
											children: [isMicMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4 h-4 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-4 h-4 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMicMuted ? "Unmute My Mic" : "Mute My Mic" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => {
												setShowSeatActionModal(null);
												setSelectedUserForActionSheet(currentUser);
												setSelectedUserSeatIndex(targetSeat.seatIndex);
												setShowUserActionSheet(true);
											},
											className: "w-full h-10 rounded-xl bg-[#1F153B] border border-white/10 text-zinc-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer hover:border-[#A855F7]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View My Profile" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] text-center text-zinc-400 pt-1",
											children: [
												"Use the top-right ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-white",
													children: "✕"
												}),
												" button when you want to Leave Seat or Leave Broad."
											]
										})
									] }),
									isVipModal && !isMyOwnSeat && targetSeat.user === null && hasRoomManagementPower && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: async () => {
											const nextLocked = !targetSeat.isLocked;
											await handleToggleSeatLock(100, nextLocked);
											if (nextLocked) setShowSeatActionModal(null);
										},
										className: `w-full h-10 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${targetSeat.isLocked ? "bg-gradient-to-r from-amber-500 to-amber-400 border-amber-200 text-black" : "bg-[#1F153B] border-amber-400/35 text-amber-200 hover:border-amber-400"}`,
										children: [targetSeat.isLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: targetSeat.isLocked ? "Unlock VIP 1 Seat" : "Lock VIP 1 Seat" })]
									}), !targetSeat.isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2",
											children: "Invite a Guest to VIP 1 (Requires Accept)"
										}), assignableGuests.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-400 text-center py-3 rounded-xl bg-black/30 border border-white/5",
											children: "No guests in room yet. Once listeners join, invite one here to VIP 1."
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "max-h-44 overflow-y-auto space-y-1.5 pr-0.5",
											children: assignableGuests.map((guest) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleAssignGuestToVipSeat(guest),
												className: "w-full p-2 rounded-xl bg-[#1F153B] hover:bg-[#2A1B52] border border-white/10 hover:border-amber-400/50 flex items-center justify-between gap-2 cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "flex items-center gap-2 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: safeImageSrc(guest.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
														alt: resolveSeatDisplayName(guest, "Guest"),
														className: "w-7 h-7 rounded-full object-cover border border-amber-400/40 shrink-0"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-bold text-white truncate",
														children: resolveSeatDisplayName(guest, "Guest")
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-200 text-[10px] font-bold shrink-0",
													children: "Invite"
												})]
											}, guest.id))
										})]
									})] }),
									!isVipModal && !isMyOwnSeat && targetSeat.user === null && canModerate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										!isHost && !targetSeat.isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: async () => {
												const seatIdx = targetSeat.seatIndex;
												setShowSeatActionModal(null);
												audioManager.unlock();
												if ((await toggleSeat(seatIdx)).success) {
													triggerSeatPopInEffect(seatIdx, effectiveUserId, .78);
													showToast(`Joined Seat ${seatIdx + 1} (Mic Muted 🔇)`);
												} else showToast("Seat is unavailable right now.");
											},
											className: "w-full h-10 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Take Seat #", targetSeat.seatIndex + 1] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: async () => {
												const seatIdx = targetSeat.seatIndex;
												const nextLocked = !targetSeat.isLocked;
												setShowSeatActionModal(null);
												await handleToggleSeatLock(seatIdx, nextLocked);
											},
											className: "w-full h-10 rounded-xl bg-[#1F153B] border border-amber-400/30 text-amber-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer hover:border-amber-400",
											children: [targetSeat.isLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: targetSeat.isLocked ? "Unlock Seat" : "Lock Seat" })]
										}),
										!targetSeat.isLocked && assignableGuests.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "pt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2",
												children: ["Invite Viewer to Seat #", targetSeat.seatIndex + 1]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "max-h-36 overflow-y-auto space-y-1.5 pr-0.5",
												children: assignableGuests.map((guest) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handleInviteViewerToSeat(guest, targetSeat.seatIndex),
													className: "w-full p-2 rounded-xl bg-[#1F153B] hover:bg-[#2A1B52] border border-white/10 hover:border-[#A855F7]/60 flex items-center justify-between gap-2 cursor-pointer transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-2 min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
															src: safeImageSrc(guest.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
															alt: resolveSeatDisplayName(guest, "Guest"),
															className: "w-7 h-7 rounded-full object-cover border border-purple-400/40 shrink-0"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-bold text-white truncate",
															children: resolveSeatDisplayName(guest, "Guest")
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-200 text-[10px] font-bold shrink-0",
														children: "Invite"
													})]
												}, guest.id))
											})]
										})
									] })
								]
							})]
						})
					});
				})(),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoomViewersModal, {
					isOpen: showViewersModal,
					onClose: () => setShowViewersModal(false),
					viewers: realViewersList,
					hostUser: activePartyRoom.host,
					moderatorIds,
					totalViewerCount: activeViewers,
					isPartyRoom: true,
					canInviteToSeat: canModerate,
					onInviteToSeat: handleInviteViewerToSeat,
					onSelectUser: (viewer) => {
						setShowViewersModal(false);
						const seatIdx = activePartyRoom.seats.findIndex((s) => s.user?.id === viewer.id);
						setSelectedUserForActionSheet(viewer);
						setSelectedUserSeatIndex(seatIdx !== -1 ? seatIdx : null);
						setShowUserActionSheet(true);
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoomPKInviteModal, {
					isOpen: showRoomPKInviteModal,
					onClose: () => setShowRoomPKInviteModal(false),
					currentRoom: activePartyRoom,
					activePartyRooms: partyRooms,
					onSendChallenge: (opp) => {
						setActivePKChallenger(opp);
						setIsRoomPKActive(true);
						setRoomPKTimeLeft(300);
						setLeftRoomPKScore(0);
						setRightRoomPKScore(0);
						if (opp.host?.id && opp.host.id !== currentUser.id) sendNotificationToUser({
							recipientId: opp.host.id,
							type: "pk_invite",
							category: "pkBattles",
							title: `⚔️ PK Challenge from ${activePartyRoom.host.displayName}!`,
							message: `5-Minute Room PK Battle started against "${activePartyRoom.title}"!`,
							screen: "party_room",
							roomId: opp.id
						}).catch(() => {});
						showToast(`⚔️ Room PK Battle Started vs ${opp.title}! (5 Mins)`);
						setChatItems((prev) => [...prev, {
							id: `sys_pk_${Date.now()}`,
							sender: {
								displayName: "Alpha System",
								avatar: "/alpha-mate-logo-emblem.png",
								vipTier: 8
							},
							text: `⚔️ 5-Minute Room vs Room PK Battle has begun against "${opp.title}"! Drop gifts to help our room win!`,
							type: "system",
							timestamp: "Just now"
						}]);
					},
					onSimulateIncoming: () => {
						setActivePKChallenger({
							id: "opp_simulated_01",
							title: "Neon Night Lounge ⚡",
							level: partyLevel === 1 ? 1 : 2,
							activeViewers: 72,
							totalGiftCoins: 12500,
							host: {
								id: "opp_host_cyberwolf",
								uniqueId: "AM_339182",
								username: "CyberWolf",
								displayName: "CyberWolf 🐺",
								avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=400&q=80",
								bio: "Night Owl EDM host",
								followersCount: 34e3,
								followingCount: 210,
								likesCount: 28e4,
								level: 48,
								xp: 52e3,
								nextLevelXp: 65e3,
								vipTier: 6,
								coins: 24e3,
								diamonds: 9800,
								isVerified: false
							},
							seats: [
								{
									seatIndex: 0,
									user: null,
									isMuted: false,
									isSpeaking: true,
									receivedCoins: 500
								},
								{
									seatIndex: 1,
									user: null,
									isMuted: false,
									isSpeaking: false,
									receivedCoins: 300
								},
								{
									seatIndex: 2,
									user: null,
									isMuted: false,
									isSpeaking: false,
									receivedCoins: 0
								},
								{
									seatIndex: 3,
									user: null,
									isMuted: false,
									isSpeaking: false,
									receivedCoins: 0
								}
							]
						});
						setShowRoomPKIncomingModal(true);
					}
				}),
				activePKChallenger && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoomPKIncomingModal, {
					isOpen: showRoomPKIncomingModal,
					challengerRoom: activePKChallenger,
					onAccept: () => {
						setShowRoomPKIncomingModal(false);
						setIsRoomPKActive(true);
						setRoomPKTimeLeft(300);
						setLeftRoomPKScore(0);
						setRightRoomPKScore(0);
						showToast(`⚔️ Accepted PK Challenge! Battle Started! (5 Mins)`);
						setChatItems((prev) => [...prev, {
							id: `sys_pk_acc_${Date.now()}`,
							sender: {
								displayName: "Alpha System",
								avatar: "/alpha-mate-logo-emblem.png",
								vipTier: 8
							},
							text: `⚔️ Room vs Room PK Battle with "${activePKChallenger.title}" is NOW LIVE! Every gift counts!`,
							type: "system",
							timestamp: "Just now"
						}]);
					},
					onDecline: () => {
						setShowRoomPKIncomingModal(false);
						showToast("Declined PK Challenge.");
					}
				}),
				activePKChallenger && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoomPKVictoryModal, {
					isOpen: showRoomPKVictoryModal,
					myRoomTitle: activePartyRoom.title || `${activePartyRoom.host.displayName}'s Room`,
					opponentRoomTitle: activePKChallenger.title,
					myScore: leftRoomPKScore,
					opponentScore: rightRoomPKScore,
					onRematch: () => {
						setShowRoomPKVictoryModal(false);
						setIsRoomPKActive(true);
						setRoomPKTimeLeft(300);
						setLeftRoomPKScore(0);
						setRightRoomPKScore(0);
						showToast(`⚔️ Rematch started! 5-Minute battle!`);
					},
					onClose: () => {
						setShowRoomPKVictoryModal(false);
						setActivePKChallenger(null);
						setIsRoomPKActive(false);
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceModulationModal, {
					isOpen: showVoiceFilterModal && canUseSpeakerMic,
					activeFilter: activeVoiceFilter,
					isOnMic: canUseSpeakerMic,
					isMicMuted: isHost ? isHostMicMuted : isMicMuted,
					onSelectFilter: async (presetId) => {
						if (!activePartyRoom?.id || !canUseSpeakerMic) return;
						const applied = await partyRtcRouter.setPartyVoiceFilter(activePartyRoom.id, presetId);
						setActiveVoiceFilter(applied);
						const meta = audioFilter.getPresetMeta(applied);
						showToast(applied === "normal" ? "Voice Filter Off (Original Voice)" : `Voice FX Active: ${meta.label}`);
					},
					onClose: () => setShowVoiceFilterModal(false),
					onToast: showToast
				}),
				showMoreModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					onClick: () => setShowMoreModal(false),
					className: "fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: (e) => e.stopPropagation(),
						className: "w-full max-w-md rounded-t-3xl bg-[#100C1E]/95 backdrop-blur-xl border-t border-white/15 px-4 pt-3 pb-[max(1rem,var(--app-safe-bottom,0px))] shadow-2xl max-h-[84vh] flex flex-col",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-1 rounded-full bg-white/20 mx-auto mb-3 shrink-0" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between pb-3 border-b border-white/10 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-white",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "w-4 h-4 text-emerald-300" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-extrabold text-white leading-tight",
										children: canModerate ? "Room & Host Controls" : "Party Room Tools"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-400",
										children: canModerate ? "Backgrounds, seat themes, capacity, music & tools" : "Music, games, voice FX, share & quick actions"
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowMoreModal(false),
									"aria-label": "Close Room Controls",
									className: "w-9 h-9 rounded-full bg-white/10 hover:bg-white/15 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "overflow-y-auto pt-4 pb-2 space-y-5 flex-1 pr-0.5",
								children: [
									canModerate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										ref: hostLiveCoverInputRef,
										type: "file",
										accept: "image/*",
										onChange: handleChangeLiveRoomCover,
										className: "hidden"
									}),
									canModerate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2",
										children: "Room Background & Cover"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setShowMoreModal(false);
												setShowBackgroundModal(true);
											},
											className: "p-3 rounded-2xl bg-white/[0.05] hover:bg-white/[0.09] border border-pink-400/30 flex items-center gap-2.5 text-left cursor-pointer transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, { className: "w-4 h-4 text-white" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs font-bold text-white truncate",
													children: "Backgrounds"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-zinc-400 truncate",
													children: "14 PNGs + Gallery"
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isUpdatingLiveCover,
											onClick: () => hostLiveCoverInputRef.current?.click(),
											className: "p-3 rounded-2xl bg-white/[0.05] hover:bg-white/[0.09] border border-sky-400/30 flex items-center gap-2.5 text-left cursor-pointer transition-colors disabled:opacity-60",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-4 h-4 text-white" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs font-bold text-white truncate",
													children: isUpdatingLiveCover ? "Uploading…" : "Room Cover"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-zinc-400 truncate",
													children: "Pick from gallery"
												})]
											})]
										})]
									})] }),
									hasRoomManagementPower && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2",
										children: "Room Details"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setShowMoreModal(false);
											setEditRoomTitleInput(liveRoomTitleOverride || activePartyRoom.title || "");
											setShowEditRoomTitleModal(true);
										},
										className: "w-full p-3 rounded-2xl bg-white/[0.05] hover:bg-white/[0.09] border border-purple-400/35 flex items-center justify-between gap-2.5 text-left cursor-pointer transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-4 h-4 text-white" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs font-bold text-white truncate",
													children: "Edit Room Name"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-zinc-400 truncate",
													children: liveRoomTitleOverride || activePartyRoom.title || "Set custom room title"
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-400 shrink-0" })]
									})] }),
									hasRoomManagementPower && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold text-zinc-400 uppercase tracking-wider",
											children: "Seat Lock Controls"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-amber-300 font-semibold",
											children: "Instant sync"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isBulkSeatLockBusy,
											onClick: () => handleBulkSeatsLock(true),
											className: "p-3 rounded-2xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 flex items-center justify-center gap-2 text-rose-200 font-extrabold text-xs cursor-pointer transition-colors disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ALL LOCK" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isBulkSeatLockBusy,
											onClick: () => handleBulkSeatsLock(false),
											className: "p-3 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 flex items-center justify-center gap-2 text-emerald-200 font-extrabold text-xs cursor-pointer transition-colors disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ALL OPEN" })]
										})]
									})] }),
									isHost && broadAdminConfig.allowPrivateRooms !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3.5 rounded-2xl bg-white/[0.04] border border-purple-400/25 space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-xs font-extrabold text-white",
														children: "Room Privacy & Password"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[10px] text-zinc-400",
														children: activePartyRoom.isPrivate ? "Private Room • Password required for guests" : "Public Room • Anyone can join"
													})] })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `px-2 py-0.5 rounded-full text-[10px] font-black ${activePartyRoom.isPrivate ? "bg-amber-500/20 text-amber-300 border border-amber-400/40" : "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"}`,
													children: activePartyRoom.isPrivate ? "🔒 Private" : "🌐 Public"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative flex-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: showHostPrivacyPassword ? "text" : "password",
														value: hostPrivacyPasswordInput,
														onChange: (e) => setHostPrivacyPasswordInput(e.target.value),
														placeholder: activePartyRoom.isPrivate ? "Enter new password (4–32 chars)" : "Set password to make Private (4–32 chars)",
														maxLength: 32,
														className: "w-full h-9 pl-3 pr-9 rounded-xl bg-black/40 border border-white/15 text-xs text-white placeholder-white/40 focus:outline-none focus:border-amber-400/60"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setShowHostPrivacyPassword((v) => !v),
														className: "absolute right-2 top-1/2 -translate-y-1/2 text-white/55 hover:text-white",
														"aria-label": "Toggle password visibility",
														children: showHostPrivacyPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" })
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: isUpdatingRoomPrivacy || hostPrivacyPasswordInput.trim().length < 4,
													onClick: async () => {
														const pwd = hostPrivacyPasswordInput.trim();
														if (pwd.length < 4) {
															showToast("Password must be at least 4 characters.");
															return;
														}
														setIsUpdatingRoomPrivacy(true);
														try {
															const res = await configurePartyRoomPrivacy({
																roomId: activePartyRoom.id,
																isPrivate: true,
																password: pwd
															});
															if (!res.success) {
																showToast(res.error || "Could not update room password.");
																return;
															}
															await updatePartyRoomFields(activePartyRoom.id, {
																isPrivate: true,
																passwordVersion: res.passwordVersion
															});
															realtimeSocket.announcePartyRoom({
																id: activePartyRoom.id,
																isPrivate: true,
																passwordVersion: res.passwordVersion
															});
															setHostLastSavedRoomPassword(pwd);
															setHostPrivacyPasswordInput("");
															showToast("Private Room password saved securely! 🔒");
														} finally {
															setIsUpdatingRoomPrivacy(false);
														}
													},
													className: "h-9 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-fuchsia-600 text-white text-[11px] font-black disabled:opacity-45 shrink-0 cursor-pointer",
													children: activePartyRoom.isPrivate ? "Update" : "Lock"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [activePartyRoom.isPrivate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: isUpdatingRoomPrivacy,
													onClick: async () => {
														setIsUpdatingRoomPrivacy(true);
														try {
															const res = await configurePartyRoomPrivacy({
																roomId: activePartyRoom.id,
																isPrivate: false
															});
															if (!res.success) {
																showToast(res.error || "Could not make room public.");
																return;
															}
															await updatePartyRoomFields(activePartyRoom.id, {
																isPrivate: false,
																passwordVersion: 0
															});
															realtimeSocket.announcePartyRoom({
																id: activePartyRoom.id,
																isPrivate: false,
																passwordVersion: 0
															});
															setHostLastSavedRoomPassword("");
															showToast("Room is now Public 🌐");
														} finally {
															setIsUpdatingRoomPrivacy(false);
														}
													},
													className: "flex-1 h-8 rounded-xl bg-white/10 hover:bg-white/15 text-emerald-300 text-[11px] font-bold cursor-pointer",
													children: "Switch to Public"
												}), hostLastSavedRoomPassword && activePartyRoom.isPrivate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: async () => {
														await copyToClipboard(hostLastSavedRoomPassword);
														showToast("Room password copied to clipboard! 📋");
													},
													className: "flex-1 h-8 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 text-amber-200 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy Password" })]
												})]
											})
										]
									}),
									canModerate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold text-zinc-400 uppercase tracking-wider",
											children: "Seat Themes"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400",
											children: "Synced live to seats"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-3 gap-2",
										children: PARTY_SEAT_THEMES.map((themeItem) => {
											const isSelected = seatTheme === themeItem.id;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleSelectSeatTheme(themeItem.id),
												className: `p-2.5 rounded-2xl border flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all ${isSelected ? "bg-white/[0.12] border-emerald-400/80 text-white" : "bg-white/[0.04] border-white/10 text-zinc-300 hover:border-white/25"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-8 h-8 rounded-full flex items-center justify-center shadow-md",
													style: {
														background: `linear-gradient(135deg, ${themeItem.starFillFrom}, ${themeItem.starFillTo})`,
														boxShadow: isSelected ? themeItem.activeGlow : void 0
													},
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-4 h-4 text-white fill-white" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold truncate max-w-full",
													children: themeItem.name
												})]
											}, themeItem.id);
										})
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2",
										children: "Room Tools & Actions"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-4 gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setShowMoreModal(false);
													partyMusicPlayer.unlock();
													setShowMusicModal(true);
												},
												className: "p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-pink-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-4 h-4 text-pink-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold truncate max-w-full",
													children: "Music"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setShowMoreModal(false);
													setShowGiftBoxModal(true);
												},
												className: "p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-amber-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold truncate max-w-full",
													children: "Gift Box"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setShowMoreModal(false);
													setShowLudoModal(true);
												},
												className: "p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-emerald-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dices, { className: "w-4 h-4 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold truncate max-w-full",
													children: "Ludo"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setShowMoreModal(false);
													setShowShareModal(true);
												},
												className: "p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-sky-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4 text-sky-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold truncate max-w-full",
													children: "Share"
												})]
											}),
											canModerate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setShowMoreModal(false);
													handleOpenRoomPK();
												},
												className: `p-2.5 rounded-2xl border flex flex-col items-center gap-1.5 cursor-pointer transition-colors ${isRoomPKActive ? "bg-pink-500/25 border-pink-400 text-white" : "bg-white/[0.05] border-white/10 text-zinc-200 hover:border-pink-400/50"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-4 h-4 text-pink-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold truncate max-w-full",
													children: isRoomPKActive ? "PK Live" : "Room PK"
												})]
											}),
											canUseSpeakerMic && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setShowMoreModal(false);
													setShowVoiceFilterModal(true);
												},
												className: "p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-purple-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "w-4 h-4 text-purple-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold truncate max-w-full",
													children: "Voice FX"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													spawnHeart();
													if (activePartyRoom?.id) sendLiveHeart("party", activePartyRoom.id, activePartyRoom.sessionId).catch((err) => console.warn("[Party hearts]", err));
													setShowMoreModal(false);
												},
												className: "p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-rose-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-4 h-4 text-pink-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold truncate max-w-full",
													children: "Heart"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setShowMoreModal(false);
													openLeaderboard("hourly");
												},
												className: "p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-amber-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold truncate max-w-full",
													children: "Top 100"
												})]
											}),
											canModerate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														handleMuteAllGuests();
														setShowMoreModal(false);
													},
													className: "p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-rose-400/50 flex flex-col items-center gap-1.5 text-rose-200 cursor-pointer transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-4 h-4 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-bold truncate max-w-full",
														children: "Mute All"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														handleUnmuteAllGuests();
														setShowMoreModal(false);
													},
													className: "p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-emerald-400/50 flex flex-col items-center gap-1.5 text-emerald-200 cursor-pointer transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4 h-4 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-bold truncate max-w-full",
														children: "Unmute"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														setShowMoreModal(false);
														handleClearChat();
													},
													className: "p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-rose-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4 text-rose-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-bold truncate max-w-full",
														children: "Clear Chat"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														setShowMoreModal(false);
														setShowHostAnalyticsCard(true);
													},
													className: "p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-sky-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "w-4 h-4 text-sky-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-bold truncate max-w-full",
														children: "Insights"
													})]
												})
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: async () => {
													setShowMoreModal(false);
													if (!await enterPartyPictureInPicture()) showToast("Picture-in-Picture is not available. Enable it in Android app settings.");
												},
												className: "p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-cyan-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { className: "w-4 h-4 text-cyan-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold truncate max-w-full",
													children: "Minimize"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setShowMoreModal(false);
													refreshScope("party_room");
													showToast("Refreshing Party Room & Audio…");
												},
												className: "p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-cyan-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4 text-cyan-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold truncate max-w-full",
													children: "Refresh"
												})]
											})
										]
									})] }),
									canModerate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold text-zinc-400 uppercase tracking-wider",
											children: "Seat Layout (Max 16 Seats)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] text-zinc-400 tabular-nums",
											children: ["Host Lv.", isHost ? currentUser.level : activePartyRoom?.host.level ?? 0]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 gap-2",
										children: PARTY_TIER_SETTINGS.map((item) => {
											const isUnlocked = isHost ? currentUser.level >= item.requiredLevel : (activePartyRoom?.host.level ?? 0) >= item.requiredLevel;
											const isCurrent = partyLevel === item.level;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													handleConvertRoomLevel(item.level);
													if (canModerate && isUnlocked) setShowMoreModal(false);
												},
												className: `p-2.5 rounded-2xl border text-center cursor-pointer transition-all relative ${isCurrent ? "bg-gradient-to-tr from-[#7928CA]/50 to-[#EC4899]/40 border-[#EC4899] text-white shadow-md" : isUnlocked ? "bg-white/[0.05] border-white/10 text-zinc-300 hover:border-white/30" : "bg-black/40 border-white/5 text-zinc-500 opacity-60"}`,
												children: [
													!isUnlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "absolute top-1.5 right-1.5",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5 text-zinc-400" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-base mb-0.5",
														children: item.icon
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[11px] font-black truncate",
														children: item.name
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[9px] text-[#C084FC] mt-0.5 font-bold",
														children: item.requiredLevel === 0 ? "FREE (Lv.0)" : `Req Lv.${item.requiredLevel}`
													})
												]
											}, item.level);
										})
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [canModerate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												const previewTier = Number(currentUser.vipTier || 0) >= 1 ? Number(currentUser.vipTier) : 10;
												const now = Date.now();
												setShowMoreModal(false);
												enqueueVipEntry({
													id: `vip_preview_${activePartyRoom.id}_${now}`,
													roomId: activePartyRoom.id,
													userId: effectiveUserId || currentUser.id,
													displayName: currentUser.displayName || "VIP Member",
													avatar: safeImageSrc(currentUser.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
													vipTier: previewTier,
													level: Number(currentUser.level || 0),
													isHost,
													timestamp: now,
													isPreview: true
												}, { bypassCooldown: true });
											},
											className: "w-full p-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white flex items-center justify-between hover:border-amber-300/60 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-amber-100",
													children: "Preview VIP Entry Effect"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-500" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												const deepLink = buildPartyRoomDeepLink(activePartyRoom, {
													displayName: currentUser.displayName,
													username: currentUser.username
												});
												copyToClipboard(deepLink.webUrl);
												showToast("Party deep link copied!");
												setShowMoreModal(false);
											},
											className: "w-full p-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white flex items-center justify-between hover:border-emerald-400/50 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4 text-emerald-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy Room Invitation Link" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-500" })]
										})]
									})
								]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyHostAnalyticsCard, {
					isOpen: canModerate && showHostAnalyticsCard,
					roomTitle: activePartyRoom.title || `${activePartyRoom.host.displayName}'s Party Room`,
					sessionStartMs: partyJoinedAtRef.current,
					activeViewers,
					peakViewers: Math.max(sessionPeakViewers, activeViewers),
					totalGiftCoins: activePartyRoom.totalGiftCoins || 0,
					totalHeartCount,
					sessionGivers: partyGivers,
					samples: sessionAnalyticsSamples,
					onClose: () => setShowHostAnalyticsCard(false)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SharePartyModal, {
					isOpen: showShareModal,
					room: activePartyRoom,
					activeViewers,
					onClose: () => setShowShareModal(false),
					onToast: showToast
				}),
				showBackgroundModal && canModerate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-keep-dark": "true",
					onClick: () => setShowBackgroundModal(false),
					className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: (e) => e.stopPropagation(),
						className: "w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#120A24]/95 border-t sm:border border-white/15 p-5 shadow-2xl animate-scale-up flex flex-col max-h-[84vh]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-1 rounded-full bg-white/20 mx-auto mb-3 sm:hidden" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between pb-3 border-b border-white/10 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center shrink-0 shadow-md",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, { className: "w-4 h-4 text-white" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-bold text-white leading-tight",
											children: "Party Room Themes"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-400 truncate",
											children: "Instant backdrop behind live seats"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowBackgroundModal(false),
									"aria-label": "Close room themes",
									className: "w-11 h-11 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer shrink-0 transition-colors",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "overflow-y-auto pr-0.5 pt-4 pb-2 space-y-4 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-2xl bg-[#1A1035] border border-[#A855F7]/40 flex items-center justify-between gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 min-w-0",
										children: [customPartyBg ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "w-11 h-11 rounded-xl overflow-hidden border border-[#EC4899]/70 shrink-0 relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: customPartyBg,
												alt: "Custom room background",
												className: "w-full h-full object-cover"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-[#EC4899] flex items-center justify-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 text-white" })
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-11 h-11 rounded-xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center shrink-0 shadow-md shadow-[#EC4899]/20",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-5 h-5 text-white" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs font-bold text-white truncate",
												children: "Upload Custom Background"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] text-zinc-400 truncate",
												children: isUploadingCustomBg ? "Uploading to room for everyone…" : customPartyBg ? "Custom gallery photo active behind seats" : "Choose any picture from your phone gallery"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 shrink-0",
										children: [
											customPartyBg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: isUploadingCustomBg,
												onClick: handleClearCustomPartyBg,
												className: "px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-[10px] font-bold text-zinc-200 cursor-pointer disabled:opacity-50",
												children: "Reset"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: isUploadingCustomBg,
												onClick: () => customPartyBgInputRef.current?.click(),
												className: "px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-[10px] font-black text-white cursor-pointer flex items-center gap-1 disabled:opacity-60",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isUploadingCustomBg ? "Uploading…" : customPartyBg ? "Change" : "Gallery" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												ref: customPartyBgInputRef,
												type: "file",
												accept: "image/*",
												onChange: handleSelectCustomPartyBg,
												className: "hidden"
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between mb-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-bold uppercase tracking-wider text-zinc-300",
										children: "Party Room Backgrounds"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-medium text-zinc-400",
										children: [PARTY_BACKGROUND_CATALOG.length, " PNG Scenes"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-3",
									children: PARTY_BACKGROUND_CATALOG.map((bg) => {
										const isSelected = !customPartyBg && roomBackground === bg.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleSelectBackgroundTheme(bg.id, bg.name),
											className: `group relative h-36 rounded-2xl overflow-hidden text-left border transition-all active:scale-[0.98] cursor-pointer ${isSelected ? "border-[#EC4899] ring-2 ring-[#EC4899]/50 shadow-lg shadow-[#EC4899]/25" : "border-white/10 hover:border-white/30"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 bg-gradient-to-b ${bg.fallbackGradient}` }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: bg.imageUrl,
													alt: bg.name,
													loading: "lazy",
													decoding: "async",
													referrerPolicy: "no-referrer",
													className: "absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" }),
												isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] flex items-center justify-center shadow-md border border-white/30",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-white" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "absolute inset-x-0 bottom-0 p-2.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-bold text-white leading-snug truncate",
														children: bg.name
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[10px] text-zinc-300 leading-tight truncate mt-0.5",
														children: bg.subtitle
													})]
												})
											]
										}, bg.id);
									})
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowBackgroundModal(false),
								className: "mt-3 w-full min-h-[44px] rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 text-zinc-200 text-xs font-bold hover:text-white cursor-pointer transition-colors shrink-0",
								children: "Done"
							})
						]
					})
				}),
				showExitConfirmModal && (() => {
					const presentCandidates = realViewersList.filter((u) => u.id !== effectiveUserId && !blockedUserIds.includes(u.id) && !kickedUserIds.includes(u.id));
					const resolvedActingCandidate = selectedActingHostId !== "auto" ? presentCandidates.find((u) => u.id === selectedActingHostId) || null : presentCandidates.find((u) => moderatorIds.includes(u.id)) || activePartyRoom.seats.find((s) => s.user && s.user.id !== effectiveUserId)?.user || presentCandidates[0] || null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full max-w-sm rounded-3xl bg-[#140826] border border-[#A855F7]/30 p-6 shadow-2xl animate-scale-up text-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between mb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center shadow-md",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-5 h-5 text-amber-300" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-base font-bold text-white",
											children: "Exit Party Lounge"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-zinc-400",
											children: "You are the Owner of this lounge"
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setShowExitConfirmModal(false),
										className: "w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-300 mb-3 leading-relaxed",
									children: "You can step out while keeping the Party Room live for seated guests & viewers, or close the room permanently:"
								}),
								presentCandidates.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-3 p-2.5 rounded-2xl bg-white/[0.04] border border-white/10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5",
										children: "Temporary Acting Owner while away"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: selectedActingHostId,
										onChange: (e) => setSelectedActingHostId(e.target.value),
										className: "w-full h-9 px-2.5 rounded-xl bg-[#1C1033] border border-[#A855F7]/35 text-xs font-semibold text-white outline-none",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: "auto",
											children: [
												"Auto-Select (",
												resolvedActingCandidate ? resolveSeatDisplayName(resolvedActingCandidate, "Guest") : "Next Moderator/Guest",
												")"
											]
										}), presentCandidates.map((cand) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: cand.id,
											children: [resolveSeatDisplayName(cand, "Guest"), moderatorIds.includes(cand.id) ? " (Moderator)" : ""]
										}, cand.id))]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3 mb-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => {
											setShowExitConfirmModal(false);
											const remainingCount = presentCandidates.length;
											closePartyRoom(false, {
												remainingViewers: remainingCount,
												actingHostId: resolvedActingCandidate?.id || null,
												actingHostName: resolvedActingCandidate ? resolveSeatDisplayName(resolvedActingCandidate, "Acting Host") : null
											});
											showToast(remainingCount > 0 && resolvedActingCandidate ? `Room stays live! ${resolveSeatDisplayName(resolvedActingCandidate, "Guest")} is managing until you return 👑` : "You left the room. Re-enter anytime to resume hosting 🎙️");
										},
										className: "w-full p-3.5 rounded-2xl bg-[#1C1033] border border-[#A855F7]/30 hover:border-[#A855F7] flex items-start gap-3 text-left transition-all cursor-pointer group hover:bg-[#231540]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-5 h-5 text-emerald-300" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold text-white",
													children: "Leave Room"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold uppercase tracking-wider",
													children: "Keep Active"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-zinc-400 mt-1 leading-normal",
												children: "Room continues running for active viewers & seated guests. Full ownership automatically returns when you rejoin."
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => {
											setShowExitConfirmModal(false);
											closePartyRoom(true);
											showToast("Party lounge closed permanently 🚪");
										},
										className: "w-full p-3.5 rounded-2xl bg-rose-950/25 border border-rose-500/30 hover:border-rose-500 flex items-start gap-3 text-left transition-all cursor-pointer group hover:bg-rose-950/40",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-5 h-5 text-rose-400" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold text-rose-200",
													children: "Close Room"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[9px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-bold uppercase tracking-wider",
													children: "End Session"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-zinc-400 mt-1 leading-normal",
												children: "Permanently terminates this party lounge and removes its card from the discovery feed."
											})]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setShowExitConfirmModal(false),
									className: "w-full h-11 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold hover:bg-zinc-700 cursor-pointer transition-colors",
									children: "Cancel (Stay in Room)"
								})
							]
						})
					});
				})(),
				showGuestExitModal && userSeatIndex !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full max-w-sm rounded-3xl bg-[#140826] border border-[#A855F7]/30 p-6 shadow-2xl animate-scale-up text-white",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center shadow-md",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-5 h-5 text-white" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "text-base font-bold text-white",
										children: ["Seat #", userSeatIndex + 1]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-zinc-400",
										children: "Choose how you want to exit"
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setShowGuestExitModal(false),
									className: "w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3 mb-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: async () => {
										const seatToLeave = userSeatIndex;
										setShowGuestExitModal(false);
										if (seatToLeave !== null) {
											await toggleSeat(seatToLeave).catch(() => {});
											showToast(`Left Seat #${seatToLeave + 1} — staying in broadcast 🎧`);
										}
									},
									className: "w-full p-3.5 rounded-2xl bg-[#1C1033] border border-[#A855F7]/30 hover:border-[#A855F7] flex items-start gap-3 text-left transition-all cursor-pointer group hover:bg-[#231540]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-5 h-5 text-amber-300" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-white",
												children: "Leave Seat"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold uppercase tracking-wider",
												children: "Stay in Broad"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-zinc-400 mt-1 leading-normal",
											children: [
												"Step down from Seat #",
												userSeatIndex + 1,
												" and remain inside this Party Room as a viewer."
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: async () => {
										const seatToLeave = userSeatIndex;
										setShowGuestExitModal(false);
										if (seatToLeave !== null) await toggleSeat(seatToLeave).catch(() => {});
										const remainingCount = Math.max(0, realViewersList.filter((u) => u.id !== effectiveUserId).length);
										closePartyRoom(false, { remainingViewers: remainingCount });
									},
									className: "w-full p-3.5 rounded-2xl bg-rose-950/25 border border-rose-500/30 hover:border-rose-500 flex items-start gap-3 text-left transition-all cursor-pointer group hover:bg-rose-950/40",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-5 h-5 text-rose-400" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-rose-200",
												children: "Leave Broad"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[9px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-bold uppercase tracking-wider",
												children: "Exit Party"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-400 mt-1 leading-normal",
											children: "Step off your seat and leave this Party Room broadcast completely."
										})]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setShowGuestExitModal(false),
								className: "w-full h-11 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold hover:bg-zinc-700 cursor-pointer transition-colors",
								children: "Cancel (Stay Seated)"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyLeaderboardModal, {
					isOpen: showLeaderboardModal,
					onClose: () => setShowLeaderboardModal(false),
					currentUser,
					sessionGivers: partyGivers,
					topOverall: topOverallRankings,
					dailyTopGivers,
					topHosts: topPartyHosts,
					activeRoomTitle: activePartyRoom.title || "Party Room",
					onSelectUser: (targetUser) => {
						setShowLeaderboardModal(false);
						const seatIdx = activePartyRoom.seats.findIndex((s) => s.user?.id === targetUser.id);
						setSelectedUserForActionSheet(targetUser);
						setSelectedUserSeatIndex(seatIdx !== -1 ? seatIdx : null);
						setShowUserActionSheet(true);
					},
					onOpenGiftDrawer: () => {
						setShowLeaderboardModal(false);
						setShowGiftDrawer(true);
					}
				}),
				seatEmojiPickerTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SeatEmojiPickerModal, {
					seatLabel: seatEmojiPickerTarget.label,
					onSelect: (emoji) => triggerSeatEmoji(seatEmojiPickerTarget.seatKey, emoji),
					onClose: () => setSeatEmojiPickerTarget(null)
				}),
				showEditRoomTitleModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					onClick: () => setShowEditRoomTitleModal(false),
					className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: (e) => e.stopPropagation(),
						className: "w-full max-w-sm rounded-3xl bg-[#140826] border border-[#A855F7]/35 p-5 shadow-2xl text-white",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-4 h-4 text-white" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-extrabold text-white",
										children: "Edit Room Name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-zinc-400",
										children: "Updates immediately for all viewers"
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowEditRoomTitleModal(false),
									className: "w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: editRoomTitleInput,
								onChange: (e) => setEditRoomTitleInput(e.target.value.slice(0, 60)),
								onKeyDown: (e) => {
									if (e.key === "Enter") {
										e.preventDefault();
										handleSaveRoomTitle();
									}
								},
								placeholder: "Enter Party Room name...",
								autoFocus: true,
								className: "w-full h-11 px-3.5 rounded-xl bg-[#1D1036] border border-white/15 focus:border-[#EC4899] text-sm font-semibold text-white placeholder-zinc-500 outline-none"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1.5 flex items-center justify-between text-[10px] text-zinc-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Max 60 characters" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [editRoomTitleInput.trim().length, "/60"] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowEditRoomTitleModal(false),
									className: "flex-1 h-10 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold cursor-pointer",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isSavingRoomTitle || !editRoomTitleInput.trim(),
									onClick: () => void handleSaveRoomTitle(),
									className: "flex-1 h-10 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
									children: isSavingRoomTitle ? "Saving…" : "Save Name"
								})]
							})
						]
					})
				}),
				incomingSeatInvite && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-[55] bg-black/80 backdrop-blur-md flex items-center justify-center p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full max-w-xs rounded-3xl bg-[#16092B] border border-[#A855F7]/45 p-5 text-center shadow-2xl animate-scale-up text-white",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-16 h-16 mx-auto mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: safeImageSrc(incomingSeatInvite.inviterAvatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
									alt: incomingSeatInvite.inviterName,
									referrerPolicy: "no-referrer",
									className: "w-16 h-16 rounded-full object-cover border-2 border-amber-400 shadow-lg"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-tr from-[#7928CA] to-[#EC4899] border border-white flex items-center justify-center",
									children: incomingSeatInvite.isVipSeat ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3.5 h-3.5 text-amber-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-3.5 h-3.5 text-white" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/35 text-purple-200 text-[10px] font-bold uppercase tracking-wider mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Seat Invitation" }), incomingSeatInviteSec > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"• ",
									incomingSeatInviteSec,
									"s"
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-extrabold text-white mb-1",
								children: incomingSeatInvite.isVipSeat ? "VIP 1 Seat Invitation 👑" : `Join Seat #${incomingSeatInvite.seatIndex + 1}? 🎙️`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-zinc-300 mb-5 leading-relaxed",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-white",
										children: incomingSeatInvite.inviterName
									}),
									" invited you to sit on",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-amber-300",
										children: incomingSeatInvite.isVipSeat ? "VIP 1 Guest Seat" : `Seat #${incomingSeatInvite.seatIndex + 1}`
									}),
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isRespondingSeatInvite,
									onClick: () => void handleRespondToSeatInvite(false),
									className: "flex-1 h-11 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-zinc-200 text-xs font-bold cursor-pointer disabled:opacity-50",
									children: "Reject"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isRespondingSeatInvite,
									onClick: () => void handleRespondToSeatInvite(true),
									className: "flex-1 h-11 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-extrabold shadow-lg shadow-[#7928CA]/35 cursor-pointer disabled:opacity-50",
									children: isRespondingSeatInvite ? "Joining…" : "Accept Seat"
								})]
							})
						]
					})
				})
			]
		});
	}
	function renderGuestSeat(seat, sizeVariant) {
		const isOccupied = seat.user !== null;
		const isMe = userSeatIndex === seat.seatIndex;
		const isSpeaking = Boolean(seat.isSpeaking);
		const circleSize = {
			lg: "w-[56px] h-[56px] sm:w-[62px] sm:h-[62px]",
			md: "w-[52px] h-[52px] sm:w-[58px] sm:h-[58px]",
			sm: "w-[46px] h-[46px] sm:w-[52px] sm:h-[52px]",
			xs: "w-[42px] h-[42px] sm:w-[46px] sm:h-[46px]"
		}[sizeVariant];
		const labelMaxWidth = {
			lg: "max-w-[74px]",
			md: "max-w-[68px]",
			sm: "max-w-[62px]",
			xs: "max-w-[58px]"
		}[sizeVariant];
		const isCompact = sizeVariant === "xs";
		const seatVipTier = isOccupied ? resolveSeatVipTier(seat.user) : 0;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: () => handleSeatClick(seat),
			className: "flex flex-col items-center gap-1 cursor-pointer group",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [
						isOccupied && isSpeaking && !seat.isMuted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-1 rounded-full ring-2 ring-emerald-400/95 shadow-[0_0_12px_rgba(52,211,153,0.75)] pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-2 rounded-full border border-emerald-400/55 animate-pulse pointer-events-none" })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatedSeatThemeFrame, {
							theme: seatTheme,
							sizeClass: circleSize,
							role: "guest",
							compact: isCompact,
							vipTier: seatVipTier,
							children: isOccupied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full h-full rounded-full overflow-hidden bg-[#120826]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: resolveStableUserAvatar(seat.user.id, seat.user.avatar),
									alt: seat.user.displayName,
									referrerPolicy: "no-referrer",
									loading: "eager",
									decoding: "async",
									onError: handleAvatarImgError(seat.user.id),
									className: "w-full h-full object-cover"
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatedEmptySeatSofa, {
								theme: seatTheme,
								isLocked: seat.isLocked,
								compact: isCompact
							})
						}),
						isOccupied && seat.user && moderatorIds.includes(seat.user.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute -top-0.5 -left-0.5 w-4 h-4 rounded-full bg-cyan-600 border border-white flex items-center justify-center shadow-sm z-30",
							title: "Room Moderator",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-2.5 h-2.5 text-white" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SeatEmojiFloater, { emojis: activeSeatEmojis.filter((e) => e.seatKey === `seat_${seat.seatIndex}`) }),
						isOccupied && isMe && broadAdminConfig.allowSeatEmojis !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: (e) => {
								e.stopPropagation();
								setSeatEmojiPickerTarget({
									seatKey: `seat_${seat.seatIndex}`,
									label: `Seat ${seat.seatIndex + 1}`
								});
							},
							className: "absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-500/90 hover:bg-amber-400 text-black border border-white/60 shadow-md flex items-center justify-center z-30 active:scale-90 transition-transform",
							title: "Send Seat Emoji",
							"aria-label": `Send emoji on Seat ${seat.seatIndex + 1}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smile, { className: "w-3 h-3" })
						}),
						isOccupied && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center border border-white/30 shadow-md z-30 ${seat.isMuted ? seat.isHostMuted ? "bg-rose-700 text-white ring-1 ring-amber-400" : "bg-rose-600 text-white" : "bg-emerald-500 text-black"}`,
							title: seat.isHostMuted ? "Muted & Locked by Host/Mod" : seat.isMuted ? "Mic Muted" : "Mic Live",
							children: seat.isHostMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2 h-2 text-amber-300" }) : seat.isMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-2.5 h-2.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-2.5 h-2.5" })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `${seatVipTier > 0 ? "mt-1 " : ""}${isCompact ? "text-[10.5px]" : "text-[11.5px] sm:text-[12px]"} font-semibold text-white/90 truncate text-center leading-tight tabular-nums drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] ${labelMaxWidth}`,
					title: isOccupied ? resolveSeatDisplayName(seat.user, "Guest") : `Seat ${seat.seatIndex + 1}`,
					children: isOccupied ? isMe ? "You" : resolveSeatDisplayName(seat.user, "Guest") : `${seat.seatIndex + 1}`
				}),
				isOccupied && seat.user && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-0.5 px-1.5 py-0 rounded-full bg-black/45 border border-white/10 text-amber-300 text-[7.5px] font-bold leading-tight tabular-nums",
					title: "Session gift coins received",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🎁" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatSeatGiftCoins(getUserSessionGiftCoins(seat.user.id)) })]
				})
			]
		}, seat.seatIndex);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full h-full pb-24 bg-[#09070F] text-white overflow-y-auto overscroll-contain",
		children: [
			toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed top-14 left-1/2 -translate-x-1/2 z-[70] px-4 py-2 rounded-full bg-[#180E2C]/95 border border-[#A855F7]/40 text-white text-xs font-bold shadow-2xl backdrop-blur-md flex items-center gap-2 pointer-events-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: toastMessage })]
			}),
			forceDiscoveryView && activePartyRoom && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4 pt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setIsPartyMinimized(false);
						setCurrentScreen("party_room");
					},
					className: "w-full px-3.5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600/30 via-purple-600/30 to-fuchsia-600/30 border border-emerald-400/40 flex items-center justify-between gap-2 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs font-black text-white truncate",
								children: ["Active BROAD: ", activePartyRoom.title || "Party Room"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] text-emerald-200/90",
								children: "Voice is live in background • Tap to expand room"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "px-2.5 py-1 rounded-full bg-emerald-500 text-black text-[10px] font-black shrink-0",
						children: "Return"
					})]
				})
			}),
			broadAdminConfig.announcementBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4 pt-2.5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-3.5 py-2 rounded-2xl bg-amber-500/12 border border-amber-400/30 text-amber-200 text-xs font-semibold flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: broadAdminConfig.announcementBanner
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4 pt-3 pb-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative rounded-3xl p-4.5 overflow-hidden bg-gradient-to-r from-[#200A45] via-[#35105E] to-[#160B2A] border border-[#EC4899]/30 shadow-2xl shadow-purple-950/60",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -right-8 -top-8 w-44 h-44 rounded-full bg-gradient-to-br from-[#EC4899]/30 via-[#A855F7]/25 to-transparent blur-2xl pointer-events-none animate-pulse" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -left-10 -bottom-10 w-36 h-36 rounded-full bg-[#3B82F6]/20 blur-2xl pointer-events-none" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute top-2 right-24 text-lg animate-bounce duration-1000 opacity-60 pointer-events-none",
							children: "🎵"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute bottom-12 right-28 text-sm animate-bounce duration-700 opacity-70 pointer-events-none",
							children: "🎶"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute top-8 right-12 text-xs text-amber-300 animate-pulse pointer-events-none",
							children: "✨"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute right-3 bottom-3 flex items-center pointer-events-none",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-20 h-20 sm:w-22 sm:h-22",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-0 rounded-full border-4 border-dashed border-[#EC4899]/50 animate-spin-slow opacity-80 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disc3, { className: "w-full h-full text-zinc-900/40" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-2 rounded-full p-[2px] bg-gradient-to-tr from-[#EC4899] via-amber-400 to-[#7928CA] shadow-xl",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=400&q=80",
											alt: "Party Singer",
											className: "w-full h-full rounded-full object-cover"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute -bottom-1 -left-1 w-6 h-6 rounded-full bg-gradient-to-r from-[#EC4899] to-[#7928CA] border-2 border-[#160B2A] flex items-center justify-center shadow-lg",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-3.5 h-3.5 text-white animate-pulse" })
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 max-w-[210px]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-1.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2 py-0.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#7928CA] text-[9px] font-black uppercase tracking-wider text-white shadow-xs flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-2.5 h-2.5 text-yellow-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "VOICE & SINGING LOUNGE" })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-base sm:text-lg font-black text-white mt-1.5 leading-snug tracking-tight",
									children: "Drop into Live Voice Parties 🎤"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10.5px] text-zinc-300 mt-1 leading-relaxed",
									children: "Live singing, DJ beats & fun banter across 4, 8 & 15-seat lounges!"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: handleTryCreatePartyRoom,
										className: "px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white text-[11px] font-black shadow-lg shadow-[#7928CA]/40 hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Create" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => openLeaderboard("hourly"),
										className: "px-3.5 py-1.5 rounded-xl bg-[#1C0D36]/80 hover:bg-[#2A144E] text-amber-300 border border-amber-400/40 text-[11px] font-black shadow-md hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-3.5 h-3.5 text-amber-400 fill-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Top 100" })]
									})]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4 py-2 flex items-center gap-2 overflow-x-auto scrollbar-none",
				children: [
					{
						id: "Trending",
						label: "🔥 Trending",
						isSpecial: true
					},
					{
						id: "All",
						label: "🌟 All Parties",
						isSpecial: true
					},
					{
						id: "Global",
						label: "🌐 Global",
						isCountry: true
					},
					{
						id: "Pakistan",
						label: "🇵🇰 Pakistan",
						isCountry: true
					},
					{
						id: "UAE",
						label: "🇦🇪 UAE",
						isCountry: true
					},
					{
						id: "Saudi Arabia",
						label: "🇸🇦 Saudi",
						isCountry: true
					}
				].map((tab) => {
					const isSelected = activeCategory === tab.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setActiveCategory(tab.id),
						className: `px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-all flex items-center gap-1.5 ${isSelected ? "bg-gradient-to-r from-[#7928CA] to-[#A855F7] text-white shadow-md shadow-[#7928CA]/40 scale-102" : "bg-[#160E2A] text-zinc-400 hover:text-white border border-[#A855F7]/15"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label })
					}, tab.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-2 space-y-4",
				children: [(activeCategory === "Trending" || activeCategory === "All") && filteredRooms.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] font-black tracking-wider uppercase text-amber-300 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3.5 h-3.5 text-amber-400 fill-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "TOP TRENDING PARTIES" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] text-zinc-400 font-semibold",
							children: "By Gifts & Viewers"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2.5",
						children: filteredRooms.slice(0, 2).map((room, rankIdx) => {
							const roomSeats = Array.isArray(room.seats) ? room.seats : [];
							const filledSeats = roomSeats.filter((s) => s.user !== null).length;
							const displayViewers = Math.max(0, Number(room.activeViewers) || 0);
							const isTop1 = rankIdx === 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => handleAttemptJoinPartyRoom(room),
								className: `relative p-3.5 sm:p-4 rounded-2xl cursor-pointer transform hover:-translate-y-0.5 transition-all shadow-xl overflow-hidden ${isTop1 ? "bg-gradient-to-r from-[#2B104A] via-[#1F0C3B] to-[#140A28] border-2 border-amber-400/60 shadow-amber-500/10" : "bg-gradient-to-r from-[#20103A] to-[#120824] border border-[#EC4899]/50 shadow-pink-500/10"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute top-0 right-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `px-3 py-1 rounded-bl-2xl text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-md ${isTop1 ? "bg-gradient-to-r from-amber-400 to-yellow-500 text-amber-950 font-black" : "bg-gradient-to-r from-[#EC4899] to-[#7928CA] text-white font-bold"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isTop1 ? "👑 TOP 1" : "🥈 TOP 2" })
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-start justify-between mb-2.5 pr-20",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: getHdImageUrl(room.coverImageUrl || room.host.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
														alt: room.host.displayName,
														className: `w-13 h-13 sm:w-14 sm:h-14 rounded-2xl object-cover shadow-md ${isTop1 ? "border-2 border-amber-400 shadow-amber-400/20" : "border-2 border-[#EC4899] shadow-pink-500/20"}`
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "absolute -top-1 -left-1 px-1 py-0.2 rounded bg-black/80 border border-white/20 text-[7.5px] font-black text-amber-300",
														children: "HD"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#EC4899] flex items-center justify-center shadow-sm",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-2.5 h-2.5 text-white" })
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "text-sm font-bold text-white max-w-[150px] truncate",
														children: room.title
													}),
													room.isPrivate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "px-1.5 py-0.5 rounded-full bg-amber-500/25 border border-amber-400/45 text-amber-200 text-[9px] font-black inline-flex items-center gap-0.5 shrink-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5" }), "Private"]
													}),
													room.countryFlag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs",
														children: room.countryFlag
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-zinc-300 mt-0.5 flex items-center gap-1.5 flex-wrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Host: ", room.host.displayName] }), room.isHostPresent === false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-1.5 py-0.2 rounded-full bg-rose-600/90 text-white text-[9px] font-extrabold animate-pulse",
													children: "Host Left • Closing"
												})]
											})] })]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between pt-2 border-t border-white/10",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[10px] font-bold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🎁" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [(room.totalGiftCoins || 0) > 999 ? `${((room.totalGiftCoins || 0) / 1e3).toFixed(1)}k` : room.totalGiftCoins || 0, " Coins"] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-zinc-300 text-[10px] font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3 h-3 text-[#A855F7]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: displayViewers })]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center -space-x-1.5",
											children: [roomSeats.filter((s) => s.user !== null).slice(0, 4).map((seat, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: safeImageSrc(seat.user.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
												alt: "Guest",
												className: "w-5 h-5 rounded-full object-cover border border-[#140C26]"
											}, i)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[9.5px] text-[#C084FC] font-semibold ml-2",
												children: [Math.max(0, (room.level === 1 ? 4 : room.level === 3 ? 15 : 8) - filledSeats), " seats left"]
											})]
										})]
									})
								]
							}, room.id);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between mb-2 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-bold tracking-wider uppercase text-zinc-400",
							children: activeCategory === "Trending" ? "More Live Parties" : activeCategory === "All" ? "All Party Rooms" : `${activeCategory} Voice Parties`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[10px] text-[#C084FC] font-semibold",
							children: [(activeCategory === "Trending" ? filteredRooms.slice(2) : filteredRooms).length, " active"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2.5",
						children: (activeCategory === "Trending" ? filteredRooms.slice(2) : filteredRooms).map((room) => {
							const roomSeats = Array.isArray(room.seats) ? room.seats : [];
							const filledSeats = roomSeats.filter((s) => s.user !== null).length;
							const displayViewers = Math.max(0, Number(room.activeViewers) || 0);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => handleAttemptJoinPartyRoom(room),
								className: "p-3.5 rounded-2xl bg-[#140C26] border border-[#A855F7]/20 hover:border-[#A855F7]/50 shadow-lg cursor-pointer transform hover:-translate-y-0.5 transition-all",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between mb-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: getHdImageUrl(room.coverImageUrl || room.host.avatar, DEFAULT_AVATAR_URL),
													alt: room.host.displayName,
													className: "w-11 h-11 rounded-2xl object-cover border border-[#A855F7]"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "absolute -top-1 -left-1 px-1 py-0.2 rounded bg-black/80 border border-white/20 text-[7.5px] font-black text-amber-300",
													children: "HD"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#EC4899] flex items-center justify-center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-2.5 h-2.5 text-white" })
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "text-sm font-bold text-white max-w-[150px] truncate",
													children: room.title
												}),
												room.isPrivate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "px-1.5 py-0.5 rounded-full bg-amber-500/25 border border-amber-400/45 text-amber-200 text-[9px] font-black inline-flex items-center gap-0.5 shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5" }), "Private"]
												}),
												room.countryFlag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs",
													children: room.countryFlag
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-zinc-400 mt-0.5 flex items-center gap-1.5 flex-wrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Host: ", room.host.displayName] }), room.isHostPresent === false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-1.5 py-0.2 rounded-full bg-rose-600/90 text-white text-[9px] font-extrabold animate-pulse",
												children: "Host Left • Closing"
											})]
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1F1238] border border-white/5 text-[10px] text-zinc-300 font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3 h-3 text-[#A855F7]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: displayViewers })]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between pt-2 border-t border-white/5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `px-2 py-0.5 rounded-full text-[9px] font-black ${room.level === 4 ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : room.level === 3 ? "bg-amber-500/20 text-amber-300 border border-amber-500/30" : room.level === 2 ? "bg-pink-500/20 text-pink-300 border border-pink-500/30" : "bg-purple-500/20 text-purple-300 border border-purple-500/30"}`,
												children: room.level === 4 ? "16 Seats" : room.level === 3 ? "12 Seats" : room.level === 2 ? "8 Seats" : "4 Seats"
											}),
											room.totalGiftCoins ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1 px-1.5 py-0.2 rounded-full bg-amber-400/10 text-amber-300 text-[8.5px] font-bold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🎁" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: room.totalGiftCoins > 999 ? `${(room.totalGiftCoins / 1e3).toFixed(1)}k` : room.totalGiftCoins })]
											}) : null,
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center -space-x-2",
												children: [roomSeats.filter((s) => s.user !== null).slice(0, 4).map((seat, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: safeImageSrc(seat.user.avatar, DEFAULT_AVATAR_URL),
													alt: "Guest",
													className: "w-5 h-5 rounded-full object-cover border-2 border-[#140C26]"
												}, i)), filledSeats > 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "w-5 h-5 rounded-full bg-zinc-800 text-[8.5px] font-bold text-white flex items-center justify-center border-2 border-[#140C26]",
													children: ["+", filledSeats - 4]
												})]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] text-[#C084FC] font-semibold",
										children: [Math.max(0, (room.level === 1 ? 4 : room.level === 3 ? 15 : 8) - filledSeats), " open seats left →"]
									})]
								})]
							}, room.id);
						})
					}),
					filteredRooms.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 p-6 rounded-2xl bg-[#140C26]/80 border border-[#A855F7]/20 text-center space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-11 h-11 rounded-2xl bg-[#7928CA]/20 border border-[#A855F7]/30 flex items-center justify-center mx-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-5 h-5 text-[#EC4899]" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-white",
								children: "No Party"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400",
								children: "No active party rooms right now. Start your own 4, 8, or 15-seat voice lounge and invite friends!"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleTryCreatePartyRoom,
								className: "px-4 py-2 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold shadow-md cursor-pointer",
								children: "+ Create Party Room"
							})
						]
					})
				] })]
			}),
			showCreateModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-3xl bg-[#150D2B] border border-[#A855F7]/40 p-5 sm:p-6 shadow-2xl my-auto animate-in fade-in zoom-in-95 duration-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between pb-3 border-b border-white/10 mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-base sm:text-lg font-black text-white flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-5 h-5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Create Party Room" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-400 mt-0.5",
							children: "Host an audio & music lounge for friends"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-end",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[9px] text-zinc-400 font-bold uppercase tracking-wider",
								children: "Your Level"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "px-2 py-0.5 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-[11px] font-black shadow-sm",
								children: ["Lv.", currentUser.level]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs text-zinc-300 font-bold block mb-1",
								children: "Room Title"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: newRoomTitle,
								onChange: (e) => setNewRoomTitle(e.target.value),
								placeholder: "e.g. Acoustic & Late Night Jam 💜",
								className: "w-full h-10 px-3.5 rounded-xl bg-[#0C061A] border border-[#A855F7]/30 text-white text-xs sm:text-sm focus:border-[#EC4899] focus:outline-none"
							})] }),
							broadAdminConfig.allowPrivateRooms !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs text-zinc-300 font-bold block",
										children: "Room Access Mode"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setCreateIsPrivate(false);
												setCreateRoomPassword("");
											},
											className: `h-10 rounded-xl border text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${!createIsPrivate ? "bg-emerald-500/20 border-emerald-400/60 text-emerald-200" : "bg-[#0C061A] border-white/10 text-zinc-400 hover:text-white"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Public Room" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setCreateIsPrivate(true),
											className: `h-10 rounded-xl border text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${createIsPrivate ? "bg-amber-500/20 border-amber-400/60 text-amber-200" : "bg-[#0C061A] border-white/10 text-zinc-400 hover:text-white"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Private Room" })]
										})]
									}),
									createIsPrivate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: showCreateRoomPassword ? "text" : "password",
											value: createRoomPassword,
											onChange: (e) => setCreateRoomPassword(e.target.value),
											placeholder: "Set room password (min 4 characters)...",
											maxLength: 32,
											className: "w-full h-10 pl-3.5 pr-10 rounded-xl bg-[#0C061A] border border-amber-400/40 text-white text-xs sm:text-sm focus:border-amber-300 focus:outline-none"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setShowCreateRoomPassword((v) => !v),
											className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white",
											"aria-label": "Toggle room password visibility",
											children: showCreateRoomPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs text-zinc-300 font-bold block mb-1.5",
									children: "Room Cover Photo"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: roomCoverInputRef,
									type: "file",
									accept: "image/*",
									className: "hidden",
									onChange: (e) => {
										const file = e.target.files?.[0];
										if (!file) return;
										if (!file.type.startsWith("image/")) {
											showToast("Please select an image file.");
											return;
										}
										if (file.size > 5242880) {
											showToast("Cover image must be 5 MB or smaller.");
											return;
										}
										setIsUploadingRoomCover(true);
										uploadPartyRoomCover(file).then((url) => {
											setNewRoomCover(url);
											showToast("Room cover uploaded successfully.");
										}).catch((error) => showToast(error instanceof Error ? error.message : "Cover upload failed.")).finally(() => setIsUploadingRoomCover(false));
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => roomCoverInputRef.current?.click(),
									disabled: isUploadingRoomCover,
									className: "w-full h-20 rounded-xl overflow-hidden border border-[#A855F7]/35 bg-[#0C061A] flex items-center gap-3 text-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: safeImageSrc(newRoomCover || currentUser.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
										alt: "Selected room cover",
										className: "w-28 h-20 object-cover"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-xs font-bold text-white",
											children: isUploadingRoomCover ? "Uploading cover…" : newRoomCover ? "Cover selected" : "Use a room cover"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[10px] text-zinc-400 mt-1",
											children: newRoomCover ? "Tap to change image" : "Optional • Defaults to your profile photo"
										})]
									})]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between mb-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs text-zinc-300 font-bold",
										children: "Room Background (Behind Seats)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-[#C084FC]",
										children: customPartyBg ? "Custom Gallery" : `${PARTY_BACKGROUND_CATALOG.length} PNGs + Gallery`
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: createCustomBgInputRef,
									type: "file",
									accept: "image/*",
									onChange: handleSelectCustomPartyBg,
									className: "hidden"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isUploadingCustomBg,
										onClick: () => createCustomBgInputRef.current?.click(),
										className: `relative w-16 h-24 rounded-xl overflow-hidden shrink-0 border flex flex-col items-center justify-center gap-1 text-center transition-all cursor-pointer ${customPartyBg ? "border-[#EC4899] ring-2 ring-[#EC4899]/50 bg-[#1A1035]" : "border-dashed border-[#A855F7]/60 bg-[#140B29] hover:border-[#EC4899]"}`,
										children: customPartyBg ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: customPartyBg,
												alt: "Custom gallery background",
												className: "absolute inset-0 w-full h-full object-cover"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute top-1 right-1 w-4 h-4 rounded-full bg-[#EC4899] flex items-center justify-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 text-white" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "relative mt-auto pb-1 px-1 text-[9px] font-bold text-white truncate w-full",
												children: isUploadingCustomBg ? "Saving…" : "Gallery"
											})
										] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9px] font-bold text-zinc-200 leading-tight px-1",
											children: isUploadingCustomBg ? "Saving…" : "Gallery Upload"
										})] })
									}), PARTY_BACKGROUND_CATALOG.map((bg) => {
										const isSelected = !customPartyBg && roomBackground === bg.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												customBgUploadSeqRef.current += 1;
												pendingCustomBgUploadRef.current = null;
												setIsUploadingCustomBg(false);
												setRoomBackground(bg.id);
												setCustomPartyBg(null);
												try {
													window.localStorage.setItem("alphamate_party_bg_theme", bg.id);
													window.localStorage.removeItem("alphamate_custom_party_bg");
												} catch {}
											},
											className: `relative w-16 h-24 rounded-xl overflow-hidden shrink-0 border transition-all cursor-pointer ${isSelected ? "border-[#EC4899] ring-2 ring-[#EC4899]/50" : "border-white/10 hover:border-white/30"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: bg.imageUrl,
													alt: bg.name,
													loading: "lazy",
													className: "absolute inset-0 w-full h-full object-cover"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" }),
												isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "absolute top-1 right-1 w-4 h-4 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] flex items-center justify-center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 text-white" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "absolute inset-x-0 bottom-0 p-1 text-[8.5px] font-bold text-white truncate",
													children: bg.name
												})
											]
										}, bg.id);
									})]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs text-zinc-300 font-bold block mb-1.5",
								children: "Category"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-5 gap-1.5",
								children: [
									"Music",
									"Chat",
									"Singing",
									"Gaming",
									"Dating"
								].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCreateCategory(cat),
									className: `py-1.5 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${createCategory === cat ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "bg-[#0E071F] text-zinc-400 border border-white/5 hover:text-white"}`,
									children: cat
								}, cat))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs text-zinc-300 font-bold",
									children: "Select Room Size & Capacity"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-[#C084FC]",
									children: "4 Capacity Levels"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2.5",
								children: PARTY_TIER_SETTINGS.map((tier) => {
									const isUnlocked = currentUser.level >= tier.requiredLevel;
									const isSelected = createRoomLevel === tier.level;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: () => {
											if (!isUnlocked) {
												showToast(`🔒 ${tier.name} requires Level ${tier.requiredLevel}! Your current level is Lv.${currentUser.level}.`);
												return;
											}
											setCreateRoomLevel(tier.level);
										},
										className: `relative p-3 rounded-2xl border transition-all cursor-pointer ${isSelected && isUnlocked ? "bg-gradient-to-r from-[#2A124D] to-[#1E0E38] border-[#EC4899] shadow-lg shadow-[#EC4899]/20 ring-1 ring-[#EC4899]" : isUnlocked ? "bg-[#0F0721] border-white/10 hover:border-white/30" : "bg-black/40 border-white/5 opacity-65 cursor-not-allowed"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xl sm:text-2xl",
													children: tier.icon
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 flex-wrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
														className: "text-xs sm:text-sm font-black text-white",
														children: tier.name
													}), tier.subLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[10px] text-zinc-400 font-medium",
														children: [
															"(",
															tier.subLabel,
															")"
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] text-zinc-400 mt-0.5",
													children: tier.tagline
												})] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col items-end gap-1 shrink-0 ml-2",
												children: [isUnlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `px-2 py-0.5 rounded-full text-[9px] font-black ${tier.level === 1 ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : "bg-[#7928CA]/30 text-[#C084FC] border border-[#A855F7]/30"}`,
													children: tier.level === 1 ? "FREE (Lv. 0)" : `UNLOCKED (Lv.${tier.requiredLevel}+)`
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 text-[9px] font-bold border border-zinc-700 flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Req Lv.", tier.requiredLevel] })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-0.5",
													children: isUnlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: `w-4 h-4 rounded-full border flex items-center justify-center transition-all ${isSelected ? "border-[#EC4899] bg-[#EC4899]" : "border-zinc-500 bg-transparent"}`,
														children: isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 text-white" })
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[9.5px] text-amber-300/80 font-semibold",
														children: [
															"Lv.",
															currentUser.level,
															"/",
															tier.requiredLevel
														]
													})
												})]
											})]
										}), !isUnlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 pt-1.5 border-t border-white/5 flex items-center justify-between text-[9.5px] text-zinc-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1 text-amber-300/90 font-medium",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Locked for your current level" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Need +",
												tier.requiredLevel - currentUser.level,
												" Levels to Unlock"
											] })]
										})]
									}, tier.level);
								})
							})] }),
							!(firebaseUser || auth.currentUser) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-xl bg-amber-500/10 border border-amber-400/35 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-amber-200 font-semibold leading-snug",
									children: createRoomError || "Sign in with Google or Email first to host a live Party Room."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isSigningInToHost,
										onClick: async () => {
											setIsSigningInToHost(true);
											setCreateRoomError(null);
											const res = await loginWithFirebaseGoogle({ skipRedirect: true });
											setIsSigningInToHost(false);
											if (!res.success) setCreateRoomError(res.error || "Google sign-in did not complete. Please allow popups or sign in with Email.");
											else showToast("Signed in! Tap Launch Room to go live.");
										},
										className: "flex-1 h-8 rounded-lg bg-white text-zinc-900 text-[11px] font-bold hover:bg-zinc-100 disabled:opacity-60 cursor-pointer",
										children: isSigningInToHost ? "Signing in..." : "Continue with Google"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setShowCreateModal(false);
											setCreateRoomError(null);
											setCurrentScreen("signin");
										},
										className: "h-8 px-3 rounded-lg bg-purple-600/30 border border-purple-400/40 text-purple-100 text-[11px] font-bold hover:bg-purple-600/50 cursor-pointer",
										children: "Email Sign In"
									})]
								})]
							}),
							createRoomError && (firebaseUser || auth.currentUser) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-[11px] font-semibold",
								children: createRoomError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setCreateRoomError(null);
										setShowCreateModal(false);
									},
									className: "flex-1 h-11 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-semibold cursor-pointer hover:bg-zinc-700 transition-all",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: isLaunchingRoom,
									onClick: async () => {
										const fbUser = auth.currentUser;
										if (!fbUser) {
											const msg = "Please sign in first to host a Party Room.";
											setCreateRoomError(msg);
											showToast(msg);
											return;
										}
										if (isUploadingRoomCover) {
											showToast("Please wait for the room cover upload to finish.");
											return;
										}
										const selectedTier = PARTY_TIER_SETTINGS.find((t) => t.level === createRoomLevel) || PARTY_TIER_SETTINGS[0];
										if (currentUser.level < selectedTier.requiredLevel) {
											showToast(`🔒 ${selectedTier.name} is locked! Launching with 1 Host + 4 Seats.`);
											setCreateRoomLevel(1);
										}
										const finalLevel = currentUser.level >= selectedTier.requiredLevel ? createRoomLevel : 1;
										const finalTier = PARTY_TIER_SETTINGS.find((t) => t.level === finalLevel);
										const initialSeats = [...Array.from({ length: finalTier.guestCount }, (_, i) => ({
											seatIndex: i,
											user: null,
											isMuted: false,
											isHostMuted: false,
											isLocked: false,
											isSpeaking: false,
											receivedCoins: 0
										})), {
											seatIndex: 100,
											user: null,
											isMuted: false,
											isHostMuted: false,
											isLocked: true,
											isVipGuest: true,
											isSpeaking: false,
											receivedCoins: 0
										}];
										if (createIsPrivate && createRoomPassword.trim().length < 4) {
											const msg = "Private Room password must be at least 4 characters.";
											setCreateRoomError(msg);
											showToast(msg);
											return;
										}
										const normalizedHost = {
											...currentUser,
											id: fbUser.uid
										};
										const canonicalRoomId = getCanonicalPartyRoomId(fbUser.uid);
										setIsLaunchingRoom(true);
										setCreateRoomError(null);
										try {
											let finalIsPrivate = false;
											let finalPasswordVersion = 0;
											if (createIsPrivate) {
												const privacyRes = await configurePartyRoomPrivacy({
													roomId: canonicalRoomId,
													isPrivate: true,
													password: createRoomPassword.trim()
												});
												if (!privacyRes.success) {
													const errMsg = privacyRes.error || "Could not configure Private Room password.";
													setCreateRoomError(errMsg);
													showToast(errMsg);
													return;
												}
												finalIsPrivate = true;
												finalPasswordVersion = privacyRes.passwordVersion;
												setHostLastSavedRoomPassword(createRoomPassword.trim());
											} else {
												configurePartyRoomPrivacy({
													roomId: canonicalRoomId,
													isPrivate: false
												}).catch(() => {});
												setHostLastSavedRoomPassword("");
											}
											let resolvedCustomBgForLaunch = customPartyBg && (customPartyBg.startsWith("https://") || customPartyBg.startsWith("/uploads/party-backgrounds/")) ? resolvePartyMediaUrl(customPartyBg) : "";
											if (pendingCustomBgUploadRef.current) {
												showToast("Uploading custom background…");
												const awaitedUrl = await pendingCustomBgUploadRef.current.catch(() => null);
												if (awaitedUrl && (awaitedUrl.startsWith("https://") || awaitedUrl.startsWith("/uploads/party-backgrounds/"))) resolvedCustomBgForLaunch = resolvePartyMediaUrl(awaitedUrl);
											}
											const selectedBgTheme = isValidPartyBackgroundTheme(roomBackground) ? roomBackground : "moon_express";
											const newParty = {
												id: canonicalRoomId,
												title: newRoomTitle || `${normalizedHost.displayName}'s Lounge 💜`,
												host: normalizedHost,
												announcement: `Welcome to our ${finalTier.name} Audio Lounge! Tap an open seat to talk.`,
												category: createCategory,
												activeViewers: 1,
												isHostPresent: true,
												backgroundTheme: selectedBgTheme,
												customBackgroundUrl: resolvedCustomBgForLaunch,
												backgroundUpdatedAtMs: Date.now(),
												seatTheme: isValidPartySeatTheme(seatTheme) ? seatTheme : "diamond_ice_blue",
												isMusicPlaying: false,
												musicTrackIndex: 0,
												level: finalLevel,
												isActive: true,
												isPrivate: finalIsPrivate,
												passwordVersion: finalPasswordVersion,
												totalGiftCoins: 0,
												coverImageUrl: newRoomCover || normalizedHost.avatar,
												seats: initialSeats
											};
											const res = await createPartyRoom(newParty);
											if (res.success) saveHostPartySettingsToFirestore(fbUser.uid, {
												backgroundTheme: selectedBgTheme,
												customBackgroundUrl: resolvedCustomBgForLaunch
											}).catch(() => {});
											if (!res.success) {
												const errMsg = res.error || "Could not launch Party Room.";
												setCreateRoomError(errMsg);
												showToast(errMsg);
												return;
											}
											setShowCreateModal(false);
											setCreateIsPrivate(false);
											setCreateRoomPassword("");
											if (res.alreadyExists) showToast("آپ کا پارٹی روم پہلے سے چل رہا ہے! آپ کو اسی روم میں لے جایا جا رہا ہے 🎙️");
											else showToast(finalIsPrivate ? `🔒 Private ${finalTier.name} Created Successfully!` : `🎉 ${finalTier.name} Created Successfully! 🚀`);
										} catch (launchErr) {
											const errMsg = launchErr?.message || "Could not launch Party Room. Please try again.";
											setCreateRoomError(errMsg);
											showToast(errMsg);
										} finally {
											setIsLaunchingRoom(false);
										}
									},
									className: "flex-1 h-11 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold shadow-lg shadow-[#7928CA]/30 hover:brightness-110 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-60",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isLaunchingRoom ? "Launching..." : "Launch Room" })]
								})]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyLeaderboardModal, {
				isOpen: showLeaderboardModal,
				onClose: () => setShowLeaderboardModal(false),
				currentUser,
				sessionGivers: partyGivers,
				topOverall: topOverallRankings,
				dailyTopGivers,
				topHosts: topPartyHosts,
				activeRoomTitle: "Global Voice Parties",
				onSelectUser: (targetUser) => {
					setShowLeaderboardModal(false);
					setSelectedUserForActionSheet(targetUser);
					setShowUserActionSheet(true);
				},
				onOpenGiftDrawer: () => {
					setShowLeaderboardModal(false);
					if (filteredRooms[0]) {
						handleAttemptJoinPartyRoom(filteredRooms[0]);
						setShowGiftDrawer(true);
					}
				}
			}),
			pendingPrivateRoom && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyPrivatePasswordModal, {
				room: pendingPrivateRoom,
				onVerified: (verifiedRoom) => {
					setPendingPrivateRoom(null);
					openPartyRoom(verifiedRoom);
				},
				onClose: () => setPendingPrivateRoom(null)
			})
		]
	});
};
export { PARTY_TIER_SETTINGS, PartyRoomsScreen, VIP_GUEST_SEAT_INDEX, getNormalSeatCountForLevel };
