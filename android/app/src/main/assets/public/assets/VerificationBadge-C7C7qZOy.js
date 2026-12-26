import "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { n as GreenTickIcon, t as BlueTickIcon } from "./VerificationTicks-BuG6vyMQ.js";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var POSITION_CLASSES = {
	"bottom-center": "absolute -bottom-2.5 left-1/2 -translate-x-1/2 z-30",
	"bottom-right": "absolute -bottom-1 -right-1 z-30",
	"right-adjacent": "absolute top-1/2 -translate-y-1/2 left-full ml-1.5 z-30",
	inline: "relative inline-flex"
};
/**
* Reusable `VerificationBadge` overlay designed to attach directly to a profile picture container.
* Uses absolute positioning by default so the Green (verified) and Blue (respected) ticks follow
* the profile image's layout structure without disturbing surrounding header elements.
*/
var VerificationBadge = ({ isVerified = false, isRespected = false, size = "md", position = "bottom-center", onClick, className = "" }) => {
	if (!isVerified && !isRespected) return null;
	const renderBadgeButton = (kind, title, ariaLabel, icon) => {
		if (onClick) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: (e) => {
				e.stopPropagation();
				onClick(kind);
			},
			title,
			"aria-label": ariaLabel,
			className: "inline-flex items-center justify-center rounded-full hover:scale-110 active:scale-95 transition-transform cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/30",
			children: icon
		}, kind);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			title,
			"aria-label": ariaLabel,
			className: "inline-flex items-center justify-center",
			children: icon
		}, kind);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `${POSITION_CLASSES[position]} inline-flex items-center justify-center gap-1 px-1.5 py-0.5 rounded-full bg-[#120B22]/95 backdrop-blur-md border border-white/15 shadow-lg shadow-black/60 whitespace-nowrap ${className}`,
		children: [isVerified && renderBadgeButton("verified", "Green Tick — Verified Account (Automatic)", "Verified Account Green Tick", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GreenTickIcon, { size })), isRespected && renderBadgeButton("respected", "Blue Tick — Official Respect Badge (Admin Granted for Hosts & Gifters)", "Official Blue Tick Respect Badge", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlueTickIcon, { size }))]
	});
};
export { VerificationBadge as t };
