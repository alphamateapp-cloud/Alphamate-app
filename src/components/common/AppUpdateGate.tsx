import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { RefreshCw, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { APP_BUILD_NUMBER, APP_VERSION } from '../../utils/appVersion';
import { isAuthorizedSuperAdminEmail } from '../../services/superAdminService';
import {
  applyWebAppRefreshUpdate,
  compareVersions,
  DEFAULT_PLAY_STORE_URL,
  fetchLiveServerVersion,
  getInstalledAppVersionInfo,
  InstalledAppVersionInfo,
  LiveServerVersionInfo,
  normalizePlayStoreUrl,
  openGooglePlayStore,
} from '../../services/appUpdateService';
import { hasPendingServiceWorkerUpdate } from '../../services/pwaService';
import { AlphaMateLogo } from '../brand/AlphaMateLogo';

const SERVER_VERSION_POLL_MS = 2 * 60 * 1000; // Re-check deployed version every 2 minutes

declare global {
  interface Window {
    __alphaMateForceUpdateActive?: boolean;
  }
}

const GooglePlayTriangleIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path fill="#00D2FF" d="M3.6 2.3c-.4.4-.6 1-.6 1.8v15.8c0 .8.2 1.4.6 1.8l.1.1 8.9-8.9v-.2L3.7 2.2l-.1.1z" />
    <path fill="#00F076" d="M15.5 15.8l-3-3v-.2l3-3 .1.1 3.5 2c1 .6 1 1.5 0 2.1l-3.5 2-.1 0z" />
    <path fill="#FF3A44" d="M15.6 15.7l-3.1-3.1-8.9 8.9c.3.3.9.4 1.6 0l10.4-5.8z" />
    <path fill="#FFC900" d="M15.6 8.3L5.2 2.5c-.7-.4-1.3-.3-1.6 0l8.9 8.9 3.1-3.1z" />
  </svg>
);

export const AppUpdateGate: React.FC = () => {
  const {
    superAdminAppConfig,
    currentScreen,
    setCurrentScreen,
    deviceMode,
    firebaseUser,
  } = useApp();

  const isNativePlatform = Capacitor.isNativePlatform();
  const isNativeAndroid = isNativePlatform && Capacitor.getPlatform() === 'android';

  const [installedInfo, setInstalledInfo] = useState<InstalledAppVersionInfo>({
    version: APP_VERSION,
    buildNumber: APP_BUILD_NUMBER,
    platform: isNativeAndroid ? 'android' : 'web',
    packageName: 'com.alphamate.liveparty',
  });
  const [serverVersion, setServerVersion] = useState<LiveServerVersionInfo | null>(null);
  const [swUpdateReady, setSwUpdateReady] = useState<boolean>(() =>
    !isNativePlatform && hasPendingServiceWorkerUpdate()
  );
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isRechecking, setIsRechecking] = useState(false);

  const runVersionCheck = useCallback(async () => {
    const [installed, remote] = await Promise.all([
      getInstalledAppVersionInfo(true).catch(() => null),
      fetchLiveServerVersion().catch(() => null),
    ]);
    if (installed) setInstalledInfo(installed);
    if (remote) setServerVersion(remote);
  }, []);

  useEffect(() => {
    void runVersionCheck();

    const intervalId = window.setInterval(() => {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      void runVersionCheck();
    }, SERVER_VERSION_POLL_MS);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void runVersionCheck();
      }
    };

    const handleLifecycle = (event: Event) => {
      const detail = (event as CustomEvent)?.detail;
      if (detail?.state === 'foreground') {
        void runVersionCheck();
      }
    };

    const handleSwUpdate = () => {
      if (!Capacitor.isNativePlatform()) {
        setSwUpdateReady(true);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', handleVisibility);
    window.addEventListener('alphamate:lifecycle', handleLifecycle);
    window.addEventListener('alphamate:sw-update-available', handleSwUpdate);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', handleVisibility);
      window.removeEventListener('alphamate:lifecycle', handleLifecycle);
      window.removeEventListener('alphamate:sw-update-available', handleSwUpdate);
    };
  }, [runVersionCheck]);

  const isSuperAdminAccount = useMemo(
    () =>
      Boolean(
        firebaseUser?.email &&
          firebaseUser.emailVerified &&
          isAuthorizedSuperAdminEmail(firebaseUser.email)
      ),
    [firebaseUser?.email, firebaseUser?.emailVerified]
  );

  const updateDecision = useMemo(() => {
    const forceEnabled = superAdminAppConfig.forceUpdateEnabled !== false;
    const minVersion = String(superAdminAppConfig.minSupportedVersion || '').trim();
    const configuredLatest = String(
      superAdminAppConfig.latestVersion || minVersion || serverVersion?.version || APP_VERSION
    ).trim();
    const minAndroidBuild = Number(superAdminAppConfig.minAndroidBuildCode || 0);

    const behindAdminMinVersion =
      Boolean(forceEnabled && minVersion) &&
      compareVersions(installedInfo.version, minVersion) < 0;

    const behindAdminAndroidBuild =
      Boolean(isNativeAndroid && forceEnabled && minAndroidBuild > 0) &&
      installedInfo.buildNumber > 0 &&
      installedInfo.buildNumber < minAndroidBuild;

    const serverHasNewerVersion =
      Boolean(serverVersion?.version) &&
      (compareVersions(installedInfo.version, serverVersion!.version) < 0 ||
        (serverVersion!.buildNumber > 0 &&
          installedInfo.buildNumber > 0 &&
          installedInfo.buildNumber < serverVersion!.buildNumber));

    // Web/PWA users update immediately on refresh whenever a newer build is deployed or SW refreshes.
    const webNeedsUpdate =
      !isNativePlatform && (behindAdminMinVersion || serverHasNewerVersion || swUpdateReady);

    // Play Store / Android users update immediately whenever Super Admin pushes a newer required version/build,
    // or automatically from the server version when autoEnforceAndroidServerVersion is enabled.
    const androidNeedsUpdate =
      isNativePlatform &&
      (behindAdminMinVersion ||
        behindAdminAndroidBuild ||
        (Boolean(superAdminAppConfig.autoEnforceAndroidServerVersion) && serverHasNewerVersion));

    const required = webNeedsUpdate || androidNeedsUpdate;

    // Pick highest target version to display clearly
    let targetVersion = configuredLatest || installedInfo.version;
    if (serverVersion?.version && compareVersions(serverVersion.version, targetVersion) > 0) {
      targetVersion = serverVersion.version;
    }
    if (minVersion && compareVersions(minVersion, targetVersion) > 0) {
      targetVersion = minVersion;
    }

    return {
      required,
      targetVersion,
      targetBuild: Math.max(
        minAndroidBuild || 0,
        serverVersion?.buildNumber || 0,
        installedInfo.buildNumber
      ),
      playStoreUrl: normalizePlayStoreUrl(
        superAdminAppConfig.playStoreUrl || serverVersion?.playStoreUrl || DEFAULT_PLAY_STORE_URL
      ),
      title: String(superAdminAppConfig.updateTitle || 'New Update Available').trim(),
      message: String(
        superAdminAppConfig.updateMessage ||
          (isNativePlatform
            ? 'A new version of Alpha Mate is now available on Google Play Store. Please update the app to continue.'
            : 'A new version of Alpha Mate is live! Refresh now to load the latest update.')
      ).trim(),
    };
  }, [
    superAdminAppConfig,
    installedInfo,
    serverVersion,
    swUpdateReady,
    isNativePlatform,
    isNativeAndroid,
  ]);

  // Never lock out the verified Super Admin while they are inside Admin/Super Admin screens
  const exemptForAdminPanel =
    deviceMode === 'admin' || (isSuperAdminAccount && currentScreen === 'super_admin');

  const shouldBlockScreen = updateDecision.required && !exemptForAdminPanel;

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.__alphaMateForceUpdateActive = shouldBlockScreen;
    }
    return () => {
      if (typeof window !== 'undefined') {
        window.__alphaMateForceUpdateActive = false;
      }
    };
  }, [shouldBlockScreen]);

  if (!shouldBlockScreen) return null;

  const handleWebRefresh = async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    await applyWebAppRefreshUpdate();
  };

  const handlePlayStoreClick = async () => {
    await openGooglePlayStore(updateDecision.playStoreUrl);
  };

  const handleRecheck = async () => {
    if (isRechecking) return;
    setIsRechecking(true);
    try {
      await runVersionCheck();
    } finally {
      window.setTimeout(() => setIsRechecking(false), 500);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="alphamate-force-update-title"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-5 bg-[#07050D]/95 backdrop-blur-2xl select-none"
    >
      {/* Ambient glow accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-[#7928CA]/25 blur-3xl" />
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-[#EC4899]/20 blur-3xl" />
      </div>

      <div className="relative w-full max-w-sm rounded-3xl bg-[#130D24] border border-[#A855F7]/35 shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden">
        {/* Top gradient highlight bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#7928CA] via-[#A855F7] to-[#EC4899]" />

        <div className="p-6 text-center space-y-5">
          {/* App Brand + Update Sparkle */}
          <div className="relative mx-auto w-20 h-20 rounded-2xl bg-gradient-to-br from-[#7928CA]/30 via-[#1E1338] to-[#EC4899]/25 border border-[#A855F7]/40 flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.35)]">
            <AlphaMateLogo size="md" showText={false} />
            <span className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-[#09070F] flex items-center justify-center shadow-lg border-2 border-[#130D24]">
              <Sparkles className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Title & Bilingual Urdu/English Notice */}
          <div className="space-y-2">
            <h2
              id="alphamate-force-update-title"
              className="text-xl font-extrabold tracking-tight text-white"
            >
              {updateDecision.title}
            </h2>
            <p className="text-xs text-zinc-300 leading-relaxed">
              {updateDecision.message}
            </p>
            <p
              dir="rtl"
              className="text-xs font-semibold text-purple-200/90 leading-relaxed pt-0.5"
            >
              {isNativePlatform
                ? 'ایپ کی نئی اپ ڈیٹ پلے اسٹور پر آ گئی ہے۔ ایپ چلانے کے لیے نیچے دیے گئے بٹن سے اپ ڈیٹ کریں۔'
                : 'ویب ایپ کی نئی اپ ڈیٹ آ گئی ہے۔ نئی اپ ڈیٹ حاصل کرنے کے لیے نیچے سے ریفریش کریں۔'}
            </p>
          </div>

          {/* Version Comparison Strip */}
          <div className="flex items-center justify-center gap-2.5 py-2.5 px-3.5 rounded-2xl bg-[#0B0716] border border-white/[0.08]">
            <div className="text-center">
              <span className="block text-[9px] uppercase tracking-wider text-zinc-500 font-bold">
                Current
              </span>
              <span className="text-xs font-bold text-zinc-300 tabular-nums">
                v{installedInfo.version}
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#EC4899] shrink-0" />
            <div className="text-center">
              <span className="block text-[9px] uppercase tracking-wider text-emerald-400/90 font-bold">
                New Update
              </span>
              <span className="text-xs font-extrabold text-emerald-300 tabular-nums">
                v{updateDecision.targetVersion}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5 pt-1">
            {isNativePlatform ? (
              <>
                <button
                  type="button"
                  onClick={handlePlayStoreClick}
                  className="w-full h-13 px-4 rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white font-extrabold text-sm shadow-[0_10px_28px_rgba(121,40,202,0.5)] hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <GooglePlayTriangleIcon className="w-5 h-5 shrink-0" />
                  <span>Update on Google Play</span>
                </button>

                <button
                  type="button"
                  disabled={isRechecking}
                  onClick={handleRecheck}
                  className="w-full h-11 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.08] text-zinc-200 font-semibold text-xs flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isRechecking ? 'animate-spin' : ''}`} />
                  <span>{isRechecking ? 'Checking...' : "I've Updated — Recheck"}</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  disabled={isRefreshing}
                  onClick={handleWebRefresh}
                  className="w-full h-13 px-4 rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white font-extrabold text-sm shadow-[0_10px_28px_rgba(121,40,202,0.5)] hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 disabled:opacity-70 cursor-pointer"
                >
                  <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                  <span>{isRefreshing ? 'Updating App...' : 'Refresh & Update Now'}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePlayStoreClick}
                  className="w-full h-11 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <GooglePlayTriangleIcon className="w-4 h-4 shrink-0" />
                  <span>Get it on Google Play Store</span>
                </button>
              </>
            )}
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[10px] text-zinc-500 pt-0.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400/80" />
            <span>Required update to keep voice, live &amp; PK in sync</span>
          </div>

          {/* Super Admin emergency link ONLY for verified Super Admin email so they never lock themselves out */}
          {isSuperAdminAccount && (
            <button
              type="button"
              onClick={() => setCurrentScreen('super_admin')}
              className="text-[10px] text-purple-300/80 underline hover:text-purple-200 cursor-pointer"
            >
              Open Super Admin Update Controls
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
