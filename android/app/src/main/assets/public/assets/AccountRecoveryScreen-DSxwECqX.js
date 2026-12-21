import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { _ as useApp, l as AlphaMateLogo } from "./index-C0L1fkAd.js";
import { a as safeImageSrc, t as DEFAULT_AVATAR_URL } from "./imageHd-4eTjdEAJ.js";
import { Gn as CircleCheck, It as Mail, Rt as LogOut, S as TriangleAlert, Wn as CirclePause, at as RotateCcw, w as Trash2, zn as Clock } from "./vendor-icons-m0EgaBgz.js";
// src/screens/AccountRecoveryScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var AccountRecoveryScreen = () => {
	const { currentUser, firebaseUser, customLogoUrl, recoverCurrentAccount, logout, setCurrentScreen } = useApp();
	const [nowMs, setNowMs] = (0, import_react.useState)(() => Date.now());
	const [recovering, setRecovering] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const timer = setInterval(() => setNowMs(Date.now()), 1e3);
		return () => clearInterval(timer);
	}, []);
	const status = currentUser?.accountStatus || "deactivated";
	const scheduledIso = currentUser?.scheduledPermanentDeletionAt;
	const scheduledMs = scheduledIso ? Date.parse(scheduledIso) : NaN;
	const remainingMs = Number.isFinite(scheduledMs) ? Math.max(0, scheduledMs - nowMs) : 0;
	const isExpiredPending = status === "permanently_deleted" || status === "pending_deletion" && Number.isFinite(scheduledMs) && remainingMs <= 0;
	const daysLeft = Math.floor(remainingMs / 864e5);
	const hoursLeft = Math.floor(remainingMs % 864e5 / 36e5);
	const minsLeft = Math.floor(remainingMs % 36e5 / 6e4);
	const handleRecover = async () => {
		setErrorMsg(null);
		setRecovering(true);
		const res = await recoverCurrentAccount();
		setRecovering(false);
		if (!res.success) setErrorMsg(res.error || "Could not recover your account right now. Please try again.");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-full h-full min-h-screen flex-1 bg-[#09070F] text-white overflow-y-auto px-4 py-8 flex items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-3xl bg-gradient-to-b from-[#170F2D] to-[#100920] border border-[#A855F7]/30 p-6 shadow-2xl space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlphaMateLogo, {
						size: "sm",
						showText: true,
						customLogoUrl
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${isExpiredPending ? "bg-rose-500/20 border-rose-500/40 text-rose-300" : status === "pending_deletion" ? "bg-amber-500/20 border-amber-500/40 text-amber-300" : "bg-purple-500/20 border-purple-500/40 text-purple-200"}`,
						children: isExpiredPending ? "Deletion Finalized" : status === "pending_deletion" ? "15-Day Pending Deletion" : "Deactivated Account"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[#0B0617] border border-white/10 p-3.5 flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: safeImageSrc(currentUser.avatar, DEFAULT_AVATAR_URL),
						alt: currentUser.displayName,
						className: "w-11 h-11 rounded-2xl object-cover border border-[#A855F7]/40 shrink-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm font-bold text-white truncate",
							children: currentUser.displayName
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-zinc-400 truncate",
							children: [
								firebaseUser?.email || currentUser.email,
								" • ",
								currentUser.uniqueId
							]
						})]
					})]
				}),
				isExpiredPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-rose-500/10 border border-rose-500/35 p-4 space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-rose-300 font-bold text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "15-Day Recovery Window Has Expired" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-300 leading-relaxed",
							children: "The 15-day official pending deletion window for this account has concluded. This account is queued for final removal or has already been permanently deleted and can no longer be restored."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "mailto:support@alphamate.app",
							className: "inline-flex items-center gap-1.5 text-xs font-semibold text-[#D8B4FE] underline pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "support@alphamate.app" })]
						})
					]
				}) : status === "pending_deletion" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-amber-500/10 border border-amber-400/35 p-4 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-amber-300 font-bold text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Permanent Deletion Scheduled (Pending Official)" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-300 leading-relaxed",
							children: "You verified permanent deletion via Email OTP. Your account will be permanently deleted in:"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-2 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#0B0617] border border-amber-400/20 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-black font-mono text-white",
										children: daysLeft
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase text-zinc-400",
										children: "Days"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#0B0617] border border-amber-400/20 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-black font-mono text-white",
										children: hoursLeft
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase text-zinc-400",
										children: "Hours"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#0B0617] border border-amber-400/20 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-black font-mono text-white",
										children: minsLeft
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase text-zinc-400",
										children: "Minutes"
									})]
								})
							]
						}),
						scheduledIso && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[11px] text-zinc-400",
							children: [
								"Scheduled Deletion Date:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-amber-200 font-semibold",
									children: new Date(scheduledIso).toLocaleString()
								})
							]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[#7928CA]/15 border border-[#A855F7]/35 p-4 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-[#D8B4FE] font-bold text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Account Temporarily Deactivated" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-zinc-300 leading-relaxed",
						children: [
							"Your account was deactivated without permanent deletion. There is",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-white",
								children: "no time limit"
							}),
							" to recover it—all your Coins (",
							(currentUser.coins || 0).toLocaleString(),
							"), Diamonds (",
							(currentUser.diamonds || 0).toLocaleString(),
							"), and VIP status are safely intact."
						]
					})]
				}),
				errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-200 flex items-start gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-rose-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5 pt-1",
					children: [
						!isExpiredPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: recovering,
							onClick: handleRecover,
							className: "w-full min-h-[48px] px-5 rounded-2xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#7928CA]/30 hover:brightness-110 disabled:opacity-60 cursor-pointer transition",
							children: recovering ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Restoring Account..." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: status === "pending_deletion" ? "Cancel Deletion & Recover Account" : "Reactivate My Account Now" })] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: logout,
							className: "w-full min-h-[44px] px-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign Out" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setCurrentScreen("delete_account"),
							className: "w-full min-h-[40px] text-[11px] text-zinc-400 hover:text-[#D8B4FE] flex items-center justify-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Read Account Deletion & Recovery Policy" })]
						})
					]
				})
			]
		})
	});
};
export { AccountRecoveryScreen };
