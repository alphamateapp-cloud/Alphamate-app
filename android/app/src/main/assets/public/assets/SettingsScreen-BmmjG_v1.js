import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { Gt as WITHDRAWAL_METHOD_LABELS, Jt as maskAccountNumber, _ as useApp, dn as getKycStatusMeta, g as useTheme, jn as isCurrentAuthUserSuperAdmin, n as APP_VERSION } from "./index-CVvnlJa1.js";
import { A as Sun, Bt as Lock, G as Shield, Hn as CircleQuestionMark, Ht as LoaderCircle, J as ShieldAlert, Jn as ChevronRight, K as ShieldCheck, Mn as CreditCard, Qt as Image, Rt as LogOut, Tt as Moon, Xt as Info, Yt as KeyRound, Zn as Check, an as Globe, c as Wallet, en as History, gn as FileText, h as UserX, jn as Crown, lt as Receipt, m as User, or as Bell, p as Users, pt as Plus, r as X, ut as Radio, vr as ArrowLeft, w as Trash2 } from "./vendor-icons-B3JCwiKM.js";
import { _ as db, d as auth, pt as sendPasswordReset } from "./firebase-DlDK1w4m.js";
import { Dt as doc, yt as setDoc } from "./vendor-firebase-UUq_qwwi.js";
// src/screens/SettingsScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var DEFAULT_PRIVACY = {
	whoCanMessage: "everyone",
	showOnlineStatus: true,
	showProfileVisitors: true,
	allowLiveInvites: true,
	allowGiftNotifications: true
};
var LANGUAGES = [
	{
		code: "en",
		label: "English",
		native: "English"
	},
	{
		code: "ur",
		label: "Urdu",
		native: "اردو"
	},
	{
		code: "ar",
		label: "Arabic",
		native: "العربية"
	},
	{
		code: "hi",
		label: "Hindi",
		native: "हिन्दी"
	},
	{
		code: "tr",
		label: "Turkish",
		native: "Türkçe"
	}
];
var QUALITY_OPTIONS = [
	{
		id: "auto",
		label: "Auto (Recommended)",
		detail: "Adapts dynamically to your network speed"
	},
	{
		id: "high",
		label: "High (720p HD)",
		detail: "Best video clarity for strong Wi-Fi / 5G"
	},
	{
		id: "medium",
		label: "Medium (480p)",
		detail: "Balanced quality and mobile data usage"
	},
	{
		id: "low",
		label: "Data Saver (360p)",
		detail: "Smooth playback on slower connections"
	}
];
var SettingsRow = ({ icon, iconBg = "bg-white/[0.06] text-zinc-200", label, value, valueClassName = "text-zinc-400", statusDotClass, onClick, rightElement, danger = false, isLast = false }) => {
	const interactive = Boolean(onClick);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(interactive ? "button" : "div", {
		type: interactive ? "button" : void 0,
		onClick,
		className: `w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors ${interactive ? "hover:bg-white/[0.04] active:bg-white/[0.07] cursor-pointer" : ""} ${!isLast ? "border-b border-white/[0.06]" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3.5 min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${danger ? "bg-rose-500/15 text-rose-400" : iconBg}`,
				children: icon
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `text-[14px] font-medium truncate ${danger ? "text-rose-400" : "text-zinc-900 dark:text-zinc-100"}`,
				children: label
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 shrink-0",
			children: [
				value && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: `text-xs font-medium flex items-center gap-1.5 ${valueClassName}`,
					children: [statusDotClass && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-1.5 h-1.5 rounded-full ${statusDotClass}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate max-w-[130px]",
						children: value
					})]
				}),
				rightElement,
				interactive && !rightElement && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-500 shrink-0" })
			]
		})]
	});
};
var SectionHeader = ({ title }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "px-4 pt-5 pb-2",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400",
		children: title
	})
});
var SettingsScreen = () => {
	const { navigateBack, setCurrentScreen, currentUser, updateUserProfile, coins, diamonds, userKyc, myWithdrawals, openWalletSection, logoutFirebase, notificationPreferences, setShowPushSettingsModal, savedAccounts, setShowAccountSwitcherModal, saveUserPaymentMethods, updateUserPrivacySettings, updateStreamQualityPreference, updateAppLanguage, unblockUserById, realUsers } = useApp();
	const { theme, toggleTheme, customAppBackground, setCustomAppBackground } = useTheme();
	const [activeModal, setActiveModal] = (0, import_react.useState)(null);
	const [toastMsg, setToastMsg] = (0, import_react.useState)(null);
	const bgFileInputRef = (0, import_react.useRef)(null);
	const [editDisplayName, setEditDisplayName] = (0, import_react.useState)(currentUser.displayName || "");
	const [editBio, setEditBio] = (0, import_react.useState)(currentUser.bio || "");
	const [editCountry, setEditCountry] = (0, import_react.useState)(currentUser.country || "Pakistan");
	const [savingProfile, setSavingProfile] = (0, import_react.useState)(false);
	const [sendingReset, setSendingReset] = (0, import_react.useState)(false);
	const [pmMethod, setPmMethod] = (0, import_react.useState)("jazzcash");
	const [pmTitle, setPmTitle] = (0, import_react.useState)("");
	const [pmNumber, setPmNumber] = (0, import_react.useState)("");
	const [pmBankName, setPmBankName] = (0, import_react.useState)("");
	const [savingPm, setSavingPm] = (0, import_react.useState)(false);
	const currentPrivacy = {
		...DEFAULT_PRIVACY,
		...currentUser.privacySettings || {}
	};
	const [supportSubject, setSupportSubject] = (0, import_react.useState)("");
	const [supportCategory, setSupportCategory] = (0, import_react.useState)("Account & KYC");
	const [supportMessage, setSupportMessage] = (0, import_react.useState)("");
	const [submittingTicket, setSubmittingTicket] = (0, import_react.useState)(false);
	const canAccessSuperAdmin = isCurrentAuthUserSuperAdmin(currentUser.email);
	const effectiveKycStatus = userKyc?.status || currentUser.kycStatus || "not_verified";
	const kycMeta = getKycStatusMeta(effectiveKycStatus);
	const savedPaymentMethods = currentUser.savedPaymentMethods || [];
	const blockedIds = currentUser.blockedUserIds || [];
	const pendingWithdrawalsCount = myWithdrawals.filter((w) => w.status === "pending" || w.status === "approved" || w.status === "processing").length;
	const currentQuality = currentUser.streamQualityPreference || "auto";
	const currentLanguage = LANGUAGES.find((l) => l.code === (currentUser.appLanguage || "en"))?.label || "English";
	const showToast = (msg) => {
		setToastMsg(msg);
		window.setTimeout(() => setToastMsg(null), 2800);
	};
	const openEditProfile = () => {
		setEditDisplayName(currentUser.displayName || "");
		setEditBio(currentUser.bio || "");
		setEditCountry(currentUser.country || "Pakistan");
		setActiveModal("edit_profile");
	};
	const handleSaveProfile = async (e) => {
		e.preventDefault();
		const cleanName = editDisplayName.trim();
		if (cleanName.length < 2) {
			showToast("Display name must be at least 2 characters.");
			return;
		}
		setSavingProfile(true);
		try {
			updateUserProfile({
				displayName: cleanName,
				bio: editBio.trim().slice(0, 200),
				country: editCountry.trim().slice(0, 60)
			});
			setActiveModal(null);
			showToast("Profile updated successfully.");
		} finally {
			setSavingProfile(false);
		}
	};
	const handleSendPasswordReset = async () => {
		const email = auth.currentUser?.email || currentUser.email;
		if (!email) {
			showToast("No email address is linked to this account.");
			return;
		}
		setSendingReset(true);
		try {
			await sendPasswordReset(email);
			showToast(`Password reset link sent to ${email}`);
		} catch (err) {
			showToast(err?.message || "Unable to send password reset email right now.");
		} finally {
			setSendingReset(false);
		}
	};
	const handleBackgroundFileSelect = (e) => {
		const file = e.target.files?.[0];
		if (!file || !file.type.startsWith("image/")) {
			showToast("Please choose a valid image file.");
			return;
		}
		const reader = new FileReader();
		reader.onload = () => {
			const dataUrl = String(reader.result || "");
			if (dataUrl) {
				setCustomAppBackground(dataUrl);
				setActiveModal(null);
				showToast("Custom app background updated.");
			}
		};
		reader.readAsDataURL(file);
		e.target.value = "";
	};
	const handleAddPaymentMethod = async (e) => {
		e.preventDefault();
		const title = pmTitle.trim();
		const num = pmNumber.trim().replace(/\s+/g, "");
		const bank = pmBankName.trim();
		if (title.length < 2 || num.length < 8) {
			showToast("Please enter a valid account title and account number.");
			return;
		}
		if (pmMethod === "bank_transfer" && bank.length < 2) {
			showToast("Please enter your bank name.");
			return;
		}
		setSavingPm(true);
		try {
			const nextMethod = {
				id: `pm_${Date.now()}`,
				method: pmMethod,
				label: pmMethod === "bank_transfer" ? `${bank} (${maskAccountNumber(num)})` : `${WITHDRAWAL_METHOD_LABELS[pmMethod]} (${maskAccountNumber(num)})`,
				accountTitle: title,
				accountNumber: num,
				maskedAccountNumber: maskAccountNumber(num),
				bankName: pmMethod === "bank_transfer" ? bank : void 0,
				isDefault: savedPaymentMethods.length === 0,
				createdAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			await saveUserPaymentMethods([nextMethod, ...savedPaymentMethods]);
			setPmTitle("");
			setPmNumber("");
			setPmBankName("");
			showToast("Payment method saved.");
		} finally {
			setSavingPm(false);
		}
	};
	const handleDeletePaymentMethod = async (id) => {
		const next = savedPaymentMethods.filter((m) => m.id !== id);
		await saveUserPaymentMethods(next);
		showToast("Payment method removed.");
	};
	const handleSetDefaultPaymentMethod = async (id) => {
		const next = savedPaymentMethods.map((m) => ({
			...m,
			isDefault: m.id === id
		}));
		await saveUserPaymentMethods(next);
		showToast("Default payment method updated.");
	};
	const handleSubmitSupportTicket = async (e) => {
		e.preventDefault();
		if (supportSubject.trim().length < 3 || supportMessage.trim().length < 10) {
			showToast("Please provide a subject and at least 10 characters of detail.");
			return;
		}
		const uid = auth.currentUser?.uid || currentUser.id;
		if (!uid) return;
		setSubmittingTicket(true);
		try {
			const ticketId = `ticket_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
			await setDoc(doc(db, "support_tickets", ticketId), {
				id: ticketId,
				userId: uid,
				uid,
				username: currentUser.username || "",
				displayName: currentUser.displayName || "",
				email: currentUser.email || auth.currentUser?.email || "",
				category: supportCategory,
				subject: supportSubject.trim(),
				message: supportMessage.trim(),
				status: "open",
				createdAt: (/* @__PURE__ */ new Date()).toISOString(),
				createdAtMs: Date.now()
			});
			setSupportSubject("");
			setSupportMessage("");
			setActiveModal(null);
			showToast("Support request submitted. Our team will respond shortly.");
		} catch (err) {
			showToast(err?.message || "Unable to submit support request right now.");
		} finally {
			setSubmittingTicket(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full h-full min-h-0 flex flex-col bg-[#F5F3FA] dark:bg-[#09070F] text-zinc-900 dark:text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "shrink-0 sticky top-0 z-20 bg-[#F5F3FA]/95 dark:bg-[#09070F]/95 backdrop-blur-md border-b border-black/[0.06] dark:border-white/[0.07] px-3 h-14 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: navigateBack,
						"aria-label": "Go back",
						className: "w-10 h-10 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/[0.07] transition-colors cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-[17px] font-bold tracking-tight",
						children: "Settings"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[11px] font-mono text-zinc-500 pr-2",
					children: ["ID: ", currentUser.uniqueId]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 overflow-y-auto overscroll-contain pb-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: openEditProfile,
						className: "w-full px-4 py-3.5 flex items-center justify-between gap-3 bg-white dark:bg-[#120D22] border-b border-black/[0.06] dark:border-white/[0.06] hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition-colors cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: currentUser.avatar,
								alt: currentUser.displayName,
								className: "w-12 h-12 rounded-full object-cover border border-white/15 shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[15px] font-bold truncate",
										children: currentUser.displayName
									}), effectiveKycStatus === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-sky-400 shrink-0" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-zinc-500 dark:text-zinc-400 truncate",
									children: [
										"@",
										currentUser.username,
										" · ",
										currentUser.email || "Alpha Mate Account"
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-500 shrink-0" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Account" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white dark:bg-[#120D22] border-y border-black/[0.06] dark:border-white/[0.06]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-4 h-4" }),
								iconBg: "bg-violet-500/15 text-violet-400",
								label: "Edit Profile",
								onClick: openEditProfile
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4" }),
								iconBg: "bg-sky-500/15 text-sky-400",
								label: "Account Security & 2FA",
								value: currentUser.emailVerified ? "Protected" : "Action needed",
								valueClassName: currentUser.emailVerified ? "text-emerald-400" : "text-amber-400",
								onClick: () => setActiveModal("account_security")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }),
								iconBg: effectiveKycStatus === "approved" ? "bg-emerald-500/15 text-emerald-400" : effectiveKycStatus === "pending" ? "bg-amber-500/15 text-amber-400" : effectiveKycStatus === "rejected" ? "bg-rose-500/15 text-rose-400" : "bg-zinc-500/15 text-zinc-300",
								label: "KYC Verification",
								value: kycMeta.shortLabel,
								valueClassName: kycMeta.colorClass,
								statusDotClass: kycMeta.dotClass,
								onClick: () => setCurrentScreen("kyc_verification")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4" }),
								iconBg: "bg-fuchsia-500/15 text-fuchsia-400",
								label: "Multi-Account Management",
								value: `${Math.max(1, savedAccounts.length)} saved`,
								onClick: () => setShowAccountSwitcherModal(true),
								isLast: true
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Preferences" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white dark:bg-[#120D22] border-y border-black/[0.06] dark:border-white/[0.06]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4" }),
								iconBg: "bg-amber-500/15 text-amber-400",
								label: "Push Notifications",
								value: notificationPreferences.enabled ? "On" : "Paused",
								valueClassName: notificationPreferences.enabled ? "text-emerald-400" : "text-zinc-400",
								onClick: () => setShowPushSettingsModal(true)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-4 h-4" }),
								iconBg: "bg-pink-500/15 text-pink-400",
								label: "Live Broadcast Quality",
								value: currentQuality.toUpperCase(),
								onClick: () => setActiveModal("broadcast_quality")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4" }),
								iconBg: "bg-indigo-500/15 text-indigo-400",
								label: "Theme Mode",
								value: theme === "dark" ? "Dark" : "Light",
								onClick: toggleTheme,
								rightElement: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `w-10 h-6 rounded-full p-0.5 transition-colors flex items-center ${theme === "dark" ? "bg-violet-600 justify-end" : "bg-zinc-400 justify-start"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-5 h-5 rounded-full bg-white shadow-sm" })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-4 h-4" }),
								iconBg: "bg-teal-500/15 text-teal-400",
								label: "Custom App Background",
								value: customAppBackground ? "Custom" : "Default",
								onClick: () => setActiveModal("custom_background")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-4 h-4" }),
								iconBg: "bg-blue-500/15 text-blue-400",
								label: "Language",
								value: currentLanguage,
								onClick: () => setActiveModal("language"),
								isLast: true
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Finance & Wallet" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white dark:bg-[#120D22] border-y border-black/[0.06] dark:border-white/[0.06]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-4 h-4" }),
								iconBg: "bg-emerald-500/15 text-emerald-400",
								label: "Wallet",
								value: `${coins.toLocaleString()} Coins · ${diamonds.toLocaleString()} 💎`,
								onClick: () => openWalletSection("gifting")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4" }),
								iconBg: "bg-cyan-500/15 text-cyan-400",
								label: "Payment Methods",
								value: savedPaymentMethods.length > 0 ? `${savedPaymentMethods.length} linked` : "Add method",
								onClick: () => setActiveModal("payment_methods")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "w-4 h-4" }),
								iconBg: "bg-purple-500/15 text-purple-400",
								label: "Withdrawals & History",
								value: pendingWithdrawalsCount > 0 ? `${pendingWithdrawalsCount} active` : `${myWithdrawals.length} records`,
								valueClassName: pendingWithdrawalsCount > 0 ? "text-amber-400" : "text-zinc-400",
								onClick: () => setCurrentScreen("withdrawal")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "w-4 h-4" }),
								iconBg: "bg-violet-500/15 text-violet-400",
								label: "Transaction History",
								onClick: () => openWalletSection("history"),
								isLast: true
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Privacy & Safety" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white dark:bg-[#120D22] border-y border-black/[0.06] dark:border-white/[0.06]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-4 h-4" }),
								iconBg: "bg-rose-500/15 text-rose-400",
								label: "Blocked Users",
								value: blockedIds.length > 0 ? `${blockedIds.length}` : "None",
								onClick: () => setActiveModal("blocked_users")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4" }),
								iconBg: "bg-indigo-500/15 text-indigo-400",
								label: "Privacy Settings",
								onClick: () => setActiveModal("privacy_settings")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-4 h-4" }),
								iconBg: "bg-emerald-500/15 text-emerald-400",
								label: "Security Settings",
								onClick: () => setActiveModal("security_settings"),
								isLast: true
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Support & Information" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white dark:bg-[#120D22] border-y border-black/[0.06] dark:border-white/[0.06]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "w-4 h-4" }),
								iconBg: "bg-sky-500/15 text-sky-400",
								label: "Help & Support",
								onClick: () => setActiveModal("help_support")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4" }),
								iconBg: "bg-violet-500/15 text-violet-400",
								label: "About Alpha Mate",
								onClick: () => setActiveModal("about")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-4 h-4" }),
								iconBg: "bg-zinc-500/15 text-zinc-300",
								label: "Terms & Conditions",
								onClick: () => setCurrentScreen("terms_conditions")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4" }),
								iconBg: "bg-zinc-500/15 text-zinc-300",
								label: "Privacy Policy",
								onClick: () => setCurrentScreen("privacy_policy")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4" }),
								iconBg: "bg-zinc-500/15 text-zinc-400",
								label: "App Version",
								value: `v${APP_VERSION}`,
								isLast: true
							})
						]
					}),
					canAccessSuperAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Administration" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-white dark:bg-[#120D22] border-y border-black/[0.06] dark:border-white/[0.06]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-4 h-4" }),
							iconBg: "bg-amber-500/15 text-amber-400",
							label: "Super Admin Console",
							value: "KYC & Withdrawals",
							valueClassName: "text-amber-400",
							onClick: () => setCurrentScreen("super_admin"),
							isLast: true
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Account Actions" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white dark:bg-[#120D22] border-y border-black/[0.06] dark:border-white/[0.06]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" }),
							label: "Delete or Deactivate Account",
							danger: true,
							onClick: () => setCurrentScreen("delete_account")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4" }),
							label: "Log Out",
							danger: true,
							onClick: () => setActiveModal("logout_confirm"),
							isLast: true
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: bgFileInputRef,
				type: "file",
				accept: "image/*",
				onChange: handleBackgroundFileSelect,
				className: "hidden"
			}),
			toastMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed bottom-6 inset-x-4 z-[80] flex justify-center pointer-events-none",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-4 py-2.5 rounded-xl bg-[#1E1436] border border-violet-400/30 text-white text-xs font-medium shadow-xl",
					children: toastMsg
				})
			}),
			activeModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4",
				onClick: () => setActiveModal(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-md max-h-[85dvh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-[#120D22] border border-white/10 text-white shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sticky top-0 z-10 px-5 py-4 bg-[#120D22] border-b border-white/[0.08] flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-bold tracking-tight",
							children: [
								activeModal === "edit_profile" && "Edit Profile",
								activeModal === "account_security" && "Account Security & 2FA",
								activeModal === "broadcast_quality" && "Live Broadcast Quality",
								activeModal === "custom_background" && "Custom App Background",
								activeModal === "language" && "App Language",
								activeModal === "payment_methods" && "Payment Methods",
								activeModal === "blocked_users" && "Blocked Users",
								activeModal === "privacy_settings" && "Privacy Settings",
								activeModal === "security_settings" && "Security Settings",
								activeModal === "help_support" && "Help & Support",
								activeModal === "about" && "About Alpha Mate",
								activeModal === "logout_confirm" && "Log Out"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setActiveModal(null),
							className: "w-8 h-8 rounded-full bg-white/[0.07] hover:bg-white/[0.12] flex items-center justify-center cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5",
						children: [
							activeModal === "edit_profile" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSaveProfile,
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-medium text-zinc-400",
											children: "Display Name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: editDisplayName,
											onChange: (e) => setEditDisplayName(e.target.value),
											maxLength: 40,
											required: true,
											className: "w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-medium text-zinc-400",
											children: "Bio"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											value: editBio,
											onChange: (e) => setEditBio(e.target.value),
											rows: 3,
											maxLength: 200,
											className: "w-full p-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none resize-none"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-medium text-zinc-400",
											children: "Country"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: editCountry,
											onChange: (e) => setEditCountry(e.target.value),
											maxLength: 60,
											className: "w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: savingProfile,
										className: "w-full h-11 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-sm font-semibold cursor-pointer disabled:opacity-60",
										children: savingProfile ? "Saving..." : "Save Changes"
									})
								]
							}),
							activeModal === "account_security" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-white/[0.04] border border-white/[0.08] divide-y divide-white/[0.06] text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3.5 flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-zinc-400",
												children: "Email Address"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium text-white truncate max-w-[200px]",
												children: currentUser.email || "Not set"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3.5 flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-zinc-400",
												children: "Email OTP / Verification"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: currentUser.emailVerified ? "text-emerald-400 font-semibold" : "text-amber-400 font-semibold",
												children: currentUser.emailVerified ? "Verified" : "Pending"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3.5 flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-zinc-400",
												children: "Sign-In Method"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "capitalize text-white font-medium",
												children: currentUser.authProvider || "Email"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3.5 flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-zinc-400",
												children: "KYC Identity Status"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `font-semibold ${kycMeta.colorClass}`,
												children: kycMeta.label
											})]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleSendPasswordReset,
									disabled: sendingReset,
									className: "w-full h-11 rounded-xl bg-white/[0.08] hover:bg-white/[0.12] border border-white/10 text-sm font-semibold text-white cursor-pointer disabled:opacity-50",
									children: sendingReset ? "Sending Reset Link..." : "Send Password Reset Email"
								})]
							}),
							activeModal === "broadcast_quality" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: QUALITY_OPTIONS.map((opt) => {
									const active = currentQuality === opt.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: async () => {
											await updateStreamQualityPreference(opt.id);
											setActiveModal(null);
											showToast(`Broadcast quality set to ${opt.label}`);
										},
										className: `w-full p-3.5 rounded-xl border flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${active ? "bg-violet-500/15 border-violet-400/40" : "bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.06]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-semibold text-white",
											children: opt.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-zinc-400 mt-0.5",
											children: opt.detail
										})] }), active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-violet-300 shrink-0" })]
									}, opt.id);
								})
							}),
							activeModal === "custom_background" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-zinc-400 leading-relaxed",
										children: "Choose a personal photo from your device gallery to personalize your app backdrop."
									}),
									customAppBackground && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-xl overflow-hidden border border-white/10 h-32",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: customAppBackground,
											alt: "Custom backdrop preview",
											className: "w-full h-full object-cover"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => bgFileInputRef.current?.click(),
											className: "w-full h-11 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-sm font-semibold cursor-pointer",
											children: "Choose Photo from Gallery"
										}), customAppBackground && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setCustomAppBackground(null);
												setActiveModal(null);
												showToast("Default app background restored.");
											},
											className: "w-full h-11 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] text-sm font-medium text-zinc-200 cursor-pointer",
											children: "Reset to Default Background"
										})]
									})
								]
							}),
							activeModal === "language" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: LANGUAGES.map((lang) => {
									const active = (currentUser.appLanguage || "en") === lang.code;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: async () => {
											await updateAppLanguage(lang.code);
											setActiveModal(null);
											showToast(`Language updated to ${lang.label}`);
										},
										className: `w-full px-4 py-3 rounded-xl border flex items-center justify-between text-left cursor-pointer ${active ? "bg-violet-500/15 border-violet-400/40" : "bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.06]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-semibold",
											children: lang.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-zinc-400",
											children: lang.native
										})] }), active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-violet-300" })]
									}, lang.code);
								})
							}),
							activeModal === "payment_methods" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-5",
								children: [savedPaymentMethods.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-zinc-400 uppercase tracking-wider",
										children: "Saved Accounts"
									}), savedPaymentMethods.map((pm) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-semibold text-white truncate",
												children: [
													WITHDRAWAL_METHOD_LABELS[pm.method],
													pm.bankName ? ` · ${pm.bankName}` : "",
													pm.isDefault ? " (Default)" : ""
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-zinc-400 truncate",
												children: [
													pm.accountTitle,
													" · ",
													pm.maskedAccountNumber
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [!pm.isDefault && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleSetDefaultPaymentMethod(pm.id),
												className: "px-2.5 py-1 rounded-lg bg-white/[0.08] hover:bg-white/[0.15] text-[11px] font-medium cursor-pointer",
												children: "Default"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleDeletePaymentMethod(pm.id),
												"aria-label": "Remove payment method",
												className: "p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/15 cursor-pointer",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
											})]
										})]
									}, pm.id))]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleAddPaymentMethod,
									className: "space-y-3 pt-2 border-t border-white/[0.08]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-semibold text-zinc-300 flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), " Add Withdrawal Account"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-3 gap-2",
											children: [
												"jazzcash",
												"easypaisa",
												"bank_transfer"
											].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setPmMethod(m),
												className: `h-9 rounded-lg text-xs font-semibold border cursor-pointer ${pmMethod === m ? "bg-violet-600/25 border-violet-400 text-white" : "bg-white/[0.03] border-white/10 text-zinc-400"}`,
												children: WITHDRAWAL_METHOD_LABELS[m]
											}, m))
										}),
										pmMethod === "bank_transfer" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: pmBankName,
											onChange: (e) => setPmBankName(e.target.value),
											placeholder: "Bank Name (e.g., Meezan Bank, HBL)",
											required: true,
											className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:border-violet-400 focus:outline-none"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: pmTitle,
											onChange: (e) => setPmTitle(e.target.value),
											placeholder: "Account Holder Full Name",
											required: true,
											className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:border-violet-400 focus:outline-none"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: pmNumber,
											onChange: (e) => setPmNumber(e.target.value),
											placeholder: pmMethod === "bank_transfer" ? "Bank Account Number or IBAN" : "Mobile Account Number (03XX-XXXXXXX)",
											required: true,
											className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:border-violet-400 focus:outline-none"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											disabled: savingPm,
											className: "w-full h-10 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-semibold cursor-pointer disabled:opacity-60",
											children: savingPm ? "Saving..." : "Save Payment Method"
										})
									]
								})]
							}),
							activeModal === "blocked_users" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: blockedIds.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-400 py-6 text-center",
									children: "You have not blocked any users."
								}) : blockedIds.map((uid) => {
									const matched = realUsers.find((u) => u.id === uid);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-medium truncate",
												children: matched?.displayName || uid
											}), matched?.username && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-zinc-400",
												children: ["@", matched.username]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: async () => {
												await unblockUserById(uid);
												showToast("User unblocked.");
											},
											className: "px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold cursor-pointer",
											children: "Unblock"
										})]
									}, uid);
								})
							}),
							activeModal === "privacy_settings" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium text-zinc-400",
										children: "Who can message me"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-3 gap-2",
										children: [
											"everyone",
											"followers",
											"none"
										].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => updateUserPrivacySettings({
												...currentPrivacy,
												whoCanMessage: opt
											}),
											className: `h-9 rounded-lg text-xs font-semibold capitalize border cursor-pointer ${currentPrivacy.whoCanMessage === opt ? "bg-violet-600/25 border-violet-400 text-white" : "bg-white/[0.03] border-white/10 text-zinc-400"}`,
											children: opt
										}, opt))
									})]
								}), [
									["showOnlineStatus", "Show Online Activity Status"],
									["showProfileVisitors", "Allow Profile Visitor Counter"],
									["allowLiveInvites", "Allow Live & PK Guest Invites"]
								].map(([key, label]) => {
									const enabled = Boolean(currentPrivacy[key]);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => updateUserPrivacySettings({
											...currentPrivacy,
											[key]: !enabled
										}),
										className: "w-full py-2.5 flex items-center justify-between gap-3 border-t border-white/[0.06] cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm text-zinc-200",
											children: label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `w-10 h-6 rounded-full p-0.5 flex items-center transition-colors ${enabled ? "bg-violet-600 justify-end" : "bg-zinc-700 justify-start"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-5 h-5 rounded-full bg-white" })
										})]
									}, key);
								})]
							}),
							activeModal === "security_settings" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold text-white",
											children: "KYC Identity Protection"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-zinc-400 leading-relaxed",
											children: "Withdrawals and Official Verified Badges are strictly protected by Super Admin KYC verification."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setActiveModal(null);
											setCurrentScreen("kyc_verification");
										},
										className: "w-full h-11 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] text-sm font-semibold text-white cursor-pointer",
										children: [
											"Open KYC Verification (",
											kycMeta.shortLabel,
											")"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleSendPasswordReset,
										disabled: sendingReset,
										className: "w-full h-11 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] text-sm font-semibold text-white cursor-pointer",
										children: sendingReset ? "Sending Reset Email..." : "Reset Account Password"
									})
								]
							}),
							activeModal === "help_support" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSubmitSupportTicket,
								className: "space-y-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-medium text-zinc-400",
											children: "Category"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: supportCategory,
											onChange: (e) => setSupportCategory(e.target.value),
											className: "w-full h-10 px-3 rounded-xl bg-[#1C1433] border border-white/10 text-xs text-white focus:border-violet-400 focus:outline-none",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "Account & KYC",
													children: "Account & KYC Verification"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "Withdrawals & Wallet",
													children: "Withdrawals & Wallet"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "Live & Party",
													children: "Live Streaming & Party Rooms"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "Safety & Report",
													children: "Safety & Abuse Report"
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-medium text-zinc-400",
											children: "Subject"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: supportSubject,
											onChange: (e) => setSupportSubject(e.target.value),
											placeholder: "Brief summary of your issue",
											required: true,
											className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:border-violet-400 focus:outline-none"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-medium text-zinc-400",
											children: "Details"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											value: supportMessage,
											onChange: (e) => setSupportMessage(e.target.value),
											rows: 4,
											placeholder: "Describe your request clearly so our support team can assist you quickly.",
											required: true,
											className: "w-full p-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:border-violet-400 focus:outline-none resize-none"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										disabled: submittingTicket,
										className: "w-full h-11 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60",
										children: [submittingTicket && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: submittingTicket ? "Submitting..." : "Submit Support Request" })]
									})
								]
							}),
							activeModal === "about" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3 text-xs text-zinc-300 leading-relaxed",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-bold text-white",
										children: "Alpha Mate Live"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Alpha Mate is a real-time social live streaming, voice party, PK battle, and creator community platform built for authentic interaction and transparent creator earnings." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-2 border-t border-white/[0.08] flex items-center justify-between text-zinc-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Application Version" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono text-white",
											children: ["v", "1.5.4"]
										})]
									})
								]
							}),
							activeModal === "logout_confirm" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-zinc-300",
									children: [
										"Are you sure you want to log out of",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-semibold text-white",
											children: ["@", currentUser.username]
										}),
										"?"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setActiveModal(null),
										className: "h-11 rounded-xl bg-white/[0.08] hover:bg-white/[0.12] text-sm font-semibold text-white cursor-pointer",
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: async () => {
											setActiveModal(null);
											await logoutFirebase();
										},
										className: "h-11 rounded-xl bg-rose-600 hover:bg-rose-500 text-sm font-semibold text-white cursor-pointer",
										children: "Log Out"
									})]
								})]
							})
						]
					})]
				})
			})
		]
	});
};
export { SettingsScreen };
