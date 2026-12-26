import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { K as ShieldCheck, Rn as Clock, S as TriangleAlert, Wn as CircleCheck, dr as BadgeCheck, jt as MessageSquareText, nr as Calendar, or as Bell, q as ShieldBan, r as X, v as UserCheck } from "./vendor-icons-DBNWhXIh.js";
import { _ as useApp } from "./index-CcWP2ids.js";
import { dn as formatAdminDateTime, fn as formatRemainingTime } from "./firebase-CLsra1_k.js";
import { FeatureRestrictionScreen } from "./FeatureRestrictionScreen-DSy5widv.js";
// src/components/moderation/AdminActionModals.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var AdminActionModals = () => {
	const { activeAdminWarning, dismissActiveAdminWarning, selectedAdminNotification, setSelectedAdminNotification, activeFeatureRestrictionModal, setActiveFeatureRestrictionModal, markNotificationRead, setCurrentScreen, adminModerationState } = useApp();
	const [nowMs, setNowMs] = (0, import_react.useState)(() => Date.now());
	const hasSelectedExpiry = Boolean(selectedAdminNotification?.expiresAtMs && !selectedAdminNotification.isPermanent && selectedAdminNotification.expiresAtMs > nowMs);
	(0, import_react.useEffect)(() => {
		if (!hasSelectedExpiry) return;
		const t = setInterval(() => setNowMs(Date.now()), 1e3);
		return () => clearInterval(t);
	}, [hasSelectedExpiry]);
	const getStatusAccent = (actionKind) => {
		switch (actionKind) {
			case "account_blocked":
			case "live_suspended":
			case "party_restricted": return {
				border: "border-rose-500/40",
				badge: "bg-rose-500/15 border-rose-400/35 text-rose-300",
				iconBg: "bg-rose-500/20 border-rose-400/40 text-rose-300",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldBan, { className: "w-6 h-6" })
			};
			case "account_suspended":
			case "admin_warning": return {
				border: "border-amber-500/40",
				badge: "bg-amber-500/15 border-amber-400/35 text-amber-300",
				iconBg: "bg-amber-500/20 border-amber-400/40 text-amber-300",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-6 h-6" })
			};
			case "account_unblocked":
			case "account_restored":
			case "live_restored":
			case "party_restored": return {
				border: "border-emerald-500/40",
				badge: "bg-emerald-500/15 border-emerald-400/35 text-emerald-300",
				iconBg: "bg-emerald-500/20 border-emerald-400/40 text-emerald-300",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-6 h-6" })
			};
			case "verification_granted":
			case "verification_removed":
			case "verification_updated": return {
				border: "border-sky-500/40",
				badge: "bg-sky-500/15 border-sky-400/35 text-sky-300",
				iconBg: "bg-sky-500/20 border-sky-400/40 text-sky-300",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "w-6 h-6" })
			};
			default: return {
				border: "border-[#A855F7]/40",
				badge: "bg-[#A855F7]/15 border-[#A855F7]/35 text-[#C084FC]",
				iconBg: "bg-[#A855F7]/20 border-[#A855F7]/40 text-[#C084FC]",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-6 h-6" })
			};
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		activeFeatureRestrictionModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureRestrictionScreen, {
			scope: activeFeatureRestrictionModal.scope,
			detail: activeFeatureRestrictionModal.detail,
			isModal: true,
			onClose: () => setActiveFeatureRestrictionModal(null)
		}),
		activeAdminWarning && !selectedAdminNotification && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-[75] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md rounded-3xl bg-[#150C26] border border-amber-400/45 shadow-2xl overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 pt-5 pb-4 bg-gradient-to-b from-amber-500/20 via-[#1A1030] to-[#150C26] border-b border-amber-400/20 flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0 shadow-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-6 h-6" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/35 text-amber-300 text-[9.5px] font-black uppercase tracking-widest",
							children: "Official Notice"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-black text-white tracking-tight mt-1",
							children: "OFFICIAL ADMIN WARNING"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => dismissActiveAdminWarning(true),
						"aria-label": "Close warning",
						className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-200 cursor-pointer shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] font-bold uppercase tracking-wider text-amber-300",
								children: "Warning Message"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-white bg-amber-500/10 border border-amber-400/25 rounded-2xl px-3.5 py-3 leading-relaxed font-medium",
								children: activeAdminWarning.adminMessage || activeAdminWarning.message
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400",
								children: "Reason"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-zinc-100 bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5 leading-relaxed",
								children: activeAdminWarning.reason || "Community Guidelines Notice"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[#0E081B] border border-white/10 p-3.5 space-y-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-zinc-400 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Issued By" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-white text-right",
									children: activeAdminWarning.adminLabel || activeAdminWarning.adminName || "Alpha Mate Admin"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-zinc-400 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-sky-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Date & Time" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-zinc-200 text-right",
									children: formatAdminDateTime(activeAdminWarning.actionDateMs || activeAdminWarning.createdAtMs)
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									dismissActiveAdminWarning(true);
									setCurrentScreen("notifications");
								},
								className: "flex-1 h-11 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-3.5 h-3.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Warning History" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => dismissActiveAdminWarning(true),
								className: "flex-1 h-11 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-black text-xs font-black shadow-lg hover:brightness-110 cursor-pointer",
								children: "I Understand"
							})]
						})
					]
				})]
			})
		}),
		selectedAdminNotification && (() => {
			const n = selectedAdminNotification;
			const accent = getStatusAccent(n.actionKind);
			const showTiming = Boolean(n.duration || n.expiresAtMs || n.isPermanent);
			const remaining = n.expiresAtMs && !n.isPermanent && n.expiresAtMs > nowMs ? formatRemainingTime(n.expiresAtMs, nowMs) : null;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[80] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `w-full max-w-md rounded-3xl bg-[#130B24] border ${accent.border} shadow-2xl overflow-hidden my-auto`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-5 pt-5 pb-4 bg-[#190F31] border-b border-white/10 flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${accent.iconBg}`,
								children: accent.icon
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `inline-block px-2 py-0.5 rounded-full border text-[9.5px] font-black uppercase tracking-wider ${accent.badge}`,
									children: n.currentStatus || adminModerationState.currentAccountStatusLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-black text-white leading-snug mt-1",
									children: n.actionTitle || n.title
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSelectedAdminNotification(null),
							"aria-label": "Close admin action details",
							className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-200 cursor-pointer shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-3.5 max-h-[72vh] overflow-y-auto",
						children: [
							remaining && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-amber-500/10 border border-amber-400/35 p-3 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] font-black uppercase tracking-widest text-amber-300",
									children: "Remaining Duration"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-lg font-black font-mono text-white mt-0.5",
									children: remaining
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400",
									children: "Exact Action Taken"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-white bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5",
									children: n.actionTaken || n.title
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400",
									children: "Reason"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-100 bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5 leading-relaxed",
									children: n.reason || n.message
								})]
							}),
							(n.adminMessage || n.message && n.message !== n.reason) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareText, { className: "w-3 h-3 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Admin Message" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-200 bg-[#1B1033] border border-[#A855F7]/25 rounded-xl px-3.5 py-2.5 leading-relaxed",
									children: n.adminMessage || n.message
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#0E081B] border border-white/10 p-3.5 space-y-2.5 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-zinc-400 flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Admin" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-white text-right",
											children: n.adminLabel || n.adminName || "Alpha Mate Admin"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-zinc-400 flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-sky-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Action Date & Time" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-zinc-200 text-right",
											children: n.actionDate || formatAdminDateTime(n.actionDateMs || n.createdAtMs)
										})]
									}),
									showTiming && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-zinc-400 flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Duration" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-amber-300 text-right",
											children: n.isPermanent ? "Permanent" : n.duration || "Temporary"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-zinc-400 flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Expiry Date & Time" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-zinc-200 text-right",
											children: n.isPermanent ? "Until Admin Restores" : n.expiresAt || formatAdminDateTime(n.expiresAtMs)
										})]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 pt-1 border-t border-white/5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-400 shrink-0",
											children: "Current Access Status"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-[#C084FC] text-right",
											children: adminModerationState.currentAccountStatusLabel
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									if (!n.isRead) markNotificationRead(n.id);
									setSelectedAdminNotification(null);
								},
								className: "w-full h-11 rounded-2xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-black tracking-wide shadow-lg hover:brightness-110 cursor-pointer",
								children: "Close Details"
							})
						]
					})]
				})
			});
		})()
	] });
};
export { AdminActionModals };
