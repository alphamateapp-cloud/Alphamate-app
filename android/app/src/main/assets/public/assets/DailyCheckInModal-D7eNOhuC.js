import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { _ as useApp } from "./index-h1BkqMdb.js";
import { Bt as Lock, In as Coins, Mn as Crown, P as Sparkles, Qn as Check, on as Gift, pn as Flame, r as X, vr as ArrowRight, zn as Clock } from "./vendor-icons-m0EgaBgz.js";
// src/components/modals/DailyCheckInModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var DAILY_LADDER = [
	{
		day: 1,
		coins: 50,
		bonus: null
	},
	{
		day: 2,
		coins: 100,
		bonus: null
	},
	{
		day: 3,
		coins: 150,
		bonus: "Silver Badge"
	},
	{
		day: 4,
		coins: 250,
		bonus: "2x XP Booster"
	},
	{
		day: 5,
		coins: 400,
		bonus: null
	},
	{
		day: 6,
		coins: 600,
		bonus: "Exclusive Audio Wave"
	},
	{
		day: 7,
		coins: 1500,
		bonus: "👑 Royal VIP Box",
		isGrand: true
	}
];
var DailyCheckInModal = () => {
	const { showDailyCheckInModal, setShowDailyCheckInModal, dailyCheckInState, claimDailyReward, currentUser } = useApp();
	const [isClaiming, setIsClaiming] = (0, import_react.useState)(false);
	const [claimedRewardPopup, setClaimedRewardPopup] = (0, import_react.useState)(null);
	const [timeLeftToReset, setTimeLeftToReset] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const updateCountdown = () => {
			const now = /* @__PURE__ */ new Date();
			const midnight = /* @__PURE__ */ new Date();
			midnight.setHours(24, 0, 0, 0);
			const diffMs = midnight.getTime() - now.getTime();
			const hours = Math.floor(diffMs / 36e5);
			const minutes = Math.floor(diffMs % 36e5 / 6e4);
			const seconds = Math.floor(diffMs % 6e4 / 1e3);
			setTimeLeftToReset(`${String(hours).padStart(2, "0")}h ${String(minutes).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`);
		};
		updateCountdown();
		const interval = setInterval(updateCountdown, 1e3);
		return () => clearInterval(interval);
	}, []);
	if (!showDailyCheckInModal) return null;
	const currentStreak = dailyCheckInState.streak;
	const isClaimedToday = dailyCheckInState.isClaimedToday;
	const activeClaimDay = isClaimedToday ? currentStreak === 0 ? 1 : currentStreak : currentStreak === 7 ? 1 : currentStreak + 1;
	const handleClaim = () => {
		if (isClaimedToday || isClaiming) return;
		setIsClaiming(true);
		setTimeout(() => {
			const result = claimDailyReward();
			setIsClaiming(false);
			if (result.success) setClaimedRewardPopup({
				coins: result.coinsAwarded,
				day: result.day
			});
		}, 450);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in select-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-gradient-to-tr from-[#7928CA]/50 via-[#EC4899]/30 to-[#F59E0B]/20 blur-3xl pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-sm max-h-[92vh] overflow-y-auto rounded-3xl bg-[#140D27]/95 border-2 border-[#A855F7]/40 p-4 sm:p-5 shadow-2xl shadow-purple-900/60 text-white animate-scale-up",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => {
						setShowDailyCheckInModal(false);
						setClaimedRewardPopup(null);
					},
					className: "absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 hover:text-white transition cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center pt-1 pb-3 relative z-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400 via-amber-500 to-yellow-300 shadow-xl shadow-amber-500/40 p-0.5 mb-2.5 transform -rotate-3 hover:rotate-0 transition-transform",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full h-full rounded-[14px] bg-[#1A1033]/30 backdrop-blur-sm flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-7 h-7 text-amber-200 fill-amber-300 drop-shadow" })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-xl font-black tracking-tight text-white flex items-center justify-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Daily Check-In Rewards" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-400" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-400 mt-1 max-w-[260px] mx-auto leading-relaxed",
							children: "Log in each consecutive day to claim free Alpha Coins & unlock exclusive VIP bonuses!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2.5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#20153D] border border-amber-500/40 shadow-inner",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-4 h-4 text-amber-400 fill-amber-400 animate-pulse" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-black text-amber-300 tracking-wide",
									children: [
										currentStreak,
										" Day",
										currentStreak === 1 ? "" : "s",
										" Streak"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] text-zinc-400",
									children: [
										"(",
										currentStreak,
										"/7 Days)"
									]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-4 gap-2 my-2 relative z-10",
					children: DAILY_LADDER.map((item) => {
						const isCompleted = isClaimedToday ? item.day <= currentStreak : item.day < activeClaimDay;
						const isTodayReady = !isClaimedToday && item.day === activeClaimDay;
						if (item.isGrand) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `col-span-2 relative p-2.5 rounded-2xl border flex items-center justify-between transition-all ${isCompleted ? "bg-[#181131]/60 border-emerald-500/40 opacity-80" : isTodayReady ? "bg-gradient-to-r from-[#2A1654] via-[#451B78] to-[#2B1050] border-amber-400 shadow-xl shadow-amber-500/25 scale-[1.02]" : "bg-[#120B24]/70 border-purple-500/20 opacity-70"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-400 to-yellow-600 flex items-center justify-center text-white shadow-md",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-5 h-5 text-amber-950 fill-amber-300" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-left",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold text-amber-300 uppercase tracking-wider block",
											children: "Day 7 • Grand Prize"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-black text-white",
											children: [
												"+",
												item.coins.toLocaleString(),
												" Coins"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9px] text-pink-300 block font-semibold truncate max-w-[100px]",
											children: item.bonus
										})
									]
								})]
							}), isCompleted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 stroke-[3]" })
							}) : isTodayReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 text-[9px] font-black animate-pulse",
								children: "READY"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 text-zinc-500 mr-1" })]
						}, item.day);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `relative p-2 rounded-2xl border flex flex-col items-center text-center transition-all ${isCompleted ? "bg-[#160E2C]/60 border-emerald-500/40" : isTodayReady ? "bg-gradient-to-b from-[#2B1758] to-[#1E0F3D] border-amber-400 shadow-lg shadow-amber-500/20 scale-[1.03]" : "bg-[#110A22]/70 border-white/10 opacity-75"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[9px] font-bold text-zinc-400 uppercase tracking-wider",
									children: ["Day ", item.day]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "my-1.5 relative flex items-center justify-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: `w-6 h-6 ${isCompleted ? "text-emerald-400 fill-emerald-500/30" : isTodayReady ? "text-amber-400 fill-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)] animate-bounce" : "text-zinc-500"}` }), isCompleted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-0 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-white",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 stroke-[3]" })
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-black text-white",
									children: ["+", item.coins]
								}),
								item.bonus ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] text-[#EC4899] font-bold truncate max-w-[55px] mt-0.5",
									children: item.bonus
								}) : isCompleted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] text-emerald-400 font-bold mt-0.5",
									children: "Claimed"
								}) : isTodayReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] text-amber-300 font-extrabold mt-0.5 animate-pulse",
									children: "Today"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] text-zinc-500 mt-0.5",
									children: "Locked"
								})
							]
						}, item.day);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-3 relative z-10 flex flex-col gap-2",
					children: [!isClaimedToday ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: handleClaim,
						disabled: isClaiming,
						className: "group relative w-full h-12 rounded-2xl bg-gradient-to-r from-amber-500 via-[#EC4899] to-[#7928CA] p-[1.5px] shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 active:scale-[0.98] transition-all cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-full h-full rounded-[14px] bg-gradient-to-r from-amber-500 via-[#EC4899] to-[#7928CA] flex items-center justify-center gap-2 text-white font-black text-sm tracking-wide",
							children: isClaiming ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Claiming Coins..." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4 text-yellow-200" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Claim Day ",
									activeClaimDay,
									" Reward (+",
									DAILY_LADDER.find((r) => r.day === activeClaimDay)?.coins,
									" Coins)"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })
							] })
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full py-2.5 px-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-between text-emerald-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold",
									children: "Claimed Today!"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-mono font-bold text-emerald-200",
								children: [
									"+",
									DAILY_LADDER.find((r) => r.day === currentStreak)?.coins,
									" Coins"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-center gap-1.5 text-[11px] text-zinc-400",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-purple-400" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Next reward resets in:" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono font-bold text-amber-300",
									children: timeLeftToReset
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-2 pt-1 text-[11px] text-zinc-400",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Your Wallet Balance:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 text-amber-300 font-bold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-3.5 h-3.5 fill-amber-400 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [currentUser.coins.toLocaleString(), " Coins"] })]
						})]
					})]
				}),
				claimedRewardPopup && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-0 z-30 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-scale-up",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 via-amber-500 to-yellow-300 flex items-center justify-center shadow-2xl shadow-amber-400/60 animate-bounce",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-10 h-10 text-amber-950 fill-amber-200" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "absolute -top-2 -right-2 w-7 h-7 text-yellow-300 animate-spin" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-3 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-[10px] font-black text-amber-300 uppercase tracking-widest mb-1.5",
							children: "CHECK-IN SUCCESS!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-2xl font-black text-white",
							children: [
								"+",
								claimedRewardPopup.coins.toLocaleString(),
								" Coins!"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-zinc-300 mt-1 max-w-[240px]",
							children: [
								"Day ",
								claimedRewardPopup.day,
								" reward credited to your wallet balance. Come back tomorrow for more!"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								setClaimedRewardPopup(null);
								setShowDailyCheckInModal(false);
							},
							className: "mt-5 w-full h-11 rounded-2xl bg-gradient-to-r from-amber-500 via-[#EC4899] to-[#7928CA] text-white font-extrabold text-xs tracking-wider uppercase shadow-lg shadow-amber-500/30 cursor-pointer",
							children: "Awesome, Let's Go!"
						})
					]
				})
			]
		})]
	});
};
export { DailyCheckInModal };
