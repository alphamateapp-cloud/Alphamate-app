import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { Gn as CircleCheck, K as ShieldCheck, P as Sparkles, r as X } from "./vendor-icons-m0EgaBgz.js";
// src/components/badges/VerificationTicks.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var SIZE_CLASSES = {
	xs: "w-3.5 h-3.5",
	sm: "w-4 h-4",
	md: "w-[19px] h-[19px]",
	lg: "w-5 h-5"
};
/**
* Automatic Green Tick — granted automatically when a user completes account/email verification.
*/
var GreenTickIcon = ({ size = "sm", className = "" }) => {
	const gradId = `amGreenTick_${(0, import_react.useId)().replace(/:/g, "")}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		"aria-hidden": "true",
		className: `${SIZE_CLASSES[size]} shrink-0 drop-shadow-[0_0_6px_rgba(16,185,129,0.55)] ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: gradId,
				x1: "2",
				y1: "2",
				x2: "22",
				y2: "22",
				gradientUnits: "userSpaceOnUse",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#34D399"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "55%",
						stopColor: "#10B981"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#059669"
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M12 2L14.55 3.62L17.55 3.45L18.92 6.14L21.55 7.64L21.17 10.63L22.6 13.28L20.52 15.46L20.1 18.44L17.16 19.26L15.16 21.52L12.25 20.55L9.34 21.52L7.34 19.26L4.4 18.44L3.98 15.46L1.9 13.28L3.33 10.63L2.95 7.64L5.58 6.14L6.95 3.45L9.95 3.62L12 2Z",
				fill: `url(#${gradId})`,
				stroke: "#A7F3D0",
				strokeWidth: "0.9"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M8.3 12.25L10.85 14.8L16.1 9.45",
				stroke: "#FFFFFF",
				strokeWidth: "2.35",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			})
		]
	});
};
/**
* Official Blue Tick — Admin-granted Respect Badge exclusively for Hosts & Gifters.
*/
var BlueTickIcon = ({ size = "sm", className = "" }) => {
	const gradId = `amBlueTick_${(0, import_react.useId)().replace(/:/g, "")}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		"aria-hidden": "true",
		className: `${SIZE_CLASSES[size]} shrink-0 drop-shadow-[0_0_7px_rgba(56,189,248,0.65)] ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: gradId,
				x1: "2",
				y1: "2",
				x2: "22",
				y2: "22",
				gradientUnits: "userSpaceOnUse",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#38BDF8"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "50%",
						stopColor: "#0EA5E9"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#2563EB"
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M12 2L14.55 3.62L17.55 3.45L18.92 6.14L21.55 7.64L21.17 10.63L22.6 13.28L20.52 15.46L20.1 18.44L17.16 19.26L15.16 21.52L12.25 20.55L9.34 21.52L7.34 19.26L4.4 18.44L3.98 15.46L1.9 13.28L3.33 10.63L2.95 7.64L5.58 6.14L6.95 3.45L9.95 3.62L12 2Z",
				fill: `url(#${gradId})`,
				stroke: "#BAE6FD",
				strokeWidth: "0.9"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M8.3 12.25L10.85 14.8L16.1 9.45",
				stroke: "#FFFFFF",
				strokeWidth: "2.35",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			})
		]
	});
};
/**
* Official KYC-Only Verified Badge indicator.
* Automatic email/registration ticks are disabled — ONLY users with Super Admin-approved KYC display a Verified Badge.
*/
var VerificationTicks = ({ isBlueTickVerified = false, size = "sm", onClick, className = "" }) => {
	if (!isBlueTickVerified) return null;
	const title = "Official KYC Verified Account";
	const ariaLabel = "Official KYC Verified Badge";
	const icon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlueTickIcon, { size });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `inline-flex items-center shrink-0 ${className}`,
		children: onClick ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: (e) => {
				e.stopPropagation();
				onClick("blue");
			},
			title,
			"aria-label": ariaLabel,
			className: "inline-flex items-center justify-center rounded-full hover:scale-110 active:scale-95 transition-transform cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/30",
			children: icon
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			title,
			"aria-label": ariaLabel,
			className: "inline-flex items-center justify-center",
			children: icon
		})
	});
};
var VerificationTicksInfoModal = ({ isOpen, onClose, displayName, isBlueTickVerified, isOwnProfile = false }) => {
	if (!isOpen) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Official KYC Verification Badge",
		className: "fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#120A24] border border-[#A855F7]/35 shadow-2xl overflow-hidden text-white",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-5 py-4 border-b border-white/10 bg-gradient-to-r from-[#1D1039] via-[#261248] to-[#170C2E] flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-8 h-8 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-sky-300" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-black text-white tracking-tight",
						children: "Official Verification Badge"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-zinc-400 truncate max-w-[230px]",
						children: displayName
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Close",
					className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `p-4 rounded-2xl border transition-colors ${isBlueTickVerified ? "bg-sky-500/12 border-sky-400/40" : "bg-white/[0.03] border-white/10"}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlueTickIcon, { size: "lg" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 flex-wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-black text-sky-300",
										children: "Alpha Mate KYC Verified"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${isBlueTickVerified ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40" : "bg-zinc-800 text-zinc-400 border border-white/10"}`,
										children: isBlueTickVerified ? "KYC Approved" : "Not Verified"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[12px] text-zinc-300 mt-1.5 leading-relaxed",
									children: "The Official Alpha Mate Verified Badge is granted exclusively to members whose identity (KYC) has been verified and approved by Alpha Mate Super Admin."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 mt-2.5 text-[11px] font-semibold text-sky-300/90",
									children: [isBlueTickVerified ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 shrink-0 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5 shrink-0 text-sky-400/80" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBlueTickVerified ? isOwnProfile ? "Your KYC is approved — your official Verified Badge is active across Alpha Mate." : "This member has completed official Alpha Mate KYC identity verification." : "Complete KYC Verification in Settings to earn the official Verified Badge and unlock withdrawals." })]
								})
							]
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "w-full h-11 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold shadow-lg shadow-[#7928CA]/25 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer",
					children: "Got It"
				})]
			})]
		})
	});
};
export { VerificationTicksInfoModal as i, GreenTickIcon as n, VerificationTicks as r, BlueTickIcon as t };
