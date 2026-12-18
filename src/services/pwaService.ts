import { Capacitor } from '@capacitor/core';
import { registerSW } from 'virtual:pwa-register';

const SW_UPDATE_INTERVAL_MS = 5 * 60 * 1000; // Check for SW updates every 5 minutes

let swInitialized = false;
let swUpdateFn: ((reloadPage?: boolean) => Promise<void>) | null = null;
let swNeedsRefresh = false;

export function hasPendingServiceWorkerUpdate(): boolean {
  return swNeedsRefresh;
}

export async function activatePendingServiceWorkerUpdate(): Promise<void> {
  if (swUpdateFn) {
    try {
      await swUpdateFn(true);
      return;
    } catch {
      // Fallback to cache-busted reload handled by caller
    }
  }
}

/**
 * Registers the Vite PWA Workbox Service Worker in web/PWA browsers and emits
 * `alphamate:sw-update-available` whenever a newly deployed build is ready.
 * Skipped inside Capacitor native Android/iOS shells where assets are bundled locally.
 */
export function initServiceWorker(): void {
  if (swInitialized) return;
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
  if (Capacitor.isNativePlatform()) return;

  swInitialized = true;

  try {
    const updateSW = registerSW({
      immediate: true,
      onNeedRefresh() {
        swNeedsRefresh = true;
        window.dispatchEvent(new CustomEvent('alphamate:sw-update-available'));
      },
      onRegisteredSW(_swUrl, registration) {
        if (!registration) return;
        const triggerCheck = () => {
          if (typeof navigator !== 'undefined' && navigator.onLine !== false) {
            registration.update().catch(() => {});
          }
        };
        setInterval(triggerCheck, SW_UPDATE_INTERVAL_MS);
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') {
            triggerCheck();
          }
        });
      },
      onRegisterError(error) {
        console.warn('[PWA] Service Worker registration skipped:', error);
      },
    });
    swUpdateFn = updateSW;
  } catch (error) {
    console.warn('[PWA] Unable to initialize Service Worker:', error);
  }
}
