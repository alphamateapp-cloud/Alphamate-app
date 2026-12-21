import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { Mn as Crown, P as Sparkles, _r as ArrowUpRight, an as Globe, ct as RefreshCw, on as Gift, p as Users, r as X, rr as Calendar, tt as Search, x as Trophy, zn as Clock } from "./vendor-icons-m0EgaBgz.js";
import { _ as useApp, h as RefreshScopeButton, in as formatLeaderboardScore, m as PullToRefresh } from "./index-C0L1fkAd.js";
import { a as formatDayLabel, c as formatWeekLabel, d as getCountdownUntilMonthReset, f as getCountdownUntilWeekReset, l as getCountdownUntilDayReset, m as getCurrentHourKey, o as formatHourLabel, p as getCurrentDayKey, r as buildMergedLeaderboardList, s as formatMonthLabel, u as getCountdownUntilHourReset } from "./leaderboardService-BnI35uzv.js";
import { n as UserBadgeStrip } from "./UserBadgeIcon-BFImuz9n.js";
// src/components/leaderboard/GlobalWeeklyLeaderboard.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var AVATAR_GRADIENTS = [
	"from-[#7928CA] to-[#EC4899]",
	"from-[#2563EB] to-[#7C3AED]",
	"from-[#059669] to-[#0284C7]",
	"from-[#D97706] to-[#E11D48]",
	"from-[#9333EA] to-[#06B6D4]",
	"from-[#DB2777] to-[#F59E0B]"
];
function getInitials(name) {
	const parts = String(name || "AM").trim().split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "AM";
	if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
	return `${parts[0][0] || ""}${parts[1][0] || ""}`.toUpperCase();
}
function getGradientClass(uid) {
	let sum = 0;
	for (let i = 0; i < uid.length; i += 1) sum += uid.charCodeAt(i);
	return AVATAR_GRADIENTS[sum % AVATAR_GRADIENTS.length];
}
function formatCompactNumber(num) {
	return formatLeaderboardScore(num);
}
var LeaderboardAvatar = ({ name, avatar, uid, sizeClass = "w-10 h-10", textClass = "text-xs", ringClass = "border border-white/15" }) => {
	const [imgFailed, setImgFailed] = (0, import_react.useState)(false);
	if (Boolean(avatar && avatar.trim() && !imgFailed)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: avatar,
		alt: name,
		referrerPolicy: "no-referrer",
		onError: () => setImgFailed(true),
		className: `${sizeClass} rounded-full object-cover shrink-0 ${ringClass}`
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-label": name,
		className: `${sizeClass} rounded-full bg-gradient-to-br ${getGradientClass(uid)} flex items-center justify-center font-black text-white shrink-0 select-none ${textClass} ${ringClass}`,
		children: getInitials(name)
	});
};
var GlobalWeeklyLeaderboardModal = () => {
	const { showLeaderboardModal, setShowLeaderboardModal, leaderboardInitialScope, currentUser, firebaseUser, realUsers, leaderboardMonthKey, leaderboardPreviousMonthKey, leaderboardWeekKey, firestoreLeaderboardEntries, previousMonthLeaderboardEntries, loadPreviousMonthLeaderboard, userHistoricalStats, refreshScope, openPublicUserProfile } = useApp();
	const [scope, setScope] = (0, import_react.useState)(leaderboardInitialScope);
	const [role, setRole] = (0, import_react.useState)("hosts");
	const [monthView, setMonthView] = (0, import_react.useState)("current");
	const [searchTerm, setSearchTerm] = (0, import_react.useState)("");
	const [loadingPrevMonth, setLoadingPrevMonth] = (0, import_react.useState)(false);
	const [clockTick, setClockTick] = (0, import_react.useState)(0);
	const myRowRef = (0, import_react.useRef)(null);
	const listContainerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (showLeaderboardModal) {
			setScope(leaderboardInitialScope);
			setMonthView("current");
		}
	}, [showLeaderboardModal, leaderboardInitialScope]);
	(0, import_react.useEffect)(() => {
		if (!showLeaderboardModal) return;
		const timer = setInterval(() => setClockTick((t) => t + 1), 3e4);
		return () => clearInterval(timer);
	}, [showLeaderboardModal]);
	const currentDayKey = (0, import_react.useMemo)(() => getCurrentDayKey(), [clockTick]);
	const currentHourKey = (0, import_react.useMemo)(() => getCurrentHourKey(), [clockTick]);
	const handleSelectMonthView = async (view) => {
		setMonthView(view);
		if (view === "previous") {
			setScope("global");
			setLoadingPrevMonth(true);
			await loadPreviousMonthLeaderboard().catch(() => {});
			setLoadingPrevMonth(false);
		}
	};
	const activeMonthKey = monthView === "previous" ? leaderboardPreviousMonthKey : leaderboardMonthKey;
	const isCurrentMonth = monthView === "current";
	const { ranked, totalUsers, myRank, myEntry } = (0, import_react.useMemo)(() => buildMergedLeaderboardList({
		firestoreEntries: monthView === "previous" ? previousMonthLeaderboardEntries : firestoreLeaderboardEntries,
		currentUser,
		activeUid: firebaseUser?.uid || currentUser.id,
		allRealUsers: realUsers,
		monthKey: activeMonthKey,
		currentWeekKey: leaderboardWeekKey,
		currentDayKey,
		currentHourKey,
		scope: monthView === "previous" ? "global" : scope,
		role,
		metric: "gifts",
		isCurrentMonth
	}), [
		monthView,
		previousMonthLeaderboardEntries,
		firestoreLeaderboardEntries,
		currentUser,
		firebaseUser?.uid,
		realUsers,
		activeMonthKey,
		leaderboardWeekKey,
		currentDayKey,
		currentHourKey,
		scope,
		role,
		isCurrentMonth
	]);
	const filteredEntries = (0, import_react.useMemo)(() => {
		const q = searchTerm.trim().toLowerCase();
		if (!q) return ranked;
		return ranked.filter((item) => item.displayName.toLowerCase().includes(q) || item.username.toLowerCase().includes(q) || item.uniqueId.toLowerCase().includes(q));
	}, [ranked, searchTerm]);
	if (!showLeaderboardModal) return null;
	const isSearching = searchTerm.trim().length > 0;
	const showPodium = !isSearching && filteredEntries.length >= 3;
	const podium = showPodium ? filteredEntries.slice(0, 3) : [];
	const listRows = showPodium ? filteredEntries.slice(3) : filteredEntries;
	const resetInfo = scope === "hourly" && isCurrentMonth ? getCountdownUntilHourReset() : scope === "daily" && isCurrentMonth ? getCountdownUntilDayReset() : scope === "weekly" && isCurrentMonth ? getCountdownUntilWeekReset() : getCountdownUntilMonthReset();
	const myUid = firebaseUser?.uid || currentUser.id;
	const handleOpenEntryProfile = (entry) => {
		const matched = realUsers.find((u) => u.id === entry.uid);
		if (matched) {
			openPublicUserProfile(matched);
			return;
		}
		openPublicUserProfile({
			id: entry.uid,
			uniqueId: entry.uniqueId,
			username: entry.username,
			displayName: entry.displayName,
			avatar: entry.avatar,
			bio: "Alpha Mate Member",
			followersCount: 0,
			followingCount: 0,
			likesCount: 0,
			level: entry.level,
			xp: 0,
			nextLevelXp: 100,
			vipTier: entry.vipTier,
			coins: 0,
			diamonds: entry.receivedDiamonds || 0,
			isVerified: false,
			countryFlag: entry.countryFlag,
			equippedBadgeIds: entry.equippedBadgeIds
		});
	};
	const scrollToMyRow = () => {
		if (myRowRef.current) myRowRef.current.scrollIntoView({
			behavior: "smooth",
			block: "center"
		});
		else if (listContainerRef.current) listContainerRef.current.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Alpha Mate Global Real-Time Top 100 Ranking",
		className: "fixed inset-0 z-[70] bg-black/85 backdrop-blur-md flex items-end sm:items-center justify-center sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full sm:max-w-xl h-[92dvh] sm:h-[88dvh] rounded-t-3xl sm:rounded-3xl bg-[#0D0919] border border-[#A855F7]/30 shadow-2xl flex flex-col overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 pt-4 pb-3 border-b border-white/10 bg-gradient-to-b from-[#1A1035] to-[#0D0919] shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 via-[#EC4899] to-[#7928CA] flex items-center justify-center text-white shadow-lg shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-5 h-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base font-black text-white tracking-tight truncate",
										children: "Global Ranking · Top 100"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-zinc-400 tabular-nums truncate",
										children: [
											"Live Real-Time (",
											totalUsers,
											"/100) ·",
											" ",
											isCurrentMonth ? scope === "hourly" ? `${formatHourLabel(currentHourKey)} · Resets in ${resetInfo.formatted}` : scope === "daily" ? `${formatDayLabel(currentDayKey)} · Resets in ${resetInfo.formatted}` : scope === "weekly" ? `${formatWeekLabel(leaderboardWeekKey)} · Resets in ${resetInfo.formatted}` : `${formatMonthLabel(activeMonthKey)} · Resets in ${resetInfo.formatted}` : `${formatMonthLabel(activeMonthKey)} · Past Month Archive`
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshScopeButton, {
									scope: "leaderboard",
									compact: true,
									className: "w-11 h-11 rounded-2xl",
									title: "Refresh rankings"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowLeaderboardModal(false),
									"aria-label": "Close leaderboard",
									className: "w-11 h-11 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid grid-cols-2 gap-1.5 rounded-2xl bg-[#090612] border border-white/10 p-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setRole("hosts"),
								className: `min-h-[38px] px-3 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${role === "hosts" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "text-zinc-400 hover:text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Top Hosts" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setRole("gifters"),
								className: `min-h-[38px] px-3 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${role === "gifters" ? "bg-gradient-to-r from-amber-500 to-pink-500 text-white shadow-md" : "text-zinc-400 hover:text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Top Gifters" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex-1 min-w-[230px] grid grid-cols-4 rounded-2xl bg-[#090612] border border-white/10 p-1 gap-1",
								children: [
									{
										id: "hourly",
										label: "Hourly",
										icon: Clock
									},
									{
										id: "daily",
										label: "Daily",
										icon: Calendar
									},
									{
										id: "weekly",
										label: "Weekly",
										icon: Sparkles
									},
									{
										id: "global",
										label: "Monthly",
										icon: Globe
									}
								].map((tab) => {
									const Icon = tab.icon;
									const active = isCurrentMonth && scope === tab.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setMonthView("current");
											setScope(tab.id);
										},
										className: `min-h-[36px] px-1.5 rounded-xl text-[10.5px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${active ? "bg-[#2A1752] border border-[#A855F7]/60 text-white shadow-sm" : "text-zinc-400 hover:text-white"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: tab.label
										})]
									}, tab.id);
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleSelectMonthView(monthView === "current" ? "previous" : "current"),
								className: `min-h-[38px] px-2.5 rounded-2xl border text-[10.5px] font-bold flex items-center gap-1 transition-colors cursor-pointer shrink-0 ${monthView === "previous" ? "bg-amber-400/15 border-amber-400/50 text-amber-300" : "bg-[#140E27] border-white/10 text-zinc-300 hover:text-white"}`,
								title: "View previous month's final rankings",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: monthView === "previous" ? "Current" : formatMonthLabel(leaderboardPreviousMonthKey) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2.5 relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: searchTerm,
									onChange: (e) => setSearchTerm(e.target.value),
									placeholder: `Search Top 100 by name, @username or AM ID...`,
									className: "w-full h-11 pl-10 pr-9 rounded-2xl bg-[#090612] border border-white/10 focus:border-[#A855F7] text-xs text-white placeholder-zinc-500 focus:outline-none"
								}),
								searchTerm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSearchTerm(""),
									"aria-label": "Clear search",
									className: "absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex items-center justify-between text-[10px] text-zinc-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: role === "hosts" ? "Ranked by Total Gifts Received (Party + Live)" : "Ranked by Total Gifts Sent (Party + Live)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1 text-emerald-300 font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Real-Time Global Sync" })]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: listContainerRef,
					className: "flex-1 overflow-y-auto overscroll-contain px-4 py-3 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PullToRefresh, {
						scrollContainerRef: listContainerRef,
						label: "Refreshing rankings...",
						onRefresh: () => refreshScope("leaderboard")
					}), loadingPrevMonth ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-12 text-center text-xs text-zinc-400",
						children: [
							"Loading ",
							formatMonthLabel(activeMonthKey),
							" rankings..."
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [podium.length === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2 items-end pt-2 pb-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								onClick: () => handleOpenEntryProfile(podium[1]),
								className: "cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PodiumCard, {
									entry: podium[1],
									place: 2,
									myUid,
									myBadgeIds: userHistoricalStats.equippedBadgeIds,
									myEarnedBadges: userHistoricalStats.earnedBadges
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								onClick: () => handleOpenEntryProfile(podium[0]),
								className: "cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PodiumCard, {
									entry: podium[0],
									place: 1,
									myUid,
									myBadgeIds: userHistoricalStats.equippedBadgeIds,
									myEarnedBadges: userHistoricalStats.earnedBadges
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								onClick: () => handleOpenEntryProfile(podium[2]),
								className: "cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PodiumCard, {
									entry: podium[2],
									place: 3,
									myUid,
									myBadgeIds: userHistoricalStats.equippedBadgeIds,
									myEarnedBadges: userHistoricalStats.earnedBadges
								})
							})
						]
					}), listRows.length === 0 && podium.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-12 px-4 rounded-2xl bg-[#130C24] border border-white/10 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-8 h-8 text-zinc-500 mx-auto mb-2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-white",
								children: isSearching ? "No matching users found" : "No gifts recorded in this period yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400 mt-1",
								children: isSearching ? "Try another display name, @handle, or unique Alpha Mate ID." : "Send gifts in Live Streams or Party Rooms to climb Global Top 100!"
							})
						]
					}) : listRows.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-1.5 pb-2",
						children: listRows.map((entry) => {
							const isMe = entry.uid === myUid;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								ref: isMe ? myRowRef : void 0,
								onClick: () => handleOpenEntryProfile(entry),
								className: `min-h-[60px] px-3 py-2 rounded-2xl border flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${isMe ? "bg-gradient-to-r from-[#7928CA]/25 to-[#EC4899]/20 border-[#EC4899]/60" : "bg-[#130D24] border-white/5 hover:border-[#A855F7]/40"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `w-8 text-center font-black text-xs tabular-nums shrink-0 ${entry.rank <= 10 ? "text-amber-300" : "text-zinc-400"}`,
											children: ["#", entry.rank]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaderboardAvatar, {
											name: entry.displayName,
											avatar: entry.avatar,
											uid: entry.uid,
											sizeClass: "w-10 h-10",
											textClass: "text-xs",
											ringClass: isMe ? "border-2 border-[#EC4899]" : "border border-white/15"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-bold text-white truncate",
														children: entry.displayName
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserBadgeStrip, {
														badgeIds: isMe ? userHistoricalStats.equippedBadgeIds : entry.equippedBadgeIds,
														earnedBadges: isMe ? userHistoricalStats.earnedBadges : void 0,
														size: "xs"
													}),
													isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-black text-[#EC4899] shrink-0",
														children: "YOU"
													}),
													entry.countryFlag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] shrink-0",
														children: entry.countryFlag
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[10.5px] text-zinc-400 tabular-nums truncate",
												children: [
													"@",
													entry.username,
													" · Lv.",
													entry.level,
													entry.vipTier > 0 ? ` · VIP ${entry.vipTier}` : ""
												]
											})]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right shrink-0 space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs font-black text-amber-300 tabular-nums",
										children: [formatCompactNumber(entry.displayGiftsCoins), " Coins"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] text-zinc-400 tabular-nums",
										children: role === "hosts" ? "Received 🎁" : "Gifted 🎁"
									})]
								})]
							}, entry.uid);
						})
					}) : null] })]
				}),
				myEntry && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 border-t border-white/10 bg-[#150E2B] flex items-center justify-between gap-3 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-[#7928CA]/40 to-[#EC4899]/40 border border-[#EC4899]/50 text-xs font-black text-white tabular-nums shrink-0",
								children: myRank ? `#${myRank}` : "--"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaderboardAvatar, {
								name: myEntry.displayName,
								avatar: myEntry.avatar,
								uid: myEntry.uid,
								sizeClass: "w-9 h-9",
								textClass: "text-[11px]",
								ringClass: "border border-[#EC4899]"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs font-bold text-white truncate",
									children: [myEntry.displayName, " (You)"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[10.5px] text-zinc-300 tabular-nums truncate",
									children: [
										formatCompactNumber(myEntry.displayGiftsCoins),
										" ",
										role === "hosts" ? "gift coins received" : "gift coins sent"
									]
								})]
							})
						]
					}), !isSearching && myRank && myRank > 3 && myRank <= 100 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: scrollToMyRow,
						className: "min-h-[40px] px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold flex items-center gap-1 shrink-0 cursor-pointer transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Locate" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-3.5 h-3.5" })]
					})]
				})
			]
		})
	});
};
var PodiumCard = ({ entry, place, myUid, myBadgeIds, myEarnedBadges }) => {
	const isFirst = place === 1;
	const isMe = entry.uid === myUid;
	const borderClass = place === 1 ? "border-amber-400/60 bg-gradient-to-b from-amber-500/20 via-[#1D123B] to-[#130C26]" : place === 2 ? "border-zinc-300/40 bg-gradient-to-b from-zinc-300/10 via-[#191032] to-[#120B23]" : "border-orange-400/40 bg-gradient-to-b from-orange-500/15 via-[#191032] to-[#120B23]";
	const rankBadgeClass = place === 1 ? "bg-amber-400 text-amber-950" : place === 2 ? "bg-zinc-200 text-zinc-900" : "bg-orange-400 text-orange-950";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-2xl border p-2.5 text-center flex flex-col items-center ${borderClass} ${isFirst ? "pb-3.5" : "mt-3"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mb-2",
			children: [
				isFirst && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-5 h-5 text-amber-400 fill-amber-400 mx-auto mb-1" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaderboardAvatar, {
					name: entry.displayName,
					avatar: entry.avatar,
					uid: entry.uid,
					sizeClass: isFirst ? "w-14 h-14" : "w-11 h-11",
					textClass: isFirst ? "text-sm" : "text-xs",
					ringClass: place === 1 ? "border-2 border-amber-400" : place === 2 ? "border-2 border-zinc-300" : "border-2 border-orange-400"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: `absolute -bottom-1.5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-md text-[10px] font-black tabular-nums shadow ${rankBadgeClass}`,
					children: ["#", place]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-1 w-full min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[11px] font-black text-white truncate",
					children: entry.displayName
				}),
				(isMe ? myBadgeIds : entry.equippedBadgeIds)?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-0.5 flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserBadgeStrip, {
						badgeIds: isMe ? myBadgeIds : entry.equippedBadgeIds,
						earnedBadges: isMe ? myEarnedBadges : void 0,
						size: "xs"
					})
				}) : null,
				isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[9px] font-black text-[#EC4899] uppercase",
					children: "You"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-xs font-black text-amber-300 tabular-nums mt-0.5",
					children: [formatCompactNumber(entry.displayGiftsCoins), " 🎁"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-[9.5px] text-zinc-400 tabular-nums mt-0.5 truncate",
					children: [
						"Lv.",
						entry.level,
						entry.vipTier > 0 ? ` · V${entry.vipTier}` : ""
					]
				})
			]
		})]
	});
};
export { GlobalWeeklyLeaderboardModal };
