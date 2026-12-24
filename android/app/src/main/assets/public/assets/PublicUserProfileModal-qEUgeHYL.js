import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { Ft as MapPin, G as Shield, Mt as MessageCircle, P as Sparkles, Pn as Copy, Zn as Check, _ as UserPlus, jn as Crown, mn as Film, mt as Play, p as Users, r as X, tn as Heart, v as UserCheck, xn as Eye } from "./vendor-icons-B3JCwiKM.js";
import { K as fetchUserFollowCounts, Lt as subscribeToCreatorReels, Q as subscribeToUserBadgeStats, X as getCachedUserProfileSnippet, Y as cacheUserProfileSnippet, _ as useApp, c as copyToClipboard, on as formatGiftNumber } from "./index-CVvnlJa1.js";
import { Ht as subscribeToPublicUserProfile, _n as resolveUserBlueTickVerified } from "./firebase-DlDK1w4m.js";
import { n as UserBadgeStrip } from "./UserBadgeIcon-iBcebuXc.js";
import { i as VerificationTicksInfoModal } from "./VerificationTicks-Cb3H9vhz.js";
import { t as VerificationBadge } from "./VerificationBadge-ChaxNUgP.js";
import { i as handleAvatarImgError, o as safeImageSrc, t as DEFAULT_AVATAR_URL } from "./imageHd-D9_FUHqa.js";
import { t as LinkedBioText } from "./bioLinkHelper-DyKD9ZDy.js";
// src/components/modals/PublicUserProfileModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PublicUserProfileModal = () => {
	const { viewingPublicUser, closePublicUserProfile, currentUser, followingUserIds, followerUserIds, toggleFollowUser, startDirectMessage, videos } = useApp();
	const [followBusy, setFollowBusy] = (0, import_react.useState)(false);
	const [copiedId, setCopiedId] = (0, import_react.useState)(false);
	const [counts, setCounts] = (0, import_react.useState)({
		followersCount: 0,
		followingCount: 0,
		friendsCount: 0
	});
	const [creatorReels, setCreatorReels] = (0, import_react.useState)([]);
	const [badgeIds, setBadgeIds] = (0, import_react.useState)([]);
	const [liveProfile, setLiveProfile] = (0, import_react.useState)(null);
	const [showTicksInfo, setShowTicksInfo] = (0, import_react.useState)(false);
	const [playingVideo, setPlayingVideo] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!viewingPublicUser?.id) return;
		let cancelled = false;
		setLiveProfile(null);
		setBadgeIds(viewingPublicUser.equippedBadgeIds || []);
		setCounts({
			followersCount: Number(viewingPublicUser.followersCount ?? 0),
			followingCount: Number(viewingPublicUser.followingCount ?? 0),
			friendsCount: 0
		});
		getCachedUserProfileSnippet(viewingPublicUser.id).then((snippet) => {
			if (cancelled || !snippet) return;
			setLiveProfile((prev) => prev || snippet);
			if (Array.isArray(snippet.equippedBadgeIds) && snippet.equippedBadgeIds.length > 0) setBadgeIds((prev) => prev.length > 0 ? prev : snippet.equippedBadgeIds || []);
			setCounts((prev) => ({
				followersCount: prev.followersCount || snippet.followersCount,
				followingCount: prev.followingCount || snippet.followingCount,
				friendsCount: prev.friendsCount
			}));
		}).catch(() => {});
		cacheUserProfileSnippet(viewingPublicUser);
		fetchUserFollowCounts(viewingPublicUser.id).then((res) => {
			if (!cancelled) setCounts({
				followersCount: res.followersCount,
				followingCount: res.followingCount,
				friendsCount: res.friendsCount
			});
		}).catch(() => {});
		const unsubProfile = subscribeToPublicUserProfile(viewingPublicUser.id, (data) => {
			if (!cancelled && data) {
				setLiveProfile(data);
				if (Array.isArray(data.equippedBadgeIds)) setBadgeIds(data.equippedBadgeIds);
				cacheUserProfileSnippet({
					...viewingPublicUser,
					...data,
					id: viewingPublicUser.id
				});
			}
		});
		const unsubBadges = subscribeToUserBadgeStats(viewingPublicUser.id, (stats) => {
			if (!cancelled && stats?.equippedBadgeIds?.length) setBadgeIds(stats.equippedBadgeIds);
		});
		const unsubCreatorReels = subscribeToCreatorReels(viewingPublicUser.id, (reels) => {
			if (!cancelled) setCreatorReels(reels);
		});
		return () => {
			cancelled = true;
			unsubProfile();
			unsubBadges();
			unsubCreatorReels();
		};
	}, [viewingPublicUser]);
	if (!viewingPublicUser) return null;
	const profileUser = {
		...viewingPublicUser,
		displayName: String(liveProfile?.displayName || viewingPublicUser.displayName || "Alpha Mate"),
		username: String(liveProfile?.username || viewingPublicUser.username || "user"),
		uniqueId: String(liveProfile?.uniqueId || viewingPublicUser.uniqueId || viewingPublicUser.id),
		avatar: safeImageSrc(liveProfile?.avatar || liveProfile?.photoURL || viewingPublicUser.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
		bio: liveProfile?.bio !== void 0 ? String(liveProfile.bio || "") : viewingPublicUser.bio || "",
		level: Math.max(0, Number(liveProfile?.level ?? viewingPublicUser.level ?? 0)),
		vipTier: Math.max(0, Number(liveProfile?.vipTier ?? viewingPublicUser.vipTier ?? 0)),
		isVerified: liveProfile ? resolveUserBlueTickVerified(liveProfile, false) : resolveUserBlueTickVerified(viewingPublicUser, false),
		isAccountVerified: false,
		countryFlag: liveProfile?.countryFlag ?? viewingPublicUser.countryFlag
	};
	const isMe = profileUser.id === currentUser.id;
	const isFollowing = followingUserIds.includes(profileUser.id);
	const followsMe = followerUserIds.includes(profileUser.id);
	const creatorVideoItems = [];
	const seenVideoIds = /* @__PURE__ */ new Set();
	creatorReels.forEach((r) => {
		if (seenVideoIds.has(r.id)) return;
		seenVideoIds.add(r.id);
		creatorVideoItems.push({
			id: r.id,
			title: r.title || "Uploaded Video",
			description: r.caption,
			videoUrl: r.videoUrl,
			thumbnail: r.thumbnailUrl,
			likes: Math.max(0, r.likesCount || 0),
			comments: Math.max(0, r.commentsCount || 0),
			views: Math.max(0, r.viewsCount || 0)
		});
	});
	videos.forEach((v) => {
		if (v.user.id === profileUser.id && !seenVideoIds.has(v.id)) {
			seenVideoIds.add(v.id);
			creatorVideoItems.push({
				id: v.id,
				title: v.title || "Uploaded Video",
				description: v.description,
				videoUrl: v.videoUrl,
				thumbnail: v.thumbnail,
				likes: Math.max(0, v.likes || 0),
				comments: Math.max(0, v.commentsCount || 0),
				views: Math.max(0, v.viewsCount || 0)
			});
		}
	});
	let totalCreatorLikes = 0;
	let totalCreatorComments = 0;
	let totalCreatorViews = 0;
	creatorVideoItems.forEach((entry) => {
		totalCreatorLikes += entry.likes;
		totalCreatorComments += entry.comments;
		totalCreatorViews += entry.views;
	});
	const handleToggleFollow = async () => {
		if (isMe || followBusy) return;
		setFollowBusy(true);
		try {
			const next = await toggleFollowUser(profileUser);
			setCounts((prev) => ({
				...prev,
				followersCount: Math.max(0, prev.followersCount + (next ? 1 : -1)),
				friendsCount: followsMe ? Math.max(0, prev.friendsCount + (next ? 1 : -1)) : prev.friendsCount
			}));
		} finally {
			setFollowBusy(false);
		}
	};
	const handleCopyId = async () => {
		await copyToClipboard(profileUser.uniqueId);
		setCopiedId(true);
		setTimeout(() => setCopiedId(false), 1800);
	};
	const handleMessage = async () => {
		const target = profileUser;
		closePublicUserProfile();
		await startDirectMessage(target);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": `${profileUser.displayName} profile`,
		className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4",
		onClick: closePublicUserProfile,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				onClick: (e) => e.stopPropagation(),
				className: "w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#110A22] border border-[#A855F7]/35 shadow-2xl text-white",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative h-24 bg-gradient-to-r from-[#581C87] via-[#7928CA] to-[#EC4899]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: closePublicUserProfile,
						"aria-label": "Close profile",
						className: "absolute top-3 right-3 w-9 h-9 rounded-full bg-black/45 hover:bg-black/65 border border-white/15 flex items-center justify-center text-white cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 pb-6 -mt-10 relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-end justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative shrink-0 mb-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: safeImageSrc(profileUser.avatar, DEFAULT_AVATAR_URL),
										alt: "",
										referrerPolicy: "no-referrer",
										onError: (e) => handleAvatarImgError(e),
										className: "w-20 h-20 rounded-full object-cover border-4 border-[#110A22] shadow-xl bg-[#1A1033]"
									}),
									profileUser.countryFlag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute top-0 right-0 text-sm bg-[#110A22] rounded-full px-1 shadow",
										children: profileUser.countryFlag
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationBadge, {
										isVerified: Boolean(profileUser.isAccountVerified),
										isRespected: Boolean(profileUser.isVerified),
										size: "sm",
										position: "bottom-center",
										onClick: () => setShowTicksInfo(true)
									})
								]
							}), !isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 pb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: followBusy,
									onClick: handleToggleFollow,
									className: `min-h-[40px] px-4 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 disabled:opacity-60 ${isFollowing && followsMe ? "bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/45 text-emerald-300" : isFollowing ? "bg-white/10 hover:bg-white/15 border border-white/15 text-zinc-200" : followsMe ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/25" : "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-lg shadow-[#EC4899]/25"}`,
									children: isFollowing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: followsMe ? "Friends" : "Following" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: followsMe ? "Follow Back" : "Follow" })] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleMessage,
									className: "min-h-[40px] px-3.5 rounded-xl bg-[#1E133B] hover:bg-[#2A1B52] border border-[#A855F7]/35 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer active:scale-95",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Chat" })]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 flex-wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-lg font-black text-white",
										children: profileUser.displayName
									}), badgeIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserBadgeStrip, {
										badgeIds,
										size: "sm"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 flex-wrap text-xs text-zinc-400",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["@", profileUser.username] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleCopyId,
											className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-[11px] cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["ID: ", profileUser.uniqueId] }), copiedId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3 h-3 text-zinc-400" })]
										})
									]
								}),
								followsMe && !isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-bold text-emerald-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isFollowing ? "Mutual Friends" : "Follows you" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "auto",
									className: "text-xs text-zinc-300 pt-1 leading-relaxed break-words whitespace-pre-wrap",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinkedBioText, { text: profileUser.bio || "Alpha Mate Member" })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid grid-cols-4 gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2 rounded-2xl bg-[#180E30] border border-white/10 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-white tabular-nums",
										children: counts.followersCount.toLocaleString()
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[9.5px] text-zinc-400 flex items-center justify-center gap-0.5 mt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Followers" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2 rounded-2xl bg-[#180E30] border border-white/10 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-white tabular-nums",
										children: counts.followingCount.toLocaleString()
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[9.5px] text-zinc-400 mt-0.5",
										children: "Following"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2 rounded-2xl bg-[#180E30] border border-emerald-500/20 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-emerald-300 tabular-nums",
										children: counts.friendsCount.toLocaleString()
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[9.5px] text-emerald-300/80 mt-0.5",
										children: "Friends"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2 rounded-2xl bg-[#180E30] border border-white/10 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-amber-300 flex items-center justify-center gap-0.5",
										children: profileUser.vipTier > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["VIP ", profileUser.vipTier] })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Lv.", profileUser.level] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[9.5px] text-zinc-400 mt-0.5",
										children: profileUser.vipTier > 0 ? `Lv.${profileUser.level}` : "Tier Rank"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-1.5",
							children: [
								(liveProfile?.country || profileUser.country) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/5 border border-white/10 text-[10.5px] text-zinc-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3 h-3 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [profileUser.countryFlag ? `${profileUser.countryFlag} ` : "", liveProfile?.country || profileUser.country] })]
								}),
								(liveProfile?.familyCrew || profileUser.familyCrew) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#7928CA]/20 border border-[#A855F7]/35 text-[10.5px] text-purple-200 font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-3 h-3 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: liveProfile?.familyCrew || profileUser.familyCrew })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-500/15 border border-amber-400/30 text-[10.5px] text-amber-200 font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-3 h-3 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [creatorVideoItems.length, " Uploaded Videos"] })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2.5 grid grid-cols-4 gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2 rounded-2xl bg-[#180E30]/80 border border-white/10 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-amber-300 tabular-nums",
										children: formatGiftNumber(creatorVideoItems.length)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[9.5px] text-zinc-400 flex items-center justify-center gap-0.5 mt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-2.5 h-2.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Videos" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2 rounded-2xl bg-[#180E30]/80 border border-white/10 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-rose-300 tabular-nums",
										children: formatGiftNumber(totalCreatorLikes)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[9.5px] text-zinc-400 flex items-center justify-center gap-0.5 mt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-2.5 h-2.5 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Likes" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2 rounded-2xl bg-[#180E30]/80 border border-white/10 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-cyan-200 tabular-nums",
										children: formatGiftNumber(totalCreatorViews)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[9.5px] text-zinc-400 flex items-center justify-center gap-0.5 mt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-2.5 h-2.5 text-cyan-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Views" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2 rounded-2xl bg-[#180E30]/80 border border-white/10 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-purple-200 tabular-nums",
										children: formatGiftNumber(totalCreatorComments)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[9.5px] text-zinc-400 flex items-center justify-center gap-0.5 mt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-2.5 h-2.5 text-purple-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Replies" })]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-xs font-black uppercase tracking-wider text-zinc-300 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Uploaded Videos (",
										creatorVideoItems.length,
										")"
									] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-500",
									children: "Tap to watch"
								})]
							}), creatorVideoItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "py-5 px-3 rounded-2xl bg-[#180E30]/60 border border-white/5 text-center text-[11px] text-zinc-400",
								children: "No uploaded videos yet."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2",
								children: creatorVideoItems.map((vid) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setPlayingVideo(vid),
									className: "relative aspect-[3/4] rounded-xl overflow-hidden bg-[#180E30] border border-white/10 hover:border-[#EC4899]/60 group text-left cursor-pointer",
									children: [
										vid.thumbnail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: safeImageSrc(vid.thumbnail, DEFAULT_AVATAR_URL),
											alt: vid.title,
											className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
										}) : vid.videoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
											src: vid.videoUrl,
											muted: true,
											playsInline: true,
											preload: "metadata",
											className: "w-full h-full object-cover"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full h-full flex items-center justify-center bg-[#211340]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-6 h-6 text-zinc-500" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 flex items-center justify-center text-white",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3 h-3 fill-white" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute bottom-1.5 left-1.5 right-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] font-bold text-white truncate",
												children: vid.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 text-[9px] text-zinc-300",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["👁 ", formatGiftNumber(vid.views)] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["♥ ", formatGiftNumber(vid.likes)] })]
											})]
										})
									]
								}, vid.id))
							})]
						})
					]
				})]
			}),
			playingVideo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => setPlayingVideo(null),
				className: "fixed inset-0 z-[70] bg-black/95 backdrop-blur-md flex items-center justify-center p-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-md rounded-3xl bg-[#110A22] border border-[#A855F7]/40 overflow-hidden shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 flex items-center justify-between border-b border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs font-black text-white truncate",
									children: playingVideo.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] text-zinc-400 truncate",
									children: [
										profileUser.displayName,
										" • 👁 ",
										formatGiftNumber(playingVideo.views),
										" • ♥",
										" ",
										formatGiftNumber(playingVideo.likes)
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPlayingVideo(null),
								className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-black aspect-[9/14] max-h-[70dvh] flex items-center justify-center",
							children: playingVideo.videoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src: playingVideo.videoUrl,
								poster: playingVideo.thumbnail,
								controls: true,
								autoPlay: true,
								playsInline: true,
								className: "w-full h-full object-contain"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center p-6 text-xs text-zinc-400",
								children: "Video file preview unavailable."
							})
						}),
						playingVideo.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-4 py-2.5 text-[11px] text-zinc-300 border-t border-white/10",
							children: playingVideo.description
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationTicksInfoModal, {
				isOpen: showTicksInfo,
				onClose: () => setShowTicksInfo(false),
				displayName: profileUser.displayName,
				isAccountVerified: Boolean(profileUser.isAccountVerified),
				isBlueTickVerified: Boolean(profileUser.isVerified),
				isOwnProfile: isMe
			})
		]
	});
};
export { PublicUserProfileModal };
