import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { J as ShieldAlert, Rn as Clock, jt as MessageSquareText, nr as Calendar, p as Users, r as X, ut as Radio, v as UserCheck, yr as ArrowLeft } from "./vendor-icons-DBNWhXIh.js";
import { dn as formatAdminDateTime, fn as formatRemainingTime } from "./firebase-CLsra1_k.js";
// src/components/moderation/FeatureRestrictionScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var FeatureRestrictionScreen = ({ scope, detail, isModal = false, onClose }) => {
	const [nowMs, setNowMs] = (0, import_react.useState)(() => Date.now());
	const isLive = scope === "live";
	const hasTemporaryExpiry = Boolean(!detail.isPermanent && detail.expiresAtMs && detail.expiresAtMs > 0);
	(0, import_react.useEffect)(() => {
		if (!hasTemporaryExpiry) return;
		const timer = setInterval(() => setNowMs(Date.now()), 1e3);
		return () => clearInterval(timer);
	}, [hasTemporaryExpiry]);
	const remainingLabel = hasTemporaryExpiry ? formatRemainingTime(detail.expiresAtMs, nowMs) : null;
	const heading = isLive ? "YOUR LIVE ACCESS HAS BEEN SUSPENDED" : "YOUR PARTY ACCESS HAS BEEN RESTRICTED";
	const subtitle = isLive ? "Live streaming access is currently disabled for your account. Other Alpha Mate features such as Chat, Wallet, Profile, and Moments remain available." : "Creating and joining Party Rooms is currently disabled for your account. Other Alpha Mate features remain available.";
	const cardBody = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full max-w-md mx-auto rounded-3xl bg-[#130B24] border border-rose-500/35 shadow-2xl overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative px-5 pt-6 pb-4 bg-gradient-to-b from-rose-600/20 via-[#180E2E] to-[#130B24] border-b border-white/10 text-center",
			children: [
				isModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Close restriction details",
					className: "absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-200 cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-rose-500/25 to-amber-500/20 border border-rose-400/40 flex items-center justify-center text-rose-300 shadow-lg mb-3",
					children: isLive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-7 h-7" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-7 h-7" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/15 border border-rose-400/35 text-rose-300 text-[10px] font-black uppercase tracking-wider",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: detail.currentStatus })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-black text-white tracking-tight mt-2 leading-snug",
					children: heading
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-400 mt-1.5 leading-relaxed",
					children: subtitle
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-5 space-y-4",
			children: [
				hasTemporaryExpiry && remainingLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-amber-500/10 border border-amber-400/35 p-3.5 text-center space-y-0.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] font-black uppercase tracking-widest text-amber-300",
							children: "Remaining Restriction Time"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xl font-black font-mono text-white",
							children: remainingLabel
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-amber-100/80",
							children: ["Restores automatically at ", formatAdminDateTime(detail.expiresAtMs)]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400",
						children: "Reason"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold text-white bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5 leading-relaxed",
						children: detail.reason
					})]
				}),
				detail.adminMessage && detail.adminMessage !== detail.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareText, { className: "w-3 h-3 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Admin Message" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-200 bg-[#1B1033] border border-[#A855F7]/25 rounded-xl px-3 py-2.5 leading-relaxed",
						children: detail.adminMessage
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[#0E081B] border border-white/10 p-3.5 space-y-2.5 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-zinc-400",
								children: "Action Taken"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-white text-right",
								children: detail.actionTaken
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-zinc-400 flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Admin" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-white text-right",
								children: detail.adminLabel || detail.adminName
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-zinc-400 flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Duration" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-amber-300 text-right",
								children: detail.isPermanent ? "Permanent (Until Admin Restores)" : detail.duration || "Temporary"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-zinc-400 flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-sky-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Start Time" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-zinc-200 text-right",
								children: formatAdminDateTime(detail.startedAtMs)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-zinc-400 flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Expiry Time" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-zinc-200 text-right",
								children: detail.isPermanent ? "Until Admin Restores" : formatAdminDateTime(detail.expiresAtMs)
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onClose,
					className: "w-full h-11 rounded-2xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-black tracking-wide shadow-lg hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isModal ? "Close Notice" : "Return to Home" })]
				})
			]
		})]
	});
	if (isModal) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto",
		children: cardBody
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-full h-full min-h-[100dvh] bg-[#09070F] text-white px-4 py-8 pb-24 overflow-y-auto flex items-center justify-center",
		children: cardBody
	});
};
export { FeatureRestrictionScreen };
