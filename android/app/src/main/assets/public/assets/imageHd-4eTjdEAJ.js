import { t as smartNetworkService } from "./smartNetworkService-OOEnPpH0.js";
// src/utils/imageHd.ts
/**
* Adaptive High-Definition & WebP/AVIF Image Utility for Alpha Mate.
* - Automatically negotiates WebP/AVIF where supported.
* - Adapts dimensions and compression quality using SmartNetworkService (real RTT/throughput/packet-loss).
* - Provides compressed thumbnail generation for cards, avatars, and lists.
* - Guarantees an empty string ("") is never passed to an <img>, <video>, or <audio> src/poster attribute.
*/
var cachedSupportsWebp = null;
function supportsWebP() {
	if (cachedSupportsWebp !== null) return cachedSupportsWebp;
	if (typeof document === "undefined") {
		cachedSupportsWebp = true;
		return true;
	}
	try {
		const canvas = document.createElement("canvas");
		if (canvas.getContext && canvas.getContext("2d")) {
			cachedSupportsWebp = canvas.toDataURL("image/webp").startsWith("data:image/webp");
			return cachedSupportsWebp;
		}
	} catch {}
	cachedSupportsWebp = true;
	return true;
}
var DEFAULT_AVATAR_URL = "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png";
/**
* Validates that an image/avatar source string is usable and NOT a truncated/corrupted data URI.
*/
function isValidAvatarUrl(url) {
	if (typeof url !== "string") return false;
	const trimmed = url.trim();
	if (!trimmed) return false;
	if (trimmed.startsWith("data:")) {
		const commaIdx = trimmed.indexOf(",");
		if (commaIdx < 10) return false;
		const header = trimmed.slice(0, commaIdx).toLowerCase();
		if (!header.startsWith("data:image/")) return false;
		if (trimmed.slice(commaIdx + 1).length < 32) return false;
		if (header.includes(";base64") && trimmed.length === 1024 && (header.includes("image/jpeg") || header.includes("image/png") || header.includes("image/webp"))) return false;
		return true;
	}
	return trimmed.startsWith("https://") || trimmed.startsWith("http://") || trimmed.startsWith("/") || trimmed.startsWith("blob:");
}
/**
* Returns a trimmed, non-empty, valid image/media URL or the provided fallback (or undefined).
*/
function safeImageSrc(url, fallback) {
	if (typeof url === "string") {
		const trimmed = url.trim();
		if (trimmed.length > 0 && (!trimmed.startsWith("data:") || isValidAvatarUrl(trimmed))) return trimmed;
	}
	if (typeof fallback === "string") {
		const trimmedFallback = fallback.trim();
		if (trimmedFallback.length > 0) return trimmedFallback;
	}
}
function rewriteCdnImageUrl(clean, targetWidth, quality) {
	if (clean.includes("images.unsplash.com")) try {
		const parsed = new URL(clean);
		parsed.searchParams.set("auto", "format");
		parsed.searchParams.set("fit", "crop");
		parsed.searchParams.set("w", String(targetWidth));
		parsed.searchParams.set("q", String(quality));
		if (supportsWebP() && !parsed.searchParams.has("fm")) parsed.searchParams.set("fm", "webp");
		return parsed.toString();
	} catch {
		return clean;
	}
	if (clean.includes("res.cloudinary.com") && clean.includes("/upload/") && !clean.includes("f_auto")) return clean.replace("/upload/", `/upload/f_auto,q_${quality},w_${targetWidth},c_limit/`);
	if (clean.includes("googleusercontent.com") && /=s\d+/i.test(clean)) {
		const avatarCap = Math.min(targetWidth, 256);
		return clean.replace(/=s\d+(-c)?/i, `=s${avatarCap}$1`);
	}
	if (supportsWebP()) {
		if (clean === "/alpha-mate-logo-emblem.png") return "/alpha-mate-logo-emblem.webp";
		if (clean === "/alpha-mate-logo-full.png") return "/alpha-mate-logo-full.webp";
	}
	return clean;
}
function getHdImageUrl(url, fallback) {
	const clean = safeImageSrc(url, fallback);
	if (!clean) return void 0;
	const policy = smartNetworkService.getPolicy();
	return rewriteCdnImageUrl(clean, policy.imageMaxWidth, policy.imageQuality);
}
/**
* Returns a compressed, network-adaptive thumbnail URL for list items, avatars, and grid cards.
*/
function getThumbnailImageUrl(url, fallback, maxWidthOverride) {
	const clean = safeImageSrc(url, fallback);
	if (!clean) return void 0;
	const policy = smartNetworkService.getPolicy();
	return rewriteCdnImageUrl(clean, maxWidthOverride ? Math.min(maxWidthOverride, policy.thumbnailWidth) : policy.thumbnailWidth, policy.thumbnailQuality);
}
export { safeImageSrc as a, isValidAvatarUrl as i, getHdImageUrl as n, getThumbnailImageUrl as r, DEFAULT_AVATAR_URL as t };
