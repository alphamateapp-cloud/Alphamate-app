import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { _ as useApp } from "./index-CVvnlJa1.js";
import { Ht as LoaderCircle, Kn as CircleAlert, P as Sparkles, Wn as CircleCheck, m as User, mr as AtSign, p as Users } from "./vendor-icons-B3JCwiKM.js";
// src/components/modals/ProfileRegistrationModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/**
* Lightweight fallback profile prompt (only shown if a legacy uncompleted email account signs in).
* Google users and new Email OTP users bypass this completely and enter the app directly.
*/
var ProfileRegistrationModal = () => {
	const { currentScreen, isAuthenticated, firebaseUser, isEmailVerified, currentUser, needsProfileRegistration, completeInAppProfileRegistration, checkUsernameAvailable, savedAccounts, setShowAccountSwitcherModal } = useApp();
	const isOpen = Boolean(isAuthenticated && firebaseUser && isEmailVerified && needsProfileRegistration && !(currentScreen === "splash" || currentScreen === "welcome" || currentScreen === "register" || currentScreen === "signin" || currentScreen === "privacy_policy" || currentScreen === "terms_conditions" || currentScreen === "delete_account" || currentScreen === "account_recovery"));
	const [displayName, setDisplayName] = (0, import_react.useState)("");
	const [username, setUsername] = (0, import_react.useState)("");
	const [usernameStatus, setUsernameStatus] = (0, import_react.useState)("idle");
	const [isSaving, setIsSaving] = (0, import_react.useState)(false);
	const [errorMessage, setErrorMessage] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!isOpen || !firebaseUser?.uid) return;
		const emailPrefix = (firebaseUser.email || currentUser.email || "").split("@")[0] || "";
		const initialName = currentUser.displayName && currentUser.displayName !== "Alpha Mate" ? currentUser.displayName : firebaseUser.displayName || emailPrefix;
		setDisplayName(initialName);
		const initialUsername = (currentUser.username || emailPrefix).toLowerCase().replace(/[^a-z0-9_]/g, "").slice(0, 24);
		setUsername(initialUsername);
		setErrorMessage("");
	}, [isOpen, firebaseUser?.uid]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		const clean = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
		if (clean.length < 3) {
			setUsernameStatus("idle");
			return;
		}
		let cancelled = false;
		setUsernameStatus("checking");
		const timer = window.setTimeout(async () => {
			const ok = await checkUsernameAvailable(clean);
			if (!cancelled) setUsernameStatus(ok ? "available" : "taken");
		}, 320);
		return () => {
			cancelled = true;
			window.clearTimeout(timer);
		};
	}, [
		username,
		isOpen,
		checkUsernameAvailable
	]);
	if (!isOpen) return null;
	const handleSubmit = async (e) => {
		e.preventDefault();
		setErrorMessage("");
		const cleanName = displayName.trim();
		const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
		if (cleanName.length < 2) {
			setErrorMessage("Please enter your Name (at least 2 characters).");
			return;
		}
		if (cleanUsername.length < 3) {
			setErrorMessage("Username must be at least 3 letters or numbers.");
			return;
		}
		if (usernameStatus === "taken") {
			setErrorMessage(`@${cleanUsername} is already taken. Please pick another username.`);
			return;
		}
		setIsSaving(true);
		try {
			const res = await completeInAppProfileRegistration({
				displayName: cleanName,
				username: cleanUsername
			});
			if (!res.success) setErrorMessage(res.error || "Could not save your details. Please try again.");
		} catch (err) {
			setErrorMessage(err?.message || "Setup failed. Please check your connection.");
		} finally {
			setIsSaving(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-[#09070F]/95 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm rounded-3xl bg-[#120B22] border border-[#A855F7]/35 shadow-2xl shadow-[#7928CA]/30 p-5 text-white my-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3 pb-3.5 border-b border-white/10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] font-bold uppercase tracking-wider text-[#C084FC]",
						children: "Quick Start"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-black text-white mt-0.5",
						children: "Choose Name & Username"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-zinc-400 mt-0.5 truncate max-w-[240px]",
						children: "You can edit your photo & profile anytime later"
					})
				] }), savedAccounts.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setShowAccountSwitcherModal(true),
					className: "min-h-[40px] px-3 rounded-xl bg-[#1E1338] hover:bg-[#28194A] border border-[#A855F7]/30 text-[11px] font-bold text-purple-200 flex items-center gap-1.5 shrink-0 cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Switch" })]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "mt-4 space-y-3.5",
				children: [
					errorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 text-rose-400 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMessage })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "text-[11px] font-bold uppercase tracking-wider text-purple-200 block mb-1",
						children: "Your Name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							maxLength: 32,
							placeholder: "Enter your name",
							value: displayName,
							onChange: (e) => setDisplayName(e.target.value),
							className: "w-full min-h-[46px] pl-10 pr-3.5 rounded-xl bg-[#18102E] border border-[#A855F7]/30 text-white placeholder-zinc-500 text-sm focus:border-[#EC4899] focus:outline-none"
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "text-[11px] font-bold uppercase tracking-wider text-purple-200 block mb-1",
						children: "Username"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtSign, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 24,
								placeholder: "username",
								value: username,
								onChange: (e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "")),
								className: "w-full min-h-[46px] pl-10 pr-24 rounded-xl bg-[#18102E] border border-[#A855F7]/30 text-white placeholder-zinc-500 text-sm focus:border-[#EC4899] focus:outline-none"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold",
								children: [
									usernameStatus === "checking" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-400",
										children: "Checking..."
									}),
									usernameStatus === "available" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-emerald-400 flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), " Free"]
									}),
									usernameStatus === "taken" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-rose-400",
										children: "Taken"
									})
								]
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: isSaving || usernameStatus === "taken",
						className: "w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white font-extrabold text-sm shadow-xl shadow-[#7928CA]/40 hover:brightness-105 active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60",
						children: isSaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Entering Alpha Mate..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Enter Alpha Mate" })] })
					})
				]
			})]
		})
	});
};
export { ProfileRegistrationModal };
