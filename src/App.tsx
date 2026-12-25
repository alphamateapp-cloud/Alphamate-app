import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { PullToRefresh } from './components/common/PullToRefresh';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { extractPartyRoomIdFromUrl } from './utils/partyDeepLink';
import { DeviceFrame } from './components/layout/DeviceFrame';
import { SplashScreen } from './screens/SplashScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { HomeScreen } from './screens/HomeScreen';

// Code-split secondary & heavy screens so initial boot only parses Splash/Welcome/Home
const RegisterScreen = lazy(() =>
  import('./screens/RegisterScreen').then((m) => ({ default: m.RegisterScreen }))
);
const SignInScreen = lazy(() =>
  import('./screens/SignInScreen').then((m) => ({ default: m.SignInScreen }))
);
const LiveStreamScreen = lazy(() =>
  import('./screens/LiveStreamScreen').then((m) => ({ default: m.LiveStreamScreen }))
);
const PKBattleScreen = lazy(() =>
  import('./screens/PKBattleScreen').then((m) => ({ default: m.PKBattleScreen }))
);
const PartyRoomsScreen = lazy(() =>
  import('./screens/PartyRoomsScreen').then((m) => ({ default: m.PartyRoomsScreen }))
);
const ChatScreen = lazy(() =>
  import('./screens/ChatScreen').then((m) => ({ default: m.ChatScreen }))
);
const VideoUploadScreen = lazy(() =>
  import('./screens/VideoUploadScreen').then((m) => ({ default: m.VideoUploadScreen }))
);
const UserProfileScreen = lazy(() =>
  import('./screens/UserProfileScreen').then((m) => ({ default: m.UserProfileScreen }))
);
const WalletScreen = lazy(() =>
  import('./screens/WalletScreen').then((m) => ({ default: m.WalletScreen }))
);
const LevelSystemScreen = lazy(() =>
  import('./screens/LevelSystemScreen').then((m) => ({ default: m.LevelSystemScreen }))
);
const NotificationsScreen = lazy(() =>
  import('./screens/NotificationsScreen').then((m) => ({ default: m.NotificationsScreen }))
);
const SearchScreen = lazy(() =>
  import('./screens/SearchScreen').then((m) => ({ default: m.SearchScreen }))
);
const SettingsScreen = lazy(() =>
  import('./screens/SettingsScreen').then((m) => ({ default: m.SettingsScreen }))
);
const MomentsScreen = lazy(() =>
  import('./screens/MomentsScreen').then((m) => ({ default: m.MomentsScreen }))
);
const StoreScreen = lazy(() =>
  import('./screens/StoreScreen').then((m) => ({ default: m.StoreScreen }))
);
const AdminDashboard = lazy(() =>
  import('./screens/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);
const SuperAdminScreen = lazy(() =>
  import('./screens/SuperAdminScreen').then((m) => ({ default: m.SuperAdminScreen }))
);
const AgencyManagementScreen = lazy(() =>
  import('./screens/AgencyManagementScreen').then((m) => ({ default: m.AgencyManagementScreen }))
);
const PrivacyPolicyScreen = lazy(() =>
  import('./screens/PrivacyPolicyScreen').then((m) => ({ default: m.PrivacyPolicyScreen }))
);
const TermsConditionsScreen = lazy(() =>
  import('./screens/TermsConditionsScreen').then((m) => ({ default: m.TermsConditionsScreen }))
);
const DeleteAccountScreen = lazy(() =>
  import('./screens/DeleteAccountScreen').then((m) => ({ default: m.DeleteAccountScreen }))
);
const AccountRecoveryScreen = lazy(() =>
  import('./screens/AccountRecoveryScreen').then((m) => ({ default: m.AccountRecoveryScreen }))
);
const KycVerificationScreen = lazy(() =>
  import('./screens/KycVerificationScreen').then((m) => ({ default: m.KycVerificationScreen }))
);
const WithdrawalScreen = lazy(() =>
  import('./screens/WithdrawalScreen').then((m) => ({ default: m.WithdrawalScreen }))
);
import { BottomNavigation } from './components/navigation/BottomNavigation';
import { pushService } from './services/pushNotificationService';
import { keepScreenAwake } from './services/keepScreenAwake';
import { startDeviceSecurityMonitoring, stopDeviceSecurityMonitoring } from './services/deviceSecurityService';
import { initDeviceDimensions } from './services/deviceDimensions';
import { hydrateGiftMediaCacheIndex } from './services/giftMediaCache';
import { installAppFeaturePacksInBackground } from './services/deviceResourceCache';
import { usePartyGiftAudioPreloader } from './hooks/usePartyGiftAudioPreloader';
import { BatteryStatus } from './components/common/BatteryStatus';
import { OfflineIndicator } from './components/common/OfflineIndicator';
import { AppUpdateGate } from './components/common/AppUpdateGate';
import { PushNotificationBanner } from './components/notifications/PushNotificationBanner';
import {
  ModerationGuard,
  useAuthModerationStatus,
  LIVE_RESTRICTED_SCREENS,
  PARTY_RESTRICTED_SCREENS,
} from './components/moderation/ModerationGuard';
import {
  subscribeToFirestoreQuotaExceeded,
  FIRESTORE_PROJECT_ID,
  FIRESTORE_DATABASE_ID,
} from './services/firebase';

// Lazy-load global modals and floating party mini-dock so they never bloat initial boot or re-render when closed
const PushNotificationSettingsModal = lazy(() =>
  import('./components/modals/PushNotificationSettingsModal').then((m) => ({
    default: m.PushNotificationSettingsModal,
  }))
);
const GlobalWeeklyLeaderboardModal = lazy(() =>
  import('./components/leaderboard/GlobalWeeklyLeaderboard').then((m) => ({
    default: m.GlobalWeeklyLeaderboardModal,
  }))
);
const UserBadgesModal = lazy(() =>
  import('./components/badges/UserBadgesModal').then((m) => ({
    default: m.UserBadgesModal,
  }))
);
const PublicUserProfileModal = lazy(() =>
  import('./components/modals/PublicUserProfileModal').then((m) => ({
    default: m.PublicUserProfileModal,
  }))
);
const ProfileRegistrationModal = lazy(() =>
  import('./components/modals/ProfileRegistrationModal').then((m) => ({
    default: m.ProfileRegistrationModal,
  }))
);
const AccountSwitcherModal = lazy(() =>
  import('./components/modals/AccountSwitcherModal').then((m) => ({
    default: m.AccountSwitcherModal,
  }))
);
const AdminActionModals = lazy(() =>
  import('./components/moderation/AdminActionModals').then((m) => ({
    default: m.AdminActionModals,
  }))
);
const PartyMiniDock = lazy(() =>
  import('./components/party/PartyMiniDock').then((m) => ({
    default: m.PartyMiniDock,
  }))
);

const AUTH_OR_COMPETING_SCREENS = new Set([
  'splash',
  'welcome',
  'register',
  'signin',
  'privacy_policy',
  'terms_conditions',
  'delete_account',
  'account_recovery',
  'live_stream',
  'pk_battle',
]);

/**
 * Keeps native platform integrations (screen wake lock, FCM push setup, Android StatusBar & hardware back button)
 * active consistently across both unrestricted screens and moderation restriction screens.
 */
const NativePlatformBridge: React.FC = () => {
  const { theme } = useTheme();
  const {
    currentScreen,
    setCurrentScreen,
    setActiveTab,
    deviceMode,
    partyRooms,
    activePartyRoom,
    isPartyMinimized,
    openPartyRoom,
    activeStream,
    activeConversation,
    openConversation,
    closePartyRoom,
    closeLiveStream,
    navigateBack,
    currentUser,
    publishedCatalogGifts,
  } = useApp();

  const [pendingDeepLinkPartyId, setPendingDeepLinkPartyId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    return extractPartyRoomIdFromUrl(window.location.href);
  });

  const {
    isSessionReadyAndAuthed,
    isAccountAdminRestricted,
    isLiveRestricted,
    isPartyRestricted,
  } = useAuthModerationStatus();

  const isInUnrestrictedLiveSession = Boolean(
    !isLiveRestricted &&
      (activeStream !== null ||
        currentScreen === 'live_stream' ||
        currentScreen === 'pk_battle')
  );
  const isInUnrestrictedPartySession = Boolean(
    !isPartyRestricted && (activePartyRoom !== null || currentScreen === 'party_room')
  );

  const shouldKeepScreenAwake = Boolean(
    deviceMode !== 'admin' &&
      isSessionReadyAndAuthed &&
      !isAccountAdminRestricted &&
      (isInUnrestrictedLiveSession || isInUnrestrictedPartySession)
  );

  useEffect(() => {
    void keepScreenAwake.setActive(shouldKeepScreenAwake);
  }, [shouldKeepScreenAwake]);

  useEffect(() => {
    return () => {
      void keepScreenAwake.setActive(false);
    };
  }, []);

  // Device Security: authenticated device model, server-observed IP and consent-based foreground GPS.
  useEffect(() => {
    if (!isSessionReadyAndAuthed || isAccountAdminRestricted || !currentUser?.id) {
      stopDeviceSecurityMonitoring();
      return;
    }
    void startDeviceSecurityMonitoring();
    return () => stopDeviceSecurityMonitoring();
  }, [isSessionReadyAndAuthed, isAccountAdminRestricted, currentUser?.id]);

  // Immediately hydrate cached gift media from Device Cache Storage + IndexedDB on boot (0ms network wait),
  // silently install core app assets, and idle-prefetch the most-visited tab/live chunks for instant switching.
  useEffect(() => {
    void hydrateGiftMediaCacheIndex();
    if (!isSessionReadyAndAuthed || deviceMode === 'admin') return;
    const timer = window.setTimeout(() => {
      void installAppFeaturePacksInBackground();
      const prefetchChunks = () => {
        void import('./screens/PartyRoomsScreen').catch(() => {});
        void import('./screens/LiveStreamScreen').catch(() => {});
        void import('./screens/ChatScreen').catch(() => {});
        void import('./screens/UserProfileScreen').catch(() => {});
      };
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number })
        .requestIdleCallback;
      if (typeof ric === 'function') {
        ric(prefetchChunks, { timeout: 3000 });
      } else {
        window.setTimeout(prefetchChunks, 1600);
      }
    }, 900);
    return () => window.clearTimeout(timer);
  }, [isSessionReadyAndAuthed, deviceMode]);

  // Global Audio Preloading Hook: eagerly decodes gift animation SFX & video audio tracks
  // into Web Audio API buffers whenever the user enters a Party Room for synchronized playback
  usePartyGiftAudioPreloader({
    roomId: activePartyRoom?.id ?? null,
    gifts: publishedCatalogGifts,
    enabled: Boolean(
      isSessionReadyAndAuthed &&
        deviceMode !== 'admin' &&
        !isAccountAdminRestricted &&
        !isPartyRestricted
    ),
  });

  // Push Notifications Setup (Capacitor FCM & Real-Time Engagement)
  useEffect(() => {
    if (!isSessionReadyAndAuthed || isAccountAdminRestricted || !currentUser?.id) return;
    pushService
      .initialize({
        onToken: () => {
          if (currentUser?.id) {
            pushService.syncTokenToUserDoc(currentUser.id).catch(() => {});
          }
        },
        onActionPerformed: (action) => {
          const screen = action.notification?.data?.screen;
          const tab = action.notification?.data?.tab;
          if (screen) setCurrentScreen(screen as any);
          else if (tab) setActiveTab(tab as any);
        },
      })
      .catch(() => {});
  }, [
    isSessionReadyAndAuthed,
    isAccountAdminRestricted,
    currentUser?.id,
    setCurrentScreen,
    setActiveTab,
  ]);

  // Universal Device Dimensions & Safe-Area Inset Synchronization (Android, iOS, PWA & Web)
  useEffect(() => {
    return initDeviceDimensions();
  }, []);

  // Listen for incoming Party Room deep links (Web URL changes & Capacitor native appUrlOpen)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleLocationCheck = () => {
      const extracted = extractPartyRoomIdFromUrl(window.location.href);
      if (extracted) {
        setPendingDeepLinkPartyId(extracted);
      }
    };

    window.addEventListener('popstate', handleLocationCheck);
    window.addEventListener('hashchange', handleLocationCheck);

    let appUrlHandle: { remove: () => Promise<void> } | null = null;
    if (Capacitor.isNativePlatform()) {
      CapApp.addListener('appUrlOpen', ({ url }) => {
        const extracted = extractPartyRoomIdFromUrl(url);
        if (extracted) {
          setPendingDeepLinkPartyId(extracted);
        }
      })
        .then((handle) => {
          appUrlHandle = handle;
        })
        .catch(() => {});
    }

    return () => {
      window.removeEventListener('popstate', handleLocationCheck);
      window.removeEventListener('hashchange', handleLocationCheck);
      if (appUrlHandle) {
        appUrlHandle.remove().catch(() => {});
      }
    };
  }, []);

  // Auto-open the invited Party Room once the user is authenticated and rooms are synced
  useEffect(() => {
    if (!pendingDeepLinkPartyId) return;
    if (!isSessionReadyAndAuthed || isAccountAdminRestricted || isPartyRestricted) return;
    if (deviceMode === 'admin') return;

    const clearDeepLinkUrlParams = () => {
      try {
        const currentUrl = new URL(window.location.href);
        currentUrl.searchParams.delete('party');
        currentUrl.searchParams.delete('partyRoom');
        currentUrl.searchParams.delete('room');
        currentUrl.searchParams.delete('ref');
        const cleanSearch = currentUrl.searchParams.toString();
        const nextUrl = `${currentUrl.pathname}${cleanSearch ? `?${cleanSearch}` : ''}${
          currentUrl.hash.startsWith('#/party/') || currentUrl.hash.startsWith('#party/')
            ? ''
            : currentUrl.hash
        }`;
        window.history.replaceState({}, '', nextUrl);
      } catch {
        // Ignore history restrictions in sandboxed environments
      }
    };

    if (activePartyRoom && activePartyRoom.id === pendingDeepLinkPartyId) {
      clearDeepLinkUrlParams();
      setPendingDeepLinkPartyId(null);
      return;
    }

    const matchedRoom = partyRooms.find(
      (r) =>
        r.id === pendingDeepLinkPartyId ||
        r.sessionId === pendingDeepLinkPartyId ||
        r.host?.id === pendingDeepLinkPartyId
    );

    if (matchedRoom) {
      openPartyRoom(matchedRoom);
      clearDeepLinkUrlParams();
      setPendingDeepLinkPartyId(null);
      return;
    }

    // If room is no longer active after initial sync window, land cleanly on the Party lobby
    const fallbackTimer = window.setTimeout(() => {
      setActiveTab('party');
      setCurrentScreen('party');
      clearDeepLinkUrlParams();
      setPendingDeepLinkPartyId(null);
    }, 4500);

    return () => window.clearTimeout(fallbackTimer);
  }, [
    pendingDeepLinkPartyId,
    isSessionReadyAndAuthed,
    isAccountAdminRestricted,
    isPartyRestricted,
    deviceMode,
    partyRooms,
    activePartyRoom,
    openPartyRoom,
    setActiveTab,
    setCurrentScreen,
  ]);

  // Keep native Android/iOS Status Bar synchronized with global theme mode
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    try {
      StatusBar.setOverlaysWebView({ overlay: false }).catch(() => {});
      StatusBar.setStyle({ style: theme === 'dark' ? Style.Dark : Style.Light }).catch(() => {});
      StatusBar.setBackgroundColor({ color: theme === 'dark' ? '#09070F' : '#F5F3FA' }).catch(
        () => {}
      );
    } catch {}
  }, [theme]);

  // Android Native Hardware Back Button Integration (Active on Native Android/iOS)
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    let listenerHandle: { remove: () => Promise<void> } | null = null;
    CapApp.addListener('backButton', ({ canGoBack }) => {
      if (window.__alphaMateForceUpdateActive) {
        CapApp.minimizeApp().catch(() => {});
        return;
      }
      if (isAccountAdminRestricted) {
        CapApp.minimizeApp().catch(() => {});
        return;
      }
      if (isLiveRestricted && (LIVE_RESTRICTED_SCREENS.has(currentScreen) || activeStream !== null)) {
        if (activeStream) closeLiveStream();
        setActiveTab('home');
        setCurrentScreen('home');
        return;
      }
      if (
        isPartyRestricted &&
        (PARTY_RESTRICTED_SCREENS.has(currentScreen) || activePartyRoom !== null)
      ) {
        if (activePartyRoom) closePartyRoom(false);
        setActiveTab('home');
        setCurrentScreen('home');
        return;
      }
      if (activeConversation || currentScreen === 'chat_conversation') {
        openConversation(null);
        return;
      }
      if (activePartyRoom && !isPartyMinimized && currentScreen === 'chat') {
        setCurrentScreen('party_room');
        return;
      }
      if (activePartyRoom && !isPartyMinimized) {
        window.dispatchEvent(new CustomEvent('alphamate:party-back-request'));
        return;
      }
      if (currentScreen === 'live_stream' || activeStream) {
        closeLiveStream();
        return;
      }
      if (currentScreen === 'signin' || currentScreen === 'register') {
        setCurrentScreen('welcome');
        return;
      }
      if (currentScreen !== 'home' && currentScreen !== 'welcome' && currentScreen !== 'splash') {
        navigateBack();
      } else if (!canGoBack || currentScreen === 'welcome' || currentScreen === 'home') {
        CapApp.minimizeApp().catch(() => {});
      }
    })
      .then((handle) => {
        listenerHandle = handle;
      })
      .catch(() => {});

    return () => {
      if (listenerHandle) {
        listenerHandle.remove().catch(() => {});
      }
    };
  }, [
    isAccountAdminRestricted,
    isLiveRestricted,
    isPartyRestricted,
    currentScreen,
    navigateBack,
    setActiveTab,
    setCurrentScreen,
    activePartyRoom,
    isPartyMinimized,
    activeStream,
    activeConversation,
    openConversation,
    closePartyRoom,
    closeLiveStream,
  ]);

  // Browser / Mobile Web Back Button Guard when inside a Party Room
  // Ensures pressing Back inside a party room opens the Leave Room prompt instead of closing/leaving the app.
  // Suspended whenever the user has opened a private Inbox chat so Back closes the chat cleanly.
  useEffect(() => {
    if (
      !activePartyRoom ||
      isPartyMinimized ||
      activeConversation !== null ||
      currentScreen === 'chat_conversation' ||
      currentScreen === 'chat' ||
      Capacitor.isNativePlatform()
    ) {
      return;
    }
    try {
      window.history.pushState({ alphamatePartyRoomGuard: activePartyRoom.id }, '');
    } catch {}

    const handlePopState = () => {
      try {
        window.history.pushState({ alphamatePartyRoomGuard: activePartyRoom.id }, '');
      } catch {}
      window.dispatchEvent(new CustomEvent('alphamate:party-back-request'));
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [activePartyRoom?.id, isPartyMinimized, activeConversation, currentScreen]);

  return null;
};

const ScreenRouteFallback: React.FC = () => (
  <div className="w-full h-full min-h-[100dvh] bg-[#F5F3FA] dark:bg-[#09070F] flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-2 border-purple-500/30 border-t-purple-500 animate-spin" />
  </div>
);

const AppContent: React.FC = () => {
  const {
    currentScreen,
    setCurrentScreen,
    deviceMode,
    activeStream,
    activePartyRoom,
    isPartyMinimized,
    setIsPartyMinimized,
    closePartyRoom,
    isMicMuted,
    activeConversation,
    refreshScope,
  } = useApp();
  const mainTabScrollRef = useRef<HTMLDivElement>(null);

  // Admin Dashboard mode
  if (deviceMode === 'admin') {
    return (
      <Suspense fallback={<ScreenRouteFallback />}>
        <AdminDashboard />
      </Suspense>
    );
  }

  // Public & legal full-screen views without bottom navigation
  const renderFullScreenRoute = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      case 'welcome':
        return <WelcomeScreen />;
      case 'register':
        return <RegisterScreen />;
      case 'signin':
        return <SignInScreen />;
      case 'privacy_policy':
        return <PrivacyPolicyScreen />;
      case 'terms_conditions':
        return <TermsConditionsScreen />;
      case 'delete_account':
        return <DeleteAccountScreen />;
      case 'account_recovery':
        return <AccountRecoveryScreen />;
      case 'live_stream':
        return <LiveStreamScreen key={activeStream?.id || 'live_stream'} />;
      case 'pk_battle':
        return <PKBattleScreen />;
      case 'wallet':
        return <WalletScreen />;
      case 'levels':
        return <LevelSystemScreen />;
      case 'notifications':
        return <NotificationsScreen />;
      case 'search':
        return <SearchScreen />;
      case 'settings':
        return <SettingsScreen />;
      case 'agency_management':
        return <AgencyManagementScreen />;
      case 'super_admin':
        return <SuperAdminScreen />;
      case 'kyc_verification':
        return <KycVerificationScreen />;
      case 'withdrawal':
        return <WithdrawalScreen />;
      default:
        return null;
    }
  };

  const fullScreenElement = renderFullScreenRoute();
  const isAuthOrCompetingScreen = AUTH_OR_COMPETING_SCREENS.has(currentScreen);
  const keepPersistentPartyMounted = activePartyRoom !== null && !isAuthOrCompetingScreen;

  const isPrivateInboxActive =
    currentScreen === 'chat_conversation' ||
    activeConversation !== null ||
    (activePartyRoom !== null && !isPartyMinimized && currentScreen === 'chat');

  const isPartyRoomOverlayFull =
    keepPersistentPartyMounted &&
    !fullScreenElement &&
    !isPrivateInboxActive &&
    !isPartyMinimized;

  const showFloatingPartyMiniDock =
    keepPersistentPartyMounted &&
    !isPartyRoomOverlayFull &&
    !isPrivateInboxActive;

  const usesDedicatedPullToRefresh =
    currentScreen === 'moments' || currentScreen === 'upload';

  return (
    <div className="relative w-full h-full min-h-0 bg-[#F5F3FA] dark:bg-[#09070F] flex flex-col overflow-hidden transition-colors duration-200">
      {/* SINGLE PERSISTENT PARTY ROOM SLOT:
          Never unmounts across Keep, Profile, Settings, Wallet/Recharge, Chat, or any other tab.
          Keeps Agora voice audio, host broadcast heartbeat, and all guest seats 100% live without dropping. */}
      {keepPersistentPartyMounted && (
        <div
          className={
            isPartyRoomOverlayFull
              ? 'fixed inset-0 z-30 w-full h-full min-h-0 flex flex-col overflow-hidden bg-[#09070F]'
              : 'fixed left-[-200vw] top-0 w-[100vw] h-[100dvh] opacity-0 pointer-events-none overflow-hidden'
          }
          aria-hidden={!isPartyRoomOverlayFull}
        >
          <Suspense fallback={isPartyRoomOverlayFull ? <ScreenRouteFallback /> : null}>
            <PartyRoomsScreen />
          </Suspense>
        </div>
      )}

      {/* Active Foremost Screen Layer (Full-screen routes, Direct Chat, or Main Tabs) */}
      {fullScreenElement ? (
        <div className="relative z-10 w-full h-full min-h-0 flex flex-col overflow-hidden">
          <Suspense fallback={<ScreenRouteFallback />}>{fullScreenElement}</Suspense>
        </div>
      ) : isPrivateInboxActive ? (
        <div className="relative z-10 w-full h-full min-h-0 flex flex-col overflow-hidden">
          <Suspense fallback={<ScreenRouteFallback />}>
            <ChatScreen />
          </Suspense>
        </div>
      ) : !isPartyRoomOverlayFull ? (
        <>
          <div
            ref={mainTabScrollRef}
            className={`flex-1 w-full overflow-x-hidden min-h-0 overscroll-contain ${
              currentScreen === 'moments' ? 'overflow-hidden' : 'overflow-y-auto'
            }`}
          >
            {!usesDedicatedPullToRefresh && (
              <PullToRefresh
                scrollContainerRef={mainTabScrollRef}
                onRefresh={() => refreshScope()}
              />
            )}
            <Suspense fallback={<ScreenRouteFallback />}>
              {currentScreen === 'home' && <HomeScreen />}
              {currentScreen === 'party' && (
                <ModerationGuard scope="party">
                  <PartyRoomsScreen forceDiscoveryView={Boolean(activePartyRoom && isPartyMinimized)} />
                </ModerationGuard>
              )}
              {currentScreen === 'moments' && <MomentsScreen />}
              {currentScreen === 'store' && <StoreScreen />}
              {currentScreen === 'upload' && <VideoUploadScreen />}
              {currentScreen === 'chat' && <ChatScreen />}
              {currentScreen === 'profile' && <UserProfileScreen />}
            </Suspense>
          </div>

          {/* Fixed Bottom Navigation (Home, Party, Upload, Chat, Me) */}
          <BottomNavigation />
        </>
      ) : null}

      {/* Floating Mini-BROAD dock whenever Party Room is active in background (Keep / Wallet / Settings / Profile / Tabs) */}
      {showFloatingPartyMiniDock && activePartyRoom && (
        <Suspense fallback={null}>
          <PartyMiniDock
            room={activePartyRoom}
            isMuted={isMicMuted}
            onExpand={() => {
              setIsPartyMinimized(false);
              setCurrentScreen('party_room');
            }}
            onLeave={() => {
              closePartyRoom(false);
            }}
          />
        </Suspense>
      )}
    </div>
  );
};

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full min-h-[100dvh] bg-[#09070F] text-white flex flex-col items-center justify-center p-6 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-2xl">
            ⚠️
          </div>
          <div className="space-y-1 max-w-sm">
            <h2 className="text-base font-extrabold text-white">Something went wrong</h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Please tap Reload to restore your session cleanly.
            </p>
          </div>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, message: '' })}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold shadow-lg cursor-pointer"
          >
            Reload View
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <DeviceFrame>
          <NativePlatformBridge />
          <PushNotificationBanner />
          <BatteryStatus />
          <OfflineIndicator />
          <GlobalFirestoreQuotaBanner />
          <GlobalModalsHost />
          <AppUpdateGate />
          <AppErrorBoundary>
            <ModerationGuard>
              <AppContent />
            </ModerationGuard>
          </AppErrorBoundary>
        </DeviceFrame>
      </AppProvider>
    </ThemeProvider>
  );
}

const GlobalFirestoreQuotaBanner: React.FC = () => {
  const { refreshScope } = useApp();
  const [quotaExceeded, setQuotaExceeded] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(false);

  useEffect(() => {
    return subscribeToFirestoreQuotaExceeded((exceeded) => {
      setQuotaExceeded(exceeded);
      if (!exceeded) setDismissed(false);
    });
  }, []);

  if (!quotaExceeded || dismissed) return null;

  const pricingUrl = 'https://firebase.google.com/pricing#cloud-firestore';
  const consoleDbUrl = `https://console.firebase.google.com/project/${FIRESTORE_PROJECT_ID}/firestore/databases/${FIRESTORE_DATABASE_ID}/data?openUpgradeDialog=true`;

  return (
    <div className="fixed top-[calc(var(--app-safe-top,0px)+12px)] inset-x-4 z-50 mx-auto max-w-md pointer-events-auto">
      <div className="rounded-2xl border border-amber-400/40 bg-[#23190B]/95 backdrop-blur-xl px-4 py-3 text-xs text-amber-100 shadow-2xl space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-bold text-amber-300">Cloud Sync Quota Reached</p>
            <p className="text-[11px] text-amber-100/85 mt-0.5 leading-snug">
              Daily Firestore Spark free-tier write quota was reached and resets tomorrow. Background cloud writes are paused while cached data stays active.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold shrink-0 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => refreshScope()}
            className="px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/30 text-amber-200 text-[11px] font-bold cursor-pointer"
          >
            Retry Sync
          </button>
          <a
            href={consoleDbUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white text-[11px] font-semibold"
          >
            Database Console
          </a>
          <a
            href={pricingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 rounded-lg text-amber-300 hover:text-amber-200 underline text-[11px] font-medium"
          >
            Spark Limits
          </a>
        </div>
      </div>
    </div>
  );
};

const GlobalModalsHost: React.FC = () => {
  const {
    showPushSettingsModal,
    setShowPushSettingsModal,
    showLeaderboardModal,
    showBadgesModal,
    viewingPublicUser,
    needsProfileRegistration,
    showAccountSwitcherModal,
    activeAdminWarning,
    selectedAdminNotification,
    activeFeatureRestrictionModal,
  } = useApp();

  const hasAdminActionModal = Boolean(
    activeAdminWarning || selectedAdminNotification || activeFeatureRestrictionModal
  );

  return (
    <Suspense fallback={null}>
      {showPushSettingsModal && (
        <PushNotificationSettingsModal
          isOpen={showPushSettingsModal}
          onClose={() => setShowPushSettingsModal(false)}
        />
      )}
      {showLeaderboardModal && <GlobalWeeklyLeaderboardModal />}
      {showBadgesModal && <UserBadgesModal />}
      {viewingPublicUser && <PublicUserProfileModal />}
      {needsProfileRegistration && <ProfileRegistrationModal />}
      {showAccountSwitcherModal && <AccountSwitcherModal />}
      {hasAdminActionModal && <AdminActionModals />}
    </Suspense>
  );
};
