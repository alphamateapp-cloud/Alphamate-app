import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { s as Capacitor } from "./vendor-capacitor-BxjgvCJD.js";
// src/utils/bioLinkHelper.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/**
* Matches valid external URLs in profile bios:
* - Full http(s):// URLs (e.g., https://whatsapp.com/channel/..., https://instagram.com/...)
* - www. domains (e.g., www.youtube.com/...)
* - Common bare social / channel links (whatsapp.com/channel/..., wa.me/..., t.me/..., instagram.com/..., youtube.com/..., youtu.be/..., tiktok.com/..., facebook.com/..., x.com/..., discord.gg/...)
*/
var BIO_LINK_REGEX = /((?:https?:\/\/|www\.)[^\s<>"'`]+|(?:whatsapp\.com\/channel\/|chat\.whatsapp\.com\/|wa\.me\/|t\.me\/|instagram\.com\/|youtube\.com\/|youtu\.be\/|tiktok\.com\/|facebook\.com\/|x\.com\/|discord\.gg\/)[^\s<>"'`]+)/gi;
var TRAILING_PUNCTUATION_REGEX = /[),.!?;:'"\]}]+$/;
/**
* Safely normalizes and validates a user-supplied bio link.
* Strictly allows ONLY `http:` and `https:` URLs; blocks `javascript:`, `data:`, `vbscript:`, etc.
*/
function normalizeSafeBioUrl(raw) {
	const trimmed = String(raw || "").trim();
	if (!trimmed) return null;
	const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
	try {
		const parsed = new URL(candidate);
		if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
		if (!parsed.hostname || !parsed.hostname.includes(".")) return null;
		return parsed.toString();
	} catch {
		return null;
	}
}
function openExternalBioLink(href, event) {
	if (event) event.stopPropagation();
	const safeHref = normalizeSafeBioUrl(href);
	if (!safeHref) return;
	try {
		if (Capacitor.isNativePlatform()) {
			if (!window.open(safeHref, "_system")) window.open(safeHref, "_blank", "noopener,noreferrer");
			return;
		}
		window.open(safeHref, "_blank", "noopener,noreferrer");
	} catch {}
}
/**
* Renders profile bio text with clickable, safely validated external hyperlinks.
* Preserves whitespace/newlines and never injects raw HTML.
*/
var LinkedBioText = ({ text, className = "", linkClassName = "text-sky-400 hover:text-sky-300 underline decoration-sky-400/60 underline-offset-2 break-all cursor-pointer font-medium" }) => {
	const rawText = String(text || "");
	if (!rawText) return null;
	const nodes = [];
	let lastIndex = 0;
	const regex = new RegExp(BIO_LINK_REGEX.source, "gi");
	let match;
	let keyCounter = 0;
	while ((match = regex.exec(rawText)) !== null) {
		const start = match.index;
		const rawMatched = match[0];
		if (start > lastIndex) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: rawText.slice(lastIndex, start) }, `txt-${keyCounter++}`));
		let urlPart = rawMatched;
		let trailingPart = "";
		const trailingMatch = urlPart.match(TRAILING_PUNCTUATION_REGEX);
		if (trailingMatch) {
			trailingPart = trailingMatch[0];
			urlPart = urlPart.slice(0, urlPart.length - trailingPart.length);
		}
		const safeHref = normalizeSafeBioUrl(urlPart);
		if (safeHref) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: safeHref,
			target: "_blank",
			rel: "noopener noreferrer",
			onClick: (e) => {
				e.preventDefault();
				openExternalBioLink(safeHref, e);
			},
			className: linkClassName,
			title: safeHref,
			children: urlPart
		}, `lnk-${keyCounter++}`));
		else nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: urlPart }, `raw-${keyCounter++}`));
		if (trailingPart) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: trailingPart }, `tr-${keyCounter++}`));
		lastIndex = start + rawMatched.length;
	}
	if (lastIndex < rawText.length) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: rawText.slice(lastIndex) }, `end-${keyCounter++}`));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className,
		children: nodes
	});
};
export { LinkedBioText as t };
