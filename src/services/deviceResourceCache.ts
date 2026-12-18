import { APP_VERSION } from '../utils/appVersion';

const FEATURE_PACK_CACHE_NAME = `alphamate-feature-packs-${APP_VERSION}`;
const FEATURE_PACK_VERSION_KEY = `alphamate_feature_pack_installed_${APP_VERSION}`;

const CORE_FEATURE_PACK_ASSETS: string[] = [
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/alpha-mate-logo-emblem.webp',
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
