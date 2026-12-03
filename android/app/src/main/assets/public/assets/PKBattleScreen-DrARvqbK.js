import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { B as Shield, Bn as Bell, E as Swords, Yt as Flame, Zn as ArrowLeft, b as Trophy, j as Sparkles, tr as require_react } from "./vendor-icons-DlmfMHkL.js";
import { n as useApp } from "./AppContext-3fGAwr3T.js";
import { r as require_jsx_runtime } from "./vendor-motion-CLJRkUFC.js";
// src/screens/PKBattleScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PKBattleScreen = () => {
	const { navigateBack, setCurrentScreen } = useApp();
	const [isNotified, setIsNotified] = import_react.useState(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full h-full bg-gradient-to-b from-[#190A2E] via-[#0E061B] to-[#07030D] text-white flex flex-col justify-between overflow-hidden select-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-30 pt-3 pb-3 px-4 flex items-center justify-between bg-black/40 backdrop-blur-md border-b border-[#A855F7]/20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: navigateBack,
						className: "flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer transition-all",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-3 py-1 rounded-full bg-gradient-to-r from-[#EC4899] to-[#7928CA] flex items-center gap-1.5 shadow-md",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3.5 h-3.5 text-white animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-black tracking-widest uppercase",
								children: "1v1 PK ARENA"
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 flex flex-col items-center justify-center px-6 text-center z-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative inline-flex items-center justify-center mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-24 h-24 rounded-3xl bg-gradient-to-tr from-[#EC4899] via-[#9333EA] to-[#3B82F6] flex items-center justify-center shadow-2xl shadow-[#EC4899]/50 animate-pulse",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-12 h-12 text-white stroke-[2.2]" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute -top-2 -right-2 px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-black font-black text-[10px] uppercase tracking-wider shadow",
							children: "Phase 2"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EC4899]/15 border border-[#EC4899]/30 text-[#EC4899] text-xs font-bold mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GLOBAL 1V1 ARENA" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "text-2xl sm:text-3xl font-black text-white tracking-tight mb-3",
						children: ["PK Battle Mode", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-transparent bg-clip-text bg-gradient-to-r from-[#EC4899] via-[#A855F7] to-[#3B82F6] text-xl sm:text-2xl mt-1",
							children: "Coming Soon!"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-zinc-300 max-w-sm leading-relaxed mb-6",
						children: "High-performance split-screen battles and real-time interactive gift wars are currently under active development. Solo live streaming is live and ready right now!"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3 max-w-xs w-full mb-6 text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-[#1A0E30]/80 border border-purple-500/20",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-7 h-7 rounded-lg bg-pink-500/20 flex items-center justify-center text-pink-400 mb-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-4 h-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-xs text-white block",
									children: "Split Broadcast"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-400",
									children: "Low-latency dual host video"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-[#1A0E30]/80 border border-purple-500/20",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-7 h-7 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 mb-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-4 h-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-xs text-white block",
									children: "Tug of War"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-400",
									children: "Live audience coin gifting"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5 w-full max-w-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setIsNotified(true),
							disabled: isNotified,
							className: `w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg ${isNotified ? "bg-emerald-600 text-white" : "bg-gradient-to-r from-[#EC4899] to-[#7928CA] text-white hover:opacity-95 shadow-[#EC4899]/30"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isNotified ? "Subscribed for Update! 🔔" : "Notify Me On Launch" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setCurrentScreen("home"),
							className: "w-full py-2.5 rounded-xl text-xs font-semibold text-zinc-400 hover:text-white transition-colors cursor-pointer",
							children: "Back to Home Feed"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 py-3 text-center border-t border-white/5 bg-black/40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[10px] text-zinc-400 tracking-wider uppercase font-semibold flex items-center justify-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3.5 h-3.5 text-pink-500 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Alpha Mate Battle Arena • Development in Progress" })]
				})
			})
		]
	});
};
export { PKBattleScreen };
