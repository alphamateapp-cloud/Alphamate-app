import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { _ as useApp } from "./index-CVvnlJa1.js";
import { i as handleAvatarImgError, o as safeImageSrc, t as DEFAULT_AVATAR_URL } from "./imageHd-D9_FUHqa.js";
import { Ht as LoaderCircle, K as ShieldCheck, Kn as CircleAlert, Wn as CircleCheck, p as Users, pt as Plus, r as X, w as Trash2, zt as LogIn } from "./vendor-icons-B3JCwiKM.js";
// src/components/modals/AccountSwitcherModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var AccountSwitcherModal = () => {
	const { showAccountSwitcherModal, setShowAccountSwitcherModal, savedAccounts, maxSavedAccounts, currentUser, firebaseUser, isAuthenticated, switchAccount, startAddAccountFlow, removeSavedAccount } = useApp();
	const [switchingUid, setSwitchingUid] = (0, import_react.useState)(null);
	const [removingUid, setRemovingUid] = (0, import_react.useState)(null);
	const [errorMessage, setErrorMessage] = (0, import_react.useState)("");
	if (!showAccountSwitcherModal) return null;
	const activeUid = isAuthenticated ? firebaseUser?.uid || currentUser?.id : "";
	const slotsRemaining = Math.max(0, maxSavedAccounts - savedAccounts.length);
	const handleSelectAccount = async (uid) => {
		setErrorMessage("");
		if (uid === activeUid && isAuthenticated) {
			setShowAccountSwitcherModal(false);
			return;
		}
		setSwitchingUid(uid);
		try {
			const res = await switchAccount(uid);
			if (!res.success) setErrorMessage(res.error || "Could not switch to this account automatically. Please sign in once to refresh it.");
		} finally {
			setSwitchingUid(null);
		}
	};
	const handleAddAccount = async (mode) => {
		setErrorMessage("");
		const res = await startAddAccountFlow(mode);
		if (!res.success && res.error) setErrorMessage(res.error);
	};
	const handleRemoveSlot = async (e, uid) => {
		e.stopPropagation();
		setErrorMessage("");
		setRemovingUid(uid);
		try {
			await removeSavedAccount(uid);
		} finally {
			setRemovingUid(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4",
		onClick: () => setShowAccountSwitcherModal(false),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#120B22] border-t sm:border border-[#A855F7]/35 shadow-2xl shadow-[#7928CA]/30 p-5 text-white max-h-[88dvh] overflow-y-auto",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between pb-3.5 border-b border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-2xl bg-gradient-to-br from-[#7928CA] to-[#EC4899] flex items-center justify-center shadow-lg shadow-[#7928CA]/30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-5 h-5 text-white" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-black text-white",
							children: "Switch Account"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-zinc-400",
							children: [
								savedAccounts.length,
								" / ",
								maxSavedAccounts,
								" accounts saved • Instant 1-tap switch"
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowAccountSwitcherModal(false),
						className: "w-11 h-11 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer",
						"aria-label": "Close Switch Account",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}),
				errorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3.5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 text-rose-400 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMessage })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 space-y-2.5",
					children: savedAccounts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 rounded-2xl bg-[#18102E] border border-white/10 text-center text-xs text-zinc-400",
						children: [
							"No saved accounts yet. Sign up or log in below to add up to ",
							maxSavedAccounts,
							" accounts."
						]
					}) : savedAccounts.map((acc) => {
						const isCurrent = acc.uid === activeUid && isAuthenticated;
						const isBusy = switchingUid === acc.uid;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "button",
							tabIndex: 0,
							onClick: () => !switchingUid && handleSelectAccount(acc.uid),
							onKeyDown: (e) => {
								if (e.key === "Enter" || e.key === " ") {
									e.preventDefault();
									if (!switchingUid) handleSelectAccount(acc.uid);
								}
							},
							className: `w-full min-h-[68px] p-3 rounded-2xl border transition flex items-center justify-between gap-3 cursor-pointer ${isCurrent ? "bg-gradient-to-r from-[#241445] to-[#1A0F33] border-[#EC4899]/70 shadow-lg shadow-[#7928CA]/20" : "bg-[#170F2C] hover:bg-[#21153E] border-white/10 hover:border-[#A855F7]/50"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-[#7928CA] to-[#EC4899] shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: safeImageSrc(acc.avatar, DEFAULT_AVATAR_URL),
										alt: "",
										referrerPolicy: "no-referrer",
										onError: (e) => handleAvatarImgError(e),
										className: "w-full h-full rounded-full object-cover bg-[#09070F]"
									}), isCurrent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#120B22]" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 text-left",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-extrabold text-white truncate",
												children: acc.displayName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[10px] font-bold text-[#C084FC] shrink-0",
												children: ["Lv.", acc.level || 1]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] text-zinc-400 truncate",
											children: [
												"@",
												acc.username,
												" • ",
												acc.uniqueId
											]
										}),
										acc.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-zinc-500 truncate",
											children: acc.email
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: isBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-3 py-1.5 rounded-xl bg-[#7928CA]/30 text-xs font-bold text-purple-200 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Switching" })]
								}) : isCurrent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-2.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-[11px] font-bold text-emerald-300 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active" })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2.5 py-1.5 rounded-xl bg-[#29184D] border border-[#A855F7]/35 text-[11px] font-bold text-purple-200",
									children: "Switch"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: (e) => handleRemoveSlot(e, acc.uid),
									disabled: removingUid === acc.uid,
									title: "Remove from device",
									className: "w-11 h-11 rounded-xl bg-white/5 hover:bg-rose-500/20 text-zinc-400 hover:text-rose-300 flex items-center justify-center transition cursor-pointer",
									children: removingUid === acc.uid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
								})] })
							})]
						}, acc.uid);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 pt-3.5 border-t border-white/10 space-y-2.5",
					children: [slotsRemaining > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => handleAddAccount("register"),
						className: "w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-[#7928CA]/35 hover:brightness-105 active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 stroke-[2.5]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Add & Sign Up New Account (",
							savedAccounts.length,
							"/",
							maxSavedAccounts,
							")"
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => handleAddAccount("signin"),
						className: "w-full min-h-[44px] rounded-2xl bg-[#1A1032] hover:bg-[#231642] border border-[#A855F7]/35 text-xs font-bold text-purple-200 flex items-center justify-center gap-2 transition cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "w-4 h-4 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Log Into Existing Account" })]
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs text-center",
						children: [
							"All ",
							maxSavedAccounts,
							" account slots are active on this device. Tap any account above to switch instantly without a password, or remove an inactive slot to add another."
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-center gap-1.5 text-[11px] text-zinc-400 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "No password or OTP required when switching between your 5 saved IDs" })]
					})]
				})
			]
		})
	});
};
export { AccountSwitcherModal };
