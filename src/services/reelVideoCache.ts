/**
 * Alpha Mate Reel Video Preloader & Multi-Tier Cache Engine
 *
 * Eliminates buffering stalls and makes vertical Reels swiping instant (TikTok-grade):
 *  - Tier 1: Hot in-memory LRU Blob URL cache (up to 8 videos / ~48 MB RAM) for 0ms local playback & seamless looping.
 *  - Tier 2: Persistent Browser Cache Storage (`alphamate-reels-video-v1`, up to 18 entries) for instant replay & weak-network resilience.
 *  - Tier 3: Smart Range warm-up (`bytes=0-1572863`) for oversized (>22 MB) videos so MP4 moov atom & initial keyframes are hot at the edge/browser cache.
 *  - Priority queue with concurrency cap (max 2 background prefetches) + AbortController cancellation on fast scroll.
 *  - Graceful CORS fallback: if a third-party video host blocks CORS fetch, falls back cleanly to native `<video preload="auto">` without console spam.
 */

const REEL_CACHE_NAME = 'alphamate-reels-video-v1';
const MAX_MEMORY_ENTRIES = 8;
const MAX_MEMORY_BYTES = 48 * 1024 * 1024; // 48 MB RAM cap (safe for Android WebView)
const MAX_CACHEABLE_VIDEO_BYTES = 22 * 1024 * 1024; // Full-blob cache up to 22 MB; larger videos use first-chunk range warm-up
const MAX_PERSISTENT_ENTRIES = 18;
const MAX_CONCURRENT_PREFETCH = 2;
const RANGE_WARMUP_BYTES = 1572864; // 1.5 MB initial chunk warm-up

interface MemoryCacheEntry {
  url: string;
  blobUrl: string;
  sizeBytes: number;
  lastUsedAt: number;
}

type CacheListener = (originalUrl: string, blobUrl: string) => void;

class ReelVideoCacheEngine {
  private memoryCache = new Map<string, MemoryCacheEntry>();
  private totalMemoryBytes = 0;
  private inFlightControllers = new Map<string, AbortController>();
  private corsBlockedOrigins = new Set<string>();
  private warmedRangeUrls = new Set<string>();
  private listeners = new Set<CacheListener>();
  private pinnedActiveUrl: string | null = null;
  private preconnectedOrigins = new Set<string>();

  private queue: Array<{ url: string; priority: number }> = [];
  private activePrefetchCount = 0;

  constructor() {
    this.preconnectOrigin('https://media.alphamate.app');
  }

  /**
   * Warm DNS + TLS connection to media CDN before user opens or scrolls Reels.
   */
  public preconnectOrigin(originOrUrl: string): void {
    if (typeof document === 'undefined' || !originOrUrl) return;
    try {
      const origin = new URL(originOrUrl).origin;
      if (this.preconnectedOrigins.has(origin)) return;
      this.preconnectedOrigins.add(origin);

      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = origin;
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    } catch {
      // ignore invalid URL
    }
  }

  public subscribe(listener: CacheListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emitReady(originalUrl: string, blobUrl: string): void {
    this.listeners.forEach((fn) => {
      try {
        fn(originalUrl, blobUrl);
      } catch {
        // ignore listener errors
      }
    });
  }

  private isHttpVideoUrl(url?: string | null): url is string {
    if (!url || typeof url !== 'string') return false;
    const trimmed = url.trim();
    return /^https?:\/\//i.test(trimmed);
  }

  private getOrigin(url: string): string {
    try {
      return new URL(url).origin;
    } catch {
      return '';
    }
  }

  /**
   * Synchronously returns a ready local `blob:` URL if cached in memory,
   * otherwise returns the original URL immediately so playback starts without waiting.
   */
  public getPlaybackUrl(rawUrl?: string | null): string | undefined {
    if (!rawUrl) return undefined;
    const trimmed = rawUrl.trim();
    if (!trimmed) return undefined;
    const hit = this.memoryCache.get(trimmed);
    if (hit) {
      hit.lastUsedAt = Date.now();
      // Refresh LRU insertion order
      this.memoryCache.delete(trimmed);
      this.memoryCache.set(trimmed, hit);
      return hit.blobUrl;
    }
    return trimmed;
  }

  public hasHotBlob(rawUrl?: string | null): boolean {
    if (!rawUrl) return false;
    return this.memoryCache.has(rawUrl.trim());
  }

  /**
   * Pin the active reel URL so LRU eviction never revokes the currently playing Blob URL,
   * cancel stale out-of-window prefetches, and schedule high-priority preloading for
   * `[active, next+1, next+2, prev-1]`.
   */
  public warmReelWindow(params: {
    activeUrl?: string | null;
    nextUrls?: Array<string | null | undefined>;
    prevUrls?: Array<string | null | undefined>;
    isOffline?: boolean;
  }): void {
    const activeUrl = this.isHttpVideoUrl(params.activeUrl) ? params.activeUrl.trim() : null;
    this.pinnedActiveUrl = activeUrl;

    const desiredSet = new Set<string>();
    const desiredOrdered: Array<{ url: string; priority: number }> = [];

    const pushUnique = (raw: string | null | undefined, priority: number) => {
      if (!this.isHttpVideoUrl(raw)) return;
      const clean = raw.trim();
      if (desiredSet.has(clean)) return;
      desiredSet.add(clean);
      desiredOrdered.push({ url: clean, priority });
      this.preconnectOrigin(clean);
    };

    // Priority 0: Next +1 slide (highest prefetch priority so the very next swipe is 0ms!)
    if (params.nextUrls?.[0]) pushUnique(params.nextUrls[0], 0);
    // Priority 1: Active slide (warms into local blob so looping / stalling recovers instantly!)
    if (activeUrl) pushUnique(activeUrl, 1);
    // Priority 2: Next +2 slide
    if (params.nextUrls?.[1]) pushUnique(params.nextUrls[1], 2);
    // Priority 3: Previous -1 slide (instant back-swipe)
    if (params.prevUrls?.[0]) pushUnique(params.prevUrls[0], 3);

    // Abort any stale in-flight fetches that are no longer near the viewport
    this.inFlightControllers.forEach((controller, url) => {
      if (!desiredSet.has(url)) {
        try {
          controller.abort();
        } catch {
          // ignore
        }
        this.inFlightControllers.delete(url);
      }
    });

    // Replace queued items with the fresh priority window
    this.queue = [];
    for (const item of desiredOrdered) {
      if (this.memoryCache.has(item.url)) continue;
      if (this.inFlightControllers.has(item.url)) continue;
      if (this.corsBlockedOrigins.has(this.getOrigin(item.url))) continue;

      if (params.isOffline) {
        // Offline: still try hydrating from persistent Cache Storage into memory Blob!
        void this.hydrateFromPersistentCache(item.url);
        continue;
      }

      this.queue.push(item);
    }

    this.queue.sort((a, b) => a.priority - b.priority);
    this.pumpQueue();
  }

  private pumpQueue(): void {
    while (this.activePrefetchCount < MAX_CONCURRENT_PREFETCH && this.queue.length > 0) {
      const next = this.queue.shift();
      if (!next) break;
      if (this.memoryCache.has(next.url) || this.inFlightControllers.has(next.url)) continue;

      this.activePrefetchCount += 1;
      this.fetchAndCacheVideo(next.url)
        .catch(() => {})
        .finally(() => {
          this.activePrefetchCount = Math.max(0, this.activePrefetchCount - 1);
          this.pumpQueue();
        });
    }
  }

  private async hydrateFromPersistentCache(url: string): Promise<string | null> {
    if (typeof caches === 'undefined') return null;
    try {
      const cache = await caches.open(REEL_CACHE_NAME);
      const matched = await cache.match(url);
      if (!matched || !matched.ok) return null;
      const blob = await matched.blob();
      if (!blob || blob.size < 1024) return null;
      return this.storeInMemory(url, blob);
    } catch {
      return null;
    }
  }

  private async fetchAndCacheVideo(url: string): Promise<void> {
    // 1. Check persistent Cache Storage first (0ms disk hit, zero mobile data!)
    const fromDisk = await this.hydrateFromPersistentCache(url);
    if (fromDisk) return;

    const origin = this.getOrigin(url);
    if (origin && this.corsBlockedOrigins.has(origin)) return;

    const controller = new AbortController();
    this.inFlightControllers.set(url, controller);

    try {
      // 2. Fetch first chunk with Range probe to inspect total size & warm CDN edge simultaneously
      const probeRes = await fetch(url, {
        method: 'GET',
        mode: 'cors',
        credentials: 'omit',
        headers: {
          Range: `bytes=0-${RANGE_WARMUP_BYTES - 1}`,
        },
        signal: controller.signal,
      });

      if (!probeRes.ok && probeRes.status !== 206) {
        return;
      }

      const contentType = (probeRes.headers.get('content-type') || 'video/mp4').toLowerCase();
      if (!contentType.includes('video') && !contentType.includes('octet-stream')) {
        return;
      }

      // Case A: Server returned full 200 response (smaller file or server ignored Range)
      if (probeRes.status === 200) {
        const contentLen = Number(probeRes.headers.get('content-length') || 0);
        if (contentLen > MAX_CACHEABLE_VIDEO_BYTES) {
          controller.abort();
          this.warmedRangeUrls.add(url);
          return;
        }
        const blob = await probeRes.blob();
        if (controller.signal.aborted || blob.size < 1024) return;
        if (blob.size <= MAX_CACHEABLE_VIDEO_BYTES) {
          this.storeInMemory(url, blob);
          void this.saveToPersistentCache(url, blob, contentType);
        }
        return;
      }

      // Case B: Server returned 206 Partial Content
      const contentRange = probeRes.headers.get('content-range') || '';
      const totalMatch = contentRange.match(/\/(\d+)$/);
      const totalBytes = totalMatch ? Number(totalMatch[1]) : 0;
      const firstChunkBlob = await probeRes.blob();
      if (controller.signal.aborted) return;

      // If the entire video fit inside our initial 1.5 MB probe, cache immediately!
      if (totalBytes > 0 && firstChunkBlob.size >= totalBytes) {
        this.storeInMemory(url, firstChunkBlob);
        void this.saveToPersistentCache(url, firstChunkBlob, contentType);
        return;
      }

      // Oversized video (> 22 MB): keep the 1.5 MB CDN/browser warm-up and stream remainder natively
      if (totalBytes > MAX_CACHEABLE_VIDEO_BYTES) {
        this.warmedRangeUrls.add(url);
        return;
      }

      // Fetch remaining bytes of compact reel (<= 22 MB) so playback is 100% local & stall-free!
      const restRes = await fetch(url, {
        method: 'GET',
        mode: 'cors',
        credentials: 'omit',
        headers: {
          Range: `bytes=${firstChunkBlob.size}-`,
        },
        signal: controller.signal,
      });

      if (!restRes.ok && restRes.status !== 206) return;
      const restBlob = await restRes.blob();
      if (controller.signal.aborted) return;

      const fullBlob = new Blob([firstChunkBlob, restBlob], { type: contentType || 'video/mp4' });
      if (fullBlob.size > 1024 && fullBlob.size <= MAX_CACHEABLE_VIDEO_BYTES) {
        this.storeInMemory(url, fullBlob);
        void this.saveToPersistentCache(url, fullBlob, contentType);
      }
    } catch (err: any) {
      if (err?.name === 'AbortError') return;
      // Likely CORS blocked on third-party video host: remember origin so we degrade gracefully
      if (origin && err instanceof TypeError) {
        this.corsBlockedOrigins.add(origin);
      }
    } finally {
      this.inFlightControllers.delete(url);
    }
  }

  private storeInMemory(url: string, blob: Blob): string {
    const existing = this.memoryCache.get(url);
    if (existing) {
      existing.lastUsedAt = Date.now();
      return existing.blobUrl;
    }

    const blobUrl = URL.createObjectURL(blob);
    const entry: MemoryCacheEntry = {
      url,
      blobUrl,
      sizeBytes: blob.size,
      lastUsedAt: Date.now(),
    };
    this.memoryCache.set(url, entry);
    this.totalMemoryBytes += blob.size;

    this.evictIfNeeded();
    this.emitReady(url, blobUrl);
    return blobUrl;
  }

  private evictIfNeeded(): void {
    while (
      this.memoryCache.size > MAX_MEMORY_ENTRIES ||
      this.totalMemoryBytes > MAX_MEMORY_BYTES
    ) {
      let oldestKey: string | null = null;
      let oldestTime = Infinity;
      this.memoryCache.forEach((entry, key) => {
        if (key === this.pinnedActiveUrl) return;
        if (entry.lastUsedAt < oldestTime) {
          oldestTime = entry.lastUsedAt;
          oldestKey = key;
        }
      });
      if (!oldestKey) break;
      const victim = this.memoryCache.get(oldestKey);
      if (victim) {
        this.memoryCache.delete(oldestKey);
        this.totalMemoryBytes = Math.max(0, this.totalMemoryBytes - victim.sizeBytes);
        try {
          URL.revokeObjectURL(victim.blobUrl);
        } catch {
          // ignore
        }
      }
    }
  }

  private async saveToPersistentCache(url: string, blob: Blob, contentType: string): Promise<void> {
    if (typeof caches === 'undefined') return;
    try {
      const cache = await caches.open(REEL_CACHE_NAME);
      const response = new Response(blob, {
        status: 200,
        headers: {
          'Content-Type': contentType || 'video/mp4',
          'Content-Length': String(blob.size),
          'Cache-Control': 'public, max-age=604800',
        },
      });
      await cache.put(url, response);

      // Trim persistent cache to MAX_PERSISTENT_ENTRIES so device storage stays compact
      const keys = await cache.keys();
      if (keys.length > MAX_PERSISTENT_ENTRIES) {
        const overflow = keys.length - MAX_PERSISTENT_ENTRIES;
        for (let i = 0; i < overflow; i += 1) {
          await cache.delete(keys[i]);
        }
      }
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  public isRangeWarmed(url?: string | null): boolean {
    return Boolean(url && this.warmedRangeUrls.has(url.trim()));
  }
}

export const reelVideoCache = new ReelVideoCacheEngine();
