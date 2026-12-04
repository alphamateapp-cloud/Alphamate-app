import "./rolldown-runtime-DQp2zzRu.js";
import { Fn as Check, V as ShieldCheck, ar as require_react, nn as FileText } from "./vendor-icons-MMNcn8JO.js";
import { n as useApp } from "./AppContext-C_Ni0Ft8.js";
import { r as require_jsx_runtime } from "./vendor-motion-atvQFIgH.js";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var LegalConsentCheckboxes = ({ agreedToTerms, onToggleTerms, agreedToPrivacy, onTogglePrivacy, hasError = false }) => {
	const { setCurrentScreen } = useApp();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `rounded-2xl p-3 border transition-colors ${hasError && (!agreedToTerms || !agreedToPrivacy) ? "bg-rose-500/10 border-rose-500/50" : "bg-[#120A24]/90 border-[#A855F7]/25"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "min-h-[44px] flex items-center gap-2.5 px-1.5 py-1 rounded-xl hover:bg-white/[0.03] cursor-pointer select-none",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: agreedToTerms,
						onChange: (e) => onToggleTerms(e.target.checked),
						className: "sr-only peer"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: `w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-[#EC4899] ${agreedToTerms ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] border-[#EC4899] shadow-sm shadow-[#EC4899]/40" : hasError ? "border-rose-400 bg-[#0B0617]" : "border-zinc-500 bg-[#0B0617]"}`,
						children: agreedToTerms && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-white stroke-[3]" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] sm:text-xs text-zinc-200 leading-snug",
						children: [
							"I agree to Alpha Mate's",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: (e) => {
									e.preventDefault();
									e.stopPropagation();
									setCurrentScreen("terms_conditions");
								},
								className: "inline-flex items-center gap-1 text-[#D8B4FE] hover:text-white font-bold underline underline-offset-2 cursor-pointer py-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3 h-3 inline" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Terms & Conditions" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-rose-400 font-bold ml-0.5",
								children: "*"
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "min-h-[44px] flex items-center gap-2.5 px-1.5 py-1 rounded-xl hover:bg-white/[0.03] cursor-pointer select-none",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: agreedToPrivacy,
						onChange: (e) => onTogglePrivacy(e.target.checked),
						className: "sr-only peer"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: `w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-[#EC4899] ${agreedToPrivacy ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] border-[#EC4899] shadow-sm shadow-[#EC4899]/40" : hasError ? "border-rose-400 bg-[#0B0617]" : "border-zinc-500 bg-[#0B0617]"}`,
						children: agreedToPrivacy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-white stroke-[3]" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] sm:text-xs text-zinc-200 leading-snug",
						children: [
							"I have read and agree to Alpha Mate's",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: (e) => {
									e.preventDefault();
									e.stopPropagation();
									setCurrentScreen("privacy_policy");
								},
								className: "inline-flex items-center gap-1 text-[#D8B4FE] hover:text-white font-bold underline underline-offset-2 cursor-pointer py-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3 h-3 inline" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Privacy Policy" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-rose-400 font-bold ml-0.5",
								children: "*"
							})
						]
					})
				]
			})]
		})
	});
};
export { LegalConsentCheckboxes as t };
