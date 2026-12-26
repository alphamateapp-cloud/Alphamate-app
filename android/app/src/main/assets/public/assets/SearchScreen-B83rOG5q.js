import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { J as searchAllRealUsers, _ as useApp, h as RefreshScopeButton, m as PullToRefresh, q as fetchUsersByIds } from "./index-CcWP2ids.js";
import { n as UserBadgeStrip } from "./UserBadgeIcon-KeGk1PS3.js";
import { r as VerificationTicks } from "./VerificationTicks-BuG6vyMQ.js";
import { i as handleAvatarImgError, o as safeImageSrc, t as DEFAULT_AVATAR_URL } from "./imageHd-D9_FUHqa.js";
import { Mt as MessageCircle, _ as UserPlus, jn as Crown, p as Users, r as X, tt as Search, v as UserCheck, xn as Eye, yr as ArrowLeft } from "./vendor-icons-DBNWhXIh.js";
// src/screens/SearchScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var SearchScreen = () => {
	const { currentUser, realUsers, followingUserIds, followerUserIds, toggleFollowUser, openPublicUserProfile, startDirectMessage, navigateBack, refreshScope, userSyncRefreshEpoch, searchInitialTab, setSearchInitialTab } = useApp();
	const scrollContainerRef = (0, import_react.useRef)(null);
	const [query, setQuery] = (0, import_react.useState)("");
	const [directoryTab, setDirectoryTab] = (0, import_react.useState)(searchInitialTab || "all");
	const [remoteMatches, setRemoteMatches] = (0, import_react.useState)([]);
	const [hydratedFollowUsers, setHydratedFollowUsers] = (0, import_react.useState)([]);
	const [isSearching, setIsSearching] = (0, import_react.useState)(false);
	const [busyUserId, setBusyUserId] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (searchInitialTab) setDirectoryTab(searchInitialTab);
	}, [searchInitialTab]);
	(0, import_react.useEffect)(() => {
		const graphIds = Array.from(/* @__PURE__ */ new Set([...followingUserIds, ...followerUserIds])).filter((id) => id && id !== currentUser.id);
		if (graphIds.length === 0) {
			setHydratedFollowUsers([]);
			return;
		}
		const knownIds = new Set(realUsers.map((u) => u.id));
		const missingIds = graphIds.filter((id) => !knownIds.has(id));
		if (missingIds.length === 0) return;
		let cancelled = false;
		fetchUsersByIds(missingIds).then((fetched) => {
			if (!cancelled && fetched.length > 0) setHydratedFollowUsers(fetched);
		}).catch(() => {});
		return () => {
			cancelled = true;
		};
	}, [
		followingUserIds,
		followerUserIds,
		realUsers,
		currentUser.id
	]);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		const trimmed = query.trim();
		if (!trimmed && realUsers.length > 0 && userSyncRefreshEpoch === 0) {
			setRemoteMatches([]);
			setIsSearching(false);
			return;
		}
		setIsSearching(true);
		const timer = window.setTimeout(() => {
			searchAllRealUsers(query, {
				excludeUid: currentUser.id,
				cachedUsers: realUsers,
				maxResults: 80
			}).then((results) => {
				if (!cancelled) setRemoteMatches(results);
			}).catch(() => {
				if (!cancelled) setRemoteMatches([]);
			}).finally(() => {
				if (!cancelled) setIsSearching(false);
			});
		}, trimmed ? 220 : 0);
		return () => {
			cancelled = true;
			window.clearTimeout(timer);
		};
	}, [
		query,
		realUsers,
		currentUser.id,
		userSyncRefreshEpoch
	]);
	const friendUserIds = (0, import_react.useMemo)(() => followingUserIds.filter((id) => followerUserIds.includes(id)), [followingUserIds, followerUserIds]);
	const mergedDirectoryUsers = (0, import_react.useMemo)(() => {
		const byId = /* @__PURE__ */ new Map();
		realUsers.forEach((u) => {
			if (u.id && u.id !== currentUser.id) byId.set(u.id, u);
		});
		hydratedFollowUsers.forEach((u) => {
			if (u.id && u.id !== currentUser.id && !byId.has(u.id)) byId.set(u.id, u);
		});
		return Array.from(byId.values());
	}, [
		realUsers,
		hydratedFollowUsers,
		currentUser.id
	]);
	const displayedUsers = (0, import_react.useMemo)(() => {
		const trimmed = query.trim().toLowerCase().replace(/^@/, "");
		const base = remoteMatches.length > 0 || trimmed ? (() => {
			const byId = /* @__PURE__ */ new Map();
			remoteMatches.forEach((u) => {
				if (u.id && u.id !== currentUser.id) byId.set(u.id, u);
			});
			if (trimmed) hydratedFollowUsers.forEach((u) => {
				if (u.id && u.id !== currentUser.id && !byId.has(u.id) && (u.displayName.toLowerCase().includes(trimmed) || u.username.toLowerCase().includes(trimmed) || u.uniqueId.toLowerCase().includes(trimmed) || u.id.toLowerCase().includes(trimmed))) byId.set(u.id, u);
			});
			return Array.from(byId.values());
		})() : mergedDirectoryUsers;
		if (directoryTab === "friends") return base.filter((u) => friendUserIds.includes(u.id));
		if (directoryTab === "followers") return base.filter((u) => followerUserIds.includes(u.id));
		if (directoryTab === "following") return base.filter((u) => followingUserIds.includes(u.id));
		return base;
	}, [
		remoteMatches,
		mergedDirectoryUsers,
		hydratedFollowUsers,
		query,
		currentUser.id,
		directoryTab,
		friendUserIds,
		followerUserIds,
		followingUserIds
	]);
	const handleFollowToggle = async (e, targetUser) => {
		e.stopPropagation();
		if (busyUserId === targetUser.id) return;
		setBusyUserId(targetUser.id);
		try {
			await toggleFollowUser(targetUser);
		} finally {
			setBusyUserId(null);
		}
	};
	const handleMessageClick = async (e, targetUser) => {
		e.stopPropagation();
		await startDirectMessage(targetUser);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: scrollContainerRef,
		className: "relative w-full h-full min-h-screen bg-[#09070F] text-white overflow-y-auto",
		style: { paddingBottom: "calc(var(--app-keyboard-inset, 0px) + 6rem)" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PullToRefresh, {
				scrollContainerRef,
				label: "Refreshing directory...",
				onRefresh: () => refreshScope("search")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sticky top-0 z-30 w-full bg-[#09070F]/95 backdrop-blur-md border-b border-[#A855F7]/20 px-4 py-3 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: navigateBack,
							"aria-label": "Go back",
							className: "w-9 h-9 rounded-full bg-[#1A1133] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C084FC]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									placeholder: "Search name, @username or AM ID...",
									value: query,
									onChange: (e) => setQuery(e.target.value),
									autoFocus: true,
									className: "w-full h-11 pl-10 pr-9 rounded-2xl bg-[#140E28] border border-[#A855F7]/30 text-white placeholder-zinc-500 text-xs focus:border-[#EC4899] focus:outline-none"
								}),
								query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setQuery(""),
									"aria-label": "Clear search",
									className: "absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshScopeButton, {
							scope: "search",
							compact: true,
							className: "w-9 h-9 shrink-0",
							title: "Refresh user directory"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-between gap-2 overflow-x-auto scrollbar-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5 shrink-0",
						children: [
							{
								id: "all",
								label: `All (${mergedDirectoryUsers.length})`
							},
							{
								id: "friends",
								label: `Friends (${friendUserIds.length})`
							},
							{
								id: "followers",
								label: `Followers (${followerUserIds.length})`
							},
							{
								id: "following",
								label: `Following (${followingUserIds.length})`
							}
						].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setDirectoryTab(tab.id);
								setSearchInitialTab(tab.id);
							},
							className: `px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer shrink-0 ${directoryTab === tab.id ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md shadow-[#7928CA]/25" : "bg-[#150F2C] text-zinc-400 hover:text-white border border-white/5"}`,
							children: tab.label
						}, tab.id))
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 space-y-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-[11px] text-zinc-400 px-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-bold uppercase tracking-wider flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5 text-[#A855F7]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: query.trim() ? `Matching Users (${displayedUsers.length})` : `Registered Alpha Mate Members (${displayedUsers.length})` })]
					}), isSearching && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[#C084FC] font-semibold",
						children: "Updating..."
					})]
				}), displayedUsers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-14 px-5 rounded-3xl bg-[#130C24] border border-white/10 text-center space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-9 h-9 text-zinc-500 mx-auto" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-black text-white",
							children: isSearching ? "Searching Alpha Mate directory..." : "No matching users found"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-400 max-w-xs mx-auto",
							children: query.trim() ? "Try a different name, @username, or Alpha Mate AM_ ID." : "Real registered Alpha Mate users appear here automatically as members join."
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2",
					children: displayedUsers.map((user) => {
						const isFollowing = followingUserIds.includes(user.id);
						const followsMe = followerUserIds.includes(user.id);
						const isBusy = busyUserId === user.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => openPublicUserProfile(user),
							className: "p-3 rounded-2xl bg-[#140D26] hover:bg-[#1B1234] border border-white/10 hover:border-[#A855F7]/45 flex items-center justify-between gap-3 cursor-pointer transition-all",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: safeImageSrc(user.avatar, DEFAULT_AVATAR_URL),
										alt: "",
										referrerPolicy: "no-referrer",
										onError: (e) => handleAvatarImgError(e),
										className: "w-12 h-12 rounded-full object-cover border border-[#A855F7]/50 bg-[#1F153B]"
									}), user.countryFlag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute -bottom-0.5 -right-0.5 text-xs bg-[#140D26] rounded-full px-0.5",
										children: user.countryFlag
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 flex-wrap",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs sm:text-sm font-black text-white truncate max-w-[140px]",
													children: user.displayName
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationTicks, {
													isAccountVerified: Boolean(user.isAccountVerified || user.greenTick),
													isBlueTickVerified: Boolean(user.isVerified),
													size: "sm"
												}),
												user.vipTier > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[9px] font-black border border-amber-500/30 flex items-center gap-0.5 shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["VIP ", user.vipTier] })]
												}),
												user.equippedBadgeIds && user.equippedBadgeIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserBadgeStrip, {
													badgeIds: user.equippedBadgeIds,
													size: "xs"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 text-[10.5px] text-zinc-400 truncate mt-0.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-zinc-300 font-semibold",
													children: ["@", user.username]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono text-[#C084FC]",
													children: user.uniqueId
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Lv.", user.level] })
											]
										}),
										followsMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-block mt-1 px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[9.5px] font-bold",
											children: isFollowing ? "Mutual Friends" : "Follows you"
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isBusy,
										onClick: (e) => handleFollowToggle(e, user),
										className: `min-h-[36px] px-3 rounded-xl text-[11px] font-black flex items-center gap-1 transition-all cursor-pointer active:scale-95 disabled:opacity-60 ${isFollowing && followsMe ? "bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-300" : isFollowing ? "bg-white/10 hover:bg-white/15 border border-white/15 text-zinc-200" : followsMe ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-md shadow-emerald-500/20" : "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md shadow-[#EC4899]/20"}`,
										children: isFollowing && followsMe ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5 text-emerald-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Friends" })] }) : isFollowing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Following" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: followsMe ? "Follow Back" : "Follow" })] })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: (e) => handleMessageClick(e, user),
										title: `Chat with ${user.displayName}`,
										"aria-label": `Chat with ${user.displayName}`,
										className: "w-9 h-9 rounded-xl bg-[#1F153B] hover:bg-[#2B1D52] border border-[#A855F7]/30 flex items-center justify-center text-[#C084FC] hover:text-white cursor-pointer transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: (e) => {
											e.stopPropagation();
											openPublicUserProfile(user);
										},
										title: "Visit Profile",
										"aria-label": `Visit ${user.displayName} profile`,
										className: "w-9 h-9 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer transition-colors hidden sm:flex",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
									})
								]
							})]
						}, user.id);
					})
				})]
			})
		]
	});
};
export { SearchScreen };
