import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { Bt as Lock, K as ShieldCheck, Sn as EyeOff, r as X, xn as Eye } from "./vendor-icons-DBNWhXIh.js";
import { yt as verifyPartyRoomPassword } from "./index-CcWP2ids.js";
import { o as safeImageSrc, t as DEFAULT_AVATAR_URL } from "./imageHd-D9_FUHqa.js";
// src/components/party/PartyPrivatePasswordModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PartyPrivatePasswordModal = ({ room, onVerified, onClose }) => {
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const handleSubmit = async (e) => {
		e.preventDefault();
		const trimmed = password.trim();
		if (!trimmed) {
			setError("Please enter the room password.");
			return;
		}
		setSubmitting(true);
		setError(null);
		try {
			const result = await verifyPartyRoomPassword(room.id, trimmed);
			if (!result.success) {
				setError(result.error || "Incorrect password. Please try again.");
				setSubmitting(false);
				return;
			}
			onVerified(room);
		} catch (err) {
			setError(err?.message || "Unable to verify room password right now.");
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[130] bg-black/75 backdrop-blur-md flex items-center justify-center p-4",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm rounded-3xl bg-[#150c2b] border border-purple-400/30 shadow-2xl overflow-hidden",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-5 pt-5 pb-4 border-b border-white/10 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500/25 to-purple-600/30 border border-amber-400/35 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-5 h-5 text-amber-300" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-black text-white",
							children: "Private Party Room"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-white/60 truncate",
							children: room.title || "Private Room"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-white/75",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/5 border border-white/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: safeImageSrc(room.host?.avatar, DEFAULT_AVATAR_URL),
							alt: room.host?.displayName || "Host",
							className: "w-9 h-9 rounded-full object-cover border border-amber-400/40"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold text-white truncate",
								children: ["Host: ", room.host?.displayName || "Host"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-white/55",
								children: "Enter the password shared by the host to join."
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-bold text-white/70 mb-1.5",
							children: "Room Password"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: showPassword ? "text" : "password",
								value: password,
								onChange: (e) => {
									setPassword(e.target.value);
									if (error) setError(null);
								},
								placeholder: "Enter room password...",
								autoFocus: true,
								maxLength: 32,
								className: "w-full pl-3.5 pr-11 py-3 rounded-xl bg-black/40 border border-white/15 focus:border-amber-400/60 focus:outline-none text-sm text-white placeholder-white/35"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowPassword((prev) => !prev),
								className: "absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-white/55 hover:text-white",
								"aria-label": showPassword ? "Hide password" : "Show password",
								children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
							})]
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs font-semibold text-rose-400",
							children: error
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "flex-1 py-2.5 rounded-xl bg-white/8 hover:bg-white/12 text-white/80 text-xs font-bold transition-colors",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: submitting || !password.trim(),
							className: "flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-fuchsia-600 hover:brightness-110 disabled:opacity-45 text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-lg transition-all",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }), submitting ? "Verifying..." : "Unlock & Join"]
						})]
					})
				]
			})]
		})
	});
};
export { PartyPrivatePasswordModal };
