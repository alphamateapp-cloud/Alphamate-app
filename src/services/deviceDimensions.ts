import { Capacitor, registerPlugin } from '@capacitor/core';

interface SystemInsetsResult {
  top: number;
  bottom: number;
  left: number;
  right: number;
  imeHeight?: number;
  appliedNatively: boolean;
}

interface KeyboardHeightEvent {
  height: number;
  isOpen: boolean;
}

interface SystemInsetsPluginInterface {
  getInsets: () => Promise<SystemInsetsResult>;
  addListener?: (
    eventName: 'keyboardHeightChange',
    listenerFunc: (event: KeyboardHeightEvent) => void
  ) => Promise<{ remove: () => Promise<void> }>;
}

const SystemInsets = registerPlugin<SystemInsetsPluginInterface>('SystemInsets');

/**
 * Synchronizes stable viewport dimensions (`--app-viewport-height`, `--app-viewport-width`),
 * system-bar safe-area insets, and live soft-keyboard inset (`--app-keyboard-inset`)
 * across Native Android (API 24–36+), iOS, PWA, and Web browsers.
 *
 * CRITICAL DESIGN:
 * - `--app-viewport-height` stays STABLE at full screen height when the soft keyboard opens so
 *   top navigation bars, profile headers, party seats, and live video layouts NEVER collapse or shift.
 * - `--app-keyboard-inset` tracks ONLY the exact soft keyboard height above the bottom bar so ONLY
 *   the active comment/chat/search input container glides neatly above the keyboard with zero blank gap.
 */
export function initDeviceDimensions(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  const root = document.documentElement;
  const isNative = Capacitor.isNativePlatform();
  const platform = Capacitor.getPlatform();
  const isNativeAndroid = isNative && platform === 'android';

  root.classList.toggle('am-native-app', isNative);
  root.classList.toggle('am-android', platform === 'android');
  root.classList.toggle('am-ios', platform === 'ios');

  let baselineHeight = Math.round(window.innerHeight || 0);
  let lastWidth = Math.round(window.innerWidth || 0);
  let nativeKeyboardActive = false;

  const applyKeyboardInset = (heightPx: number) => {
    const safePx = Math.max(0, Math.round(heightPx || 0));
    const isOpen = safePx >= 80;
    root.style.setProperty('--app-keyboard-inset', isOpen ? `${safePx}px` : '0px');
    root.classList.toggle('am-keyboard-open', isOpen);
  };

  const syncViewportDimensions = () => {
    const currentWidth = Math.round(window.innerWidth || 0);
    const currentInnerHeight = Math.round(window.innerHeight || 0);
    const vv = window.visualViewport;

    // Update baseline height only on orientation change or when keyboard is closed
    if (Math.abs(currentWidth - lastWidth) > 40) {
      lastWidth = currentWidth;
      baselineHeight = currentInnerHeight;
    } else if (currentInnerHeight > baselineHeight) {
      baselineHeight = currentInnerHeight;
    }

    // Keep root viewport height STABLE (never shrink root app frame to half screen on keyboard open)
    const stableHeight = isNativeAndroid
      ? currentInnerHeight || baselineHeight
      : Math.max(baselineHeight, currentInnerHeight);

    if (stableHeight > 0) {
      root.style.setProperty('--app-viewport-height', `${stableHeight}px`);
    }
    if (currentWidth > 0) {
      root.style.setProperty('--app-viewport-width', `${currentWidth}px`);
    }

    // On Web / iOS / older Android without native IME bridge, compute keyboard inset via visualViewport
    if (!nativeKeyboardActive && vv) {
      const vvHeight = Math.round(vv.height + (vv.offsetTop || 0));
      const keyboardDelta = Math.max(0, stableHeight - vvHeight);
      // Ignore small mobile browser address-bar changes (< 110px)
      applyKeyboardInset(keyboardDelta >= 110 ? keyboardDelta : 0);
    }
  };

  applyKeyboardInset(0);
  syncViewportDimensions();

  const handleNativeKeyboardEvent = (evt: Event) => {
    const detail = (evt as CustomEvent<KeyboardHeightEvent>)?.detail;
    if (detail && typeof detail.height === 'number') {
      nativeKeyboardActive = true;
      applyKeyboardInset(detail.height);
    }
  };

  window.addEventListener('alphamate:keyboard', handleNativeKeyboardEvent);

  let pluginListenerHandle: { remove: () => Promise<void> } | null = null;

  const syncNativeInsets = async () => {
    if (!isNativeAndroid) return;

    try {
      if (Capacitor.isPluginAvailable('SystemInsets')) {
        const insets = await SystemInsets.getInsets();
        if (insets?.appliedNatively) {
          root.classList.add('am-native-insets');
          root.style.setProperty('--app-native-top-dp', `${insets.top || 0}px`);
          root.style.setProperty('--app-native-bottom-dp', `${insets.bottom || 0}px`);
          if (typeof insets.imeHeight === 'number') {
            nativeKeyboardActive = true;
            applyKeyboardInset(insets.imeHeight);
          }
        }
        if (!pluginListenerHandle && typeof SystemInsets.addListener === 'function') {
          pluginListenerHandle = await SystemInsets.addListener('keyboardHeightChange', (ev) => {
            nativeKeyboardActive = true;
            applyKeyboardInset(ev?.height || 0);
          });
        }
        if (insets?.appliedNatively) return;
      }
    } catch {
      // Fall through to safe fallback check
    }

    root.classList.remove('am-native-insets');
    root.style.setProperty('--app-safe-top', 'max(env(safe-area-inset-top, 0px), 28px)');
    root.style.setProperty('--app-safe-bottom', 'max(env(safe-area-inset-bottom, 0px), 12px)');
  };

  void syncNativeInsets();
  const delayedRecheck = window.setTimeout(() => {
    syncViewportDimensions();
    void syncNativeInsets();
  }, 350);

  const handleResize = () => {
    syncViewportDimensions();
    if (isNativeAndroid) {
      void syncNativeInsets();
    }
  };

  const handleFocusOut = () => {
    window.setTimeout(() => {
      const active = document.activeElement;
      const isStillEditing =
        active instanceof HTMLInputElement ||
        active instanceof HTMLTextAreaElement ||
        (active instanceof HTMLElement && active.isContentEditable);
      if (!isStillEditing && !nativeKeyboardActive) {
        applyKeyboardInset(0);
      }
    }, 180);
  };

  window.addEventListener('resize', handleResize, { passive: true });
  window.addEventListener('orientationchange', handleResize, { passive: true });
  window.visualViewport?.addEventListener('resize', syncViewportDimensions, { passive: true });
  window.visualViewport?.addEventListener('scroll', syncViewportDimensions, { passive: true });
  document.addEventListener('focusout', handleFocusOut, { passive: true });

  return () => {
    window.clearTimeout(delayedRecheck);
    window.removeEventListener('alphamate:keyboard', handleNativeKeyboardEvent);
    window.removeEventListener('resize', handleResize);
    window.removeEventListener('orientationchange', handleResize);
    window.visualViewport?.removeEventListener('resize', syncViewportDimensions);
    window.visualViewport?.removeEventListener('scroll', syncViewportDimensions);
    document.removeEventListener('focusout', handleFocusOut);
    if (pluginListenerHandle) {
      void pluginListenerHandle.remove().catch(() => {});
    }
  };
}
