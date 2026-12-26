import "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { Ot as Mic, Pt as Maximize2, kt as MicOff, r as X, ut as Radio } from "./vendor-icons-DBNWhXIh.js";
import { o as safeImageSrc, t as DEFAULT_AVATAR_URL } from "./imageHd-D9_FUHqa.js";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var PartyMiniDock = ({ room, isMuted = false, onExpand, onLeave }) => {
	const viewerCount = Math.max(1, Number(room.activeViewers) || 1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed bottom-20 right-3 z-[85] max-w-[270px] animate-fade-in",
		role: "region",
		"aria-label": "Minimized Party Room",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2.5 pl-2 pr-2 py-2 rounded-2xl bg-[#130b26]/95 border border-purple-400/35 shadow-[0_12px_32px_rgba(0,0,0,0.65)] backdrop-blur-xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onExpand,
				className: "flex items-center gap-2.5 min-w-0 flex-1 text-left group",
				title: "Return to Party Room",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-fuchsia-500 via-purple-400 to-cyan-400",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: safeImageSrc(room.host?.avatar, DEFAULT_AVATAR_URL),
							alt: room.host?.displayName || "Host",
							className: "w-full h-full rounded-full object-cover bg-slate-900"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#130b26] flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-2 h-2 text-white animate-pulse" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-black uppercase tracking-wider text-emerald-400",
								children: "LIVE"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-white/50",
								children: "•"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] text-white/75 font-semibold",
								children: [viewerCount, " online"]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold text-white truncate group-hover:text-amber-300 transition-colors",
						children: room.title || "Party Room"
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1 shrink-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onExpand,
						className: "w-7 h-7 rounded-xl bg-purple-500/25 hover:bg-purple-500/40 border border-purple-400/30 text-purple-100 flex items-center justify-center transition-colors",
						title: "Expand Party Room",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-3.5 h-3.5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `w-6 h-7 rounded-xl flex items-center justify-center ${isMuted ? "text-white/45" : "text-emerald-400"}`,
						title: isMuted ? "Mic Muted" : "Audio Active",
						children: isMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-3.5 h-3.5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onLeave,
						className: "w-7 h-7 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/25 text-rose-200 flex items-center justify-center transition-colors",
						title: "Leave Party Room",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
					})
				]
			})]
		})
	});
};
export { PartyMiniDock };
