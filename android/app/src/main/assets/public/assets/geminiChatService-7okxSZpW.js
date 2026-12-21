// src/services/geminiChatService.ts
var PRODUCTION_API_URL = "https://api.alphamate.app";
var GEMINI_ASSISTANT_CONVERSATION_ID = "gemini_assistant_inbox";
var GEMINI_ASSISTANT_USER_ID = "alpha_mate_gemini_ai";
var GEMINI_ASSISTANT_NAME = "Alpha AI";
var GEMINI_ASSISTANT_HANDLE = "alpha_ai";
var GEMINI_ASSISTANT_PUBLIC_ID = "AM-AI-001";
var GEMINI_ASSISTANT_AVATAR = "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
      <defs>
        <linearGradient id="amAiBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#4F46E5"/>
          <stop offset="52%" stop-color="#7C3AED"/>
          <stop offset="100%" stop-color="#DB2777"/>
        </linearGradient>
      </defs>
      <rect width="96" height="96" rx="48" fill="url(#amAiBg)"/>
      <circle cx="48" cy="48" r="34" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2.5"/>
      <path d="M48 22L69 66H58.5L53.8 55.5H42.2L37.5 66H27L48 22ZM45.2 47.5H50.8L48 40.8L45.2 47.5Z" fill="#FFFFFF"/>
    </svg>`);
var welcomedSessionKeys = /* @__PURE__ */ new Map();
function resolveGeminiApiBase() {
	if (typeof window === "undefined") return "";
	const proto = window.location.protocol;
	const host = window.location.hostname;
	const port = window.location.port;
	if (!(proto === "capacitor:" || host === "localhost" && !port || Boolean(window.Capacitor?.isNativePlatform?.()))) return "";
	"".trim();
	return PRODUCTION_API_URL;
}
function getInboxStorageKey(userId) {
	return `alphamate_gemini_inbox_v1_${String(userId || "guest").trim() || "guest"}`;
}
function loadInboxBotHistory(userId) {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(getInboxStorageKey(userId));
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter((m) => m && typeof m.id === "string" && (m.role === "user" || m.role === "model") && typeof m.text === "string" && m.text.trim().length > 0).slice(-80);
	} catch {
		return [];
	}
}
function saveInboxBotHistory(userId, messages) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(getInboxStorageKey(userId), JSON.stringify(messages.slice(-80)));
	} catch {}
}
function clearInboxBotHistory(userId) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.removeItem(getInboxStorageKey(userId));
	} catch {}
}
function hasWelcomedInSession(sessionKey, cooldownMs = 6e5) {
	const ts = welcomedSessionKeys.get(sessionKey);
	if (!ts) return false;
	return Date.now() - ts < cooldownMs;
}
function markWelcomedInSession(sessionKey) {
	welcomedSessionKeys.set(sessionKey, Date.now());
	if (welcomedSessionKeys.size > 300) {
		const oldestKey = welcomedSessionKeys.keys().next().value;
		if (oldestKey) welcomedSessionKeys.delete(oldestKey);
	}
}
function isBotMentionMessage(text) {
	const trimmed = text.trim();
	return /^(@ai|@gemini|@alpha\s*ai|\/ai)\b/i.test(trimmed);
}
function stripBotMention(text) {
	return text.trim().replace(/^(@ai|@gemini|@alpha\s*ai|\/ai)\b[:,\s-]*/i, "").trim() || text.trim();
}
async function requestGeminiChat(params) {
	const base = resolveGeminiApiBase();
	const response = await fetch(`${base}/api/gemini/chat`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		signal: params.signal,
		body: JSON.stringify({
			message: params.message,
			history: params.history.slice(-20),
			mode: params.mode,
			context: params.context || {}
		})
	});
	const data = await response.json().catch(() => ({}));
	if (!response.ok || !data?.success || !data?.reply) throw new Error(data?.error || `Gemini chat failed (HTTP ${response.status}).`);
	return {
		reply: String(data.reply).trim(),
		model: String(data.model || "")
	};
}
async function requestGeminiWelcome(params) {
	const base = resolveGeminiApiBase();
	const response = await fetch(`${base}/api/gemini/welcome`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		signal: params.signal,
		body: JSON.stringify({
			userName: params.userName,
			roomType: params.roomType,
			roomTitle: params.roomTitle,
			hostName: params.hostName,
			isSelf: Boolean(params.isSelf),
			vipTier: params.vipTier ?? 0
		})
	});
	const data = await response.json().catch(() => ({}));
	if (!response.ok || !data?.success || !data?.text) throw new Error(data?.error || `Gemini welcome failed (HTTP ${response.status}).`);
	return {
		text: String(data.text).trim(),
		model: String(data.model || "")
	};
}
export { GEMINI_ASSISTANT_PUBLIC_ID as a, hasWelcomedInSession as c, markWelcomedInSession as d, requestGeminiChat as f, stripBotMention as h, GEMINI_ASSISTANT_NAME as i, isBotMentionMessage as l, saveInboxBotHistory as m, GEMINI_ASSISTANT_CONVERSATION_ID as n, GEMINI_ASSISTANT_USER_ID as o, requestGeminiWelcome as p, GEMINI_ASSISTANT_HANDLE as r, clearInboxBotHistory as s, GEMINI_ASSISTANT_AVATAR as t, loadInboxBotHistory as u };
