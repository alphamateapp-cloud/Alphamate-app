import { Capacitor } from '@capacitor/core';
import { PARTY_BACKGROUND_CATALOG } from '../components/party/PartyRoomAtmosphere';
import { smartNetworkService } from './smartNetworkService';

/**
 * TikTok-Style Automatic On-Device Feature & Asset Cache Installer.
 *
 * Right after app install/launch (Play Store APK or Web/PWA), silently installs heavy
 * feature assets (Party Room WebP backgrounds, brand/level packs, UI assets) into
 * persistent Device Cache Storage (`window.caches`) using idle/background scheduling.
 *
 * - Never blocks UI rendering, screen navigation, or Agora Party Voice.
 * - Requests persistent storage (`navigator.storage.persist()`) so Android WebView / Chrome
 *   retains installed feature packs across restarts without re-downloading.
 * - Automatically resumes whenever the device reconnects online.
 */

export const FEATURE_PACK_CACHE_NAME = 'alphamate-feature-packs-v1';
const FEATURE_PACK_VERSION_KEY = 'alphamate_feature_pack_installed_v1';
const CURRENT_FEATURE_PACK_VERSION = '1.5.1-webp';

const CORE_FEATURE_ASSET_URLS: ReadonlyArray<string> = [
  '/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png',
  '/assets/aistudio/file_000000001ae482118972b47ae5eb383f_cf872efe.png',
  '/alpha-mate-logo-emblem.webp',
  '/alpha-mate-logo-full.webp',
];

let featureInstallInFlight = false;
let onlineResumeBound = false;
let persistentStorageRequested = false;

/**
 * Asks the OS/browser to mark app storage as persistent so cached gifts and feature packs
 * are not evicted under normal cache pressure (just like native app feature storage).
 */
export async function requestPersistentDeviceStorage(): Promise<boolean> {
  if (persistentStorageRequested) return true;
  persistentStorageRequested = true;
  try {
    if (typeof navigator !== 'undefined' && navigator.storage?.persist) {
      const already = await navigator.storage.persisted?.().catch(() => false);
      if (already) return true;
      return await navigator.storage.persist().catch(() => false);
    }
  } catch {
    // Ignore on platforms that don't expose StorageManager.persist()
  }
  return false;
}

function getAllFeaturePackUrls(): string[] {
  const urls = new Set<string>();
  CORE_FEATURE_ASSET_URLS.forEach((u) => urls.add(u));
  for (const bg of PARTY_BACKGROUND_CATALOG) {
    if (bg?.imageUrl) {
      urls.add(bg.imageUrl);
    }
  }
  return Array.from(urls);
}

function scheduleIdleYield(delayMs: number): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window !== 'undefined' && typeof (window as any).requestIdleCallback === 'function') {
      window.setTimeout(() => {
        (window as any).requestIdleCallback(() => resolve(), { timeout: 600 });
      }, delayMs);
    } else {
      window.setTimeout(resolve, delayMs);
    }
  });
}

/**
 * Silently installs all heavy app feature packs (party themes + core media) into
 * persistent Device Cache Storage in the background after app install/boot.
 * On native Android/iOS APK, bundled `/assets/...` files are ALREADY on local flash storage,
 * so we only cache them in Cache Storage on Web/PWA (or remote URLs if any) to avoid duplicating APK flash.
 */
export async function installAppFeaturePacksInBackground(): Promise<void> {
  if (typeof window === 'undefined' || featureInstallInFlight) return;

  void requestPersistentDeviceStorage();

  // Native Android/iOS Capacitor already bundles `/assets/...` directly inside the APK flash storage
  // (0ms read speed, zero network bytes). No need to duplicate bundled static files into WebView Cache API.
  if (Capacitor.isNativePlatform()) {
    try {
      window.localStorage.setItem(FEATURE_PACK_VERSION_KEY, CURRENT_FEATURE_PACK_VERSION);
    } catch {
      // ignore
    }
    return;
  }

  if (typeof caches === 'undefined') return;

  try {
    const installedVer = window.localStorage.getItem(FEATURE_PACK_VERSION_KEY);
    if (installedVer === CURRENT_FEATURE_PACK_VERSION) {
      return;
    }
  } catch {
    // proceed
  }

  if (!onlineResumeBound) {
    onlineResumeBound = true;
    window.addEventListener('online', () => {
      void installAppFeaturePacksInBackground();
    });
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;

  featureInstallInFlight = true;
  try {
    const cache = await caches.open(FEATURE_PACK_CACHE_NAME);
    const urls = getAllFeaturePackUrls();
    const missing: string[] = [];

    for (const url of urls) {
      const existing = await cache.match(url).catch(() => undefined);
      if (!existing) {
        missing.push(url);
      }
    }

    if (missing.length === 0) {
      try {
        window.localStorage.setItem(FEATURE_PACK_VERSION_KEY, CURRENT_FEATURE_PACK_VERSION);
      } catch {
        // ignore
      }
      return;
    }

    let allSucceeded = true;
    const queue = [...missing];
    const runWorker = async () => {
      while (queue.length > 0) {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          allSucceeded = false;
          break;
        }
        const url = queue.shift();
        if (!url) break;
        try {
          const res = await fetch(url, { credentials: 'omit' });
          if (res.ok) {
            await cache.put(url, res.clone());
          } else {
            allSucceeded = false;
          }
        } catch {
          allSucceeded = false;
        }
        const tier = smartNetworkService.getTier();
        const yieldMs = tier === 'fast' ? 60 : tier === 'normal_4g' ? 180 : 500;
        await scheduleIdleYield(yieldMs);
      }
    };

    const tier = smartNetworkService.getTier();
    const concurrency = tier === 'fast' ? 2 : 1;
    await Promise.all(Array.from({ length: concurrency }, () => runWorker()));

    if (allSucceeded) {
      try {
        window.localStorage.setItem(FEATURE_PACK_VERSION_KEY, CURRENT_FEATURE_PACK_VERSION);
      } catch {
        // ignore
      }
    }
  } catch {
    // Non-fatal background cache install
  } finally {
    featureInstallInFlight = false;
  }
}

export async function clearFeaturePackCache(): Promise<void> {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(FEATURE_PACK_VERSION_KEY);
    } catch {
      // ignore
    }
  }
  if (typeof caches !== 'undefined') {
    try {
      await caches.delete(FEATURE_PACK_CACHE_NAME);
    } catch {
      // ignore
    }
  }
}
