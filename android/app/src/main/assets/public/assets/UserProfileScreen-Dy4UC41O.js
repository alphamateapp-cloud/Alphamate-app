import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { $ as Send, $n as Camera, D as Target, Dn as Diamond, G as Shield, Hn as CircleCheck, In as Clock, Kn as ChevronRight, Lt as LogOut, Mn as Copy, P as Sparkles, Wn as CircleAlert, X as Share2, Yn as Check, Z as Settings, Zn as ChartColumn, Zt as Image, _t as PenLine, c as Wallet, ct as Radio, d as Video, dr as AtSign, en as Heart, er as Calendar, fn as Flame, ft as Play, in as Globe, j as Star, jt as MessageCircle, k as Swords, kn as Crown, kt as MessageSquare, lr as Award, lt as QrCode, m as User, n as Zap, nn as Hash, p as Users, qn as ChevronLeft, r as X, rr as Bookmark, st as RefreshCw, tr as Building2, u as Volume2, v as UserCheck, x as Trophy, xn as ExternalLink, xr as require_react, xt as Music, yn as Eye, zn as CircleX, zt as Lock } from "./vendor-icons-BTdpsz-M.js";
import { Kt as DEFAULT_AVATAR_URL, Ot as isAuthorizedSuperAdminEmail, Xt as safeImageSrc, _t as openExternalWhatsApp, gt as buildWhatsAppUrl, mt as subscribeToCreatorReels, n as useApp } from "./AppContext-DWmTd0g8.js";
import { Cn as compressImage, l as auth, on as getLevelProgressStats } from "./firebase-C7XFEa4G.js";
import { r as require_jsx_runtime } from "./vendor-motion-7MnpM6yq.js";
import { F as LevelBadgeIcon, M as VipAvatarFrame, N as resolveVipFrameTier, _ as copyToClipboard, a as ProfileBadgeShowcase, d as UserBadgeStrip, i as VerificationTicksInfoModal, n as VerificationBadge, t as LinkedBioText } from "./index-SyHxs2Pc.js";
// src/components/modals/EditProfileModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PRESET_AVATARS = [
	"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
	"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
	"https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
	"https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
	"https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
	"https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80"
];
var STYLISH_DECORATORS = [
	"👑",
	"★",
	"✨",
	"꧁",
	"꧂",
	"💎",
	"⚡",
	"🌙",
	"💜",
	"🔥"
];
var BIO_QUICK_EMOJIS = [
	"✨",
	"👑",
	"🎙️",
	"💜",
	"🌟",
	"🔥",
	"💫",
	"🎶",
	"🚀",
	"💎",
	"🇵🇰",
	"🌍"
];
var EditProfileModal = ({ isOpen, onClose }) => {
	const { currentUser, updateUserProfile } = useApp();
	const [displayName, setDisplayName] = (0, import_react.useState)(currentUser.displayName);
	const [username, setUsername] = (0, import_react.useState)(currentUser.username);
	const [bio, setBio] = (0, import_react.useState)(currentUser.bio || "");
	const [dob, setDob] = (0, import_react.useState)(currentUser.dob || "2000-01-15");
	const [avatar, setAvatar] = (0, import_react.useState)(currentUser.avatar);
	const [errorMessage, setErrorMessage] = (0, import_react.useState)("");
	const [successMessage, setSuccessMessage] = (0, import_react.useState)("");
	const [isSaving, setIsSaving] = (0, import_react.useState)(false);
	const galleryInputRef = (0, import_react.useRef)(null);
	const cameraInputRef = (0, import_react.useRef)(null);
	if (!isOpen) return null;
	const SEVEN_DAYS_MS = 6048e5;
	const lastDisplayNameTime = currentUser.lastNameChangeDate ? new Date(currentUser.lastNameChangeDate).getTime() : 0;
	const now = Date.now();
	const timeSinceNameChange = now - lastDisplayNameTime;
	const isNameChangeAllowed = !currentUser.lastNameChangeDate || timeSinceNameChange >= SEVEN_DAYS_MS;
	const daysLeftForName = Math.ceil((SEVEN_DAYS_MS - timeSinceNameChange) / 864e5);
	const THIRTY_DAYS_MS = 2592e6;
	const timeSinceUsernameChange = now - (currentUser.lastUsernameChangeDate ? new Date(currentUser.lastUsernameChangeDate).getTime() : 0);
	const isUsernameChangeAllowed = !currentUser.lastUsernameChangeDate || timeSinceUsernameChange >= THIRTY_DAYS_MS;
	const daysLeftForUsername = Math.ceil((THIRTY_DAYS_MS - timeSinceUsernameChange) / 864e5);
	const bioWordsCount = bio.trim() ? bio.trim().split(/\s+/).length : 0;
	const maxWords = 300;
	const handleImageUpload = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		try {
			const compressed = await compressImage(file, 360, 360, .75);
			setAvatar(compressed);
			setErrorMessage("");
		} catch {
			setErrorMessage("Could not process image. Please try another photo.");
		}
	};
	const handleAppendDecorator = (decorator) => {
		if (!isNameChangeAllowed) return;
		setDisplayName((prev) => prev + decorator);
	};
	const handleAppendBioEmoji = (emoji) => {
		setBio((prev) => prev + emoji);
	};
	const handleSave = (e) => {
		e.preventDefault();
		setErrorMessage("");
		setSuccessMessage("");
		const isEditingName = displayName.trim() !== currentUser.displayName;
		if (isEditingName && !isNameChangeAllowed) {
			setErrorMessage(`Display Name can only be changed once every 7 days. Please wait ${daysLeftForName} more day(s).`);
			return;
		}
		const isEditingUsername = username.trim().toLowerCase() !== currentUser.username.toLowerCase();
		if (isEditingUsername && !isUsernameChangeAllowed) {
			setErrorMessage(`Username can only be changed once a month (30 days). Please wait ${daysLeftForUsername} more day(s).`);
			return;
		}
		const cleanUsername = username.trim().toLowerCase();
		if (isEditingUsername) {
			if (!cleanUsername) {
				setErrorMessage("Username cannot be empty.");
				return;
			}
			if (!/^[a-z0-9_]{3,24}$/.test(cleanUsername)) {
				setErrorMessage("Username must be 3-24 characters, only lowercase letters, numbers, and underscores (no emojis or special symbols).");
				return;
			}
		}
		if (bioWordsCount > maxWords) {
			setErrorMessage(`Bio exceeds the 300 words limit (currently ${bioWordsCount} words).`);
			return;
		}
		if (dob) {
			const birthYear = new Date(dob).getFullYear();
			if ((/* @__PURE__ */ new Date()).getFullYear() - birthYear < 18) {
				setErrorMessage("Must be 18+ years of age for live streaming privileges.");
				return;
			}
		}
		setIsSaving(true);
		setTimeout(() => {
			const updates = {
				avatar,
				bio: bio.trim(),
				dob
			};
			if (isEditingName) {
				updates.displayName = displayName.trim() || currentUser.displayName;
				updates.lastNameChangeDate = (/* @__PURE__ */ new Date()).toISOString();
			}
			if (isEditingUsername) {
				updates.username = cleanUsername;
				updates.lastUsernameChangeDate = (/* @__PURE__ */ new Date()).toISOString();
			}
			updateUserProfile(updates);
			setIsSaving(false);
			setSuccessMessage("Profile updated successfully!");
			setTimeout(() => {
				onClose();
			}, 700);
		}, 400);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md max-h-[90vh] rounded-3xl bg-[#140D27] border-2 border-[#A855F7]/40 p-5 shadow-2xl shadow-purple-900/60 overflow-y-auto scrollbar-none text-white animate-scale-up",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 hover:text-white transition cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center pb-3 border-b border-[#A855F7]/20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-xl font-black text-white tracking-tight flex items-center justify-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit Profile" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-purple-400" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-400 mt-0.5",
						children: "Customize your identity, avatar, and bio"
					})]
				}),
				errorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 p-3 rounded-2xl bg-rose-500/10 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMessage })]
				}),
				successMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: successMessage })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSave,
					className: "mt-4 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative group",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-22 h-22 rounded-full p-[2.5px] bg-gradient-to-tr from-[#7928CA] via-[#EC4899] to-[#F59E0B] shadow-lg shadow-[#7928CA]/30",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: safeImageSrc(avatar, DEFAULT_AVATAR_URL),
											alt: "Profile",
											className: "w-full h-full rounded-full object-cover"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#EC4899] border-2 border-[#140D27] flex items-center justify-center text-white shadow-md",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-3.5 h-3.5" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "file",
									ref: galleryInputRef,
									accept: "image/*",
									className: "hidden",
									onChange: handleImageUpload
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "file",
									ref: cameraInputRef,
									accept: "image/*",
									capture: "user",
									className: "hidden",
									onChange: handleImageUpload
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 mt-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => cameraInputRef.current?.click(),
										className: "px-3 py-1.5 rounded-xl bg-[#20153D] hover:bg-[#2B1C52] border border-[#A855F7]/30 text-xs font-bold text-white flex items-center gap-1.5 transition active:scale-95 cursor-pointer shadow-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-3.5 h-3.5 text-pink-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Take Photo" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => galleryInputRef.current?.click(),
										className: "px-3 py-1.5 rounded-xl bg-[#20153D] hover:bg-[#2B1C52] border border-[#A855F7]/30 text-xs font-bold text-white flex items-center gap-1.5 transition active:scale-95 cursor-pointer shadow-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-3.5 h-3.5 text-purple-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "From Gallery" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 mt-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-zinc-400",
										children: "Presets:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center gap-1.5",
										children: PRESET_AVATARS.map((pUrl, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											onClick: () => setAvatar(pUrl),
											className: `w-7 h-7 rounded-full overflow-hidden border-2 cursor-pointer transition ${avatar === pUrl ? "border-[#EC4899] scale-110" : "border-white/20 opacity-70 hover:opacity-100"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: pUrl,
												alt: "preset",
												className: "w-full h-full object-cover"
											})
										}, i))
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-[#1B1233]/70 border border-[#A855F7]/30",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between mb-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-xs font-bold text-white flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-3.5 h-3.5 text-purple-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Display Name" })]
									}), isNameChangeAllowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold",
										children: "Change Available"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Wait ",
											daysLeftForName,
											"d"
										] })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] text-purple-200/80 mb-2 leading-relaxed",
									children: [
										"Display Name can be changed ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "once every 7 days" }),
										". Stylish names, emojis, and special characters (★ 👑 ꧁ ꧂) are fully supported!"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										disabled: !isNameChangeAllowed,
										value: displayName,
										onChange: (e) => setDisplayName(e.target.value),
										placeholder: "Enter stylish display name",
										className: `w-full h-11 px-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition ${isNameChangeAllowed ? "bg-[#0E081D] border-[#A855F7]/40 text-white focus:border-[#EC4899] focus:outline-none" : "bg-black/30 border-zinc-700 text-zinc-400 cursor-not-allowed"}`
									}), !isNameChangeAllowed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" })]
								}),
								isNameChangeAllowed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex items-center gap-1.5 flex-wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-zinc-400",
										children: "Stylize:"
									}), STYLISH_DECORATORS.map((dec, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleAppendDecorator(dec),
										className: "w-6 h-6 rounded-lg bg-white/5 hover:bg-white/15 text-xs flex items-center justify-center cursor-pointer transition border border-white/10",
										title: `Add ${dec}`,
										children: dec
									}, i))]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-[#1B1233]/70 border border-[#A855F7]/30",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between mb-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-xs font-bold text-white flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtSign, { className: "w-3.5 h-3.5 text-pink-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Unique Username" })]
									}), isUsernameChangeAllowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold",
										children: "Change Available"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Wait ",
											daysLeftForUsername,
											"d"
										] })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] text-pink-200/80 mb-2 leading-relaxed",
									children: [
										"Username can only be changed ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "once a month (30 days)" }),
										". Strictly simple letters, numbers, and underscores (no fancy fonts or emojis)."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-zinc-400",
											children: "@"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											disabled: !isUsernameChangeAllowed,
											value: username,
											onChange: (e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "")),
											placeholder: "simple_username",
											className: `w-full h-11 pl-8 pr-3.5 rounded-xl border text-xs sm:text-sm font-mono transition ${isUsernameChangeAllowed ? "bg-[#0E081D] border-[#A855F7]/40 text-white focus:border-[#EC4899] focus:outline-none" : "bg-black/30 border-zinc-700 text-zinc-400 cursor-not-allowed"}`
										}),
										!isUsernameChangeAllowed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" })
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-[#1B1233]/70 border border-[#A855F7]/30",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between mb-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-xs font-bold text-white flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Bio / About Me" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-emerald-400 font-semibold",
											children: "• Edit Anytime"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `text-[10px] font-bold ${bioWordsCount > maxWords ? "text-rose-400" : "text-zinc-400"}`,
										children: [
											bioWordsCount,
											"/",
											maxWords,
											" words"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-zinc-400 mb-2",
									children: "Share your personality, hobbies, and style with your community!"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									dir: "auto",
									rows: 4,
									value: bio,
									onChange: (e) => setBio(e.target.value),
									placeholder: "Write your bio here... (e.g. Live music streamer & DJ producer 💜)",
									className: "w-full p-3 rounded-xl bg-[#0E081D] border border-[#A855F7]/40 text-white text-xs leading-relaxed focus:border-[#EC4899] focus:outline-none resize-none"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex items-center gap-1.5 flex-wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-zinc-400",
										children: "Quick Emojis:"
									}), BIO_QUICK_EMOJIS.map((em, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleAppendBioEmoji(em),
										className: "w-6 h-6 rounded-lg bg-white/5 hover:bg-white/15 text-xs flex items-center justify-center cursor-pointer transition border border-white/5",
										children: em
									}, i))]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-[#1B1233]/70 border border-[#A855F7]/30",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "text-xs font-bold text-white flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Date of Birth" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-400",
									children: "18+ Required"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								value: dob,
								max: "2008-01-01",
								onChange: (e) => setDob(e.target.value),
								className: "w-full h-11 px-3.5 rounded-xl bg-[#0E081D] border border-[#A855F7]/40 text-white text-xs sm:text-sm focus:border-[#EC4899] focus:outline-none"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								className: "flex-1 h-12 rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold transition cursor-pointer",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: isSaving,
								className: "flex-1 h-12 rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white text-xs font-black shadow-lg shadow-[#7928CA]/40 hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-1.5",
								children: isSaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saving Changes..." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Changes" })] })
							})]
						})
					]
				})
			]
		})
	});
};
// src/components/modals/ShareProfileModal.tsx
var ShareProfileModal = ({ isOpen, onClose }) => {
	const { currentUser, conversations, sendMessage } = useApp();
	const [copiedLink, setCopiedLink] = (0, import_react.useState)(false);
	const [sentInAppTo, setSentInAppTo] = (0, import_react.useState)([]);
	const [showQrCode, setShowQrCode] = (0, import_react.useState)(false);
	if (!isOpen) return null;
	const profileUrl = `https://alphamate.app/@${currentUser.username}`;
	const shareText = `🌟 Check out ${currentUser.displayName}'s profile on Alpha Mate! Watch live streams, join 8-seat audio lounges & battle together: ${profileUrl}`;
	const handleCopyLink = async () => {
		await copyToClipboard(profileUrl);
		setCopiedLink(true);
		setTimeout(() => setCopiedLink(false), 2e3);
	};
	const handleShareWhatsApp = () => {
		const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
		window.open(waUrl, "_blank");
	};
	const handleNativeShare = async () => {
		if (navigator.share) try {
			await navigator.share({
				title: `${currentUser.displayName} on Alpha Mate`,
				text: shareText,
				url: profileUrl
			});
		} catch {}
		else handleCopyLink();
	};
	const handleShareToConversation = (convId, convName) => {
		if (sentInAppTo.includes(convId)) return;
		sendMessage(convId, `👋 Check out my Alpha Mate profile: @${currentUser.username}! Follow me here: ${profileUrl}`);
		setSentInAppTo((prev) => [...prev, convId]);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-sm rounded-3xl bg-[#140D27] border-2 border-[#A855F7]/40 p-5 shadow-2xl shadow-purple-900/60 overflow-hidden text-white animate-scale-up",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 hover:text-white transition cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center pb-3 border-b border-[#A855F7]/20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-xl font-black text-white tracking-tight flex items-center justify-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Share Profile" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4 text-pink-400" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-400 mt-0.5",
						children: "Invite fans & friends to follow you on Alpha Mate"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "my-3.5 p-3.5 rounded-2xl bg-gradient-to-r from-[#20123D] via-[#1B1033] to-[#140B28] border border-[#A855F7]/30 shadow-inner flex items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-13 h-13 rounded-full p-[2px] bg-gradient-to-tr from-[#7928CA] via-[#EC4899] to-amber-400",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: safeImageSrc(currentUser.avatar, DEFAULT_AVATAR_URL),
									alt: currentUser.displayName,
									className: "w-full h-full rounded-full object-cover"
								})
							}), currentUser.vipTier > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute -bottom-1 -right-1 w-4.5 h-4.5 rounded-full bg-amber-400 flex items-center justify-center text-black shadow",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3 h-3 stroke-[3]" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-sm font-black text-white truncate",
									children: currentUser.displayName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-[#C084FC] font-mono block",
									children: ["@", currentUser.username]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-[10px] text-zinc-400 mt-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [currentUser.followersCount.toLocaleString(), " Followers"] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-emerald-400 font-semibold",
											children: "Live Creator"
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setShowQrCode(!showQrCode),
							className: "w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-purple-300 hover:text-white transition cursor-pointer shrink-0",
							title: "Show QR Code",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-5 h-5" })
						})
					]
				}),
				showQrCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3.5 p-4 rounded-2xl bg-white text-black flex flex-col items-center justify-center text-center animate-scale-up",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-32 h-32 bg-zinc-900 rounded-xl p-2 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-full h-full border-4 border-white border-dashed flex flex-col items-center justify-center text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-16 h-16 text-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] font-mono mt-1 text-[#C084FC]",
									children: "SCAN TO OPEN"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-black text-black mt-2",
							children: currentUser.displayName
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[10px] text-zinc-600 font-mono",
							children: ["@", currentUser.username]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-[11px] font-bold text-purple-300 uppercase tracking-wider block mb-1.5 flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5 text-purple-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send to In-App Chats" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none",
						children: conversations.slice(0, 5).map((conv) => {
							const hasSent = sentInAppTo.includes(conv.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => handleShareToConversation(conv.id, conv.user.displayName),
								className: `flex flex-col items-center gap-1 p-2 rounded-xl border transition cursor-pointer shrink-0 w-16 ${hasSent ? "bg-emerald-500/15 border-emerald-500/40" : "bg-[#181131] border-[#A855F7]/25 hover:border-[#EC4899]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: safeImageSrc(conv.user.avatar, DEFAULT_AVATAR_URL),
										alt: conv.user.displayName,
										className: "w-8 h-8 rounded-full object-cover"
									}), hasSent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-white",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 stroke-[3]" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] text-zinc-300 font-semibold truncate max-w-[55px]",
									children: hasSent ? "Sent" : conv.user.displayName.split(" ")[0]
								})]
							}, conv.id);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: handleShareWhatsApp,
						className: "w-full h-11 rounded-2xl bg-[#075E54] hover:bg-[#128C7E] border border-[#25D366]/40 flex items-center justify-between px-4 transition active:scale-[0.98] cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
								className: "w-5 h-5 fill-white shrink-0",
								viewBox: "0 0 24 24",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12.031 2C6.51 2 2.016 6.495 2.016 12.016c0 1.888.528 3.655 1.444 5.174L2 22l4.981-1.427a9.983 9.983 0 0 0 5.05 1.443c5.52 0 10.016-4.495 10.016-10.016C22.047 6.495 17.551 2 12.031 2zm5.787 14.184c-.244.685-1.22 1.258-1.704 1.334-.483.076-1.07.133-3.483-.827-2.875-1.144-4.717-4.04-4.86-4.23-.143-.19-1.16-1.545-1.16-2.946 0-1.402.734-2.09.994-2.376.26-.285.57-.356.76-.356.19 0 .38.002.547.01.176.01.412-.067.644.49.24.577.818 1.996.89 2.139.071.143.119.31.024.499-.095.19-.143.31-.285.475-.143.167-.3.372-.428.5-.143.143-.292.3-.125.586.167.285.742 1.223 1.593 1.98 1.093.974 2.016 1.277 2.302 1.42.285.143.452.12.619-.072.167-.19.714-.833.904-1.119.19-.285.38-.238.642-.143.262.095 1.666.785 1.951.928.285.143.475.214.547.333.071.119.071.69-.173 1.375z" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-white",
								children: "Share on WhatsApp"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5 text-zinc-300" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: handleNativeShare,
						className: "w-full h-11 rounded-2xl bg-[#1C1236] hover:bg-[#251A48] border border-[#A855F7]/30 flex items-center justify-between px-4 transition active:scale-[0.98] cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-6 h-6 rounded-lg bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-3.5 h-3.5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-white",
								children: "Share to Other Apps (Instagram, X, etc.)"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5 text-zinc-300" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 p-1 rounded-2xl bg-[#0D071A] border border-white/10 flex items-center justify-between pl-3 pr-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-zinc-400 font-mono truncate max-w-[200px]",
						children: profileUrl
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: handleCopyLink,
						className: "px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer",
						children: copiedLink ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copied!" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy" })] })
					})]
				})
			]
		})
	});
};
// src/components/modals/JoinAgencyModal.tsx
var getAgencyInitials = (name, tag) => {
	if (tag && tag.trim()) return tag.trim().slice(0, 2).toUpperCase();
	const words = name.trim().split(/\s+/).filter(Boolean);
	if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase();
	return name.slice(0, 2).toUpperCase() || "HA";
};
var JoinAgencyModal = ({ isOpen, onClose }) => {
	const { currentUser, allHostAgencies, agencyHosts, hostAgencyMembership, submitHostJoinRequest, requestHostResignation, contactAgencyInApp, setCurrentScreen } = useApp();
	const [selectedAgency, setSelectedAgency] = (0, import_react.useState)(null);
	const [whatsapp, setWhatsapp] = (0, import_react.useState)("");
	const [experience, setExperience] = (0, import_react.useState)("");
	const [expectedHours, setExpectedHours] = (0, import_react.useState)(15);
	const [resignationReason, setResignationReason] = (0, import_react.useState)("");
	const [showResignPrompt, setShowResignPrompt] = (0, import_react.useState)(false);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [feedbackMsg, setFeedbackMsg] = (0, import_react.useState)(null);
	if (!isOpen) return null;
	const isBoundToAgency = hostAgencyMembership.isActiveMember;
	const pendingRequest = hostAgencyMembership.pendingRequest;
	const latestRejectedRequest = hostAgencyMembership.latestRejectedRequest;
	const myHostRecord = agencyHosts.find((h) => h.userId === currentUser.id || h.uniqueId === currentUser.uniqueId);
	const assignedAgencyDoc = hostAgencyMembership.agencyId ? allHostAgencies.find((a) => a.agencyId === hostAgencyMembership.agencyId) || null : null;
	const handleApply = async (e) => {
		e.preventDefault();
		setFeedbackMsg(null);
		if (!selectedAgency || submitting) return;
		if (!whatsapp.trim()) {
			setFeedbackMsg({
				type: "error",
				text: "Please enter your WhatsApp or contact number"
			});
			return;
		}
		setSubmitting(true);
		try {
			const res = await submitHostJoinRequest(selectedAgency.agencyId, whatsapp.trim(), experience.trim() || "Aspiring live host ready to meet weekly targets", expectedHours);
			if (res.success) {
				setFeedbackMsg({
					type: "success",
					text: res.message
				});
				setSelectedAgency(null);
				setWhatsapp("");
				setExperience("");
			} else setFeedbackMsg({
				type: "error",
				text: res.message
			});
		} finally {
			setSubmitting(false);
		}
	};
	const handleResign = (e) => {
		e.preventDefault();
		if (!resignationReason.trim()) {
			setFeedbackMsg({
				type: "error",
				text: "Please provide a reason for resignation"
			});
			return;
		}
		const res = requestHostResignation(resignationReason.trim());
		if (res.success) {
			setFeedbackMsg({
				type: "success",
				text: res.message
			});
			setShowResignPrompt(false);
			setResignationReason("");
		} else setFeedbackMsg({
			type: "error",
			text: res.message
		});
	};
	const handleWhatsAppContact = (agency) => {
		if (!agency.hasValidWhatsApp || !agency.whatsappNumber) return;
		const url = buildWhatsAppUrl(agency.whatsappNumber, `Hello ${agency.agencyName} (Code: ${agency.agencyCode})! I am an Alpha Mate creator (ID: ${currentUser.uniqueId}) interested in joining your Official Host Agency. Please share requirements.`);
		if (url) openExternalWhatsApp(url);
	};
	const handleOpenOwnerChat = async (agency) => {
		const res = await contactAgencyInApp(agency);
		if (res.success) onClose();
		else setFeedbackMsg({
			type: "error",
			text: res.message
		});
	};
	const handleOpenHostPortal = () => {
		onClose();
		setCurrentScreen("agency_management");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md rounded-3xl bg-gradient-to-b from-[#1C0D34] via-[#120822] to-[#0A0414] border border-amber-400/50 shadow-2xl overflow-hidden text-white flex flex-col max-h-[92vh]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 w-full bg-gradient-to-r from-amber-400 via-[#EC4899] to-amber-400" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 pt-4 pb-3 flex items-center justify-between gap-2 border-b border-white/10 bg-[#160A2C]/90",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-2xl bg-gradient-to-br from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white shadow-md shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm sm:text-base font-black text-white truncate",
									children: isBoundToAgency ? "My Host Agency" : "Join Official Host Agency"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 text-[8.5px] font-black border border-amber-400/40 uppercase",
									children: "HOST AGENCY"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10.5px] text-zinc-400 truncate",
								children: isBoundToAgency ? `Active Member • ${hostAgencyMembership.agencyName || "Official Host Agency"}` : pendingRequest ? "Application Pending Super Admin Approval" : "Select an active Official Host Agency to apply"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-4 overflow-y-auto space-y-4 scrollbar-none flex-1",
					children: [feedbackMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `p-3 rounded-2xl border text-xs flex items-center gap-2.5 animate-fade-in ${feedbackMsg.type === "success" ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-200" : "bg-rose-500/20 border-rose-500/40 text-rose-200"}`,
						children: [feedbackMsg.type === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-400 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 text-rose-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: feedbackMsg.text })]
					}), isBoundToAgency ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl p-4 bg-gradient-to-r from-[#2A0E4E] via-[#1B0A33] to-[#140626] border border-amber-400/40 shadow-xl relative overflow-hidden",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-start justify-between gap-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3 min-w-0",
											children: [assignedAgencyDoc?.logo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: assignedAgencyDoc.logo,
												alt: hostAgencyMembership.agencyName || "Host Agency",
												className: "w-12 h-12 rounded-2xl object-cover border-2 border-amber-400/80 shadow shrink-0"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7928CA] to-[#EC4899] border-2 border-amber-400/70 flex items-center justify-center text-white font-black text-sm shrink-0",
												children: getAgencyInitials(hostAgencyMembership.agencyName || "Host Agency", hostAgencyMembership.agencyTag)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] text-zinc-400 font-bold uppercase tracking-wider block",
														children: "Approved Host Agency"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "text-base font-black text-white mt-0.5 truncate",
														children: hostAgencyMembership.agencyName || myHostRecord?.agencyName || "Official Host Agency"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5 mt-1.5 flex-wrap",
														children: [
															hostAgencyMembership.agencyCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "px-2 py-0.5 rounded-lg bg-white/10 text-amber-300 text-[10px] font-mono font-bold border border-amber-400/30",
																children: ["Code: ", hostAgencyMembership.agencyCode]
															}),
															hostAgencyMembership.agencyTag && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "px-2 py-0.5 rounded-lg bg-amber-400 text-black text-[10px] font-black uppercase tracking-wider shadow",
																children: [
																	"[",
																	hostAgencyMembership.agencyTag,
																	"]"
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "px-2 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30",
																children: "Active Member"
															})
														]
													})
												]
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-white/10 text-[10.5px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-2 rounded-xl bg-black/30",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[9.5px] text-zinc-400 uppercase font-bold block",
												children: "Agency ID"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono font-bold text-zinc-200 truncate block",
												children: hostAgencyMembership.agencyCode || hostAgencyMembership.agencyId
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-2 rounded-xl bg-black/30",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[9.5px] text-zinc-400 uppercase font-bold block",
												children: "Agency Owner"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-white truncate block",
												children: hostAgencyMembership.ownerName || assignedAgencyDoc?.ownerName || "Official Owner"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleOpenHostPortal,
											className: "flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-[11px] font-black uppercase tracking-wide flex items-center justify-center gap-1.5 shadow cursor-pointer hover:brightness-110 transition-all",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open Host Portal" })]
										}), hostAgencyMembership.ownerUserId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleOpenOwnerChat({
												agencyId: hostAgencyMembership.agencyId || "",
												agencyName: hostAgencyMembership.agencyName || "Host Agency",
												agencyCode: hostAgencyMembership.agencyCode,
												ownerUserId: hostAgencyMembership.ownerUserId || "",
												ownerName: hostAgencyMembership.ownerName,
												ownerAvatar: assignedAgencyDoc?.ownerAvatar
											}),
											className: "px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-zinc-100 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Chat Owner" })]
										})]
									})
								]
							}),
							myHostRecord && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-black text-zinc-200 flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Weekly Streaming Target" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `text-[9px] px-2 py-0.5 rounded font-black uppercase ${myHostRecord.targetStatus === "achieved" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : "bg-amber-400/20 text-amber-300 border border-amber-400/40"}`,
											children: myHostRecord.targetStatus
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-full h-2 rounded-full bg-white/10 overflow-hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full bg-gradient-to-r from-amber-400 to-[#EC4899] rounded-full transition-all",
											style: { width: `${Math.min(100, Math.round(myHostRecord.currentProgressDiamonds / Math.max(1, myHostRecord.weeklyTargetDiamonds) * 100))}%` }
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-[11px] font-mono",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-zinc-400",
											children: ["Progress: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-white",
												children: myHostRecord.currentProgressDiamonds.toLocaleString()
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-amber-300 font-bold",
											children: [
												"Target: ",
												myHostRecord.weeklyTargetDiamonds.toLocaleString(),
												" 💎"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-2 border-t border-white/5 grid grid-cols-2 gap-2 text-center text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-2 rounded-xl bg-black/30",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-zinc-400 uppercase block",
												children: "Hours Streamed"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-bold font-mono text-white",
												children: [
													myHostRecord.weeklyHoursStreamed,
													" hrs / ",
													myHostRecord.weeklyTargetHours,
													" hrs"
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-2 rounded-xl bg-black/30",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-zinc-400 uppercase block",
												children: "Commission Split"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-bold text-emerald-400 font-mono",
												children: [
													100 - myHostRecord.commissionRate,
													"% Host / ",
													myHostRecord.commissionRate,
													"% Agency"
												]
											})]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pt-2 border-t border-white/10",
								children: myHostRecord?.resignationRequested ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-2xl bg-amber-400/15 border border-amber-400/40 text-amber-200 text-xs flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Resignation request submitted to agency admin. Waiting for official release." })]
								}) : showResignPrompt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleResign,
									className: "space-y-2 p-3 rounded-2xl bg-black/40 border border-white/10",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-[11px] font-bold text-zinc-300 block",
											children: "State reason for resignation:"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											value: resignationReason,
											onChange: (e) => setResignationReason(e.target.value),
											placeholder: "e.g. Schedule conflict, switching streaming focus, personal reasons...",
											className: "w-full h-16 p-2 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs text-white resize-none"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setShowResignPrompt(false),
												className: "flex-1 py-1.5 rounded-xl bg-white/10 text-xs font-bold text-zinc-300 cursor-pointer",
												children: "Cancel"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "submit",
												className: "flex-1 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-xs font-black text-white cursor-pointer shadow",
												children: "Submit Request"
											})]
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowResignPrompt(true),
									className: "w-full py-2.5 rounded-2xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Request Agency Resignation" })]
								})
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3.5",
						children: [
							pendingRequest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-2xl bg-amber-500/15 border border-amber-400/50 space-y-2 shadow-md",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-black text-amber-200 uppercase tracking-wide",
												children: "Pending Application"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded-full bg-amber-400/25 border border-amber-400/50 text-[9px] font-black text-amber-200 uppercase",
											children: "Pending"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-white font-bold",
										children: [pendingRequest.agencyName || "Selected Host Agency", pendingRequest.agencyCode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "ml-1.5 text-[10px] font-mono text-amber-300",
											children: [
												"(",
												pendingRequest.agencyCode,
												")"
											]
										}) : null]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10.5px] text-zinc-200 leading-relaxed",
										children: [
											"Your Host Agency join request has been sent to Super Admin for review. Submitted",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-amber-200",
												children: pendingRequest.appliedDate
											}),
											". Agency membership and features will unlock only after Super Admin approves your request."
										]
									})
								]
							}),
							!pendingRequest && latestRejectedRequest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 rounded-2xl bg-rose-500/15 border border-rose-500/40 space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 text-rose-200 text-xs font-black",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-4 h-4 text-rose-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Previous Application Rejected" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded-full bg-rose-500/25 border border-rose-400/40 text-[9px] font-black text-rose-200 uppercase",
											children: "Rejected"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10.5px] text-zinc-200",
										children: ["Agency: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-white",
											children: latestRejectedRequest.agencyName || "Host Agency"
										})]
									}),
									latestRejectedRequest.rejectionReason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10.5px] text-rose-200/90 bg-black/25 px-2.5 py-1.5 rounded-xl border border-rose-500/20",
										children: ["Reason: ", latestRejectedRequest.rejectionReason]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-zinc-400",
										children: "You remain outside the agency and may apply to any active Host Agency below."
									})
								]
							}),
							!pendingRequest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-3 rounded-2xl bg-gradient-to-r from-amber-500/15 via-purple-500/10 to-transparent border border-amber-400/30 text-[11px] text-zinc-300 leading-snug",
								children: "Apply to an officially activated Alpha Mate Host Agency. Your request will be reviewed by Super Admin before membership becomes active."
							}),
							selectedAgency && !pendingRequest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleApply,
								className: "p-4 rounded-3xl bg-[#170B2F] border border-amber-400/50 space-y-3 animate-fade-in",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 pb-2 border-b border-white/10",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
												className: "text-xs font-black text-white truncate",
												children: ["Apply to ", selectedAgency.agencyName]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[10px] text-amber-300 font-mono",
												children: [
													"Code: ",
													selectedAgency.agencyCode,
													" • Tag: [",
													selectedAgency.agencyTag,
													"]"
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setSelectedAgency(null),
											className: "text-zinc-400 hover:text-white text-xs shrink-0 cursor-pointer",
											children: "Change"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[10.5px] font-bold text-zinc-300 block mb-1",
										children: "Your WhatsApp Contact"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: whatsapp,
										onChange: (e) => setWhatsapp(e.target.value),
										placeholder: "+92 300 1234567",
										className: "w-full h-10 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs text-white"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[10.5px] font-bold text-zinc-300 block mb-1",
										children: "Streaming Experience / Category"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: experience,
										onChange: (e) => setExperience(e.target.value),
										placeholder: "e.g. Singing, Chat Host, Gaming, PK Battler",
										className: "w-full h-10 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs text-white"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-[10.5px] font-bold text-zinc-300 block mb-1",
										children: [
											"Expected Weekly Live Hours (",
											expectedHours,
											" hrs/week)"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 10,
										max: 40,
										step: 2,
										value: expectedHours,
										onChange: (e) => setExpectedHours(parseInt(e.target.value, 10)),
										className: "w-full accent-amber-400"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-zinc-400 leading-snug",
										children: [
											"Status will be saved as ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-amber-300",
												children: "Pending"
											}),
											" until approved by Super Admin."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-2 pt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: submitting,
											onClick: () => setSelectedAgency(null),
											className: "flex-1 h-10 rounded-xl bg-white/10 text-xs font-bold text-zinc-300 cursor-pointer",
											children: "Back"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											disabled: submitting,
											className: "flex-[2] h-10 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 disabled:opacity-60 text-black font-black text-xs uppercase tracking-wider cursor-pointer shadow-md",
											children: submitting ? "Submitting..." : "Submit Application"
										})]
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block",
									children: [
										"Active Official Host Agencies (",
										allHostAgencies.length,
										")"
									]
								}), allHostAgencies.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-6 rounded-2xl bg-[#150A2B] border border-white/10 text-center space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-8 h-8 text-zinc-500 mx-auto" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-white",
											children: "No Active Host Agencies Available"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10.5px] text-zinc-400 leading-relaxed",
											children: "Active Official Host Agencies approved by Super Admin will appear here automatically."
										})
									]
								}) : allHostAgencies.map((agency) => {
									const hasValidWa = Boolean(agency.hasValidWhatsApp && agency.whatsappNumber);
									const isPendingForThis = pendingRequest?.agencyId === agency.agencyId;
									const hostCount = typeof agency.totalHosts === "number" ? agency.totalHosts : agency.activeHostsCount;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3.5 rounded-2xl bg-[#150A2B] hover:bg-[#1B0D36] border border-white/10 hover:border-amber-400/40 transition-all flex flex-col justify-between gap-3 shadow-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start justify-between gap-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5 min-w-0",
													children: [agency.logo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: agency.logo,
														alt: agency.agencyName,
														className: "w-11 h-11 rounded-xl object-cover border border-amber-400/60 shadow shrink-0"
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-11 h-11 rounded-xl bg-gradient-to-br from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white shadow font-black text-sm shrink-0",
														children: getAgencyInitials(agency.agencyName, agency.agencyTag)
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1.5 flex-wrap",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
																className: "text-xs sm:text-sm font-black text-white truncate",
																children: agency.agencyName
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "px-1.5 py-0.5 rounded bg-amber-400 text-black text-[8.5px] font-black uppercase",
																children: [
																	"[",
																	agency.agencyTag,
																	"]"
																]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2 text-[10px] text-zinc-300 mt-0.5 flex-wrap",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-0.5 font-mono text-amber-300",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hash, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: agency.agencyCode })]
															}), agency.ownerName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1 text-zinc-300 truncate",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-2.5 h-2.5 text-purple-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "truncate",
																	children: agency.ownerName
																})]
															})]
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[8.5px] font-black uppercase shrink-0",
													children: "Active"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-3 gap-1.5 text-[10px] pt-2 border-t border-white/5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1 text-zinc-300",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3 h-3 text-purple-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "truncate",
															children: [hostCount, " Hosts"]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1 text-zinc-300 justify-center",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "truncate",
															children: [agency.minWeeklyHours, "h/wk"]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1 text-zinc-300 justify-end",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-3 h-3 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "truncate",
															children: [100 - agency.defaultCommissionRate, "% Share"]
														})]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 pt-1",
												children: [hasValidWa && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handleWhatsAppContact(agency),
													className: "px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-200 text-[10.5px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: Boolean(pendingRequest),
													onClick: () => setSelectedAgency(agency),
													className: `flex-1 py-2 rounded-xl text-[10.5px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow transition-all ${isPendingForThis ? "bg-amber-400/20 border border-amber-400/50 text-amber-200 cursor-not-allowed" : pendingRequest ? "bg-white/10 text-zinc-400 cursor-not-allowed" : "bg-gradient-to-r from-amber-400 to-amber-600 text-black cursor-pointer hover:brightness-110 active:scale-95"}`,
													children: isPendingForThis ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pending Approval" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Join Agency" })] })
												})]
											})
										]
									}, agency.agencyId);
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-3.5 border-t border-white/10 bg-[#0F071B]/95 text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] text-zinc-400",
						children: "Alpha Mate Official Host Agency Network • Super Admin Verified"
					})
				})
			]
		})
	});
};
// src/components/modals/TopAchievementsModal.tsx
var TopAchievementsModal = ({ isOpen, onClose }) => {
	const { currentUser, equipFrame, equipHonorTitle, openBadgesModal, userHistoricalStats } = useApp();
	const [activeTab, setActiveTab] = (0, import_react.useState)("overview");
	const [feedback, setFeedback] = (0, import_react.useState)(null);
	if (!isOpen) return null;
	const showNotice = (msg) => {
		setFeedback(msg);
		setTimeout(() => setFeedback(null), 2500);
	};
	const currentFrameId = currentUser.activeFrame || "golden_dragon";
	const currentTag = currentUser.activeHonorTitle || "[VICTOR]";
	const avatarFrames = [
		{
			id: "golden_dragon",
			name: "Royal Sovereign Golden Dragon",
			description: "Ancient auric dragon aura with pulsating flames",
			color: "from-amber-400 via-yellow-500 to-amber-600",
			glow: "shadow-amber-500/50",
			borderColor: "border-amber-400",
			icon: "🐉",
			tier: "Mythic"
		},
		{
			id: "cyber_neon",
			name: "Cyber Neon Pulse Ring",
			description: "Dual electric cyan & violet futuristic halo",
			color: "from-cyan-400 via-fuchsia-500 to-purple-600",
			glow: "shadow-fuchsia-500/50",
			borderColor: "border-cyan-400",
			icon: "⚡",
			tier: "Legendary"
		},
		{
			id: "diamond_crown",
			name: "Imperial Diamond Crown",
			description: "Glittering crystalline crest for supreme patrons",
			color: "from-sky-300 via-blue-400 to-indigo-500",
			glow: "shadow-sky-400/50",
			borderColor: "border-sky-300",
			icon: "👑",
			tier: "Imperial"
		},
		{
			id: "phoenix_blaze",
			name: "Blazing Phoenix Wings",
			description: "Flaming immortal feathers ignited by PK victories",
			color: "from-rose-500 via-orange-500 to-amber-400",
			glow: "shadow-orange-500/50",
			borderColor: "border-rose-500",
			icon: "🔥",
			tier: "Master"
		},
		{
			id: "astral_sovereign",
			name: "Celestial Astral Shield",
			description: "Cosmic astral shield with starlight sparkles",
			color: "from-purple-500 via-violet-600 to-indigo-700",
			glow: "shadow-purple-500/50",
			borderColor: "border-purple-400",
			icon: "🛡️",
			tier: "Elite"
		}
	];
	const honorTags = [
		{
			id: "tag_victor",
			tag: "[VICTOR]",
			title: "Supreme Battle Victor",
			subtitle: "Awarded for continuous PK Battle victories and arena dominance",
			color: "text-amber-300",
			border: "border-amber-400/40",
			bg: "bg-amber-400/10",
			icon: "⚔️"
		},
		{
			id: "tag_warrior",
			tag: "[WARRIOR]",
			title: "Grand Arena Warrior",
			subtitle: "Achieved 100+ Live Battle Victories with high combat rating",
			color: "text-rose-300",
			border: "border-rose-400/40",
			bg: "bg-rose-400/10",
			icon: "🛡️"
		},
		{
			id: "tag_conqueror",
			tag: "[CONQUEROR]",
			title: "Seasonal Tourney Conqueror",
			subtitle: "Ranked in Top 1% Global Party PK Champion Leaderboards",
			color: "text-purple-300",
			border: "border-purple-400/40",
			bg: "bg-purple-400/10",
			icon: "🏆"
		},
		{
			id: "tag_legend",
			tag: "[LEGEND]",
			title: "King of Kings Sovereign",
			subtitle: "Highest tier recognition for royal community patrons",
			color: "text-yellow-300",
			border: "border-yellow-400/40",
			bg: "bg-yellow-400/10",
			icon: "👑"
		},
		{
			id: "tag_star",
			tag: "[STAR HOST]",
			title: "Certified Alpha Star",
			subtitle: "Official host with certified quality broadcast status",
			color: "text-cyan-300",
			border: "border-cyan-400/40",
			bg: "bg-cyan-400/10",
			icon: "⭐"
		}
	];
	const handleEquipFrame = (id, name) => {
		equipFrame(id);
		showNotice(`Equipped "${name}" frame to your profile!`);
	};
	const handleEquipTag = (tag) => {
		equipHonorTitle(tag);
		showNotice(`Equipped honor tag "${tag}" to your identity!`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-[#110822] border border-[#A855F7]/40 shadow-2xl max-h-[90vh] flex flex-col overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative p-5 pb-4 bg-gradient-to-r from-[#2B104E] via-[#1A0A33] to-[#120524] border-b border-[#A855F7]/25",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: onClose,
							className: "absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 p-0.5 shadow-lg shadow-amber-500/20 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-full h-full rounded-[14px] bg-[#160A2A] flex items-center justify-center text-amber-300",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-6 h-6" })
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-black text-white",
									children: "Top Achievements"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-black border border-amber-400/30 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HONOR HALL" })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-400 mt-0.5",
								children: "Warrior & Victor Status • Equip Badges & Avatar Frames"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 p-3 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: safeImageSrc(currentUser.avatar, DEFAULT_AVATAR_URL),
										alt: currentUser.displayName,
										className: "w-12 h-12 rounded-full object-cover border-2 border-amber-400 shadow-md"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute -bottom-1 -right-1 text-xs",
										children: avatarFrames.find((f) => f.id === currentFrameId)?.icon || "🐉"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 flex-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-black text-white truncate",
											children: currentUser.displayName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-300 text-[10px] font-black border border-amber-400/40",
											children: currentTag
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-zinc-400 mt-0.5 truncate",
										children: ["Active Frame: ", avatarFrames.find((f) => f.id === currentFrameId)?.name || "Royal Dragon"]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[9px] uppercase tracking-wider text-emerald-400 font-bold block",
									children: [
										"Lv.",
										currentUser.level,
										" ",
										currentUser.vipTier > 0 ? `• VIP ${currentUser.vipTier}` : ""
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-black text-white font-mono",
									children: [Object.keys(userHistoricalStats.earnedBadges || {}).length, " Badges"]
								})]
							})]
						}),
						feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 p-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs font-bold text-center animate-in fade-in duration-150",
							children: feedback
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center border-b border-white/10 px-4 pt-2 bg-[#0E061B]",
					children: [
						{
							id: "overview",
							label: "Combat & Honors",
							icon: Swords
						},
						{
							id: "frames",
							label: "Avatar Frames",
							icon: Sparkles
						},
						{
							id: "tags",
							label: "Honor Tags",
							icon: Award
						}
					].map((tab) => {
						const isActive = activeTab === tab.id;
						const TabIcon = tab.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setActiveTab(tab.id),
							className: `flex-1 py-2.5 text-xs font-bold border-b-2 transition-all flex items-center justify-center gap-1.5 cursor-pointer ${isActive ? "border-amber-400 text-amber-300" : "border-transparent text-zinc-400 hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabIcon, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label })]
						}, tab.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto p-4 space-y-4",
					children: [
						activeTab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-2xl bg-gradient-to-r from-[#200A38] via-[#17082A] to-[#10041F] border border-amber-400/30",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between mb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-black uppercase text-amber-300 tracking-wider flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Activity & Honor Record" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20",
											children: userHistoricalStats.bestLeaderboardRank ? `Best Rank #${userHistoricalStats.bestLeaderboardRank}` : "Active Challenger"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-3 gap-2 text-center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2.5 rounded-xl bg-black/40 border border-white/5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-lg font-black text-white font-mono",
													children: userHistoricalStats.totalGiftsSentCount.toLocaleString()
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[9.5px] text-zinc-400 uppercase font-bold mt-0.5",
													children: "Gifts Sent"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2.5 rounded-xl bg-black/40 border border-white/5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-lg font-black text-amber-400 font-mono",
													children: [userHistoricalStats.maxDailyStreak, " Days"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[9.5px] text-zinc-400 uppercase font-bold mt-0.5",
													children: "Best Streak 🔥"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2.5 rounded-xl bg-black/40 border border-white/5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-lg font-black text-emerald-400 font-mono",
													children: [userHistoricalStats.totalActiveMinutes.toLocaleString(), "m"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[9.5px] text-zinc-400 uppercase font-bold mt-0.5",
													children: "Active Time"
												})]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-zinc-300",
												children: "Level XP Progression"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono font-bold text-amber-300",
												children: [
													"Lv.",
													currentUser.level,
													" (",
													currentUser.xp.toLocaleString(),
													" / ",
													currentUser.nextLevelXp.toLocaleString(),
													" XP)"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full h-2 rounded-full bg-black/60 overflow-hidden border border-white/10",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-full bg-gradient-to-r from-amber-400 via-rose-500 to-purple-600 rounded-full transition-all",
												style: { width: `${Math.min(100, Math.max(4, Math.round(currentUser.xp / Math.max(1, currentUser.nextLevelXp) * 100)))}%` }
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] text-zinc-400",
											children: [
												"Earned ",
												userHistoricalStats.totalDiamondsEarned.toLocaleString(),
												" 💎 Diamonds & ",
												userHistoricalStats.postsCreatedCount,
												" Moments published."
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xs font-black uppercase tracking-wider text-zinc-300 mb-2",
									children: "Equipped Honors On Identity"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-xl bg-[#1C0D30] border border-amber-400/40 flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xl",
													children: "⚔️"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xs font-bold text-white flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Active Tag: ", currentTag] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[9px] px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-300 font-bold",
														children: "Active"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] text-zinc-400",
													children: "Displayed next to your username in party rooms"
												})] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => setActiveTab("tags"),
												className: "px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[10.5px] font-bold cursor-pointer",
												children: "Change Tag"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-xl bg-[#1C0D30] border border-purple-400/40 flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xl",
													children: "🐉"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xs font-bold text-white flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Frame: ", avatarFrames.find((f) => f.id === currentFrameId)?.name || "Royal Dragon"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[9px] px-1.5 py-0.2 rounded bg-purple-400/20 text-purple-300 font-bold",
														children: "Active"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] text-zinc-400",
													children: "Glowing avatar frame shown across live feeds"
												})] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => setActiveTab("frames"),
												className: "px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[10.5px] font-bold cursor-pointer",
												children: "Change Frame"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-xl bg-[#1C0D30] border border-pink-400/40 flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-8 h-8 rounded-lg bg-pink-500/20 border border-pink-400/30 flex items-center justify-center shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-4 h-4 text-pink-300" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-xs font-bold text-white flex items-center gap-1.5 flex-wrap",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Historical Profile Badges" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserBadgeStrip, {
															badgeIds: userHistoricalStats.equippedBadgeIds,
															earnedBadges: userHistoricalStats.earnedBadges,
															size: "xs"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[10px] text-zinc-400 truncate",
														children: "Top Contributor, Gift King, Party Attendee & more"
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													onClose();
													openBadgesModal();
												},
												className: "px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-[10.5px] font-bold flex items-center gap-1 shrink-0 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Badge Vault" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
											})]
										})
									]
								})] })
							]
						}),
						activeTab === "frames" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400 mb-1",
								children: "Choose any unlocked avatar frame to equip directly on your profile and party seats:"
							}), avatarFrames.map((frame) => {
								const isEquipped = currentFrameId === frame.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${isEquipped ? "bg-[#200B3B] border-amber-400/80 shadow-lg shadow-amber-500/10" : "bg-white/5 border-white/10 hover:border-white/20"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `w-12 h-12 rounded-2xl bg-gradient-to-tr ${frame.color} p-0.5 shadow-md ${frame.glow} shrink-0 flex items-center justify-center`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-full h-full rounded-[14px] bg-[#140A28] flex items-center justify-center text-xl",
												children: frame.icon
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "text-xs font-black text-white truncate",
													children: frame.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[9px] px-1.5 py-0.2 rounded bg-white/10 text-amber-300 font-bold shrink-0",
													children: frame.tier
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] text-zinc-400 mt-0.5 line-clamp-1",
												children: frame.description
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleEquipFrame(frame.id, frame.name),
										className: `px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1 ${isEquipped ? "bg-amber-400 text-black shadow-md shadow-amber-400/20 font-black" : "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white hover:brightness-110 active:scale-95"}`,
										children: isEquipped ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Equipped" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Equip" })
									})]
								}, frame.id);
							})]
						}),
						activeTab === "tags" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400 mb-1",
								children: "Select your proudest honor tag to display beside your name across all public rooms:"
							}), honorTags.map((t) => {
								const isEquipped = currentTag === t.tag;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${isEquipped ? "bg-[#200B3B] border-amber-400/80 shadow-lg shadow-amber-500/10" : "bg-white/5 border-white/10 hover:border-white/20"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-10 h-10 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center text-lg shrink-0",
											children: t.icon
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `px-2 py-0.5 rounded-md font-mono text-xs font-black border ${t.border} ${t.bg} ${t.color}`,
													children: t.tag
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold text-white truncate",
													children: t.title
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] text-zinc-400 mt-1 line-clamp-1",
												children: t.subtitle
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleEquipTag(t.tag),
										className: `px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1 ${isEquipped ? "bg-amber-400 text-black shadow-md shadow-amber-400/20 font-black" : "bg-gradient-to-r from-amber-500 to-amber-600 text-black hover:brightness-110 active:scale-95"}`,
										children: isEquipped ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Equip Tag" })
									})]
								}, t.id);
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-3.5 bg-[#0A0414] border-t border-white/10 text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-300 hover:text-white text-xs font-bold cursor-pointer transition-colors",
						children: "Done"
					})
				})
			]
		})
	});
};
// src/components/brand/LevelBadgeTag.tsx
/**
* 10 Distinct Level Badge Tiers for Levels 1 to 100:
* Every 10 levels the badge shape, tier color, ornamentations, and jewels enhance progressively.
*/
var LEVEL_100_TIERS = [
	{
		tierGroup: 0,
		name: "Normal",
		minLevel: 0,
		maxLevel: 0,
		badgeSymbol: "🛡️",
		gradientBg: "from-[#1E293B] via-[#334155] to-[#0F172A]",
		borderColor: "border-slate-500/40",
		glowShadow: "shadow-[0_0_10px_rgba(100,116,139,0.3)]",
		textColor: "text-slate-300",
		icon: Shield,
		shapeStyle: "rounded-xl",
		starsCount: 1,
		bannerText: "NORMAL"
	},
	{
		tierGroup: 1,
		name: "Bronze",
		minLevel: 1,
		maxLevel: 9,
		badgeSymbol: "🥉",
		gradientBg: "from-[#8C5523] via-[#B46A34] to-[#593311]",
		borderColor: "border-[#CD7F32]/80",
		glowShadow: "shadow-[0_0_15px_rgba(205,127,50,0.45)]",
		textColor: "text-amber-200",
		icon: Award,
		shapeStyle: "rounded-xl",
		starsCount: 2,
		bannerText: "BRONZE"
	},
	{
		tierGroup: 2,
		name: "Silver",
		minLevel: 10,
		maxLevel: 19,
		badgeSymbol: "🥈",
		gradientBg: "from-[#475569] via-[#94A3B8] to-[#334155]",
		borderColor: "border-slate-200/90",
		glowShadow: "shadow-[0_0_18px_rgba(226,232,240,0.55)]",
		textColor: "text-white",
		icon: Star,
		shapeStyle: "rounded-xl",
		starsCount: 3,
		bannerText: "SILVER"
	},
	{
		tierGroup: 3,
		name: "Gold",
		minLevel: 20,
		maxLevel: 29,
		badgeSymbol: "🥇",
		gradientBg: "from-[#B45309] via-[#F59E0B] to-[#78350F]",
		borderColor: "border-amber-300",
		glowShadow: "shadow-[0_0_20px_rgba(245,158,11,0.6)]",
		textColor: "text-yellow-100",
		icon: Trophy,
		shapeStyle: "rounded-xl",
		starsCount: 4,
		bannerText: "GOLD"
	},
	{
		tierGroup: 4,
		name: "Platinum",
		minLevel: 30,
		maxLevel: 39,
		badgeSymbol: "💠",
		gradientBg: "from-[#0369A1] via-[#0284C7] to-[#0C4A6E]",
		borderColor: "border-sky-400",
		glowShadow: "shadow-[0_0_22px_rgba(56,189,248,0.6)]",
		textColor: "text-sky-100",
		icon: Diamond,
		shapeStyle: "rounded-xl",
		starsCount: 5,
		bannerText: "PLATINUM"
	},
	{
		tierGroup: 5,
		name: "Sapphire",
		minLevel: 40,
		maxLevel: 49,
		badgeSymbol: "🔷",
		gradientBg: "from-[#1E3A8A] via-[#2563EB] to-[#172554]",
		borderColor: "border-blue-400",
		glowShadow: "shadow-[0_0_24px_rgba(59,130,246,0.7)]",
		textColor: "text-blue-100",
		icon: Diamond,
		shapeStyle: "rounded-xl",
		starsCount: 6,
		bannerText: "SAPPHIRE"
	},
	{
		tierGroup: 6,
		name: "Emerald",
		minLevel: 50,
		maxLevel: 59,
		badgeSymbol: "🟢",
		gradientBg: "from-[#065F46] via-[#10B981] to-[#064E3B]",
		borderColor: "border-emerald-300",
		glowShadow: "shadow-[0_0_25px_rgba(16,185,129,0.7)]",
		textColor: "text-emerald-100",
		icon: Flame,
		shapeStyle: "rounded-xl",
		starsCount: 7,
		bannerText: "EMERALD"
	},
	{
		tierGroup: 7,
		name: "Ruby",
		minLevel: 60,
		maxLevel: 69,
		badgeSymbol: "🔴",
		gradientBg: "from-[#991B1B] via-[#EF4444] to-[#7F1D1D]",
		borderColor: "border-red-400",
		glowShadow: "shadow-[0_0_28px_rgba(239,68,68,0.75)]",
		textColor: "text-red-100",
		icon: Sparkles,
		shapeStyle: "rounded-xl",
		starsCount: 8,
		bannerText: "RUBY"
	},
	{
		tierGroup: 8,
		name: "Amethyst",
		minLevel: 70,
		maxLevel: 79,
		badgeSymbol: "🔮",
		gradientBg: "from-[#581C87] via-[#9333EA] to-[#3B0764]",
		borderColor: "border-purple-400",
		glowShadow: "shadow-[0_0_28px_rgba(168,85,247,0.75)]",
		textColor: "text-purple-100",
		icon: Sparkles,
		shapeStyle: "rounded-xl",
		starsCount: 8,
		bannerText: "AMETHYST"
	},
	{
		tierGroup: 9,
		name: "Diamond",
		minLevel: 80,
		maxLevel: 89,
		badgeSymbol: "💎",
		gradientBg: "from-[#0E7490] via-[#06B6D4] to-[#164E63]",
		borderColor: "border-cyan-300",
		glowShadow: "shadow-[0_0_30px_rgba(6,182,212,0.8)]",
		textColor: "text-cyan-100",
		icon: Diamond,
		shapeStyle: "rounded-xl",
		starsCount: 9,
		bannerText: "DIAMOND"
	},
	{
		tierGroup: 10,
		name: "Master",
		minLevel: 90,
		maxLevel: 99,
		badgeSymbol: "👑",
		gradientBg: "from-[#581C87] via-[#A855F7] to-[#F59E0B]",
		borderColor: "border-amber-300",
		glowShadow: "shadow-[0_0_35px_rgba(245,158,11,0.85)]",
		textColor: "text-yellow-200",
		icon: Crown,
		shapeStyle: "rounded-xl",
		starsCount: 9,
		bannerText: "MASTER"
	},
	{
		tierGroup: 11,
		name: "Legend",
		minLevel: 100,
		maxLevel: 100,
		badgeSymbol: "✨",
		gradientBg: "from-[#4C0519] via-[#A855F7] to-[#F59E0B]",
		borderColor: "border-yellow-300",
		glowShadow: "shadow-[0_0_40px_rgba(251,191,36,0.95)]",
		textColor: "text-yellow-200",
		icon: Crown,
		shapeStyle: "rounded-xl",
		starsCount: 10,
		bannerText: "LEGEND"
	}
];
var getLevelTierMeta = (level) => {
	const safeLvl = Math.max(0, Math.min(100, Math.floor(level || 0)));
	if (safeLvl === 0) return LEVEL_100_TIERS[0];
	if (safeLvl <= 9) return LEVEL_100_TIERS[1];
	if (safeLvl <= 19) return LEVEL_100_TIERS[2];
	if (safeLvl <= 29) return LEVEL_100_TIERS[3];
	if (safeLvl <= 39) return LEVEL_100_TIERS[4];
	if (safeLvl <= 49) return LEVEL_100_TIERS[5];
	if (safeLvl <= 59) return LEVEL_100_TIERS[6];
	if (safeLvl <= 69) return LEVEL_100_TIERS[7];
	if (safeLvl <= 79) return LEVEL_100_TIERS[8];
	if (safeLvl <= 89) return LEVEL_100_TIERS[9];
	if (safeLvl <= 99) return LEVEL_100_TIERS[10];
	return LEVEL_100_TIERS[11];
};
var LevelBadgeTag = ({ level, size = "hero", className = "", onClick, showText = true }) => {
	const safeLvl = Math.max(0, Math.min(100, Math.floor(level || 0)));
	const tier = getLevelTierMeta(safeLvl);
	if (size === "icon") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		onClick,
		className: `inline-flex items-center justify-center cursor-pointer active:scale-95 transition-transform ${className}`,
		title: `Level ${safeLvl} • ${tier.name}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
			level: safeLvl,
			size: "sm"
		})
	});
	if (size === "xs" || size === "sm") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		onClick,
		className: `inline-flex items-center gap-1 cursor-pointer select-none active:scale-95 transition-transform ${className}`,
		title: `Level ${safeLvl} • ${tier.name}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
			level: safeLvl,
			size
		})
	});
	if (size === "hero") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		onClick,
		className: `relative inline-flex items-center gap-2.5 p-1.5 pr-3 rounded-2xl bg-black/40 border border-white/10 hover:border-amber-400/40 shadow-lg cursor-pointer active:scale-95 transition-all select-none group ${className}`,
		title: `Level ${safeLvl} • ${tier.name} Tier Badge (Tap to view 0-100 roadmap)`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative shrink-0 transition-transform duration-300 group-hover:scale-105",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
				level: safeLvl,
				size: "lg"
			})
		}), showText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col text-left leading-tight pr-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-sm font-black text-white tracking-wide drop-shadow",
					children: ["Level ", safeLvl]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-md text-amber-300 bg-amber-400/15 border border-amber-400/30 shadow-xs",
					children: tier.bannerText
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-[10px] text-zinc-300 font-medium mt-0.5",
				children: [tier.name, " Insignia →"]
			})]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		onClick,
		className: `inline-flex items-center gap-1.5 px-2 py-1 rounded-xl bg-black/40 border border-white/10 hover:border-white/20 shadow-md cursor-pointer active:scale-95 transition-all select-none group ${className}`,
		title: `Level ${safeLvl} • ${tier.name}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
			level: safeLvl,
			size: "md"
		}), showText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-xs font-black text-white",
				children: ["Lv.", safeLvl]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[9px] font-bold text-amber-300 uppercase",
				children: tier.bannerText
			})]
		})]
	});
};
// src/screens/UserProfileScreen.tsx
var DEFAULT_COVER_SLIDES = [
	{
		id: "stage_dj",
		title: "ALPHA ARENA • LIVE DJ NIGHT",
		subtitle: "Electronic Beats & Neon Lasers",
		tag: "NOW LIVE",
		gradient: "from-[#3B0764] via-[#1E113A] to-[#0A0515]",
		ambientColor: "#A855F7"
	},
	{
		id: "cyber_festival",
		title: "CYBER METROPOLIS 2026",
		subtitle: "PK Battle Global Championship",
		tag: "FEATURED",
		gradient: "from-[#4C1D95] via-[#2E1065] to-[#0B0314]",
		ambientColor: "#EC4899"
	},
	{
		id: "royal_lounge",
		title: "ROYAL VIP CLUB LOUNGE",
		subtitle: "Exclusive Privileges & Golden Aura",
		tag: "VIP ONLY",
		gradient: "from-[#701A75] via-[#2A0845] to-[#090510]",
		ambientColor: "#F59E0B"
	}
];
var UserProfileScreen = () => {
	const { currentUser, setCurrentScreen, coins, diamonds, videos, updateUserProfile, openLeaderboard, openBadgesModal, userHistoricalStats, savedAccounts, maxSavedAccounts, setShowAccountSwitcherModal, isEmailVerified, hostAgencyMembership, followingUserIds, followerUserIds } = useApp();
	const liveFollowingCount = Math.max(followingUserIds.length, 0);
	const liveFollowersCount = Math.max(followerUserIds.length, 0);
	const liveFriendsCount = (0, import_react.useMemo)(() => followingUserIds.filter((id) => followerUserIds.includes(id)).length, [followingUserIds, followerUserIds]);
	const [activeTab, setActiveTab] = (0, import_react.useState)("videos");
	const [copiedId, setCopiedId] = (0, import_react.useState)(false);
	const [showEditModal, setShowEditModal] = (0, import_react.useState)(false);
	const [showShareModal, setShowShareModal] = (0, import_react.useState)(false);
	const [showCoverModal, setShowCoverModal] = (0, import_react.useState)(false);
	const [showVerificationInfoModal, setShowVerificationInfoModal] = (0, import_react.useState)(false);
	const [playingVideo, setPlayingVideo] = (0, import_react.useState)(null);
	const isGreenTickActive = Boolean(isEmailVerified || currentUser.isAccountVerified || currentUser.greenTick || currentUser.emailOtpVerified || currentUser.emailVerified || currentUser.authProvider === "google");
	const isBlueTickActive = Boolean(currentUser.isVerified);
	const [showJoinAgencyModal, setShowJoinAgencyModal] = (0, import_react.useState)(false);
	const [showTopAchievementsModal, setShowTopAchievementsModal] = (0, import_react.useState)(false);
	const [showShortcutModal, setShowShortcutModal] = (0, import_react.useState)(null);
	const [currentSlideIndex, setCurrentSlideIndex] = (0, import_react.useState)(0);
	const [isCoverPaused, setIsCoverPaused] = (0, import_react.useState)(false);
	const galleryInputRef = (0, import_react.useRef)(null);
	const cameraInputRef = (0, import_react.useRef)(null);
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	const showToast = (msg) => {
		setToastMessage(msg);
		setTimeout(() => setToastMessage(null), 2500);
	};
	(0, import_react.useEffect)(() => {
		if (currentUser.coverImage || isCoverPaused) return;
		const interval = setInterval(() => {
			setCurrentSlideIndex((prev) => (prev + 1) % DEFAULT_COVER_SLIDES.length);
		}, 5e3);
		return () => clearInterval(interval);
	}, [currentUser.coverImage, isCoverPaused]);
	const handleCopyId = async () => {
		await copyToClipboard(currentUser.uniqueId);
		setCopiedId(true);
		showToast(`Copied ID: ${currentUser.uniqueId}`);
		setTimeout(() => setCopiedId(false), 2e3);
	};
	const handleCoverFileUpload = async (e) => {
		const file = e.target.files?.[0];
		if (file) try {
			const compressed = await compressImage(file, 800, 450, .75);
			updateUserProfile({ coverImage: compressed });
			showToast("Cover photo updated successfully!");
			setShowCoverModal(false);
		} catch {
			showToast("Error processing cover image. Please choose another.");
		}
	};
	const handleResetCover = () => {
		updateUserProfile({ coverImage: void 0 });
		showToast("Reset to animated DJ stage cover");
		setShowCoverModal(false);
	};
	const [myCreatorReels, setMyCreatorReels] = (0, import_react.useState)([]);
	const effectiveUid = auth.currentUser?.uid || currentUser.id;
	(0, import_react.useEffect)(() => {
		if (!effectiveUid) {
			setMyCreatorReels([]);
			return;
		}
		const unsub = subscribeToCreatorReels(effectiveUid, (reels) => {
			setMyCreatorReels(reels);
		});
		return () => {
			try {
				unsub();
			} catch {}
		};
	}, [effectiveUid]);
	const myVideos = (0, import_react.useMemo)(() => {
		const isVideoPostType = (pt) => !pt || pt === "video";
		const contextOwned = videos.filter((v) => (v.user.id === currentUser.id || v.user.id === effectiveUid || v.user.username === currentUser.username) && isVideoPostType(v.postType));
		const byId = /* @__PURE__ */ new Map();
		contextOwned.forEach((v) => {
			byId.set(v.id, v);
		});
		myCreatorReels.forEach((reel) => {
			if (!isVideoPostType(reel.postType)) return;
			const existing = byId.get(reel.id);
			if (existing) byId.set(reel.id, {
				...existing,
				likes: Math.max(0, Number(reel.likesCount ?? existing.likes ?? 0)),
				commentsCount: Math.max(0, Number(reel.commentsCount ?? existing.commentsCount ?? 0)),
				viewsCount: Math.max(0, Number(reel.viewsCount ?? existing.viewsCount ?? 0)),
				sharesCount: Math.max(0, Number(reel.sharesCount ?? existing.sharesCount ?? 0))
			});
			else byId.set(reel.id, {
				id: reel.id,
				user: {
					...currentUser,
					id: reel.creator?.id || reel.uid || currentUser.id,
					displayName: reel.creator?.displayName || currentUser.displayName,
					username: reel.creator?.username || currentUser.username,
					avatar: reel.creator?.avatar || currentUser.avatar
				},
				title: reel.title || reel.caption || "Moment",
				description: reel.caption || "",
				videoUrl: reel.videoUrl,
				videoKey: reel.videoKey,
				thumbnail: reel.thumbnailUrl || currentUser.avatar,
				likes: Math.max(0, Number(reel.likesCount || 0)),
				commentsCount: Math.max(0, Number(reel.commentsCount || 0)),
				viewsCount: Math.max(0, Number(reel.viewsCount || 0)),
				sharesCount: Math.max(0, Number(reel.sharesCount || 0)),
				musicTitle: reel.musicTitle,
				musicArtist: reel.musicArtist,
				isLiked: false,
				tags: Array.isArray(reel.tags) ? reel.tags : [],
				timestamp: reel.createdAt ? new Date(reel.createdAt).toLocaleDateString() : "Just now",
				postType: "video"
			});
		});
		return Array.from(byId.values());
	}, [
		videos,
		myCreatorReels,
		currentUser,
		effectiveUid
	]);
	const myPosts = (0, import_react.useMemo)(() => {
		const isRichPostType = (pt) => pt === "post" || pt === "photo" || pt === "text";
		const contextPosts = videos.filter((v) => (v.user.id === currentUser.id || v.user.id === effectiveUid || v.user.username === currentUser.username) && isRichPostType(v.postType));
		const byId = /* @__PURE__ */ new Map();
		contextPosts.forEach((p) => byId.set(p.id, p));
		myCreatorReels.forEach((reel) => {
			if (!isRichPostType(reel.postType)) return;
			const existing = byId.get(reel.id);
			if (existing) byId.set(reel.id, {
				...existing,
				likes: Math.max(0, Number(reel.likesCount ?? existing.likes ?? 0)),
				commentsCount: Math.max(0, Number(reel.commentsCount ?? existing.commentsCount ?? 0)),
				viewsCount: Math.max(0, Number(reel.viewsCount ?? existing.viewsCount ?? 0)),
				sharesCount: Math.max(0, Number(reel.sharesCount ?? existing.sharesCount ?? 0))
			});
			else byId.set(reel.id, {
				id: reel.id,
				user: {
					...currentUser,
					id: reel.creator?.id || reel.uid || currentUser.id,
					displayName: reel.creator?.displayName || currentUser.displayName,
					username: reel.creator?.username || currentUser.username,
					avatar: reel.creator?.avatar || currentUser.avatar
				},
				title: reel.title || reel.caption || "Post",
				description: reel.caption || "",
				videoUrl: reel.videoUrl || "",
				videoKey: reel.videoKey || "",
				thumbnail: reel.thumbnailUrl || reel.attachedPhotoUrl || reel.photoUrls?.[0] || currentUser.avatar,
				photoUrls: reel.photoUrls,
				attachedPhotoUrl: reel.attachedPhotoUrl,
				textContent: reel.textContent,
				isTextOnPhoto: reel.isTextOnPhoto,
				backgroundColor: reel.backgroundColor,
				fontStyle: reel.fontStyle,
				likes: Math.max(0, Number(reel.likesCount || 0)),
				commentsCount: Math.max(0, Number(reel.commentsCount || 0)),
				viewsCount: Math.max(0, Number(reel.viewsCount || 0)),
				sharesCount: Math.max(0, Number(reel.sharesCount || 0)),
				musicTitle: reel.musicTitle,
				musicArtist: reel.musicArtist,
				isLiked: false,
				tags: Array.isArray(reel.tags) ? reel.tags : [],
				timestamp: reel.createdAt ? new Date(reel.createdAt).toLocaleDateString() : "Just now",
				postType: reel.postType || "post"
			});
		});
		return Array.from(byId.values());
	}, [
		videos,
		myCreatorReels,
		currentUser,
		effectiveUid
	]);
	const { totalProfileLikes, totalProfileViews, totalProfileComments } = (0, import_react.useMemo)(() => {
		return [...myVideos, ...myPosts].reduce((acc, item) => ({
			totalProfileLikes: acc.totalProfileLikes + Math.max(0, Number(item.likes || 0)),
			totalProfileViews: acc.totalProfileViews + Math.max(0, Number(item.viewsCount || 0)),
			totalProfileComments: acc.totalProfileComments + Math.max(0, Number(item.commentsCount || 0))
		}), {
			totalProfileLikes: 0,
			totalProfileViews: 0,
			totalProfileComments: 0
		});
	}, [myVideos, myPosts]);
	const formatCompactStat = (value) => {
		const safe = Math.max(0, Math.floor(value || 0));
		if (safe >= 1e6) return `${(safe / 1e6).toFixed(1)}M`;
		if (safe >= 1e3) return `${(safe / 1e3).toFixed(1)}k`;
		return safe.toLocaleString();
	};
	const likedVideos = (0, import_react.useMemo)(() => videos.filter((v) => v.isLiked), [videos]);
	const [savedVideoIds, setSavedVideoIds] = (0, import_react.useState)(/* @__PURE__ */ new Set(["vid_02", "vid_04"]));
	const savedVideos = videos.filter((v) => savedVideoIds.has(v.id));
	const [privateVideos, setPrivateVideos] = (0, import_react.useState)([{
		id: "priv_01",
		title: "Voice Note Rehearsal & Vocal Warmup 🔒",
		thumbnail: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80",
		date: "Only you can see this",
		duration: "0:45"
	}, {
		id: "priv_02",
		title: "Solo PK Battle Strategy Draft 🔒",
		thumbnail: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=400&q=80",
		date: "Private vault • Encrypted",
		duration: "1:12"
	}]);
	const soundwaveHeights = [
		18,
		36,
		62,
		44,
		78,
		55,
		92,
		68,
		85,
		42,
		65,
		38,
		72,
		50,
		80,
		40
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full h-full pb-24 bg-[#09070F] text-white overflow-y-auto overscroll-contain selection:bg-[#9333EA] selection:text-white",
		children: [
			toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#1F1138]/95 border border-[#A855F7]/40 text-white text-xs font-semibold shadow-2xl backdrop-blur-md flex items-center gap-2 animate-bounce",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: toastMessage })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: galleryInputRef,
				type: "file",
				accept: "image/*",
				className: "hidden",
				onChange: handleCoverFileUpload
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: cameraInputRef,
				type: "file",
				accept: "image/*",
				capture: "environment",
				className: "hidden",
				onChange: handleCoverFileUpload
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-full h-72 sm:h-80 overflow-hidden select-none",
				onMouseEnter: () => setIsCoverPaused(true),
				onMouseLeave: () => setIsCoverPaused(false),
				children: [
					safeImageSrc(currentUser.coverImage) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full h-full",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: safeImageSrc(currentUser.coverImage),
							alt: "Profile Cover",
							className: "w-full h-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-[#09070F] via-black/40 to-black/30" })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full h-full",
						children: [
							DEFAULT_COVER_SLIDES.map((slide, idx) => {
								const isActive = idx === currentSlideIndex;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `absolute inset-0 transition-opacity duration-1000 ease-in-out bg-gradient-to-br ${slide.gradient} ${isActive ? "opacity-100 z-10" : "opacity-0 z-0"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-10 -left-10 w-72 h-72 rounded-full bg-[#7928CA]/30 blur-3xl pointer-events-none animate-pulse" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/4 -right-10 w-80 h-80 rounded-full bg-[#EC4899]/25 blur-3xl pointer-events-none animate-pulse" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-10 left-1/3 w-64 h-64 rounded-full bg-[#9333EA]/35 blur-3xl pointer-events-none" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute inset-0 opacity-15 pointer-events-none",
											style: {
												backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.15) 1px, transparent 1px)`,
												backgroundSize: "24px 24px"
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute inset-x-0 bottom-0 h-40 flex items-end justify-between px-6 pointer-events-none opacity-40",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-end gap-1.5 h-28",
												children: soundwaveHeights.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-1.5 rounded-t-full bg-gradient-to-t from-[#7928CA] via-[#EC4899] to-[#F59E0B]",
													style: {
														height: `${h * (i % 3 + 1.2) % 100}%`,
														animation: `pulse 1.${i % 5 + 2}s infinite alternate ease-in-out`
													}
												}, `left-eq-${i}`))
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-end gap-1.5 h-28",
												children: soundwaveHeights.slice().reverse().map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-1.5 rounded-t-full bg-gradient-to-t from-[#EC4899] via-[#9333EA] to-[#38BDF8]",
													style: {
														height: `${h * (i % 4 + 1.1) % 100}%`,
														animation: `pulse 1.${i % 4 + 3}s infinite alternate ease-in-out`
													}
												}, `right-eq-${i}`))
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute top-16 left-5 right-5 z-20 flex items-center justify-between",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/40 border border-white/15 backdrop-blur-md text-[10px] font-black tracking-wider text-amber-300 shadow-sm",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3 h-3 text-rose-500 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: slide.tag })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "text-base sm:text-lg font-black text-white tracking-wide mt-1.5 drop-shadow-md",
													children: slide.title
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-zinc-300 drop-shadow flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3 h-3 text-[#A855F7]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: slide.subtitle })]
												})
											] })
										})
									]
								}, slide.id);
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-16 right-5 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10",
								children: DEFAULT_COVER_SLIDES.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setCurrentSlideIndex(i),
									className: `transition-all rounded-full cursor-pointer ${i === currentSlideIndex ? "w-4 h-1.5 bg-gradient-to-r from-[#A855F7] to-[#EC4899]" : "w-1.5 h-1.5 bg-white/40 hover:bg-white/80"}`,
									title: `Slide ${i + 1}`
								}, `dot-${i}`))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setCurrentSlideIndex((prev) => prev === 0 ? DEFAULT_COVER_SLIDES.length - 1 : prev - 1),
								className: "absolute left-3 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white/70 hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setCurrentSlideIndex((prev) => (prev + 1) % DEFAULT_COVER_SLIDES.length),
								className: "absolute right-3 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white/70 hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-black/80 via-black/30 to-transparent z-20 px-3 sm:px-4 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 sm:gap-2 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
								alt: "Alpha Mate",
								referrerPolicy: "no-referrer",
								className: "h-7 w-auto object-contain shrink-0 select-none"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden min-[360px]:inline text-xs font-black tracking-widest text-white uppercase drop-shadow truncate",
								children: "ALPHA MATE"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 shrink-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowAccountSwitcherModal(true),
									className: "min-h-[36px] px-2.5 py-1 rounded-full bg-black/55 hover:bg-black/80 border border-[#EC4899]/40 text-white text-[11px] font-bold backdrop-blur-md flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer shadow-lg whitespace-nowrap shrink-0",
									title: "Switch or Add Account (Up to 5)",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5 text-[#EC4899] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Accounts (",
										Math.max(1, savedAccounts.length),
										"/",
										maxSavedAccounts,
										")"
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowCoverModal(true),
									className: "min-h-[36px] px-2.5 py-1 rounded-full bg-black/50 hover:bg-black/80 border border-white/20 text-zinc-200 hover:text-white text-[11px] font-bold backdrop-blur-md flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer shadow-lg whitespace-nowrap shrink-0",
									title: "Change Cover",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-3.5 h-3.5 text-[#C084FC] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: "Edit Cover"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCurrentScreen("settings"),
									className: "w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 border border-white/20 text-zinc-200 hover:text-white backdrop-blur-md flex items-center justify-center transition-all cursor-pointer shadow-lg shrink-0",
									title: "Settings",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-4 h-4" })
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#09070F] to-transparent pointer-events-none z-10" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-20 px-4 -mt-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl p-5 bg-[#120B22]/90 backdrop-blur-xl border border-[#A855F7]/30 shadow-2xl shadow-[#7928CA]/20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between -mt-12 sm:-mt-14 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative group shrink-0 mb-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
										avatarUrl: currentUser.avatar,
										vipTier: resolveVipFrameTier(currentUser.vipTier, currentUser.vipFrame),
										size: "xl",
										showCrownBadge: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute top-1 right-1 flex items-center z-20",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "relative flex h-3.5 w-3.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-[#120B22]" })]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationBadge, {
										isVerified: isGreenTickActive,
										isRespected: isBlueTickActive,
										size: "lg",
										position: "bottom-center",
										onClick: () => setShowVerificationInfoModal(true)
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 flex flex-col items-end gap-1.5 pt-8 sm:pt-9 min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 sm:gap-2 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => setShowEditModal(true),
											className: "px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#231542] hover:bg-[#2F1C58] border border-[#A855F7]/35 text-[11px] font-bold text-white shadow-md active:scale-95 transition-all flex items-center gap-1 cursor-pointer shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit Profile" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => setShowShareModal(true),
											className: "px-2.5 sm:px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-[11px] font-bold text-white shadow-lg shadow-[#EC4899]/25 hover:brightness-110 active:scale-95 transition-all flex items-center gap-1 cursor-pointer shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Share" })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center justify-end mt-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeTag, {
											level: currentUser.level,
											size: "hero",
											onClick: () => setCurrentScreen("levels")
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center justify-end mt-1.5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setShowJoinAgencyModal(true),
											className: `px-2.5 py-1 rounded-xl text-[10.5px] font-black tracking-wide flex items-center gap-1 shadow-md active:scale-95 transition-all cursor-pointer ${hostAgencyMembership.isActiveMember ? "bg-gradient-to-r from-amber-400 to-amber-600 text-black border border-amber-300 shadow-amber-500/20" : hostAgencyMembership.pendingRequest ? "bg-amber-400/20 text-amber-200 border border-amber-400/50 hover:bg-amber-400/30" : "bg-gradient-to-r from-[#7928CA]/90 to-[#EC4899]/90 text-white border border-white/20 hover:brightness-110"}`,
											title: hostAgencyMembership.isActiveMember ? `Active Member of ${hostAgencyMembership.agencyName || "Official Host Agency"}` : hostAgencyMembership.pendingRequest ? `Pending Application for ${hostAgencyMembership.pendingRequest.agencyName || "Host Agency"}` : "Join an Official Host Agency",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hostAgencyMembership.isActiveMember ? hostAgencyMembership.agencyTag ? `Agency: [${hostAgencyMembership.agencyTag}]` : `Agency: ${hostAgencyMembership.agencyCode || "Active"}` : hostAgencyMembership.pendingRequest ? "Pending Agency ⏳" : "Join Agency 🌟" })]
										})
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 flex-wrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
											className: "text-xl font-black text-white tracking-tight flex items-center gap-1.5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentUser.displayName })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserBadgeStrip, {
											badgeIds: userHistoricalStats.equippedBadgeIds,
											earnedBadges: userHistoricalStats.earnedBadges,
											size: "xs",
											onClick: openBadgesModal
										}),
										currentUser.activeHonorTitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											title: "Equipped Honor Tag (Tap to view Top Achievements)",
											onClick: () => setShowTopAchievementsModal(true),
											className: "flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-400/20 to-rose-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-black tracking-wider uppercase font-mono shadow cursor-pointer hover:border-amber-400",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentUser.activeHonorTitle })
										}),
										hostAgencyMembership.isActiveMember && (hostAgencyMembership.agencyTag || hostAgencyMembership.agencyCode) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											title: `Official Host bound to ${hostAgencyMembership.agencyName || "Host Agency"}`,
											onClick: () => setShowJoinAgencyModal(true),
											className: "flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 text-black text-[9.5px] font-black tracking-wider uppercase shadow cursor-pointer",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"[",
												hostAgencyMembership.agencyTag || hostAgencyMembership.agencyCode,
												"]"
											] })
										}),
										currentUser.vipTier > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-400/20 to-amber-600/20 border border-amber-400/40 text-[10px] font-black text-amber-300",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3 h-3 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["VIP ", currentUser.vipTier] })]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 text-xs text-zinc-400 mt-1 flex-wrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-medium text-zinc-300",
											children: ["@", currentUser.username]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-600",
											children: "•"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: handleCopyId,
											className: "inline-flex items-center gap-1.5 text-[#C084FC] hover:text-white transition-colors cursor-pointer font-mono bg-purple-950/40 px-2 py-0.5 rounded-md border border-purple-500/20",
											title: "Tap to copy ID",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["ID: ", currentUser.uniqueId] }), copiedId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3 h-3 opacity-80" })]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 mt-2.5 flex-wrap text-[11px]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#1F1538] border border-white/10 text-zinc-300 font-semibold",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentUser.countryFlag || "🇵🇰" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentUser.country || "Pakistan" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-blue-950/40 border border-blue-500/30 text-blue-300 font-bold",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentUser.gender === "female" ? "♀" : "♂" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentUser.age || 24 })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeTag, {
											level: currentUser.level,
											size: "sm",
											onClick: () => setCurrentScreen("levels")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 font-semibold text-[10px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Online" })]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "auto",
									className: "text-xs text-zinc-300 mt-3 leading-relaxed break-words whitespace-pre-wrap bg-black/20 p-2.5 rounded-xl border border-white/5 text-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinkedBioText, { text: currentUser.bio || "" })
								}),
								hostAgencyMembership.isActiveMember ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 p-3 rounded-2xl bg-gradient-to-r from-[#241042] via-[#1B0C34] to-[#130824] border border-amber-400/40 shadow-md flex items-center justify-between gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 flex-wrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[9.5px] font-black uppercase tracking-wider text-amber-300",
													children: "Official Host Agency"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[8.5px] font-black uppercase",
													children: "Active"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs sm:text-sm font-black text-white truncate mt-0.5",
												children: hostAgencyMembership.agencyName || "Assigned Host Agency"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[10px] text-zinc-300 font-mono mt-0.5 truncate",
												children: [
													"ID: ",
													hostAgencyMembership.agencyCode || hostAgencyMembership.agencyId,
													hostAgencyMembership.ownerName ? ` • Owner: ${hostAgencyMembership.ownerName}` : ""
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setCurrentScreen("agency_management"),
											className: "px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 text-black text-[10px] font-black uppercase cursor-pointer hover:brightness-110 transition-all",
											children: "Portal"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setShowJoinAgencyModal(true),
											className: "px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-200 text-[10px] font-bold cursor-pointer transition-colors",
											children: "Info"
										})]
									})]
								}) : hostAgencyMembership.pendingRequest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => setShowJoinAgencyModal(true),
									className: "mt-3 p-3 rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-between gap-2 cursor-pointer hover:bg-amber-500/20 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-1.5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-black uppercase tracking-wider text-amber-300",
												children: "Host Agency Application Pending"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-zinc-200 truncate mt-0.5",
											children: [hostAgencyMembership.pendingRequest.agencyName || "Host Agency", " — Awaiting Super Admin approval"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2 py-0.5 rounded-full bg-amber-400/25 border border-amber-400/50 text-amber-200 text-[9px] font-black uppercase shrink-0",
										children: "Pending"
									})]
								}) : hostAgencyMembership.latestRejectedRequest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => setShowJoinAgencyModal(true),
									className: "mt-3 p-3 rounded-2xl bg-rose-500/15 border border-rose-500/40 flex items-center justify-between gap-2 cursor-pointer hover:bg-rose-500/20 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-black uppercase tracking-wider text-rose-300 block",
											children: "Host Agency Request Rejected"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10.5px] text-zinc-200 truncate mt-0.5",
											children: hostAgencyMembership.latestRejectedRequest.rejectionReason || "Tap to view status or apply to another active Host Agency"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2 py-0.5 rounded-full bg-rose-500/25 border border-rose-400/40 text-rose-200 text-[9px] font-black uppercase shrink-0",
										children: "Rejected"
									})]
								}) : null,
								isAuthorizedSuperAdminEmail(auth.currentUser?.email || currentUser?.email) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setCurrentScreen("super_admin"),
									className: "mt-3 w-full p-3 rounded-2xl bg-gradient-to-r from-[#23190B] via-[#1B1328] to-[#130D21] border border-amber-400/45 shadow-md flex items-center justify-between gap-2.5 active:scale-[0.99] transition cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 min-w-0 text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-4 h-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-white block truncate",
												children: "Super Admin Panel"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-amber-200/80 block truncate",
												children: "Full In-App Control · Gifts, Media & Settings"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-amber-400 shrink-0" })]
								}),
								(() => {
									const profileLevelStats = getLevelProgressStats({
										totalCoinsSpent: currentUser.totalCoinsSpent,
										xp: currentUser.xp,
										level: currentUser.level
									});
									const profileBarWidth = profileLevelStats.isMaxLevel ? 100 : profileLevelStats.coinsIntoCurrentLevel > 0 ? Math.max(4, profileLevelStats.progressPercent) : 0;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: () => setCurrentScreen("levels"),
										className: "mt-3 p-3 rounded-2xl bg-gradient-to-r from-[#1C0F35] via-[#2A144E] to-[#150B28] border border-[#A855F7]/30 hover:border-[#EC4899]/50 shadow-md cursor-pointer transition-all active:scale-[0.99] group",
										title: "Open Levels & VIP Roadmap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between mb-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-7 h-7 rounded-lg bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center shadow-xs",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-3.5 h-3.5 text-amber-300 fill-amber-300" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-xs font-black text-white",
															children: ["Level ", profileLevelStats.level]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] text-zinc-400",
															children: "/ 100"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-300 text-[9px] font-black border border-amber-400/30",
															children: ["VIP ", currentUser.vipTier]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] text-[#C084FC] font-semibold",
													children: profileLevelStats.level < 100 ? `${profileLevelStats.coinsRemainingForNextLevel.toLocaleString()} coins to Level ${profileLevelStats.level + 1} (${profileLevelStats.progressPercent}%)` : "Alpha Emperor Prestige Master"
												})] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1 text-[11px] font-bold text-[#EC4899] group-hover:translate-x-0.5 transition-transform",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Roadmap" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full h-1.5 rounded-full bg-black/60 overflow-hidden border border-white/5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-full bg-gradient-to-r from-[#7928CA] via-[#A855F7] to-[#EC4899] rounded-full transition-all duration-300",
												style: { width: `${profileBarWidth}%` }
											})
										})]
									});
								})(),
								currentUser.familyCrew && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-gradient-to-r from-[#EC4899]/15 to-[#7928CA]/15 border border-[#EC4899]/30 text-xs font-bold text-[#EC4899]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3.5 h-3.5 fill-[#EC4899]" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-400 text-[11px]",
											children: "Crew:"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-white",
											children: currentUser.familyCrew
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileBadgeShowcase, {})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-5 gap-1 mt-4 pt-4 border-t border-[#A855F7]/20 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setCurrentScreen("search"),
									className: "p-1 rounded-xl hover:bg-white/5 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm sm:text-base font-black text-white tabular-nums",
										children: formatCompactStat(liveFollowingCount)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[8.5px] text-zinc-400 font-bold tracking-wider uppercase mt-0.5",
										children: "FOLLOWING"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setCurrentScreen("search"),
									className: "p-1 rounded-xl hover:bg-white/5 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm sm:text-base font-black text-white tabular-nums",
										children: formatCompactStat(liveFollowersCount)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[8.5px] text-zinc-400 font-bold tracking-wider uppercase mt-0.5",
										children: "FOLLOWERS"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setCurrentScreen("search"),
									className: "p-1 rounded-xl hover:bg-white/5 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm sm:text-base font-black text-emerald-300 tabular-nums",
										children: formatCompactStat(liveFriendsCount)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[8.5px] text-emerald-300/80 font-bold tracking-wider uppercase mt-0.5",
										children: "FRIENDS"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => showToast(`Likes: ${totalProfileLikes.toLocaleString()} • Comments: ${totalProfileComments.toLocaleString()}`),
									className: "p-1 rounded-xl hover:bg-white/5 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm sm:text-base font-black text-white tabular-nums",
										children: formatCompactStat(totalProfileLikes)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[8.5px] text-zinc-400 font-bold tracking-wider uppercase mt-0.5",
										children: "LIKES"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => showToast(`Views: ${totalProfileViews.toLocaleString()} • Comments: ${totalProfileComments.toLocaleString()}`),
									className: "p-1 rounded-xl hover:bg-white/5 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm sm:text-base font-black text-white tabular-nums",
										children: formatCompactStat(totalProfileViews)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[8.5px] text-zinc-400 font-bold tracking-wider uppercase mt-0.5",
										children: "VIEWS"
									})]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4 mt-3.5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl p-4 bg-[#120B22]/90 backdrop-blur-xl border border-white/10 shadow-2xl flex items-center justify-around gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowTopAchievementsModal(true),
							className: "flex-1 flex flex-col items-center gap-2 group cursor-pointer active:scale-95 transition-transform",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 p-0.5 shadow-lg shadow-amber-500/25 flex items-center justify-center group-hover:scale-105 transition-all",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-full h-full rounded-[14px] bg-gradient-to-b from-[#250F3B] to-[#130722] flex items-center justify-center text-amber-300 group-hover:text-amber-200",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-6 h-6 drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "absolute -top-1 -right-1 flex h-2.5 w-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500" })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center leading-tight",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] sm:text-xs font-black text-amber-300 group-hover:text-white block line-clamp-1",
									children: "Top Achievements"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] text-zinc-400 group-hover:text-amber-300 font-semibold line-clamp-1",
									children: "Warrior & Victor"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setCurrentScreen("agency_management"),
							className: "flex-1 flex flex-col items-center gap-2 group cursor-pointer active:scale-95 transition-transform",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#1D4ED8] to-[#0284C7] p-0.5 shadow-lg shadow-blue-600/30 flex items-center justify-center group-hover:scale-105 transition-all",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-full h-full rounded-[14px] bg-[#0E1D3B] flex items-center justify-center text-sky-300 group-hover:text-white",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-6 h-6" })
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-zinc-300 group-hover:text-white",
								children: "Agency"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setCurrentScreen("wallet"),
							className: "flex-1 flex flex-col items-center gap-2 group cursor-pointer active:scale-95 transition-transform",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#B45309] to-[#F59E0B] p-0.5 shadow-lg shadow-amber-600/30 flex items-center justify-center group-hover:scale-105 transition-all",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-full h-full rounded-[14px] bg-[#2A1608] flex items-center justify-center text-amber-300 group-hover:text-white",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-6 h-6" })
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-zinc-300 group-hover:text-white",
								children: "Wallet"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => openLeaderboard("global"),
							className: "flex-1 flex flex-col items-center gap-2 group cursor-pointer active:scale-95 transition-transform",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] p-0.5 shadow-lg shadow-purple-600/30 flex items-center justify-center group-hover:scale-105 transition-all",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-full h-full rounded-[14px] bg-[#1D0F38] flex items-center justify-center text-pink-300 group-hover:text-white",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "w-6 h-6" })
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-zinc-300 group-hover:text-white",
								children: "Rankings"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-b border-[#A855F7]/20 flex items-center justify-between overflow-x-auto scrollbar-none gap-2",
					children: [
						{
							id: "videos",
							label: "Public",
							count: myVideos.length,
							icon: Globe
						},
						{
							id: "private",
							label: "Private",
							count: privateVideos.length,
							icon: Lock
						},
						{
							id: "saved",
							label: "Saved",
							count: savedVideos.length,
							icon: Bookmark
						},
						{
							id: "posts",
							label: "Posts",
							count: myPosts.length + 1,
							icon: MessageCircle
						},
						{
							id: "liked",
							label: "Liked",
							count: likedVideos.length,
							icon: Heart
						}
					].map((tab) => {
						const isActive = activeTab === tab.id;
						const TabIcon = tab.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setActiveTab(tab.id),
							className: `pb-3 pt-1 text-xs font-bold transition-all cursor-pointer relative shrink-0 flex items-center gap-1.5 ${isActive ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabIcon, { className: `w-3.5 h-3.5 ${isActive ? "text-[#EC4899]" : "text-zinc-500"}` }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] text-zinc-400",
									children: [
										"(",
										tab.count,
										")"
									]
								}),
								isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#7928CA] via-[#A855F7] to-[#EC4899] shadow-[0_0_8px_rgba(236,72,153,0.8)]" })
							]
						}, tab.id);
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-4",
					children: [
						activeTab === "videos" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: myVideos.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-3",
							children: myVideos.map((vid) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-2xl overflow-hidden bg-[#160E2A] border border-white/10 shadow-md group cursor-pointer relative",
								onClick: () => setPlayingVideo(vid),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative aspect-[3/4] overflow-hidden",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: safeImageSrc(vid.thumbnail, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
											alt: vid.title,
											className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute top-2 right-2 p-1.5 rounded-full bg-black/50 backdrop-blur-md text-white",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5 fill-white" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute bottom-2 left-2 right-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-bold text-white line-clamp-1 drop-shadow",
												children: vid.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 text-[10px] text-zinc-300 mt-1 tabular-nums",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1 font-semibold",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3 h-3 fill-rose-500 text-rose-500" }),
															" ",
															formatCompactStat(vid.likes || 0)
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1 text-zinc-300",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3 h-3 text-sky-300" }),
															" ",
															formatCompactStat(vid.commentsCount || 0)
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1 text-zinc-300",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3 h-3" }),
															" ",
															formatCompactStat(vid.viewsCount || 0)
														]
													})
												]
											})]
										})
									]
								})
							}, vid.id))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center py-10 px-4 rounded-2xl bg-[#140C26] border border-white/5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-10 h-10 text-zinc-600 mx-auto mb-2" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-400",
									children: "No public videos yet."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-zinc-500 mt-0.5",
									children: "Upload moments from the + tab to showcase your talent!"
								})
							]
						}) }),
						activeTab === "posts" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setCurrentScreen("upload"),
									className: "w-full p-3 rounded-2xl bg-gradient-to-r from-[#21143D] to-[#170B2E] border border-[#A855F7]/30 hover:border-[#EC4899] text-left flex items-center justify-between text-xs font-bold text-zinc-300 hover:text-white cursor-pointer active:scale-[0.99] transition-all shadow-md group",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-8 h-8 rounded-full bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "What's on your mind? Share your thoughts..." })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#7928CA]/30 text-[#C084FC] border border-[#A855F7]/30",
										children: "Write Post ✍️"
									})]
								}),
								myPosts.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-2xl bg-[#140C26] border border-white/10 shadow-md space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-8 h-8 rounded-full overflow-hidden border border-[#A855F7]",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: safeImageSrc(currentUser.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
														alt: "",
														className: "w-full h-full object-cover"
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold text-white block",
													children: currentUser.displayName
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] text-zinc-400",
													children: post.timestamp || "Just now"
												})] })]
											}), post.musicTitle && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/50 border border-[#EC4899]/40 text-[#EC4899] text-[9.5px] font-bold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-3 h-3 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate max-w-[90px]",
													children: post.musicTitle
												})]
											})]
										}),
										safeImageSrc(post.attachedPhotoUrl) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative rounded-xl overflow-hidden aspect-[4/3] bg-black",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: safeImageSrc(post.attachedPhotoUrl),
												alt: "",
												className: "w-full h-full object-cover"
											}), post.isTextOnPhoto && post.textContent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute inset-0 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "rounded-xl bg-black/50 backdrop-blur-md border border-white/20 p-3 text-center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs sm:text-sm font-black text-white leading-relaxed",
														children: [
															"“",
															post.textContent,
															"”"
														]
													})
												})
											})]
										}) : post.textContent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `p-4 rounded-xl text-center shadow-inner ${post.backgroundColor ? `bg-gradient-to-br ${post.backgroundColor}` : "bg-gradient-to-br from-[#4C1D95] to-[#1E0836]"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-sm sm:text-base font-black text-white leading-relaxed drop-shadow",
												children: [
													"“",
													post.textContent,
													"”"
												]
											})
										}) : null,
										(!post.isTextOnPhoto || !post.attachedPhotoUrl) && post.description && post.description !== post.textContent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-zinc-300 leading-relaxed",
											children: post.description
										}),
										post.tags && post.tags.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap gap-1.5 pt-1",
											children: post.tags.map((t, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-bold text-[#C084FC]",
												children: t
											}, idx))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-4 pt-2 border-t border-white/5 text-xs text-zinc-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1 text-rose-400",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3.5 h-3.5 fill-rose-500" }),
													" ",
													(post.likes || 0).toLocaleString()
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5" }),
													" ",
													(post.commentsCount || 0).toLocaleString(),
													" comments"
												]
											})]
										})
									]
								}, post.id)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-2xl bg-[#140C26] border border-white/10 shadow-md",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 mb-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-8 h-8 rounded-full overflow-hidden border border-[#A855F7]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: safeImageSrc(currentUser.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
													alt: "",
													className: "w-full h-full object-cover"
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-white block",
												children: currentUser.displayName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-zinc-400",
												children: "Yesterday at 9:30 PM"
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-zinc-300 leading-relaxed",
											children: "Thank you everyone who tuned in to tonight’s PK battle! We defended the crown with 150k points! You guys are true legends 💜👑🔥"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-4 mt-3 pt-2 border-t border-white/5 text-xs text-zinc-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1 text-rose-400",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3.5 h-3.5 fill-rose-500" }), " 2,420"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5" }), " 184 comments"]
											})]
										})
									]
								})
							]
						}),
						activeTab === "liked" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-bold text-zinc-400 uppercase tracking-wider",
								children: "Videos You Liked"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-zinc-500",
								children: "Visible to everyone"
							})]
						}), likedVideos.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-3",
							children: likedVideos.map((vid) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-2xl overflow-hidden bg-[#160E2A] border border-rose-500/20 shadow-md group cursor-pointer relative",
								onClick: () => setPlayingVideo(vid),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative aspect-[3/4] overflow-hidden",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: safeImageSrc(vid.thumbnail, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
											alt: vid.title,
											className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-85" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute top-2 right-2 p-1.5 rounded-full bg-black/60 backdrop-blur-md text-rose-500 border border-rose-500/30",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3.5 h-3.5 fill-rose-500" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[9.5px] font-medium border border-white/10",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: safeImageSrc(vid.user.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
												alt: "",
												className: "w-3.5 h-3.5 rounded-full object-cover"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate max-w-[70px]",
												children: vid.user.displayName.split(" ")[0]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute bottom-2 left-2 right-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-bold text-white line-clamp-1 drop-shadow",
												children: vid.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 text-[10px] text-zinc-300 mt-1 tabular-nums",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1 font-semibold text-rose-400",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3 h-3 fill-rose-500" }),
															" ",
															formatCompactStat(vid.likes || 0)
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1 text-zinc-300",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3 h-3 text-sky-300" }),
															" ",
															formatCompactStat(vid.commentsCount || 0)
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1 text-zinc-300",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3 h-3" }),
															" ",
															formatCompactStat(vid.viewsCount || 0)
														]
													})
												]
											})]
										})
									]
								})
							}, vid.id))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center py-10 px-4 rounded-2xl bg-[#140C26] border border-white/5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-10 h-10 text-zinc-600 mx-auto mb-2" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-400",
									children: "No liked videos yet."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-zinc-500 mt-0.5",
									children: "Double tap moments you love to find them here!"
								})
							]
						})] }),
						activeTab === "saved" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-bold text-zinc-400 uppercase tracking-wider",
								children: "Bookmarked & Saved"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-[#A855F7] font-semibold",
								children: "Saved collection"
							})]
						}), savedVideos.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-3",
							children: savedVideos.map((vid) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-2xl overflow-hidden bg-[#160E2A] border border-[#A855F7]/30 shadow-md group cursor-pointer relative",
								onClick: () => setPlayingVideo(vid),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative aspect-[3/4] overflow-hidden",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: safeImageSrc(vid.thumbnail, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
											alt: vid.title,
											className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-85" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute top-2 right-2 p-1.5 rounded-full bg-black/60 backdrop-blur-md text-amber-400 border border-amber-400/30",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "w-3.5 h-3.5 fill-amber-400" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[9.5px] font-medium border border-white/10",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: safeImageSrc(vid.user.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
												alt: "",
												className: "w-3.5 h-3.5 rounded-full object-cover"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate max-w-[70px]",
												children: vid.user.displayName.split(" ")[0]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute bottom-2 left-2 right-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-bold text-white line-clamp-1 drop-shadow",
												children: vid.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 text-[10px] text-zinc-300 mt-1 tabular-nums",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1 font-semibold text-rose-400",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3 h-3 fill-rose-500" }),
															" ",
															formatCompactStat(vid.likes || 0)
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1 text-zinc-300",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3 h-3 text-sky-300" }),
															" ",
															formatCompactStat(vid.commentsCount || 0)
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1 text-zinc-300",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3 h-3" }),
															" ",
															formatCompactStat(vid.viewsCount || 0)
														]
													})
												]
											})]
										})
									]
								})
							}, vid.id))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center py-10 px-4 rounded-2xl bg-[#140C26] border border-white/5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "w-10 h-10 text-zinc-600 mx-auto mb-2" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-400",
									children: "No saved videos yet."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-zinc-500 mt-0.5",
									children: "Save favorite broadcast clips to watch anytime!"
								})
							]
						})] }),
						activeTab === "private" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1 text-amber-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Only visible to you" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20",
								children: "Private Vault"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-3",
							children: privateVideos.map((priv) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-2xl overflow-hidden bg-[#160E2A] border border-amber-400/30 shadow-md group cursor-pointer relative",
								onClick: () => showToast(`Opening private video: ${priv.title}`),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative aspect-[3/4] overflow-hidden",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: safeImageSrc(priv.thumbnail, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
											alt: priv.title,
											className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-90" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute top-2 right-2 p-1.5 rounded-full bg-amber-500/20 backdrop-blur-md text-amber-300 border border-amber-400/40",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-[9px] font-black text-amber-300 border border-amber-400/30",
											children: "PRIVATE"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute bottom-2 left-2 right-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-bold text-white line-clamp-2 drop-shadow",
												children: priv.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-[10px] text-zinc-400 mt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: priv.duration }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-amber-400/90 font-medium",
													children: priv.date
												})]
											})]
										})
									]
								})
							}, priv.id))
						})] })
					]
				})]
			}),
			showCoverModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-3xl bg-[#150D29] border border-[#A855F7]/40 p-5 shadow-2xl animate-in fade-in slide-in-from-bottom duration-200",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pb-3 border-b border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4 text-[#A855F7]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-black text-white uppercase tracking-wide",
									children: "Change Cover Photo"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setShowCoverModal(false),
								className: "w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 mt-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										galleryInputRef.current?.click();
									},
									className: "w-full py-3 px-4 rounded-xl bg-[#20143D] hover:bg-[#2C1B54] border border-[#A855F7]/30 text-white text-xs font-bold flex items-center gap-3 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 rounded-lg bg-[#7928CA]/30 flex items-center justify-center text-[#C084FC]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block font-bold",
											children: "Choose from Gallery"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400",
											children: "Upload a custom banner photo"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										cameraInputRef.current?.click();
									},
									className: "w-full py-3 px-4 rounded-xl bg-[#20143D] hover:bg-[#2C1B54] border border-[#EC4899]/30 text-white text-xs font-bold flex items-center gap-3 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 rounded-lg bg-[#EC4899]/30 flex items-center justify-center text-pink-400",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block font-bold",
											children: "Take with Camera"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400",
											children: "Snap a new live photo"
										})]
									})]
								}),
								currentUser.coverImage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: handleResetCover,
									className: "w-full py-3 px-4 rounded-xl bg-purple-950/40 hover:bg-purple-900/40 border border-purple-500/20 text-white text-xs font-bold flex items-center gap-3 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-amber-400",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block font-bold",
											children: "Use Animated Stage Carousel"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400",
											children: "Reset to official DJ stage effects"
										})]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setShowCoverModal(false),
							className: "mt-4 w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-300 text-xs font-bold cursor-pointer",
							children: "Cancel"
						})
					]
				})
			}),
			showShortcutModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-3xl bg-[#140C27] border border-[#A855F7]/40 p-5 shadow-2xl animate-in fade-in slide-in-from-bottom duration-200",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pb-3 border-b border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-xl bg-[#7928CA]/30 border border-[#A855F7]/30 flex items-center justify-center text-purple-300",
									children: import_react.createElement(showShortcutModal.icon, { className: "w-4 h-4 text-[#C084FC]" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-black text-white",
									children: showShortcutModal.title
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setShowShortcutModal(null),
								className: "w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-300 mt-4 leading-relaxed bg-black/30 p-3.5 rounded-2xl border border-white/5",
							children: showShortcutModal.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									showToast(`Opened ${showShortcutModal.title}`);
									setShowShortcutModal(null);
								},
								className: "flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold shadow-lg shadow-[#EC4899]/25 hover:brightness-110 active:scale-95 transition-all cursor-pointer",
								children: "Open Feature"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setShowShortcutModal(null),
								className: "px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-300 text-xs font-bold cursor-pointer",
								children: "Close"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditProfileModal, {
				isOpen: showEditModal,
				onClose: () => setShowEditModal(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareProfileModal, {
				isOpen: showShareModal,
				onClose: () => setShowShareModal(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JoinAgencyModal, {
				isOpen: showJoinAgencyModal,
				onClose: () => setShowJoinAgencyModal(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopAchievementsModal, {
				isOpen: showTopAchievementsModal,
				onClose: () => setShowTopAchievementsModal(false)
			}),
			playingVideo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => setPlayingVideo(null),
				className: "fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-md rounded-3xl bg-[#110A22] border border-[#A855F7]/40 overflow-hidden shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 flex items-center justify-between border-b border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs font-black text-white truncate",
									children: playingVideo.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] text-zinc-400 truncate",
									children: [
										playingVideo.user?.displayName || currentUser.displayName,
										" • 👁",
										" ",
										formatCompactStat(playingVideo.viewsCount || 0),
										" • ♥",
										" ",
										formatCompactStat(playingVideo.likes || 0)
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPlayingVideo(null),
								className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-black aspect-[9/14] max-h-[70dvh] flex items-center justify-center",
							children: playingVideo.videoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src: playingVideo.videoUrl,
								poster: playingVideo.thumbnail,
								controls: true,
								autoPlay: true,
								playsInline: true,
								className: "w-full h-full object-contain"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center p-6 text-xs text-zinc-400",
								children: "Video stream unavailable."
							})
						}),
						playingVideo.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-4 py-2.5 text-[11px] text-zinc-300 border-t border-white/10",
							children: playingVideo.description
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationTicksInfoModal, {
				isOpen: showVerificationInfoModal,
				onClose: () => setShowVerificationInfoModal(false),
				displayName: currentUser.displayName,
				isAccountVerified: isGreenTickActive,
				isBlueTickVerified: isBlueTickActive,
				isOwnProfile: true
			})
		]
	});
};
export { UserProfileScreen };
