import { Capacitor, CapacitorHttp } from '@capacitor/core';
import { Gift } from '../types';
import { smartNetworkService } from './smartNetworkService';
import { normalizeDeployedAssetRuntimeUrl } from './giftAnimationEngine';
import {
  dataUriToBlob,
  decodeBase64ToUint8Array,
  isFirestoreGiftAssetUrl,
  loadFirestoreGiftMediaAsset,
  parseFirestoreGiftAssetId,
  sniffMimeTypeFromBytes,
  toFirestoreGiftAssetUrl,
} from './firestoreGiftMedia';

/**
 * Persistent On-Device Gift Media Cache (IndexedDB + In-Memory Blob URL Registry).
 *
 * Ensures animated gift assets (WebM, SVGA, MP4, MOV, GIF, SVG) and PNG gift icons
 * are downloaded once to local storage inside the app. Subsequent gift plays receive
 * ONLY lightweight transaction metadata over WebSocket/Firestore and render instantly
 * from the local Blob URL with zero buffering, zero stalling, and locked smooth playback.
 */

const DB_NAME = 'alphamate_gift_media_cache_v1';
const STORE_NAME = 'media_blobs';
const DB_VERSION = 1;
const GIFT_CACHE_STORAGE_NAME = 'alphamate-gift-storage-v2';

function toCacheStorageKey(url: string): string {
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  const origin = typeof window !== 'undefined' && window.location?.origin ? window.location.origin : 'https://alphamate.local';
  return `${origin}/__gift_cache__/${encodeURIComponent(url)}`;
}

async function writeBlobToCacheStorage(url: string, blob: Blob, mimeType: string): Promise<void> {
  if (typeof caches === 'undefined') return;
  try {
    const cache = await caches.open(GIFT_CACHE_STORAGE_NAME);
    const headers = new Headers();
    if (mimeType) headers.set('Content-Type', mimeType);
    headers.set('X-Gift-Original-Url', url);
    await cache.put(toCacheStorageKey(url), new Response(blob, { headers }));
  } catch {
    // ignore storage quota errors
  }
}

async function readBlobFromCacheStorage(url: string): Promise<{ blob: Blob; mimeType: string } | null> {
  if (typeof caches === 'undefined') return null;
  try {
    const cache = await caches.open(GIFT_CACHE_STORAGE_NAME);
    const match = await cache.match(toCacheStorageKey(url));
    if (!match) return null;
    const blob = await match.blob();
    const mimeType = match.headers.get('Content-Type') || blob.type || 'application/octet-stream';
    if (!blob || blob.size <= 0 || isInvalidMediaMimeType(mimeType)) return null;
    return { blob, mimeType };
  } catch {
    return null;
  }
}

async function deleteBlobFromCacheStorage(url: string): Promise<void> {
  if (typeof caches === 'undefined') return;
  try {
    const cache = await caches.open(GIFT_CACHE_STORAGE_NAME);
    await cache.delete(toCacheStorageKey(url));
  } catch {
    // ignore
  }
}

interface CachedMediaRecord {
  url: string;
  giftId: string;
  assetVersion?: string;
  blob: Blob;
  mimeType: string;
  sizeBytes: number;
  updatedAtMs: number;
}

export interface GiftMediaCacheSnapshot {
  cachedUrls: Set<string>;
  downloadingUrls: Set<string>;
  failedUrls: Set<string>;
  sizeByUrl: Map<string, number>;
  totalBytes: number;
  ready: boolean;
}

const GIFT_VERSION_STORAGE_KEY = 'alphamate_gift_asset_versions_v1';

const memoryObjectUrls = new Map<string, string>();
const cachedUrls = new Set<string>();
const downloadingUrls = new Set<string>();
const failedUrls = new Set<string>();
const sizeByUrl = new Map<string, number>();
const inflightDownloads = new Map<string, Promise<string | null>>();
const listeners = new Set<() => void>();
const retryAttemptsByUrl = new Map<string, number>();
const pendingRetryGifts = new Map<string, Gift>();
let onlineRetryListenerBound = false;
let adminSyncInFlight = false;
let queuedAdminSyncGifts: Gift[] | null = null;

let dbPromise: Promise<IDBDatabase | null> | null = null;
let indexHydrated = false;
let indexHydratePromise: Promise<void> | null = null;

let notifyScheduled = false;

function notifyListeners(): void {
  if (notifyScheduled) return;
  notifyScheduled = true;
  const flush = () => {
    notifyScheduled = false;
    listeners.forEach((cb) => {
      try {
        cb();
      } catch {
        // ignore subscriber errors
      }
    });
  };
  if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
    window.requestAnimationFrame(flush);
  } else {
    setTimeout(flush, 16);
  }
}

function isBundledLocalAssetUrl(url: string): boolean {
  return /^\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\//i.test(url.trim());
}

function isInvalidMediaMimeType(mimeType: string | undefined | null): boolean {
  const clean = String(mimeType || '').toLowerCase().trim();
  if (!clean) return false;
  return (
    clean.startsWith('text/html') ||
    clean.startsWith('text/plain') ||
    clean.startsWith('application/json') ||
    clean.startsWith('application/xhtml')
  );
}

function isCacheableDataUri(url: string): boolean {
  const lower = url.toLowerCase();
  return (
    lower.startsWith('data:video/') ||
    lower.startsWith('data:audio/') ||
    lower.startsWith('data:image/gif') ||
    lower.startsWith('data:image/png') ||
    lower.startsWith('data:image/webp') ||
    lower.startsWith('data:image/svg+xml') ||
    lower.startsWith('data:application/')
  );
}

/**
 * Verifies blob integrity via magic bytes & header inspection before saving to IndexedDB.
 * Rejects empty files, HTML error pages, and JSON API error bodies disguised as media.
 */
async function verifyMediaBlobIntegrity(blob: Blob, declaredMime: string): Promise<boolean> {
  if (!blob || blob.size <= 0) return false;
  if (isInvalidMediaMimeType(declaredMime) || isInvalidMediaMimeType(blob.type)) {
    return false;
  }
  try {
    const slice = blob.slice(0, Math.min(64, blob.size));
    const buf = await slice.arrayBuffer();
    const bytes = new Uint8Array(buf);
    if (bytes.length === 0) return false;

    const headText = new TextDecoder('utf-8', { fatal: false }).decode(bytes).trimStart();
    const lowerHead = headText.toLowerCase();
    // Reject HTML error documents or JSON API errors (allow Lottie JSON containing "v" or "layers")
    if (
      lowerHead.startsWith('<!doctype') ||
      lowerHead.startsWith('<html') ||
      lowerHead.startsWith('<head') ||
      lowerHead.startsWith('<body')
    ) {
      return false;
    }
    if (lowerHead.startsWith('{') && !lowerHead.includes('"v"') && !lowerHead.includes('"layers"')) {
      return false;
    }

    // Check common media magic bytes
    const isPng = bytes.length >= 4 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
    const isJpeg = bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    const isGif = bytes.length >= 4 && bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x38;
    const isRiff = bytes.length >= 4 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46; // WebP / WAV
    const isWebm = bytes.length >= 4 && bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3;
    const isIsoBmff =
      bytes.length >= 8 &&
      bytes[4] === 0x66 &&
      bytes[5] === 0x74 &&
      bytes[6] === 0x79 &&
      bytes[7] === 0x70; // MP4 / MOV / M4A
    const isZlibOrZip =
      (bytes.length >= 2 && bytes[0] === 0x78 && (bytes[1] === 0x9c || bytes[1] === 0xda || bytes[1] === 0x01)) ||
      (bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04); // SVGA / ZIP
    const isMp3 =
      (bytes.length >= 3 && bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) ||
      (bytes.length >= 2 && bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0);
    const isOgg = bytes.length >= 4 && bytes[0] === 0x4f && bytes[1] === 0x67 && bytes[2] === 0x67 && bytes[3] === 0x53;
    const isSvg = lowerHead.startsWith('<svg') || lowerHead.startsWith('<?xml');
    const isLottie = lowerHead.startsWith('{') && (lowerHead.includes('"v"') || lowerHead.includes('"layers"'));

    if (
      isPng ||
      isJpeg ||
      isGif ||
      isRiff ||
      isWebm ||
      isIsoBmff ||
      isZlibOrZip ||
      isMp3 ||
      isOgg ||
      isSvg ||
      isLottie
    ) {
      return true;
    }

    // Permit other binary video/audio/image/svga blobs that passed MIME & HTML/JSON rejection
    const mime = String(declaredMime || blob.type || '').toLowerCase();
    return (
      mime.startsWith('video/') ||
      mime.startsWith('audio/') ||
      mime.startsWith('image/') ||
      mime === 'application/octet-stream' ||
      mime.includes('svga')
    );
  } catch {
    return blob.size > 0;
  }
}

async function deleteRecordFromDb(url: string): Promise<void> {
  const existingObj = memoryObjectUrls.get(url);
  if (existingObj) {
    try {
      URL.revokeObjectURL(existingObj);
    } catch {
      // ignore
    }
    memoryObjectUrls.delete(url);
  }
  cachedUrls.delete(url);
  sizeByUrl.delete(url);
  failedUrls.delete(url);
  void deleteBlobFromCacheStorage(url);
  const db = await openCacheDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(url);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

function loadGiftVersionRegistry(): Record<string, { version: string; urls: string[] }> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(GIFT_VERSION_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveGiftVersionRegistry(reg: Record<string, { version: string; urls: string[] }>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(GIFT_VERSION_STORAGE_KEY, JSON.stringify(reg));
  } catch {
    // ignore quota errors
  }
}

function isCacheableUrl(url: string | undefined | null): url is string {
  if (!url || typeof url !== 'string') return false;
  const trimmed = normalizeDeployedAssetRuntimeUrl(url.trim());
  if (!trimmed) return false;
  if (trimmed.startsWith('blob:')) return false;
  if (isFirestoreGiftAssetUrl(trimmed)) return true;
  if (trimmed.startsWith('data:')) {
    return isCacheableDataUri(trimmed);
  }
  // On native Android/iOS Capacitor, `/assets/...` files are ALREADY stored locally inside the APK.
  // Streaming them directly avoids 10MB RAM/IndexedDB cloning and OOM stalls.
  if (Capacitor.isNativePlatform() && isBundledLocalAssetUrl(trimmed)) {
    return false;
  }
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/')
  );
}

function openCacheDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  if (dbPromise) return dbPromise;

  dbPromise = new Promise<IDBDatabase | null>((resolve) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'url' });
        }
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
export function isWeakNetworkConnection(): boolean {
  const tier = smartNetworkService.getTier();
  return tier === 'weak_4g' || tier === 'very_weak' || tier === 'offline';
}

/**
 * Hydrates the in-memory index AND instant local Blob ObjectURLs from IndexedDB once on boot.
 * Because ObjectURLs are populated directly from IndexedDB, subsequent app launches play
 * cached gift animations in <10ms with ZERO network traffic — even on 2G/offline connections.
 */
export async function hydrateGiftMediaCacheIndex(): Promise<void> {
  if (indexHydrated) return;
  if (indexHydratePromise) return indexHydratePromise;

  indexHydratePromise = (async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.storage && typeof navigator.storage.persist === 'function') {
        void navigator.storage.persist().catch(() => {});
      }
    } catch {
      // ignore unsupported storage persistence API
    }
    const db = await openCacheDb();
    if (!db) {
      indexHydrated = true;
      notifyListeners();
      return;
    }
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.openCursor();
        req.onsuccess = () => {
          const cursor = req.result;
          if (cursor) {
            const rec = cursor.value as CachedMediaRecord;
            const validBlob =
              rec?.url &&
              rec?.blob instanceof Blob &&
              rec.blob.size > 0 &&
              !isInvalidMediaMimeType(rec.mimeType) &&
              !isInvalidMediaMimeType(rec.blob.type);
            if (validBlob) {
              cachedUrls.add(rec.url);
              sizeByUrl.set(rec.url, rec.sizeBytes || rec.blob.size);
              if (!memoryObjectUrls.has(rec.url)) {
                try {
                  memoryObjectUrls.set(rec.url, URL.createObjectURL(rec.blob));
                } catch {
                  // Fallback to on-demand IndexedDB read if ObjectURL creation fails
                }
              }
            }
            cursor.continue();
          } else {
            resolve();
          }
        };
        req.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
    // Also hydrate any gifts stored in Cache Storage API (dual-layer device persistence)
    if (typeof caches !== 'undefined') {
      try {
        const cache = await caches.open(GIFT_CACHE_STORAGE_NAME);
        const requests = await cache.keys();
        for (const req of requests) {
          try {
            const res = await cache.match(req);
            if (!res) continue;
            const origUrl = res.headers.get('X-Gift-Original-Url') || req.url;
            if (!origUrl || memoryObjectUrls.has(origUrl)) continue;
            const blob = await res.blob();
            if (blob && blob.size > 0 && !isInvalidMediaMimeType(blob.type)) {
              cachedUrls.add(origUrl);
              sizeByUrl.set(origUrl, blob.size);
              memoryObjectUrls.set(origUrl, URL.createObjectURL(blob));
            }
          } catch {
            // skip individual entry errors
          }
        }
      } catch {
        // ignore Cache API errors
      }
    }
    indexHydrated = true;
    notifyListeners();
  })();

  return indexHydratePromise;
}

async function readRecordFromDb(url: string): Promise<CachedMediaRecord | null> {
  const db = await openCacheDb();
  if (!db) return null;
  return new Promise<CachedMediaRecord | null>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(url);
      req.onsuccess = () => {
        const rec = req.result as CachedMediaRecord | undefined;
        if (
          rec &&
          rec.blob instanceof Blob &&
          rec.blob.size > 0 &&
          !isInvalidMediaMimeType(rec.mimeType) &&
          !isInvalidMediaMimeType(rec.blob.type)
        ) {
          resolve(rec);
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writeRecordToDb(record: CachedMediaRecord): Promise<void> {
  const db = await openCacheDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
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
export function getCachedGiftMediaUrlSync(remoteUrl: string): string | null {
  if (!remoteUrl) return null;
  const normalized = normalizeDeployedAssetRuntimeUrl(remoteUrl);
  return memoryObjectUrls.get(normalized) || memoryObjectUrls.get(remoteUrl) || null;
}

/**
 * Resolves a gift media URL to an instant local Blob URL if stored in IndexedDB.
 * If not yet cached locally, triggers a background download (when `autoCache` is true)
 * so the next play is 100% instant and never hits the network.
 */
export async function resolveCachedGiftMediaUrl(
  rawRemoteUrl: string,
  options?: { giftId?: string; autoCache?: boolean; awaitVirtualAsset?: boolean }
): Promise<{ playableUrl: string; fromCache: boolean }> {
  const remoteUrl = normalizeDeployedAssetRuntimeUrl(rawRemoteUrl);
  if (!isCacheableUrl(remoteUrl)) {
    return { playableUrl: remoteUrl, fromCache: false };
  }

  const existingMem = memoryObjectUrls.get(remoteUrl);
  if (existingMem) {
    return { playableUrl: existingMem, fromCache: true };
  }

  const record = await readRecordFromDb(remoteUrl);
  if (record?.blob) {
    const objectUrl = URL.createObjectURL(record.blob);
    memoryObjectUrls.set(remoteUrl, objectUrl);
    cachedUrls.add(remoteUrl);
    sizeByUrl.set(remoteUrl, record.sizeBytes || record.blob.size);
    notifyListeners();
    return { playableUrl: objectUrl, fromCache: true };
  }

  // Virtual Firestore `gift_media_assets` URIs cannot be passed directly to <video>/<img>;
  // materialize & cache them to a local Blob URL when requested.
  if (isFirestoreGiftAssetUrl(remoteUrl) && options?.awaitVirtualAsset !== false) {
    const materialized = await downloadMediaUrlToCache(remoteUrl, options?.giftId || 'gift');
    if (materialized) {
      return { playableUrl: materialized, fromCache: true };
    }
    return { playableUrl: '', fromCache: false };
  }

  if (options?.autoCache !== false) {
    // Download & persist in background without blocking first playback
    void downloadMediaUrlToCache(remoteUrl, options?.giftId || 'gift');
  }

  return { playableUrl: remoteUrl, fromCache: false };
}

async function fetchRemoteMediaBlobWithFallbacks(
  remoteUrl: string
): Promise<{ blob: Blob; contentType: string } | null> {
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    // Allow up to 65s per attempt so large high-value animated gift videos finish cleanly on mobile networks
    const timeoutHandle = controller ? setTimeout(() => controller.abort(), 65_000) : null;
    try {
      const response = await fetch(remoteUrl, {
        mode: 'cors',
        credentials: 'omit',
        signal: controller?.signal,
      }).catch(() =>
        fetch(remoteUrl, {
          signal: controller?.signal,
        })
      );
      if (response.ok) {
        const headerContentType = response.headers.get('content-type') || '';
        if (isInvalidMediaMimeType(headerContentType)) {
          // Never cache SPA HTML fallback pages or JSON errors as media blobs
          break;
        }
        const downloaded = await response.blob();
        const resolvedMime = downloaded?.type || headerContentType || 'application/octet-stream';
        if (downloaded && downloaded.size > 0 && !isInvalidMediaMimeType(resolvedMime)) {
          return { blob: downloaded, contentType: resolvedMime };
        }
      }
    } catch {
      // Fall through to CORS-proof fallback or retry
    } finally {
      if (timeoutHandle) clearTimeout(timeoutHandle);
    }

    // Fallback for CORS-restricted Firebase Storage / R2 / CDN HTTPS URLs
    if (/^https:\/\//i.test(remoteUrl)) {
      if (Capacitor.isNativePlatform()) {
        try {
          const nativeRes = await CapacitorHttp.get({
            url: remoteUrl,
            responseType: 'blob',
          });
          if (nativeRes.status >= 200 && nativeRes.status < 300 && nativeRes.data) {
            const ct =
              nativeRes.headers?.['content-type'] ||
              nativeRes.headers?.['Content-Type'] ||
              'application/octet-stream';
            if (!isInvalidMediaMimeType(ct)) {
              if (typeof nativeRes.data === 'string' && nativeRes.data.length > 0) {
                const bytes = decodeBase64ToUint8Array(nativeRes.data);
                if (bytes.byteLength > 0) {
                  const sniffedMime = sniffMimeTypeFromBytes(bytes, ct);
                  const copy = new Uint8Array(bytes.byteLength);
                  copy.set(bytes);
                  return {
                    blob: new Blob([copy.buffer], { type: sniffedMime }),
                    contentType: sniffedMime,
                  };
                }
              } else if (nativeRes.data instanceof Blob && nativeRes.data.size > 0) {
                return { blob: nativeRes.data, contentType: nativeRes.data.type || ct };
              }
            }
          }
        } catch {
          // ignore native fallback failure and retry
        }
      } else {
        try {
          const proxyController = typeof AbortController !== 'undefined' ? new AbortController() : null;
          const proxyTimeout = proxyController ? setTimeout(() => proxyController.abort(), 28_000) : null;
          try {
            const proxyUrl = `/api/gifts/media-proxy?url=${encodeURIComponent(remoteUrl)}`;
            const proxyRes = await fetch(proxyUrl, {
              credentials: 'omit',
              signal: proxyController?.signal,
            });
            if (proxyRes.ok) {
              const headerCt = proxyRes.headers.get('content-type') || '';
              if (!isInvalidMediaMimeType(headerCt)) {
                const downloaded = await proxyRes.blob();
                const resolvedMime = downloaded?.type || headerCt || 'application/octet-stream';
                if (downloaded && downloaded.size > 0 && !isInvalidMediaMimeType(resolvedMime)) {
                  return { blob: downloaded, contentType: resolvedMime };
                }
              }
            }
          } finally {
            if (proxyTimeout) clearTimeout(proxyTimeout);
          }
        } catch {
          // ignore proxy fallback error
        }
      }
    }

    if (attempt < maxAttempts) {
      await new Promise((r) => setTimeout(r, 700 * attempt));
    }
  }

  return null;
}

/**
 * Immediately stores a freshly uploaded or replaced Blob into persistent IndexedDB,
 * Cache Storage, and in-memory ObjectURL cache so Admin Live Preview and thumbnails
 * render instantaneously without waiting for a Firestore round-trip download.
 */
export async function primeGiftMediaCacheWithBlob(
  rawRemoteUrl: string,
  blob: Blob,
  giftId = 'uploaded'
): Promise<string | null> {
  const remoteUrl = normalizeDeployedAssetRuntimeUrl(rawRemoteUrl);
  if (!remoteUrl || !blob || blob.size === 0) return null;

  const contentType = blob.type || 'application/octet-stream';
  const prevObjectUrl = memoryObjectUrls.get(remoteUrl);
  if (prevObjectUrl && prevObjectUrl.startsWith('blob:')) {
    try {
      URL.revokeObjectURL(prevObjectUrl);
    } catch {
      // ignore revoke errors
    }
  }

  const objectUrl = URL.createObjectURL(blob);
  memoryObjectUrls.set(remoteUrl, objectUrl);
  cachedUrls.add(remoteUrl);
  failedUrls.delete(remoteUrl);
  retryAttemptsByUrl.delete(remoteUrl);
  sizeByUrl.set(remoteUrl, blob.size);
  notifyListeners();

  const record: CachedMediaRecord = {
    url: remoteUrl,
    giftId,
    blob,
    mimeType: contentType,
    sizeBytes: blob.size,
    updatedAtMs: Date.now(),
  };

  await Promise.all([
    writeRecordToDb(record).catch(() => {}),
    writeBlobToCacheStorage(remoteUrl, blob, contentType).catch(() => {}),
  ]);

  return objectUrl;
}

/**
 * Downloads a single remote media URL, Firestore `gift_media_assets` chunked asset, or data URI
 * into persistent IndexedDB cache and returns its local Blob ObjectURL.
 */
export async function downloadMediaUrlToCache(
  rawRemoteUrl: string,
  giftId = 'gift'
): Promise<string | null> {
  const remoteUrl = normalizeDeployedAssetRuntimeUrl(rawRemoteUrl);
  if (!isCacheableUrl(remoteUrl)) return null;

  const existingMem = memoryObjectUrls.get(remoteUrl);
  if (existingMem) return existingMem;

  const existingInflight = inflightDownloads.get(remoteUrl);
  if (existingInflight) return existingInflight;

  const task = (async (): Promise<string | null> => {
    try {
      failedUrls.delete(remoteUrl);
      // Check IndexedDB first before hitting Firestore / network
      const existingDb = await readRecordFromDb(remoteUrl);
      if (existingDb?.blob) {
        const objUrl = URL.createObjectURL(existingDb.blob);
        memoryObjectUrls.set(remoteUrl, objUrl);
        cachedUrls.add(remoteUrl);
        sizeByUrl.set(remoteUrl, existingDb.sizeBytes || existingDb.blob.size);
        notifyListeners();
        return objUrl;
      }

      // Check Cache Storage backup layer before hitting network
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

      let blob: Blob | null = null;
      let contentType = 'application/octet-stream';

      const firestoreAssetId = parseFirestoreGiftAssetId(remoteUrl);
      if (firestoreAssetId) {
        // Reassemble Admin-uploaded media from Firestore `gift_media_assets/{assetId}` + `chunks`
        const loaded = await loadFirestoreGiftMediaAsset(firestoreAssetId);
        if (loaded?.blob && loaded.blob.size > 0 && !isInvalidMediaMimeType(loaded.mimeType)) {
          blob = loaded.blob;
          contentType = loaded.mimeType || loaded.blob.type || 'application/octet-stream';
        } else if (loaded?.remoteUrl) {
          const fetched = await fetchRemoteMediaBlobWithFallbacks(loaded.remoteUrl);
          if (fetched) {
            blob = fetched.blob;
            contentType = fetched.contentType;
          }
        }
      } else if (remoteUrl.startsWith('data:')) {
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

      const integrityOk = await verifyMediaBlobIntegrity(blob, contentType);
      if (!integrityOk) {
        failedUrls.add(remoteUrl);
        return null;
      }

      const record: CachedMediaRecord = {
        url: remoteUrl,
        giftId,
        blob,
        mimeType: contentType,
        sizeBytes: blob.size,
        updatedAtMs: Date.now(),
      };

      await Promise.all([
        writeRecordToDb(record),
        writeBlobToCacheStorage(remoteUrl, blob, contentType),
      ]);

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
export function getGiftPrimaryAnimationUrl(gift: Gift): string {
  const cfg = gift.advancedConfig;
  if (!cfg) return '';
  if (cfg.optimizedFileUrl && cfg.conversionStatus === 'completed') {
    return normalizeDeployedAssetRuntimeUrl(cfg.optimizedFileUrl);
  }
  const fallbackAsset = cfg.animationAssetId ? toFirestoreGiftAssetUrl(cfg.animationAssetId) : '';
  return normalizeDeployedAssetRuntimeUrl(
    cfg.animationUrl || cfg.optimizedFileUrl || cfg.originalFileUrl || fallbackAsset || ''
  );
}

export function getGiftSoundAssetUrl(gift: Gift): string {
  const raw =
    gift.soundUrl ||
    gift.advancedConfig?.soundUrl ||
    (gift.advancedConfig?.soundAssetId
      ? toFirestoreGiftAssetUrl(gift.advancedConfig.soundAssetId)
      : '') ||
    '';
  return normalizeDeployedAssetRuntimeUrl(raw);
}

export function getGiftThumbnailAssetUrl(gift: Gift): string {
  const raw =
    gift.thumbnailUrl ||
    gift.advancedConfig?.thumbnailUrl ||
    gift.advancedConfig?.previewImageUrl ||
    (gift.advancedConfig?.thumbnailAssetId
      ? toFirestoreGiftAssetUrl(gift.advancedConfig.thumbnailAssetId)
      : '') ||
    '';
  return normalizeDeployedAssetRuntimeUrl(raw);
}

export function computeGiftAssetVersion(gift: Gift): string {
  const anim = getGiftPrimaryAnimationUrl(gift);
  const thumb = getGiftThumbnailAssetUrl(gift);
  const sound = getGiftSoundAssetUrl(gift);
  const updated = String(gift.advancedConfig?.updatedAt || '');
  return `${updated}|${anim}|${thumb}|${sound}`;
}

/**
 * Downloads a gift's animation asset, PNG/Firestore thumbnail, and optional SFX audio into local IndexedDB cache.
 */
export async function downloadGiftToLocalCache(gift: Gift): Promise<boolean> {
  const animUrl = getGiftPrimaryAnimationUrl(gift);
  const thumbUrl = getGiftThumbnailAssetUrl(gift);
  const soundUrl = getGiftSoundAssetUrl(gift);
  const tasks: Array<Promise<string | null>> = [];

  if (isCacheableUrl(animUrl)) {
    tasks.push(downloadMediaUrlToCache(animUrl, gift.id));
  }
  if (isCacheableUrl(thumbUrl) && thumbUrl !== animUrl) {
    tasks.push(downloadMediaUrlToCache(thumbUrl, `${gift.id}_thumb`));
  }
  if (isCacheableUrl(soundUrl) && soundUrl !== animUrl) {
    tasks.push(downloadMediaUrlToCache(soundUrl, `${gift.id}_sfx`));
  }

  if (tasks.length === 0) {
    // Bundled local APK assets on native Capacitor are already stored on device
    return Capacitor.isNativePlatform() && isBundledLocalAssetUrl(animUrl);
  }
  const results = await Promise.all(tasks);
  const animOk = !isCacheableUrl(animUrl) || Boolean(results[0]);
  return animOk;
}

/**
 * Retries downloading a single gift immediately (clears prior failed state first).
 */
export async function retryGiftDownload(gift: Gift): Promise<boolean> {
  const urls = [
    getGiftPrimaryAnimationUrl(gift),
    getGiftThumbnailAssetUrl(gift),
    getGiftSoundAssetUrl(gift),
  ].filter(Boolean);
  urls.forEach((u) => {
    failedUrls.delete(u);
    retryAttemptsByUrl.delete(u);
  });
  notifyListeners();
  return downloadGiftToLocalCache(gift);
}

/**
 * Eagerly warms a selected gift's animation, thumbnail, and SFX into RAM Blob URLs
 * so pressing Send plays the animation immediately with zero delay.
 */
export function warmGiftForInstantPlayback(gift: Gift | null | undefined): void {
  if (!gift?.id) return;
  const animUrl = getGiftPrimaryAnimationUrl(gift);
  const thumbUrl = getGiftThumbnailAssetUrl(gift);
  const soundUrl = getGiftSoundAssetUrl(gift);
  if (isCacheableUrl(animUrl) && !memoryObjectUrls.has(animUrl)) {
    failedUrls.delete(animUrl);
    void downloadMediaUrlToCache(animUrl, gift.id);
  }
  if (isCacheableUrl(thumbUrl) && thumbUrl !== animUrl && !memoryObjectUrls.has(thumbUrl)) {
    failedUrls.delete(thumbUrl);
    void downloadMediaUrlToCache(thumbUrl, `${gift.id}_thumb`);
  }
  if (isCacheableUrl(soundUrl) && soundUrl !== animUrl && !memoryObjectUrls.has(soundUrl)) {
    failedUrls.delete(soundUrl);
    void downloadMediaUrlToCache(soundUrl, `${gift.id}_sfx`);
  }
}

function bindOnlineRetryListener(): void {
  if (onlineRetryListenerBound || typeof window === 'undefined') return;
  onlineRetryListenerBound = true;
  const triggerPendingRetry = () => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    if (pendingRetryGifts.size === 0) return;
    const toRetry = Array.from(pendingRetryGifts.values());
    pendingRetryGifts.clear();
    void syncAdminGiftsCache(toRetry);
  };
  window.addEventListener('online', triggerPendingRetry);
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        triggerPendingRetry();
      }
    });
  }
}

/**
 * Automatically detects newly added or updated Admin gifts, invalidates stale cached versions,
 * and downloads thumbnail + animation + sound assets into IndexedDB with controlled concurrency (2),
 * exponential backoff retries, and automatic retry when network connectivity returns.
 */
export async function syncAdminGiftsCache(gifts: Gift[]): Promise<void> {
  if (typeof window === 'undefined' || !Array.isArray(gifts) || gifts.length === 0) return;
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

    // 1. Detect updated Admin gifts and evict stale cached blobs immediately
    const candidatesToDownload: Gift[] = [];
    for (const gift of gifts) {
      if (!gift?.id) continue;
      const animUrl = getGiftPrimaryAnimationUrl(gift);
      const thumbUrl = getGiftThumbnailAssetUrl(gift);
      const soundUrl = getGiftSoundAssetUrl(gift);
      const activeUrls = [animUrl, thumbUrl, soundUrl].filter((u) => isCacheableUrl(u));
      if (activeUrls.length === 0) continue;

      const nextVersion = computeGiftAssetVersion(gift);
      const prevEntry = versionRegistry[gift.id];
      if (prevEntry && prevEntry.version !== nextVersion) {
        const activeSet = new Set(activeUrls);
        for (const oldUrl of prevEntry.urls || []) {
          if (!activeSet.has(oldUrl)) {
            await deleteRecordFromDb(oldUrl);
          }
        }
        // Also evict same-URL overwritten assets if updatedAt changed
        for (const u of activeUrls) {
          if (isFirestoreGiftAssetUrl(u) || u.includes('/api/gifts/')) {
            await deleteRecordFromDb(u);
          }
        }
        versionRegistry[gift.id] = { version: nextVersion, urls: activeUrls };
        registryChanged = true;
      } else if (!prevEntry) {
        versionRegistry[gift.id] = { version: nextVersion, urls: activeUrls };
        registryChanged = true;
      }

      const needsDownload = activeUrls.some(
        (u) => !cachedUrls.has(u) && !memoryObjectUrls.has(u) && !downloadingUrls.has(u)
      );
      if (needsDownload) {
        // Clear any prior failed state & reset backoff counter so entering a party auto-retries seamlessly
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
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      candidatesToDownload.forEach((g) => pendingRetryGifts.set(g.id, g));
      return;
    }

    // Prioritize Admin-uploaded / Firestore / remote HIGH-VALUE large animated gifts FIRST so big
    // showcase animations finish downloading immediately on first install/party open instead of showing stickers.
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
    const concurrency = tier === 'weak_4g' || tier === 'very_weak' ? 1 : 3;
    const yieldMs = tier === 'weak_4g' || tier === 'very_weak' ? 220 : 50;

    const queue = [...ordered];
    const worker = async () => {
      while (queue.length > 0) {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          queue.forEach((g) => pendingRetryGifts.set(g.id, g));
          break;
        }
        const gift = queue.shift();
        if (!gift) break;
        const ok = await downloadGiftToLocalCache(gift);
        if (!ok) {
          const animUrl = getGiftPrimaryAnimationUrl(gift) || gift.id;
          const attempt = (retryAttemptsByUrl.get(animUrl) || 0) + 1;
          retryAttemptsByUrl.set(animUrl, attempt);
          pendingRetryGifts.set(gift.id, gift);
          if (attempt <= 4) {
            const backoffMs = Math.min(15_000, 1500 * Math.pow(2, attempt - 1));
            window.setTimeout(() => {
              if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
              failedUrls.delete(animUrl);
              void downloadGiftToLocalCache(gift).then((retryOk) => {
                if (retryOk) {
                  pendingRetryGifts.delete(gift.id);
                  retryAttemptsByUrl.delete(animUrl);
                }
              });
            }, backoffMs);
          }
        } else {
          pendingRetryGifts.delete(gift.id);
        }
        // Yield briefly between gifts so UI & live voice stay completely smooth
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
      void syncAdminGiftsCache(nextBatch);
    }
  }
}

/**
 * Downloads all animated gifts in the catalog into persistent on-device storage
 * with controlled concurrency (2 at a time) so UI and audio stay silky smooth.
 */
export async function downloadAllGiftsToLocalCache(
  gifts: Gift[],
  onProgress?: (done: number, total: number) => void
): Promise<{ cached: number; total: number }> {
  await hydrateGiftMediaCacheIndex();
  const animated = gifts.filter((g) => isCacheableUrl(getGiftPrimaryAnimationUrl(g)));
  const total = animated.length;
  if (total === 0) {
    onProgress?.(0, 0);
    return { cached: 0, total: 0 };
  }

  let done = 0;
  let cached = 0;
  const queue = [...animated];

  const worker = async () => {
    while (queue.length > 0) {
      const next = queue.shift();
      if (!next) break;
      const ok = await downloadGiftToLocalCache(next);
      if (ok) cached += 1;
      done += 1;
      onProgress?.(done, total);
    }
  };

  await Promise.all([worker(), worker()]);
  return { cached, total };
}

let backgroundPrewarmActive = false;
let criticalAssetsPrefetched = false;
let criticalAssetsPrefetchPromise: Promise<void> | null = null;
const prefetchedImageUrls = new Set<string>();

/**
 * Critical showcase animation types that must always be pre-fetched with top priority
 * so Supercar, Rocket, Dragon, and Crown run smoothly to completion regardless of network latency.
 */
const CRITICAL_SHOWCASE_ANIMATION_TYPES = new Set(['car', 'rocket', 'dragon', 'crown']);

const BUNDLED_CRITICAL_GIFT_MEDIA: ReadonlyArray<{ id: string; url: string }> = [];

function prefetchAndDecodeImage(url: string): Promise<void> {
  if (typeof window === 'undefined' || !url || prefetchedImageUrls.has(url)) {
    return Promise.resolve();
  }
  prefetchedImageUrls.add(url);
  return new Promise<void>((resolve) => {
    try {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {}).finally(resolve);
        } else {
          resolve();
        }
      };
      img.onerror = () => resolve();
      img.src = url;
    } catch {
      resolve();
    }
  });
}

function getGiftPrewarmPriority(gift: Gift): number {
  const animType = String(gift.animationType || '').toLowerCase();
  const name = String(gift.name || '').toLowerCase();
  if (
    CRITICAL_SHOWCASE_ANIMATION_TYPES.has(animType) ||
    name.includes('supercar') ||
    name.includes('rocket') ||
    name.includes('dragon') ||
    name.includes('crown')
  ) {
    return 0;
  }
  return 1;
}

/**
 * Lightweight zero-bandwidth hydration of already-cached gift media + instant built-in SVG thumbnails.
 * NEVER eagerly downloads megabytes of WebM/MP3 files on app boot or room entry, so weak/normal
 * mobile internet stays 100% free for Agora Party Voice, WebSocket chat, and instant gift playback.
 * Individual WebM gifts stream immediately when sent and cache on-demand after playback finishes.
 */
export async function prefetchCriticalGiftAssets(_catalogGifts: Gift[] = []): Promise<void> {
  if (typeof window === 'undefined') return;

  await hydrateGiftMediaCacheIndex();

  if (!criticalAssetsPrefetched) {
    if (!criticalAssetsPrefetchPromise) {
      criticalAssetsPrefetchPromise = (async () => {
        try {
          const { virtualGiftDatabase } = await import('./virtual-gift-database');
          // Decode built-in inline SVG/data-URI thumbnails (0 network bytes) so showcase banners paint in 0ms
          const builtinGifts = virtualGiftDatabase.getAllGifts();
          await Promise.allSettled(
            builtinGifts
              .filter((g) => g.thumbnailUrl && g.thumbnailUrl.startsWith('data:'))
              .map((g) => prefetchAndDecodeImage(g.thumbnailUrl))
          );
          criticalAssetsPrefetched = true;
        } catch {
          // Non-fatal
        } finally {
          criticalAssetsPrefetchPromise = null;
        }
      })();
    }
    await criticalAssetsPrefetchPromise;
  }
}

/**
 * Optional low-priority background pre-warm — only runs when explicitly invoked on fast WiFi/4G+,
 * never on weak/metered cellular connections so voice & animations never stall.
 */
export async function prewarmGiftAnimationsInBackground(
  gifts: Gift[],
  maxPreload = 4
): Promise<void> {
  if (typeof window === 'undefined' || backgroundPrewarmActive) return;
  if (isWeakNetworkConnection()) return;
  backgroundPrewarmActive = true;
  try {
    await hydrateGiftMediaCacheIndex();
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;

    const candidates = [...gifts]
      .sort((a, b) => {
        const prioDiff = getGiftPrewarmPriority(a) - getGiftPrewarmPriority(b);
        if (prioDiff !== 0) return prioDiff;
        return (b.costInCoins ?? b.coins ?? 0) - (a.costInCoins ?? a.coins ?? 0);
      })
      .filter((g) => {
        const url = getGiftPrimaryAnimationUrl(g);
        return isCacheableUrl(url) && !memoryObjectUrls.has(url) && !downloadingUrls.has(url);
      })
      .slice(0, maxPreload);

    for (const gift of candidates) {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) break;
      if (isWeakNetworkConnection()) break;
      await downloadGiftToLocalCache(gift);
      await new Promise((r) => setTimeout(r, 800));
    }
  } finally {
    backgroundPrewarmActive = false;
  }
}

/**
 * Saves an uncached gift animation to local IndexedDB AFTER playback finishes,
 * avoiding bandwidth competition with active voice or streaming <video> elements.
 * Skips silently on weak/offline connections to protect voice quality.
 */
export function cacheMediaUrlAfterPlayback(remoteUrl: string, giftId: string): void {
  if (!isCacheableUrl(remoteUrl)) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  if (cachedUrls.has(remoteUrl) || memoryObjectUrls.has(remoteUrl) || downloadingUrls.has(remoteUrl)) return;
  window.setTimeout(() => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    void downloadMediaUrlToCache(remoteUrl, giftId);
  }, 600);
}

export function isGiftAnimationCached(gift: Gift): boolean {
  const animUrl = getGiftPrimaryAnimationUrl(gift);
  if (!animUrl) return false;
  if (Capacitor.isNativePlatform() && isBundledLocalAssetUrl(animUrl)) {
    return true;
  }
  return cachedUrls.has(animUrl) || memoryObjectUrls.has(animUrl);
}

export function isGiftAnimationDownloading(gift: Gift): boolean {
  const animUrl = getGiftPrimaryAnimationUrl(gift);
  if (!animUrl) return false;
  return downloadingUrls.has(animUrl);
}

export function isGiftAnimationFailed(gift: Gift): boolean {
  const animUrl = getGiftPrimaryAnimationUrl(gift);
  if (!animUrl) return false;
  return failedUrls.has(animUrl) && !cachedUrls.has(animUrl) && !downloadingUrls.has(animUrl);
}

export function getGiftCacheStatus(gift: Gift): 'ready' | 'downloading' | 'failed' | 'idle' {
  if (isGiftAnimationCached(gift)) return 'ready';
  if (isGiftAnimationDownloading(gift)) return 'downloading';
  if (isGiftAnimationFailed(gift)) return 'failed';
  return 'idle';
}

export function getGiftCachedSizeBytes(gift: Gift): number {
  const animUrl = getGiftPrimaryAnimationUrl(gift);
  if (!animUrl) return 0;
  return sizeByUrl.get(animUrl) || 0;
}

export function getGiftMediaCacheSnapshot(): GiftMediaCacheSnapshot {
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
    ready: indexHydrated,
  };
}

export function formatCacheBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 KB';
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function subscribeGiftMediaCache(listener: () => void): () => void {
  listeners.add(listener);
  void hydrateGiftMediaCacheIndex();
  return () => {
    listeners.delete(listener);
  };
}

export async function clearGiftMediaCache(): Promise<void> {
  memoryObjectUrls.forEach((objUrl) => {
    try {
      URL.revokeObjectURL(objUrl);
    } catch {
      // ignore
    }
  });
  memoryObjectUrls.clear();
  cachedUrls.clear();
  failedUrls.clear();
  retryAttemptsByUrl.clear();
  pendingRetryGifts.clear();
  sizeByUrl.clear();
  prefetchedImageUrls.clear();
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(GIFT_VERSION_STORAGE_KEY);
    } catch {
      // ignore
    }
  }

  if (typeof caches !== 'undefined') {
    try {
      await caches.delete(GIFT_CACHE_STORAGE_NAME);
    } catch {
      // ignore
    }
  }

  const db = await openCacheDb();
  if (db) {
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }
  notifyListeners();
}
