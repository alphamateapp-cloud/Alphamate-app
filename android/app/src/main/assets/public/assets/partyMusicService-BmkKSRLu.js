import { s as Capacitor } from "./vendor-capacitor-BxjgvCJD.js";
import { t as smartNetworkService } from "./smartNetworkService-OOEnPpH0.js";
import { l as auth } from "./firebase-DU0SVvGa.js";
// src/services/httpClient.ts
var MAX_MEMORY_ENTRIES = 200;
var memoryCache = /* @__PURE__ */ new Map();
var inflightGetRequests = /* @__PURE__ */ new Map();
var metrics = {
	totalCalls: 0,
	networkRequests: 0,
	cacheHits: 0,
	dedupedHits: 0,
	offlineFallbacks: 0,
	retries: 0,
	failures: 0
};
function readPersistedCache(storageKey) {
	if (typeof localStorage === "undefined") return null;
	try {
		const raw = localStorage.getItem(`am_http_${storageKey}`);
		if (!raw) return null;
		return JSON.parse(raw)?.data ?? null;
	} catch {
		return null;
	}
}
function writePersistedCache(storageKey, data) {
	if (typeof localStorage === "undefined") return;
	try {
		localStorage.setItem(`am_http_${storageKey}`, JSON.stringify({
			storedAt: Date.now(),
			data
		}));
	} catch {}
}
function setMemoryCache(key, data, ttlMs) {
	if (ttlMs <= 0) return;
	if (memoryCache.size >= MAX_MEMORY_ENTRIES && !memoryCache.has(key)) {
		const oldest = memoryCache.keys().next().value;
		if (oldest !== void 0) memoryCache.delete(oldest);
	}
	const now = Date.now();
	memoryCache.set(key, {
		data,
		expiresAt: now + ttlMs,
		storedAt: now
	});
}
function isRetryableStatus(status) {
	return status === 408 || status === 429 || status === 502 || status === 503 || status === 504 || status >= 520 && status <= 526;
}
async function smartFetchJson(url, options = {}) {
	const method = String(options.method || "GET").toUpperCase();
	const isGet = method === "GET";
	const cacheTtlMs = isGet ? Math.max(0, Number(options.cacheTtlMs ?? 0)) : 0;
	const timeoutMs = Math.max(1500, Number(options.timeoutMs ?? 8e3));
	const maxRetries = Math.max(0, Number(options.retries ?? (isGet ? 1 : 0)));
	const cacheKey = `${method}:${url}`;
	metrics.totalCalls += 1;
	if (isGet && cacheTtlMs > 0) {
		const cached = memoryCache.get(cacheKey);
		if (cached && Date.now() < cached.expiresAt) {
			metrics.cacheHits += 1;
			return cached.data;
		}
	}
	if (isGet && smartNetworkService.getTier() === "offline") {
		const staleMem = memoryCache.get(cacheKey)?.data;
		if (staleMem !== void 0) {
			metrics.offlineFallbacks += 1;
			metrics.cacheHits += 1;
			return staleMem;
		}
		if (options.persistOfflineKey) {
			const persisted = readPersistedCache(options.persistOfflineKey);
			if (persisted !== null) {
				metrics.offlineFallbacks += 1;
				metrics.cacheHits += 1;
				return persisted;
			}
		}
	}
	if (isGet && !options.skipDedupe) {
		const inflight = inflightGetRequests.get(cacheKey);
		if (inflight) {
			metrics.dedupedHits += 1;
			return inflight;
		}
	}
	const execute = async () => {
		let lastError = null;
		for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
			if (attempt > 0) {
				metrics.retries += 1;
				const backoffMs = Math.min(2400, 350 * Math.pow(2, attempt - 1) + Math.floor(Math.random() * 150));
				await new Promise((r) => setTimeout(r, backoffMs));
			}
			const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
			const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
			const startedAt = typeof performance !== "undefined" ? performance.now() : Date.now();
			try {
				metrics.networkRequests += 1;
				const { cacheTtlMs: _ttl, persistOfflineKey: _pk, timeoutMs: _to, retries: _rt, skipDedupe: _sd, ...fetchInit } = options;
				const response = await fetch(url, {
					...fetchInit,
					method,
					headers: {
						Accept: "application/json",
						...fetchInit.headers || {}
					},
					signal: controller?.signal ?? fetchInit.signal
				});
				const rawText = await response.text();
				const elapsedMs = (typeof performance !== "undefined" ? performance.now() : Date.now()) - startedAt;
				if (!response.ok) {
					if (isRetryableStatus(response.status) && attempt < maxRetries) {
						lastError = /* @__PURE__ */ new Error(`HTTP ${response.status}`);
						continue;
					}
					smartNetworkService.reportMeasuredTransfer({
						durationMs: elapsedMs,
						failed: response.status >= 500
					});
					const err = /* @__PURE__ */ new Error(`HTTP ${response.status}`);
					err.status = response.status;
					err.body = rawText;
					throw err;
				}
				smartNetworkService.reportMeasuredTransfer({
					durationMs: elapsedMs,
					bytes: rawText.length,
					failed: false
				});
				const parsed = rawText ? JSON.parse(rawText) : {};
				if (isGet && cacheTtlMs > 0) setMemoryCache(cacheKey, parsed, cacheTtlMs);
				if (isGet && options.persistOfflineKey) writePersistedCache(options.persistOfflineKey, parsed);
				return parsed;
			} catch (err) {
				lastError = err;
				const elapsedMs = (typeof performance !== "undefined" ? performance.now() : Date.now()) - startedAt;
				smartNetworkService.reportMeasuredTransfer({
					durationMs: elapsedMs,
					failed: true
				});
				if (!(err?.name === "AbortError" || err instanceof TypeError || isRetryableStatus(Number(err?.status))) || attempt >= maxRetries) break;
			} finally {
				if (timer) clearTimeout(timer);
			}
		}
		if (isGet) {
			const stale = memoryCache.get(cacheKey)?.data;
			if (stale !== void 0) {
				metrics.offlineFallbacks += 1;
				return stale;
			}
			if (options.persistOfflineKey) {
				const persisted = readPersistedCache(options.persistOfflineKey);
				if (persisted !== null) {
					metrics.offlineFallbacks += 1;
					return persisted;
				}
			}
		}
		metrics.failures += 1;
		throw lastError || /* @__PURE__ */ new Error("Network request failed.");
	};
	const promise = execute();
	if (isGet && !options.skipDedupe) {
		inflightGetRequests.set(cacheKey, promise);
		promise.finally(() => {
			inflightGetRequests.delete(cacheKey);
		});
	}
	return promise;
}
// src/services/localMusicStore.ts
var DB_NAME = "alphamate_gallery_music_v1";
var STORE_NAME = "tracks";
var DB_VERSION = 1;
var activeBlobUrls = /* @__PURE__ */ new Map();
function openMusicDb() {
	return new Promise((resolve, reject) => {
		if (typeof indexedDB === "undefined") {
			reject(/* @__PURE__ */ new Error("IndexedDB unavailable"));
			return;
		}
		const req = indexedDB.open(DB_NAME, DB_VERSION);
		req.onupgradeneeded = () => {
			const db = req.result;
			if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME, { keyPath: "id" });
		};
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error || /* @__PURE__ */ new Error("Could not open local music DB"));
	});
}
function getBlobUrlForRecord(rec) {
	const existing = activeBlobUrls.get(rec.id);
	if (existing) return existing;
	const url = URL.createObjectURL(rec.blob);
	activeBlobUrls.set(rec.id, url);
	return url;
}
var MAX_LOCAL_AUDIO_BYTES = 83886080;
var AUDIO_EXT_REGEX = /\.(mp3|m4a|wav|ogg|oga|aac|flac|opus|webm|amr|3gp|mp4|m4r|wma)$/i;
function guessAudioMimeType(file) {
	if (file.type && (file.type.startsWith("audio/") || file.type === "video/mp4" || file.type === "video/webm")) return file.type;
	const lower = (file.name || "").toLowerCase();
	if (lower.endsWith(".m4a") || lower.endsWith(".mp4") || lower.endsWith(".m4r")) return "audio/mp4";
	if (lower.endsWith(".wav")) return "audio/wav";
	if (lower.endsWith(".ogg") || lower.endsWith(".oga")) return "audio/ogg";
	if (lower.endsWith(".aac")) return "audio/aac";
	if (lower.endsWith(".flac")) return "audio/flac";
	if (lower.endsWith(".opus") || lower.endsWith(".webm")) return "audio/webm";
	return "audio/mpeg";
}
function probeAudioDuration(blob) {
	return new Promise((resolve) => {
		try {
			const url = URL.createObjectURL(blob);
			const audio = new Audio();
			let settled = false;
			const finish = (durationSec) => {
				if (settled) return;
				settled = true;
				clearTimeout(timer);
				try {
					audio.removeAttribute("src");
					URL.revokeObjectURL(url);
				} catch {}
				resolve(durationSec);
			};
			const timer = setTimeout(() => finish(0), 2200);
			audio.preload = "metadata";
			audio.onloadedmetadata = () => {
				const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? Math.round(audio.duration) : 0;
				finish(dur);
			};
			audio.onerror = () => finish(0);
			audio.src = url;
		} catch {
			resolve(0);
		}
	});
}
function cleanFileTitle(filename) {
	return filename.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ").trim() || "My Audio Track";
}
function formatLocalMusicDuration(sec) {
	const safe = Math.max(0, Math.round(Number(sec) || 0));
	if (safe === 0) return "Audio";
	const m = Math.floor(safe / 60);
	const s = safe % 60;
	return `${m}:${String(s).padStart(2, "0")}`;
}
async function addGalleryAudioFilesDetailed(files) {
	const inputFiles = Array.from(files || []);
	const skippedNames = [];
	const validCandidates = inputFiles.filter((f) => {
		if (!f || f.size <= 0 || f.size > MAX_LOCAL_AUDIO_BYTES) {
			if (f?.name) skippedNames.push(f.name);
			return false;
		}
		const mime = (f.type || "").toLowerCase();
		const isLikelyAudio = !(mime.startsWith("image/") || mime.startsWith("text/") || mime === "application/pdf" || mime === "application/zip") && (mime.startsWith("audio/") || mime === "video/mp4" || mime === "video/webm" || mime === "" || mime === "application/octet-stream" || AUDIO_EXT_REGEX.test(f.name || ""));
		if (!isLikelyAudio && f.name) skippedNames.push(f.name);
		return isLikelyAudio;
	});
	if (validCandidates.length === 0) return {
		added: [],
		skippedNames
	};
	const createdTracks = [];
	let db = null;
	try {
		db = await openMusicDb();
	} catch {
		db = null;
	}
	for (const file of validCandidates) {
		const resolvedMime = guessAudioMimeType(file);
		let persistentBlob = file;
		try {
			const buffer = await file.arrayBuffer();
			if (buffer.byteLength > 0) persistentBlob = new Blob([buffer], { type: resolvedMime });
		} catch {
			persistentBlob = file;
		}
		const durationSec = await probeAudioDuration(persistentBlob);
		const rec = {
			id: `local_audio_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
			title: cleanFileTitle(file.name || "Device Song"),
			artist: "My Device Gallery",
			durationSec,
			mimeType: resolvedMime,
			sizeBytes: persistentBlob.size || file.size,
			addedAtMs: Date.now(),
			blob: persistentBlob
		};
		if (db) await new Promise((resolve) => {
			try {
				const tx = db.transaction(STORE_NAME, "readwrite");
				tx.objectStore(STORE_NAME).put(rec);
				tx.oncomplete = () => resolve();
				tx.onerror = () => resolve();
			} catch {
				resolve();
			}
		});
		const blobUrl = getBlobUrlForRecord(rec);
		createdTracks.push({
			id: rec.id,
			title: rec.title,
			artist: rec.artist,
			artworkUrl: "",
			streamUrl: blobUrl,
			durationSec: rec.durationSec || 0,
			source: "local",
			isFullTrack: true
		});
	}
	return {
		added: createdTracks,
		skippedNames
	};
}
async function getLocalMusicBlob(trackId) {
	if (!trackId) return null;
	try {
		const db = await openMusicDb();
		const rec = await new Promise((resolve) => {
			const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(trackId);
			req.onsuccess = () => resolve(req.result || null);
			req.onerror = () => resolve(null);
		});
		if (!rec || !rec.blob) return null;
		return {
			blob: rec.blob,
			mimeType: rec.mimeType || rec.blob.type || "audio/mpeg"
		};
	} catch {
		return null;
	}
}
async function getLocalMusicBlobUrl(trackId) {
	if (!trackId) return null;
	const cached = activeBlobUrls.get(trackId);
	if (cached) return cached;
	try {
		const db = await openMusicDb();
		const rec = await new Promise((resolve) => {
			const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(trackId);
			req.onsuccess = () => resolve(req.result || null);
			req.onerror = () => resolve(null);
		});
		if (!rec || !rec.blob) return null;
		return getBlobUrlForRecord(rec);
	} catch {
		return null;
	}
}
async function loadSavedGalleryAudioTracks() {
	try {
		const db = await openMusicDb();
		const records = await new Promise((resolve) => {
			const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).getAll();
			req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
			req.onerror = () => resolve([]);
		});
		records.sort((a, b) => (b.addedAtMs || 0) - (a.addedAtMs || 0));
		return records.map((rec) => ({
			id: rec.id,
			title: rec.title,
			artist: rec.artist || "My Device Gallery",
			artworkUrl: "",
			streamUrl: getBlobUrlForRecord(rec),
			durationSec: rec.durationSec || 0,
			source: "local",
			isFullTrack: true
		}));
	} catch {
		return [];
	}
}
async function removeSavedGalleryAudioTrack(trackId) {
	const existingUrl = activeBlobUrls.get(trackId);
	if (existingUrl) {
		try {
			URL.revokeObjectURL(existingUrl);
		} catch {}
		activeBlobUrls.delete(trackId);
	}
	try {
		const db = await openMusicDb();
		await new Promise((resolve) => {
			const tx = db.transaction(STORE_NAME, "readwrite");
			tx.objectStore(STORE_NAME).delete(trackId);
			tx.oncomplete = () => resolve();
			tx.onerror = () => resolve();
		});
	} catch {}
}
// src/services/partyMusicService.ts
var PRODUCTION_API_URL = "https://api.alphamate.app";
var AUDIUS_PUBLIC_API = "https://api.audius.co/v1";
var AUDIUS_APP_NAME = "AlphaMateLive";
var ITUNES_PUBLIC_API = "https://itunes.apple.com";
var clientSearchCache = /* @__PURE__ */ new Map();
var uploadedLocalStreamCache = /* @__PURE__ */ new Map();
var CLIENT_CACHE_TTL_MS = 18e4;
var MAX_ROOM_UPLOAD_BYTES = 15728640;
function getMusicApiBase() {
	const envUrl = "".trim().replace(/\/$/, "");
	if (typeof window !== "undefined") {
		if (Capacitor.isNativePlatform()) return envUrl || PRODUCTION_API_URL;
		const host = window.location.hostname.toLowerCase();
		if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".run.app") || host.endsWith("alphamate.app")) return "";
	}
	return envUrl || "";
}
function resolvePlayableStreamUrls(track) {
	const apiBase = getMusicApiBase();
	const rawStream = String(track.streamUrl || "").trim();
	const rawDirect = String(track.directStreamUrl || "").trim();
	let primaryUrl = rawStream;
	if (primaryUrl.startsWith("/api/")) primaryUrl = `${apiBase}${primaryUrl}`;
	else if (!primaryUrl && rawDirect) primaryUrl = rawDirect;
	let fallbackUrl = rawDirect || null;
	if (!fallbackUrl && track.source === "audius" && track.sourceTrackId) fallbackUrl = `${AUDIUS_PUBLIC_API}/tracks/${encodeURIComponent(track.sourceTrackId)}/stream?app_name=${AUDIUS_APP_NAME}`;
	if (fallbackUrl === primaryUrl) fallbackUrl = null;
	return {
		primaryUrl,
		fallbackUrl
	};
}
function formatMusicDuration(seconds) {
	const safe = Math.max(0, Math.floor(Number(seconds) || 0));
	const mins = Math.floor(safe / 60);
	const secs = safe % 60;
	return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}
function sanitizePartyMusicTrackForFirestore(track, requestedBy) {
	if (!track || !track.id || !track.title) return null;
	const isLocal = track.source === "local";
	const rawStream = String(track.streamUrl || "").trim();
	const isPlayableSharedStream = rawStream.startsWith("/api/music/") || rawStream.startsWith("https://");
	const cleanStreamUrl = rawStream.startsWith("blob:") ? "" : isPlayableSharedStream ? rawStream.slice(0, 1400) : isLocal ? "" : rawStream.slice(0, 1400);
	return {
		id: String(track.id).slice(0, 96),
		sourceTrackId: track.sourceTrackId ? String(track.sourceTrackId).slice(0, 64) : void 0,
		title: String(track.title).slice(0, 110),
		artist: String(track.artist || (isLocal ? "My Device Gallery" : "Unknown Artist")).slice(0, 80),
		album: track.album ? String(track.album).slice(0, 80) : void 0,
		artworkUrl: typeof track.artworkUrl === "string" && track.artworkUrl.startsWith("https://") ? track.artworkUrl.slice(0, 1024) : void 0,
		durationSec: Math.max(1, Math.min(7200, Math.round(Number(track.durationSec) || 30))),
		fullDurationSec: track.fullDurationSec ? Math.max(1, Math.min(7200, Math.round(Number(track.fullDurationSec)))) : void 0,
		streamUrl: cleanStreamUrl,
		directStreamUrl: typeof track.directStreamUrl === "string" && track.directStreamUrl.startsWith("https://") ? track.directStreamUrl.slice(0, 1400) : void 0,
		source: track.source === "local" || track.source === "audius" || track.source === "deezer" || track.source === "itunes" || track.source === "jamendo" ? track.source : "audius",
		isFullTrack: isLocal ? true : Boolean(track.isFullTrack),
		requestedBy: (requestedBy || track.requestedBy || "").slice(0, 64) || void 0
	};
}
/**
* Uploads a local/gallery DJ audio track to the backend room-stream endpoint so ALL viewers
* inside the Party Room receive a streamable URL and hear the track in sync.
*/
async function uploadLocalPartyMusicTrack(track) {
	if (!track || track.source !== "local") return track;
	const existingStream = String(track.streamUrl || "").trim();
	if (existingStream.startsWith("/api/music/room-stream/") || existingStream.startsWith("https://")) return track;
	const cachedUrl = uploadedLocalStreamCache.get(track.id);
	if (cachedUrl) return {
		...track,
		streamUrl: cachedUrl
	};
	try {
		const idToken = await auth.currentUser?.getIdToken().catch(() => null);
		if (!idToken) return track;
		let audioBlob = null;
		let mimeType = "audio/mpeg";
		const stored = await getLocalMusicBlob(track.id);
		if (stored?.blob) {
			audioBlob = stored.blob;
			mimeType = stored.mimeType || stored.blob.type || "audio/mpeg";
		} else if (existingStream.startsWith("blob:")) {
			const resp = await fetch(existingStream);
			if (resp.ok) {
				audioBlob = await resp.blob();
				mimeType = audioBlob.type || "audio/mpeg";
			}
		}
		if (!audioBlob || audioBlob.size <= 0 || audioBlob.size > MAX_ROOM_UPLOAD_BYTES) return track;
		const apiBase = getMusicApiBase();
		const res = await fetch(`${apiBase}/api/music/room-upload`, {
			method: "POST",
			headers: {
				Authorization: `Bearer ${idToken}`,
				"Content-Type": mimeType
			},
			body: audioBlob
		});
		if (!res.ok) return track;
		const data = await res.json().catch(() => null);
		if (data?.success && typeof data.streamUrl === "string" && data.streamUrl.startsWith("/api/music/room-stream/")) {
			uploadedLocalStreamCache.set(track.id, data.streamUrl);
			return {
				...track,
				streamUrl: data.streamUrl
			};
		}
	} catch (err) {
		console.warn("[PartyMusic] Local track upload skipped:", err);
	}
	return track;
}
async function fetchJsonWithTimeout(url, timeoutMs = 7e3) {
	return smartFetchJson(url, {
		timeoutMs,
		cacheTtlMs: CLIENT_CACHE_TTL_MS,
		retries: 1,
		persistOfflineKey: url.includes("/api/music/trending") ? `music_${url.slice(-32)}` : void 0
	});
}
async function fallbackClientAudiusSearch(query, limit) {
	try {
		const json = await fetchJsonWithTimeout(query ? `${AUDIUS_PUBLIC_API}/tracks/search?query=${encodeURIComponent(query)}&app_name=${AUDIUS_APP_NAME}` : `${AUDIUS_PUBLIC_API}/tracks/trending?app_name=${AUDIUS_APP_NAME}&time=week`, 6500);
		return (Array.isArray(json?.data) ? json.data : []).filter((t) => t && t.id && t.is_streamable !== false).slice(0, limit).map((t) => {
			const trackId = String(t.id);
			const directUrl = `${AUDIUS_PUBLIC_API}/tracks/${encodeURIComponent(trackId)}/stream?app_name=${AUDIUS_APP_NAME}`;
			const dur = Math.max(15, Math.min(7200, Math.round(Number(t.duration) || 180)));
			return {
				id: `audius:${trackId}`,
				sourceTrackId: trackId,
				title: String(t.title || "Untitled Track").slice(0, 110),
				artist: String(t.user?.name || t.user?.handle || "Artist").slice(0, 80),
				album: t.genre ? String(t.genre).slice(0, 60) : void 0,
				artworkUrl: t.artwork?.["480x480"] || t.artwork?.["150x150"] || "",
				durationSec: dur,
				fullDurationSec: dur,
				streamUrl: directUrl,
				directStreamUrl: directUrl,
				source: "audius",
				isFullTrack: true
			};
		});
	} catch {
		return [];
	}
}
async function fallbackClientItunesSearch(query, limit) {
	try {
		const json = await fetchJsonWithTimeout(`${ITUNES_PUBLIC_API}/search?term=${encodeURIComponent(query)}&media=music&entity=song&limit=${limit}`, 6e3);
		return (Array.isArray(json?.results) ? json.results : []).filter((t) => t && t.trackId && typeof t.previewUrl === "string" && t.previewUrl.startsWith("https://")).slice(0, limit).map((t) => ({
			id: `itunes:${t.trackId}`,
			sourceTrackId: String(t.trackId),
			title: String(t.trackName || "Untitled Track").slice(0, 110),
			artist: String(t.artistName || "Unknown Artist").slice(0, 80),
			album: t.collectionName ? String(t.collectionName).slice(0, 80) : void 0,
			artworkUrl: String(t.artworkUrl100 || "").replace(/100x100bb/i, "300x300bb"),
			durationSec: 30,
			fullDurationSec: Math.max(30, Math.round((Number(t.trackTimeMillis) || 21e4) / 1e3)),
			streamUrl: String(t.previewUrl),
			directStreamUrl: String(t.previewUrl),
			source: "itunes",
			isFullTrack: false
		}));
	} catch {
		return [];
	}
}
async function searchPartyMusic(query, mode = "all", limit = 20) {
	const cleanQuery = query.trim();
	if (!cleanQuery) return [];
	const cacheKey = `search:${mode}:${limit}:${cleanQuery.toLowerCase()}`;
	const cached = clientSearchCache.get(cacheKey);
	if (cached && Date.now() < cached.expiresAt) return cached.tracks;
	const apiBase = getMusicApiBase();
	try {
		const json = await fetchJsonWithTimeout(`${apiBase}/api/music/search?q=${encodeURIComponent(cleanQuery)}&mode=${encodeURIComponent(mode)}&limit=${limit}`, 7500);
		if (json?.success && Array.isArray(json.tracks)) {
			const tracks = json.tracks;
			clientSearchCache.set(cacheKey, {
				tracks,
				expiresAt: Date.now() + CLIENT_CACHE_TTL_MS
			});
			return tracks;
		}
	} catch {}
	const [audius, itunes] = await Promise.all([mode === "popular" ? Promise.resolve([]) : fallbackClientAudiusSearch(cleanQuery, Math.ceil(limit * .6)), mode === "full" ? Promise.resolve([]) : fallbackClientItunesSearch(cleanQuery, Math.ceil(limit * .6))]);
	const merged = [];
	const maxLen = Math.max(audius.length, itunes.length);
	for (let i = 0; i < maxLen && merged.length < limit; i++) {
		if (audius[i]) merged.push(audius[i]);
		if (itunes[i] && merged.length < limit) merged.push(itunes[i]);
	}
	if (merged.length > 0) clientSearchCache.set(cacheKey, {
		tracks: merged,
		expiresAt: Date.now() + CLIENT_CACHE_TTL_MS
	});
	return merged;
}
var FALLBACK_CATEGORY_QUERIES = {
	all: "Atif Aslam Arijit Singh",
	urdu: "Atif Aslam Coke Studio Pakistan",
	bollywood: "Arijit Singh Bollywood",
	punjabi: "AP Dhillon Diljit Dosanjh",
	lofi: "lofi chill beats",
	pop: "The Weeknd Dua Lipa",
	full: "bollywood remix lofi"
};
async function fetchTrendingPartyMusic(category = "all", limit = 18) {
	const cacheKey = `trending:${category}:${limit}`;
	const cached = clientSearchCache.get(cacheKey);
	if (cached && Date.now() < cached.expiresAt) return cached.tracks;
	const apiBase = getMusicApiBase();
	try {
		const json = await fetchJsonWithTimeout(`${apiBase}/api/music/trending?category=${encodeURIComponent(category)}&limit=${limit}`, 7500);
		if (json?.success && Array.isArray(json.tracks) && json.tracks.length > 0) {
			const tracks = json.tracks;
			clientSearchCache.set(cacheKey, {
				tracks,
				expiresAt: Date.now() + CLIENT_CACHE_TTL_MS
			});
			return tracks;
		}
	} catch {}
	const q = FALLBACK_CATEGORY_QUERIES[category] || "Atif Aslam";
	const [audius, itunes] = await Promise.all([fallbackClientAudiusSearch(category === "all" || category === "full" ? "" : q, Math.ceil(limit * .55)), category === "full" ? Promise.resolve([]) : fallbackClientItunesSearch(q, Math.ceil(limit * .55))]);
	const merged = [];
	const maxLen = Math.max(audius.length, itunes.length);
	for (let i = 0; i < maxLen && merged.length < limit; i++) {
		if (audius[i]) merged.push(audius[i]);
		if (itunes[i] && merged.length < limit) merged.push(itunes[i]);
	}
	if (merged.length > 0) clientSearchCache.set(cacheKey, {
		tracks: merged,
		expiresAt: Date.now() + CLIENT_CACHE_TTL_MS
	});
	return merged;
}
export { searchPartyMusic as a, formatLocalMusicDuration as c, removeSavedGalleryAudioTrack as d, sanitizePartyMusicTrackForFirestore as i, getLocalMusicBlobUrl as l, formatMusicDuration as n, uploadLocalPartyMusicTrack as o, resolvePlayableStreamUrls as r, addGalleryAudioFilesDetailed as s, fetchTrendingPartyMusic as t, loadSavedGalleryAudioTracks as u };
