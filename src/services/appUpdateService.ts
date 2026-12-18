import { Capacitor, registerPlugin } from '@capacitor/core';
import { APP_BUILD_NUMBER, APP_VERSION } from '../utils/appVersion';
import { activatePendingServiceWorkerUpdate } from './pwaService';

export const ANDROID_PACKAGE_ID = 'com.alphamate.liveparty';
export const DEFAULT_PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE_ID}`;

interface NativeAppStoreUpdatePlugin {
  getInstalledVersion(): Promise<{
    versionName?: string;
    versionCode?: number;
    packageName?: string;
  }>;
  openPlayStore(options?: {
    url?: string;
    packageName?: string;
  }): Promise<{ opened: boolean; target?: string }>;
}

const NativeAppStoreUpdate = registerPlugin<NativeAppStoreUpdatePlugin>('AppStoreUpdate');

export interface InstalledAppVersionInfo {
  version: string;
  buildNumber: number;
  platform: 'android' | 'ios' | 'web';
  packageName: string;
}

export interface LiveServerVersionInfo {
  version: string;
  buildNumber: number;
  androidPackageId: string;
  playStoreUrl: string;
  releasedAt?: string;
}

/**
 * Compares two semantic version strings (e.g. "1.5.2" vs "1.5.3").
 * Returns > 0 if a > b, < 0 if a < b, 0 if equal.
 */
export function compareVersions(a: string | undefined | null, b: string | undefined | null): number {
  const parse = (raw: string | undefined | null): number[] =>
    String(raw || '0')
      .trim()
      .replace(/^v/i, '')
      .split(/[^0-9]+/)
      .filter(Boolean)
      .slice(0, 4)
      .map((n) => {
        const parsed = parseInt(n, 10);
        return Number.isFinite(parsed) ? parsed : 0;
      });

  const pa = parse(a);
  const pb = parse(b);
  const len = Math.max(pa.length, pb.length, 3);
  for (let i = 0; i < len; i++) {
    const va = pa[i] ?? 0;
    const vb = pb[i] ?? 0;
    if (va !== vb) return va > vb ? 1 : -1;
  }
  return 0;
}

let cachedInstalledInfo: InstalledAppVersionInfo | null = null;

export async function getInstalledAppVersionInfo(forceRefresh = false): Promise<InstalledAppVersionInfo> {
  if (cachedInstalledInfo && !forceRefresh) return cachedInstalledInfo;
  const rawPlatform = Capacitor.getPlatform();
  const platform: 'android' | 'ios' | 'web' =
    rawPlatform === 'android' ? 'android' : rawPlatform === 'ios' ? 'ios' : 'web';

  let version = APP_VERSION;
  let buildNumber = APP_BUILD_NUMBER;
  let packageName = ANDROID_PACKAGE_ID;

  if (platform === 'android' && Capacitor.isNativePlatform()) {
    try {
      const nativeInfo = await NativeAppStoreUpdate.getInstalledVersion();
      if (nativeInfo?.versionName && nativeInfo.versionName.trim()) {
        version = nativeInfo.versionName.trim();
      }
      if (typeof nativeInfo?.versionCode === 'number' && Number.isFinite(nativeInfo.versionCode) && nativeInfo.versionCode > 0) {
        buildNumber = nativeInfo.versionCode;
      }
      if (nativeInfo?.packageName && nativeInfo.packageName.trim()) {
        packageName = nativeInfo.packageName.trim();
      }
    } catch {
      // Fallback cleanly to compiled APP_VERSION / APP_BUILD_NUMBER
    }
  }

  cachedInstalledInfo = { version, buildNumber, platform, packageName };
  return cachedInstalledInfo;
}

function resolveVersionApiOrigin(): string {
  const configured = String((import.meta as any).env?.VITE_API_BASE_URL || '')
    .trim()
    .replace(/\/$/, '');
  if (configured) return configured;
  if (Capacitor.isNativePlatform()) {
    return 'https://api.alphamate.app';
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return 'https://api.alphamate.app';
}

export async function fetchLiveServerVersion(): Promise<LiveServerVersionInfo | null> {
  const cacheBust = Date.now();
  const isNative = Capacitor.isNativePlatform();
  const origin = resolveVersionApiOrigin();

  const candidateUrls = isNative
    ? [`${origin}/api/app/version?t=${cacheBust}`, `${origin}/version.json?t=${cacheBust}`]
    : [`/version.json?t=${cacheBust}`, `${origin}/api/app/version?t=${cacheBust}`];

  for (const url of candidateUrls) {
    try {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timeoutId = controller ? window.setTimeout(() => controller.abort(), 5000) : null;
      try {
        const res = await fetch(url, {
          method: 'GET',
          cache: 'no-store',
          headers: { 'Cache-Control': 'no-cache' },
          signal: controller?.signal,
        });
        if (!res.ok) continue;
        const data = await res.json().catch(() => null);
        if (data && typeof data.version === 'string' && data.version.trim()) {
          return {
            version: data.version.trim(),
            buildNumber: Number(data.buildNumber) || 0,
            androidPackageId: String(data.androidPackageId || ANDROID_PACKAGE_ID),
            playStoreUrl: String(data.playStoreUrl || DEFAULT_PLAY_STORE_URL),
            releasedAt: typeof data.releasedAt === 'string' ? data.releasedAt : undefined,
          };
        }
      } finally {
        if (timeoutId) window.clearTimeout(timeoutId);
      }
    } catch {
      // Try next candidate URL
    }
  }
  return null;
}

export function normalizePlayStoreUrl(customUrl?: string | null): string {
  const trimmed = String(customUrl || '').trim();
  if (trimmed.startsWith('https://play.google.com/')) {
    return trimmed;
  }
  return DEFAULT_PLAY_STORE_URL;
}

export async function openGooglePlayStore(customUrl?: string | null): Promise<void> {
  const targetUrl = normalizePlayStoreUrl(customUrl);

  if (Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android') {
    try {
      await NativeAppStoreUpdate.openPlayStore({
        url: targetUrl,
        packageName: ANDROID_PACKAGE_ID,
      });
      return;
    } catch {
      // Fallback to direct anchor navigation below
    }
  }

  try {
    const anchor = document.createElement('a');
    anchor.href = targetUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  } catch {
    window.location.href = targetUrl;
  }
}

/**
 * Forces a clean Web/PWA update refresh:
 * activates any waiting Service Worker, clears stale asset caches, and reloads with a fresh cache-busting query.
 */
export async function applyWebAppRefreshUpdate(): Promise<void> {
  try {
    await activatePendingServiceWorkerUpdate();
  } catch {
    // Continue to manual cache clear + reload
  }

  try {
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.allSettled(
        regs.map(async (reg) => {
          if (reg.waiting) {
            reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          }
          await reg.update().catch(() => {});
        })
      );
    }
  } catch {
    // Ignore SW inspection errors
  }

  try {
    if ('caches' in window) {
      const names = await window.caches.keys();
      await Promise.allSettled(
        names
          .filter(
            (name) =>
              name.startsWith('workbox-precache') ||
              name.startsWith('alphamate-lazy-chunks') ||
              name.startsWith('alphamate-ui-assets') ||
              name.startsWith('alphamate-feature-packs')
          )
          .map((name) => window.caches.delete(name))
      );
    }
  } catch {
    // Ignore Cache Storage errors
  }

  try {
    const url = new URL(window.location.href);
    url.searchParams.set('am_updated', String(Date.now()));
    window.location.replace(url.toString());
  } catch {
    window.location.reload();
  }
}
