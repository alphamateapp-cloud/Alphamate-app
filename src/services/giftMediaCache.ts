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

interface CachedMediaRecord {
  url: string;
  giftId: string;
  blob: Blob;
  mimeType: string;
  sizeBytes: number;
  updatedAtMs: number;
}

export interface GiftMediaCacheSnapshot {
  cachedUrls: Set<string>;
  downloadingUrls: Set<string>;
  sizeByUrl: Map<string, number>;
  totalBytes: number;
  ready: boolean;
}

const memoryObjectUrls = new Map<string, string>();
const cachedUrls = new Set<string>();
const downloadingUrls = new Set<string>();
const sizeByUrl = new Map<string, number>();
const inflightDownloads = new Map<string, Promise<string | null>>();
const listeners = new Set<() => void>();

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
    lower.startsWith('data:image/gif') ||
    lower.startsWith('data:image/svg+xml') ||
    lower.startsWith('data:application/')
  );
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
  const maxAttempts = 2;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutHandle = controller ? setTimeout(() => controller.abort(), 28_000) : null;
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

      if (!blob || blob.size === 0) return null;

      const record: CachedMediaRecord = {
        url: remoteUrl,
        giftId,
        blob,
        mimeType: contentType,
        sizeBytes: blob.size,
        updatedAtMs: Date.now(),
      };

      await writeRecordToDb(record);

      const objectUrl = URL.createObjectURL(blob);
      memoryObjectUrls.set(remoteUrl, objectUrl);
      cachedUrls.add(remoteUrl);
      sizeByUrl.set(remoteUrl, blob.size);
      return objectUrl;
    } catch {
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

/**
 * Downloads a gift's animation asset (and PNG/Firestore thumbnail if present) into local device cache.
 */
export async function downloadGiftToLocalCache(gift: Gift): Promise<boolean> {
  const animUrl = getGiftPrimaryAnimationUrl(gift);
  const rawThumbUrl =
    gift.thumbnailUrl ||
    gift.advancedConfig?.thumbnailUrl ||
    (gift.advancedConfig?.thumbnailAssetId
      ? toFirestoreGiftAssetUrl(gift.advancedConfig.thumbnailAssetId)
      : '');
  const thumbUrl = normalizeDeployedAssetRuntimeUrl(rawThumbUrl);
  const tasks: Array<Promise<string | null>> = [];

  if (isCacheableUrl(animUrl)) {
    tasks.push(downloadMediaUrlToCache(animUrl, gift.id));
  }
  if (isCacheableUrl(thumbUrl) && thumbUrl !== animUrl) {
    tasks.push(downloadMediaUrlToCache(thumbUrl, `${gift.id}_thumb`));
  }

  if (tasks.length === 0) {
    // Bundled local APK assets on native Capacitor are already stored on device
    return Capacitor.isNativePlatform() && isBundledLocalAssetUrl(animUrl);
  }
  const results = await Promise.all(tasks);
  return results.some((r) => Boolean(r));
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

const BUNDLED_CRITICAL_GIFT_MEDIA: ReadonlyArray<{ id: string; url: string }> = [
  { id: 'sample_alpha_crown', url: '/assets/gifts/sample_alpha_crown.svg' },
  { id: 'gift_5651', url: '/assets/gifts/gift_5651.webm' },
  { id: 'gift_5651_thumb', url: '/assets/gifts/gift_5651.png' },
  { id: 'gift_6331', url: '/assets/gifts/gift_6331.webm' },
  { id: 'gift_6331_thumb', url: '/assets/gifts/gift_6331.png' },
  { id: 'gift_6370', url: '/assets/gifts/gift_6370.webm' },
  { id: 'gift_6370_thumb', url: '/assets/gifts/gift_6370.png' },
];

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
  sizeByUrl.clear();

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
