import { useEffect, useState, useCallback } from 'react';
import { Capacitor } from '@capacitor/core';

export interface BeforeInstallPromptEvent extends Event {
  readonly platforms?: string[];
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

declare global {
  interface Window {
    __alphaMateDeferredInstallPrompt?: BeforeInstallPromptEvent | null;
    __alphaMateAppInstalled?: boolean;
  }
}

interface PWAInstallSnapshot {
  deferredPrompt: BeforeInstallPromptEvent | null;
  isInstalled: boolean;
}

const listeners = new Set<() => void>();
let globalListenersAttached = false;

function detectIsInstalled(): boolean {
  if (typeof window === 'undefined') return false;
  if (Capacitor.isNativePlatform()) return true;
  if (window.__alphaMateAppInstalled) return true;
  const isStandaloneDisplay =
    window.matchMedia?.('(display-mode: standalone)').matches ||
    window.matchMedia?.('(display-mode: fullscreen)').matches ||
    window.matchMedia?.('(display-mode: minimal-ui)').matches;
  const isIOSStandalone =
    (window.navigator as unknown as { standalone?: boolean }).standalone === true;
  const isAndroidTWA =
    typeof document !== 'undefined' &&
    document.referrer.startsWith('android-app://');
  return Boolean(isStandaloneDisplay || isIOSStandalone || isAndroidTWA);
}

let store: PWAInstallSnapshot = {
  deferredPrompt:
    typeof window !== 'undefined' ? window.__alphaMateDeferredInstallPrompt ?? null : null,
  isInstalled: detectIsInstalled(),
};

function notifyAll() {
  listeners.forEach((listener) => listener());
}

function setStore(partial: Partial<PWAInstallSnapshot>) {
  store = { ...store, ...partial };
  notifyAll();
}

function ensureGlobalListeners() {
  if (globalListenersAttached || typeof window === 'undefined') return;
  globalListenersAttached = true;

  // Sync with any prompt captured by the inline <head> script before JS loaded
  if (window.__alphaMateDeferredInstallPrompt && !store.deferredPrompt) {
    store = { ...store, deferredPrompt: window.__alphaMateDeferredInstallPrompt };
  }
  if (detectIsInstalled() && !store.isInstalled) {
    store = { ...store, isInstalled: true, deferredPrompt: null };
  }

  const syncFromWindowPrompt = () => {
    const evt = window.__alphaMateDeferredInstallPrompt ?? null;
    if (evt && evt !== store.deferredPrompt) {
      setStore({ deferredPrompt: evt });
    }
  };

  const handleBeforeInstallPrompt = (e: Event) => {
    e.preventDefault();
    const promptEvent = e as BeforeInstallPromptEvent;
    window.__alphaMateDeferredInstallPrompt = promptEvent;
    setStore({ deferredPrompt: promptEvent });
  };

  const handleAppInstalled = () => {
    window.__alphaMateDeferredInstallPrompt = null;
    window.__alphaMateAppInstalled = true;
    setStore({ isInstalled: true, deferredPrompt: null });
  };

  window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  window.addEventListener('alphamate:pwa-prompt-ready', syncFromWindowPrompt);
  window.addEventListener('appinstalled', handleAppInstalled);
  window.addEventListener('alphamate:pwa-installed', handleAppInstalled);

  const standaloneMedia = window.matchMedia?.('(display-mode: standalone)');
  if (standaloneMedia) {
    const onDisplayModeChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setStore({ isInstalled: true, deferredPrompt: null });
      }
    };
    if (typeof standaloneMedia.addEventListener === 'function') {
      standaloneMedia.addEventListener('change', onDisplayModeChange);
    }
  }
}

// Attach immediately at module import time so events are never missed
ensureGlobalListeners();

function detectPlatformFlags() {
  if (typeof window === 'undefined') {
    return { isAndroid: false, isIOS: false, isInAppBrowser: false };
  }
  const ua = window.navigator.userAgent || '';
  const uaLower = ua.toLowerCase();
  const isAndroid = /android/i.test(ua);
  const isIPadOS =
    window.navigator.platform === 'MacIntel' && (window.navigator.maxTouchPoints || 0) > 1;
  const isIOS = /iphone|ipad|ipod/i.test(ua) || isIPadOS;
  const isInAppBrowser =
    /fban|fbav|instagram|whatsapp|tiktok|musical_ly|snapchat|line\/|micromessenger|telegram|twitter|linkedinapp/i.test(
      uaLower
    ) || (isAndroid && /\bwv\b/.test(uaLower));

  return { isAndroid, isIOS, isInAppBrowser };
}

export function usePWAInstall() {
  ensureGlobalListeners();

  const [snapshot, setSnapshot] = useState<PWAInstallSnapshot>(() => ({
    deferredPrompt:
      store.deferredPrompt ??
      (typeof window !== 'undefined' ? window.__alphaMateDeferredInstallPrompt ?? null : null),
    isInstalled: store.isInstalled || detectIsInstalled(),
  }));

  const [platform] = useState(detectPlatformFlags);

  useEffect(() => {
    const sync = () => {
      setSnapshot({
        deferredPrompt:
          store.deferredPrompt ?? window.__alphaMateDeferredInstallPrompt ?? null,
        isInstalled: store.isInstalled || detectIsInstalled(),
      });
    };

    listeners.add(sync);
    sync();

    return () => {
      listeners.delete(sync);
    };
  }, []);

  const install = useCallback(async (): Promise<boolean> => {
    const activePrompt =
      store.deferredPrompt ??
      (typeof window !== 'undefined' ? window.__alphaMateDeferredInstallPrompt ?? null : null);
    if (!activePrompt) return false;

    try {
      await activePrompt.prompt();
      const { outcome } = await activePrompt.userChoice;
      // Per spec, a BeforeInstallPromptEvent can only be used once
      window.__alphaMateDeferredInstallPrompt = null;
      if (outcome === 'accepted') {
        window.__alphaMateAppInstalled = true;
        setStore({ isInstalled: true, deferredPrompt: null });
        return true;
      }
      setStore({ deferredPrompt: null });
      return false;
    } catch {
      window.__alphaMateDeferredInstallPrompt = null;
      setStore({ deferredPrompt: null });
      return false;
    }
  }, []);

  return {
    isInstallable: Boolean(snapshot.deferredPrompt),
    isInstalled: snapshot.isInstalled,
    isAndroid: platform.isAndroid,
    isIOS: platform.isIOS,
    isInAppBrowser: platform.isInAppBrowser,
    install,
  };
}
