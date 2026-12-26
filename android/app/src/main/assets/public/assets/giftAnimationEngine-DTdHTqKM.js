import { r as __exportAll } from "./rolldown-runtime-DQp2zzRu.js";
import { c as CapacitorHttp, s as Capacitor } from "./vendor-capacitor-D47W6Yzz.js";
import { Ct as writeBatch, Dt as doc, Et as collection, Mt as serverTimestamp, at as deleteDoc, ft as onSnapshot, lt as getDocs, ot as getDoc, yt as setDoc } from "./vendor-firebase-UUq_qwwi.js";
import { P as handleFirestoreError, Sn as firebase_applet_config_default, _ as db, a as OperationType, d as auth, x as ensureFreshFirebaseAuthToken } from "./firebase-CLsra1_k.js";
import { c as smartNetworkService } from "./imageHd-D9_FUHqa.js";
// src/data/alphaMateAnimatedGifts.ts
var ALPHA_MATE_10_GIFT_BY_ID = /* @__PURE__ */ new Map();
// src/services/firestoreGiftMedia.ts
/**
* Canonical virtual URI scheme representing a gift animation or thumbnail stored in
* Firestore's shared `gift_media_assets/{assetId}` collection (with optional `chunks` subcollection).
*
* Used by the shared Alpha Mate Admin Panel when uploading WebM / MP4 / MOV / SVGA / GIF / SVG / PNG
* assets directly into Firestore without requiring external object storage.
*/
var FIRESTORE_GIFT_MEDIA_COLLECTION = "gift_media_assets";
var FIRESTORE_GIFT_MEDIA_SCHEME = "firestore-asset://gift_media_assets/";
var ASSET_URI_PATTERNS = [
	/^firestore-asset:\/\/gift_media_assets\/([^?#]+)/i,
	/^firestore:\/\/gift_media_assets\/([^?#]+)/i,
	/^firestore-media:\/\/(?:gift_media_assets\/)?([^?#]+)/i,
	/^firestore-chunk:\/\/(?:gift_media_assets\/)?([^?#]+)/i,
	/^gift-media-asset:\/\/([^?#]+)/i,
	/^gift-media:\/\/([^?#]+)/i,
	/^gift-asset:\/\/([^?#]+)/i,
	/^media-asset:\/\/([^?#]+)/i,
	/^asset:\/\/(?:gift_media_assets\/)?([^?#]+)/i,
	/^\/?gift_media_assets\/([^?#]+)/i
];
function toFirestoreGiftAssetUrl(assetId) {
	const cleanId = parseFirestoreGiftAssetId(assetId) || String(assetId || "").trim();
	if (!cleanId) return "";
	return `${FIRESTORE_GIFT_MEDIA_SCHEME}${encodeURIComponent(cleanId)}`;
}
function parseFirestoreGiftAssetId(raw) {
	if (typeof raw !== "string") return null;
	const trimmed = raw.trim();
	if (!trimmed) return null;
	for (const pattern of ASSET_URI_PATTERNS) {
		const match = trimmed.match(pattern);
		if (match && match[1]) {
			const candidate = match[1].replace(/\/+$/, "").trim();
			if (!candidate) continue;
			try {
				return decodeURIComponent(candidate);
			} catch {
				return candidate;
			}
		}
	}
	return null;
}
function isFirestoreGiftAssetUrl(raw) {
	return parseFirestoreGiftAssetId(raw) !== null;
}
function normalizeFirestoreGiftAssetUrl(raw) {
	const id = parseFirestoreGiftAssetId(raw);
	return id ? toFirestoreGiftAssetUrl(id) : null;
}
function inferMimeTypeFromHints(mimeHint, fileName, formatHint) {
	const mime = String(mimeHint || "").toLowerCase().trim();
	if (mime && mime !== "application/octet-stream" && mime !== "binary/octet-stream" && (mime.startsWith("video/") || mime.startsWith("image/") || mime.includes("svga"))) return mime.split(";")[0].trim();
	const fmt = String(formatHint || "").toLowerCase().trim();
	const lowerName = String(fileName || "").toLowerCase().trim();
	const combined = `${fmt} ${lowerName}`;
	if (fmt === "webm" || lowerName.endsWith(".webm")) return "video/webm";
	if (fmt === "mp4" || lowerName.endsWith(".mp4")) return "video/mp4";
	if (fmt === "mov" || lowerName.endsWith(".mov")) return "video/quicktime";
	if (fmt === "gif" || lowerName.endsWith(".gif")) return "image/gif";
	if (fmt === "svg" || lowerName.endsWith(".svg")) return "image/svg+xml";
	if (fmt === "png" || lowerName.endsWith(".png")) return "image/png";
	if (fmt === "jpg" || fmt === "jpeg" || lowerName.endsWith(".jpg") || lowerName.endsWith(".jpeg")) return "image/jpeg";
	if (fmt === "webp" || lowerName.endsWith(".webp")) return "image/webp";
	if (fmt === "svga" || lowerName.endsWith(".svga") || combined.includes("svga")) return "application/octet-stream";
	return mime || "application/octet-stream";
}
function sniffMimeTypeFromBytes(bytes, fallbackMime = "application/octet-stream") {
	if (!bytes || bytes.length < 4) return fallbackMime;
	const b0 = bytes[0];
	const b1 = bytes[1];
	const b2 = bytes[2];
	const b3 = bytes[3];
	if (b0 === 26 && b1 === 69 && b2 === 223 && b3 === 163) return "video/webm";
	if (bytes.length >= 12 && bytes[4] === 102 && bytes[5] === 116 && bytes[6] === 121 && bytes[7] === 112) return String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]).toLowerCase() === "qt  " ? "video/quicktime" : "video/mp4";
	if (b0 === 137 && b1 === 80 && b2 === 78 && b3 === 71) return "image/png";
	if (b0 === 71 && b1 === 73 && b2 === 70 && b3 === 56) return "image/gif";
	if (b0 === 255 && b1 === 216 && b2 === 255) return "image/jpeg";
	if (bytes.length >= 12 && b0 === 82 && b1 === 73 && b2 === 70 && b3 === 70 && bytes[8] === 87 && bytes[9] === 69 && bytes[10] === 66 && bytes[11] === 80) return "image/webp";
	try {
		const head = new TextDecoder("utf-8", { fatal: false }).decode(bytes.subarray(0, Math.min(256, bytes.length))).trim().toLowerCase();
		if (head.startsWith("<svg") || head.startsWith("<?xml") && head.includes("<svg")) return "image/svg+xml";
	} catch {}
	return fallbackMime;
}
function hasRecognizableMediaSignature(bytes) {
	if (!bytes || bytes.length < 4) return false;
	if (sniffMimeTypeFromBytes(bytes, "")) return true;
	if (bytes[0] === 120 && (bytes[1] === 1 || bytes[1] === 94 || bytes[1] === 156 || bytes[1] === 218)) return true;
	if (bytes[0] === 80 && bytes[1] === 75 && bytes[2] === 3 && bytes[3] === 4) return true;
	return false;
}
function inferFormatFromMimeType(mimeType) {
	const clean = String(mimeType || "").toLowerCase().split(";")[0].trim();
	if (clean === "video/webm") return "webm";
	if (clean === "video/mp4") return "mp4";
	if (clean === "video/quicktime") return "mov";
	if (clean === "image/gif") return "gif";
	if (clean === "image/svg+xml") return "svg";
	if (clean.includes("svga")) return "svga";
}
function decodeBase64ToUint8Array(rawBase64) {
	let clean = rawBase64.trim();
	const dataHeaderIdx = clean.indexOf(",");
	if (clean.startsWith("data:") && dataHeaderIdx !== -1) clean = clean.slice(dataHeaderIdx + 1);
	clean = clean.replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
	const mod = clean.length % 4;
	if (mod === 2) clean += "==";
	else if (mod === 3) clean += "=";
	const binaryStr = atob(clean);
	const len = binaryStr.length;
	const out = new Uint8Array(len);
	for (let i = 0; i < len; i += 1) out[i] = binaryStr.charCodeAt(i);
	return out;
}
function dataUriToBlob(dataUri) {
	try {
		const trimmed = String(dataUri || "").trim();
		if (!trimmed.startsWith("data:")) return null;
		const commaIdx = trimmed.indexOf(",");
		if (commaIdx === -1) return null;
		const header = trimmed.slice(5, commaIdx);
		const payload = trimmed.slice(commaIdx + 1);
		const isBase64 = /;base64$/i.test(header) || header.toLowerCase().includes(";base64");
		const rawMime = header.split(";")[0]?.trim() || "application/octet-stream";
		if (isBase64) {
			const bytes = decodeBase64ToUint8Array(payload);
			const mimeType = sniffMimeTypeFromBytes(bytes, rawMime);
			const copy = new Uint8Array(bytes.byteLength);
			copy.set(bytes);
			return {
				blob: new Blob([copy.buffer], { type: mimeType }),
				mimeType
			};
		}
		return {
			blob: new Blob([decodeURIComponent(payload)], { type: rawMime || "text/plain;charset=utf-8" }),
			mimeType: rawMime || "text/plain"
		};
	} catch {
		return null;
	}
}
function concatUint8Arrays(parts) {
	let total = 0;
	for (const part of parts) total += part.byteLength;
	const merged = new Uint8Array(total);
	let offset = 0;
	for (const part of parts) {
		merged.set(part, offset);
		offset += part.byteLength;
	}
	return merged;
}
function extractChunkOrder(docId, data, fallbackIndex) {
	const numericCandidates = [
		data.index,
		data.chunkIndex,
		data.order,
		data.seq,
		data.sequence,
		data.part,
		data.partIndex,
		data.chunkNumber,
		data.number
	];
	for (const cand of numericCandidates) {
		const n = Number(cand);
		if (Number.isFinite(n)) return n;
	}
	const idDigits = docId.match(/(\d+)$/);
	if (idDigits && idDigits[1]) {
		const parsed = Number(idDigits[1]);
		if (Number.isFinite(parsed)) return parsed;
	}
	return fallbackIndex;
}
function extractChunkPayload(data) {
	const candidates = [
		data.dataBase64,
		data.base64Data,
		data.dataUrl,
		data.data,
		data.chunk,
		data.chunkData,
		data.base64,
		data.base64Chunk,
		data.content,
		data.payload,
		data.bytes,
		data.binary,
		data.value,
		data.text
	];
	for (const cand of candidates) {
		if (typeof cand === "string" && cand.length > 0) return cand;
		if (cand instanceof Uint8Array && cand.byteLength > 0) return cand;
		if (cand && typeof cand.toUint8Array === "function") {
			const bytes = cand.toUint8Array();
			if (bytes && bytes.byteLength > 0) return bytes;
		}
	}
	return null;
}
function decodeStringChunksToBytes(chunks, preferPerChunk = false) {
	if (chunks.length === 0) return null;
	let headerMime;
	const cleanedChunks = chunks.map((chunk, idx) => {
		let s = chunk.trim();
		if (idx === 0 && s.startsWith("data:")) {
			const match = s.match(/^data:([^;,\s]+)(?:;base64)?,/i);
			if (match && match[1]) headerMime = match[1].toLowerCase().trim();
			const commaIdx = s.indexOf(",");
			if (commaIdx !== -1) s = s.slice(commaIdx + 1);
		}
		return s;
	});
	const intermediateHasPadding = cleanedChunks.slice(0, Math.max(0, cleanedChunks.length - 1)).some((c) => c.trim().endsWith("="));
	const tryConcatenated = () => {
		try {
			const joined = cleanedChunks.join("");
			if (!joined) return null;
			return decodeBase64ToUint8Array(joined);
		} catch {
			return null;
		}
	};
	const tryPerChunk = () => {
		try {
			const arrays = [];
			for (const c of cleanedChunks) {
				if (!c) continue;
				arrays.push(decodeBase64ToUint8Array(c));
			}
			if (arrays.length === 0) return null;
			return concatUint8Arrays(arrays);
		} catch {
			return null;
		}
	};
	if (preferPerChunk || intermediateHasPadding) {
		const perChunkBytes = tryPerChunk();
		if (perChunkBytes && perChunkBytes.byteLength > 0) return {
			bytes: perChunkBytes,
			headerMime
		};
		const concatBytes = tryConcatenated();
		if (concatBytes && concatBytes.byteLength > 0) return {
			bytes: concatBytes,
			headerMime
		};
		return null;
	}
	const concatBytes = tryConcatenated();
	if (concatBytes && concatBytes.byteLength > 0) {
		if (hasRecognizableMediaSignature(concatBytes) || chunks.length === 1) return {
			bytes: concatBytes,
			headerMime
		};
		const perChunkBytes = tryPerChunk();
		if (perChunkBytes && perChunkBytes.byteLength > 0 && hasRecognizableMediaSignature(perChunkBytes)) return {
			bytes: perChunkBytes,
			headerMime
		};
		return {
			bytes: concatBytes,
			headerMime
		};
	}
	const perChunkBytes = tryPerChunk();
	if (perChunkBytes && perChunkBytes.byteLength > 0) return {
		bytes: perChunkBytes,
		headerMime
	};
	return null;
}
/**
* Loads and reassembles a gift media asset stored in Firestore `gift_media_assets/{assetId}`
* (supporting both inline payloads and chunked `gift_media_assets/{assetId}/chunks/*` subcollections).
*/
async function loadFirestoreGiftMediaAsset(assetIdOrUrl) {
	const assetId = parseFirestoreGiftAssetId(assetIdOrUrl) || String(assetIdOrUrl || "").trim();
	if (!assetId) return null;
	try {
		const metaRef = doc(db, FIRESTORE_GIFT_MEDIA_COLLECTION, assetId);
		const metaSnap = await getDoc(metaRef);
		const meta = metaSnap.exists() ? metaSnap.data() : {};
		const fileName = String(meta.fileName || meta.filename || meta.originalFileName || meta.name || "").trim();
		const formatHint = String(meta.format || meta.animationFormat || meta.ext || meta.extension || "").toLowerCase().replace(/^\./, "").trim();
		const baseMime = inferMimeTypeFromHints(meta.mimeType || meta.contentType || meta.type || meta.fileType, fileName, formatHint);
		const redirectUrl = [
			meta.downloadUrl,
			meta.url,
			meta.fileUrl,
			meta.publicUrl,
			meta.storageUrl
		].find((u) => typeof u === "string" && /^https?:\/\//i.test(u.trim()));
		if (typeof redirectUrl === "string" && redirectUrl.trim()) return {
			remoteUrl: redirectUrl.trim(),
			mimeType: baseMime,
			fileName: fileName || void 0,
			format: inferFormatFromMimeType(baseMime)
		};
		const inlinePayload = extractChunkPayload({
			dataBase64: meta.dataBase64,
			data: meta.dataUrl || meta.base64Data || meta.data || meta.base64 || meta.content || meta.payload,
			bytes: meta.bytes || meta.binary
		});
		const declaredChunks = Number(meta.chunkCount ?? meta.totalChunks ?? meta.chunksCount ?? 0);
		if (inlinePayload && (!Number.isFinite(declaredChunks) || declaredChunks <= 1)) {
			if (inlinePayload instanceof Uint8Array) {
				const mimeType = sniffMimeTypeFromBytes(inlinePayload, baseMime);
				const copy = new Uint8Array(inlinePayload.byteLength);
				copy.set(inlinePayload);
				return {
					blob: new Blob([copy.buffer], { type: mimeType }),
					mimeType,
					fileName: fileName || void 0,
					format: inferFormatFromMimeType(mimeType)
				};
			}
			if (inlinePayload.startsWith("data:")) {
				const decoded = dataUriToBlob(inlinePayload);
				if (decoded && decoded.blob.size > 0) return {
					blob: decoded.blob,
					mimeType: decoded.mimeType || baseMime,
					fileName: fileName || void 0,
					format: inferFormatFromMimeType(decoded.mimeType || baseMime)
				};
			} else {
				const bytes = decodeBase64ToUint8Array(inlinePayload);
				if (bytes.byteLength > 0) {
					const mimeType = sniffMimeTypeFromBytes(bytes, baseMime);
					const copy = new Uint8Array(bytes.byteLength);
					copy.set(bytes);
					return {
						blob: new Blob([copy.buffer], { type: mimeType }),
						mimeType,
						fileName: fileName || void 0,
						format: inferFormatFromMimeType(mimeType)
					};
				}
			}
		}
		if (Array.isArray(meta.chunks) && meta.chunks.length > 0) {
			const normalizedEntries = meta.chunks.map((entry, idx) => {
				if (typeof entry === "string") return {
					order: idx,
					payload: entry
				};
				if (entry && typeof entry === "object") {
					const payload = extractChunkPayload(entry);
					if (payload) return {
						order: extractChunkOrder(String(idx), entry, idx),
						payload
					};
				}
				return null;
			}).filter((x) => x !== null).sort((a, b) => a.order - b.order);
			if (normalizedEntries.length > 0) {
				if (normalizedEntries.every((e) => e.payload instanceof Uint8Array)) {
					const merged = concatUint8Arrays(normalizedEntries.map((e) => e.payload));
					const mimeType = sniffMimeTypeFromBytes(merged, baseMime);
					const copy = new Uint8Array(merged.byteLength);
					copy.set(merged);
					return {
						blob: new Blob([copy.buffer], { type: mimeType }),
						mimeType,
						fileName: fileName || void 0,
						format: inferFormatFromMimeType(mimeType)
					};
				}
				const decoded = decodeStringChunksToBytes(normalizedEntries.filter((e) => typeof e.payload === "string").map((e) => e.payload), meta.chunkMode === "binary" || meta.encoding === "chunk-base64");
				if (decoded && decoded.bytes.byteLength > 0) {
					const mimeType = sniffMimeTypeFromBytes(decoded.bytes, decoded.headerMime || baseMime);
					const copy = new Uint8Array(decoded.bytes.byteLength);
					copy.set(decoded.bytes);
					return {
						blob: new Blob([copy.buffer], { type: mimeType }),
						mimeType,
						fileName: fileName || void 0,
						format: inferFormatFromMimeType(mimeType)
					};
				}
			}
		}
		const chunksSnap = await getDocs(collection(db, FIRESTORE_GIFT_MEDIA_COLLECTION, assetId, "chunks"));
		if (chunksSnap.empty) return null;
		const orderedChunks = [];
		let fallbackIdx = 0;
		chunksSnap.forEach((chunkDoc) => {
			const chunkData = chunkDoc.data();
			if (!chunkData) return;
			const payload = extractChunkPayload(chunkData);
			if (!payload) return;
			orderedChunks.push({
				order: extractChunkOrder(chunkDoc.id, chunkData, fallbackIdx),
				payload
			});
			fallbackIdx += 1;
		});
		if (orderedChunks.length === 0) return null;
		orderedChunks.sort((a, b) => a.order - b.order);
		if (orderedChunks.some((c) => c.payload instanceof Uint8Array)) {
			const parts = [];
			for (const item of orderedChunks) if (item.payload instanceof Uint8Array) parts.push(item.payload);
			else parts.push(decodeBase64ToUint8Array(item.payload));
			const merged = concatUint8Arrays(parts);
			if (merged.byteLength === 0) return null;
			const mimeType = sniffMimeTypeFromBytes(merged, baseMime);
			const copy = new Uint8Array(merged.byteLength);
			copy.set(merged);
			return {
				blob: new Blob([copy.buffer], { type: mimeType }),
				mimeType,
				fileName: fileName || void 0,
				format: inferFormatFromMimeType(mimeType)
			};
		}
		const decoded = decodeStringChunksToBytes(orderedChunks.map((c) => c.payload), meta.chunkMode === "binary" || meta.encoding === "chunk-base64");
		if (!decoded || decoded.bytes.byteLength === 0) return null;
		const finalMime = sniffMimeTypeFromBytes(decoded.bytes, decoded.headerMime || baseMime);
		const copy = new Uint8Array(decoded.bytes.byteLength);
		copy.set(decoded.bytes);
		return {
			blob: new Blob([copy.buffer], { type: finalMime }),
			mimeType: finalMime,
			fileName: fileName || void 0,
			format: inferFormatFromMimeType(finalMime)
		};
	} catch (err) {
		console.warn(`[FirestoreGiftMedia] Failed to load asset "${assetId}":`, err);
		return null;
	}
}
var FIRESTORE_BASE64_CHUNK_CHARS = 48e4;
var FIRESTORE_MAX_MEDIA_BYTES = 26214400;
var FIRESTORE_CHUNK_BATCH_SIZE = 8;
function encodeUint8ArrayToBase64(bytes) {
	const sliceSize = 32768;
	const parts = [];
	for (let i = 0; i < bytes.length; i += sliceSize) {
		const sub = bytes.subarray(i, Math.min(i + sliceSize, bytes.length));
		parts.push(String.fromCharCode.apply(null, Array.from(sub)));
	}
	return btoa(parts.join(""));
}
function sanitizeAssetDocId(raw) {
	const cleaned = String(raw || "").trim().replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 72);
	if (cleaned.length >= 4) return cleaned;
	const rand = Math.random().toString(36).slice(2, 8);
	return `gmedia_${Date.now().toString(36)}_${rand}`;
}
function detectBaseFormatFromMimeAndName(mimeType, fileName, formatHint) {
	const hint = String(formatHint || "").toLowerCase().trim();
	const mime = String(mimeType || "").toLowerCase().split(";")[0].trim();
	const lower = String(fileName || "").toLowerCase().trim();
	if (mime === "video/webm" || lower.endsWith(".webm") || hint === "webm") return "webm";
	if (mime === "video/mp4" || lower.endsWith(".mp4") || hint === "mp4") return "mp4";
	if (mime === "video/quicktime" || lower.endsWith(".mov") || hint === "mov") return "mov";
	if (mime === "image/gif" || lower.endsWith(".gif") || hint === "gif") return "gif";
	if (mime === "image/svg+xml" || lower.endsWith(".svg") || hint === "svg" || hint === "svg_animated") return "svg";
	if (mime === "image/png" || lower.endsWith(".png") || hint === "png") return "png";
	if (mime === "image/webp" || lower.endsWith(".webp") || hint === "webp") return "webp";
	if (mime === "image/jpeg" || lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "jpg";
	if (lower.endsWith(".svga") || hint === "svga" || mime.includes("svga")) return "svga";
	return hint || "png";
}
async function probeBrowserMediaMetadata(blob, baseFormat) {
	if (typeof window === "undefined" || typeof document === "undefined") return {};
	const objectUrl = URL.createObjectURL(blob);
	try {
		if (baseFormat === "webm" || baseFormat === "mp4" || baseFormat === "mov") return await new Promise((resolve) => {
			const video = document.createElement("video");
			let settled = false;
			const finish = (meta) => {
				if (settled) return;
				settled = true;
				video.onloadedmetadata = null;
				video.onerror = null;
				video.src = "";
				resolve(meta);
			};
			const timer = setTimeout(() => finish({}), 4e3);
			video.preload = "metadata";
			video.muted = true;
			video.playsInline = true;
			video.onloadedmetadata = () => {
				clearTimeout(timer);
				finish({
					width: video.videoWidth > 0 ? video.videoWidth : void 0,
					height: video.videoHeight > 0 ? video.videoHeight : void 0,
					durationSec: Number.isFinite(video.duration) && video.duration > 0 ? Number(video.duration.toFixed(2)) : void 0
				});
			};
			video.onerror = () => {
				clearTimeout(timer);
				finish({});
			};
			video.src = objectUrl;
		});
		if (baseFormat === "png" || baseFormat === "svg" || baseFormat === "gif" || baseFormat === "webp" || baseFormat === "jpg") return await new Promise((resolve) => {
			const img = new Image();
			let settled = false;
			const finish = (meta) => {
				if (settled) return;
				settled = true;
				img.onload = null;
				img.onerror = null;
				resolve(meta);
			};
			const timer = setTimeout(() => finish({}), 3e3);
			img.onload = () => {
				clearTimeout(timer);
				finish({
					width: img.naturalWidth > 0 ? img.naturalWidth : void 0,
					height: img.naturalHeight > 0 ? img.naturalHeight : void 0
				});
			};
			img.onerror = () => {
				clearTimeout(timer);
				finish({});
			};
			img.src = objectUrl;
		});
		return {};
	} finally {
		URL.revokeObjectURL(objectUrl);
	}
}
/**
* Permanently saves any Admin-uploaded gift thumbnail or animation into Firestore
* (`gift_media_assets/{assetId}` + optional `chunks` subcollection).
*
* Unlike ephemeral container disk (`/uploads/...`), assets saved here survive
* page refreshes, session expiry, container restarts, Railway redeployments,
* and cross-device app updates until an Admin explicitly deletes or replaces them.
*/
async function saveFileToFirestoreGiftMediaAsset(file, options = {}, onProgress) {
	if (!auth.currentUser) throw new Error("Please sign in with an authorized Admin account before uploading media.");
	if (!file || file.size <= 0) throw new Error("Selected file is empty.");
	if (file.size > FIRESTORE_MAX_MEDIA_BYTES) throw new Error(`File is too large (${(file.size / 1048576).toFixed(1)} MB). Max permanent gift media size is 25 MB.`);
	onProgress?.(6);
	const arrayBuffer = await file.arrayBuffer();
	const bytes = new Uint8Array(arrayBuffer);
	const mimeType = sniffMimeTypeFromBytes(bytes, inferMimeTypeFromHints(file.type, file.name, options.format));
	const baseFormat = detectBaseFormatFromMimeAndName(mimeType, file.name, options.format);
	let isAnimatedSvg = false;
	if (baseFormat === "svg") try {
		const svgText = new TextDecoder("utf-8", { fatal: false }).decode(bytes);
		isAnimatedSvg = /<animate\b|<animateTransform\b|<animateMotion\b|@keyframes\b/i.test(svgText);
	} catch {
		isAnimatedSvg = false;
	}
	const format = baseFormat === "svg" && isAnimatedSvg ? "svg_animated" : baseFormat;
	const kind = baseFormat === "webm" || baseFormat === "mp4" || baseFormat === "mov" || baseFormat === "gif" || baseFormat === "svga" ? "animation" : baseFormat === "svg" ? "vector" : "image";
	const hasAlpha = baseFormat === "png" || baseFormat === "webp" || baseFormat === "svg" || baseFormat === "gif" || baseFormat === "webm" || baseFormat === "svga";
	const blob = new Blob([arrayBuffer], { type: mimeType });
	const [meta, base64String] = await Promise.all([probeBrowserMediaMetadata(blob, baseFormat), Promise.resolve(encodeUint8ArrayToBase64(bytes))]);
	onProgress?.(16);
	const assetId = sanitizeAssetDocId(options.assetId);
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	const uploadedBy = auth.currentUser.email || auth.currentUser.uid || "admin";
	const safeOriginalName = (file.name || `gift_media.${baseFormat}`).slice(0, 140);
	const safeLabel = (options.label || safeOriginalName).slice(0, 120);
	const safePurpose = (options.purpose || "general").slice(0, 64);
	const base64Chunks = [];
	for (let offset = 0; offset < base64String.length; offset += FIRESTORE_BASE64_CHUNK_CHARS) base64Chunks.push(base64String.slice(offset, offset + FIRESTORE_BASE64_CHUNK_CHARS));
	const assetRef = doc(db, FIRESTORE_GIFT_MEDIA_COLLECTION, assetId);
	const chunksColRef = collection(db, FIRESTORE_GIFT_MEDIA_COLLECTION, assetId, "chunks");
	if (options.assetId) try {
		const existingChunks = await getDocs(chunksColRef);
		if (!existingChunks.empty) for (let i = 0; i < existingChunks.docs.length; i += 200) {
			const delBatch = writeBatch(db);
			existingChunks.docs.slice(i, i + 200).forEach((d) => delBatch.delete(d.ref));
			await delBatch.commit();
		}
	} catch {}
	const commonMetadata = {
		assetId,
		fileName: safeOriginalName,
		originalName: safeOriginalName,
		label: safeLabel,
		purpose: safePurpose,
		mimeType,
		contentType: mimeType,
		format,
		baseFormat,
		kind,
		hasAlpha,
		isAnimatedSvg,
		fileSizeBytes: bytes.byteLength,
		width: meta.width ?? null,
		height: meta.height ?? null,
		durationSec: meta.durationSec ?? null,
		uploadedBy,
		permanent: true,
		createdAt: nowIso,
		createdAtMs: nowMs,
		updatedAt: nowIso,
		updatedAtMs: nowMs,
		updatedAtServer: serverTimestamp()
	};
	if (base64Chunks.length <= 1) {
		await setDoc(assetRef, {
			...commonMetadata,
			storageType: "firestore-inline",
			chunkCount: 0,
			chunkMode: "inline",
			dataBase64: base64Chunks[0] || ""
		});
		onProgress?.(98);
	} else {
		const totalChunks = base64Chunks.length;
		for (let start = 0; start < totalChunks; start += FIRESTORE_CHUNK_BATCH_SIZE) {
			const batch = writeBatch(db);
			const end = Math.min(start + FIRESTORE_CHUNK_BATCH_SIZE, totalChunks);
			for (let i = start; i < end; i += 1) {
				const chunkDocId = `chunk_${String(i).padStart(4, "0")}`;
				batch.set(doc(chunksColRef, chunkDocId), {
					index: i,
					chunkIndex: i,
					totalChunks,
					dataBase64: base64Chunks[i]
				});
			}
			await batch.commit();
			if (onProgress) {
				const pct = 18 + Math.round(end / totalChunks * 76);
				onProgress(Math.min(95, pct));
			}
		}
		await setDoc(assetRef, {
			...commonMetadata,
			storageType: "firestore-chunked",
			chunkCount: totalChunks,
			chunkMode: "concat-base64"
		});
		onProgress?.(98);
	}
	return {
		assetId,
		url: toFirestoreGiftAssetUrl(assetId),
		mimeType,
		format,
		baseFormat,
		kind,
		fileName: safeOriginalName,
		originalName: safeOriginalName,
		label: safeLabel,
		purpose: safePurpose,
		fileSizeBytes: bytes.byteLength,
		width: meta.width,
		height: meta.height,
		durationSec: meta.durationSec,
		hasAlpha,
		isAnimatedSvg,
		chunkCount: base64Chunks.length <= 1 ? 0 : base64Chunks.length,
		blob,
		createdAt: nowIso,
		createdAtMs: nowMs
	};
}
/**
* Permanently deletes a Firestore gift media asset and all of its chunk documents.
*/
async function deleteFirestoreGiftMediaAsset(assetIdOrUrl) {
	const assetId = parseFirestoreGiftAssetId(assetIdOrUrl) || String(assetIdOrUrl || "").trim();
	if (!assetId) return;
	try {
		const chunksSnap = await getDocs(collection(db, FIRESTORE_GIFT_MEDIA_COLLECTION, assetId, "chunks"));
		if (!chunksSnap.empty) for (let i = 0; i < chunksSnap.docs.length; i += 200) {
			const batch = writeBatch(db);
			chunksSnap.docs.slice(i, i + 200).forEach((d) => batch.delete(d.ref));
			await batch.commit();
		}
	} catch {}
	await deleteDoc(doc(db, FIRESTORE_GIFT_MEDIA_COLLECTION, assetId)).catch(() => {});
}
// src/services/giftMediaCache.ts
var giftMediaCache_exports = /* @__PURE__ */ __exportAll({ downloadGiftToLocalCache: () => downloadGiftToLocalCache });
/**
* Persistent On-Device Gift Media Cache (IndexedDB + In-Memory Blob URL Registry).
*
* Ensures animated gift assets (WebM, SVGA, MP4, MOV, GIF, SVG) and PNG gift icons
* are downloaded once to local storage inside the app. Subsequent gift plays receive
* ONLY lightweight transaction metadata over WebSocket/Firestore and render instantly
* from the local Blob URL with zero buffering, zero stalling, and locked smooth playback.
*/
var DB_NAME = "alphamate_gift_media_cache_v1";
var STORE_NAME = "media_blobs";
var DB_VERSION = 1;
var GIFT_CACHE_STORAGE_NAME = "alphamate-gift-storage-v2";
function toCacheStorageKey(url) {
	if (url.startsWith("http://") || url.startsWith("https://")) return url;
	return `${typeof window !== "undefined" && window.location?.origin ? window.location.origin : "https://alphamate.local"}/__gift_cache__/${encodeURIComponent(url)}`;
}
async function writeBlobToCacheStorage(url, blob, mimeType) {
	if (typeof caches === "undefined") return;
	try {
		const cache = await caches.open(GIFT_CACHE_STORAGE_NAME);
		const headers = new Headers();
		if (mimeType) headers.set("Content-Type", mimeType);
		headers.set("X-Gift-Original-Url", url);
		await cache.put(toCacheStorageKey(url), new Response(blob, { headers }));
	} catch {}
}
async function readBlobFromCacheStorage(url) {
	if (typeof caches === "undefined") return null;
	try {
		const match = await (await caches.open(GIFT_CACHE_STORAGE_NAME)).match(toCacheStorageKey(url));
		if (!match) return null;
		const blob = await match.blob();
		const mimeType = match.headers.get("Content-Type") || blob.type || "application/octet-stream";
		if (!blob || blob.size <= 0 || isInvalidMediaMimeType(mimeType)) return null;
		return {
			blob,
			mimeType
		};
	} catch {
		return null;
	}
}
async function deleteBlobFromCacheStorage(url) {
	if (typeof caches === "undefined") return;
	try {
		await (await caches.open(GIFT_CACHE_STORAGE_NAME)).delete(toCacheStorageKey(url));
	} catch {}
}
var GIFT_VERSION_STORAGE_KEY = "alphamate_gift_asset_versions_v1";
var memoryObjectUrls = /* @__PURE__ */ new Map();
var cachedUrls = /* @__PURE__ */ new Set();
var downloadingUrls = /* @__PURE__ */ new Set();
var failedUrls = /* @__PURE__ */ new Set();
var sizeByUrl = /* @__PURE__ */ new Map();
var inflightDownloads = /* @__PURE__ */ new Map();
var listeners = /* @__PURE__ */ new Set();
var retryAttemptsByUrl = /* @__PURE__ */ new Map();
var pendingRetryGifts = /* @__PURE__ */ new Map();
var onlineRetryListenerBound = false;
var adminSyncInFlight = false;
var queuedAdminSyncGifts = null;
var dbPromise = null;
var indexHydrated = false;
var indexHydratePromise = null;
var notifyScheduled = false;
function notifyListeners() {
	if (notifyScheduled) return;
	notifyScheduled = true;
	const flush = () => {
		notifyScheduled = false;
		listeners.forEach((cb) => {
			try {
				cb();
			} catch {}
		});
	};
	if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") window.requestAnimationFrame(flush);
	else setTimeout(flush, 16);
}
function isBundledLocalAssetUrl(url) {
	return /^\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\//i.test(url.trim());
}
function isInvalidMediaMimeType(mimeType) {
	const clean = String(mimeType || "").toLowerCase().trim();
	if (!clean) return false;
	return clean.startsWith("text/html") || clean.startsWith("text/plain") || clean.startsWith("application/json") || clean.startsWith("application/xhtml");
}
function isCacheableDataUri(url) {
	const lower = url.toLowerCase();
	return lower.startsWith("data:video/") || lower.startsWith("data:audio/") || lower.startsWith("data:image/gif") || lower.startsWith("data:image/png") || lower.startsWith("data:image/webp") || lower.startsWith("data:image/svg+xml") || lower.startsWith("data:application/");
}
/**
* Verifies blob integrity via magic bytes & header inspection before saving to IndexedDB.
* Rejects empty files, HTML error pages, and JSON API error bodies disguised as media.
*/
async function verifyMediaBlobIntegrity(blob, declaredMime) {
	if (!blob || blob.size <= 0) return false;
	if (isInvalidMediaMimeType(declaredMime) || isInvalidMediaMimeType(blob.type)) return false;
	try {
		const buf = await blob.slice(0, Math.min(64, blob.size)).arrayBuffer();
		const bytes = new Uint8Array(buf);
		if (bytes.length === 0) return false;
		const lowerHead = new TextDecoder("utf-8", { fatal: false }).decode(bytes).trimStart().toLowerCase();
		if (lowerHead.startsWith("<!doctype") || lowerHead.startsWith("<html") || lowerHead.startsWith("<head") || lowerHead.startsWith("<body")) return false;
		if (lowerHead.startsWith("{") && !lowerHead.includes("\"v\"") && !lowerHead.includes("\"layers\"")) return false;
		const isPng = bytes.length >= 4 && bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71;
		const isJpeg = bytes.length >= 3 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
		const isGif = bytes.length >= 4 && bytes[0] === 71 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 56;
		const isRiff = bytes.length >= 4 && bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70;
		const isWebm = bytes.length >= 4 && bytes[0] === 26 && bytes[1] === 69 && bytes[2] === 223 && bytes[3] === 163;
		const isIsoBmff = bytes.length >= 8 && bytes[4] === 102 && bytes[5] === 116 && bytes[6] === 121 && bytes[7] === 112;
		const isZlibOrZip = bytes.length >= 2 && bytes[0] === 120 && (bytes[1] === 156 || bytes[1] === 218 || bytes[1] === 1) || bytes.length >= 4 && bytes[0] === 80 && bytes[1] === 75 && bytes[2] === 3 && bytes[3] === 4;
		const isMp3 = bytes.length >= 3 && bytes[0] === 73 && bytes[1] === 68 && bytes[2] === 51 || bytes.length >= 2 && bytes[0] === 255 && (bytes[1] & 224) === 224;
		const isOgg = bytes.length >= 4 && bytes[0] === 79 && bytes[1] === 103 && bytes[2] === 103 && bytes[3] === 83;
		const isSvg = lowerHead.startsWith("<svg") || lowerHead.startsWith("<?xml");
		const isLottie = lowerHead.startsWith("{") && (lowerHead.includes("\"v\"") || lowerHead.includes("\"layers\""));
		if (isPng || isJpeg || isGif || isRiff || isWebm || isIsoBmff || isZlibOrZip || isMp3 || isOgg || isSvg || isLottie) return true;
		const mime = String(declaredMime || blob.type || "").toLowerCase();
		return mime.startsWith("video/") || mime.startsWith("audio/") || mime.startsWith("image/") || mime === "application/octet-stream" || mime.includes("svga");
	} catch {
		return blob.size > 0;
	}
}
async function deleteRecordFromDb(url) {
	const existingObj = memoryObjectUrls.get(url);
	if (existingObj) {
		try {
			URL.revokeObjectURL(existingObj);
		} catch {}
		memoryObjectUrls.delete(url);
	}
	cachedUrls.delete(url);
	sizeByUrl.delete(url);
	failedUrls.delete(url);
	deleteBlobFromCacheStorage(url);
	const db = await openCacheDb();
	if (!db) return;
	await new Promise((resolve) => {
		try {
			const tx = db.transaction(STORE_NAME, "readwrite");
			tx.objectStore(STORE_NAME).delete(url);
			tx.oncomplete = () => resolve();
			tx.onerror = () => resolve();
		} catch {
			resolve();
		}
	});
}
function loadGiftVersionRegistry() {
	if (typeof window === "undefined") return {};
	try {
		const raw = window.localStorage.getItem(GIFT_VERSION_STORAGE_KEY);
		if (!raw) return {};
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}
function saveGiftVersionRegistry(reg) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(GIFT_VERSION_STORAGE_KEY, JSON.stringify(reg));
	} catch {}
}
function isCacheableUrl(url) {
	if (!url || typeof url !== "string") return false;
	const trimmed = normalizeDeployedAssetRuntimeUrl(url.trim());
	if (!trimmed) return false;
	if (trimmed.startsWith("blob:")) return false;
	if (isFirestoreGiftAssetUrl(trimmed)) return true;
	if (trimmed.startsWith("data:")) return isCacheableDataUri(trimmed);
	if (Capacitor.isNativePlatform() && isBundledLocalAssetUrl(trimmed)) return false;
	return trimmed.startsWith("https://") || trimmed.startsWith("http://") || trimmed.startsWith("/");
}
function openCacheDb() {
	if (typeof indexedDB === "undefined") return Promise.resolve(null);
	if (dbPromise) return dbPromise;
	dbPromise = new Promise((resolve) => {
		try {
			const request = indexedDB.open(DB_NAME, DB_VERSION);
			request.onupgradeneeded = () => {
				const db = request.result;
				if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME, { keyPath: "url" });
			};
			request.onsuccess = () => resolve(request.result);
			request.onerror = () => resolve(null);
			request.onblocked = () => resolve(null);
		} catch {
			resolve(null);
		}
	});
	return dbPromise;
}
/**
* Detects constrained/weak mobile networks via SmartNetworkService (real RTT,
* measured throughput, Agora/WebRTC quality, Save-Data, and offline state)
* so background pre-warming yields to live voice/video streams.
*/
function isWeakNetworkConnection() {
	const tier = smartNetworkService.getTier();
	return tier === "weak_4g" || tier === "very_weak" || tier === "offline";
}
/**
* Hydrates the in-memory index AND instant local Blob ObjectURLs from IndexedDB once on boot.
* Because ObjectURLs are populated directly from IndexedDB, subsequent app launches play
* cached gift animations in <10ms with ZERO network traffic — even on 2G/offline connections.
*/
async function hydrateGiftMediaCacheIndex() {
	if (indexHydrated) return;
	if (indexHydratePromise) return indexHydratePromise;
	indexHydratePromise = (async () => {
		try {
			if (typeof navigator !== "undefined" && navigator.storage && typeof navigator.storage.persist === "function") navigator.storage.persist().catch(() => {});
		} catch {}
		const db = await openCacheDb();
		if (!db) {
			indexHydrated = true;
			notifyListeners();
			return;
		}
		await new Promise((resolve) => {
			try {
				const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).openCursor();
				req.onsuccess = () => {
					const cursor = req.result;
					if (cursor) {
						const rec = cursor.value;
						if (rec?.url && rec?.blob instanceof Blob && rec.blob.size > 0 && !isInvalidMediaMimeType(rec.mimeType) && !isInvalidMediaMimeType(rec.blob.type)) {
							cachedUrls.add(rec.url);
							sizeByUrl.set(rec.url, rec.sizeBytes || rec.blob.size);
							if (!memoryObjectUrls.has(rec.url)) try {
								memoryObjectUrls.set(rec.url, URL.createObjectURL(rec.blob));
							} catch {}
						}
						cursor.continue();
					} else resolve();
				};
				req.onerror = () => resolve();
			} catch {
				resolve();
			}
		});
		if (typeof caches !== "undefined") try {
			const cache = await caches.open(GIFT_CACHE_STORAGE_NAME);
			const requests = await cache.keys();
			for (const req of requests) try {
				const res = await cache.match(req);
				if (!res) continue;
				const origUrl = res.headers.get("X-Gift-Original-Url") || req.url;
				if (!origUrl || memoryObjectUrls.has(origUrl)) continue;
				const blob = await res.blob();
				if (blob && blob.size > 0 && !isInvalidMediaMimeType(blob.type)) {
					cachedUrls.add(origUrl);
					sizeByUrl.set(origUrl, blob.size);
					memoryObjectUrls.set(origUrl, URL.createObjectURL(blob));
				}
			} catch {}
		} catch {}
		indexHydrated = true;
		notifyListeners();
	})();
	return indexHydratePromise;
}
async function readRecordFromDb(url) {
	const db = await openCacheDb();
	if (!db) return null;
	return new Promise((resolve) => {
		try {
			const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(url);
			req.onsuccess = () => {
				const rec = req.result;
				if (rec && rec.blob instanceof Blob && rec.blob.size > 0 && !isInvalidMediaMimeType(rec.mimeType) && !isInvalidMediaMimeType(rec.blob.type)) resolve(rec);
				else resolve(null);
			};
			req.onerror = () => resolve(null);
		} catch {
			resolve(null);
		}
	});
}
async function writeRecordToDb(record) {
	const db = await openCacheDb();
	if (!db) return;
	await new Promise((resolve) => {
		try {
			const tx = db.transaction(STORE_NAME, "readwrite");
			tx.objectStore(STORE_NAME).put(record);
			tx.oncomplete = () => resolve();
			tx.onerror = () => resolve();
		} catch {
			resolve();
		}
	});
}
/**
* Synchronous fast-path lookup for an already-loaded local Blob URL.
*/
function getCachedGiftMediaUrlSync(remoteUrl) {
	if (!remoteUrl) return null;
	const normalized = normalizeDeployedAssetRuntimeUrl(remoteUrl);
	return memoryObjectUrls.get(normalized) || memoryObjectUrls.get(remoteUrl) || null;
}
/**
* Resolves a gift media URL to an instant local Blob URL if stored in IndexedDB.
* If not yet cached locally, triggers a background download (when `autoCache` is true)
* so the next play is 100% instant and never hits the network.
*/
async function resolveCachedGiftMediaUrl(rawRemoteUrl, options) {
	const remoteUrl = normalizeDeployedAssetRuntimeUrl(rawRemoteUrl);
	if (!isCacheableUrl(remoteUrl)) return {
		playableUrl: remoteUrl,
		fromCache: false
	};
	const existingMem = memoryObjectUrls.get(remoteUrl);
	if (existingMem) return {
		playableUrl: existingMem,
		fromCache: true
	};
	const record = await readRecordFromDb(remoteUrl);
	if (record?.blob) {
		const objectUrl = URL.createObjectURL(record.blob);
		memoryObjectUrls.set(remoteUrl, objectUrl);
		cachedUrls.add(remoteUrl);
		sizeByUrl.set(remoteUrl, record.sizeBytes || record.blob.size);
		notifyListeners();
		return {
			playableUrl: objectUrl,
			fromCache: true
		};
	}
	if (isFirestoreGiftAssetUrl(remoteUrl) && options?.awaitVirtualAsset !== false) {
		const materialized = await downloadMediaUrlToCache(remoteUrl, options?.giftId || "gift");
		if (materialized) return {
			playableUrl: materialized,
			fromCache: true
		};
		return {
			playableUrl: "",
			fromCache: false
		};
	}
	if (options?.autoCache !== false) downloadMediaUrlToCache(remoteUrl, options?.giftId || "gift");
	return {
		playableUrl: remoteUrl,
		fromCache: false
	};
}
async function fetchRemoteMediaBlobWithFallbacks(remoteUrl) {
	const maxAttempts = 3;
	for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
		const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
		const timeoutHandle = controller ? setTimeout(() => controller.abort(), 65e3) : null;
		try {
			const response = await fetch(remoteUrl, {
				mode: "cors",
				credentials: "omit",
				signal: controller?.signal
			}).catch(() => fetch(remoteUrl, { signal: controller?.signal }));
			if (response.ok) {
				const headerContentType = response.headers.get("content-type") || "";
				if (isInvalidMediaMimeType(headerContentType)) break;
				const downloaded = await response.blob();
				const resolvedMime = downloaded?.type || headerContentType || "application/octet-stream";
				if (downloaded && downloaded.size > 0 && !isInvalidMediaMimeType(resolvedMime)) return {
					blob: downloaded,
					contentType: resolvedMime
				};
			}
		} catch {} finally {
			if (timeoutHandle) clearTimeout(timeoutHandle);
		}
		if (/^https:\/\//i.test(remoteUrl)) {
			if (Capacitor.isNativePlatform()) try {
				const nativeRes = await CapacitorHttp.get({
					url: remoteUrl,
					responseType: "blob"
				});
				if (nativeRes.status >= 200 && nativeRes.status < 300 && nativeRes.data) {
					const ct = nativeRes.headers?.["content-type"] || nativeRes.headers?.["Content-Type"] || "application/octet-stream";
					if (!isInvalidMediaMimeType(ct)) {
						if (typeof nativeRes.data === "string" && nativeRes.data.length > 0) {
							const bytes = decodeBase64ToUint8Array(nativeRes.data);
							if (bytes.byteLength > 0) {
								const sniffedMime = sniffMimeTypeFromBytes(bytes, ct);
								const copy = new Uint8Array(bytes.byteLength);
								copy.set(bytes);
								return {
									blob: new Blob([copy.buffer], { type: sniffedMime }),
									contentType: sniffedMime
								};
							}
						} else if (nativeRes.data instanceof Blob && nativeRes.data.size > 0) return {
							blob: nativeRes.data,
							contentType: nativeRes.data.type || ct
						};
					}
				}
			} catch {}
			else try {
				const proxyController = typeof AbortController !== "undefined" ? new AbortController() : null;
				const proxyTimeout = proxyController ? setTimeout(() => proxyController.abort(), 28e3) : null;
				try {
					const proxyUrl = `/api/gifts/media-proxy?url=${encodeURIComponent(remoteUrl)}`;
					const proxyRes = await fetch(proxyUrl, {
						credentials: "omit",
						signal: proxyController?.signal
					});
					if (proxyRes.ok) {
						const headerCt = proxyRes.headers.get("content-type") || "";
						if (!isInvalidMediaMimeType(headerCt)) {
							const downloaded = await proxyRes.blob();
							const resolvedMime = downloaded?.type || headerCt || "application/octet-stream";
							if (downloaded && downloaded.size > 0 && !isInvalidMediaMimeType(resolvedMime)) return {
								blob: downloaded,
								contentType: resolvedMime
							};
						}
					}
				} finally {
					if (proxyTimeout) clearTimeout(proxyTimeout);
				}
			} catch {}
		}
		if (attempt < maxAttempts) await new Promise((r) => setTimeout(r, 700 * attempt));
	}
	return null;
}
/**
* Immediately stores a freshly uploaded or replaced Blob into persistent IndexedDB,
* Cache Storage, and in-memory ObjectURL cache so Admin Live Preview and thumbnails
* render instantaneously without waiting for a Firestore round-trip download.
*/
async function primeGiftMediaCacheWithBlob(rawRemoteUrl, blob, giftId = "uploaded") {
	const remoteUrl = normalizeDeployedAssetRuntimeUrl(rawRemoteUrl);
	if (!remoteUrl || !blob || blob.size === 0) return null;
	const contentType = blob.type || "application/octet-stream";
	const prevObjectUrl = memoryObjectUrls.get(remoteUrl);
	if (prevObjectUrl && prevObjectUrl.startsWith("blob:")) try {
		URL.revokeObjectURL(prevObjectUrl);
	} catch {}
	const objectUrl = URL.createObjectURL(blob);
	memoryObjectUrls.set(remoteUrl, objectUrl);
	cachedUrls.add(remoteUrl);
	failedUrls.delete(remoteUrl);
	retryAttemptsByUrl.delete(remoteUrl);
	sizeByUrl.set(remoteUrl, blob.size);
	notifyListeners();
	const record = {
		url: remoteUrl,
		giftId,
		blob,
		mimeType: contentType,
		sizeBytes: blob.size,
		updatedAtMs: Date.now()
	};
	await Promise.all([writeRecordToDb(record).catch(() => {}), writeBlobToCacheStorage(remoteUrl, blob, contentType).catch(() => {})]);
	return objectUrl;
}
/**
* Downloads a single remote media URL, Firestore `gift_media_assets` chunked asset, or data URI
* into persistent IndexedDB cache and returns its local Blob ObjectURL.
*/
async function downloadMediaUrlToCache(rawRemoteUrl, giftId = "gift") {
	const remoteUrl = normalizeDeployedAssetRuntimeUrl(rawRemoteUrl);
	if (!isCacheableUrl(remoteUrl)) return null;
	const existingMem = memoryObjectUrls.get(remoteUrl);
	if (existingMem) return existingMem;
	const existingInflight = inflightDownloads.get(remoteUrl);
	if (existingInflight) return existingInflight;
	const task = (async () => {
		try {
			failedUrls.delete(remoteUrl);
			const existingDb = await readRecordFromDb(remoteUrl);
			if (existingDb?.blob) {
				const objUrl = URL.createObjectURL(existingDb.blob);
				memoryObjectUrls.set(remoteUrl, objUrl);
				cachedUrls.add(remoteUrl);
				sizeByUrl.set(remoteUrl, existingDb.sizeBytes || existingDb.blob.size);
				notifyListeners();
				return objUrl;
			}
			const existingCache = await readBlobFromCacheStorage(remoteUrl);
			if (existingCache?.blob) {
				const objUrl = URL.createObjectURL(existingCache.blob);
				memoryObjectUrls.set(remoteUrl, objUrl);
				cachedUrls.add(remoteUrl);
				sizeByUrl.set(remoteUrl, existingCache.blob.size);
				notifyListeners();
				return objUrl;
			}
			downloadingUrls.add(remoteUrl);
			notifyListeners();
			let blob = null;
			let contentType = "application/octet-stream";
			const firestoreAssetId = parseFirestoreGiftAssetId(remoteUrl);
			if (firestoreAssetId) {
				const loaded = await loadFirestoreGiftMediaAsset(firestoreAssetId);
				if (loaded?.blob && loaded.blob.size > 0 && !isInvalidMediaMimeType(loaded.mimeType)) {
					blob = loaded.blob;
					contentType = loaded.mimeType || loaded.blob.type || "application/octet-stream";
				} else if (loaded?.remoteUrl) {
					const fetched = await fetchRemoteMediaBlobWithFallbacks(loaded.remoteUrl);
					if (fetched) {
						blob = fetched.blob;
						contentType = fetched.contentType;
					}
				}
			} else if (remoteUrl.startsWith("data:")) {
				const decoded = dataUriToBlob(remoteUrl);
				if (decoded && decoded.blob.size > 0 && !isInvalidMediaMimeType(decoded.mimeType)) {
					blob = decoded.blob;
					contentType = decoded.mimeType;
				}
			} else {
				const fetched = await fetchRemoteMediaBlobWithFallbacks(remoteUrl);
				if (fetched) {
					blob = fetched.blob;
					contentType = fetched.contentType;
				}
			}
			if (!blob || blob.size === 0) {
				failedUrls.add(remoteUrl);
				return null;
			}
			if (!await verifyMediaBlobIntegrity(blob, contentType)) {
				failedUrls.add(remoteUrl);
				return null;
			}
			const record = {
				url: remoteUrl,
				giftId,
				blob,
				mimeType: contentType,
				sizeBytes: blob.size,
				updatedAtMs: Date.now()
			};
			await Promise.all([writeRecordToDb(record), writeBlobToCacheStorage(remoteUrl, blob, contentType)]);
			const objectUrl = URL.createObjectURL(blob);
			memoryObjectUrls.set(remoteUrl, objectUrl);
			cachedUrls.add(remoteUrl);
			failedUrls.delete(remoteUrl);
			retryAttemptsByUrl.delete(remoteUrl);
			sizeByUrl.set(remoteUrl, blob.size);
			return objectUrl;
		} catch {
			failedUrls.add(remoteUrl);
			return null;
		} finally {
			downloadingUrls.delete(remoteUrl);
			inflightDownloads.delete(remoteUrl);
			notifyListeners();
		}
	})();
	inflightDownloads.set(remoteUrl, task);
	return task;
}
/**
* Extracts the primary animation URL for a Gift (if it has one).
*/
function getGiftPrimaryAnimationUrl(gift) {
	const cfg = gift.advancedConfig;
	if (!cfg) return "";
	if (cfg.optimizedFileUrl && cfg.conversionStatus === "completed") return normalizeDeployedAssetRuntimeUrl(cfg.optimizedFileUrl);
	const fallbackAsset = cfg.animationAssetId ? toFirestoreGiftAssetUrl(cfg.animationAssetId) : "";
	return normalizeDeployedAssetRuntimeUrl(cfg.animationUrl || cfg.optimizedFileUrl || cfg.originalFileUrl || fallbackAsset || "");
}
function getGiftSoundAssetUrl(gift) {
	return normalizeDeployedAssetRuntimeUrl(gift.soundUrl || gift.advancedConfig?.soundUrl || (gift.advancedConfig?.soundAssetId ? toFirestoreGiftAssetUrl(gift.advancedConfig.soundAssetId) : "") || "");
}
function getGiftThumbnailAssetUrl(gift) {
	return normalizeDeployedAssetRuntimeUrl(gift.thumbnailUrl || gift.advancedConfig?.thumbnailUrl || gift.advancedConfig?.previewImageUrl || (gift.advancedConfig?.thumbnailAssetId ? toFirestoreGiftAssetUrl(gift.advancedConfig.thumbnailAssetId) : "") || "");
}
function computeGiftAssetVersion(gift) {
	const anim = getGiftPrimaryAnimationUrl(gift);
	const thumb = getGiftThumbnailAssetUrl(gift);
	const sound = getGiftSoundAssetUrl(gift);
	return `${String(gift.advancedConfig?.updatedAt || "")}|${anim}|${thumb}|${sound}`;
}
/**
* Downloads a gift's animation asset, PNG/Firestore thumbnail, and optional SFX audio into local IndexedDB cache.
*/
async function downloadGiftToLocalCache(gift) {
	const animUrl = getGiftPrimaryAnimationUrl(gift);
	const thumbUrl = getGiftThumbnailAssetUrl(gift);
	const soundUrl = getGiftSoundAssetUrl(gift);
	const tasks = [];
	if (isCacheableUrl(animUrl)) tasks.push(downloadMediaUrlToCache(animUrl, gift.id));
	if (isCacheableUrl(thumbUrl) && thumbUrl !== animUrl) tasks.push(downloadMediaUrlToCache(thumbUrl, `${gift.id}_thumb`));
	if (isCacheableUrl(soundUrl) && soundUrl !== animUrl) tasks.push(downloadMediaUrlToCache(soundUrl, `${gift.id}_sfx`));
	if (tasks.length === 0) return Capacitor.isNativePlatform() && isBundledLocalAssetUrl(animUrl);
	const results = await Promise.all(tasks);
	return !isCacheableUrl(animUrl) || Boolean(results[0]);
}
/**
* Eagerly warms a selected gift's animation, thumbnail, and SFX into RAM Blob URLs
* so pressing Send plays the animation immediately with zero delay.
*/
function warmGiftForInstantPlayback(gift) {
	if (!gift?.id) return;
	const animUrl = getGiftPrimaryAnimationUrl(gift);
	const thumbUrl = getGiftThumbnailAssetUrl(gift);
	const soundUrl = getGiftSoundAssetUrl(gift);
	if (isCacheableUrl(animUrl) && !memoryObjectUrls.has(animUrl)) {
		failedUrls.delete(animUrl);
		downloadMediaUrlToCache(animUrl, gift.id);
	}
	if (isCacheableUrl(thumbUrl) && thumbUrl !== animUrl && !memoryObjectUrls.has(thumbUrl)) {
		failedUrls.delete(thumbUrl);
		downloadMediaUrlToCache(thumbUrl, `${gift.id}_thumb`);
	}
	if (isCacheableUrl(soundUrl) && soundUrl !== animUrl && !memoryObjectUrls.has(soundUrl)) {
		failedUrls.delete(soundUrl);
		downloadMediaUrlToCache(soundUrl, `${gift.id}_sfx`);
	}
}
function bindOnlineRetryListener() {
	if (onlineRetryListenerBound || typeof window === "undefined") return;
	onlineRetryListenerBound = true;
	const triggerPendingRetry = () => {
		if (typeof navigator !== "undefined" && navigator.onLine === false) return;
		if (pendingRetryGifts.size === 0) return;
		const toRetry = Array.from(pendingRetryGifts.values());
		pendingRetryGifts.clear();
		syncAdminGiftsCache(toRetry);
	};
	window.addEventListener("online", triggerPendingRetry);
	if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => {
		if (document.visibilityState === "visible") triggerPendingRetry();
	});
}
/**
* Automatically detects newly added or updated Admin gifts, invalidates stale cached versions,
* and downloads thumbnail + animation + sound assets into IndexedDB with controlled concurrency (2),
* exponential backoff retries, and automatic retry when network connectivity returns.
*/
async function syncAdminGiftsCache(gifts) {
	if (typeof window === "undefined" || !Array.isArray(gifts) || gifts.length === 0) return;
	bindOnlineRetryListener();
	if (adminSyncInFlight) {
		queuedAdminSyncGifts = gifts;
		return;
	}
	adminSyncInFlight = true;
	try {
		await hydrateGiftMediaCacheIndex();
		const versionRegistry = loadGiftVersionRegistry();
		let registryChanged = false;
		const candidatesToDownload = [];
		for (const gift of gifts) {
			if (!gift?.id) continue;
			const activeUrls = [
				getGiftPrimaryAnimationUrl(gift),
				getGiftThumbnailAssetUrl(gift),
				getGiftSoundAssetUrl(gift)
			].filter((u) => isCacheableUrl(u));
			if (activeUrls.length === 0) continue;
			const nextVersion = computeGiftAssetVersion(gift);
			const prevEntry = versionRegistry[gift.id];
			if (prevEntry && prevEntry.version !== nextVersion) {
				const activeSet = new Set(activeUrls);
				for (const oldUrl of prevEntry.urls || []) if (!activeSet.has(oldUrl)) await deleteRecordFromDb(oldUrl);
				for (const u of activeUrls) if (isFirestoreGiftAssetUrl(u) || u.includes("/api/gifts/")) await deleteRecordFromDb(u);
				versionRegistry[gift.id] = {
					version: nextVersion,
					urls: activeUrls
				};
				registryChanged = true;
			} else if (!prevEntry) {
				versionRegistry[gift.id] = {
					version: nextVersion,
					urls: activeUrls
				};
				registryChanged = true;
			}
			if (activeUrls.some((u) => !cachedUrls.has(u) && !memoryObjectUrls.has(u) && !downloadingUrls.has(u))) {
				activeUrls.forEach((u) => {
					failedUrls.delete(u);
					retryAttemptsByUrl.delete(u);
				});
				candidatesToDownload.push(gift);
			}
		}
		if (registryChanged) {
			saveGiftVersionRegistry(versionRegistry);
			notifyListeners();
		}
		if (candidatesToDownload.length === 0) return;
		if (typeof navigator !== "undefined" && navigator.onLine === false) {
			candidatesToDownload.forEach((g) => pendingRetryGifts.set(g.id, g));
			return;
		}
		const ordered = [...candidatesToDownload].sort((a, b) => {
			const aAnim = getGiftPrimaryAnimationUrl(a);
			const bAnim = getGiftPrimaryAnimationUrl(b);
			const aRemote = isBundledLocalAssetUrl(aAnim) ? 1 : 0;
			const bRemote = isBundledLocalAssetUrl(bAnim) ? 1 : 0;
			if (aRemote !== bRemote) return aRemote - bRemote;
			const aCost = Number(a.costInCoins ?? a.coins ?? 0);
			const bCost = Number(b.costInCoins ?? b.coins ?? 0);
			if (aCost !== bCost) return bCost - aCost;
			return (a.priority || 50) - (b.priority || 50);
		});
		const tier = smartNetworkService.getTier();
		const concurrency = tier === "weak_4g" || tier === "very_weak" ? 1 : 3;
		const yieldMs = tier === "weak_4g" || tier === "very_weak" ? 220 : 50;
		const queue = [...ordered];
		const worker = async () => {
			while (queue.length > 0) {
				if (typeof navigator !== "undefined" && navigator.onLine === false) {
					queue.forEach((g) => pendingRetryGifts.set(g.id, g));
					break;
				}
				const gift = queue.shift();
				if (!gift) break;
				if (!await downloadGiftToLocalCache(gift)) {
					const animUrl = getGiftPrimaryAnimationUrl(gift) || gift.id;
					const attempt = (retryAttemptsByUrl.get(animUrl) || 0) + 1;
					retryAttemptsByUrl.set(animUrl, attempt);
					pendingRetryGifts.set(gift.id, gift);
					if (attempt <= 4) {
						const backoffMs = Math.min(15e3, 1500 * Math.pow(2, attempt - 1));
						window.setTimeout(() => {
							if (typeof navigator !== "undefined" && navigator.onLine === false) return;
							failedUrls.delete(animUrl);
							downloadGiftToLocalCache(gift).then((retryOk) => {
								if (retryOk) {
									pendingRetryGifts.delete(gift.id);
									retryAttemptsByUrl.delete(animUrl);
								}
							});
						}, backoffMs);
					}
				} else pendingRetryGifts.delete(gift.id);
				await new Promise((r) => setTimeout(r, yieldMs));
			}
		};
		const workers = Array.from({ length: concurrency }, () => worker());
		await Promise.all(workers);
	} finally {
		adminSyncInFlight = false;
		if (queuedAdminSyncGifts) {
			const nextBatch = queuedAdminSyncGifts;
			queuedAdminSyncGifts = null;
			syncAdminGiftsCache(nextBatch);
		}
	}
}
var prefetchedImageUrls = /* @__PURE__ */ new Set();
/**
* Saves an uncached gift animation to local IndexedDB AFTER playback finishes,
* avoiding bandwidth competition with active voice or streaming <video> elements.
* Skips silently on weak/offline connections to protect voice quality.
*/
function cacheMediaUrlAfterPlayback(remoteUrl, giftId) {
	if (!isCacheableUrl(remoteUrl)) return;
	if (typeof navigator !== "undefined" && navigator.onLine === false) return;
	if (cachedUrls.has(remoteUrl) || memoryObjectUrls.has(remoteUrl) || downloadingUrls.has(remoteUrl)) return;
	window.setTimeout(() => {
		if (typeof navigator !== "undefined" && navigator.onLine === false) return;
		downloadMediaUrlToCache(remoteUrl, giftId);
	}, 600);
}
function isGiftAnimationCached(gift) {
	const animUrl = getGiftPrimaryAnimationUrl(gift);
	if (!animUrl) return false;
	if (Capacitor.isNativePlatform() && isBundledLocalAssetUrl(animUrl)) return true;
	return cachedUrls.has(animUrl) || memoryObjectUrls.has(animUrl);
}
function getGiftMediaCacheSnapshot() {
	let totalBytes = 0;
	sizeByUrl.forEach((sz) => {
		totalBytes += sz;
	});
	return {
		cachedUrls: new Set(cachedUrls),
		downloadingUrls: new Set(downloadingUrls),
		failedUrls: new Set(failedUrls),
		sizeByUrl: new Map(sizeByUrl),
		totalBytes,
		ready: indexHydrated
	};
}
function subscribeGiftMediaCache(listener) {
	listeners.add(listener);
	hydrateGiftMediaCacheIndex();
	return () => {
		listeners.delete(listener);
	};
}
async function clearGiftMediaCache() {
	memoryObjectUrls.forEach((objUrl) => {
		try {
			URL.revokeObjectURL(objUrl);
		} catch {}
	});
	memoryObjectUrls.clear();
	cachedUrls.clear();
	failedUrls.clear();
	retryAttemptsByUrl.clear();
	pendingRetryGifts.clear();
	sizeByUrl.clear();
	prefetchedImageUrls.clear();
	if (typeof window !== "undefined") try {
		window.localStorage.removeItem(GIFT_VERSION_STORAGE_KEY);
	} catch {}
	if (typeof caches !== "undefined") try {
		await caches.delete(GIFT_CACHE_STORAGE_NAME);
	} catch {}
	const db = await openCacheDb();
	if (db) await new Promise((resolve) => {
		try {
			const tx = db.transaction(STORE_NAME, "readwrite");
			tx.objectStore(STORE_NAME).clear();
			tx.oncomplete = () => resolve();
			tx.onerror = () => resolve();
		} catch {
			resolve();
		}
	});
	notifyListeners();
}
// src/services/giftAnimationEngine.ts
var OFFICIAL_ADMIN_EMAILS = /* @__PURE__ */ new Set([
	"alphamateapp@gmail.com",
	"faiziromeo102@gmail.com",
	"saifkhokhar657@gmail.com"
]);
var GIFT_RESET_V154_META_DOC_ID = "reset_v154";
var GIFT_RESET_V155_META_DOC_ID = "reset_v155_zero";
var giftResetV155InFlight = false;
var giftResetV155CompletedForUid = null;
function isKnownLegacySeedGiftId(id) {
	const clean = String(id || "").trim();
	if (!clean) return false;
	if (ALPHA_MATE_10_GIFT_BY_ID.has(clean)) return true;
	if (/^g([1-9]|[12]\d|30)$/i.test(clean)) return true;
	return false;
}
/**
* Permanent post-reset gift visibility check:
* - Always allows any gift with `catalogResetVersion >= 2`.
* - Once the one-time v1.5.5 zero-reset has completed (`resetCompleted === true`),
*   ALWAYS allows ALL Admin-added gifts (whether added via In-App Super Admin,
*   Admin Dashboard, or External Alpha Mate Admin Panel) permanently until
*   Admin explicitly edits or deletes them.
* - Only filters out strictly pre-reset hardcoded legacy seed IDs written before `resetAtMs`
*   without `catalogResetVersion >= 2`.
*/
function isGiftAllowedAfterCatalogReset(gift, options) {
	if (!gift) return false;
	if (Number(gift.catalogResetVersion || 0) >= 2) return true;
	const opts = typeof options === "object" && options !== null ? options : void 0;
	const resetAtMs = Number(opts?.resetAtMs || 0);
	const createdMs = Number(gift.createdAtMs || 0);
	const updatedMs = Number(gift.updatedAtMs || 0);
	const latestMs = Math.max(createdMs, updatedMs);
	if (resetAtMs > 0 && latestMs >= resetAtMs) return true;
	if (opts?.resetCompleted) {
		if (!isKnownLegacySeedGiftId(String(gift.id || "").trim())) return true;
		if (resetAtMs > 0 && latestMs >= resetAtMs) return true;
		return false;
	}
	const id = String(gift.id || "").trim();
	return Boolean(id) && !isKnownLegacySeedGiftId(id);
}
var UNIFIED_GIFTS_COLLECTION = "gifts";
var LEGACY_ADVANCED_GIFTS_COLLECTION = "advancedGifts";
var LEGACY_GIFT_CATALOG_COLLECTION = "giftCatalog";
var DEFAULT_STORAGE_BUCKET = String(firebase_applet_config_default?.storageBucket || "").trim() || "gen-lang-client-0468444352.firebasestorage.app";
var VALID_ANIMATION_TYPES = [
	"sparkle",
	"heart",
	"car",
	"rocket",
	"crown",
	"dragon",
	"yacht",
	"ring"
];
var FORMAT_ALIASES = {
	png: "png",
	"image/png": "png",
	svga: "svga",
	"video/svga": "svga",
	"application/svga": "svga",
	webm: "webm",
	"video/webm": "webm",
	mp4: "mp4",
	"video/mp4": "mp4",
	mov: "mov",
	"video/quicktime": "mov",
	svg: "svg",
	svg_animated: "svg",
	"image/svg+xml": "svg",
	gif: "gif",
	"image/gif": "gif"
};
function convertGsUrlToHttps(gsUrl) {
	const match = gsUrl.trim().match(/^gs:\/\/([^/]+)\/(.+)$/i);
	if (!match || !match[1] || !match[2]) return "";
	const bucket = match[1].trim();
	const objectPath = match[2].replace(/^\/+/, "");
	return `https://firebasestorage.googleapis.com/v0/b/${bucket}/o/${encodeURIComponent(objectPath)}?alt=media`;
}
function convertStoragePathToHttps(rawPath) {
	if (typeof rawPath !== "string") return "";
	const trimmed = rawPath.trim();
	if (!trimmed) return "";
	if (trimmed.startsWith("gs://")) return convertGsUrlToHttps(trimmed);
	if (trimmed.startsWith("https://") || trimmed.startsWith("http://") || trimmed.startsWith("/") || trimmed.startsWith("data:") || isFirestoreGiftAssetUrl(trimmed)) return trimmed;
	if (/^[a-zA-Z]:[\\/]/.test(trimmed) || !trimmed.includes("/") && !/\.[a-z0-9]{2,5}$/i.test(trimmed)) return "";
	const cleanObjectPath = trimmed.replace(/^\/+/, "");
	return `https://firebasestorage.googleapis.com/v0/b/${DEFAULT_STORAGE_BUCKET}/o/${encodeURIComponent(cleanObjectPath)}?alt=media`;
}
function isHttpOrAssetUrl(value) {
	if (typeof value !== "string") return false;
	const trimmed = value.trim();
	if (!trimmed) return false;
	if (/^[a-zA-Z]:[\\/]/.test(trimmed) || trimmed.startsWith("file://") || trimmed.startsWith("/Users/") || trimmed.startsWith("/home/") || trimmed.startsWith("/var/") || trimmed.startsWith("/tmp/")) return false;
	if (isFirestoreGiftAssetUrl(trimmed)) return true;
	if (trimmed.startsWith("gs://")) return true;
	return trimmed.startsWith("https://") || trimmed.startsWith("http://") || trimmed.startsWith("/") || trimmed.startsWith("data:image/") || trimmed.startsWith("data:video/") || trimmed.startsWith("data:application/");
}
/**
* Resolves a bundled `/assets/...` path against Vite's `BASE_URL` so both root deployments
* (Capacitor Android APK `https://localhost/`, Vercel, Firebase Hosting, AI Studio) and
* subpath deployments (e.g. GitHub Pages `/repo-name/`) load local assets reliably.
*/
function resolveBundledAssetPath(assetPath) {
	return assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
}
function isEphemeralPreviewOrigin(originOrUrl) {
	return /^https?:\/\/(ais-dev-|ais-pre-|localhost(?::\d+)?|127\.0\.0\.1(?::\d+)?)/i.test(originOrUrl.trim());
}
/**
* Normalizes deployed `/assets/(aistudio|gifts|backgrounds|party-backgrounds)/...` URLs,
* Firestore `gift_media_assets` virtual URIs, and `gs://` Firebase Storage URIs:
* - Strips ANY origin (including ephemeral AI Studio `ais-dev-*` / `ais-pre-*` preview origins
*   persisted in Firestore) back to the portable local bundled `/assets/...` path so Play Store
*   Android APKs, GitHub web builds, and all custom domains load animations from their own bundle
*   with zero 401/403/CORS failures.
* - Canonicalizes any Firestore `gift_media_assets` reference to `firestore-asset://gift_media_assets/{id}`.
* - Converts `gs://{bucket}/{path}` to an HTTPS Firebase Storage media URL.
*/
function resolveGiftBackendBase() {
	const configuredBase = String("").trim();
	if (/^https?:\/\//i.test(configuredBase) && !configuredBase.includes("YOUR-RAILWAY-DOMAIN")) return configuredBase.replace(/\/$/, "");
	if (Capacitor.isNativePlatform()) return "https://api.alphamate.app";
	if (typeof window !== "undefined") {
		const host = window.location.hostname || "";
		if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".run.app") || host.endsWith(".alphamate.app")) return window.location.origin.replace(/\/$/, "");
	}
	return "https://api.alphamate.app";
}
function resolveUploadedMediaRuntimeUrl(pathOrUrl) {
	const trimmed = String(pathOrUrl || "").trim();
	if (!trimmed) return "";
	if (/^(https?:|blob:|data:)/i.test(trimmed)) return trimmed;
	if (trimmed.startsWith("/uploads/")) {
		const base = resolveGiftBackendBase();
		if (typeof window !== "undefined" && !Capacitor.isNativePlatform()) {
			if (window.location.origin.replace(/\/$/, "") === base) return trimmed;
		}
		return `${base}${trimmed}`;
	}
	return trimmed;
}
function normalizeDeployedAssetRuntimeUrl(url) {
	if (!url) return "";
	const trimmed = String(url).trim();
	if (!trimmed) return "";
	const firestoreNormalized = normalizeFirestoreGiftAssetUrl(trimmed);
	if (firestoreNormalized) return firestoreNormalized;
	if (trimmed.startsWith("gs://")) return convertGsUrlToHttps(trimmed);
	const absAssetMatch = trimmed.match(/^https?:\/\/[^/]+(\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\/.+)$/i);
	if (absAssetMatch && absAssetMatch[1]) return resolveBundledAssetPath(absAssetMatch[1]);
	if (/^\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\//i.test(trimmed)) return resolveBundledAssetPath(trimmed);
	if (trimmed.startsWith("/uploads/")) return resolveUploadedMediaRuntimeUrl(trimmed);
	return trimmed;
}
/**
* Normalizes a gift asset URL before writing to Firestore.
* - Bundled `/assets/...` files ALWAYS stay portable relative `/assets/...` paths (NEVER baked
*   with ephemeral `ais-dev-*.run.app`, `ais-pre-*.run.app`, or `localhost` origins).
* - External CDN/Firebase Storage/R2 HTTPS URLs and Firestore virtual asset URIs are preserved cleanly.
*/
function toFirestorePublicAssetUrl(url, preferAbsoluteHttps = false) {
	const trimmed = String(url || "").trim();
	if (!trimmed || !isHttpOrAssetUrl(trimmed)) return "";
	const firestoreNormalized = normalizeFirestoreGiftAssetUrl(trimmed);
	if (firestoreNormalized) return firestoreNormalized.slice(0, 2048);
	if (trimmed.startsWith("gs://")) return convertGsUrlToHttps(trimmed).slice(0, 2048);
	const bundledMatch = trimmed.match(/^https?:\/\/[^/]+(\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\/.+)$/i);
	const portable = bundledMatch && bundledMatch[1] ? bundledMatch[1] : trimmed;
	if (/^\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\//i.test(portable)) return portable.slice(0, 2048);
	if (preferAbsoluteHttps && portable.startsWith("/") && typeof window !== "undefined" && typeof window.location?.origin === "string" && /^https:\/\//i.test(window.location.origin) && !isEphemeralPreviewOrigin(window.location.origin)) return `${window.location.origin}${portable}`.slice(0, 2048);
	return portable.slice(0, 2048);
}
function isStaticRasterImageUrl(url) {
	if (!url) return false;
	if (isFirestoreGiftAssetUrl(url)) return false;
	let clean = url;
	try {
		clean = decodeURIComponent(url.split("?")[0] || url).toLowerCase();
	} catch {
		clean = (url.split("?")[0] || url).toLowerCase();
	}
	return /\.(png|jpe?g|webp|bmp|ico|avif)$/.test(clean) || url.startsWith("data:image/png") || url.startsWith("data:image/jpeg") || url.startsWith("data:image/webp");
}
function inferAnimationFormatFromUrl(url) {
	if (!url) return void 0;
	const lowerRaw = url.trim().toLowerCase();
	if (lowerRaw.startsWith("data:video/webm")) return "webm";
	if (lowerRaw.startsWith("data:video/mp4")) return "mp4";
	if (lowerRaw.startsWith("data:video/quicktime")) return "mov";
	if (lowerRaw.startsWith("data:image/gif")) return "gif";
	if (lowerRaw.startsWith("data:image/svg+xml")) return "svg";
	if (lowerRaw.startsWith("data:application/") && lowerRaw.includes("svga")) return "svga";
	let decoded = url;
	try {
		decoded = decodeURIComponent(url);
	} catch {
		decoded = url;
	}
	const cleanPath = decoded.split("?")[0].split("#")[0].toLowerCase();
	if (cleanPath.endsWith(".webm") || cleanPath.includes(".webm/")) return "webm";
	if (cleanPath.endsWith(".svga") || cleanPath.includes(".svga/")) return "svga";
	if (cleanPath.endsWith(".mp4") || cleanPath.includes(".mp4/")) return "mp4";
	if (cleanPath.endsWith(".mov") || cleanPath.includes(".mov/")) return "mov";
	if (cleanPath.endsWith(".gif") || cleanPath.includes(".gif/")) return "gif";
	if (cleanPath.endsWith(".svg") || cleanPath.includes(".svg/")) return "svg";
}
function pickFirstValidUrl(candidates, excludeStaticImages = false) {
	let ephemeralFallback = "";
	for (const candidate of candidates) {
		if (!isHttpOrAssetUrl(candidate)) continue;
		const trimmed = normalizeDeployedAssetRuntimeUrl(candidate.trim());
		if (!trimmed) continue;
		if (excludeStaticImages && isStaticRasterImageUrl(trimmed)) continue;
		if (isEphemeralPreviewOrigin(trimmed)) {
			if (!ephemeralFallback) ephemeralFallback = trimmed;
			continue;
		}
		return trimmed;
	}
	return ephemeralFallback;
}
function pickFirstAssetId(candidates) {
	for (const candidate of candidates) {
		if (typeof candidate !== "string") continue;
		const trimmed = candidate.trim();
		if (!trimmed) continue;
		const parsedFromUri = parseFirestoreGiftAssetId(trimmed);
		if (parsedFromUri) return parsedFromUri;
		if (trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("data:") || trimmed.startsWith("gs://") || trimmed.startsWith("/") || /^[a-zA-Z]:[\\/]/.test(trimmed)) continue;
		return trimmed;
	}
	return "";
}
function sanitizeEmojiIcon(rawIcon, fallback = "🎁") {
	if (typeof rawIcon !== "string") return fallback;
	const trimmed = rawIcon.trim();
	if (!trimmed || isHttpOrAssetUrl(rawIcon)) return fallback;
	return trimmed.slice(0, 16);
}
function computeGiftTier(coins) {
	if (coins >= 2e4) return "mythic";
	if (coins >= 5e3) return "legendary";
	if (coins >= 1e3) return "epic";
	if (coins >= 100) return "rare";
	return "common";
}
function timestampToIsoAndMs(value, fallbackMs) {
	if (value && typeof value.toDate === "function") {
		const d = value.toDate();
		return {
			iso: d.toISOString(),
			ms: d.getTime()
		};
	}
	if (typeof value === "string" && value.trim()) {
		const parsed = Date.parse(value);
		if (Number.isFinite(parsed)) return {
			iso: new Date(parsed).toISOString(),
			ms: parsed
		};
	}
	if (typeof value === "number" && Number.isFinite(value) && value > 0) return {
		iso: new Date(value).toISOString(),
		ms: value
	};
	return {
		iso: new Date(fallbackMs).toISOString(),
		ms: fallbackMs
	};
}
function normalizeStatusValue(raw) {
	const rawStr = String(raw.status || "").toLowerCase().trim();
	if (rawStr === "draft") return "draft";
	if (rawStr === "processing") return "processing";
	if (rawStr === "disabled" || rawStr === "paused" || rawStr === "inactive" || rawStr === "hidden" || rawStr === "archived") return "disabled";
	if (raw.show === false || raw.isActive === false || raw.active === false || raw.enabled === false || raw.visible === false || raw.isVisible === false || raw.published === false) return "disabled";
	return "published";
}
var UPLOADED_TEST_WEBM_URL = "/assets/aistudio/alpha_mate_gift_5666_a950c836.webm";
var SAMPLE_TRANSPARENT_SVG_URL = "/assets/gifts/sample_alpha_crown.svg";
/**
* Single authoritative normalizer for BOTH static sticker gifts and animated gifts
* across canonical `/gifts` (v2 & legacy) and legacy `/advancedGifts` documents.
*/
function normalizeUnifiedGiftDoc(id, raw, sourceCollection = "gifts") {
	const coins = Math.max(1, Math.min(1e7, Math.floor(Number(raw.coins ?? raw.costInCoins ?? raw.price ?? 100) || 100)));
	const animationType = VALID_ANIMATION_TYPES.includes(raw.animationType) ? raw.animationType : coins >= 1e4 ? "dragon" : coins >= 1e3 ? "crown" : "sparkle";
	const nestedAnimation = raw.animation && typeof raw.animation === "object" ? raw.animation : void 0;
	const nestedMedia = raw.media && typeof raw.media === "object" ? raw.media : void 0;
	const nestedAssets = raw.assets && typeof raw.assets === "object" ? raw.assets : void 0;
	const nestedAnimAsset = raw.animationAsset && typeof raw.animationAsset === "object" ? raw.animationAsset : void 0;
	const nestedMediaAsset = raw.mediaAsset && typeof raw.mediaAsset === "object" ? raw.mediaAsset : void 0;
	const nestedThumbAsset = raw.thumbnailAsset && typeof raw.thumbnailAsset === "object" ? raw.thumbnailAsset : void 0;
	const nestedThumbObj = raw.thumbnail && typeof raw.thumbnail === "object" ? raw.thumbnail : void 0;
	const rawFormat = String(raw.format || raw.animationFormat || raw.mediaType || raw.fileType || raw.animationMimeType || raw.mimeType || raw.contentType || nestedAnimation?.format || nestedAnimation?.mimeType || nestedMedia?.format || nestedMedia?.mimeType || nestedAnimAsset?.format || nestedAnimAsset?.mimeType || raw.analysis?.format || "").toLowerCase().split(";")[0].trim();
	const rawFileNameHint = String(raw.animationFileName || raw.fileName || raw.filename || raw.originalFileName || nestedAnimation?.fileName || nestedMedia?.fileName || nestedAnimAsset?.fileName || "").trim();
	const thumbnailAssetId = pickFirstAssetId([
		raw.thumbnailAssetId,
		raw.iconAssetId,
		raw.previewAssetId,
		raw.imageAssetId,
		raw.pngAssetId,
		raw.thumbAssetId,
		raw.thumbnailMediaId,
		raw.iconMediaId,
		raw.previewMediaId,
		raw.thumbnailMediaAssetId,
		raw.iconMediaAssetId,
		nestedAssets?.thumbnailAssetId,
		nestedAssets?.iconAssetId,
		nestedAssets?.previewAssetId,
		nestedMedia?.thumbnailAssetId,
		nestedThumbAsset?.id,
		nestedThumbAsset?.assetId,
		nestedThumbObj?.assetId,
		parseFirestoreGiftAssetId(raw.thumbnailUrl),
		parseFirestoreGiftAssetId(raw.previewImageUrl),
		parseFirestoreGiftAssetId(raw.iconUrl)
	]);
	const thumbnailFirestoreUrl = thumbnailAssetId ? toFirestoreGiftAssetUrl(thumbnailAssetId) : "";
	const animationAssetId = pickFirstAssetId([
		raw.animationAssetId,
		raw.mediaAssetId,
		raw.giftMediaAssetId,
		raw.videoAssetId,
		raw.webmAssetId,
		raw.svgaAssetId,
		raw.mp4AssetId,
		raw.animationMediaId,
		raw.animationMediaAssetId,
		raw.animationChunkAssetId,
		raw.animationChunkId,
		raw.fileAssetId,
		raw.storageAssetId,
		raw.assetId,
		raw.mediaId,
		nestedAnimation?.assetId,
		nestedAnimation?.mediaAssetId,
		nestedAnimation?.id,
		nestedMedia?.animationAssetId,
		nestedMedia?.assetId,
		nestedMedia?.mediaAssetId,
		nestedAssets?.animationAssetId,
		nestedAssets?.mediaAssetId,
		nestedAssets?.videoAssetId,
		nestedAssets?.webmAssetId,
		nestedAssets?.svgaAssetId,
		nestedAnimAsset?.id,
		nestedAnimAsset?.assetId,
		nestedMediaAsset?.id,
		nestedMediaAsset?.assetId,
		parseFirestoreGiftAssetId(raw.optimizedFileUrl),
		parseFirestoreGiftAssetId(raw.animationUrl),
		parseFirestoreGiftAssetId(raw.videoUrl),
		parseFirestoreGiftAssetId(raw.mediaUrl),
		parseFirestoreGiftAssetId(raw.fileUrl),
		parseFirestoreGiftAssetId(raw.originalFileUrl)
	]);
	const animationFirestoreUrl = animationAssetId ? toFirestoreGiftAssetUrl(animationAssetId) : "";
	const rawIconIsUrl = isHttpOrAssetUrl(raw.icon) ? raw.icon.trim() : "";
	const pngThumbnailUrl = pickFirstValidUrl([
		raw.thumbnailUrl,
		raw.previewImageUrl,
		raw.iconUrl,
		raw.imageUrl,
		raw.pngUrl,
		raw.iconImageUrl,
		raw.iconImage,
		raw.staticIconUrl,
		raw.cardImageUrl,
		raw.previewUrl,
		typeof raw.thumbnail === "string" ? raw.thumbnail : "",
		raw.image,
		raw.photoUrl,
		raw.photoURL,
		raw.coverUrl,
		nestedAssets?.thumbnailUrl,
		nestedAssets?.iconUrl,
		nestedAssets?.previewImageUrl,
		nestedMedia?.thumbnailUrl,
		nestedThumbObj?.url,
		nestedThumbAsset?.url,
		convertStoragePathToHttps(raw.thumbnailStoragePath || raw.thumbnailPath || raw.iconStoragePath),
		thumbnailFirestoreUrl,
		rawIconIsUrl,
		rawFormat === "png" || rawFormat === "static" ? raw.assetUrl : "",
		rawFormat === "png" || rawFormat === "static" ? raw.fileUrl : ""
	]);
	const animationAssetUrl = pickFirstValidUrl([
		raw.optimizedFileUrl,
		raw.animationUrl,
		raw.webmUrl,
		raw.videoUrl,
		raw.svgaUrl,
		raw.svgaFileUrl,
		raw.mp4Url,
		raw.movUrl,
		raw.gifUrl,
		raw.lottieUrl,
		raw.animationFileUrl,
		raw.animationAssetUrl,
		raw.animationSrc,
		raw.videoSrc,
		raw.playbackUrl,
		raw.fullscreenUrl,
		raw.fullScreenUrl,
		raw.effectUrl,
		raw.giftVideoUrl,
		raw.mediaUrl,
		raw.assetUrl,
		raw.downloadUrl,
		raw.fileUrl,
		raw.originalFileUrl,
		nestedAnimation?.optimizedFileUrl,
		nestedAnimation?.url,
		nestedAnimation?.downloadUrl,
		nestedAnimation?.fileUrl,
		nestedMedia?.animationUrl,
		nestedMedia?.videoUrl,
		nestedMedia?.url,
		nestedAssets?.optimizedFileUrl,
		nestedAssets?.animationUrl,
		nestedAssets?.videoUrl,
		nestedAssets?.webmUrl,
		nestedAssets?.svgaUrl,
		nestedAnimAsset?.url,
		nestedMediaAsset?.url,
		convertStoragePathToHttps(raw.animationStoragePath || raw.animationPath || raw.videoStoragePath || raw.storagePath || raw.filePath),
		animationFirestoreUrl
	], rawFormat !== "png" && raw.animationFormat !== "png");
	const inferredFromUrl = inferAnimationFormatFromUrl(animationAssetUrl) || inferAnimationFormatFromUrl(rawFileNameHint);
	const explicitAnimatedFormat = FORMAT_ALIASES[rawFormat] || inferredFromUrl || (animationAssetUrl && (rawFormat === "video" || rawFormat === "animation" || rawFormat === "animated") ? "webm" : void 0) || (animationAssetUrl && !isStaticRasterImageUrl(animationAssetUrl) ? "webm" : void 0);
	const giftKind = raw.giftKind === "static" && !animationAssetUrl ? "static" : animationAssetUrl && explicitAnimatedFormat ? "animated" : "static";
	const format = explicitAnimatedFormat || "webm";
	const isVideoLike = giftKind === "animated" && (format === "webm" || format === "mp4" || format === "mov");
	const rawDurationMs = Number(raw.durationMs);
	const rawDurationSec = Number(raw.duration ?? raw.analysis?.durationSec);
	const durationValue = Number.isFinite(rawDurationMs) && rawDurationMs > 0 ? rawDurationMs : Number.isFinite(rawDurationSec) && rawDurationSec > 0 ? rawDurationSec * 1e3 : isVideoLike ? 1e4 : 4e3;
	const durationMs = Math.min(6e4, Math.max(1500, Math.round(durationValue)));
	const modeRaw = String(raw.displayMode || raw.animationMode || "").toLowerCase();
	const displayMode = modeRaw === "overlay_background" || modeRaw.includes("overlay") || modeRaw.includes("background") ? "overlay_background" : modeRaw === "transparent" || modeRaw.includes("transparent") && !modeRaw.includes("semi") ? "transparent" : giftKind === "animated" && (format === "svga" || format === "svg") ? "transparent" : "semi_transparent";
	const transparencyStatus = raw.transparencyStatus === "alpha_verified" || raw.transparencyStatus === "alpha_limited_gif" || raw.transparencyStatus === "opaque_no_alpha" ? raw.transparencyStatus : giftKind === "animated" && (format === "svga" || format === "svg") ? "alpha_verified" : giftKind === "animated" ? "opaque_no_alpha" : "unknown";
	const rawOpacityNum = Number(raw.opacity);
	const opacity = Number.isFinite(rawOpacityNum) ? Math.min(100, Math.max(0, Math.round(rawOpacityNum))) : 92;
	const rawVolumeNum = Number(raw.volume);
	const volume = Number.isFinite(rawVolumeNum) ? Math.min(100, Math.max(0, Math.round(rawVolumeNum))) : 100;
	const playbackSpeed = Math.min(2, Math.max(.5, Number(raw.playbackSpeed ?? 1) || 1));
	const scale = Math.min(1.5, Math.max(.4, Number(raw.scale ?? 1) || 1));
	const rawOrderNum = Number(raw.displayOrder ?? raw.order ?? raw.priority);
	const displayOrder = Number.isFinite(rawOrderNum) ? Math.min(1e4, Math.max(0, Math.round(rawOrderNum))) : 50;
	const priority = Math.min(100, Math.max(1, Math.round(Number(raw.priority ?? raw.order ?? displayOrder) || 50)));
	const status = normalizeStatusValue(raw);
	const isActive = status === "published";
	const fallbackNow = Date.now();
	const createdTs = timestampToIsoAndMs(raw.createdAt ?? raw.createdAtMs, Number(raw.createdAtMs) || fallbackNow);
	const updatedTs = timestampToIsoAndMs(raw.updatedAt ?? raw.updatedAtMs, Number(raw.updatedAtMs) || createdTs.ms);
	const chromaKeyEnabled = typeof raw.chromaKeyEnabled === "boolean" ? raw.chromaKeyEnabled : void 0;
	const chromaKeyAutoDetect = typeof raw.chromaKeyAutoDetect === "boolean" ? raw.chromaKeyAutoDetect : void 0;
	const chromaKeyColor = typeof raw.chromaKeyColor === "string" && /^#[0-9a-f]{3,6}$/i.test(raw.chromaKeyColor.trim()) ? raw.chromaKeyColor.trim() : void 0;
	const rawChromaSim = Number(raw.chromaKeySimilarity);
	const chromaKeySimilarity = Number.isFinite(rawChromaSim) ? Math.min(.65, Math.max(.05, Number(rawChromaSim.toFixed(3)))) : void 0;
	const rawChromaSmooth = Number(raw.chromaKeySmoothness);
	const chromaKeySmoothness = Number.isFinite(rawChromaSmooth) ? Math.min(.35, Math.max(.01, Number(rawChromaSmooth.toFixed(3)))) : void 0;
	const rawChromaSpill = Number(raw.chromaKeySpill);
	const chromaKeySpill = Number.isFinite(rawChromaSpill) ? Math.min(1, Math.max(0, Number(rawChromaSpill.toFixed(3)))) : void 0;
	const edgeFeather = typeof raw.edgeFeather === "boolean" ? raw.edgeFeather : isVideoLike && transparencyStatus !== "alpha_verified" && chromaKeyEnabled !== true;
	const blendMode = raw.blendMode === "screen" || raw.blendMode === "lighten" ? raw.blendMode : "normal";
	const needsSchemaSync = sourceCollection !== "gifts" || Number(raw.schemaVersion) !== 2 || raw.giftKind !== "static" && raw.giftKind !== "animated" || typeof raw.priority !== "number" || typeof raw.isActive !== "boolean" || typeof raw.show !== "boolean" || typeof raw.createdAtMs !== "number" || typeof raw.updatedAtMs !== "number" || ![
		"draft",
		"processing",
		"published",
		"disabled",
		"Active",
		"Paused"
	].includes(String(raw.status || ""));
	const normalizedOptimizedUrl = giftKind === "animated" && typeof raw.optimizedFileUrl === "string" && isHttpOrAssetUrl(raw.optimizedFileUrl) ? normalizeDeployedAssetRuntimeUrl(raw.optimizedFileUrl) : giftKind === "animated" ? animationAssetUrl : void 0;
	const normalizedOriginalUrl = giftKind === "animated" && typeof raw.originalFileUrl === "string" && isHttpOrAssetUrl(raw.originalFileUrl) ? normalizeDeployedAssetRuntimeUrl(raw.originalFileUrl) : giftKind === "animated" ? animationAssetUrl : "";
	return {
		id,
		schemaVersion: Number(raw.schemaVersion) || 1,
		giftKind,
		name: String(raw.name || "Unnamed Gift").trim().slice(0, 100) || "Unnamed Gift",
		description: String(raw.description || "").slice(0, 500),
		category: String(raw.category || (giftKind === "animated" ? "VIP & Special" : "Stickers")).trim().slice(0, 64) || "General",
		coins,
		tier: computeGiftTier(coins),
		icon: sanitizeEmojiIcon(raw.icon, giftKind === "animated" ? "🎬" : "🎁"),
		thumbnailUrl: pngThumbnailUrl || void 0,
		previewImageUrl: pngThumbnailUrl || void 0,
		thumbnailAssetId: thumbnailAssetId || void 0,
		originalFileUrl: normalizedOriginalUrl,
		optimizedFileUrl: normalizedOptimizedUrl,
		animationUrl: giftKind === "animated" ? animationAssetUrl : "",
		animationAssetId: animationAssetId || void 0,
		format,
		animationType,
		displayMode,
		transparencyStatus,
		opacity,
		volume,
		durationMs,
		loop: Boolean(raw.loop),
		playbackSpeed,
		position: raw.position === "top" || raw.position === "bottom" || raw.position === "center" ? raw.position : "fullscreen",
		scale,
		priority,
		displayOrder,
		enableParticles: raw.enableParticles !== false,
		enableSound: raw.enableSound !== false,
		edgeFeather,
		blendMode,
		chromaKeyEnabled,
		chromaKeyAutoDetect,
		chromaKeyColor,
		chromaKeySimilarity,
		chromaKeySmoothness,
		chromaKeySpill,
		status,
		isActive,
		show: isActive,
		conversionStatus: raw.conversionStatus === "pending" || raw.conversionStatus === "converting" || raw.conversionStatus === "completed" || raw.conversionStatus === "failed" || raw.conversionStatus === "unsupported" ? raw.conversionStatus : "not_needed",
		conversionMessage: typeof raw.conversionMessage === "string" ? raw.conversionMessage.slice(0, 500) : void 0,
		analysis: raw.analysis && typeof raw.analysis === "object" ? raw.analysis : void 0,
		isTestGift: Boolean(raw.isTestGift || id === "test_gift_alpha_mate_10000"),
		createdAt: createdTs.iso,
		createdAtMs: createdTs.ms,
		updatedAt: updatedTs.iso,
		updatedAtMs: updatedTs.ms,
		createdBy: typeof raw.createdBy === "string" ? raw.createdBy.slice(0, 128) : void 0,
		catalogResetVersion: Math.max(0, Math.floor(Number(raw.catalogResetVersion) || 0)),
		sourceCollection,
		needsSchemaSync
	};
}
/**
* Converts a UnifiedGiftConfig (static OR animated) into the runtime `Gift` model
* consumed by PartyRoomsScreen, LiveStreamScreen, MomentsScreen, and GiftAnimationOverlay.
*/
function unifiedGiftToGift(config) {
	const coins = Math.max(1, Math.floor(config.coins));
	const tier = config.tier || computeGiftTier(coins);
	const playableAnimUrl = config.optimizedFileUrl || config.animationUrl || config.originalFileUrl || "";
	const isAnimated = (config.giftKind ?? (playableAnimUrl ? "animated" : "static")) === "animated" && Boolean(playableAnimUrl);
	return {
		id: config.id,
		name: config.name,
		icon: config.icon || (isAnimated ? config.format === "svg" ? "✨" : config.format === "gif" ? "🎞️" : "🎬" : "🎁"),
		coins,
		costInCoins: coins,
		animationType: config.animationType || (coins >= 1e4 ? "dragon" : coins >= 1e3 ? "crown" : "sparkle"),
		thumbnailUrl: config.thumbnailUrl || config.previewImageUrl || void 0,
		tier,
		durationMs: config.durationMs,
		opacity: config.opacity ?? 100,
		volume: config.volume ?? 100,
		displayOrder: config.displayOrder ?? config.priority ?? 50,
		triggersScreenShake: coins >= 5e3,
		description: config.description || "",
		priority: config.displayOrder ?? config.priority,
		isTestGift: Boolean(config.isTestGift),
		advancedConfig: isAnimated ? config : void 0,
		adminCatalog: true,
		catalogVisible: config.status === "published"
	};
}
/** Backward-compatible alias for components importing `advancedGiftConfigToGift`. */
var advancedGiftConfigToGift = unifiedGiftToGift;
function computeSyncStats(gifts) {
	let animatedCount = 0;
	let staticCount = 0;
	let publishedCount = 0;
	let draftOrPausedCount = 0;
	let legacyCount = 0;
	let unindexedCount = 0;
	for (const g of gifts) {
		if (g.giftKind === "animated" && Boolean(g.optimizedFileUrl || g.animationUrl || g.originalFileUrl)) animatedCount += 1;
		else staticCount += 1;
		if (g.status === "published") publishedCount += 1;
		else draftOrPausedCount += 1;
		if (g.sourceCollection === "advancedGifts") legacyCount += 1;
		if (g.needsSchemaSync && g.sourceCollection !== "default") unindexedCount += 1;
	}
	return {
		total: gifts.length,
		animatedCount,
		staticCount,
		publishedCount,
		draftOrPausedCount,
		legacyCount,
		unindexedCount
	};
}
function sortUnifiedGifts(list) {
	return [...list].sort((a, b) => {
		if (a.isTestGift && !b.isTestGift) return -1;
		if (!a.isTestGift && b.isTestGift) return 1;
		const oDiff = (a.displayOrder ?? a.priority ?? 50) - (b.displayOrder ?? b.priority ?? 50);
		if (oDiff !== 0) return oDiff;
		return (b.createdAtMs || 0) - (a.createdAtMs || 0);
	});
}
/**
* Deletes gift documents across `/gifts`, `/advancedGifts`, and `/giftCatalog`,
* clears the local on-device gift media cache, and marks `gift_catalog_meta/reset_v155_zero`.
* - When `onlyPreResetVersion` is true (automatic v1.5.5 zero-reset / stale guard), deletes ALL
*   legacy & old admin-added docs whose `catalogResetVersion < GIFT_CATALOG_RESET_VERSION` while
*   preserving any brand-new gifts added AFTER the reset.
* - When `onlyPreResetVersion` is false (explicit Admin "Clear All Gifts" action), deletes EVERY
*   gift document across all collections.
* Preserves all gift categories, rules, and criteria untouched.
*/
async function clearAllFirestoreGiftsForAdmin(options) {
	const currentUser = auth.currentUser;
	const email = currentUser?.email?.toLowerCase() || "";
	if (!currentUser || !OFFICIAL_ADMIN_EMAILS.has(email) || currentUser.emailVerified !== true) throw new Error("Only authorized Super Admin accounts can clear all gifts.");
	const onlyPreReset = Boolean(options?.onlyPreResetVersion);
	const targetCollections = [
		UNIFIED_GIFTS_COLLECTION,
		LEGACY_ADVANCED_GIFTS_COLLECTION,
		LEGACY_GIFT_CATALOG_COLLECTION
	];
	let deletedCount = 0;
	for (const colName of targetCollections) try {
		const snap = await getDocs(collection(db, colName));
		const docs = onlyPreReset ? snap.docs.filter((d) => !isGiftAllowedAfterCatalogReset(d.data())) : snap.docs;
		for (let i = 0; i < docs.length; i += 400) {
			const chunk = docs.slice(i, i + 400);
			const batch = writeBatch(db);
			for (const d of chunk) {
				batch.delete(d.ref);
				deletedCount += 1;
			}
			await batch.commit();
		}
	} catch (err) {
		console.warn(`[UnifiedGiftCatalog] Clear collection ${colName} skipped/partial:`, err);
	}
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	await Promise.all([setDoc(doc(db, "gift_catalog_meta", GIFT_RESET_V155_META_DOC_ID), {
		resetCompleted: true,
		resetVersion: 2,
		version: "1.5.5",
		deletedCount,
		resetAt: nowIso,
		resetAtMs: nowMs,
		resetBy: email
	}, { merge: true }), setDoc(doc(db, "gift_catalog_meta", GIFT_RESET_V154_META_DOC_ID), {
		resetCompleted: true,
		version: "1.5.5",
		deletedCount,
		resetAt: nowIso,
		resetBy: email
	}, { merge: true })]);
	await clearGiftMediaCache().catch(() => {});
	return { deletedCount };
}
/**
* Strictly one-time v1.5.5 zero-catalog bootstrap for Official Super Admin:
* - Runs ONLY ONCE if `gift_catalog_meta/reset_v155_zero` does not yet have `resetCompleted === true`.
* - Once completed, NEVER deletes any gifts automatically again — all Admin-added gifts
*   remain 100% permanent across page refreshes, session expiry, and app updates until
*   Admin explicitly deletes them.
*/
async function runGiftZeroResetV155IfAdmin() {
	const currentUser = auth.currentUser;
	const email = currentUser?.email?.toLowerCase() || "";
	if (!currentUser || !OFFICIAL_ADMIN_EMAILS.has(email) || currentUser.emailVerified !== true) return;
	if (giftResetV155InFlight || giftResetV155CompletedForUid === currentUser.uid) return;
	giftResetV155InFlight = true;
	try {
		const metaRef = doc(db, "gift_catalog_meta", GIFT_RESET_V155_META_DOC_ID);
		const metaSnap = await getDoc(metaRef);
		if (metaSnap.exists() && metaSnap.data()?.resetCompleted === true && Number(metaSnap.data()?.resetVersion || 0) >= 2) {
			giftResetV155CompletedForUid = currentUser.uid;
			return;
		}
		await clearAllFirestoreGiftsForAdmin({ onlyPreResetVersion: true });
		giftResetV155CompletedForUid = currentUser.uid;
	} catch (err) {
		console.warn("[UnifiedGiftCatalog] One-time v1.5.5 zero-gift reset deferred:", err);
	} finally {
		giftResetV155InFlight = false;
	}
}
/**
* SINGLE UNIFIED REAL-TIME GIFT CATALOG SUBSCRIPTION (`/gifts` canonical collection).
* - Zero hardcoded gifts in code: Firestore `/gifts` (plus `/giftCatalog` & `/advancedGifts`) is the sole source of truth.
* - Every Admin-added gift is 100% permanent across refreshes, session expiry, and app updates
*   until Admin explicitly edits or deletes it.
* - Never auto-deletes gifts once the one-time zero reset has completed.
* - Keeps all gift categories, sending criteria, and animation playback intact.
*/
function subscribeToUnifiedGiftCatalog(onUpdate, onError) {
	let canonicalById = /* @__PURE__ */ new Map();
	let legacyById = /* @__PURE__ */ new Map();
	let giftCatalogById = /* @__PURE__ */ new Map();
	let catalogReady = false;
	let explicitlyInitialized = false;
	let resetV155Completed = false;
	let resetV155AtMs = 0;
	let resetMetaLoaded = false;
	let disposed = false;
	let deferredAdminSyncTimer;
	const scheduleAdminZeroReset = () => {
		if (disposed || !catalogReady || !resetMetaLoaded || resetV155Completed) return;
		if (deferredAdminSyncTimer !== void 0) clearTimeout(deferredAdminSyncTimer);
		deferredAdminSyncTimer = setTimeout(() => {
			deferredAdminSyncTimer = void 0;
			if (disposed || !catalogReady || resetV155Completed) return;
			runGiftZeroResetV155IfAdmin();
		}, 800);
	};
	const emit = () => {
		if (disposed) return;
		const merged = /* @__PURE__ */ new Map();
		const filterOpts = {
			resetCompleted: resetV155Completed,
			resetAtMs: resetV155AtMs
		};
		giftCatalogById.forEach((catDoc, id) => {
			if (!isGiftAllowedAfterCatalogReset(catDoc, filterOpts)) return;
			if (!merged.has(id) || catDoc.giftKind === "animated") merged.set(id, catDoc);
		});
		legacyById.forEach((legacyDoc, id) => {
			if (!isGiftAllowedAfterCatalogReset(legacyDoc, filterOpts)) return;
			if (!merged.has(id) || legacyDoc.giftKind === "animated") merged.set(id, legacyDoc);
		});
		canonicalById.forEach((docItem, id) => {
			if (!isGiftAllowedAfterCatalogReset(docItem, filterOpts)) return;
			const legacyMatch = legacyById.get(id) || giftCatalogById.get(id);
			const validLegacyMatch = legacyMatch && isGiftAllowedAfterCatalogReset(legacyMatch, filterOpts) ? legacyMatch : void 0;
			if (validLegacyMatch && docItem.giftKind === "static" && validLegacyMatch.giftKind === "animated") merged.set(id, {
				...validLegacyMatch,
				name: docItem.name || validLegacyMatch.name,
				coins: docItem.coins || validLegacyMatch.coins,
				thumbnailUrl: docItem.thumbnailUrl || validLegacyMatch.thumbnailUrl,
				previewImageUrl: docItem.thumbnailUrl || validLegacyMatch.previewImageUrl,
				status: docItem.status,
				isActive: docItem.isActive,
				show: docItem.show,
				catalogResetVersion: 2,
				needsSchemaSync: true
			});
			else merged.set(id, docItem);
		});
		const sorted = sortUnifiedGifts(Array.from(merged.values()));
		if (sorted.length > 0) preloadGiftAnimationAssets(sorted, 14);
		onUpdate({
			gifts: sorted,
			initialized: explicitlyInitialized || resetV155Completed || catalogReady,
			stats: computeSyncStats(sorted)
		});
		if (catalogReady && resetMetaLoaded && !resetV155Completed) scheduleAdminZeroReset();
	};
	emit();
	let unsubscribeCatalog = null;
	let unsubscribeAdvanced = null;
	let unsubscribeGiftCatalog = null;
	let unsubscribeMeta = null;
	let unsubscribeResetMeta = null;
	let activeUid = null;
	let retriedAfterTokenRefresh = false;
	const detachFirestoreListeners = () => {
		unsubscribeCatalog?.();
		unsubscribeCatalog = null;
		unsubscribeAdvanced?.();
		unsubscribeAdvanced = null;
		unsubscribeGiftCatalog?.();
		unsubscribeGiftCatalog = null;
		unsubscribeMeta?.();
		unsubscribeMeta = null;
		unsubscribeResetMeta?.();
		unsubscribeResetMeta = null;
	};
	const attachFirestoreListeners = () => {
		if (disposed || !auth.currentUser) return;
		detachFirestoreListeners();
		unsubscribeCatalog = onSnapshot(collection(db, UNIFIED_GIFTS_COLLECTION), (snapshot) => {
			if (disposed) return;
			const next = /* @__PURE__ */ new Map();
			snapshot.forEach((docSnap) => {
				const data = docSnap.data();
				if (!data) return;
				next.set(docSnap.id, normalizeUnifiedGiftDoc(docSnap.id, data, "gifts"));
			});
			canonicalById = next;
			catalogReady = true;
			emit();
		}, (error) => {
			if (disposed) return;
			if (error?.code === "permission-denied") {
				const currentUser = auth.currentUser;
				if (!currentUser) {
					detachFirestoreListeners();
					return;
				}
				if (!retriedAfterTokenRefresh) {
					retriedAfterTokenRefresh = true;
					currentUser.getIdToken(true).then(() => {
						if (!disposed && auth.currentUser) attachFirestoreListeners();
					}).catch(() => {
						if (!disposed) emit();
					});
					return;
				}
			}
			console.warn("[UnifiedGiftCatalog] /gifts listener warning:", error?.message || error);
			onError?.(error instanceof Error ? error : new Error(String(error)));
			emit();
		});
		unsubscribeMeta = onSnapshot(doc(db, "gift_catalog_meta", "default_seed"), (snapshot) => {
			if (disposed) return;
			explicitlyInitialized = snapshot.exists() && snapshot.data()?.initialized === true;
			emit();
		}, () => {});
		unsubscribeResetMeta = onSnapshot(doc(db, "gift_catalog_meta", GIFT_RESET_V155_META_DOC_ID), (snapshot) => {
			if (disposed) return;
			const data = snapshot.exists() ? snapshot.data() : null;
			resetMetaLoaded = true;
			resetV155Completed = Boolean(data?.resetCompleted === true) && Number(data?.resetVersion || 0) >= 2;
			resetV155AtMs = Number(data?.resetAtMs || 0);
			emit();
		}, () => {
			resetMetaLoaded = true;
			emit();
		});
		unsubscribeAdvanced = onSnapshot(collection(db, LEGACY_ADVANCED_GIFTS_COLLECTION), (snap) => {
			if (disposed) return;
			const nextLegacy = /* @__PURE__ */ new Map();
			snap.forEach((docSnap) => {
				const data = docSnap.data();
				if (!data) return;
				nextLegacy.set(docSnap.id, normalizeUnifiedGiftDoc(docSnap.id, data, "advancedGifts"));
			});
			legacyById = nextLegacy;
			emit();
		}, () => {});
		unsubscribeGiftCatalog = onSnapshot(collection(db, LEGACY_GIFT_CATALOG_COLLECTION), (snap) => {
			if (disposed) return;
			const nextCat = /* @__PURE__ */ new Map();
			snap.forEach((docSnap) => {
				const data = docSnap.data();
				if (!data) return;
				nextCat.set(docSnap.id, normalizeUnifiedGiftDoc(docSnap.id, data, "giftCatalog"));
			});
			giftCatalogById = nextCat;
			emit();
		}, () => {});
	};
	let tokenBindEpoch = 0;
	let tokenRetryTimer = null;
	const clearTokenRetry = () => {
		if (tokenRetryTimer) {
			clearTimeout(tokenRetryTimer);
			tokenRetryTimer = null;
		}
	};
	const ensureTokenAndAttach = (user) => {
		const epoch = ++tokenBindEpoch;
		clearTokenRetry();
		ensureFreshFirebaseAuthToken(user, { maxAttempts: 2 }).then((token) => {
			if (disposed || epoch !== tokenBindEpoch || auth.currentUser?.uid !== user.uid) return;
			if (!token) {
				tokenRetryTimer = setTimeout(() => {
					tokenRetryTimer = null;
					if (!disposed && epoch === tokenBindEpoch && auth.currentUser?.uid === user.uid) ensureTokenAndAttach(user);
				}, 8e3);
				return;
			}
			if (!unsubscribeCatalog) attachFirestoreListeners();
		});
	};
	const handleOnlineRecovery = () => {
		if (disposed || unsubscribeCatalog || !auth.currentUser) return;
		ensureTokenAndAttach(auth.currentUser);
	};
	if (typeof window !== "undefined") window.addEventListener("online", handleOnlineRecovery);
	const unsubscribeAuthSync = auth.onAuthStateChanged((user) => {
		if (disposed) return;
		if (!user) {
			activeUid = null;
			retriedAfterTokenRefresh = false;
			tokenBindEpoch += 1;
			clearTokenRetry();
			detachFirestoreListeners();
			emit();
			return;
		}
		if (activeUid !== user.uid || !unsubscribeCatalog) {
			activeUid = user.uid;
			retriedAfterTokenRefresh = false;
			ensureTokenAndAttach(user);
		}
		if (catalogReady && resetMetaLoaded && !resetV155Completed) scheduleAdminZeroReset();
	});
	if (auth.currentUser) {
		activeUid = auth.currentUser.uid;
		ensureTokenAndAttach(auth.currentUser);
	}
	return () => {
		clearTokenRetry();
		if (typeof window !== "undefined") window.removeEventListener("online", handleOnlineRecovery);
		disposed = true;
		if (deferredAdminSyncTimer !== void 0) {
			clearTimeout(deferredAdminSyncTimer);
			deferredAdminSyncTimer = void 0;
		}
		detachFirestoreListeners();
		unsubscribeAuthSync();
	};
}
function detectDeviceGiftCapabilities() {
	if (typeof document === "undefined") return {
		webmVp9: true,
		webmVp8: true,
		svgaAnimation: true,
		mp4H264: true,
		movQuickTime: false,
		svgAnimation: true,
		gifAnimation: true,
		isAndroidWebView: false
	};
	const video = document.createElement("video");
	const ua = typeof navigator !== "undefined" ? navigator.userAgent || "" : "";
	const isAndroidWebView = /Android/i.test(ua) && (/; wv\)/i.test(ua) || /Capacitor/i.test(ua));
	return {
		webmVp9: Boolean(video.canPlayType("video/webm; codecs=\"vp9, opus\"") || video.canPlayType("video/webm; codecs=\"vp9\"")),
		webmVp8: Boolean(video.canPlayType("video/webm; codecs=\"vp8\"")),
		svgaAnimation: typeof HTMLCanvasElement !== "undefined",
		mp4H264: Boolean(video.canPlayType("video/mp4; codecs=\"avc1.42E01E\"")),
		movQuickTime: Boolean(video.canPlayType("video/quicktime")),
		svgAnimation: true,
		gifAnimation: true,
		isAndroidWebView
	};
}
/**
* Lightweight preloader cache for frequently used published gift animations & thumbnails.
*/
var preloadedAssetUrls = /* @__PURE__ */ new Set();
function preloadGiftAnimationAssets(configs, maxPreload = 14) {
	if (typeof document === "undefined" || typeof window === "undefined") return;
	const published = configs.filter((g) => g.status === "published").sort((a, b) => (a.priority || 50) - (b.priority || 50)).slice(0, maxPreload);
	for (const gift of published) {
		if (gift.thumbnailUrl && !isFirestoreGiftAssetUrl(gift.thumbnailUrl) && !preloadedAssetUrls.has(gift.thumbnailUrl)) {
			preloadedAssetUrls.add(gift.thumbnailUrl);
			const thumb = new Image();
			thumb.decoding = "async";
			thumb.src = gift.thumbnailUrl;
		}
		const url = gift.optimizedFileUrl || gift.animationUrl;
		if (!url || isFirestoreGiftAssetUrl(url) || preloadedAssetUrls.has(url)) continue;
		if (gift.format === "svg" || gift.format === "gif") {
			preloadedAssetUrls.add(url);
			const img = new Image();
			img.decoding = "async";
			img.src = url;
		}
	}
}
/**
* Resolves the best playable URL for a given UnifiedGiftConfig on the current device.
*/
function resolvePlayableGiftUrl(config) {
	const assetFallbackUrl = config.animationAssetId ? toFirestoreGiftAssetUrl(config.animationAssetId) : "";
	if (config.optimizedFileUrl && config.conversionStatus === "completed") {
		const normalizedOpt = normalizeDeployedAssetRuntimeUrl(config.optimizedFileUrl);
		if (normalizedOpt && !isEphemeralPreviewOrigin(normalizedOpt)) return {
			url: normalizedOpt,
			effectiveFormat: inferAnimationFormatFromUrl(normalizedOpt) || config.format,
			usedOptimized: true
		};
	}
	const candidateUrl = normalizeDeployedAssetRuntimeUrl(config.animationUrl || config.optimizedFileUrl || config.originalFileUrl || assetFallbackUrl || "");
	const rawUrl = candidateUrl && !isEphemeralPreviewOrigin(candidateUrl) ? candidateUrl : assetFallbackUrl || candidateUrl;
	return {
		url: rawUrl,
		effectiveFormat: inferAnimationFormatFromUrl(rawUrl) || config.format,
		usedOptimized: false
	};
}
/**
* Resolves any incoming gift event (from Firestore or WebSocket) against the live Admin catalog
* so every viewer on Web & Android APK always receives the Admin's saved `advancedConfig`.
*/
function resolveGiftWithOfficialCatalog(incoming, catalogGifts) {
	const targetId = String(incoming.id || incoming.gift?.id || "").trim();
	const targetName = String(incoming.name || incoming.gift?.name || "").trim().toLowerCase();
	const fromCatalog = catalogGifts.find((g) => targetId && g.id === targetId || targetName && g.name.trim().toLowerCase() === targetName);
	if (fromCatalog?.advancedConfig) return fromCatalog;
	if (incoming.gift?.advancedConfig) {
		const cfg = incoming.gift.advancedConfig;
		if (Boolean(cfg.animationUrl || cfg.optimizedFileUrl || cfg.originalFileUrl || cfg.animationAssetId)) return incoming.gift;
	}
	if (fromCatalog) return fromCatalog;
	if (incoming.gift) return incoming.gift;
	const fallbackCoins = Math.max(1, Number(incoming.costInCoins ?? incoming.coins) || 100);
	return {
		id: targetId || `gift_${Date.now()}`,
		name: String(incoming.name || "Gift"),
		icon: String(incoming.icon || "🎁"),
		coins: fallbackCoins,
		costInCoins: fallbackCoins,
		animationType: fallbackCoins >= 1e4 ? "dragon" : fallbackCoins >= 1e3 ? "crown" : "sparkle",
		description: ""
	};
}
/**
* Strip undefined values recursively before writing to Firestore.
*/
function stripUndefinedDeep(input) {
	if (Array.isArray(input)) return input.map((v) => stripUndefinedDeep(v));
	if (input && typeof input === "object") {
		const out = {};
		for (const [k, v] of Object.entries(input)) if (v !== void 0) out[k] = stripUndefinedDeep(v);
		return out;
	}
	return input;
}
function sanitizeSafeGiftId(rawId) {
	return String(rawId || "").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) || `gift_${Date.now().toString(36)}`;
}
/**
* Constructs a strictly validated, schema-v2 Firestore payload matching `firebase-blueprint.json`
* (`UnifiedGift`) and `firestore.rules` (`isValidUnifiedGift`) for BOTH static and animated gifts.
*/
function buildUnifiedGiftFirestorePayload(config, options) {
	const safeId = sanitizeSafeGiftId(config.id);
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	const preferAbsoluteHttps = Boolean(options?.resolveAbsoluteHttpsUrls);
	const rawAnimUrl = toFirestorePublicAssetUrl(config.optimizedFileUrl || config.animationUrl || config.originalFileUrl || "", preferAbsoluteHttps);
	const giftKind = !(config.giftKind === "static") && Boolean(rawAnimUrl) ? "animated" : "static";
	const safeCoins = Math.max(1, Math.min(1e7, Math.floor(Number(config.coins) || 100)));
	const rawDisplayOrder = Number(config.displayOrder ?? config.priority);
	const safeDisplayOrder = Number.isFinite(rawDisplayOrder) ? Math.max(0, Math.min(1e4, Math.round(rawDisplayOrder))) : 50;
	const safePriority = Math.max(1, Math.min(100, Math.round(Number(config.priority ?? safeDisplayOrder) || 50)));
	const safeDurationMs = Math.min(6e4, Math.max(500, Math.round(Number(config.durationMs) || (giftKind === "animated" ? 1e4 : 4e3))));
	const rawOpacity = Number(config.opacity);
	const safeOpacity = Number.isFinite(rawOpacity) ? Math.min(100, Math.max(0, Math.round(rawOpacity))) : 92;
	const rawVolume = Number(config.volume);
	const safeVolume = Number.isFinite(rawVolume) ? Math.min(100, Math.max(0, Math.round(rawVolume))) : 100;
	const safePlaybackSpeed = Math.min(2, Math.max(.5, Number(config.playbackSpeed ?? 1) || 1));
	const safeScale = Math.min(1.5, Math.max(.4, Number(config.scale ?? 1) || 1));
	const safeStatus = [
		"draft",
		"processing",
		"published",
		"disabled"
	].includes(config.status) ? config.status : "published";
	const isActive = safeStatus === "published";
	const persistedStatus = options?.useActiveStatusLabel ? isActive ? "Active" : "Paused" : safeStatus;
	const tier = computeGiftTier(safeCoins);
	const safeThumb = toFirestorePublicAssetUrl(config.thumbnailUrl || config.previewImageUrl || "", preferAbsoluteHttps);
	const safeAnimFormat = inferAnimationFormatFromUrl(rawAnimUrl) || ([
		"png",
		"webm",
		"svga",
		"mov",
		"mp4",
		"svg",
		"gif"
	].includes(config.format) ? config.format : "webm");
	const safeAnimType = VALID_ANIMATION_TYPES.includes(config.animationType) ? config.animationType : safeCoins >= 1e4 ? "dragon" : safeCoins >= 1e3 ? "crown" : "sparkle";
	const safeCategory = String(config.category || (giftKind === "animated" ? "VIP & Special" : "Stickers")).trim().slice(0, 64) || "General";
	const safeName = String(config.name || "Gift").trim().slice(0, 100) || "Gift";
	const safeDescription = String(config.description || "").slice(0, 500);
	const safeIcon = sanitizeEmojiIcon(config.icon, giftKind === "animated" ? "🎬" : "🎁").slice(0, 32);
	const createdTs = timestampToIsoAndMs(config.createdAt || config.createdAtMs, config.createdAtMs || nowMs);
	const createdBy = String(config.createdBy || auth.currentUser?.uid || "official_admin").slice(0, 128);
	const resolvedOriginalAnimUrl = giftKind === "animated" ? toFirestorePublicAssetUrl(config.originalFileUrl || rawAnimUrl, preferAbsoluteHttps) : "";
	const resolvedOptimizedAnimUrl = giftKind === "animated" ? toFirestorePublicAssetUrl(config.optimizedFileUrl || rawAnimUrl, preferAbsoluteHttps) : "";
	const payload = stripUndefinedDeep({
		id: safeId,
		schemaVersion: 2,
		giftKind,
		name: safeName,
		description: safeDescription,
		category: safeCategory,
		coins: safeCoins,
		costInCoins: safeCoins,
		price: safeCoins,
		tier,
		icon: safeIcon,
		thumbnailUrl: safeThumb,
		previewImageUrl: safeThumb,
		iconUrl: safeThumb,
		imageUrl: safeThumb,
		thumbnailAssetId: config.thumbnailAssetId || parseFirestoreGiftAssetId(safeThumb) || void 0,
		format: giftKind === "animated" ? safeAnimFormat : "static",
		animationFormat: giftKind === "animated" ? safeAnimFormat : "static",
		animationType: safeAnimType,
		originalFileUrl: resolvedOriginalAnimUrl,
		optimizedFileUrl: resolvedOptimizedAnimUrl,
		animationUrl: giftKind === "animated" ? rawAnimUrl : "",
		animationAssetId: giftKind === "animated" ? config.animationAssetId || parseFirestoreGiftAssetId(rawAnimUrl) || void 0 : void 0,
		videoUrl: giftKind === "animated" && (safeAnimFormat === "webm" || safeAnimFormat === "mp4" || safeAnimFormat === "mov") ? rawAnimUrl : void 0,
		webmUrl: giftKind === "animated" && safeAnimFormat === "webm" ? rawAnimUrl : void 0,
		svgaUrl: giftKind === "animated" && safeAnimFormat === "svga" ? rawAnimUrl : void 0,
		displayMode: [
			"transparent",
			"semi_transparent",
			"overlay_background"
		].includes(config.displayMode) ? config.displayMode : "semi_transparent",
		transparencyStatus: [
			"alpha_verified",
			"alpha_limited_gif",
			"opaque_no_alpha",
			"unknown"
		].includes(config.transparencyStatus) ? config.transparencyStatus : "unknown",
		opacity: safeOpacity,
		volume: safeVolume,
		durationMs: safeDurationMs,
		loop: Boolean(config.loop),
		playbackSpeed: safePlaybackSpeed,
		position: [
			"center",
			"top",
			"bottom",
			"fullscreen"
		].includes(config.position) ? config.position : "fullscreen",
		scale: safeScale,
		priority: safePriority,
		displayOrder: safeDisplayOrder,
		order: safeDisplayOrder,
		enableParticles: config.enableParticles !== false,
		enableSound: config.enableSound !== false && safeVolume > 0,
		edgeFeather: config.chromaKeyEnabled ? false : Boolean(config.edgeFeather),
		blendMode: config.blendMode === "screen" || config.blendMode === "lighten" ? config.blendMode : "normal",
		chromaKeyEnabled: typeof config.chromaKeyEnabled === "boolean" ? config.chromaKeyEnabled : void 0,
		chromaKeyAutoDetect: typeof config.chromaKeyAutoDetect === "boolean" ? config.chromaKeyAutoDetect : void 0,
		chromaKeyColor: typeof config.chromaKeyColor === "string" && /^#[0-9a-f]{3,6}$/i.test(config.chromaKeyColor.trim()) ? config.chromaKeyColor.trim() : void 0,
		chromaKeySimilarity: Number.isFinite(Number(config.chromaKeySimilarity)) ? Math.min(.65, Math.max(.05, Number(Number(config.chromaKeySimilarity).toFixed(3)))) : void 0,
		chromaKeySmoothness: Number.isFinite(Number(config.chromaKeySmoothness)) ? Math.min(.35, Math.max(.01, Number(Number(config.chromaKeySmoothness).toFixed(3)))) : void 0,
		chromaKeySpill: Number.isFinite(Number(config.chromaKeySpill)) ? Math.min(1, Math.max(0, Number(Number(config.chromaKeySpill).toFixed(3)))) : void 0,
		status: persistedStatus,
		isActive,
		show: isActive,
		conversionStatus: [
			"not_needed",
			"pending",
			"converting",
			"completed",
			"failed",
			"unsupported"
		].includes(config.conversionStatus) ? config.conversionStatus : "not_needed",
		conversionMessage: config.conversionMessage ? String(config.conversionMessage).slice(0, 500) : void 0,
		analysis: giftKind === "animated" && config.analysis ? config.analysis : void 0,
		isTestGift: Boolean(config.isTestGift || safeId === "test_gift_alpha_mate_10000"),
		createdAt: createdTs.iso,
		createdAtMs: createdTs.ms,
		updatedAt: nowIso,
		updatedAtMs: nowMs,
		createdBy,
		catalogResetVersion: 2
	});
	return {
		safeId,
		payload,
		normalizedClientConfig: {
			...normalizeUnifiedGiftDoc(safeId, payload, "gifts"),
			needsSchemaSync: false,
			sourceCollection: "gifts"
		}
	};
}
/**
* Writes a gift (static OR animated) exclusively into the single canonical `/gifts/{id}` collection
* using the unified v2 schema, and removes any legacy `/advancedGifts/{id}` duplicate if present.
*/
async function saveUnifiedGiftToFirestore(config) {
	const { safeId, payload, normalizedClientConfig } = buildUnifiedGiftFirestorePayload(config);
	try {
		await setDoc(doc(db, UNIFIED_GIFTS_COLLECTION, safeId), payload, { merge: false });
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, `${UNIFIED_GIFTS_COLLECTION}/${safeId}`);
	}
	try {
		await deleteDoc(doc(db, LEGACY_ADVANCED_GIFTS_COLLECTION, safeId));
	} catch {}
	return normalizedClientConfig;
}
/**
* Deletes a gift from `/gifts/{id}` (and cleans up any deprecated `/advancedGifts/{id}` copy).
*/
async function deleteUnifiedGiftFromFirestore(giftId) {
	const safeId = sanitizeSafeGiftId(giftId);
	const errors = [];
	try {
		await deleteDoc(doc(db, UNIFIED_GIFTS_COLLECTION, safeId));
	} catch (error) {
		if (error?.code !== "not-found") errors.push(error);
	}
	try {
		await deleteDoc(doc(db, LEGACY_ADVANCED_GIFTS_COLLECTION, safeId));
	} catch (error) {
		if (error?.code !== "not-found") errors.push(error);
	}
	if (errors.length === 2) handleFirestoreError(errors[0], OperationType.DELETE, `${UNIFIED_GIFTS_COLLECTION}/${safeId}`);
}
/**
* One-click Admin migration & schema indexing utility:
* Upgrades all legacy `/advancedGifts` documents and pre-v2 `/gifts` documents into the single
* canonical schema-v2 `/gifts/{id}` collection with all indexed fields populated, removes legacy
* duplicates from `/advancedGifts`, and updates `gift_catalog_meta/default_seed`.
*/
async function migrateLegacyGiftsToUnifiedCatalog(items) {
	const targets = items.filter((item) => item.needsSchemaSync);
	if (targets.length === 0) return {
		migratedCount: 0,
		normalizedCount: 0,
		cleanedLegacyCount: 0
	};
	let migratedCount = 0;
	let normalizedCount = 0;
	let cleanedLegacyCount = 0;
	const CHUNK_SIZE = 150;
	for (let i = 0; i < targets.length; i += CHUNK_SIZE) {
		const chunk = targets.slice(i, i + CHUNK_SIZE);
		const batch = writeBatch(db);
		for (const item of chunk) {
			const { safeId, payload } = buildUnifiedGiftFirestorePayload(item);
			batch.set(doc(db, UNIFIED_GIFTS_COLLECTION, safeId), payload, { merge: false });
			if (item.sourceCollection === "advancedGifts") {
				batch.delete(doc(db, LEGACY_ADVANCED_GIFTS_COLLECTION, safeId));
				migratedCount += 1;
				cleanedLegacyCount += 1;
			} else normalizedCount += 1;
		}
		if (i + CHUNK_SIZE >= targets.length) batch.set(doc(db, "gift_catalog_meta", "default_seed"), {
			initialized: true,
			schemaVersion: 2,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		}, { merge: true });
		try {
			await batch.commit();
		} catch (error) {
			handleFirestoreError(error, OperationType.WRITE, UNIFIED_GIFTS_COLLECTION);
		}
	}
	return {
		migratedCount,
		normalizedCount,
		cleanedLegacyCount
	};
}
async function getBearerHeaders() {
	const token = await auth.currentUser?.getIdToken().catch(() => null);
	return token ? { Authorization: `Bearer ${token}` } : {};
}
async function uploadAdminGiftFile(file, uploadKind = "animation") {
	try {
		const saved = await saveFileToFirestoreGiftMediaAsset(file, {
			purpose: uploadKind,
			label: file.name
		});
		await primeGiftMediaCacheWithBlob(saved.url, saved.blob, saved.assetId);
		setDoc(doc(db, "super_admin_media", saved.assetId), {
			id: saved.assetId,
			fileName: saved.fileName,
			originalName: saved.originalName,
			label: saved.label,
			purpose: saved.purpose,
			format: saved.format,
			baseFormat: saved.baseFormat,
			mimeType: saved.mimeType,
			kind: saved.kind,
			isAnimatedSvg: saved.isAnimatedSvg,
			hasAlpha: saved.hasAlpha,
			url: saved.url,
			fileSizeBytes: saved.fileSizeBytes,
			width: saved.width ?? null,
			height: saved.height ?? null,
			durationSec: saved.durationSec ?? null,
			permanent: true,
			storageType: "firestore",
			createdAt: saved.createdAt,
			createdAtMs: saved.createdAtMs,
			updatedAtMs: saved.createdAtMs
		}, { merge: true }).catch(() => {});
		const formatCandidate = saved.baseFormat === "svg" ? "svg" : saved.baseFormat;
		const mappedFormat = [
			"png",
			"webm",
			"svga",
			"mov",
			"mp4",
			"svg",
			"gif"
		].includes(formatCandidate) ? formatCandidate : uploadKind === "thumbnail" ? "png" : "webm";
		const analysis = {
			format: mappedFormat,
			width: saved.width,
			height: saved.height,
			durationSec: saved.durationSec,
			hasAlpha: saved.hasAlpha,
			fileSizeBytes: saved.fileSizeBytes,
			codec: saved.mimeType,
			transparencyStatus: saved.hasAlpha ? "alpha_verified" : "opaque_no_alpha",
			recommendedMode: saved.hasAlpha ? "transparent" : "semi_transparent",
			warnings: []
		};
		return {
			success: true,
			fileUrl: saved.url,
			originalFileUrl: saved.url,
			assetId: saved.assetId,
			format: mappedFormat,
			fileSizeBytes: saved.fileSizeBytes,
			analysis
		};
	} catch (err) {
		return {
			success: false,
			error: err?.message || "Permanent media upload failed."
		};
	}
}
async function probeAdminLocalGiftFile(fileUrl) {
	const apiBase = resolveGiftBackendBase();
	const authHeaders = await getBearerHeaders();
	const res = await fetch(`${apiBase}/api/admin/gifts/probe-local`, {
		method: "POST",
		headers: {
			...authHeaders,
			"Content-Type": "application/json"
		},
		body: JSON.stringify({ fileUrl })
	});
	const data = await res.json().catch(() => ({}));
	if (!res.ok || !data?.success) return {
		success: false,
		error: data?.error || `Probe failed (${res.status})`
	};
	return data;
}
async function convertAdminGiftToWebm(sourceFileUrl) {
	const apiBase = resolveGiftBackendBase();
	const authHeaders = await getBearerHeaders();
	const res = await fetch(`${apiBase}/api/admin/gifts/convert`, {
		method: "POST",
		headers: {
			...authHeaders,
			"Content-Type": "application/json"
		},
		body: JSON.stringify({ sourceFileUrl })
	});
	const data = await res.json().catch(() => ({}));
	if (!res.ok || !data?.success) return {
		success: false,
		conversionStatus: "failed",
		error: data?.error || `Conversion failed (${res.status})`
	};
	return {
		...data,
		originalFileUrl: data.originalFileUrl ? resolveUploadedMediaRuntimeUrl(data.originalFileUrl) : void 0,
		optimizedFileUrl: data.optimizedFileUrl ? resolveUploadedMediaRuntimeUrl(data.optimizedFileUrl) : void 0
	};
}
async function validateGiftSendOnServer(params) {
	try {
		const apiBase = resolveGiftBackendBase();
		const authHeaders = await getBearerHeaders();
		if (!authHeaders.Authorization) return { success: true };
		const res = await fetch(`${apiBase}/api/gifts/validate-send`, {
			method: "POST",
			headers: {
				...authHeaders,
				"Content-Type": "application/json"
			},
			body: JSON.stringify(params)
		});
		const data = await res.json().catch(() => ({}));
		if (!res.ok || !data?.success) return {
			success: false,
			error: data?.error || "Gift validation rejected by server."
		};
		return { success: true };
	} catch {
		return { success: true };
	}
}
export { subscribeGiftMediaCache as A, getGiftPrimaryAnimationUrl as C, isWeakNetworkConnection as D, isGiftAnimationCached as E, parseFirestoreGiftAssetId as F, saveFileToFirestoreGiftMediaAsset as I, toFirestoreGiftAssetUrl as L, warmGiftForInstantPlayback as M, deleteFirestoreGiftMediaAsset as N, primeGiftMediaCacheWithBlob as O, isFirestoreGiftAssetUrl as P, getGiftMediaCacheSnapshot as S, hydrateGiftMediaCacheIndex as T, validateGiftSendOnServer as _, convertAdminGiftToWebm as a, downloadMediaUrlToCache as b, migrateLegacyGiftsToUnifiedCatalog as c, resolveGiftWithOfficialCatalog as d, resolvePlayableGiftUrl as f, uploadAdminGiftFile as g, unifiedGiftToGift as h, clearAllFirestoreGiftsForAdmin as i, syncAdminGiftsCache as j, resolveCachedGiftMediaUrl as k, normalizeDeployedAssetRuntimeUrl as l, subscribeToUnifiedGiftCatalog as m, UPLOADED_TEST_WEBM_URL as n, deleteUnifiedGiftFromFirestore as o, saveUnifiedGiftToFirestore as p, advancedGiftConfigToGift as r, detectDeviceGiftCapabilities as s, SAMPLE_TRANSPARENT_SVG_URL as t, probeAdminLocalGiftFile as u, cacheMediaUrlAfterPlayback as v, giftMediaCache_exports as w, getCachedGiftMediaUrlSync as x, downloadGiftToLocalCache as y };
