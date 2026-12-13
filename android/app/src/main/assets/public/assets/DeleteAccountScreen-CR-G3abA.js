import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { C as Trash2, Gn as Check, K as ShieldAlert, Ln as CirclePause, Mn as Clock, Mt as MailCheck, Nt as LogOut, On as Copy, Pt as LogIn, Rn as CircleCheck, W as ShieldCheck, Wt as KeyRound, _n as ExternalLink, dr as ArrowLeft, gr as require_react, tt as RotateCcw, x as TriangleAlert } from "./vendor-icons-DjymbC8y.js";
import { Ht as safeImageSrc, Rt as DEFAULT_AVATAR_URL, n as useApp } from "./AppContext-2wR4dBXW.js";
import { I as AlphaMateLogo } from "./index-C7nnkm1-.js";
import { r as require_jsx_runtime } from "./vendor-motion-C5HufC0Q.js";
// src/screens/DeleteAccountScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PUBLIC_DELETE_URL = "https://alphamate.app/delete-account";
var REASON_PRESETS = [
	"Taking a temporary break",
	"Privacy or security concerns",
	"Managing multiple accounts",
	"Too many notifications",
	"Other reason"
];
var DeleteAccountScreen = () => {
	const { currentUser, firebaseUser, isAuthenticated, isEmailVerified, customLogoUrl, navigateBack, setCurrentScreen, loginWithFirebaseGoogle, sendAccountDeletionOtp, verifyAccountDeletionOtp, deactivateCurrentAccount, requestPermanentAccountDeletion, logout } = useApp();
	const [reason, setReason] = (0, import_react.useState)("");
	const [copiedUrl, setCopiedUrl] = (0, import_react.useState)(false);
	const [confirmDeactivate, setConfirmDeactivate] = (0, import_react.useState)(false);
	const [deactivating, setDeactivating] = (0, import_react.useState)(false);
	const [deactivateError, setDeactivateError] = (0, import_react.useState)(null);
	const [challengeToken, setChallengeToken] = (0, import_react.useState)(null);
	const [maskedEmail, setMaskedEmail] = (0, import_react.useState)(null);
	const [otpInput, setOtpInput] = (0, import_react.useState)("");
	const [otpVerifiedAt, setOtpVerifiedAt] = (0, import_react.useState)(null);
	const [sendingOtp, setSendingOtp] = (0, import_react.useState)(false);
	const [verifyingOtp, setVerifyingOtp] = (0, import_react.useState)(false);
	const [submittingDeletion, setSubmittingDeletion] = (0, import_react.useState)(false);
	const [otpStatusMsg, setOtpStatusMsg] = (0, import_react.useState)(null);
	const [otpErrorMsg, setOtpErrorMsg] = (0, import_react.useState)(null);
	const [cooldownSec, setCooldownSec] = (0, import_react.useState)(0);
	const [confirmPermanentChecked, setConfirmPermanentChecked] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (cooldownSec <= 0) return;
		const timer = setInterval(() => {
			setCooldownSec((prev) => prev <= 1 ? 0 : prev - 1);
		}, 1e3);
		return () => clearInterval(timer);
	}, [cooldownSec]);
	const isSignedIn = Boolean(firebaseUser && isEmailVerified);
	const accountStatus = currentUser?.accountStatus || "active";
	const isRestricted = isSignedIn && (accountStatus === "deactivated" || accountStatus === "pending_deletion" || accountStatus === "permanently_deleted");
	const handleCopyPublicUrl = async () => {
		try {
			await navigator.clipboard.writeText(PUBLIC_DELETE_URL);
			setCopiedUrl(true);
			setTimeout(() => setCopiedUrl(false), 2500);
		} catch {}
	};
	const handleDeactivateSubmit = async () => {
		setDeactivateError(null);
		setDeactivating(true);
		const res = await deactivateCurrentAccount(reason);
		setDeactivating(false);
		if (!res.success) setDeactivateError(res.error || "Could not deactivate account. Please try again.");
	};
	const handleSendOtp = async () => {
		setOtpErrorMsg(null);
		setOtpStatusMsg(null);
		setSendingOtp(true);
		const res = await sendAccountDeletionOtp();
		setSendingOtp(false);
		if (!res.success || !res.challengeToken) {
			setOtpErrorMsg(res.error || "Unable to send OTP to your registered email. Please try again or contact support@alphamate.app.");
			return;
		}
		setChallengeToken(res.challengeToken);
		setMaskedEmail(res.emailMasked || firebaseUser?.email || currentUser?.email || null);
		setCooldownSec(res.cooldownSeconds || 30);
		setOtpVerifiedAt(null);
		setOtpInput("");
		setOtpStatusMsg(`A 6-digit verification OTP has been sent to ${res.emailMasked || firebaseUser?.email || "your email"}. Valid for 10 minutes.`);
	};
	const handleVerifyOtp = async () => {
		if (!challengeToken) {
			setOtpErrorMsg("Please request an OTP first.");
			return;
		}
		const cleanOtp = otpInput.replace(/\D/g, "").slice(0, 6);
		if (cleanOtp.length !== 6) {
			setOtpErrorMsg("Enter the exact 6-digit numeric OTP from your email.");
			return;
		}
		setOtpErrorMsg(null);
		setVerifyingOtp(true);
		const res = await verifyAccountDeletionOtp(challengeToken, cleanOtp);
		setVerifyingOtp(false);
		if (!res.success || !res.otpVerifiedAt) {
			setOtpErrorMsg(res.error || "OTP verification failed. Please check the code and try again.");
			return;
		}
		setOtpVerifiedAt(res.otpVerifiedAt);
		setOtpStatusMsg("Email ownership verified! You may now submit your 15-day permanent deletion request.");
	};
	const handleConfirmPermanentDeletion = async () => {
		if (!otpVerifiedAt) {
			setOtpErrorMsg("Complete Email OTP verification first.");
			return;
		}
		if (!confirmPermanentChecked) {
			setOtpErrorMsg("Please check the acknowledgment box confirming the 15-day pending deletion process.");
			return;
		}
		setOtpErrorMsg(null);
		setSubmittingDeletion(true);
		const res = await requestPermanentAccountDeletion(otpVerifiedAt, reason);
		setSubmittingDeletion(false);
		if (!res.success) setOtpErrorMsg(res.error || "Failed to schedule permanent account deletion.");
	};
	const handleGoogleQuickAuth = async () => {
		setOtpErrorMsg(null);
		await loginWithFirebaseGoogle({ skipRedirect: true });
	};
	const scheduledDatePreview = new Date(Date.now() + 1296e6).toLocaleDateString("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full h-full flex-1 bg-[#09070F] text-zinc-200 overflow-y-auto overscroll-contain select-text",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "sticky top-0 z-30 w-full bg-[#09070F]/90 backdrop-blur-md border-b border-[#A855F7]/20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-4xl mx-auto px-4 h-14 flex items-center justify-between gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: navigateBack,
						className: "min-w-[44px] min-h-[44px] -ml-2 px-2 rounded-full flex items-center justify-center gap-1.5 text-zinc-300 hover:text-white hover:bg-white/5 transition cursor-pointer",
						"aria-label": "Go back",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-semibold hidden sm:inline",
							children: "Back"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlphaMateLogo, {
							size: "sm",
							showText: false,
							customLogoUrl
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-sm sm:text-base font-bold text-white truncate",
							children: "Account Deletion & Deactivation"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setCurrentScreen("privacy_policy"),
						className: "min-h-[44px] px-3 rounded-xl bg-[#1A1033] hover:bg-[#251649] border border-[#A855F7]/30 text-[11px] sm:text-xs font-bold text-[#D8B4FE] flex items-center gap-1.5 shrink-0 cursor-pointer transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Privacy" })]
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-20 space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl bg-gradient-to-br from-[#170E2E] via-[#130B24] to-[#0E071B] border border-[#A855F7]/30 p-5 sm:p-7 shadow-xl space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-11 h-11 rounded-2xl bg-gradient-to-br from-[#EC4899] to-[#7928CA] flex items-center justify-center text-white shrink-0 shadow-lg shadow-[#EC4899]/25",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-6 h-6" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold uppercase tracking-widest text-[#F9A8D4]",
									children: "Alpha Mate Account Controls"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl sm:text-2xl font-black text-white tracking-tight",
									children: "Manage Account Deactivation or Deletion"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs sm:text-sm text-zinc-400 leading-relaxed",
									children: [
										"Choose between ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-zinc-200",
											children: "Temporary Deactivation"
										}),
										" (never deleted, recover anytime with no time limit) or ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-zinc-200",
											children: "OTP-Verified Permanent Deletion"
										}),
										" ",
										"(enters the official 15-day pending review window before permanent removal)."
									]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#0C0718] border border-white/10 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400",
								children: "Official Google Play Store Account Deletion URL"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs sm:text-sm font-mono text-[#D8B4FE] truncate",
								children: PUBLIC_DELETE_URL
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleCopyPublicUrl,
							className: "min-h-[40px] px-3.5 rounded-xl bg-[#1F123A] hover:bg-[#2C1A52] border border-[#A855F7]/30 text-xs font-bold text-white flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition",
							children: [copiedUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedUrl ? "Link Copied" : "Copy Link" })]
						})]
					})]
				}),
				isRestricted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl bg-amber-500/10 border border-amber-400/40 p-5 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-5 h-5 text-amber-300 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-bold text-amber-200",
								children: [
									"Your Account Is Currently",
									" ",
									accountStatus === "deactivated" ? "Temporarily Deactivated" : accountStatus === "pending_deletion" ? "In 15-Day Official Pending Deletion" : "Permanently Deleted"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-amber-100/80",
								children: [
									"Signed in as ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-white",
										children: firebaseUser?.email
									}),
									". Open Account Recovery to restore your account or view remaining days."
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setCurrentScreen("account_recovery"),
							className: "min-h-[44px] px-4 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold flex items-center gap-2 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Go to Account Recovery" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: logout,
							className: "min-h-[44px] px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-zinc-200 flex items-center gap-2 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign Out" })]
						})]
					})]
				}),
				isSignedIn && isAuthenticated && !isRestricted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl bg-[#120B22] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: safeImageSrc(currentUser.avatar, DEFAULT_AVATAR_URL),
								alt: currentUser.displayName,
								className: "w-12 h-12 rounded-2xl object-cover border border-[#A855F7]/50 shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-bold text-white truncate",
									children: currentUser.displayName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-zinc-400 truncate",
									children: [
										firebaseUser?.email || currentUser.email,
										" • ID: ",
										currentUser.uniqueId
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 text-xs font-mono",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-3 py-1.5 rounded-xl bg-[#1A1033] border border-amber-400/20 text-amber-300",
								children: [(currentUser.coins || 0).toLocaleString(), " Coins"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-3 py-1.5 rounded-xl bg-[#1A1033] border border-cyan-400/20 text-cyan-300",
								children: [(currentUser.diamonds || 0).toLocaleString(), " Diamonds"]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl bg-[#120B22] border border-white/10 p-4 sm:p-5 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "deletion-reason-input",
								className: "block text-xs font-bold uppercase tracking-wider text-zinc-400",
								children: "Reason for Leaving (Optional)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: REASON_PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setReason(preset),
									className: `px-3 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${reason === preset ? "bg-[#7928CA]/30 border-[#A855F7] text-white" : "bg-[#0B0617] border-white/10 text-zinc-300 hover:border-white/25"}`,
									children: preset
								}, preset))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "deletion-reason-input",
								type: "text",
								maxLength: 300,
								value: reason,
								onChange: (e) => setReason(e.target.value),
								placeholder: "Share an optional note for our team...",
								className: "w-full h-11 px-3.5 rounded-xl bg-[#0B0617] border border-white/10 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#A855F7]"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-3xl bg-[#120B22] border border-[#A855F7]/30 p-5 sm:p-6 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-start justify-between gap-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-10 h-10 rounded-2xl bg-[#7928CA]/20 border border-[#A855F7]/40 text-[#D8B4FE] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-base font-bold text-white",
											children: "Temporary Deactivation"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-bold uppercase text-emerald-300",
											children: "No Time Limit • Never Deleted"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed",
										children: [
											"Pause your account safely. Your profile, Coins, Diamonds, VIP level, and content stay intact and will ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-zinc-200",
												children: "never be permanently deleted"
											}),
											". Whenever you sign back in—days, months, or years later—you can reactivate immediately."
										]
									})] })]
								})
							}),
							deactivateError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-200",
								children: deactivateError
							}),
							!confirmDeactivate ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setConfirmDeactivate(true),
								className: "w-full sm:w-auto min-h-[44px] px-5 rounded-xl bg-[#241345] hover:bg-[#311A5E] border border-[#A855F7]/40 text-xs sm:text-sm font-bold text-[#E9D5FF] flex items-center justify-center gap-2 cursor-pointer transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Deactivate Account Temporarily" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#0C0718] border border-[#A855F7]/30 p-4 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-zinc-300",
									children: [
										"Confirm temporary deactivation for ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-white",
											children: firebaseUser?.email
										}),
										"? You will be signed out now and can recover anytime with zero deadline."
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: deactivating,
										onClick: handleDeactivateSubmit,
										className: "min-h-[44px] px-5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#A855F7] text-white text-xs font-bold disabled:opacity-60 cursor-pointer",
										children: deactivating ? "Deactivating..." : "Confirm Temporary Deactivation"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: deactivating,
										onClick: () => setConfirmDeactivate(false),
										className: "min-h-[44px] px-4 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 text-xs font-semibold cursor-pointer",
										children: "Cancel"
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-3xl bg-[#140A19] border border-rose-500/35 p-5 sm:p-6 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-2xl bg-rose-500/15 border border-rose-500/35 text-rose-400 flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-5 h-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-bold text-white",
										children: "Permanent Account Deletion"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2 py-0.5 rounded-md bg-rose-500/15 border border-rose-500/30 text-[10px] font-bold uppercase text-rose-300",
										children: "OTP Required • 15-Day Pending"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed",
									children: [
										"Permanent deletion requires a ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-zinc-200",
											children: "6-digit Email OTP"
										}),
										" sent to",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-200 font-medium",
											children: firebaseUser?.email
										}),
										". Once verified, your account moves into the ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-zinc-200",
											children: "15-day Official Pending Deletion queue"
										}),
										" ",
										"(targeted completion: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-rose-200",
											children: scheduledDatePreview
										}),
										"). Sign back in within those 15 days to cancel deletion and recover your account."
									]
								})] })]
							}),
							otpStatusMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-xs text-emerald-200 flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: otpStatusMsg })]
							}),
							otpErrorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-200 flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-rose-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: otpErrorMsg })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#0D0614] border border-white/10 p-4 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-bold text-white flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailCheck, { className: "w-4 h-4 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Step 1: Verify Email Ownership with 6-Digit OTP" })]
										}), otpVerifiedAt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase",
											children: "Verified"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: sendingOtp || cooldownSec > 0,
											onClick: handleSendOtp,
											className: "min-h-[44px] px-4 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 text-xs font-bold disabled:opacity-50 cursor-pointer transition",
											children: sendingOtp ? "Sending OTP..." : cooldownSec > 0 ? `Resend OTP in ${cooldownSec}s` : challengeToken ? "Resend 6-Digit Email OTP" : "Send 6-Digit OTP to My Email"
										}), maskedEmail && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] text-zinc-400",
											children: ["Target: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-zinc-200",
												children: maskedEmail
											})]
										})]
									}),
									challengeToken && !otpVerifiedAt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-2 border-t border-white/10 space-y-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "deletion-otp-code",
											className: "block text-xs font-semibold text-zinc-300",
											children: "Step 2: Enter the 6-digit OTP sent to your email"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col sm:flex-row gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "deletion-otp-code",
												type: "text",
												inputMode: "numeric",
												maxLength: 6,
												value: otpInput,
												onChange: (e) => setOtpInput(e.target.value.replace(/\D/g, "").slice(0, 6)),
												placeholder: "000000",
												className: "h-11 px-4 rounded-xl bg-[#08040E] border border-rose-500/35 text-center font-mono text-lg tracking-[0.4em] text-white placeholder-zinc-600 focus:outline-none focus:border-[#EC4899] sm:w-48"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: verifyingOtp || otpInput.length !== 6,
												onClick: handleVerifyOtp,
												className: "min-h-[44px] px-5 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#7928CA] text-white text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: verifyingOtp ? "Verifying..." : "Verify OTP Code" })]
											})]
										})]
									}),
									otpVerifiedAt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-3 border-t border-white/10 space-y-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-start gap-2.5 cursor-pointer select-none",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: confirmPermanentChecked,
												onChange: (e) => setConfirmPermanentChecked(e.target.checked),
												className: "mt-0.5 w-4 h-4 accent-rose-500 rounded cursor-pointer"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-zinc-300 leading-relaxed",
												children: [
													"I understand my account will enter the",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-white",
														children: "Official 15-Day Pending Deletion Queue"
													}),
													" and will be permanently deleted after 15 days unless I sign back in to recover it."
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: submittingDeletion || !confirmPermanentChecked,
											onClick: handleConfirmPermanentDeletion,
											className: "w-full sm:w-auto min-h-[44px] px-5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer transition",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: submittingDeletion ? "Submitting Request..." : "Submit Permanent Account Deletion (15-Day Queue)" })]
										})]
									})
								]
							})
						]
					})
				] }) : null,
				!isSignedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl bg-[#120B22] border border-white/10 p-5 sm:p-6 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-bold text-white",
							children: "Sign In to Deactivate or Delete Your Account"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-zinc-400 leading-relaxed",
							children: "Sign in with your Alpha Mate Google or Email account right here on the web or inside Settings in the Android app to trigger Temporary Deactivation or OTP-verified Permanent Deletion immediately."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleGoogleQuickAuth,
								className: "min-h-[44px] px-5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign In with Google" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCurrentScreen("signin"),
								className: "min-h-[44px] px-5 rounded-xl bg-[#1C1136] hover:bg-[#27184B] border border-[#A855F7]/30 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign In with Email & Password" })
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl bg-[#120B22]/90 border border-white/10 p-5 sm:p-6 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-bold text-white",
							children: "How Alpha Mate Account Deletion & Recovery Works"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#0C0718] border border-white/10 p-4 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-bold text-[#D8B4FE] flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1. Temporary Deactivation (Unlimited Time)" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "list-disc pl-4 space-y-1 text-zinc-400 text-xs leading-relaxed",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Your account access is paused immediately and you are signed out." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Your account, Coins, Diamonds, VIP level, and profile are never deleted." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Log back in at any time (no time limit) to reactivate instantly." })
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#0C0718] border border-white/10 p-4 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-bold text-rose-300 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "2. Permanent Deletion (OTP + 15-Day Pending)" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "list-disc pl-4 space-y-1 text-zinc-400 text-xs leading-relaxed",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Requires verifying a 6-digit OTP sent to your registered email address." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Account enters our Official 15-Day Pending Deletion queue upon OTP verification." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Sign back in within 15 days to cancel and restore everything; after 15 days, data & login credentials are permanently deleted." })
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[#0C0718] border border-white/10 p-4 text-xs text-zinc-400 leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-zinc-200",
								children: "Data Deleted vs. Retained:"
							}), " Permanent deletion removes your Firebase Authentication login, user profile, Coins/Diamonds balances, and presence records. Records required for fraud prevention, chargebacks, or legal compliance may be retained briefly per applicable law."] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "mailto:support@alphamate.app?subject=Alpha%20Mate%20Account%20Deletion%20Request",
								className: "min-h-[40px] px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-[#D8B4FE] flex items-center justify-center gap-1.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "support@alphamate.app" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5" })]
							})]
						})
					]
				})
			]
		})]
	});
};
export { DeleteAccountScreen };
