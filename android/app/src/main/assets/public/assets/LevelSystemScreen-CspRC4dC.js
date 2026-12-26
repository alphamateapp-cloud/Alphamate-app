import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { _ as useApp, m as PullToRefresh, s as LevelBadgeIcon } from "./index-CcWP2ids.js";
import { n as VipAvatarFrame, t as VIP_TIER_CONFIGS } from "./VipAvatarFrame-Bmrv1INS.js";
import { a as formatCoinsCompact, d as getLevelProgressStats, f as getNextLevelConfig, h as subscribeLevelConfigChanges, l as getLevelConfig, n as LEVEL_TIER_GROUPS, o as getActiveVipLevelStep, p as getNextVipUnlockInfo, t as ALL_LEVELS_0_TO_50, u as getLevelConfigVersion } from "./levelData-BFCis1NE.js";
import { h as getCurrentHourKey, i as buildMergedLeaderboardList, m as getCurrentDayKey } from "./leaderboardService-CyyMmNuC.js";
import { Bt as Lock, D as Target, Fn as Coins, P as Sparkles, W as ShoppingBag, Zn as Check, gr as ArrowUpRight, jn as Crown, n as Zap, qt as LayoutGrid, r as X, x as Trophy, yr as ArrowLeft } from "./vendor-icons-DBNWhXIh.js";
// src/screens/LevelSystemScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var LevelSystemScreen = () => {
	const { currentUser, firebaseUser, realUsers, firestoreLeaderboardEntries, leaderboardMonthKey, leaderboardWeekKey, navigateBack, setCurrentScreen, updateUserProfile, refreshScope } = useApp();
	const scrollContainerRef = (0, import_react.useRef)(null);
	const [selectedTab, setSelectedTab] = (0, import_react.useState)("levels");
	const [tierFilter, setTierFilter] = (0, import_react.useState)("ALL");
	const [activeLeaderboard, setActiveLeaderboard] = (0, import_react.useState)("Daily");
	const [showChartModal, setShowChartModal] = (0, import_react.useState)(false);
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	const [, setConfigVersion] = (0, import_react.useState)(() => getLevelConfigVersion());
	(0, import_react.useEffect)(() => {
		return subscribeLevelConfigChanges(() => {
			setConfigVersion(getLevelConfigVersion());
		});
	}, []);
	const currentLevelRef = (0, import_react.useRef)(null);
	const showToast = (msg) => {
		setToastMessage(msg);
		setTimeout(() => setToastMessage(null), 2500);
	};
	const vipStep = getActiveVipLevelStep();
	const levelStats = getLevelProgressStats({
		totalCoinsSpent: currentUser.totalCoinsSpent,
		xp: currentUser.xp,
		level: currentUser.level
	});
	const currentLvlConfig = getLevelConfig(levelStats.level);
	const nextLvlConfig = getNextLevelConfig(levelStats.level);
	const nextVipInfo = getNextVipUnlockInfo(levelStats.level, levelStats.effectiveCoinsSpent);
	const coinsRemainingForNext = levelStats.coinsRemainingForNextLevel;
	const progressRatio = levelStats.isMaxLevel ? 100 : levelStats.coinsIntoCurrentLevel > 0 ? Math.max(2, levelStats.progressPercent) : 0;
	const filteredLevels = ALL_LEVELS_0_TO_50.filter((item) => {
		if (tierFilter === "ALL") return true;
		return item.tier === tierFilter;
	});
	const scrollToMyLevel = () => {
		setTierFilter("ALL");
		setTimeout(() => {
			currentLevelRef.current?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}, 100);
	};
	const maxLevelCoins = getLevelConfig(50).totalCumulativeCoins;
	const myUid = firebaseUser?.uid || currentUser.id;
	const { ranked: realRankedGifters, myRank: myLeaderboardRank, myEntry: myLeaderboardEntry } = (0, import_react.useMemo)(() => {
		const scope = activeLeaderboard === "Daily" ? "daily" : activeLeaderboard === "Weekly" ? "weekly" : "global";
		return buildMergedLeaderboardList({
			firestoreEntries: firestoreLeaderboardEntries,
			currentUser,
			activeUid: myUid,
			allRealUsers: realUsers,
			monthKey: leaderboardMonthKey,
			currentWeekKey: leaderboardWeekKey,
			currentDayKey: getCurrentDayKey(),
			currentHourKey: getCurrentHourKey(),
			scope,
			role: "gifters",
			metric: "gifts",
			isCurrentMonth: true
		});
	}, [
		activeLeaderboard,
		firestoreLeaderboardEntries,
		currentUser,
		myUid,
		realUsers,
		leaderboardMonthKey,
		leaderboardWeekKey
	]);
	const leaderboardUsers = (0, import_react.useMemo)(() => realRankedGifters.map((entry) => ({
		uid: entry.uid,
		rank: entry.rank,
		name: entry.uid === myUid ? `${entry.displayName} (You)` : entry.displayName,
		isMe: entry.uid === myUid,
		level: entry.level,
		vipTier: entry.vipTier,
		coins: formatCoinsCompact(entry.displayGiftsCoins),
		tier: getLevelConfig(entry.level).tier
	})), [realRankedGifters, myUid]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: scrollContainerRef,
		className: "relative w-full h-full min-h-screen pb-32 bg-[#09070F] text-white overflow-y-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PullToRefresh, {
				scrollContainerRef,
				label: "Refreshing levels...",
				onRefresh: () => refreshScope("levels")
			}),
			toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed top-14 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#180E2C]/95 border border-[#A855F7]/40 text-white text-xs font-bold shadow-2xl backdrop-blur-md flex items-center gap-2 animate-bounce pointer-events-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: toastMessage })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sticky top-0 z-30 w-full bg-[#09070F]/90 backdrop-blur-md border-b border-[#A855F7]/15 px-4 py-3 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: navigateBack,
						className: "w-8 h-8 rounded-full bg-[#1A1133] flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-base font-black text-white flex items-center gap-1.5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Levels 0 – ",
							50,
							" & 12 VIPs"
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[10px] text-zinc-400",
						children: [
							"Official Coin Target & VIP Unlock Every ",
							vipStep,
							" Levels"
						]
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => setCurrentScreen("store"),
					className: "flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold shadow-md shadow-[#7928CA]/40 cursor-pointer hover:brightness-110 active:scale-95 transition-all",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Store" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative rounded-3xl p-4 sm:p-5 overflow-hidden bg-gradient-to-tr from-[#1E0F38] via-[#33175E] to-[#140A28] border border-[#A855F7]/30 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 w-48 h-48 bg-[#EC4899]/15 rounded-full blur-3xl pointer-events-none" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-0 w-48 h-48 bg-[#7928CA]/25 rounded-full blur-3xl pointer-events-none" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
									avatarUrl: currentUser.avatar,
									vipTier: currentUser.vipTier,
									size: "md",
									showCrownBadge: true
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] font-black text-amber-400 uppercase tracking-wider flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3.5 h-3.5 fill-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"VIP ",
										currentUser.vipTier,
										" • ",
										currentLvlConfig.tier,
										" Tier ",
										currentLvlConfig.tierBadge
									] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "text-xl sm:text-2xl font-black text-white flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Level ", levelStats.level] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs sm:text-sm text-zinc-400 font-normal",
										children: ["/ ", 50]
									})]
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: scrollToMyLevel,
								className: "self-start sm:self-auto px-3 py-1 rounded-xl bg-[#221340] border border-[#A855F7]/40 text-[#C084FC] hover:text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Locate My Level" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative p-3 rounded-2xl bg-black/45 border border-white/10 mb-3 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-zinc-400 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total Coins Gifted:" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono font-bold text-amber-300 tabular-nums",
									children: [levelStats.effectiveCoinsSpent.toLocaleString(), " Coins"]
								})]
							}), nextLvlConfig ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-zinc-300 flex items-center gap-1 font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-3.5 h-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Next Level ",
										nextLvlConfig.level,
										" Target:"
									] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono font-extrabold text-white tabular-nums",
									children: [nextLvlConfig.totalCumulativeCoins.toLocaleString(), " Coins"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-[11px] pt-1 border-t border-white/5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[#C084FC] font-bold",
									children: [
										"Coins Needed for Level ",
										nextLvlConfig.level,
										":"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30 tabular-nums",
									children: [
										coinsRemainingForNext.toLocaleString(),
										" Coins (",
										levelStats.progressPercent,
										"%)"
									]
								})]
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center text-xs text-amber-300 font-bold",
								children: [
									"👑 Final Level ",
									50,
									" Legend Reached! Supreme Prestige"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative w-full h-3 rounded-full bg-black/60 overflow-hidden p-[1.5px] border border-white/10 mb-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full bg-gradient-to-r from-[#7928CA] via-[#A855F7] to-[#EC4899] rounded-full transition-all duration-500 shadow-[0_0_12px_#A855F7]",
								style: { width: `${progressRatio}%` }
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-[10.5px] sm:text-[11px] text-zinc-300 font-medium",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Lv.", levelStats.level] }),
								nextVipInfo && !nextVipInfo.isMaxVip ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-amber-300 font-bold flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3 h-3 text-amber-400 fill-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Next VIP ",
										nextVipInfo.nextVipTier,
										" at Lv.",
										nextVipInfo.targetLevel,
										" (",
										formatCoinsCompact(nextVipInfo.requiredCoins),
										" Coins)"
									] })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-amber-300 font-bold",
									children: "All 12 VIP Tiers Unlocked! 👑"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Lv.", 50] })
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4 mb-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-4 gap-1 p-1 rounded-2xl bg-[#140A26] border border-white/5 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setSelectedTab("levels"),
							className: `py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${selectedTab === "levels" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "text-zinc-400 hover:text-white"}`,
							children: ["0 – ", 50]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setSelectedTab("vips"),
							className: `py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${selectedTab === "vips" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "text-zinc-400 hover:text-white"}`,
							children: "12 VIPs"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setSelectedTab("tiers"),
							className: `py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${selectedTab === "tiers" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "text-zinc-400 hover:text-white"}`,
							children: "6 Tiers"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setSelectedTab("leaderboard"),
							className: `py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${selectedTab === "leaderboard" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "text-zinc-400 hover:text-white"}`,
							children: "Rankings"
						})
					]
				})
			}),
			selectedTab === "levels" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none",
						children: [
							"ALL",
							"Bronze",
							"Silver",
							"Gold",
							"Platinum",
							"Master",
							"Legend"
						].map((tier) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setTierFilter(tier),
							className: `px-3 py-1 rounded-full text-[10.5px] font-bold whitespace-nowrap cursor-pointer transition-all ${tierFilter === tier ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "bg-[#160D2A] text-zinc-400 hover:text-white border border-white/5"}`,
							children: tier === "ALL" ? `All (0–50)` : tier
						}, tier))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs text-zinc-400 px-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Roadmap from Level 0 to ", 50] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-amber-400 font-bold",
								children: [filteredLevels.length, " Levels"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setShowChartModal(true),
								className: "px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-bold flex items-center gap-1 cursor-pointer hover:bg-amber-500/30 active:scale-95 transition-all shadow-xs",
								title: "View Full Official 0-50 Badge Chart",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "w-3 h-3 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Badge Chart" })]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2.5",
						children: filteredLevels.map((lvl) => {
							const isCurrent = levelStats.level === lvl.level;
							const isCompleted = levelStats.level > lvl.level;
							const unlocksVip = lvl.unlockedVipTier;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								ref: isCurrent ? currentLevelRef : void 0,
								className: `relative p-3.5 rounded-2xl border transition-all ${isCurrent ? "bg-gradient-to-r from-[#2F1555] via-[#1B0B33] to-[#120824] border-[#EC4899] shadow-lg shadow-[#EC4899]/25 ring-2 ring-[#EC4899]/50" : isCompleted ? "bg-[#140C26] border-white/10" : "bg-[#100820] border-white/5 opacity-80"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
												level: lvl.level,
												size: "md"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-sm font-black text-white",
													children: ["Level ", lvl.level]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "px-1.5 py-0.2 rounded text-[9px] font-black border",
													style: {
														borderColor: `${lvl.tierColor}60`,
														backgroundColor: `${lvl.tierColor}20`,
														color: lvl.tierColor
													},
													children: [
														lvl.tierBadge,
														" ",
														lvl.tier
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-300 mt-0.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono font-bold text-amber-300 tabular-nums",
														children: [
															"💰 ",
															lvl.totalCumulativeCoins.toLocaleString(),
															" Coins"
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-zinc-500",
														children: "•"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-zinc-400 text-[10px]",
														children: lvl.level === 0 ? "Starting Rank (0 Coins)" : lvl.level === 50 ? "Final Supreme Legend" : `+${lvl.additionalCoins.toLocaleString()} from Lv.${lvl.level - 1}`
													})
												]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "shrink-0",
										children: isCurrent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-2.5 py-1 rounded-full bg-[#EC4899] text-white text-[10px] font-black shadow-md flex items-center gap-1 animate-pulse",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-3 h-3 fill-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CURRENT" })]
										}) : isCompleted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold flex items-center gap-1 border border-emerald-500/30",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PASSED" })]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 text-[10px] font-bold flex items-center gap-1 border border-white/5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "LOCKED" })]
										})
									})]
								}), unlocksVip && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-extrabold text-amber-300 truncate",
											children: [
												"Unlocks VIP ",
												unlocksVip,
												" Avatar Frame & Privileges!"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setSelectedTab("vips"),
										className: "text-[10px] text-[#C084FC] hover:text-white font-bold underline cursor-pointer shrink-0",
										children: "View VIP →"
									})]
								})]
							}, lvl.level);
						})
					})
				]
			}),
			selectedTab === "vips" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-xs text-zinc-400 px-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Every ",
						vipStep,
						" levels permanently unlocks a luxury VIP frame (Lv.",
						vipStep,
						" – Lv.",
						Math.min(50, vipStep * 12),
						")"
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setCurrentScreen("store"),
						className: "text-[#EC4899] font-bold hover:underline cursor-pointer shrink-0 ml-2",
						children: "VIP Store →"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: VIP_TIER_CONFIGS.map((vip) => {
						const liveRequiredLevel = Math.min(50, vip.tier * vipStep);
						const liveRequiredCoins = getLevelConfig(liveRequiredLevel).totalCumulativeCoins;
						const isUnlocked = levelStats.level >= liveRequiredLevel || currentUser.vipTier >= vip.tier;
						const isEquipped = currentUser.vipTier === vip.tier;
						const levelsLeft = Math.max(0, liveRequiredLevel - levelStats.level);
						const coinsLeft = Math.max(0, liveRequiredCoins - levelStats.effectiveCoinsSpent);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `p-4 rounded-3xl border transition-all ${isEquipped ? "bg-gradient-to-r from-[#2F1455] via-[#1B0B33] to-[#120824] border-[#EC4899] shadow-xl shadow-[#EC4899]/25 ring-1 ring-[#EC4899]" : isUnlocked ? "bg-[#150D2A] border-[#A855F7]/30" : "bg-[#100820] border-white/5 opacity-75"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
										avatarUrl: currentUser.avatar,
										vipTier: vip.tier,
										size: "md",
										showCrownBadge: true
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-black text-white",
											children: vip.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] font-black px-2 py-0.2 rounded-full text-black shadow-xs",
											style: { backgroundColor: vip.crownColor },
											children: ["VIP ", vip.tier]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-zinc-300 mt-0.5 space-y-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 font-bold text-amber-300",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Unlocks at Level ", liveRequiredLevel] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono font-extrabold tabular-nums",
													children: [liveRequiredCoins.toLocaleString(), " Coins"]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10.5px] text-zinc-400 leading-snug",
											children: vip.description
										})]
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "shrink-0 flex flex-col items-end gap-1.5",
									children: isEquipped ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2.5 py-1 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-[10px] font-black shadow-sm",
										children: "EQUIPPED"
									}) : isUnlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => {
											updateUserProfile({ vipTier: vip.tier });
											showToast(`Equipped VIP ${vip.tier} Frame! 👑`);
										},
										className: "px-3 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-black cursor-pointer shadow-md transition-all active:scale-95",
										children: "Equip"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-right",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 text-[9.5px] font-bold flex items-center gap-1 border border-white/5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Lv.",
												liveRequiredLevel,
												" Required"
											] })]
										})
									})
								})]
							}), !isUnlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between text-[10.5px] text-zinc-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-zinc-300",
									children: [
										"Remaining: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-white",
											children: [levelsLeft, " Levels"]
										}),
										" &",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono font-bold text-amber-400 tabular-nums",
											children: [coinsLeft.toLocaleString(), " Coins"]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setCurrentScreen("store"),
									className: "text-[#C084FC] hover:text-white font-bold underline cursor-pointer",
									children: [
										"Buy in Store (",
										vip.priceCoins.toLocaleString(),
										" 💰)"
									]
								})]
							})]
						}, vip.tier);
					})
				})]
			}),
			selectedTab === "tiers" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-xs text-zinc-400 px-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Official 6 Honor Prestige Tiers" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-amber-400 font-bold",
						children: [
							"Final: Lv.",
							50,
							" (",
							formatCoinsCompact(maxLevelCoins),
							" Coins)"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: LEVEL_TIER_GROUPS.map((tier) => {
						const isCurrent = levelStats.level >= tier.minLevel && levelStats.level <= tier.maxLevel;
						const isUnlocked = levelStats.level >= tier.minLevel;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `p-4 rounded-3xl border transition-all ${isCurrent ? "bg-gradient-to-r from-[#2B1450] to-[#170A2E] border-[#EC4899] shadow-lg shadow-[#EC4899]/20 ring-1 ring-[#EC4899]/40" : isUnlocked ? "bg-[#150D28] border-white/10" : "bg-[#100820] border-white/5 opacity-60"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
											level: tier.minLevel,
											size: "md"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "text-sm font-black text-white flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tier.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs text-zinc-400",
											children: [
												"(",
												tier.tagline,
												")"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-[#C084FC] font-semibold",
										children: tier.minLevel === tier.maxLevel ? `Final Level ${tier.maxLevel}` : `Levels ${tier.minLevel} – ${tier.maxLevel}`
									})] })]
								}), isCurrent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2.5 py-0.5 rounded-full bg-[#EC4899] text-white text-[10px] font-black shadow-sm",
									children: "CURRENT TIER"
								}) : isUnlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3" }), " UNLOCKED"]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 text-[10px] font-bold flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3" }), " LOCKED"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-300 leading-snug mt-1",
								children: tier.perks
							})]
						}, tier.name);
					})
				})]
			}),
			selectedTab === "leaderboard" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-between p-1 rounded-2xl bg-[#140A26] border border-white/5",
					children: [
						"Daily",
						"Weekly",
						"AllTime"
					].map((period) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setActiveLeaderboard(period),
						className: `flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeLeaderboard === period ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "text-zinc-400 hover:text-white"}`,
						children: period === "AllTime" ? "All Time" : period
					}, period))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2.5",
					children: leaderboardUsers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-10 px-4 rounded-2xl bg-[#140C26] border border-white/10 text-center space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-8 h-8 text-amber-400/70 mx-auto" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-white",
								children: "No rankings yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400",
								children: "Overall rankings are at 0. Send gifts in Live or Party to claim Rank #1!"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-2 text-[11px] font-bold text-amber-300 tabular-nums",
								children: [
									"Your Rank: ",
									myLeaderboardRank ? `#${myLeaderboardRank}` : "Unranked",
									" ·",
									" ",
									formatCoinsCompact(myLeaderboardEntry?.displayGiftsCoins || 0),
									" 💰"
								]
							})
						]
					}) : leaderboardUsers.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `p-3 rounded-2xl border flex items-center justify-between ${u.rank === 1 ? "bg-gradient-to-r from-amber-950/40 via-[#1F103A] to-[#120824] border-amber-500/40 shadow-md" : u.isMe ? "bg-[#2A1450]/40 border-[#A855F7]/40" : "bg-[#140C26] border-white/5"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `w-6 text-center font-black text-sm ${u.rank === 1 ? "text-amber-400" : u.rank === 2 ? "text-zinc-300" : u.rank === 3 ? "text-amber-600" : "text-zinc-500"}`,
									children: ["#", u.rank]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
									level: u.level,
									size: "sm"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold text-white",
										children: u.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[8px] font-black border border-amber-500/30",
										children: ["Lv.", u.level]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] text-[#C084FC] font-semibold",
									children: [
										"VIP ",
										u.vipTier,
										" • ",
										u.tier
									]
								})] })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono font-bold text-xs text-amber-300 tabular-nums",
							children: [u.coins, " 💰"]
						})]
					}, u.uid))
				})]
			}),
			showChartModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 animate-in fade-in duration-200",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full max-w-2xl max-h-[90vh] rounded-3xl bg-[#120B24] border border-[#A855F7]/40 shadow-2xl flex flex-col overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-3 bg-[#1A1033] border-b border-white/10 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-black text-white",
								children: [
									"Official Level Badge Chart (0 – ",
									50,
									")"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setShowChartModal(false),
							className: "w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-3.5 overflow-y-auto space-y-4",
						children: LEVEL_TIER_GROUPS.map((tier) => {
							const tierLevels = ALL_LEVELS_0_TO_50.filter((l) => l.level >= tier.minLevel && l.level <= tier.maxLevel);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#0B0716] border border-white/10 p-3 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-base",
												children: tier.badge
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-black text-white",
												children: [tier.name, " Tier"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[10px] text-zinc-400 font-semibold",
												children: [
													"(",
													tier.minLevel === tier.maxLevel ? `Lv.${tier.maxLevel}` : `Lv.${tier.minLevel}–${tier.maxLevel}`,
													")"
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9px] font-black uppercase px-2 py-0.5 rounded-md border",
										style: {
											color: tier.color,
											borderColor: `${tier.color}55`,
											backgroundColor: `${tier.color}18`
										},
										children: tier.tagline
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-5 gap-2",
									children: tierLevels.map((lvl) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `rounded-xl p-1.5 flex flex-col items-center justify-center text-center border ${lvl.level === 50 ? "col-span-5 bg-gradient-to-r from-[#2D1050] via-[#451565] to-[#2D1050] border-amber-400/60 py-2.5" : "bg-white/[0.03] border-white/[0.06]"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
												level: lvl.level,
												size: lvl.level === 50 ? "lg" : "sm"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[9.5px] font-black text-amber-300 tabular-nums mt-1",
												children: formatCoinsCompact(lvl.totalCumulativeCoins)
											}),
											lvl.unlockedVipTier && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "mt-0.5 px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-200 text-[8px] font-black",
												children: ["VIP ", lvl.unlockedVipTier]
											})
										]
									}, lvl.level))
								})]
							}, tier.name);
						})
					})]
				})
			})
		]
	});
};
export { LevelSystemScreen };
