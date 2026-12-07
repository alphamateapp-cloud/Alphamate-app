import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { An as CircleAlert, At as Lock, Et as Mail, Mn as ChevronRight, On as CircleCheck, Sn as Clock, an as Eye, f as Users, j as Sparkles, on as EyeOff, or as require_react, tr as ArrowLeft } from "./vendor-icons-r8jka7Vp.js";
import { n as useApp } from "./AppContext-DM1ogRH7.js";
import { j as AlphaMateLogo } from "./index-CnXk5vyQ.js";
import { t as LegalConsentCheckboxes } from "./LegalConsentCheckboxes-CPx25Okk.js";
import { tt as sendPasswordReset } from "./firebase-aVkCN-J6.js";
import { r as require_jsx_runtime } from "./vendor-motion-Doj-B-Cr.js";
// src/screens/SignInScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var SignInScreen = () => {
	const { setCurrentScreen, customLogoUrl, isAuthenticated, firebaseUser, firebaseAuthLoading, isEmailVerified, loginWithFirebaseEmail, loginWithFirebaseGoogle, sendSignupEmailOtp, verifySignupEmailOtp, sendLoginEmailOtp, verifyLoginEmailOtp, legalConsent, setLegalConsent, savedAccounts, maxSavedAccounts, isAddingAccount, cancelAddAccountFlow, switchAccount } = useApp();
	const [switchingUid, setSwitchingUid] = (0, import_react.useState)(null);
	import_react.useEffect(() => {
		if (!firebaseAuthLoading && isAuthenticated && firebaseUser && isEmailVerified) setCurrentScreen("home");
	}, [
		firebaseAuthLoading,
		isAuthenticated,
		firebaseUser,
		isEmailVerified,
		setCurrentScreen
	]);
	const [loginMethod, setLoginMethod] = (0, import_react.useState)("password");
	const [identifier, setIdentifier] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [errorMessage, setErrorMessage] = (0, import_react.useState)("");
	const [statusMessage, setStatusMessage] = (0, import_react.useState)("");
	const [needsEmailVerification, setNeedsEmailVerification] = (0, import_react.useState)(false);
	const [otpChallengeToken, setOtpChallengeToken] = (0, import_react.useState)("");
	const [loginOtpChallengeToken, setLoginOtpChallengeToken] = (0, import_react.useState)("");
	const [otpInput, setOtpInput] = (0, import_react.useState)("");
	const [loginOtpInput, setLoginOtpInput] = (0, import_react.useState)("");
	const [otpCooldownSec, setOtpCooldownSec] = (0, import_react.useState)(0);
	const [sendingOtp, setSendingOtp] = (0, import_react.useState)(false);
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	import_react.useEffect(() => {
		if (otpCooldownSec <= 0) return;
		const timer = window.setInterval(() => {
			setOtpCooldownSec((prev) => prev > 1 ? prev - 1 : 0);
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [otpCooldownSec]);
	const agreedToTerms = legalConsent.terms;
	const agreedToPrivacy = legalConsent.privacy;
	const setAgreedToTerms = (next) => {
		setLegalConsent((prev) => {
			const updated = {
				...prev,
				terms: next
			};
			if (updated.terms && updated.privacy) {
				setConsentError(false);
				setErrorMessage("");
			}
			return updated;
		});
	};
	const setAgreedToPrivacy = (next) => {
		setLegalConsent((prev) => {
			const updated = {
				...prev,
				privacy: next
			};
			if (updated.terms && updated.privacy) {
				setConsentError(false);
				setErrorMessage("");
			}
			return updated;
		});
	};
	const [consentError, setConsentError] = (0, import_react.useState)(false);
	const ensureLegalConsent = () => {
		if (!agreedToTerms || !agreedToPrivacy) {
			setConsentError(true);
			setErrorMessage("Please check both boxes to accept our Terms & Conditions and Privacy Policy before signing in.");
			return false;
		}
		setConsentError(false);
		return true;
	};
	const [showAppleComingSoon, setShowAppleComingSoon] = (0, import_react.useState)(false);
	const [showForgotPassword, setShowForgotPassword] = (0, import_react.useState)(false);
	const [resetEmail, setResetEmail] = (0, import_react.useState)("");
	const [resetSent, setResetSent] = (0, import_react.useState)(false);
	const [resetStatus, setResetStatus] = (0, import_react.useState)("");
	const formatFirebaseLoginError = (raw) => {
		const msg = raw || "";
		if (msg.includes("popup-closed-by-user")) return "Google sign-in was cancelled. Tap Continue with Google to try again.";
		if (msg.includes("invalid-credential") || msg.includes("wrong-password") || msg.includes("user-not-found")) return "Invalid email or password. Please check your credentials or Continue with Google (Gmail).";
		if (msg.includes("operation-not-allowed")) return "Email/Password login is disabled. Please tap Continue with Google (Gmail) above.";
		if (msg.includes("too-many-requests")) return "Too many attempts. Please wait a moment and try again.";
		return msg || "Sign-in failed. Please try again.";
	};
	const handleSignIn = async (e) => {
		e.preventDefault();
		setErrorMessage("");
		setStatusMessage("");
		setNeedsEmailVerification(false);
		if (!ensureLegalConsent()) return;
		const emailVal = identifier.trim().toLowerCase();
		if (!emailVal || !emailVal.includes("@")) {
			setErrorMessage("Please enter your registered email address (e.g. name@gmail.com)");
			return;
		}
		if (loginMethod === "otp") {
			if (!loginOtpChallengeToken) {
				await handleSendLoginOtp();
				return;
			}
			const cleanCode = loginOtpInput.replace(/\D/g, "").slice(0, 6);
			if (cleanCode.length !== 6) {
				setErrorMessage("Please enter the 6-digit OTP code sent to your email.");
				return;
			}
			setIsSubmitting(true);
			try {
				const res = await verifyLoginEmailOtp(emailVal, loginOtpChallengeToken, cleanCode);
				setIsSubmitting(false);
				if (!res.success) setErrorMessage(res.error || "Invalid or expired OTP code. Please try again.");
			} catch (err) {
				setIsSubmitting(false);
				setErrorMessage(err?.message || "OTP sign-in could not complete.");
			}
			return;
		}
		if (!password.trim()) {
			setErrorMessage("Please enter your password");
			return;
		}
		setIsSubmitting(true);
		try {
			const fbRes = await loginWithFirebaseEmail(emailVal, password);
			setIsSubmitting(false);
			if (!fbRes.success) {
				if (fbRes.needsVerification) {
					setNeedsEmailVerification(true);
					const otpRes = await sendSignupEmailOtp();
					if (otpRes.success && otpRes.challengeToken) {
						setOtpChallengeToken(otpRes.challengeToken);
						setOtpCooldownSec(otpRes.cooldownSeconds || 60);
						setOtpInput("");
						setStatusMessage(`A 6-digit verification OTP was sent from no-reply@alphamate.app to ${otpRes.emailMasked || emailVal}.`);
						setErrorMessage("");
						return;
					}
					if (otpRes.retryAfterSeconds) setOtpCooldownSec(otpRes.retryAfterSeconds);
				}
				setErrorMessage(formatFirebaseLoginError(fbRes.error));
			}
		} catch (err) {
			setIsSubmitting(false);
			setErrorMessage(formatFirebaseLoginError(err?.message));
		}
	};
	const handleSendLoginOtp = async () => {
		if (!ensureLegalConsent()) return;
		const emailVal = identifier.trim().toLowerCase();
		if (!emailVal || !emailVal.includes("@")) {
			setErrorMessage("Please enter your registered email address first.");
			return;
		}
		setSendingOtp(true);
		setErrorMessage("");
		setStatusMessage("");
		try {
			const otpRes = await sendLoginEmailOtp(emailVal);
			if (!otpRes.success || !otpRes.challengeToken) {
				if (otpRes.retryAfterSeconds) setOtpCooldownSec(otpRes.retryAfterSeconds);
				setErrorMessage(otpRes.error || "Could not send 6-digit login OTP right now.");
				return;
			}
			setLoginOtpChallengeToken(otpRes.challengeToken);
			setOtpCooldownSec(otpRes.cooldownSeconds || 60);
			setLoginOtpInput("");
			setStatusMessage(`A 6-digit login code was sent from no-reply@alphamate.app to ${otpRes.emailMasked || emailVal}. Valid for 10 minutes.`);
		} catch (err) {
			setErrorMessage(err?.message || "Could not send login OTP right now.");
		} finally {
			setSendingOtp(false);
		}
	};
	const handleDirectGoogleSignIn = async () => {
		if (!ensureLegalConsent()) return;
		setIsSubmitting(true);
		setErrorMessage("");
		setStatusMessage("");
		setNeedsEmailVerification(false);
		try {
			const res = await loginWithFirebaseGoogle();
			setIsSubmitting(false);
			if (res.redirectPending) {
				setStatusMessage("Opening Google Sign-In...");
				return;
			}
			if (res.cancelled) {
				setStatusMessage("Google sign-in was cancelled. Tap Continue with Google to try again.");
				return;
			}
			if (!res.success) setErrorMessage(formatFirebaseLoginError(res.error));
		} catch (err) {
			setIsSubmitting(false);
			setErrorMessage(formatFirebaseLoginError(err?.message));
		}
	};
	const handleVerifyOtpAndContinue = async () => {
		if (!ensureLegalConsent()) return;
		if (!otpChallengeToken) {
			setErrorMessage("Please request a 6-digit Email OTP first.");
			return;
		}
		const cleanOtp = otpInput.replace(/\D/g, "").slice(0, 6);
		if (cleanOtp.length !== 6) {
			setErrorMessage("Enter the 6-digit OTP code sent to your email.");
			return;
		}
		setIsSubmitting(true);
		setErrorMessage("");
		try {
			const res = await verifySignupEmailOtp(otpChallengeToken, cleanOtp);
			setIsSubmitting(false);
			if (!res.success) setErrorMessage(res.error || "OTP verification failed. Please check the code and try again.");
		} catch (err) {
			setIsSubmitting(false);
			setErrorMessage(err?.message || "Verification failed.");
		}
	};
	const handleResendSignupOtp = async () => {
		setSendingOtp(true);
		setErrorMessage("");
		setStatusMessage("");
		try {
			const otpRes = await sendSignupEmailOtp();
			if (!otpRes.success || !otpRes.challengeToken) {
				if (otpRes.retryAfterSeconds) setOtpCooldownSec(otpRes.retryAfterSeconds);
				setErrorMessage(otpRes.error || "Could not send 6-digit Email OTP right now.");
				return;
			}
			setOtpChallengeToken(otpRes.challengeToken);
			setOtpCooldownSec(otpRes.cooldownSeconds || 60);
			setOtpInput("");
			setStatusMessage(`A 6-digit OTP was sent from no-reply@alphamate.app to ${otpRes.emailMasked || identifier}. Check Inbox or Spam.`);
		} catch (err) {
			setErrorMessage(err?.message || "Could not send OTP right now.");
		} finally {
			setSendingOtp(false);
		}
	};
	const handleSendReset = async (e) => {
		e.preventDefault();
		if (!resetEmail.trim() || !resetEmail.includes("@")) {
			setResetStatus("Please enter a valid email address.");
			return;
		}
		setResetSent(true);
		setResetStatus("");
		try {
			await sendPasswordReset(resetEmail.trim());
			setResetStatus("Password reset link sent! Please check your inbox.");
			setTimeout(() => {
				setShowForgotPassword(false);
				setResetSent(false);
				setResetStatus("");
			}, 1800);
		} catch (err) {
			setResetSent(false);
			setResetStatus(err?.message || "Could not send reset email. Try Continue with Google.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full h-full min-h-[660px] flex flex-col justify-between p-5 overflow-y-auto scrollbar-none bg-[#09070F] select-none text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-16 -right-16 w-80 h-80 rounded-full bg-[#7928CA]/30 blur-[90px] pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-1/4 -left-20 w-80 h-80 rounded-full bg-[#EC4899]/20 blur-[100px] pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 flex items-center justify-between pt-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							if (isAddingAccount) cancelAddAccountFlow();
							else setCurrentScreen("welcome");
						},
						className: "w-11 h-11 rounded-full bg-[#18102C] border border-[#A855F7]/30 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#A855F7] transition cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlphaMateLogo, {
							size: "sm",
							showText: false,
							customLogoUrl
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-black tracking-wider text-purple-200",
							children: "ALPHA MATE"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-11" })
				]
			}),
			isAddingAccount && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 mt-3 max-w-sm w-full mx-auto p-3 rounded-2xl bg-[#1A1033] border border-[#EC4899]/40 flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 text-[#EC4899] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold text-white truncate",
							children: [
								"Log Into Account (",
								savedAccounts.length + 1,
								"/",
								maxSavedAccounts,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-zinc-400 truncate",
							children: "Log in once — switch anytime without password"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => cancelAddAccountFlow(),
					className: "min-h-[40px] px-3 rounded-xl bg-white/10 hover:bg-white/15 text-[11px] font-bold text-purple-200 shrink-0 cursor-pointer",
					children: "Back to App"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 py-4 max-w-sm w-full mx-auto my-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl font-black text-white tracking-tight",
							children: "Welcome Back"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-zinc-400",
							children: "Sign in with Email + Password or Continue with Google (opens the exact same ID)"
						})]
					}),
					savedAccounts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 p-3 rounded-2xl bg-[#140D27] border border-[#A855F7]/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] font-bold uppercase tracking-wider text-purple-300",
								children: [
									"1-Tap Saved Accounts (",
									savedAccounts.length,
									"/",
									maxSavedAccounts,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-emerald-400 font-semibold",
								children: "No Password Needed"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-2 overflow-x-auto pb-1",
							children: savedAccounts.map((acc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: Boolean(switchingUid),
								onClick: async () => {
									setErrorMessage("");
									setSwitchingUid(acc.uid);
									const res = await switchAccount(acc.uid);
									setSwitchingUid(null);
									if (!res.success && res.error) setErrorMessage(res.error);
								},
								className: "min-h-[44px] px-2.5 py-1.5 rounded-xl bg-[#1F143A] hover:bg-[#291B4C] border border-white/10 flex items-center gap-2 shrink-0 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: acc.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80",
									alt: acc.displayName,
									referrerPolicy: "no-referrer",
									className: "w-7 h-7 rounded-full object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-bold text-white block leading-tight max-w-[96px] truncate",
										children: acc.displayName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9px] text-zinc-400 block leading-tight",
										children: switchingUid === acc.uid ? "Entering..." : `@${acc.username}`
									})]
								})]
							}, acc.uid))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 space-y-2.5",
						children: [
							errorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMessage })]
							}),
							statusMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusMessage })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LegalConsentCheckboxes, {
								agreedToTerms,
								onToggleTerms: setAgreedToTerms,
								agreedToPrivacy,
								onTogglePrivacy: setAgreedToPrivacy,
								hasError: consentError
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-2.5 mb-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: handleDirectGoogleSignIn,
							disabled: isSubmitting,
							className: "group relative w-full h-12 rounded-2xl bg-[#17102B] hover:bg-[#21173D] border border-[#A855F7]/40 hover:border-[#C084FC] flex items-center justify-between px-4 transition-all shadow-md active:scale-[0.98] cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-xl bg-white flex items-center justify-center shadow-sm shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
										className: "w-4 h-4",
										viewBox: "0 0 24 24",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												fill: "#4285F4",
												d: "M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.15z"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												fill: "#34A853",
												d: "M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												fill: "#FBBC05",
												d: "M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.17 0 9.99 0 12s.45 3.83 1.25 5.42l4.03-3.15z"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												fill: "#EA4335",
												d: "M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
											})
										]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs sm:text-sm font-bold text-white block",
										children: isSubmitting ? "Connecting Gmail..." : "Continue with Google (Gmail)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-[#C084FC]",
										children: "Instant 1-Click Verified Login"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-400 group-hover:translate-x-1 transition-transform" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setShowAppleComingSoon(true),
							className: "w-full h-11 rounded-2xl bg-black/60 border border-zinc-800 flex items-center justify-between px-4 opacity-75 hover:opacity-100 transition-all cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-7 h-7 rounded-xl bg-black flex items-center justify-center border border-zinc-700 text-white shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										className: "w-4 h-4 fill-current",
										viewBox: "0 0 170 170",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.08-7.73-7.98-12.14-14.71-6.19-9.52-11.02-20.53-14.49-33.02-3.48-12.49-5.22-24.16-5.22-35.03 0-14.78 3.73-27.18 11.19-37.21 7.46-10.03 16.94-15.17 28.45-15.42 4.93 0 10.37 1.25 16.32 3.76 5.96 2.51 9.77 3.82 11.44 3.93 1.34 0 5.42-1.42 12.24-4.25 6.83-2.84 12.65-4.14 17.47-3.9 12.98.78 23.3 5.34 30.98 13.68-11.48 6.94-17.07 16.38-16.77 28.32.33 9.4 3.82 17.15 10.47 23.26 6.64 6.11 14.51 9.69 23.6 10.74-2.24 6.94-5.01 14.03-8.33 21.28zM119.22 33.15c0-7.27 2.65-14.07 7.95-20.41 5.3-6.34 11.96-10.42 19.98-12.24.11 1.01.17 1.8.17 2.37 0 7.15-2.82 14.15-8.46 21-5.63 6.85-12.42 10.87-20.37 12.06-.33-1.01-.52-1.93-.57-2.78z" })
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-zinc-300",
									children: "Continue with Apple"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-[9px] font-bold text-amber-300",
								children: "Coming Soon"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 my-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 h-[1px] bg-zinc-800" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-zinc-500 uppercase tracking-widest font-semibold",
								children: "Or Sign In with Email"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 h-[1px] bg-zinc-800" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-1.5 p-1 mb-3 rounded-xl bg-[#120B22] border border-[#A855F7]/25",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setLoginMethod("password");
								setErrorMessage("");
								setStatusMessage("");
							},
							className: `h-8 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${loginMethod === "password" ? "bg-gradient-to-r from-[#7928CA] to-[#9333EA] text-white shadow" : "text-zinc-400 hover:text-white"}`,
							children: "Password"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setLoginMethod("otp");
								setNeedsEmailVerification(false);
								setErrorMessage("");
								setStatusMessage("");
							},
							className: `h-8 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${loginMethod === "otp" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow" : "text-zinc-400 hover:text-white"}`,
							children: "6-Digit Email OTP"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSignIn,
						className: "flex flex-col gap-3",
						children: [
							loginMethod === "password" && needsEmailVerification && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-xl bg-[#1A1033] border border-[#A855F7]/40 flex flex-col gap-2",
								children: [otpChallengeToken && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									inputMode: "numeric",
									autoComplete: "one-time-code",
									maxLength: 6,
									value: otpInput,
									onChange: (e) => setOtpInput(e.target.value.replace(/\D/g, "").slice(0, 6)),
									placeholder: "Enter 6-digit OTP",
									className: "w-full h-10 px-3 rounded-lg bg-[#0D071B] border border-[#A855F7]/40 text-center font-mono text-sm font-bold tracking-[0.35em] text-white placeholder-zinc-500 focus:outline-none focus:border-[#EC4899]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [otpChallengeToken && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleVerifyOtpAndContinue,
										disabled: isSubmitting || otpInput.length !== 6,
										className: "flex-1 h-9 rounded-lg bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-[11px] font-bold text-white cursor-pointer disabled:opacity-50",
										children: isSubmitting ? "Verifying..." : "Verify OTP & Sign In"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleResendSignupOtp,
										disabled: sendingOtp || isSubmitting || otpCooldownSec > 0,
										className: `px-3 h-9 rounded-lg text-[11px] font-semibold cursor-pointer disabled:opacity-50 ${otpChallengeToken ? "bg-white/10 text-purple-200" : "flex-1 bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white font-bold"}`,
										children: sendingOtp ? "Sending..." : otpCooldownSec > 0 ? `Resend (${otpCooldownSec}s)` : otpChallengeToken ? "Resend OTP" : "Send 6-Digit Email OTP"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "email",
									placeholder: "Email Address (e.g. name@gmail.com)",
									value: identifier,
									onChange: (e) => {
										setIdentifier(e.target.value);
										if (loginOtpChallengeToken) {
											setLoginOtpChallengeToken("");
											setLoginOtpInput("");
										}
									},
									className: "w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#140D27] border border-[#A855F7]/30 text-white placeholder-zinc-500 text-xs sm:text-sm focus:outline-none focus:border-[#C084FC] transition-colors"
								})]
							}),
							loginMethod === "password" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: showPassword ? "text" : "password",
											placeholder: "Password",
											value: password,
											onChange: (e) => setPassword(e.target.value),
											className: "w-full h-11 pl-10 pr-10 rounded-xl bg-[#140D27] border border-[#A855F7]/30 text-white placeholder-zinc-500 text-xs sm:text-sm focus:outline-none focus:border-[#C084FC] transition-colors"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setShowPassword(!showPassword),
											className: "absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white",
											children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-end items-center text-xs",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowForgotPassword(true),
										className: "text-xs text-[#C084FC] hover:underline cursor-pointer",
										children: "Forgot Password?"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: isSubmitting,
									className: "w-full h-12 mt-1 rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] font-extrabold text-white text-xs sm:text-sm shadow-lg shadow-[#7928CA]/40 hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2",
									children: isSubmitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Verifying Credentials..." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign In to Alpha Mate" })] })
								})
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [loginOtpChallengeToken && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									inputMode: "numeric",
									autoComplete: "one-time-code",
									maxLength: 6,
									value: loginOtpInput,
									onChange: (e) => setLoginOtpInput(e.target.value.replace(/\D/g, "").slice(0, 6)),
									placeholder: "000000",
									className: "w-full h-12 px-4 rounded-xl bg-[#140D27] border border-[#A855F7]/50 text-center font-mono text-lg font-black tracking-[0.4em] text-white placeholder-zinc-600 focus:outline-none focus:border-[#EC4899]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-[11px] px-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-400",
										children: "Sent from no-reply@alphamate.app"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleSendLoginOtp,
										disabled: sendingOtp || isSubmitting || otpCooldownSec > 0,
										className: "text-[#C084FC] font-bold hover:underline disabled:opacity-50 cursor-pointer",
										children: otpCooldownSec > 0 ? `Resend in ${otpCooldownSec}s` : "Resend Code"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: isSubmitting || sendingOtp || !loginOtpChallengeToken && otpCooldownSec > 0 || Boolean(loginOtpChallengeToken) && loginOtpInput.length !== 6,
								className: "w-full h-12 mt-1 rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] font-extrabold text-white text-xs sm:text-sm shadow-lg shadow-[#7928CA]/40 hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sendingOtp ? "Sending 6-Digit OTP..." : isSubmitting ? "Verifying OTP..." : loginOtpChallengeToken ? "Verify OTP & Sign In" : otpCooldownSec > 0 ? `Wait ${otpCooldownSec}s to Resend` : "Send 6-Digit Sign-In Code" })]
							})] })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 pt-2 pb-2 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs text-zinc-400",
					children: [
						"Don't have an account?",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setCurrentScreen("register"),
							className: "text-[#C084FC] font-bold hover:underline cursor-pointer ml-1",
							children: "Create Account"
						})
					]
				})
			}),
			showAppleComingSoon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-xs rounded-2xl bg-[#17102D] border border-amber-400/40 p-5 text-center shadow-2xl animate-scale-up",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-2xl bg-black border border-zinc-700 flex items-center justify-center mx-auto mb-3 text-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-6 h-6 text-amber-400" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-bold text-white",
							children: "Apple Sign-In"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-zinc-400 mt-1 mb-4 leading-relaxed",
							children: [
								"Continue with Apple is currently being finalized and will be available in the upcoming release. Please use ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-white",
									children: "Continue with Google (Gmail)"
								}),
								" or your ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-white",
									children: "Email & Password"
								}),
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setShowAppleComingSoon(false),
							className: "w-full h-10 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#9333EA] text-white text-xs font-bold",
							children: "Got it"
						})
					]
				})
			}),
			showForgotPassword && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-2xl bg-[#181131] border border-[#A855F7]/30 p-6 shadow-2xl animate-scale-up",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-bold text-white mb-1",
							children: "Reset Password"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-400 mb-4",
							children: "Enter your registered email address to receive a recovery link."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSendReset,
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "email",
									placeholder: "Registered Email",
									value: resetEmail,
									onChange: (e) => setResetEmail(e.target.value),
									className: "w-full h-11 px-3.5 rounded-xl bg-[#110A22] border border-zinc-700 text-white placeholder-zinc-500 text-xs sm:text-sm focus:border-[#A855F7] focus:outline-none"
								}),
								resetStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#E9D5FF] bg-[#7928CA]/20 border border-[#A855F7]/30 rounded-xl px-3 py-2",
									children: resetStatus
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setShowForgotPassword(false);
											setResetStatus("");
										},
										className: "flex-1 h-11 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-semibold hover:bg-zinc-700",
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: resetSent,
										className: "flex-1 h-11 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold hover:opacity-95",
										children: resetSent ? "Sending..." : "Send Link"
									})]
								})
							]
						})
					]
				})
			})
		]
	});
};
export { SignInScreen };
