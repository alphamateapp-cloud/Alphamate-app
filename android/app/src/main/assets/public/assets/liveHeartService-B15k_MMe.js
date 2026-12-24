import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { o as safeImageSrc } from "./imageHd-D9_FUHqa.js";
import { At as increment, Dt as doc, Et as collection, Mt as serverTimestamp, _t as query, ft as onSnapshot, it as addDoc, ot as getDoc, pt as orderBy, ut as limit, yt as setDoc } from "./vendor-firebase-UUq_qwwi.js";
import { H as isFirestoreQuotaExceededError, Ht as subscribeToPublicUserProfile, P as handleFirestoreError, Q as notifyFirestoreQuotaExceeded, V as isFirestoreQuotaExceeded, _ as db, _n as resolveUserBlueTickVerified, a as OperationType, d as auth } from "./firebase-DlDK1w4m.js";
import { A as syncAdminGiftsCache, C as getGiftPrimaryAnimationUrl, E as isGiftAnimationCached, S as getGiftMediaCacheSnapshot, j as warmGiftForInstantPlayback, k as subscribeGiftMediaCache } from "./giftAnimationEngine-CDFZxloI.js";
import { Cn as ExternalLink, G as Shield, Jn as ChevronRight, Jt as Layers, K as ShieldCheck, Mt as MessageCircle, Ot as Mic, P as Sparkles, Pn as Copy, Rn as Clock, Ut as ListOrdered, Zn as Check, _ as UserPlus, d as Video, fn as Flame, h as UserX, hr as ArrowUp, jn as Crown, kt as MicOff, on as Gift, p as Users, r as X, tt as Search, ur as Ban, v as UserCheck, yr as ArrowDown } from "./vendor-icons-B3JCwiKM.js";
import { K as fetchUserFollowCounts, Ot as realtimeSocket, _t as getPartyRoomAccessToken, c as copyToClipboard, s as LevelBadgeIcon } from "./index-CVvnlJa1.js";
import { r as VerificationTicks } from "./VerificationTicks-Cb3H9vhz.js";
import { t as LinkedBioText } from "./bioLinkHelper-DyKD9ZDy.js";
import { n as VipAvatarFrame } from "./VipAvatarFrame-Ck0_Vca9.js";
import { n as GiftCacheBar, r as GiftIconImage, t as GiftCacheBadge } from "./GiftBoxMedia-OFXS24BQ.js";
// src/components/live/UserActionSheetModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var UserActionSheetModal = ({ user, isOpen, onClose, isViewerHost, isViewerModerator, hostUser, moderatorIds = [], onToggleModerator, onKickUser, onBlockUser, isSeated = false, seatIndex = null, isSeatMuted = false, isSeatHostMuted = false, onToggleSeatMic, onRemoveFromSeat, onSendGift, onDirectMessage, onVisitProfile, isFollowing = false, followsMe = false, onToggleFollow, currentUserId, canInviteAsGuest = false, isAlreadyLiveGuest = false, hasPendingGuestInvite = false, liveGuestSlotsFull = false, liveGuestCount = 0, onInviteAsGuest }) => {
	const [copiedId, setCopiedId] = (0, import_react.useState)(false);
	const [showConfirmKick, setShowConfirmKick] = (0, import_react.useState)(false);
	const [showConfirmBlock, setShowConfirmBlock] = (0, import_react.useState)(false);
	const [liveProfile, setLiveProfile] = (0, import_react.useState)(null);
	const [followCounts, setFollowCounts] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!isOpen || !user?.id) {
			setLiveProfile(null);
			setFollowCounts(null);
			return;
		}
		let cancelled = false;
		setLiveProfile(null);
		setFollowCounts(null);
		const unsub = subscribeToPublicUserProfile(user.id, (data) => {
			if (!cancelled && data) setLiveProfile(data);
		});
		fetchUserFollowCounts(user.id).then((res) => {
			if (!cancelled) setFollowCounts(res);
		}).catch(() => {});
		return () => {
			cancelled = true;
			unsub();
		};
	}, [
		isOpen,
		user?.id,
		isFollowing
	]);
	if (!isOpen) return null;
	const displayUser = {
		...user,
		displayName: String(liveProfile?.displayName || user.displayName || "Alpha Mate"),
		username: String(liveProfile?.username || user.username || "user"),
		uniqueId: String(liveProfile?.uniqueId || user.uniqueId || user.id),
		avatar: safeImageSrc(liveProfile?.avatar || liveProfile?.photoURL || user.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
		bio: liveProfile?.bio !== void 0 ? String(liveProfile.bio || "") : user.bio || "",
		level: Math.max(0, Number(liveProfile?.level ?? user.level ?? 0)),
		vipTier: Math.max(0, Number(liveProfile?.vipTier ?? user.vipTier ?? 0)),
		likesCount: Math.max(0, Number(liveProfile?.likesCount ?? user.likesCount ?? 0)),
		followersCount: Math.max(0, Number(followCounts ? followCounts.followersCount : liveProfile?.followersCount ?? user.followersCount ?? 0)),
		followingCount: Math.max(0, Number(followCounts ? followCounts.followingCount : liveProfile?.followingCount ?? user.followingCount ?? 0)),
		isVerified: liveProfile ? resolveUserBlueTickVerified(liveProfile, false) : resolveUserBlueTickVerified(user, false),
		isAccountVerified: false,
		country: liveProfile?.country ?? user.country,
		countryFlag: liveProfile?.countryFlag ?? user.countryFlag,
		familyCrew: liveProfile?.familyCrew ?? user.familyCrew
	};
	const isMe = currentUserId === displayUser.id;
	const isTargetHost = hostUser ? hostUser.id === displayUser.id || hostUser.displayName === displayUser.displayName : displayUser.isHost;
	const isTargetModerator = moderatorIds.includes(displayUser.id);
	const canModerate = (isViewerHost || isViewerModerator) && !isTargetHost && !isMe;
	const isModeratorLimitReached = moderatorIds.length >= 10 && !isTargetModerator;
	const handleCopyId = async () => {
		if (await copyToClipboard(displayUser.uniqueId || displayUser.id)) {
			setCopiedId(true);
			setTimeout(() => setCopiedId(false), 2e3);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 w-full max-w-sm rounded-t-3xl sm:rounded-3xl bg-[#130B24] border border-[#A855F7]/30 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 w-full bg-gradient-to-r from-[#7928CA] via-[#EC4899] to-[#38BDF8]" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 pt-3 pb-2 flex items-center justify-between border-b border-white/10 bg-[#170E2C]/80",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-black tracking-wide text-zinc-300",
								children: "USER PROFILE & CONTROLS"
							}),
							isTargetHost && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[9px] font-black border border-amber-400/30 flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-2.5 h-2.5" }), " Host"]
							}),
							isTargetModerator && !isTargetHost && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[9px] font-black border border-cyan-400/30 flex items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-2.5 h-2.5" }),
									" MOD (",
									moderatorIds.length,
									"/10)"
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 overflow-y-auto space-y-4 scrollbar-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3.5 p-3 rounded-2xl bg-white/5 border border-white/10 relative overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
									avatarUrl: displayUser.avatar,
									vipTier: displayUser.vipTier || 0,
									size: "md",
									showCrownBadge: isTargetHost
								}), isSeated && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center border border-white/20 shadow-md ${isSeatMuted ? "bg-rose-600 text-white" : "bg-emerald-500 text-black"}`,
									title: isSeatMuted ? "Mic Muted" : "Mic Live",
									children: isSeatMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-2.5 h-2.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-2.5 h-2.5" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 flex-wrap",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-sm font-black text-white truncate max-w-[150px]",
												children: displayUser.displayName
											}),
											displayUser.countryFlag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs",
												title: displayUser.country,
												children: displayUser.countryFlag
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationTicks, {
												isAccountVerified: Boolean(displayUser.isAccountVerified || displayUser.greenTick),
												isBlueTickVerified: Boolean(displayUser.isVerified),
												size: "sm"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 mt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: handleCopyId,
											className: "flex items-center gap-1 text-[10px] font-mono text-zinc-400 hover:text-white px-1.5 py-0.5 rounded bg-black/40 border border-white/10 cursor-pointer transition-colors",
											title: "Click to copy ID",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["ID: ", displayUser.uniqueId || displayUser.id] }), copiedId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-2.5 h-2.5 text-zinc-400" })]
										}), copiedId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9px] text-emerald-400 font-bold",
											children: "Copied!"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mt-2 flex-wrap",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
												level: displayUser.level,
												size: "sm"
											}),
											displayUser.vipTier > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "px-1.5 py-0.5 rounded bg-[#7928CA]/30 text-[#C084FC] text-[9px] font-black border border-[#A855F7]/30",
												children: ["VIP ", displayUser.vipTier]
											}) : null,
											displayUser.familyCrew && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-1.5 py-0.5 rounded bg-pink-500/20 text-pink-300 text-[8.5px] font-bold border border-pink-500/30 truncate max-w-[100px]",
												children: displayUser.familyCrew
											})
										]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-2 text-center py-2 px-3 rounded-2xl bg-black/40 border border-white/5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-black text-white",
									children: displayUser.followersCount.toLocaleString()
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[9px] text-zinc-400 font-medium",
									children: "Followers"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-black text-white",
									children: displayUser.followingCount.toLocaleString()
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[9px] text-zinc-400 font-medium",
									children: "Following"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-black text-white",
									children: displayUser.likesCount.toLocaleString()
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[9px] text-zinc-400 font-medium",
									children: "Likes"
								})] })
							]
						}),
						displayUser.bio && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							dir: "auto",
							className: "text-xs text-zinc-300 italic px-1 leading-relaxed break-words whitespace-pre-wrap",
							children: [
								"\"",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinkedBioText, { text: displayUser.bio }),
								"\""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										onClose();
										onSendGift(displayUser);
									},
									className: "h-11 rounded-xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-[#7928CA]/30 hover:brightness-110 active:scale-95 transition-all cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send Gift" })]
								}),
								!isMe ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => onToggleFollow && onToggleFollow(displayUser),
									className: `h-11 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${isFollowing && followsMe ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 hover:bg-emerald-500/30" : isFollowing ? "bg-zinc-800 text-zinc-200 border border-white/15 hover:bg-zinc-700" : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/30 active:scale-95"}`,
									children: isFollowing && followsMe ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-4 h-4 text-emerald-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Friends" })] }) : isFollowing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-4 h-4 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Following" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: followsMe ? "Follow Back" : "Follow" })] })
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-11 rounded-xl bg-zinc-800/60 border border-white/5 flex items-center justify-center text-xs text-zinc-400 font-medium",
									children: "This is you"
								}),
								!isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										onClose();
										onDirectMessage(displayUser);
									},
									className: "h-10 rounded-xl bg-[#1E1138] border border-white/10 hover:border-[#A855F7] text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Inbox" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										onClose();
										onVisitProfile(displayUser);
									},
									className: `h-10 rounded-xl bg-[#1E1138] border border-white/10 hover:border-[#A855F7] text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all ${isMe ? "col-span-2" : ""}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-4 h-4 text-cyan-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Visit Profile" })]
								})
							]
						}),
						canModerate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3 border-t border-white/10 space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] font-black text-amber-300 tracking-wider flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-3 h-3 text-amber-400" }), " MODERATION CONTROLS"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9px] text-zinc-400",
										children: isViewerHost ? "👑 Host Access" : "🛡️ Moderator Access"
									})]
								}),
								isSeated && seatIndex !== null && onToggleSeatMic && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-xl bg-[#1C1236] border border-[#A855F7]/30 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-bold text-white flex items-center gap-1.5",
											children: [isSeatMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-3.5 h-3.5 text-rose-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-3.5 h-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [seatIndex === 100 ? "VIP 1" : `Seat ${seatIndex + 1}`, " Microphone"] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => onToggleSeatMic(seatIndex),
											className: `px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${isSeatMuted ? "bg-emerald-600 hover:bg-emerald-500 text-white" : "bg-rose-600 hover:bg-rose-500 text-white"}`,
											children: isSeatMuted ? "Unmute Mic" : "Mute Mic"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[9px] text-zinc-400",
										children: isSeatMuted ? "🔒 User is locked muted by Host/Mod and cannot unmute themselves until you unmute them." : "Muting this user will lock their mic; they cannot turn it on themselves."
									})]
								}),
								isSeated && seatIndex !== null && onRemoveFromSeat && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										onClose();
										onRemoveFromSeat(seatIndex, displayUser);
									},
									className: "w-full h-10 rounded-xl bg-orange-500/15 border border-orange-500/40 text-orange-200 hover:bg-orange-500/25 font-bold text-xs flex items-center justify-between px-3 cursor-pointer transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-4 h-4 text-orange-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Remove Seat" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[9.5px] text-zinc-400",
										children: [seatIndex === 100 ? "VIP 1" : `Seat #${seatIndex + 1}`, " → Audience"]
									})]
								}),
								isViewerHost && canInviteAsGuest && onInviteAsGuest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: isAlreadyLiveGuest || hasPendingGuestInvite || liveGuestSlotsFull,
									onClick: () => {
										onClose();
										onInviteAsGuest(displayUser);
									},
									className: `w-full h-11 rounded-xl font-bold text-xs flex items-center justify-between px-3 transition-all ${isAlreadyLiveGuest ? "bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 cursor-not-allowed" : hasPendingGuestInvite ? "bg-amber-950/60 border border-amber-500/40 text-amber-300 cursor-not-allowed" : liveGuestSlotsFull ? "bg-zinc-800/60 border border-white/10 text-zinc-400 cursor-not-allowed" : "bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-700/30 hover:brightness-110 active:scale-[0.98] cursor-pointer"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [hasPendingGuestInvite ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-amber-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-4 h-4 text-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAlreadyLiveGuest ? "Already on Guest Video" : hasPendingGuestInvite ? "Guest Invitation Sent" : liveGuestSlotsFull ? "Guest Stage Full" : "Invite as Guest" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] font-black px-2 py-0.5 rounded-full bg-black/30 border border-white/15",
										children: [liveGuestCount, "/8"]
									})]
								}),
								isViewerHost && onToggleModerator && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => onToggleModerator(user.id),
									disabled: isModeratorLimitReached,
									className: `w-full h-10 rounded-xl font-bold text-xs flex items-center justify-between px-3 transition-all cursor-pointer ${isTargetModerator ? "bg-cyan-950/80 border border-cyan-500/50 text-cyan-200 hover:bg-cyan-900" : isModeratorLimitReached ? "bg-zinc-800/40 border border-white/5 text-zinc-500 cursor-not-allowed" : "bg-[#181133] border border-cyan-500/30 text-cyan-300 hover:border-cyan-400 hover:bg-cyan-950/40"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-cyan-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isTargetModerator ? "Remove Moderator" : "Make Moderator" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] text-zinc-400",
										children: [moderatorIds.length, "/10 Active"]
									})]
								}),
								onKickUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: !showConfirmKick ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setShowConfirmKick(true),
									className: "w-full h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 font-bold text-xs flex items-center justify-between px-3 cursor-pointer transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Kick from Room" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9.5px] text-zinc-400",
										children: "Cannot rejoin this live"
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-xl bg-amber-950/80 border border-amber-500/50 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-bold text-amber-200",
											children: [
												"Confirm Kick \"",
												user.displayName,
												"\"?"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[9.5px] text-zinc-300",
											children: "They will be removed immediately and blocked from re-entering during this broadcast session."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => {
													setShowConfirmKick(false);
													onClose();
													onKickUser(user.id, user.displayName);
												},
												className: "flex-1 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-black font-black text-xs cursor-pointer",
												children: "Confirm Kick"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => setShowConfirmKick(false),
												className: "px-3 py-1.5 rounded-lg bg-zinc-800 text-zinc-300 text-xs font-bold cursor-pointer hover:text-white",
												children: "Cancel"
											})]
										})
									]
								}) }),
								onBlockUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: !showConfirmBlock ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setShowConfirmBlock(true),
									className: "w-full h-10 rounded-xl bg-rose-600/10 border border-rose-500/30 text-rose-300 hover:bg-rose-600/20 font-bold text-xs flex items-center justify-between px-3 cursor-pointer transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "w-4 h-4 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Block User Permanently" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9.5px] text-zinc-400",
										children: "Blocked forever"
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-xl bg-rose-950/80 border border-rose-500/50 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-bold text-rose-200",
											children: [
												"Block \"",
												user.displayName,
												"\" Permanently?"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[9.5px] text-zinc-300",
											children: "They will be permanently blocked from ever entering or viewing any live stream or party room hosted by you."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => {
													setShowConfirmBlock(false);
													onClose();
													onBlockUser(user.id, user.displayName);
												},
												className: "flex-1 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-black text-xs cursor-pointer",
												children: "Permanent Block"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => setShowConfirmBlock(false),
												className: "px-3 py-1.5 rounded-lg bg-zinc-800 text-zinc-300 text-xs font-bold cursor-pointer hover:text-white",
												children: "Cancel"
											})]
										})
									]
								}) })
							]
						})
					]
				})
			]
		})]
	});
};
// src/components/live/RoomViewersModal.tsx
var RoomViewersModal = ({ isOpen, onClose, viewers, hostUser, moderatorIds = [], totalViewerCount, onSelectUser, isPartyRoom = false, canInviteToSeat = false, onInviteToSeat }) => {
	const [activeTab, setActiveTab] = (0, import_react.useState)("all");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const allAudience = (0, import_react.useMemo)(() => {
		const list = [];
		if (hostUser) list.push({
			...hostUser,
			isHost: true
		});
		viewers.forEach((v) => {
			if (!list.some((existing) => existing.id === v.id)) list.push(v);
		});
		return list;
	}, [viewers, hostUser]);
	const filteredList = (0, import_react.useMemo)(() => {
		return allAudience.filter((u) => {
			if (activeTab === "vip") {
				if (!u.vipTier || u.vipTier === 0) return false;
			}
			if (activeTab === "mods") {
				const isMod = moderatorIds.includes(u.id);
				const isHost = u.id === hostUser.id;
				if (!isMod && !isHost) return false;
			}
			if (searchQuery.trim()) {
				const q = searchQuery.toLowerCase();
				const matchesName = u.displayName.toLowerCase().includes(q);
				const matchesId = (u.uniqueId || u.id).toLowerCase().includes(q);
				if (!matchesName && !matchesId) return false;
			}
			return true;
		});
	}, [
		allAudience,
		activeTab,
		searchQuery,
		moderatorIds,
		hostUser
	]);
	if (!isOpen) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#130B24] border border-[#A855F7]/30 shadow-2xl overflow-hidden max-h-[85vh] flex flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 w-full bg-gradient-to-r from-[#7928CA] via-[#EC4899] to-[#38BDF8]" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 pt-3 pb-2 flex items-center justify-between border-b border-white/10 bg-[#170E2C]/80",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 text-[#C084FC]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-black text-white tracking-wide",
								children: "LIVE VIEWERS & AUDIENCE"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-0.5 rounded-full bg-[#7928CA]/30 text-[#C084FC] text-[10px] font-black border border-[#A855F7]/30",
								children: totalViewerCount.toLocaleString()
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-4 pt-3 pb-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 w-3.5 h-3.5 text-zinc-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							placeholder: "Search viewer by name or ID...",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							className: "w-full h-9 pl-9 pr-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#A855F7]"
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 px-4 pb-2 border-b border-white/10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setActiveTab("all"),
							className: `flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeTab === "all" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "bg-white/5 text-zinc-400 hover:text-white"}`,
							children: [
								"All Viewers (",
								allAudience.length,
								")"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActiveTab("vip"),
							className: `flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${activeTab === "vip" ? "bg-gradient-to-r from-amber-500 to-yellow-500 text-black shadow-md" : "bg-white/5 text-zinc-400 hover:text-white"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "👑 VIPs" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActiveTab("mods"),
							className: `flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${activeTab === "mods" ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md" : "bg-white/5 text-zinc-400 hover:text-white"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"🛡️ Mods (",
								moderatorIds.length,
								"/10)"
							] })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto p-4 space-y-2 scrollbar-none",
					children: filteredList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-center py-8 text-zinc-500 text-xs",
						children: "No viewers found matching your criteria."
					}) : filteredList.map((viewer) => {
						const isHost = viewer.id === hostUser.id;
						const isMod = moderatorIds.includes(viewer.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => onSelectUser(viewer),
							className: "p-2.5 rounded-2xl bg-white/5 border border-white/5 hover:border-[#A855F7]/40 hover:bg-white/10 transition-all flex items-center justify-between gap-3 cursor-pointer group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
										avatarUrl: viewer.avatar,
										vipTier: viewer.vipTier || 0,
										size: "sm",
										showCrownBadge: isHost
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-white truncate max-w-[120px] sm:max-w-[160px]",
												children: viewer.displayName
											}),
											viewer.countryFlag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px]",
												children: viewer.countryFlag
											}),
											isHost && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "px-1.5 py-0.2 rounded-full bg-amber-500/20 text-amber-300 text-[8px] font-black border border-amber-400/30 flex items-center gap-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-2 h-2" }), " Host"]
											}),
											isMod && !isHost && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "px-1.5 py-0.2 rounded-full bg-cyan-500/20 text-cyan-300 text-[8px] font-black border border-cyan-400/30 flex items-center gap-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-2 h-2" }), " MOD"]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 mt-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[9.5px] font-mono text-zinc-400",
												children: ["ID: ", viewer.uniqueId || viewer.id]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
												level: viewer.level ?? 0,
												size: "xs"
											}),
											viewer.vipTier && viewer.vipTier > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[8.5px] px-1 py-0.2 rounded bg-[#7928CA]/30 text-[#C084FC] font-bold",
												children: ["VIP ", viewer.vipTier]
											}) : null
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: [isPartyRoom && canInviteToSeat && !isHost && onInviteToSeat && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: (e) => {
										e.stopPropagation();
										onInviteToSeat(viewer);
									},
									className: "px-2 py-1 rounded-lg bg-[#7928CA]/30 hover:bg-[#7928CA] text-purple-200 hover:text-white text-[9.5px] font-bold border border-[#A855F7]/30 flex items-center gap-1 cursor-pointer transition-colors",
									title: "Invite to an open seat",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-2.5 h-2.5 text-pink-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Invite" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" })]
							})]
						}, viewer.id);
					})
				})
			]
		})]
	});
};
// src/components/live/FastGiftDrawer.tsx
var FastGiftCard = import_react.memo(({ gift, isSelected, isCached, isDownloading, isFailed, showTierBadges = false, onSelect }) => {
	const isTestGift = Boolean(gift.isTestGift || gift.advancedConfig?.isTestGift);
	const isAdvanced = Boolean(gift.advancedConfig);
	const cost = gift.costInCoins ?? gift.coins;
	const isMythic = showTierBadges && !isTestGift && cost >= 19999;
	const isEpic = showTierBadges && !isTestGift && cost >= 1999 && !isMythic;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `relative rounded-2xl select-none ${isSelected ? "bg-[#2C164F] border-2 border-[#EC4899]" : isTestGift ? "bg-[#14253B] border border-cyan-400/45" : "bg-[#1D1438] border border-white/10"}`,
		style: { contain: "layout style" },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => onSelect(gift),
			className: "w-full h-full rounded-2xl p-2 flex flex-col items-center justify-center text-center cursor-pointer",
			children: [
				isTestGift && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute -top-1.5 -right-1 px-1.5 rounded bg-cyan-600 text-[7px] font-black text-white",
					children: "TEST"
				}),
				!isTestGift && isAdvanced && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute -top-1.5 -left-1 px-1 rounded bg-emerald-600 text-[6.5px] font-black text-white uppercase",
					children: gift.advancedConfig?.format
				}),
				isMythic && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute -top-1.5 -right-1 px-1 rounded bg-red-600 text-[7px] font-black text-white",
					children: "MYTHIC"
				}),
				isEpic && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute -top-1.5 -right-1 px-1 rounded bg-purple-600 text-[7px] font-black text-white",
					children: "VIP"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftIconImage, {
					gift,
					className: "w-10 h-10 object-contain mb-1",
					emojiClassName: "text-2xl mb-1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[10px] font-bold text-white truncate w-full",
					children: gift.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[10px] text-amber-400 font-semibold mt-0.5 tabular-nums",
					children: cost.toLocaleString()
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftCacheBadge, {
			gift,
			cachedOverride: isCached,
			downloadingOverride: isDownloading,
			failedOverride: isFailed
		})]
	});
});
var LIVE_QUANTITIES = [
	1,
	5,
	10,
	66,
	99,
	188,
	520
];
var COMBO_WINDOW_MS = 4500;
/**
* High-performance isolated Gift Drawer component.
* - Completely decoupled from high-frequency Party Room / Live Stream re-renders via React.memo.
* - Marked `data-no-ptr="true"` and stops touch bubbling so PullToRefresh NEVER blocks or slows scroll.
* - In Party Room mode, features a Seated Multi-Recipient DP Bar with Select All & live total cost.
* - Includes smooth continuous Combo sending with live xN counter without closing the Gift Box.
*/
var FastGiftDrawerInner = ({ isOpen, mode, gifts, selectedGift, coins, recipientLabel, seatedRecipients, selectedRecipientIds, onToggleRecipient, onToggleSelectAll, quantityMultiplier = 1, playbackMode = "sequential", onChangePlaybackMode, onSelectGift, onSelectQuantity, onSend, onClose, onRecharge, onOpenLuckyDraw }) => {
	const [cacheSnapshot, setCacheSnapshot] = (0, import_react.useState)(() => getGiftMediaCacheSnapshot());
	const [priceSortOrder, setPriceSortOrder] = (0, import_react.useState)("desc");
	const [comboCount, setComboCount] = (0, import_react.useState)(0);
	const [comboGiftId, setComboGiftId] = (0, import_react.useState)(null);
	const comboResetTimerRef = (0, import_react.useRef)(null);
	const giftGridRef = (0, import_react.useRef)(null);
	const sortedGifts = (0, import_react.useMemo)(() => {
		if (priceSortOrder === "default") return gifts;
		return [...gifts].sort((a, b) => {
			const costA = Number(a.costInCoins ?? a.coins ?? 0);
			const costB = Number(b.costInCoins ?? b.coins ?? 0);
			if (costA !== costB) return priceSortOrder === "desc" ? costB - costA : costA - costB;
			return String(a.name || "").localeCompare(String(b.name || ""));
		});
	}, [gifts, priceSortOrder]);
	const handleToggleSortOrder = (nextOrder) => {
		setPriceSortOrder(nextOrder);
		if (giftGridRef.current) giftGridRef.current.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	const callbacksRef = import_react.useRef({
		onSelectGift,
		onSelectQuantity,
		onSend,
		onClose,
		onRecharge,
		onOpenLuckyDraw,
		onChangePlaybackMode,
		onToggleRecipient,
		onToggleSelectAll
	});
	callbacksRef.current = {
		onSelectGift,
		onSelectQuantity,
		onSend,
		onClose,
		onRecharge,
		onOpenLuckyDraw,
		onChangePlaybackMode,
		onToggleRecipient,
		onToggleSelectAll
	};
	const resetComboSession = import_react.useCallback(() => {
		if (comboResetTimerRef.current !== null) {
			window.clearTimeout(comboResetTimerRef.current);
			comboResetTimerRef.current = null;
		}
		setComboCount(0);
		setComboGiftId(null);
	}, []);
	const handleSelectGift = import_react.useCallback((g) => {
		if (g.id !== comboGiftId) resetComboSession();
		warmGiftForInstantPlayback(g);
		callbacksRef.current.onSelectGift(g);
	}, [comboGiftId, resetComboSession]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) {
			resetComboSession();
			return;
		}
		setCacheSnapshot(getGiftMediaCacheSnapshot());
		if (selectedGift) warmGiftForInstantPlayback(selectedGift);
		sortedGifts.slice(0, 6).forEach((g) => warmGiftForInstantPlayback(g));
		if (gifts.length > 0) syncAdminGiftsCache(gifts);
		return subscribeGiftMediaCache(() => {
			setCacheSnapshot(getGiftMediaCacheSnapshot());
		});
	}, [
		isOpen,
		resetComboSession,
		selectedGift,
		sortedGifts,
		gifts
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (comboResetTimerRef.current !== null) window.clearTimeout(comboResetTimerRef.current);
		};
	}, []);
	if (!isOpen) return null;
	const hasMultiSelectRecipients = Array.isArray(seatedRecipients) && (mode === "party" || seatedRecipients.length > 0);
	const availableRecipients = hasMultiSelectRecipients ? seatedRecipients || [] : [];
	const selectedIdSet = new Set(hasMultiSelectRecipients ? (selectedRecipientIds || []).filter((id) => availableRecipients.some((r) => r.id === id)) : []);
	const selectedRecipientsList = hasMultiSelectRecipients ? availableRecipients.filter((r) => selectedIdSet.has(r.id)) : [];
	const selectedCount = selectedRecipientsList.length;
	const allRecipientsSelected = availableRecipients.length > 0 && selectedCount === availableRecipients.length;
	const activeGift = selectedGift || sortedGifts[0] || null;
	const unitCost = activeGift ? activeGift.costInCoins ?? activeGift.coins : 0;
	const effectiveQty = mode === "live" ? Math.max(1, quantityMultiplier) : 1;
	const totalCost = unitCost * (effectiveQty * (hasMultiSelectRecipients ? selectedCount : 1));
	const hasValidRecipient = Boolean(activeGift) && (!hasMultiSelectRecipients || selectedCount > 0 || Boolean(recipientLabel));
	const canAfford = Boolean(activeGift) && hasValidRecipient && (totalCost > 0 ? coins >= totalCost : coins >= unitCost);
	const selectedSummaryText = hasMultiSelectRecipients ? selectedCount === 0 ? recipientLabel || "Select recipients" : selectedCount === 1 ? selectedRecipientsList[0].displayName : allRecipientsSelected && selectedCount > 2 ? `All (${selectedCount})` : `${selectedCount} recipients` : recipientLabel || "";
	const handleComboSendTap = () => {
		if (!activeGift) return;
		const nextCombo = comboGiftId === activeGift.id ? comboCount + 1 : 1;
		setComboGiftId(activeGift.id);
		setComboCount(nextCombo);
		if (comboResetTimerRef.current !== null) window.clearTimeout(comboResetTimerRef.current);
		comboResetTimerRef.current = window.setTimeout(() => {
			setComboCount(0);
			setComboGiftId(null);
			comboResetTimerRef.current = null;
		}, COMBO_WINDOW_MS);
		callbacksRef.current.onSend({
			keepDrawerOpen: true,
			comboCount: nextCombo
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-no-ptr": "true",
		onClick: () => callbacksRef.current.onClose(),
		onTouchStart: (e) => e.stopPropagation(),
		onTouchMove: (e) => e.stopPropagation(),
		className: "fixed inset-0 z-50 bg-black/65 flex flex-col justify-end",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-no-ptr": "true",
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-md mx-auto rounded-t-3xl bg-[#160E2C] border-t border-[#A855F7]/30 p-4 pb-[max(1rem,var(--app-safe-bottom,0px))] shadow-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between pb-2.5 border-b border-[#A855F7]/15 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 min-w-0",
						children: [
							mode === "live" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4 text-amber-400 shrink-0" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-bold text-white truncate",
								children: mode === "party" ? "Party Room Gifts" : "Send Virtual Gift"
							}),
							mode === "party" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-amber-400 font-bold shrink-0 tabular-nums",
								children: ["💰 ", coins.toLocaleString()]
							}) : recipientLabel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] px-2 py-0.5 rounded-full bg-purple-900/60 border border-purple-500/40 text-purple-200 truncate max-w-[100px]",
								children: recipientLabel
							}) : null
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center rounded-full bg-white/5 border border-white/15 p-0.5",
								role: "group",
								"aria-label": "Sort gifts by price",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleToggleSortOrder("desc"),
									title: "High to Low (Most Expensive First)",
									"aria-label": "Sort High to Low",
									"aria-pressed": priceSortOrder === "desc",
									className: `w-6 h-6 rounded-full flex items-center justify-center transition-all cursor-pointer ${priceSortOrder === "desc" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-sm" : "text-zinc-300 hover:text-white hover:bg-white/10"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "w-3.5 h-3.5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleToggleSortOrder("asc"),
									title: "Low to High (Cheapest First)",
									"aria-label": "Sort Low to High",
									"aria-pressed": priceSortOrder === "asc",
									className: `w-6 h-6 rounded-full flex items-center justify-center transition-all cursor-pointer ${priceSortOrder === "asc" ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-sm" : "text-zinc-300 hover:text-white hover:bg-white/10"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "w-3.5 h-3.5" })
								})]
							}),
							mode === "live" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 border border-amber-400/30",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] text-amber-400 font-black tabular-nums",
									children: ["💰 ", coins.toLocaleString()]
								})
							}),
							mode === "live" && onOpenLuckyDraw && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => callbacksRef.current.onOpenLuckyDraw?.(),
								className: "px-2 py-1 rounded-full bg-gradient-to-r from-amber-400 to-[#EC4899] text-black font-black text-[10px] cursor-pointer flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3 text-amber-950" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Lucky" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => callbacksRef.current.onRecharge(),
								className: "px-2.5 py-1 rounded-full bg-[#7928CA] text-white text-[10px] font-bold cursor-pointer",
								children: "+ Recharge"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => callbacksRef.current.onClose(),
								"aria-label": "Close Gift Drawer",
								className: "w-7 h-7 rounded-full bg-white/10 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})
						]
					})]
				}),
				hasMultiSelectRecipients && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2.5 mb-1.5 rounded-2xl bg-[#1D1338] border border-[#A855F7]/25 px-2.5 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 mb-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5 text-pink-400 shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10.5px] font-bold text-zinc-200 truncate",
									children: "Send to:"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-extrabold text-amber-300 truncate",
									children: selectedCount === 0 ? "Tap users below" : selectedCount === 1 ? selectedRecipientsList[0].displayName : `${selectedCount} ${mode === "live" ? "participants" : "seated users"}`
								})
							]
						}), Boolean(onToggleSelectAll) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: availableRecipients.length === 0,
							onClick: () => callbacksRef.current.onToggleSelectAll?.(),
							"aria-pressed": allRecipientsSelected,
							className: `px-2.5 py-1 rounded-xl text-[10px] font-extrabold flex items-center gap-1 transition-all cursor-pointer shrink-0 disabled:opacity-40 ${allRecipientsSelected ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-sm ring-1 ring-pink-300/60" : "bg-white/10 text-zinc-100 hover:bg-white/15 border border-white/15"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `w-3.5 h-3.5 rounded-full flex items-center justify-center border ${allRecipientsSelected ? "bg-white text-[#7928CA] border-white" : "border-white/50 text-transparent"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 stroke-[3]" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: allRecipientsSelected ? `All (${availableRecipients.length})` : "Select All" })]
						})]
					}), availableRecipients.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[10.5px] text-zinc-400 py-1.5 text-center",
						children: "No seated users available right now"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-no-ptr": "true",
						className: "flex items-center gap-2 overflow-x-auto scrollbar-none py-0.5 touch-pan-x",
						children: availableRecipients.map((recipient) => {
							const isChecked = selectedIdSet.has(recipient.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => callbacksRef.current.onToggleRecipient?.(recipient.id),
								"aria-pressed": isChecked,
								title: `${recipient.displayName} (${recipient.seatLabel})`,
								className: "flex flex-col items-center gap-0.5 shrink-0 w-[52px] cursor-pointer group active:scale-95 transition-transform",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-9 h-9 rounded-full p-[1.5px] transition-all ${isChecked ? "bg-gradient-to-tr from-[#EC4899] via-amber-400 to-[#A855F7] shadow-[0_0_10px_rgba(236,72,153,0.55)]" : "bg-white/20 opacity-75 group-hover:opacity-100"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: safeImageSrc(recipient.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
													alt: recipient.displayName,
													referrerPolicy: "no-referrer",
													onError: (e) => {
														const img = e.currentTarget;
														if (img.dataset.fallbackApplied === "1") return;
														img.dataset.fallbackApplied = "1";
														img.src = "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png";
													},
													className: "w-full h-full rounded-full object-cover bg-[#120826]"
												})
											}),
											recipient.isHost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute -top-1 -left-1 w-3.5 h-3.5 rounded-full bg-amber-400 text-black flex items-center justify-center border border-[#160E2C] shadow-sm",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-2 h-2 fill-current" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center border transition-all ${isChecked ? "bg-emerald-500 text-black border-[#160E2C] shadow-sm" : "bg-[#120826]/90 text-transparent border-white/45"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 stroke-[3.2]" })
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-[9.5px] leading-tight truncate w-full text-center ${isChecked ? "text-white font-bold" : "text-zinc-400 font-medium"}`,
										children: recipient.displayName.split(" ")[0]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[8px] leading-none text-purple-300/80 truncate w-full text-center",
										children: recipient.seatLabel
									})
								]
							}, recipient.id);
						})
					})]
				}),
				mode === "live" && onChangePlaybackMode && !hasMultiSelectRecipients && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2.5 mb-1.5 flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-2xl bg-[#1D1338] border border-[#A855F7]/25",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10.5px] font-bold text-zinc-300 shrink-0",
						children: "Playback:"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-1.5 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => callbacksRef.current.onChangePlaybackMode?.("all"),
							"aria-pressed": playbackMode === "all",
							className: `h-7 px-2.5 rounded-xl text-[10.5px] font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${playbackMode === "all" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-sm" : "bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Play All" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => callbacksRef.current.onChangePlaybackMode?.("sequential"),
							"aria-pressed": playbackMode === "sequential",
							className: `h-7 px-2.5 rounded-xl text-[10.5px] font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${playbackMode === "sequential" ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-black shadow-sm" : "bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListOrdered, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Play One by One" })]
						})]
					})]
				}),
				sortedGifts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftCacheBar, { gifts: sortedGifts }),
				sortedGifts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-10 px-4 text-center flex flex-col items-center justify-center min-h-[176px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-2xl bg-[#1D1438] border border-white/10 flex items-center justify-center mb-2.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-6 h-6 text-purple-300" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold text-white",
							children: "No Gifts Available Yet"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-400 mt-1 max-w-[240px]",
							children: "New gifts added by Admin will appear here automatically."
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: giftGridRef,
					"data-no-ptr": "true",
					className: "grid grid-cols-4 gap-2 py-2.5 max-h-[38vh] min-h-[176px] overflow-y-auto overscroll-contain touch-pan-y",
					style: {
						WebkitOverflowScrolling: "touch",
						willChange: "scroll-position",
						contain: "layout style"
					},
					children: sortedGifts.map((g) => {
						const animUrl = getGiftPrimaryAnimationUrl(g);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FastGiftCard, {
							gift: g,
							isSelected: activeGift?.id === g.id,
							isCached: Boolean(animUrl && (cacheSnapshot.cachedUrls.has(animUrl) || isGiftAnimationCached(g))),
							isDownloading: Boolean(animUrl && cacheSnapshot.downloadingUrls.has(animUrl)),
							isFailed: Boolean(animUrl && cacheSnapshot.failedUrls.has(animUrl) && !cacheSnapshot.cachedUrls.has(animUrl) && !cacheSnapshot.downloadingUrls.has(animUrl)),
							showTierBadges: mode === "live",
							onSelect: handleSelectGift
						}, g.id);
					})
				}),
				mode === "live" && onSelectQuantity && activeGift && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-2 pb-2 border-t border-[#A855F7]/15 flex items-center justify-between gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-bold text-zinc-400 shrink-0",
						children: "Quantity:"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1 overflow-x-auto py-0.5",
						children: LIVE_QUANTITIES.map((num) => {
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => callbacksRef.current.onSelectQuantity?.(num),
								className: `px-2 py-0.5 rounded-lg text-[10px] font-black cursor-pointer shrink-0 ${quantityMultiplier === num ? "bg-gradient-to-r from-amber-400 to-pink-500 text-black" : "bg-[#221642] text-zinc-300 border border-white/5"}`,
								children: ["x", num]
							}, num);
						})
					})]
				}),
				activeGift && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between pt-2 border-t border-[#A855F7]/15 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftIconImage, {
							gift: activeGift,
							className: "w-8 h-8 object-contain rounded-lg shrink-0",
							emojiClassName: "text-xl shrink-0"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-bold text-white truncate",
								children: activeGift.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[10px] text-amber-300 font-semibold tabular-nums truncate",
								children: [hasMultiSelectRecipients && selectedCount > 1 ? effectiveQty > 1 ? `${selectedCount} × ${effectiveQty} × ${unitCost.toLocaleString()} = ${totalCost.toLocaleString()} 💰` : `${selectedCount} × ${unitCost.toLocaleString()} = ${totalCost.toLocaleString()} 💰` : `${(totalCost > 0 ? totalCost : unitCost).toLocaleString()} 💰`, selectedSummaryText ? ` • ${selectedSummaryText}` : ""]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleComboSendTap,
							disabled: !canAfford,
							className: `px-3 py-2.5 rounded-xl font-black text-xs shadow-lg active:scale-90 transition-transform cursor-pointer flex items-center gap-1 shrink-0 disabled:opacity-45 disabled:cursor-not-allowed ${comboCount > 0 && comboGiftId === activeGift.id ? "bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-black ring-2 ring-amber-200/80" : "bg-gradient-to-r from-amber-500 to-orange-500 text-black"}`,
							title: "Tap repeatedly to send a continuous Combo without closing Gift Box",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3.5 h-3.5 fill-current shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular-nums",
								children: comboCount > 0 && comboGiftId === activeGift.id ? `Combo x${comboCount}` : "Combo"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: !hasValidRecipient,
							onClick: () => {
								resetComboSession();
								callbacksRef.current.onSend({
									keepDrawerOpen: false,
									comboCount: 1
								});
							},
							className: "px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white font-bold text-xs shadow-lg active:scale-95 cursor-pointer shrink-0 disabled:opacity-45 disabled:cursor-not-allowed",
							children: hasMultiSelectRecipients && selectedCount > 1 ? `Send (${selectedCount})` : "Send"
						})]
					})]
				})
			]
		})
	});
};
function areRecipientListsEqual(a, b) {
	if (a === b) return true;
	if (!a || !b || a.length !== b.length) return false;
	for (let i = 0; i < a.length; i += 1) if (a[i].id !== b[i].id || a[i].avatar !== b[i].avatar || a[i].displayName !== b[i].displayName || a[i].seatLabel !== b[i].seatLabel) return false;
	return true;
}
function areStringArraysEqual(a, b) {
	if (a === b) return true;
	if (!a || !b || a.length !== b.length) return false;
	for (let i = 0; i < a.length; i += 1) if (a[i] !== b[i]) return false;
	return true;
}
var FastGiftDrawer = import_react.memo(FastGiftDrawerInner, (prev, next) => {
	if (!prev.isOpen && !next.isOpen) return true;
	return prev.isOpen === next.isOpen && prev.mode === next.mode && prev.gifts === next.gifts && prev.selectedGift?.id === next.selectedGift?.id && prev.coins === next.coins && prev.recipientLabel === next.recipientLabel && prev.quantityMultiplier === next.quantityMultiplier && prev.playbackMode === next.playbackMode && areRecipientListsEqual(prev.seatedRecipients, next.seatedRecipients) && areStringArraysEqual(prev.selectedRecipientIds, next.selectedRecipientIds);
});
// src/services/partyRoomDataService.ts
var BASE_BATCH_WINDOW_MS = 60;
var CASCADE_BATCH_WINDOW_MS = 85;
var CASCADE_BURST_THRESHOLD = 5;
var MAX_BATCH_EVENTS = 20;
var MAX_COALESCED_HEARTS_PER_FRAME = 25;
var MAX_UNMERGED_IDENTICAL_GIFTS = 2;
var MAX_SOCKET_STRING_URL_LEN = 512;
var MAX_REORDER_BUFFER_SIZE = 80;
var SYNC_REQUEST_COOLDOWN_MS = 250;
var SYNC_RETRY_DELAY_MS = 650;
var SYNC_FALLBACK_DRAIN_MS = 1650;
function sanitizeSocketMediaUrl(value) {
	if (typeof value !== "string") return void 0;
	const trimmed = value.trim();
	if (!trimmed) return void 0;
	if (trimmed.startsWith("data:") && trimmed.length > MAX_SOCKET_STRING_URL_LEN) return;
	return trimmed.slice(0, 1024);
}
/**
* Compacts a Gift object before transmitting over WebSocket so high-traffic gift cascades
* do not repeatedly serialize heavy inline thumbnails or unused catalog descriptions.
* Receivers enrich the full Gift object from their local catalog by `id` / `name`.
*/
function compactGiftForSocket(gift) {
	const safeIcon = typeof gift.icon === "string" && (!gift.icon.startsWith("data:") || gift.icon.length <= MAX_SOCKET_STRING_URL_LEN) ? gift.icon : "🎁";
	const compact = {
		id: gift.id,
		name: gift.name,
		icon: safeIcon,
		coins: gift.coins,
		costInCoins: gift.costInCoins ?? gift.coins,
		animationType: gift.animationType,
		description: ""
	};
	if (gift.animationClassName) compact.animationClassName = gift.animationClassName;
	if (gift.tier) compact.tier = gift.tier;
	if (typeof gift.durationMs === "number") compact.durationMs = gift.durationMs;
	if (typeof gift.priority === "number") compact.priority = gift.priority;
	const safeThumb = sanitizeSocketMediaUrl(gift.thumbnailUrl);
	if (safeThumb) compact.thumbnailUrl = safeThumb;
	if (gift.advancedConfig) {
		const cfg = gift.advancedConfig;
		const compactCfg = {};
		for (const k of [
			"id",
			"name",
			"giftKind",
			"format",
			"animationFormat",
			"animationAssetId",
			"thumbnailAssetId",
			"displayMode",
			"transparencyStatus",
			"conversionStatus",
			"durationMs",
			"loop",
			"playbackSpeed",
			"position",
			"placement",
			"scale",
			"opacity",
			"priority",
			"tier",
			"category",
			"rarity",
			"playbackMode",
			"blendMode",
			"edgeFeather",
			"enableParticles",
			"enableSound",
			"chromaKey"
		]) if (cfg[k] !== void 0) compactCfg[k] = cfg[k];
		for (const k of [
			"assetUrl",
			"animationUrl",
			"optimizedFileUrl",
			"originalFileUrl",
			"mediaUrl",
			"videoUrl",
			"svgaUrl",
			"lottieUrl",
			"thumbnailUrl",
			"previewImageUrl",
			"soundUrl"
		]) {
			const cleaned = sanitizeSocketMediaUrl(cfg[k]);
			if (cleaned) compactCfg[k] = cleaned;
		}
		if (Object.keys(compactCfg).length > 0) compact.advancedConfig = compactCfg;
	}
	return compact;
}
var PartyRoomDataService = class {
	constructor() {
		this.queues = /* @__PURE__ */ new Map();
		this.sequenceTrackers = /* @__PURE__ */ new Map();
		this.lifecycleBound = false;
		this.metrics = {
			enqueuedEvents: 0,
			coalescedEvents: 0,
			flushedBatches: 0,
			transmittedPackets: 0,
			gapsDetected: 0,
			syncRequestsSent: 0,
			recoveredPackets: 0,
			duplicatePacketsDropped: 0,
			snapshotResyncs: 0,
			fallbackDrains: 0
		};
		this.bindLifecycleFlush();
	}
	bindLifecycleFlush() {
		if (this.lifecycleBound || typeof window === "undefined") return;
		this.lifecycleBound = true;
		const flushAll = () => {
			this.flushAll();
		};
		window.addEventListener("pagehide", flushAll);
		window.addEventListener("beforeunload", flushAll);
		if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => {
			if (document.visibilityState === "hidden") flushAll();
		});
	}
	getOrCreateQueue(roomId) {
		let queue = this.queues.get(roomId);
		if (!queue) {
			queue = {
				roomId,
				events: [],
				timer: null,
				lastFlushSize: 0
			};
			this.queues.set(roomId, queue);
		}
		return queue;
	}
	clearSequenceTimers(tracker) {
		if (tracker.retryTimer) {
			clearTimeout(tracker.retryTimer);
			tracker.retryTimer = null;
		}
		if (tracker.drainFallbackTimer) {
			clearTimeout(tracker.drainFallbackTimer);
			tracker.drainFallbackTimer = null;
		}
	}
	resetSequenceState(tracker, roomSessionId) {
		this.clearSequenceTimers(tracker);
		tracker.lastAppliedSeq = null;
		tracker.outOfOrderBuffer.clear();
		tracker.pendingGap = null;
		tracker.lastSyncRequestAtMs = 0;
		if (roomSessionId !== void 0) tracker.roomSessionId = roomSessionId;
	}
	getOrCreateSequenceTracker(roomId) {
		let tracker = this.sequenceTrackers.get(roomId);
		if (!tracker) {
			tracker = {
				roomId,
				roomSessionId: void 0,
				lastAppliedSeq: null,
				outOfOrderBuffer: /* @__PURE__ */ new Map(),
				pendingGap: null,
				retryTimer: null,
				drainFallbackTimer: null,
				lastSyncRequestAtMs: 0,
				listeners: /* @__PURE__ */ new Set(),
				unsubscribeSocket: null
			};
			this.sequenceTrackers.set(roomId, tracker);
		}
		return tracker;
	}
	disposeSequenceTracker(roomId) {
		const tracker = this.sequenceTrackers.get(roomId);
		if (!tracker) return;
		this.clearSequenceTimers(tracker);
		if (tracker.unsubscribeSocket) {
			tracker.unsubscribeSocket();
			tracker.unsubscribeSocket = null;
		}
		tracker.outOfOrderBuffer.clear();
		tracker.listeners.clear();
		this.sequenceTrackers.delete(roomId);
	}
	dispatchValidatedEvents(tracker, events) {
		if (events.length === 0 || tracker.listeners.size === 0) return;
		tracker.listeners.forEach((cb) => {
			try {
				cb(events);
			} catch {}
		});
	}
	setLastAppliedSeq(tracker, seq) {
		tracker.lastAppliedSeq = seq;
		realtimeSocket.updateRoomLastSeq("party", tracker.roomId, seq);
	}
	drainContiguousBuffer(tracker, output) {
		while (tracker.lastAppliedSeq !== null && tracker.outOfOrderBuffer.has(tracker.lastAppliedSeq + 1)) {
			const nextSeq = tracker.lastAppliedSeq + 1;
			const bufferedEvent = tracker.outOfOrderBuffer.get(nextSeq);
			tracker.outOfOrderBuffer.delete(nextSeq);
			this.setLastAppliedSeq(tracker, nextSeq);
			if (bufferedEvent.type !== "room:ack" && bufferedEvent.type !== "room:sync_response") output.push(bufferedEvent);
		}
		if (tracker.outOfOrderBuffer.size === 0) {
			tracker.pendingGap = null;
			this.clearSequenceTimers(tracker);
			return;
		}
		if (tracker.lastAppliedSeq !== null) {
			let minBufferedSeq = Infinity;
			for (const seq of tracker.outOfOrderBuffer.keys()) if (seq < minBufferedSeq) minBufferedSeq = seq;
			if (Number.isFinite(minBufferedSeq) && minBufferedSeq > tracker.lastAppliedSeq + 1) this.requestMissingSequenceRange(tracker, tracker.lastAppliedSeq + 1, minBufferedSeq - 1);
		}
	}
	forceDrainReorderBuffer(tracker) {
		this.clearSequenceTimers(tracker);
		tracker.pendingGap = null;
		if (tracker.outOfOrderBuffer.size === 0) return;
		const sortedSeqs = Array.from(tracker.outOfOrderBuffer.keys()).sort((a, b) => a - b);
		const output = [];
		for (const seq of sortedSeqs) {
			const ev = tracker.outOfOrderBuffer.get(seq);
			tracker.outOfOrderBuffer.delete(seq);
			if (!ev) continue;
			if (tracker.lastAppliedSeq === null || seq > tracker.lastAppliedSeq) {
				this.setLastAppliedSeq(tracker, seq);
				if (ev.type !== "room:ack" && ev.type !== "room:sync_response") output.push(ev);
			}
		}
		this.metrics.fallbackDrains += 1;
		this.dispatchValidatedEvents(tracker, output);
	}
	requestMissingSequenceRange(tracker, fromSeq, toSeq, isRetry = false) {
		if (fromSeq > toSeq) return;
		const now = Date.now();
		const existing = tracker.pendingGap;
		if (!isRetry) {
			if (existing) {
				const mergedFrom = Math.min(existing.fromSeq, fromSeq);
				const mergedTo = Math.max(existing.toSeq, toSeq);
				const rangeExpanded = mergedFrom < existing.fromSeq || mergedTo > existing.toSeq;
				existing.fromSeq = mergedFrom;
				existing.toSeq = mergedTo;
				if (!rangeExpanded && now - tracker.lastSyncRequestAtMs < SYNC_REQUEST_COOLDOWN_MS) return;
			} else tracker.pendingGap = {
				fromSeq,
				toSeq,
				requestedAtMs: now,
				retryCount: 0
			};
		}
		const gap = tracker.pendingGap;
		if (!gap) return;
		if (!isRetry && now - tracker.lastSyncRequestAtMs < SYNC_REQUEST_COOLDOWN_MS) return;
		if (realtimeSocket.requestRoomSync("party", tracker.roomId, gap.fromSeq, gap.toSeq, tracker.lastAppliedSeq ?? void 0, tracker.roomSessionId)) {
			tracker.lastSyncRequestAtMs = now;
			this.metrics.syncRequestsSent += 1;
		}
		if (!tracker.retryTimer && gap.retryCount < 1) tracker.retryTimer = setTimeout(() => {
			tracker.retryTimer = null;
			const activeGap = tracker.pendingGap;
			if (!activeGap) return;
			activeGap.retryCount += 1;
			this.requestMissingSequenceRange(tracker, activeGap.fromSeq, activeGap.toSeq, true);
		}, SYNC_RETRY_DELAY_MS);
		if (!tracker.drainFallbackTimer) tracker.drainFallbackTimer = setTimeout(() => {
			tracker.drainFallbackTimer = null;
			if (tracker.outOfOrderBuffer.size > 0) this.forceDrainReorderBuffer(tracker);
			else tracker.pendingGap = null;
		}, SYNC_FALLBACK_DRAIN_MS);
	}
	/**
	* Validates incoming Party Room socket events against the room's monotonic sequence number,
	* buffers out-of-order packets, requests missing ranges from the server, and reconciles
	* full snapshots when gaps exceed the server replay buffer.
	*/
	processIncomingRoomEvents(roomId, incomingEvents) {
		const tracker = this.getOrCreateSequenceTracker(roomId);
		const validated = [];
		for (const ev of incomingEvents) {
			if (!ev || typeof ev.type !== "string") continue;
			if (ev.type === "room:state_init") {
				if (Boolean(ev.roomSessionId && tracker.roomSessionId && ev.roomSessionId !== tracker.roomSessionId)) this.resetSequenceState(tracker, ev.roomSessionId);
				else if (ev.roomSessionId) tracker.roomSessionId = ev.roomSessionId;
				const prevLastSeq = tracker.lastAppliedSeq;
				validated.push(ev);
				if (Array.isArray(ev.replayEvents) && ev.replayEvents.length > 0) {
					const sortedReplay = [...ev.replayEvents].sort((a, b) => (Number(a.seq) || 0) - (Number(b.seq) || 0));
					for (const rec of sortedReplay) {
						if (!rec || rec.type === "room:ack" || rec.type === "room:sync_response") continue;
						const recSeq = Number(rec.seq);
						if (prevLastSeq !== null && Number.isFinite(recSeq) && recSeq <= prevLastSeq) {
							this.metrics.duplicatePacketsDropped += 1;
							continue;
						}
						validated.push(rec);
						this.metrics.recoveredPackets += 1;
					}
				}
				if (typeof ev.seq === "number" && Number.isFinite(ev.seq)) {
					const initSeq = Math.floor(ev.seq);
					this.setLastAppliedSeq(tracker, initSeq);
					for (const bufferedSeq of Array.from(tracker.outOfOrderBuffer.keys())) if (bufferedSeq <= initSeq) tracker.outOfOrderBuffer.delete(bufferedSeq);
					tracker.pendingGap = null;
					this.clearSequenceTimers(tracker);
					this.drainContiguousBuffer(tracker, validated);
				}
				continue;
			}
			if (ev.type === "room:sync_response") {
				this.clearSequenceTimers(tracker);
				tracker.pendingGap = null;
				if (ev.roomSessionId) tracker.roomSessionId = ev.roomSessionId;
				if (ev.snapshotRequired) {
					this.metrics.snapshotResyncs += 1;
					validated.push({
						type: "room:state_init",
						roomType: "party",
						roomId: ev.roomId,
						...ev.roomSessionId ? { roomSessionId: ev.roomSessionId } : {},
						isReconnect: true,
						seq: ev.currentSeq,
						heartCount: Number(ev.heartCount) || 0,
						viewers: Array.isArray(ev.viewers) ? ev.viewers : [],
						count: Number(ev.count) || (Array.isArray(ev.viewers) ? ev.viewers.length : 0),
						...Array.isArray(ev.seats) ? {
							seats: ev.seats,
							seatVersion: ev.seatVersion
						} : {},
						...ev.participantGiftCoins ? { participantGiftCoins: ev.participantGiftCoins } : {}
					});
				}
				const recovered = Array.isArray(ev.events) ? [...ev.events].sort((a, b) => (Number(a.seq) || 0) - (Number(b.seq) || 0)) : [];
				for (const rec of recovered) {
					if (!rec) continue;
					const recSeq = Number(rec.seq);
					if (Number.isFinite(recSeq)) {
						if (tracker.lastAppliedSeq !== null && recSeq <= tracker.lastAppliedSeq) {
							this.metrics.duplicatePacketsDropped += 1;
							continue;
						}
						tracker.outOfOrderBuffer.delete(recSeq);
						if (rec.type !== "room:ack" && rec.type !== "room:sync_response") {
							validated.push(rec);
							this.metrics.recoveredPackets += 1;
						}
						if (tracker.lastAppliedSeq === null || recSeq > tracker.lastAppliedSeq) this.setLastAppliedSeq(tracker, Math.floor(recSeq));
					} else if (rec.type !== "room:ack" && rec.type !== "room:sync_response") validated.push(rec);
				}
				const targetSeq = ev.snapshotRequired ? Math.max(tracker.lastAppliedSeq ?? 0, Math.floor(ev.currentSeq)) : Math.max(tracker.lastAppliedSeq ?? 0, Math.min(Math.floor(ev.toSeq), Math.floor(ev.currentSeq)));
				if (Number.isFinite(targetSeq) && targetSeq >= 0) {
					this.setLastAppliedSeq(tracker, targetSeq);
					for (const bufferedSeq of Array.from(tracker.outOfOrderBuffer.keys())) if (bufferedSeq <= targetSeq) tracker.outOfOrderBuffer.delete(bufferedSeq);
				}
				this.drainContiguousBuffer(tracker, validated);
				continue;
			}
			const rawSeq = ev.seq;
			if (typeof rawSeq !== "number" || !Number.isFinite(rawSeq)) {
				if (ev.type !== "room:ack") validated.push(ev);
				continue;
			}
			const seq = Math.floor(rawSeq);
			if (ev.roomSessionId && tracker.roomSessionId && ev.roomSessionId !== tracker.roomSessionId) this.resetSequenceState(tracker, ev.roomSessionId);
			else if (ev.roomSessionId && !tracker.roomSessionId) tracker.roomSessionId = ev.roomSessionId;
			if (tracker.lastAppliedSeq === null) {
				this.setLastAppliedSeq(tracker, seq);
				if (ev.type !== "room:ack") validated.push(ev);
				continue;
			}
			if (seq <= tracker.lastAppliedSeq) {
				this.metrics.duplicatePacketsDropped += 1;
				continue;
			}
			if (seq === tracker.lastAppliedSeq + 1) {
				this.setLastAppliedSeq(tracker, seq);
				if (ev.type !== "room:ack") validated.push(ev);
				this.drainContiguousBuffer(tracker, validated);
				continue;
			}
			this.metrics.gapsDetected += 1;
			if (tracker.outOfOrderBuffer.size >= MAX_REORDER_BUFFER_SIZE) {
				const oldestKey = tracker.outOfOrderBuffer.keys().next().value;
				if (typeof oldestKey === "number") tracker.outOfOrderBuffer.delete(oldestKey);
			}
			tracker.outOfOrderBuffer.set(seq, ev);
			this.requestMissingSequenceRange(tracker, tracker.lastAppliedSeq + 1, seq - 1);
		}
		return validated;
	}
	scheduleFlush(queue) {
		if (queue.events.length >= MAX_BATCH_EVENTS) {
			this.flushRoom(queue.roomId);
			return;
		}
		if (queue.timer) return;
		const windowMs = queue.lastFlushSize >= CASCADE_BURST_THRESHOLD ? CASCADE_BATCH_WINDOW_MS : BASE_BATCH_WINDOW_MS;
		queue.timer = setTimeout(() => {
			this.flushRoom(queue.roomId);
		}, windowMs);
	}
	joinPartyRoom(roomId, profile, initialHeartCount, roomSessionId) {
		if (!roomId) return;
		const tracker = this.getOrCreateSequenceTracker(roomId);
		this.resetSequenceState(tracker, roomSessionId);
		const accessToken = getPartyRoomAccessToken(roomId);
		realtimeSocket.joinRoom("party", roomId, profile, initialHeartCount, roomSessionId, accessToken);
	}
	leavePartyRoom(roomId) {
		if (!roomId) return;
		this.flushRoom(roomId);
		const queue = this.queues.get(roomId);
		if (queue?.timer) {
			clearTimeout(queue.timer);
			queue.timer = null;
		}
		this.queues.delete(roomId);
		this.disposeSequenceTracker(roomId);
		realtimeSocket.leaveRoom("party", roomId);
	}
	/**
	* Queues a Party Room gift cascade signal for batched transmission.
	* Compacts payload size and coalesces extreme rapid bursts while preserving all eventIds for deduplication.
	*/
	enqueueGiftSignal(roomId, payload) {
		if (!roomId || !payload?.gift) return;
		const queue = this.getOrCreateQueue(roomId);
		this.metrics.enqueuedEvents += 1;
		const compactGift = compactGiftForSocket(payload.gift);
		const compactAvatar = sanitizeSocketMediaUrl(payload.senderAvatar);
		const signal = {
			type: "gift_combo",
			eventId: payload.eventId,
			roomId,
			gift: compactGift,
			senderName: payload.senderName,
			...compactAvatar ? { senderAvatar: compactAvatar } : {},
			senderVipTier: payload.senderVipTier,
			recipientName: payload.recipientName,
			comboCount: Math.max(1, Number(payload.comboCount) || 1),
			quantity: Math.max(1, Number(payload.quantity) || 1),
			timestamp: payload.timestamp
		};
		let matchingCount = 0;
		let lastMatchIndex = -1;
		for (let i = 0; i < queue.events.length; i += 1) {
			const ev = queue.events[i];
			if (ev.type === "room:signal" && ev.signal?.type === "gift_combo" && ev.signal?.gift?.id === compactGift.id && ev.signal?.recipientName === signal.recipientName && ev.signal?.senderName === signal.senderName) {
				matchingCount += 1;
				lastMatchIndex = i;
			}
		}
		if (matchingCount >= MAX_UNMERGED_IDENTICAL_GIFTS && lastMatchIndex !== -1) {
			const target = queue.events[lastMatchIndex].signal;
			target.quantity = Math.max(1, Number(target.quantity) || 1) + signal.quantity;
			target.comboCount = Math.max(1, Number(target.comboCount) || 1) + signal.comboCount;
			target.timestamp = signal.timestamp;
			if (!Array.isArray(target.mergedEventIds)) target.mergedEventIds = [target.eventId];
			target.mergedEventIds.push(signal.eventId);
			this.metrics.coalescedEvents += 1;
		} else queue.events.push({
			type: "room:signal",
			roomType: "party",
			roomId,
			signal
		});
		this.scheduleFlush(queue);
	}
	enqueueVipEntrySignal(roomId, payload) {
		if (!roomId || !payload?.userId) return;
		const queue = this.getOrCreateQueue(roomId);
		this.metrics.enqueuedEvents += 1;
		const compactAvatar = sanitizeSocketMediaUrl(payload.avatar) || "";
		const nextEvent = {
			type: "room:signal",
			roomType: "party",
			roomId,
			signal: {
				type: "vip_entry",
				userId: payload.userId,
				displayName: payload.displayName,
				avatar: compactAvatar,
				vipTier: payload.vipTier,
				level: payload.level,
				isHost: payload.isHost,
				timestamp: payload.timestamp
			}
		};
		const existingIdx = queue.events.findIndex((ev) => ev.type === "room:signal" && ev.signal?.type === "vip_entry" && ev.signal?.userId === payload.userId);
		if (existingIdx !== -1) {
			queue.events[existingIdx] = nextEvent;
			this.metrics.coalescedEvents += 1;
		} else queue.events.push(nextEvent);
		this.scheduleFlush(queue);
	}
	/**
	* Queues a Party Room heart tap and coalesces consecutive taps within the batch window
	* into a single packet carrying the summed `count`.
	*/
	enqueueHeartTap(roomId, roomSessionId) {
		if (!roomId) return;
		const queue = this.getOrCreateQueue(roomId);
		this.metrics.enqueuedEvents += 1;
		const existingIdx = queue.events.findIndex((ev) => ev.type === "room:heart" && ev.roomId === roomId && ev.roomSessionId === roomSessionId);
		if (existingIdx !== -1) {
			const prev = queue.events[existingIdx];
			const nextCount = Math.min(MAX_COALESCED_HEARTS_PER_FRAME, Math.max(1, Number(prev.count) || 1) + 1);
			queue.events[existingIdx] = {
				...prev,
				count: nextCount
			};
			this.metrics.coalescedEvents += 1;
		} else queue.events.push({
			type: "room:heart",
			roomType: "party",
			roomId,
			...roomSessionId ? { roomSessionId } : {},
			count: 1
		});
		this.scheduleFlush(queue);
	}
	/**
	* Queues a Party Room presence / discovery metadata patch and deduplicates repeated updates
	* within the active batch window into a single merged `party:upsert` event.
	*/
	enqueueRoomAnnounce(roomPatch) {
		const roomId = roomPatch?.id;
		if (!roomId) return;
		const queue = this.getOrCreateQueue(roomId);
		this.metrics.enqueuedEvents += 1;
		const existingIdx = queue.events.findIndex((ev) => ev.type === "party:upsert" && ev.room?.id === roomId);
		if (existingIdx !== -1) {
			queue.events[existingIdx] = {
				type: "party:upsert",
				room: {
					...queue.events[existingIdx].room,
					...roomPatch
				}
			};
			this.metrics.coalescedEvents += 1;
		} else queue.events.push({
			type: "party:upsert",
			room: roomPatch
		});
		this.scheduleFlush(queue);
	}
	flushRoom(roomId) {
		const queue = this.queues.get(roomId);
		if (!queue) return;
		if (queue.timer) {
			clearTimeout(queue.timer);
			queue.timer = null;
		}
		if (queue.events.length === 0) return;
		const batch = queue.events.splice(0, queue.events.length);
		queue.lastFlushSize = batch.length;
		const result = realtimeSocket.sendBatch(batch);
		this.metrics.flushedBatches += 1;
		this.metrics.transmittedPackets += result.packetCount;
	}
	flushAll() {
		for (const roomId of Array.from(this.queues.keys())) this.flushRoom(roomId);
	}
	/**
	* Subscribes to sequence-validated, server-batched Party Room socket events.
	* Automatically detects missing sequence numbers, buffers out-of-order packets,
	* requests missing ranges from the server, and delivers ordered batches to the UI.
	*/
	subscribeRoomBatch(roomId, onBatch) {
		if (!roomId) return () => {};
		const tracker = this.getOrCreateSequenceTracker(roomId);
		tracker.listeners.add(onBatch);
		if (!tracker.unsubscribeSocket) tracker.unsubscribeSocket = realtimeSocket.onRoomBatch("party", roomId, (rawEvents) => {
			const validated = this.processIncomingRoomEvents(roomId, rawEvents);
			this.dispatchValidatedEvents(tracker, validated);
		});
		return () => {
			const current = this.sequenceTrackers.get(roomId);
			if (!current) return;
			current.listeners.delete(onBatch);
			if (current.listeners.size === 0) this.disposeSequenceTracker(roomId);
		};
	}
	getRoomLastAppliedSeq(roomId) {
		return this.sequenceTrackers.get(roomId)?.lastAppliedSeq ?? null;
	}
	getBatchMetrics() {
		return {
			...this.metrics,
			serverBatchingActive: realtimeSocket.isServerBatchingSupported(),
			serverSequencingActive: realtimeSocket.isServerSequencingSupported()
		};
	}
};
var partyRoomDataService = new PartyRoomDataService();
// src/services/liveHeartService.ts
function getParentCollection(type) {
	return type === "live" ? "liveStreams" : "partyRooms";
}
var VALID_SESSION_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;
function resolveHeartRefs(type, id, sessionId) {
	const parentCol = getParentCollection(type);
	const cleanSession = type === "party" && typeof sessionId === "string" && VALID_SESSION_ID_RE.test(sessionId.trim()) ? sessionId.trim() : "";
	if (cleanSession) return {
		statsRef: doc(db, parentCol, id, "sessions", cleanSession, "stats", "hearts"),
		statsPath: `${parentCol}/${id}/sessions/${cleanSession}/stats/hearts`,
		eventsColRef: collection(db, parentCol, id, "sessions", cleanSession, "heartEvents"),
		eventsPath: `${parentCol}/${id}/sessions/${cleanSession}/heartEvents`,
		cleanSession
	};
	return {
		statsRef: doc(db, parentCol, id, "stats", "hearts"),
		statsPath: `${parentCol}/${id}/stats/hearts`,
		eventsColRef: collection(db, parentCol, id, "heartEvents"),
		eventsPath: `${parentCol}/${id}/heartEvents`,
		cleanSession: void 0
	};
}
/**
* Read the current cumulative heart count for a Solo Live stream so a brand-new
* broadcast can capture it as its zero baseline without violating monotonic rules.
*/
async function getCurrentLiveHeartCount(streamId) {
	if (!streamId || isFirestoreQuotaExceeded()) return 0;
	try {
		const snap = await getDoc(doc(db, "liveStreams", streamId, "stats", "hearts"));
		return snap.exists() ? Math.max(0, Number(snap.data()?.count) || 0) : 0;
	} catch {
		return 0;
	}
}
/**
* Send a heart reaction to a Solo Live stream or Party Room.
* Emits over WebSocket (batched for Party Rooms to eliminate cascade overhead) AND persists to Firestore when quota permits.
*/
async function sendLiveHeart(type, id, sessionId) {
	if (!id) return;
	const uid = auth.currentUser?.uid;
	if (!uid) return;
	const { statsRef, statsPath, eventsColRef, eventsPath, cleanSession } = resolveHeartRefs(type, id, sessionId);
	if (type === "party") partyRoomDataService.enqueueHeartTap(id, cleanSession);
	else realtimeSocket.sendHeartTap(type, id, cleanSession);
	if (isFirestoreQuotaExceeded()) return;
	await Promise.all([setDoc(statsRef, {
		count: increment(1),
		updatedAt: serverTimestamp()
	}, { merge: true }).catch((err) => {
		if (isFirestoreQuotaExceededError(err)) {
			notifyFirestoreQuotaExceeded();
			return;
		}
		if (err?.code === "not-found") return;
		if (err?.code === "permission-denied") {
			if (!auth.currentUser) return;
			handleFirestoreError(err, OperationType.WRITE, statsPath);
		}
	}), addDoc(eventsColRef, {
		senderId: uid,
		createdAt: serverTimestamp()
	}).catch((err) => {
		if (isFirestoreQuotaExceededError(err)) {
			notifyFirestoreQuotaExceeded();
			return;
		}
		if (err?.code === "not-found") return;
		if (err?.code === "permission-denied") {
			if (!auth.currentUser) return;
			handleFirestoreError(err, OperationType.CREATE, eventsPath);
		}
	})]);
}
/**
* Subscribe to the shared real-time heart count from both WebSocket and Firestore.
*/
function subscribeToLiveHeartCount(type, id, onCount, onError, sessionId) {
	if (!id) {
		onCount(0);
		return () => {};
	}
	let firestoreCount = 0;
	let wsCount = 0;
	const emitMax = () => {
		onCount(Math.max(firestoreCount, wsCount));
	};
	const { statsRef, cleanSession } = resolveHeartRefs(type, id, sessionId);
	const unsubFirestore = onSnapshot(statsRef, (snapshot) => {
		firestoreCount = snapshot.exists() ? Number(snapshot.data()?.count) || 0 : 0;
		emitMax();
	}, (error) => {
		if (isFirestoreQuotaExceededError(error)) {
			notifyFirestoreQuotaExceeded();
			return;
		}
		onError?.(error);
	});
	const unsubWs = realtimeSocket.onRoomEvent(type, id, (event) => {
		if (cleanSession && event.roomSessionId && event.roomSessionId !== cleanSession) return;
		if (event.type === "room:state_init") {
			wsCount = Number(event.heartCount) || 0;
			emitMax();
		} else if (event.type === "room:heart") {
			const delta = Math.max(1, Number(event.count) || 1);
			wsCount = Math.max(wsCount + delta, Number(event.heartCount) || 0);
			emitMax();
		}
	});
	return () => {
		unsubFirestore();
		unsubWs();
	};
}
/**
* Subscribe to incoming heart burst events from remote participants in real time.
* Combines WebSocket instant bursts and Firestore heartEvents with deduplication.
*/
function subscribeToLiveHeartEvents(type, id, onEvent, onError, sessionId) {
	if (!id) return () => {};
	const { eventsColRef, cleanSession } = resolveHeartRefs(type, id, sessionId);
	const eventsQuery = query(eventsColRef, orderBy("createdAt", "desc"), limit(15));
	let initialSnapshotHandled = false;
	const seenDocIds = /* @__PURE__ */ new Set();
	const recentWsTimestamps = /* @__PURE__ */ new Map();
	const unsubWs = realtimeSocket.onRoomEvent(type, id, (event) => {
		if (cleanSession && event.roomSessionId && event.roomSessionId !== cleanSession) return;
		if (event.type === "room:heart") {
			recentWsTimestamps.set(event.senderId, Date.now());
			const visualBurst = Math.min(4, Math.max(1, Number(event.count) || 1));
			for (let i = 0; i < visualBurst; i += 1) onEvent({
				id: i === 0 ? event.eventId : `${event.eventId}_${i}`,
				senderId: event.senderId,
				createdAt: event.createdAtMs
			});
		}
	});
	const unsubFirestore = onSnapshot(eventsQuery, (snapshot) => {
		if (!initialSnapshotHandled) {
			initialSnapshotHandled = true;
			snapshot.docs.forEach((d) => seenDocIds.add(d.id));
			return;
		}
		snapshot.docChanges().forEach((change) => {
			if (change.type !== "added" || seenDocIds.has(change.doc.id)) return;
			seenDocIds.add(change.doc.id);
			const data = change.doc.data();
			const senderId = String(data?.senderId || "");
			if (!senderId) return;
			const lastWsAt = recentWsTimestamps.get(senderId) || 0;
			if (Date.now() - lastWsAt < 1500) return;
			onEvent({
				id: change.doc.id,
				senderId,
				createdAt: data?.createdAt
			});
		});
	}, (error) => {
		if (isFirestoreQuotaExceededError(error)) {
			notifyFirestoreQuotaExceeded();
			return;
		}
		onError?.(error);
	});
	return () => {
		unsubWs();
		unsubFirestore();
	};
}
export { partyRoomDataService as a, UserActionSheetModal as c, subscribeToLiveHeartEvents as i, sendLiveHeart as n, FastGiftDrawer as o, subscribeToLiveHeartCount as r, RoomViewersModal as s, getCurrentLiveHeartCount as t };
