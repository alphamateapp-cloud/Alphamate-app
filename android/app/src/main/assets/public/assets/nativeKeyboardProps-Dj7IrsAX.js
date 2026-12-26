import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { r as X } from "./vendor-icons-DBNWhXIh.js";
// src/components/common/EmojiPickerPopover.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var EMOJI_CATEGORIES = [
	{
		id: "smileys",
		icon: "😊",
		label: "Smileys",
		emojis: [
			"😀",
			"😃",
			"😄",
			"😁",
			"😆",
			"😂",
			"🤣",
			"😊",
			"😇",
			"🙂",
			"😉",
			"😍",
			"🥰",
			"😘",
			"😋",
			"😎",
			"🤩",
			"🥳",
			"😏",
			"😌",
			"😴",
			"🤔",
			"🤗",
			"🤭",
			"😮",
			"😲",
			"😳",
			"🥺",
			"😢",
			"😭",
			"😤",
			"😡",
			"🤯",
			"😱",
			"🥵",
			"🥶"
		]
	},
	{
		id: "hearts",
		icon: "❤️",
		label: "Love",
		emojis: [
			"❤️",
			"🩷",
			"🧡",
			"💛",
			"💚",
			"💙",
			"💜",
			"🖤",
			"🤍",
			"💖",
			"💗",
			"💓",
			"💞",
			"💕",
			"💘",
			"💝",
			"❤️‍🔥",
			"💋",
			"💌",
			"💐",
			"🌹",
			"🥀",
			"🌺",
			"🌸"
		]
	},
	{
		id: "party",
		icon: "🎉",
		label: "Party & Gifts",
		emojis: [
			"🎉",
			"🎊",
			"🎁",
			"🎈",
			"🎂",
			"👑",
			"💎",
			"🏆",
			"🥇",
			"🎖️",
			"🔥",
			"✨",
			"🌟",
			"⚡",
			"💫",
			"🎵",
			"🎶",
			"🎤",
			"🎧",
			"🎸",
			"🥂",
			"🍾",
			"🚀",
			"🌈"
		]
	},
	{
		id: "gestures",
		icon: "👏",
		label: "Hands",
		emojis: [
			"👍",
			"👎",
			"👏",
			"🙌",
			"🫶",
			"🤝",
			"🙏",
			"✌️",
			"🤞",
			"🤟",
			"🤘",
			"👌",
			"💪",
			"👋",
			"🤚",
			"✋",
			"🖐️",
			"🤙",
			"🫵",
			"☝️",
			"👀",
			"💯",
			"✅",
			"⭐"
		]
	}
];
var EmojiPickerPopover = ({ onSelect, onClose, className = "" }) => {
	const [activeCat, setActiveCat] = (0, import_react.useState)(EMOJI_CATEGORIES[0].id);
	const current = EMOJI_CATEGORIES.find((c) => c.id === activeCat) || EMOJI_CATEGORIES[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-2xl bg-[#160D2B]/98 border border-[#A855F7]/40 shadow-2xl p-2.5 backdrop-blur-xl text-white ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-1 pb-2 mb-2 border-b border-white/10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-1",
				children: EMOJI_CATEGORIES.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setActiveCat(cat.id),
					title: cat.label,
					className: `h-7 px-2 rounded-lg text-sm transition-colors cursor-pointer ${activeCat === cat.id ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899]" : "bg-white/5 hover:bg-white/10"}`,
					children: cat.icon
				}, cat.id))
			}), onClose && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onClose,
				"aria-label": "Close emoji picker",
				className: "w-7 h-7 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-300 cursor-pointer",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-8 gap-1 max-h-40 overflow-y-auto",
			children: current.emojis.map((emoji) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => onSelect(emoji),
				className: "h-8 rounded-lg hover:bg-white/15 active:scale-90 flex items-center justify-center text-lg transition-transform cursor-pointer",
				children: emoji
			}, emoji))
		})]
	});
};
// src/utils/chatTextHelper.ts
var COMMON_TYPOS = {
	teh: "the",
	thier: "their",
	recieve: "receive",
	dont: "don't",
	cant: "can't",
	wont: "won't",
	im: "I'm",
	ive: "I've",
	id: "I'd",
	ill: "I'll",
	youre: "you're",
	hes: "he's",
	shes: "she's",
	thats: "that's",
	whats: "what's",
	didnt: "didn't",
	doesnt: "doesn't",
	isnt: "isn't",
	arent: "aren't",
	wasnt: "wasn't",
	helpp: "help",
	helo: "hello",
	hllo: "hello",
	plz: "please",
	thx: "thanks",
	welcm: "welcome",
	awsome: "awesome",
	beutiful: "beautiful",
	frend: "friend",
	frnd: "friend",
	sory: "sorry"
};
/**
* Applies lightweight real-time auto-correction when the user presses Space or submits a message,
* while preserving @mentions and emojis untouched.
*/
function applyChatAutoCorrect(input, isFinalSubmit = false) {
	if (!input) return input;
	if (!(isFinalSubmit || input.endsWith(" "))) return input;
	const trailingSpace = input.endsWith(" ");
	const parts = input.split(/(\s+)/);
	let changed = false;
	for (let i = 0; i < parts.length; i += 1) {
		const token = parts[i];
		if (!token || /^\s+$/.test(token) || token.startsWith("@") || /[^\x20-\x7E]/.test(token)) continue;
		if (!isFinalSubmit && i === parts.length - 1) continue;
		const replacement = COMMON_TYPOS[token.toLowerCase()];
		if (replacement) {
			const isCapitalized = token[0] >= "A" && token[0] <= "Z";
			parts[i] = isCapitalized ? replacement.charAt(0).toUpperCase() + replacement.slice(1) : replacement;
			changed = true;
		}
	}
	let out = changed ? parts.join("") : input;
	if (isFinalSubmit) {
		out = out.trim();
		if (out.length > 0 && out[0] >= "a" && out[0] <= "z" && !out.startsWith("@")) out = out[0].toUpperCase() + out.slice(1);
	} else if (trailingSpace && !out.endsWith(" ")) out += " ";
	return out;
}
/**
* Splits a chat/comment text into plain text segments and @mention segments for highlighted rendering.
*/
function splitTextWithMentions(text) {
	if (!text) return [];
	const regex = /(@[a-zA-Z0-9_.-]{1,32})/g;
	const result = [];
	let lastIdx = 0;
	let match;
	while ((match = regex.exec(text)) !== null) {
		if (match.index > lastIdx) result.push({
			text: text.slice(lastIdx, match.index),
			isMention: false
		});
		result.push({
			text: match[0],
			isMention: true
		});
		lastIdx = match.index + match[0].length;
	}
	if (lastIdx < text.length) result.push({
		text: text.slice(lastIdx),
		isMention: false
	});
	return result;
}
// src/utils/nativeKeyboardProps.ts
/**
* Standard HTML attributes that tell Android WebView (Chromium), Gboard,
* Samsung Keyboard, SwiftKey, and iOS Keyboard to expose full native keyboard
* features: Voice-to-Text dictation mic, Auto-Correction, Word Suggestions,
* Spellcheck, and automatic LTR/RTL direction (English + Urdu/Arabic).
*/
var NATIVE_CHAT_INPUT_PROPS = {
	type: "text",
	inputMode: "text",
	enterKeyHint: "send",
	autoComplete: "on",
	autoCorrect: "on",
	autoCapitalize: "sentences",
	spellCheck: true,
	dir: "auto"
};
/**
* Prevents premature form submission when the device IME or Voice Typing engine
* is still composing text (e.g., Urdu/Arabic ligatures or Gboard dictation).
*/
function preventSubmitWhileComposing(e) {
	const nativeEvt = e.nativeEvent;
	if (e.key === "Enter" && (nativeEvt.isComposing || nativeEvt.keyCode === 229)) e.preventDefault();
}
export { EmojiPickerPopover as a, splitTextWithMentions as i, preventSubmitWhileComposing as n, applyChatAutoCorrect as r, NATIVE_CHAT_INPUT_PROPS as t };
