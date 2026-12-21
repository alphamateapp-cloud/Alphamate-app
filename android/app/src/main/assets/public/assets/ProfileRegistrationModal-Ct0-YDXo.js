import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { _ as useApp } from "./index-h1BkqMdb.js";
import { mn as compressImage } from "./firebase-DU0SVvGa.js";
import { a as safeImageSrc, t as DEFAULT_AVATAR_URL } from "./imageHd-4eTjdEAJ.js";
import { Bt as Lock, Cn as EyeOff, Gn as CircleCheck, Ht as LoaderCircle, P as Sparkles, Qn as Check, Qt as Image, Sn as Eye, _n as FileText, hr as AtSign, m as User, nr as Camera, p as Users, qn as CircleAlert, rr as Calendar } from "./vendor-icons-m0EgaBgz.js";
// src/components/modals/ProfileRegistrationModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PRESET_DP_AVATARS = [
	"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
	"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
	"https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
	"https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
	"https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
	"https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80"
];
function computeAgeFromDob(dobStr) {
	if (!dobStr) return 22;
	const birth = new Date(dobStr);
	if (Number.isNaN(birth.getTime())) return 22;
	const today = /* @__PURE__ */ new Date();
	let age = today.getFullYear() - birth.getFullYear();
	const m = today.getMonth() - birth.getMonth();
	if (m < 0 || m === 0 && today.getDate() < birth.getDate()) age -= 1;
	return Math.max(1, age);
}
function buildDobFromAge(targetAge, existingDob) {
	const safeAge = Math.min(99, Math.max(18, Math.floor(targetAge || 22)));
	const targetYear = (/* @__PURE__ */ new Date()).getFullYear() - safeAge;
	const parts = existingDob.split("-");
	return `${targetYear}-${parts[1] && /^\d{2}$/.test(parts[1]) ? parts[1] : "06"}-${parts[2] && /^\d{2}$/.test(parts[2]) ? parts[2] : "15"}`;
}
var ProfileRegistrationModal = () => {
	const { currentScreen, isAuthenticated, firebaseUser, isEmailVerified, currentUser, needsProfileRegistration, completeInAppProfileRegistration, checkUsernameAvailable, savedAccounts, setShowAccountSwitcherModal } = useApp();
	const isOpen = Boolean(isAuthenticated && firebaseUser && isEmailVerified && needsProfileRegistration && !(currentScreen === "splash" || currentScreen === "welcome" || currentScreen === "register" || currentScreen === "signin" || currentScreen === "privacy_policy" || currentScreen === "terms_conditions" || currentScreen === "delete_account" || currentScreen === "account_recovery"));
	const galleryInputRef = (0, import_react.useRef)(null);
	const cameraInputRef = (0, import_react.useRef)(null);
	const [avatar, setAvatar] = (0, import_react.useState)(currentUser.avatar || PRESET_DP_AVATARS[0]);
	const [displayName, setDisplayName] = (0, import_react.useState)("");
	const [username, setUsername] = (0, import_react.useState)("");
	const [gender, setGender] = (0, import_react.useState)("male");
	const [dob, setDob] = (0, import_react.useState)("2002-06-15");
	const [ageInput, setAgeInput] = (0, import_react.useState)("24");
	const [bio, setBio] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [usernameStatus, setUsernameStatus] = (0, import_react.useState)("idle");
	const [isUploadingDp, setIsUploadingDp] = (0, import_react.useState)(false);
	const [isSaving, setIsSaving] = (0, import_react.useState)(false);
	const [errorMessage, setErrorMessage] = (0, import_react.useState)("");
	const requiresPasswordCreation = !currentUser.hasPassword;
	(0, import_react.useEffect)(() => {
		if (!isOpen || !firebaseUser?.uid) return;
		setAvatar(currentUser.avatar || firebaseUser.photoURL || PRESET_DP_AVATARS[0]);
		const initialName = currentUser.displayName && currentUser.displayName !== "Alpha Mate" ? currentUser.displayName : firebaseUser.displayName || "";
		setDisplayName(initialName);
		const initialUsername = (currentUser.username || "").toLowerCase().replace(/[^a-z0-9_]/g, "");
		setUsername(initialUsername);
		const initialDob = currentUser.dob || "2002-06-15";
		setDob(initialDob);
		setAgeInput(String(currentUser.age || computeAgeFromDob(initialDob)));
		if (currentUser.gender === "male" || currentUser.gender === "female" || currentUser.gender === "other") setGender(currentUser.gender);
		setBio(currentUser.bio && currentUser.bio !== "🌟 Alpha Mate VIP Member | LIVE • PARTY • SOCIAL 💜" ? currentUser.bio : "");
		setPassword("");
		setConfirmPassword("");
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
		}, 350);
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
	const handleDpFileChange = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setIsUploadingDp(true);
		setErrorMessage("");
		try {
			const compressed = await compressImage(file, 420, 420, .78);
			setAvatar(compressed);
		} catch {
			setErrorMessage("Could not process selected photo. Please try another image.");
		} finally {
			setIsUploadingDp(false);
			e.target.value = "";
		}
	};
	const handleDobChange = (nextDob) => {
		setDob(nextDob);
		if (nextDob) {
			const calculated = computeAgeFromDob(nextDob);
			setAgeInput(String(calculated));
		}
	};
	const handleAgeChange = (rawVal) => {
		const digits = rawVal.replace(/\D/g, "").slice(0, 2);
		setAgeInput(digits);
		const num = Number(digits);
		if (num >= 18 && num <= 99) setDob(buildDobFromAge(num, dob));
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		setErrorMessage("");
		const cleanName = displayName.trim();
		const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
		const numericAge = Number(ageInput) || computeAgeFromDob(dob);
		if (cleanName.length < 2) {
			setErrorMessage("Please enter your Name (at least 2 characters).");
			return;
		}
		if (cleanUsername.length < 3) {
			setErrorMessage("Username must be at least 3 letters or numbers.");
			return;
		}
		if (usernameStatus === "taken") {
			setErrorMessage(`@${cleanUsername} is already in use. Please pick another username.`);
			return;
		}
		if (!dob || numericAge < 18) {
			setErrorMessage("You must be 18 years or older to register on Alpha Mate.");
			return;
		}
		if (!bio.trim()) {
			setErrorMessage("Please write a short profile description / bio.");
			return;
		}
		if (requiresPasswordCreation) {
			if (password.length < 6) {
				setErrorMessage("Please create a password with at least 6 characters.");
				return;
			}
			if (password !== confirmPassword) {
				setErrorMessage("Password and Confirm Password do not match.");
				return;
			}
		}
		setIsSaving(true);
		try {
			const res = await completeInAppProfileRegistration({
				avatar,
				displayName: cleanName,
				username: cleanUsername,
				gender,
				dob,
				age: numericAge,
				bio: bio.trim(),
				password: requiresPasswordCreation ? password : void 0
			});
			if (!res.success) setErrorMessage(res.error || "Could not save your registration details. Please try again.");
		} catch (err) {
			setErrorMessage(err?.message || "Registration failed. Please check your connection.");
		} finally {
			setIsSaving(false);
		}
	};
	const maxAdultDate = (() => {
		const d = /* @__PURE__ */ new Date();
		d.setFullYear(d.getFullYear() - 18);
		return d.toISOString().split("T")[0];
	})();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 bg-[#09070F]/95 backdrop-blur-xl flex items-center justify-center p-3 sm:p-4 overflow-y-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: galleryInputRef,
				type: "file",
				accept: "image/*",
				className: "hidden",
				onChange: handleDpFileChange
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: cameraInputRef,
				type: "file",
				accept: "image/*",
				capture: "user",
				className: "hidden",
				onChange: handleDpFileChange
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md max-h-[92dvh] overflow-y-auto scrollbar-none rounded-3xl bg-[#120B22] border border-[#A855F7]/35 shadow-2xl shadow-[#7928CA]/30 p-5 text-white my-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3 pb-3.5 border-b border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-bold uppercase tracking-wider text-[#C084FC]",
							children: "Complete Official Profile"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-black text-white mt-0.5",
							children: "Set Up Your Alpha Mate ID"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-zinc-400 mt-0.5 truncate max-w-[250px]",
							children: [
								firebaseUser?.email || currentUser.email,
								" • ID: ",
								currentUser.uniqueId
							]
						})
					] }), savedAccounts.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setShowAccountSwitcherModal(true),
						className: "min-h-[44px] px-3 rounded-xl bg-[#1E1338] hover:bg-[#28194A] border border-[#A855F7]/30 text-[11px] font-bold text-purple-200 flex items-center gap-1.5 shrink-0 cursor-pointer",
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-[#170F2C] border border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative w-20 h-20 rounded-full p-0.5 bg-gradient-to-tr from-[#7928CA] via-[#A855F7] to-[#EC4899] shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: safeImageSrc(avatar, DEFAULT_AVATAR_URL),
										alt: "Profile DP",
										referrerPolicy: "no-referrer",
										className: "w-full h-full rounded-full object-cover bg-[#09070F]"
									}), isUploadingDp && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-0 rounded-full bg-black/70 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 text-white animate-spin" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 min-w-0 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold text-white block",
										children: "Select Profile Picture (DP)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-zinc-400",
										children: "Upload from Gallery, Camera, or pick below"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => galleryInputRef.current?.click(),
											className: "flex-1 min-h-[44px] px-3 rounded-xl bg-[#251745] hover:bg-[#311E5B] border border-[#A855F7]/40 text-xs font-bold text-white flex items-center justify-center gap-1.5 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-3.5 h-3.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Gallery" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => cameraInputRef.current?.click(),
											className: "flex-1 min-h-[44px] px-3 rounded-xl bg-[#251745] hover:bg-[#311E5B] border border-[#EC4899]/40 text-xs font-bold text-white flex items-center justify-center gap-1.5 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Camera" })]
										})]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-6 gap-2 mt-3 pt-3 border-t border-white/5",
								children: PRESET_DP_AVATARS.map((presetUrl, idx) => {
									const selected = avatar === presetUrl;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setAvatar(presetUrl),
										className: `relative aspect-square min-h-[44px] rounded-xl overflow-hidden border-2 transition cursor-pointer ${selected ? "border-[#EC4899] shadow-md shadow-[#EC4899]/40" : "border-white/10 opacity-75 hover:opacity-100"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: presetUrl,
											alt: `Avatar option ${idx + 1}`,
											referrerPolicy: "no-referrer",
											className: "w-full h-full object-cover"
										}), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute inset-0 bg-[#EC4899]/25 flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-white stroke-[3]" })
										})]
									}, idx);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold uppercase tracking-wider text-purple-200",
								children: "Full Name / Display Name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-zinc-500",
								children: "Changes every 7 days later"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 32,
								placeholder: "Enter your display name",
								value: displayName,
								onChange: (e) => setDisplayName(e.target.value),
								className: "w-full min-h-[44px] pl-10 pr-3.5 rounded-xl bg-[#18102E] border border-[#A855F7]/30 text-white placeholder-zinc-500 text-xs sm:text-sm focus:border-[#EC4899] focus:outline-none"
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold uppercase tracking-wider text-purple-200",
								children: "Unique Username"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-zinc-500",
								children: "Changes every 30 days later"
							})]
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
									className: "w-full min-h-[44px] pl-10 pr-24 rounded-xl bg-[#18102E] border border-[#A855F7]/30 text-white placeholder-zinc-500 text-xs sm:text-sm focus:border-[#EC4899] focus:outline-none"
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
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), " Available"]
										}),
										usernameStatus === "taken" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-rose-400",
											children: "Taken"
										})
									]
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-bold uppercase tracking-wider text-purple-200 block mb-1.5",
							children: "Select Gender"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-2",
							children: [
								{
									id: "male",
									label: "Male"
								},
								{
									id: "female",
									label: "Female"
								},
								{
									id: "other",
									label: "Other"
								}
							].map((opt) => {
								const active = gender === opt.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setGender(opt.id),
									className: `min-h-[44px] rounded-xl border text-xs font-bold transition cursor-pointer ${active ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] border-[#EC4899] text-white shadow-md shadow-[#7928CA]/30" : "bg-[#18102E] border-white/10 text-zinc-300 hover:text-white"}`,
									children: opt.label
								}, opt.id);
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold uppercase tracking-wider text-purple-200 block mb-1",
								children: "Age (18+)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 18,
								max: 99,
								value: ageInput,
								onChange: (e) => handleAgeChange(e.target.value),
								className: "w-full min-h-[44px] px-3 rounded-xl bg-[#18102E] border border-[#A855F7]/30 text-white text-center font-bold text-sm focus:border-[#EC4899] focus:outline-none"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold uppercase tracking-wider text-purple-200 block mb-1",
									children: "Date of Birth"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "date",
										max: maxAdultDate,
										value: dob,
										onChange: (e) => handleDobChange(e.target.value),
										className: "w-full min-h-[44px] pl-9 pr-3 rounded-xl bg-[#18102E] border border-[#A855F7]/30 text-white text-xs focus:border-[#EC4899] focus:outline-none"
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-[11px] font-bold uppercase tracking-wider text-purple-200 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Description / Bio" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] text-zinc-500",
								children: [bio.length, "/160"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 2,
							maxLength: 160,
							placeholder: "Tell everyone about yourself, music, live streams & party vibes...",
							value: bio,
							onChange: (e) => setBio(e.target.value),
							className: "w-full p-3 rounded-xl bg-[#18102E] border border-[#A855F7]/30 text-white placeholder-zinc-500 text-xs leading-relaxed resize-none focus:border-[#EC4899] focus:outline-none"
						})] }),
						requiresPasswordCreation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-[#18102E] border border-[#A855F7]/35 space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-bold text-white flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Create Account Password" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-zinc-400 mt-0.5 leading-snug",
									children: [
										"Save a password so next time you can open this exact same ID via either",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-purple-200",
											children: "Email + Password"
										}),
										" or",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-purple-200",
											children: "Continue with Google"
										}),
										"."
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: showPassword ? "text" : "password",
											placeholder: "Create password (min 6 characters)",
											value: password,
											onChange: (e) => setPassword(e.target.value),
											className: "w-full min-h-[44px] pl-10 pr-11 rounded-xl bg-[#110A22] border border-white/15 text-white placeholder-zinc-500 text-xs focus:border-[#EC4899] focus:outline-none"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setShowPassword((v) => !v),
											className: "absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer",
											children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: showPassword ? "text" : "password",
										placeholder: "Confirm password",
										value: confirmPassword,
										onChange: (e) => setConfirmPassword(e.target.value),
										className: "w-full min-h-[44px] pl-10 pr-3.5 rounded-xl bg-[#110A22] border border-white/15 text-white placeholder-zinc-500 text-xs focus:border-[#EC4899] focus:outline-none"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: isSaving || isUploadingDp,
							className: "w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white font-extrabold text-sm shadow-xl shadow-[#7928CA]/40 hover:brightness-105 active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60",
							children: isSaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saving Permanent Profile..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Profile & Enter Alpha Mate" })] })
						})
					]
				})]
			})
		]
	});
};
export { ProfileRegistrationModal };
