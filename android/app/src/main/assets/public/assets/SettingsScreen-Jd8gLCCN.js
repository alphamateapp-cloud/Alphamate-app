import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { C as Trash2, Dn as CreditCard, F as Smartphone, G as ShieldCheck, Jt as Image$1, Kn as Check, Kt as Info, Ln as CircleQuestionMark, Pt as LogOut, Un as ChevronRight, W as Shield, _r as require_react, bn as Download, en as HardDrive, f as Users, fn as FileText, fr as ArrowLeft, k as Sun, kn as Copy, lt as Plus, m as UserX, n as X, nt as RotateCcw, ot as Radio, p as User, tn as Globe, tr as Bell, vt as Package, xt as Moon, zn as CircleCheck } from "./vendor-icons-CXYAPVy5.js";
import { I as PWAInstallButton, J as SUPPORTED_LANGUAGES, K as useTheme, L as usePWAInstall, R as AlphaMateLogo, W as PullToRefresh, Y as useTranslation, _ as copyToClipboard, q as getLanguageOption, z as ThemeToggle } from "./index-CLDV9ejT.js";
import { Ht as DEFAULT_AVATAR_URL, Kt as safeImageSrc, P as clearProfileSnippetCache, n as useApp, wt as isAuthorizedSuperAdminEmail } from "./AppContext-NqganFqC.js";
import { r as require_jsx_runtime } from "./vendor-motion-CJEgEZs5.js";
import { l as auth } from "./firebase-Brnq1lIQ.js";
// src/components/modals/AndroidSetupModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var AndroidSetupModal = ({ isOpen, onClose }) => {
	const [copiedKey, setCopiedKey] = (0, import_react.useState)(null);
	const { isInstallable, isInstalled, install } = usePWAInstall();
	if (!isOpen) return null;
	const handleCopy = async (key, text) => {
		await copyToClipboard(text);
		setCopiedKey(key);
		setTimeout(() => setCopiedKey(null), 2e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-xl rounded-t-3xl sm:rounded-3xl bg-[#110822] border border-[#A855F7]/40 shadow-2xl max-h-[90vh] flex flex-col overflow-hidden text-white",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative p-5 pb-4 bg-gradient-to-r from-[#1E0B38] via-[#140626] to-[#0D031A] border-b border-[#A855F7]/25 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-400 via-teal-500 to-emerald-600 p-0.5 shadow-lg shadow-emerald-500/20 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full h-full rounded-[14px] bg-[#0E1A1A] flex items-center justify-center text-emerald-400",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-6 h-6" })
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-black text-white",
								children: "Android Environment Hub"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-black border border-emerald-500/30",
								children: "APK & AAB READY"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-400 mt-0.5",
							children: "Capacitor Native Android Project • com.alphamate.liveparty"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto p-4 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 rounded-2xl bg-[#180D2E] border border-white/10 space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 text-xs font-bold text-emerald-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Native Android Engine" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-300 font-mono",
										children: "Capacitor 8 + Gradle 8"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-zinc-400",
										children: "Configured in /android with full Java/Kotlin wrapper"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 rounded-2xl bg-[#180D2E] border border-white/10 space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 text-xs font-bold text-purple-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "w-4 h-4 text-purple-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Output Formats" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-300 font-mono",
										children: ".apk & .aab bundles"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-zinc-400",
										children: "Google Play Store & direct sideload compliant"
									})
								]
							})]
						}),
						isInstallable && !isInstalled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-9 h-9 rounded-xl bg-emerald-500/30 text-emerald-300 flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-5 h-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-xs font-black text-white",
										children: "Direct Install on This Android Device"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-zinc-300",
										children: "Install Alpha Mate app directly to your home screen"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: install,
								className: "px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs cursor-pointer shadow-md active:scale-95 transition-all",
								children: "Install Now"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-base",
											children: "📦"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-xs font-black uppercase text-white tracking-wider",
											children: "1. Generate Android APK (.apk)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-zinc-400",
											children: "Direct installation file to test on any Android phone or tablet"
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9.5px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono font-bold",
										children: "Debug & Release"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 rounded-xl bg-[#0B0615] border border-white/10 font-mono text-xs flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-amber-300 select-all truncate",
											children: "npm run android:apk (Debug)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => handleCopy("apk", "npm run android:apk"),
											className: "px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-zinc-300 hover:text-white flex items-center gap-1 cursor-pointer shrink-0",
											children: [copiedKey === "apk" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedKey === "apk" ? "Copied" : "Copy" })]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 rounded-xl bg-[#0B0615] border border-white/10 font-mono text-xs flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-amber-300 select-all truncate",
											children: "npm run android:release-apk (Release)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => handleCopy("release-apk", "npm run android:release-apk"),
											className: "px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-zinc-300 hover:text-white flex items-center gap-1 cursor-pointer shrink-0",
											children: [copiedKey === "release-apk" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedKey === "release-apk" ? "Copied" : "Copy" })]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[11px] text-zinc-400 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["📍 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Output Locations:" })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
											className: "text-[10px] text-purple-300 bg-white/5 px-2 py-1 rounded block select-all",
											children: "Debug: android/app/build/outputs/apk/debug/app-debug.apk"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
											className: "text-[10px] text-purple-300 bg-white/5 px-2 py-1 rounded block select-all",
											children: "Release: android/app/build/outputs/apk/release/app-release-unsigned.apk"
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-base",
											children: "🚀"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-xs font-black uppercase text-white tracking-wider",
											children: "2. Generate Android App Bundle (.aab)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-zinc-400",
											children: "Official bundle format required for publishing on Google Play Store"
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9.5px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono font-bold",
										children: "Google Play Store"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-xl bg-[#0B0615] border border-white/10 font-mono text-xs flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-amber-300 select-all truncate",
										children: "npm run android:aab"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => handleCopy("aab", "npm run android:aab"),
										className: "px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-zinc-300 hover:text-white flex items-center gap-1 cursor-pointer shrink-0",
										children: [copiedKey === "aab" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedKey === "aab" ? "Copied" : "Copy" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[11px] text-zinc-400 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["📍 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Output Location:" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "text-[10px] text-purple-300 bg-white/5 px-2 py-1 rounded block select-all",
										children: "android/app/build/outputs/bundle/release/app-release.aab"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center justify-between",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-base",
										children: "🛠️"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xs font-black uppercase text-white tracking-wider",
										children: "3. Open Directly in Android Studio"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-zinc-400",
										children: "Test in Android Emulator, configure Firebase push notifications, or run on connected USB device"
									})] })]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-xl bg-[#0B0615] border border-white/10 font-mono text-xs flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-amber-300 select-all truncate",
									children: "npm run android:open"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => handleCopy("open", "npm run android:open"),
									className: "px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-zinc-300 hover:text-white flex items-center gap-1 cursor-pointer shrink-0",
									children: [copiedKey === "open" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedKey === "open" ? "Copied" : "Copy" })]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xs font-black uppercase text-white tracking-wider",
										children: "Release Keystore Generator (For Google Play Signing)"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-zinc-400",
									children: "Run this single command in terminal to create your official release signing key:"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-xl bg-[#0B0615] border border-white/10 font-mono text-[11px] flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-300 select-all truncate",
										children: "keytool -genkey -v -keystore release-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias alphamate"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => handleCopy("keytool", "keytool -genkey -v -keystore release-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias alphamate"),
										className: "px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-zinc-300 hover:text-white flex items-center gap-1 cursor-pointer shrink-0",
										children: [copiedKey === "keytool" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedKey === "keytool" ? "Copied" : "Copy" })]
									})]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 bg-[#0A0414] border-t border-white/10 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[10px] text-zinc-400",
						children: ["Package: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "text-white font-mono",
							children: "com.alphamate.liveparty"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "px-5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold cursor-pointer",
						children: "Close"
					})]
				})
			]
		})
	});
};
// src/screens/SettingsScreen.tsx
var SettingsScreen = () => {
	const { t, i18n } = useTranslation();
	const { isDark, customAppBackground, customAppBackgroundDim, setCustomAppBackground, setCustomAppBackgroundDim } = useTheme();
	const bgFileInputRef = (0, import_react.useRef)(null);
	const { logout, navigateBack, customLogoUrl, setCustomLogoUrl, setCurrentScreen, setActiveTab, setShowPushSettingsModal, notificationPreferences, refreshScope, currentUser, savedAccounts, maxSavedAccounts, setShowAccountSwitcherModal, startAddAccountFlow } = useApp();
	const scrollContainerRef = (0, import_react.useRef)(null);
	const [streamQuality, setStreamQuality] = (0, import_react.useState)("1080p");
	const [showLanguageModal, setShowLanguageModal] = (0, import_react.useState)(false);
	const [showLogoModal, setShowLogoModal] = (0, import_react.useState)(false);
	const [showAndroidModal, setShowAndroidModal] = (0, import_react.useState)(false);
	const [logoInputUrl, setLogoInputUrl] = (0, import_react.useState)("");
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	const activeLanguage = getLanguageOption(i18n.resolvedLanguage || i18n.language);
	(0, import_react.useEffect)(() => {
		if (!showLanguageModal) return;
		const handleKeyDown = (event) => {
			if (event.key === "Escape") setShowLanguageModal(false);
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [showLanguageModal]);
	const showToast = (msg) => {
		setToastMessage(msg);
		setTimeout(() => setToastMessage(null), 3e3);
	};
	const handleSelectLanguage = async (code) => {
		const chosen = getLanguageOption(code);
		await i18n.changeLanguage(code);
		setShowLanguageModal(false);
		showToast(i18n.t("settings.languageUpdatedToast", { language: chosen.nativeName }));
	};
	const handleApplyLogoUrl = () => {
		if (logoInputUrl.trim()) {
			setCustomLogoUrl(logoInputUrl.trim());
			setShowLogoModal(false);
			showToast(t("settings.logoAppliedToast"));
		}
	};
	const handleResetLogo = () => {
		setCustomLogoUrl(null);
		setShowLogoModal(false);
	};
	const handleSelectCustomBackground = (event) => {
		const file = event.target.files?.[0];
		event.target.value = "";
		if (!file) return;
		if (!file.type.startsWith("image/")) {
			showToast("Please select a valid image from your gallery.");
			return;
		}
		const reader = new FileReader();
		reader.onload = () => {
			const img = new Image();
			img.onload = () => {
				try {
					const scale = Math.min(1, 1080 / Math.max(img.width, img.height));
					const canvas = document.createElement("canvas");
					canvas.width = Math.max(1, Math.round(img.width * scale));
					canvas.height = Math.max(1, Math.round(img.height * scale));
					const ctx = canvas.getContext("2d");
					if (!ctx) throw new Error("Canvas unavailable");
					ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
					const compressed = canvas.toDataURL("image/jpeg", .8);
					setCustomAppBackground(compressed);
					showToast("Custom app background applied from your gallery!");
				} catch {
					showToast("Could not process that image. Please try a smaller photo.");
				}
			};
			img.onerror = () => showToast("Could not read the selected image.");
			img.src = String(reader.result || "");
		};
		reader.readAsDataURL(file);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: scrollContainerRef,
		className: "relative w-full h-full min-h-screen pb-24 bg-[#09070F] text-white overflow-y-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PullToRefresh, {
				scrollContainerRef,
				label: t("settings.refreshing"),
				onRefresh: () => refreshScope("settings")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sticky top-0 z-30 w-full bg-[#09070F]/85 backdrop-blur-md border-b border-[#A855F7]/15 px-4 py-3 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: navigateBack,
						className: "w-8 h-8 rounded-full bg-[#1A1133] flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 rtl:rotate-180" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-base font-bold text-white",
						children: t("settings.title")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 space-y-4 max-w-sm mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 rounded-3xl bg-gradient-to-r from-[#170E2E] to-[#120A24] border border-[#A855F7]/25 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlphaMateLogo, {
								size: "sm",
								showText: false,
								customLogoUrl
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-bold text-white uppercase tracking-wider",
								children: t("settings.identityTitle")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-zinc-400",
								children: t("settings.identitySubtitle")
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowLogoModal(true),
							className: "px-3 py-1.5 rounded-xl bg-[#2A184E] border border-[#A855F7]/40 text-xs font-semibold text-[#C084FC] hover:bg-[#39206B] transition-colors cursor-pointer",
							children: t("settings.logoAsset")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] font-bold uppercase tracking-wider text-emerald-400 block px-1 mb-2 flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("settings.androidSection") })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl bg-[#140D26] border border-emerald-500/30 divide-y divide-white/5 overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => setShowAndroidModal(true),
							className: "p-3.5 flex items-center justify-between hover:bg-white/[0.02] cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0 border border-emerald-500/30",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold text-white",
										children: t("settings.androidTitle")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-bold uppercase",
										children: t("settings.androidBadge")
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-zinc-400",
									children: t("settings.androidSubtitle")
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-500 shrink-0 rtl:rotate-180" })]
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] font-bold uppercase tracking-wider text-violet-300 block px-1 mb-2 flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "w-3.5 h-3.5 text-[#A855F7]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("settings.offlineSection") })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#140D26] border border-[#A855F7]/25 p-3.5 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-300 leading-relaxed",
								children: t("settings.offlineDescription")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PWAInstallButton, { variant: "card" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									clearProfileSnippetCache().then(() => showToast(t("settings.clearCacheSuccess"))).catch(() => showToast(t("settings.clearCacheError")));
								},
								className: "w-full py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[11px] font-semibold text-zinc-200 transition cursor-pointer",
								children: t("settings.clearCacheButton")
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] font-bold uppercase tracking-wider text-[#C084FC] px-1 mb-2 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("settings.multiAccountSection") })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("settings.idsCount", {
							current: Math.max(1, savedAccounts.length),
							max: maxSavedAccounts
						}) })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#140D26] border border-[#A855F7]/30 divide-y divide-white/5 overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowAccountSwitcherModal(true),
							className: "w-full min-h-[56px] p-3.5 flex items-center justify-between hover:bg-white/[0.03] cursor-pointer text-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: safeImageSrc(currentUser.avatar, DEFAULT_AVATAR_URL),
									alt: currentUser.displayName,
									referrerPolicy: "no-referrer",
									className: "w-9 h-9 rounded-full object-cover border border-[#EC4899]/60 shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold text-white truncate",
										children: t("settings.switchAccount", {
											current: Math.max(1, savedAccounts.length),
											max: maxSavedAccounts
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] text-zinc-400 truncate",
										children: t("settings.activeAccountHint", { username: currentUser.username })
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-400 shrink-0 rtl:rotate-180" })]
						}), savedAccounts.length < maxSavedAccounts && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: async () => {
								const res = await startAddAccountFlow("register");
								if (!res.success && res.error) showToast(res.error);
							},
							className: "w-full min-h-[46px] px-3.5 py-2.5 flex items-center justify-between hover:bg-white/[0.03] cursor-pointer text-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-xl bg-[#7928CA]/25 border border-[#A855F7]/40 flex items-center justify-center text-[#E9D5FF]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-white block",
									children: t("settings.addNewAccount")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-400",
									children: t("settings.addNewAccountHint", { free: maxSavedAccounts - savedAccounts.length })
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-500 shrink-0 rtl:rotate-180" })]
						})]
					})] }),
					isAuthorizedSuperAdminEmail(auth.currentUser?.email || currentUser?.email) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-bold uppercase tracking-wider text-amber-400 block px-1 mb-2",
						children: "Super Admin"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setCurrentScreen("super_admin"),
						className: "w-full p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/15 via-[#140D26] to-[#140D26] border border-amber-500/35 flex items-center justify-between active:scale-[0.99] transition cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-white block",
								children: "In-App Super Admin Panel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-amber-200/80 block",
								children: "Gifts, Animations, Media Library, Store & App Controls"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-amber-400 shrink-0 rtl:rotate-180" })]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-bold uppercase tracking-wider text-zinc-400 block px-1 mb-2",
						children: t("settings.accountSecuritySection")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#140D26] border border-white/5 divide-y divide-white/5 overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => {
								setActiveTab("me");
								setCurrentScreen("profile");
							},
							className: "p-3.5 flex items-center justify-between hover:bg-white/[0.02] cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-4 h-4 text-[#A855F7]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-white",
									children: t("settings.editProfile")
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-500 rtl:rotate-180" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => showToast(t("settings.securityToast")),
							className: "p-3.5 flex items-center justify-between hover:bg-white/[0.02] cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-4 h-4 text-[#A855F7]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-white",
									children: t("settings.security2fa")
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-emerald-400 font-semibold",
								children: t("settings.protected")
							})]
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-bold uppercase tracking-wider text-zinc-400 block px-1 mb-2",
						children: t("settings.preferencesSection")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#140D26] border border-white/5 divide-y divide-white/5 overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => setShowPushSettingsModal(true),
								className: "p-3.5 flex items-center justify-between hover:bg-white/[0.02] cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 rounded-xl bg-[#EC4899]/20 text-[#EC4899] flex items-center justify-center shrink-0 border border-[#EC4899]/30",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-bold text-white",
											children: t("settings.pushHub")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `text-[9px] px-1.5 py-0.2 rounded font-bold uppercase ${notificationPreferences.enabled ? "bg-emerald-500/20 text-emerald-300" : "bg-zinc-700 text-zinc-300"}`,
											children: notificationPreferences.enabled ? t("settings.pushOn") : t("settings.pushOff")
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-zinc-400",
										children: t("settings.pushSubtitle")
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-500 shrink-0 rtl:rotate-180" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-4 h-4 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium text-white",
										children: t("settings.broadcastQuality")
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setStreamQuality(streamQuality === "1080p" ? "720p" : "1080p"),
									className: "px-2 py-0.5 rounded-md bg-[#251642] text-[10px] font-bold text-[#C084FC] cursor-pointer",
									children: [streamQuality, " HD"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 rounded-xl bg-amber-500/15 dark:bg-[#A855F7]/20 text-amber-600 dark:text-amber-300 flex items-center justify-center shrink-0 border border-amber-500/30 dark:border-[#A855F7]/30",
										children: isDark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-bold text-white block",
											children: t("settings.appearance")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400 block truncate",
											children: t("settings.appearanceSubtitle")
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {
									variant: "segmented",
									onChange: (nextTheme) => showToast(t("settings.themeSwitchedToast", { mode: nextTheme === "dark" ? t("settings.themeDark") : t("settings.themeLight") }))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-8 h-8 rounded-xl bg-[#7928CA]/25 text-[#E9D5FF] flex items-center justify-center shrink-0 border border-[#A855F7]/35",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-4 h-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-white block",
												children: "Custom App Background"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-zinc-400 block truncate",
												children: customAppBackground ? "Gallery photo active across app" : "Pick any photo from your mobile gallery"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 shrink-0",
										children: [
											customAppBackground && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setCustomAppBackground(null);
													showToast("Default app background restored.");
												},
												className: "h-8 px-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-[10px] font-bold text-zinc-200 flex items-center gap-1 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => bgFileInputRef.current?.click(),
												className: "h-8 px-3 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-[10px] font-bold text-white cursor-pointer",
												children: customAppBackground ? "Change" : "Gallery"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												ref: bgFileInputRef,
												type: "file",
												accept: "image/*",
												onChange: handleSelectCustomBackground,
												className: "hidden"
											})
										]
									})]
								}), customAppBackground && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 p-2.5 rounded-xl bg-black/30 border border-white/10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: customAppBackground,
										alt: "Custom app background preview",
										className: "w-12 h-12 rounded-lg object-cover border border-white/20 shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-[10px] text-zinc-300 mb-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Background Dim" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-bold",
												children: [Math.round(customAppBackgroundDim * 100), "%"]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "range",
											min: .15,
											max: .85,
											step: .05,
											value: customAppBackgroundDim,
											onChange: (e) => setCustomAppBackgroundDim(Number(e.target.value)),
											className: "w-full accent-[#A855F7] cursor-pointer"
										})]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowLanguageModal(true),
								"aria-haspopup": "dialog",
								"aria-expanded": showLanguageModal,
								className: "w-full min-h-[54px] p-3.5 flex items-center justify-between gap-2 hover:bg-white/[0.03] transition-colors cursor-pointer text-start",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 rounded-xl bg-[#A855F7]/20 text-[#C084FC] flex items-center justify-center shrink-0 border border-[#A855F7]/30",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-bold text-white block",
											children: t("settings.language")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400 block truncate",
											children: t("settings.languageSubtitle")
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2 py-0.5 rounded-md bg-[#251642] border border-[#A855F7]/30 text-[10px] font-semibold text-[#E9D5FF]",
										children: activeLanguage.nativeName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-500 shrink-0 rtl:rotate-180" })]
								})]
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-bold uppercase tracking-wider text-zinc-400 block px-1 mb-2",
						children: t("settings.financeSection")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#140D26] border border-white/5 divide-y divide-white/5 overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => setCurrentScreen("wallet"),
							className: "p-3.5 flex items-center justify-between hover:bg-white/[0.02] cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-white",
									children: t("settings.paymentMethods")
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-500 rtl:rotate-180" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => showToast(t("settings.noBlockedToast")),
							className: "p-3.5 flex items-center justify-between hover:bg-white/[0.02] cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-4 h-4 text-zinc-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-white",
									children: t("settings.blockedUsers")
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-zinc-500",
								children: "0"
							})]
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-bold uppercase tracking-wider text-zinc-400 block px-1 mb-2",
						children: t("settings.aboutSection")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#140D26] border border-white/5 divide-y divide-white/5 overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => showToast(t("settings.aboutToast")),
								className: "p-3.5 flex items-center justify-between hover:bg-white/[0.02] cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 text-zinc-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium text-white",
										children: t("settings.aboutApp")
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-500",
									children: "v2.4.0"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => showToast(t("settings.helpToast")),
								className: "p-3.5 flex items-center justify-between hover:bg-white/[0.02] cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "w-4 h-4 text-zinc-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium text-white",
										children: t("settings.helpSupport")
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-500 rtl:rotate-180" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setCurrentScreen("terms_conditions"),
								className: "w-full min-h-[44px] p-3.5 flex items-center justify-between hover:bg-white/[0.02] cursor-pointer text-start",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-4 h-4 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium text-white",
										children: t("settings.termsConditions")
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-500 rtl:rotate-180" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setCurrentScreen("privacy_policy"),
								className: "w-full min-h-[44px] p-3.5 flex items-center justify-between hover:bg-white/[0.02] cursor-pointer text-start",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium text-white",
										children: t("settings.privacyPolicy")
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-500 rtl:rotate-180" })]
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setCurrentScreen("delete_account"),
						className: "w-full p-3.5 rounded-2xl bg-[#140D26] hover:bg-[#1C1235] border border-amber-500/25 flex items-center justify-between transition-colors cursor-pointer text-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-bold text-white",
									children: t("settings.deleteAccount")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] text-zinc-400 truncate",
									children: t("settings.deleteAccountSubtitle")
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-500 shrink-0 rtl:rotate-180" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: logout,
						className: "w-full h-12 rounded-2xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("settings.logOut") })]
					})
				]
			}),
			showLanguageModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "language-modal-title",
				onClick: () => setShowLanguageModal(false),
				className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-sm rounded-3xl bg-[#171030] border border-[#A855F7]/30 p-5 shadow-2xl animate-scale-up",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3 mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-9 h-9 rounded-2xl bg-gradient-to-br from-[#7928CA]/40 to-[#EC4899]/30 border border-[#A855F7]/40 flex items-center justify-center text-[#E9D5FF] shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									id: "language-modal-title",
									className: "text-sm font-bold text-white",
									children: t("settings.languageModalTitle")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-400 mt-0.5 leading-snug",
									children: t("settings.languageModalSubtitle")
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowLanguageModal(false),
								"aria-label": t("settings.close"),
								className: "w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors shrink-0 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: SUPPORTED_LANGUAGES.map((lang) => {
								const isSelected = activeLanguage.code === lang.code;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleSelectLanguage(lang.code),
									className: `w-full p-3 rounded-2xl border flex items-center justify-between gap-3 transition-all cursor-pointer text-start ${isSelected ? "bg-gradient-to-r from-[#7928CA]/25 to-[#EC4899]/20 border-[#A855F7]/70 shadow-[0_0_20px_rgba(168,85,247,0.18)]" : "bg-[#0F0A20] border-white/10 hover:border-[#A855F7]/40 hover:bg-[#140D2B]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `w-10 h-10 rounded-xl flex items-center justify-center text-xs font-extrabold shrink-0 border ${isSelected ? "bg-gradient-to-br from-[#7928CA] to-[#EC4899] text-white border-white/20" : "bg-[#1A1133] text-zinc-300 border-white/10"}`,
											children: lang.shortCode
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 flex-wrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold text-white",
													children: lang.nativeName
												}), lang.dir === "rtl" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[9px] px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-400/30 font-bold uppercase",
													children: t("settings.rtlBadge")
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[10px] text-zinc-400 block truncate",
												children: [
													lang.name,
													" • ",
													lang.region
												]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "shrink-0",
										children: isSelected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-6 h-6 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white shadow-md",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 stroke-[3]" })
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-6 rounded-full border border-white/15" })
									})]
								}, lang.code);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowLanguageModal(false),
							className: "w-full mt-4 h-10 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-xs font-semibold text-zinc-200 transition-colors cursor-pointer",
							children: t("settings.close")
						})
					]
				})
			}),
			showLogoModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => setShowLogoModal(false),
				className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-sm rounded-3xl bg-[#171030] border border-[#A855F7]/30 p-6 shadow-2xl animate-scale-up",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-bold text-white mb-1",
							children: t("settings.logoModalTitle")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-400 mb-4",
							children: t("settings.logoModalDescription")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								placeholder: "https://.../alpha-mate-logo.png",
								value: logoInputUrl,
								onChange: (e) => setLogoInputUrl(e.target.value),
								className: "w-full h-11 px-3.5 rounded-xl bg-[#0F0A20] border border-[#A855F7]/30 text-white placeholder-zinc-500 text-xs focus:border-[#EC4899] focus:outline-none"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleResetLogo,
									className: "flex-1 h-11 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-semibold hover:bg-zinc-700 cursor-pointer",
									children: t("settings.logoReset")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleApplyLogoUrl,
									className: "flex-1 h-11 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold cursor-pointer",
									children: t("settings.logoApply")
								})]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AndroidSetupModal, {
				isOpen: showAndroidModal,
				onClose: () => setShowAndroidModal(false)
			}),
			toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed bottom-16 inset-x-4 z-50 flex justify-center pointer-events-none animate-in fade-in slide-in-from-bottom-2 duration-200",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-2.5 rounded-2xl bg-[#1E1136]/95 border border-[#A855F7]/40 text-xs font-semibold text-white shadow-2xl backdrop-blur-md flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: toastMessage })]
				})
			})
		]
	});
};
export { SettingsScreen };
