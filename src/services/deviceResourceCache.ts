const FEATURE_PACK_CACHE_NAME = 'alphamate-feature-packs-v1';
const FEATURE_PACK_VERSION_KEY = 'alphamate_feature_pack_installed_v1';

const CORE_FEATURE_PACK_ASSETS: string[] = [
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/manifest.webmanifest',
];

let featurePackInstallPromise: Promise<void> | null = null;

/**
 * Requests durable on-device storage and silently installs core static feature pack assets
 * into Cache Storage once per app version so Party Rooms, Live Streams, and Gifts open smoothly.
 */
export async function installAppFeaturePacksInBackground(): Promise<void> {
  if (typeof window === 'undefined') return;
  if (featurePackInstallPromise) return featurePackInstallPromise;

  featurePackInstallPromise = (async () => {
    try {
      if (navigator.storage && typeof navigator.storage.persist === 'function') {
        await navigator.storage.persist().catch(() => {});
      }

      try {
        if (window.localStorage.getItem(FEATURE_PACK_VERSION_KEY) === '1') {
          return;
        }
      } catch {
        // Ignore storage read restrictions
      }

      if ('caches' in window) {
        const cache = await window.caches.open(FEATURE_PACK_CACHE_NAME);
        await Promise.allSettled(
          CORE_FEATURE_PACK_ASSETS.map(async (assetUrl) => {
            const existing = await cache.match(assetUrl);
            if (existing) return;
            const res = await fetch(assetUrl, { cache: 'force-cache' });
            if (res.ok) {
              await cache.put(assetUrl, res);
            }
          })
        );
      }

      try {
        window.localStorage.setItem(FEATURE_PACK_VERSION_KEY, '1');
      } catch {
        // Ignore storage write restrictions
      }
    } catch {
      // Never block app boot on background cache installation
    } finally {
      featurePackInstallPromise = null;
    }
  })();

  return featurePackInstallPromise;
}
