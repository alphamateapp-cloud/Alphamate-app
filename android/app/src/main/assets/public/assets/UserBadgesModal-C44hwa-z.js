import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { Bt as Lock, P as Sparkles, Qn as Check, Yn as ChevronRight, pr as Award, r as X } from "./vendor-icons-m0EgaBgz.js";
import { _ as useApp } from "./index-h1BkqMdb.js";
import { n as UserBadgeStrip, t as UserBadgeIcon } from "./UserBadgeIcon-hQSPqyad.js";
// src/components/badges/UserBadgesModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var TIER_LABEL = {
	bronze: "Bronze",
	silver: "Silver",
	gold: "Gold",
	mythic: "Mythic"
};
var TIER_TEXT_COLOR = {
	bronze: "text-amber-400",
	silver: "text-slate-200",
	gold: "text-yellow-300",
	mythic: "text-pink-300"
};
function formatMetric(value, unit) {
	const n = Math.round(Number(value) || 0);
	if (unit === "min") {
		if (n < 60) return `${n}m`;
		const h = Math.floor(n / 60);
		const m = n % 60;
		return m > 0 ? `${h}h ${m}m` : `${h}h`;
	}
	return `${n.toLocaleString()} ${unit}`.trim();
}
var ProfileBadgeShowcase = () => {
	const { evaluatedBadges, userHistoricalStats, openBadgesModal } = useApp();
	const unlockedCount = evaluatedBadges.filter((b) => b.unlocked).length;
	const totalCount = evaluatedBadges.length;
	const previewBadges = (0, import_react.useMemo)(() => {
		return [...evaluatedBadges].sort((a, b) => {
			if (a.isEquipped !== b.isEquipped) return a.isEquipped ? -1 : 1;
			if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
			return b.progressPercent - a.progressPercent;
		}).slice(0, 4);
	}, [evaluatedBadges]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3 p-3 rounded-2xl bg-[#160E2C] border border-[#A855F7]/25",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-2 mb-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-4 h-4 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-xs font-black text-white truncate",
						children: "Profile Badges"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[10.5px] text-zinc-400 tabular-nums mt-0.5 truncate",
					children: [
						unlockedCount,
						" of ",
						totalCount,
						" earned · ",
						userHistoricalStats.equippedBadgeIds.length,
						"/",
						3,
						" shown on profile"
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: openBadgesModal,
				className: "min-h-[40px] px-3 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white flex items-center gap-1 shrink-0 transition-colors cursor-pointer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Badge Vault" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
			children: previewBadges.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: openBadgesModal,
				className: `min-h-[68px] p-2 rounded-xl border text-left flex items-center gap-2 transition-colors cursor-pointer ${item.unlocked ? item.isEquipped ? "bg-[#221445] border-amber-400/50" : "bg-[#120A24] border-white/10 hover:border-[#A855F7]/40" : "bg-[#0C0718] border-white/5 opacity-80 hover:opacity-100"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserBadgeIcon, {
					badgeId: item.definition.id,
					tier: item.tier || "bronze",
					size: "md",
					locked: !item.unlocked
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[11px] font-bold text-white truncate",
						children: item.definition.shortLabel
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[10px] text-zinc-400 tabular-nums truncate",
						children: item.unlocked ? item.isEquipped ? `Equipped · ${TIER_LABEL[item.tier || "bronze"]}` : `${TIER_LABEL[item.tier || "bronze"]} Tier` : `${item.progressPercent}%`
					})]
				})]
			}, item.definition.id))
		})]
	});
};
var UserBadgesModal = () => {
	const { showBadgesModal, setShowBadgesModal, currentUser, evaluatedBadges, userHistoricalStats, toggleEquipUserBadge } = useApp();
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [notice, setNotice] = (0, import_react.useState)(null);
	const filtered = (0, import_react.useMemo)(() => {
		if (filter === "earned") return evaluatedBadges.filter((b) => b.unlocked);
		if (filter === "locked") return evaluatedBadges.filter((b) => !b.unlocked);
		return evaluatedBadges;
	}, [evaluatedBadges, filter]);
	if (!showBadgesModal) return null;
	const unlockedCount = evaluatedBadges.filter((b) => b.unlocked).length;
	const handleToggleEquip = (badgeId, badgeName) => {
		const res = toggleEquipUserBadge(badgeId);
		setNotice(res.message || `Updated ${badgeName}`);
		setTimeout(() => setNotice(null), 2400);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "User Achievement Badges",
		className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-end sm:items-center justify-center sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full sm:max-w-xl h-[90dvh] sm:h-[86dvh] rounded-t-3xl sm:rounded-3xl bg-[#0D0919] border border-[#A855F7]/30 shadow-2xl flex flex-col overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 pt-4 pb-3 border-b border-white/10 bg-gradient-to-b from-[#1A1035] to-[#0D0919] shrink-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7928CA] via-[#EC4899] to-amber-400 flex items-center justify-center text-white shadow-lg shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-5 h-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-black text-white tracking-tight truncate",
									children: "User Badge Vault"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-zinc-400 tabular-nums truncate",
									children: [
										unlockedCount,
										" / ",
										evaluatedBadges.length,
										" Badges Unlocked · Equip up to ",
										3,
										" profile icons"
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowBadgesModal(false),
							"aria-label": "Close badge vault",
							className: "w-11 h-11 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 p-3 rounded-2xl bg-[#130C26] border border-white/10 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10.5px] text-zinc-400 block",
								children: "Live Profile Icon Preview"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mt-1 flex-wrap",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-black text-white truncate",
										children: currentUser.displayName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserBadgeStrip, {
										badgeIds: userHistoricalStats.equippedBadgeIds,
										earnedBadges: userHistoricalStats.earnedBadges,
										size: "sm"
									}),
									userHistoricalStats.equippedBadgeIds.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-zinc-500",
										children: "No badges equipped yet"
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right shrink-0 tabular-nums",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-black text-amber-300 block",
								children: [
									userHistoricalStats.equippedBadgeIds.length,
									"/",
									3
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-zinc-400",
								children: "Equipped"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2.5 grid grid-cols-4 gap-1.5 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-1.5 px-2 rounded-xl bg-[#090612] border border-white/5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-black text-white tabular-nums",
									children: userHistoricalStats.totalGiftCoinsSent.toLocaleString()
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[9.5px] text-zinc-400",
									children: "Coins Sent"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-1.5 px-2 rounded-xl bg-[#090612] border border-white/5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-black text-white tabular-nums",
									children: formatMetric(userHistoricalStats.partyRoomMinutes, "min")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[9.5px] text-zinc-400",
									children: "Party Time"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-1.5 px-2 rounded-xl bg-[#090612] border border-white/5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-black text-white tabular-nums",
									children: formatMetric(userHistoricalStats.totalActiveMinutes, "min")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[9.5px] text-zinc-400",
									children: "Active Time"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-1.5 px-2 rounded-xl bg-[#090612] border border-white/5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-black text-white tabular-nums",
									children: userHistoricalStats.bestLeaderboardRank ? `#${userHistoricalStats.bestLeaderboardRank}` : "—"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[9.5px] text-zinc-400",
									children: "Best Rank"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2.5 grid grid-cols-3 rounded-2xl bg-[#090612] border border-white/10 p-1",
						children: [
							{
								id: "all",
								label: `All (${evaluatedBadges.length})`
							},
							{
								id: "earned",
								label: `Earned (${unlockedCount})`
							},
							{
								id: "locked",
								label: `In Progress (${evaluatedBadges.length - unlockedCount})`
							}
						].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setFilter(t.id),
							className: `min-h-[38px] px-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${filter === t.id ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white" : "text-zinc-400 hover:text-white"}`,
							children: t.label
						}, t.id))
					}),
					notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 py-1.5 px-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 text-xs font-bold text-center",
						children: notice
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 overflow-y-auto overscroll-contain px-4 py-3 space-y-2.5",
				children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "py-12 text-center text-xs text-zinc-400",
					children: filter === "earned" ? "Keep gifting, attending Party Rooms, and staying active to unlock your first badge." : "You have unlocked every available User Badge!"
				}) : filtered.map((item) => {
					const { definition, unlocked, tier, currentValue, targetValue, progressPercent, unlockedAt, isEquipped } = item;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `p-3.5 rounded-2xl border transition-colors ${unlocked ? isEquipped ? "bg-[#1C1238] border-amber-400/50" : "bg-[#140E27] border-white/10" : "bg-[#0F0A1E] border-white/5"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserBadgeIcon, {
									badgeId: definition.id,
									tier: tier || "bronze",
									size: "lg",
									locked: !unlocked
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 flex-wrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-sm font-black text-white",
												children: definition.name
											}), unlocked && tier ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: `text-[11px] font-bold ${TIER_TEXT_COLOR[tier]}`,
												children: [
													"· ",
													TIER_LABEL[tier],
													" Tier"
												]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[11px] font-semibold text-zinc-500 flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Locked" })]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-400 mt-0.5 leading-snug",
											children: definition.description
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10.5px] text-zinc-300 mt-1 tabular-nums",
											children: definition.requirementLabel
										})
									]
								})]
							}), unlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => handleToggleEquip(definition.id, definition.name),
								className: `min-h-[44px] px-3 rounded-xl text-xs font-bold flex items-center gap-1 shrink-0 transition-colors cursor-pointer ${isEquipped ? "bg-amber-400 text-amber-950 font-black" : "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white hover:brightness-110"}`,
								children: isEquipped ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Equipped" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Equip" })] })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-[10.5px] text-zinc-400 tabular-nums mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Progress: ",
									formatMetric(currentValue, definition.unit),
									" /",
									" ",
									formatMetric(targetValue, definition.unit)
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: unlocked && unlockedAt ? `Earned ${new Date(unlockedAt).toLocaleDateString()}` : `${progressPercent}%` })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full h-1.5 rounded-full bg-black/60 overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full rounded-full transition-all duration-200",
									style: {
										width: `${progressPercent}%`,
										background: unlocked ? `linear-gradient(90deg, ${definition.accentFrom}, ${definition.accentTo})` : "#52525B"
									}
								})
							})]
						})]
					}, definition.id);
				})
			})]
		})
	});
};
export { ProfileBadgeShowcase, UserBadgesModal };
