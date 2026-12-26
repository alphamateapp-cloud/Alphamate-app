import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Capacitor } from '@capacitor/core';
import { useApp } from '../context/AppContext';
import { PullToRefresh, RefreshScopeButton } from '../components/common/PullToRefresh';
import { NetworkLatencyMonitor } from '../components/common/NetworkLatencyMonitor';
import { VIRTUAL_GIFTS } from '../data/mockData';
import { Gift, RtcEngineId } from '../types';
import { CameraFilterOverlay } from '../components/stream/CameraFilterOverlay';
import {
  DEFAULT_LIVE_BEAUTY_CONFIG,
  LiveBeautyPipeline,
  isBeautyConfigActive,
  type LiveBeautyConfig,
} from '../services/liveBeautyEngine';
import { p2pStreamingEngine } from '../services/webrtcService';
import { liveRtcRouter } from '../services/liveRtcRouter';
import { VipAvatarFrame } from '../components/brand/VipAvatarFrame';
import { LevelBadgeIcon } from '../components/brand/LevelBadgeIcon';
import { copyToClipboard } from '../utils/clipboard';
import {
  db,
  auth,
  subscribeToLiveStreamMessages,
  sendLiveStreamMessage,
  updateLiveStreamMessageText,
  deleteLiveStreamMessage,
  clearLiveStreamMessages,
  updateLiveStreamFields,
  deleteLiveStreamFromFirestore,
  joinLiveStreamViewer,
  leaveLiveStreamViewer,
  subscribeToLiveStreamViewers,
} from '../services/firebase';
import { doc, getDoc, onSnapshot } from 'firebase/firestore';
import { realtimeSocket, RealtimeViewerProfile } from '../services/realtimeSocket';
import {
  X,
  Heart,
  Gift as GiftIcon,
  Share2,
  Mic,
  MicOff,
  Video,
  VideoOff,
  Sparkles,
  Settings,
  Send,
  Users,
  Plus,
  Check,
  Crown,
  Volume2,
  VolumeX,
  Wand2,
  RotateCcw,
  FlipHorizontal,
  Copy,
  Radio,
  Eye,
  Camera,
  Shield,
  ShieldCheck,
  Trash2,
  UserX,
  Ban,
  Flame,
  Zap,
  Smile,
  Reply,
  Swords,
  UserPlus,
  Lock,
  LogOut,
  Pencil,
  LayoutGrid,
  ChevronRight,
  ArrowRightLeft,
  Music,
} from 'lucide-react';
import { EmojiPickerPopover } from '../components/common/EmojiPickerPopover';
import { applyChatAutoCorrect, splitTextWithMentions } from '../utils/chatTextHelper';
import { NATIVE_CHAT_INPUT_PROPS, preventSubmitWhileComposing } from '../utils/nativeKeyboardProps';
import { User, LiveStream, PartyMusicTrack, PartyMusicRequest } from '../types';
import { PartyMusicVinylWidget } from '../components/party/PartyMusicVinylWidget';
import { PartyMusicPlayerModal } from '../components/party/PartyMusicPlayerModal';
import { partyMusicPlayer } from '../services/partyMusicPlayer';
import {
  sanitizePartyMusicTrackForFirestore,
  uploadLocalPartyMusicTrack,
} from '../services/partyMusicService';
import { UserActionSheetModal } from '../components/live/UserActionSheetModal';
import { RoomViewersModal } from '../components/live/RoomViewersModal';
import { GiftAnimationOverlay, ActiveGiftEvent } from '../components/live/GiftAnimationOverlay';
import { FastGiftDrawer, FastGiftRecipient, GiftPlaybackMode } from '../components/live/FastGiftDrawer';
import {
  FloatingGiftComboButton,
  FloatingComboSession,
  FLOATING_COMBO_MAX,
  FLOATING_COMBO_WINDOW_MS,
} from '../components/live/FloatingGiftComboButton';
import { TopGiversLeaderboard, SessionGiver } from '../components/live/TopGiversLeaderboard';
import { LuckyDrawModal } from '../components/live/LuckyDrawModal';
import {
  getCurrentLiveHeartCount,
  sendLiveHeart,
  subscribeToLiveHeartCount,
  subscribeToLiveHeartEvents,
} from '../services/liveHeartService';
import { DEFAULT_AVATAR_URL, getHdImageUrl, safeImageSrc } from '../utils/imageHd';
import { audioManager } from '../services/audioManager';
import { hydrateGiftMediaCacheIndex, syncAdminGiftsCache } from '../services/giftMediaCache';
import { resolveGiftWithOfficialCatalog } from '../services/giftAnimationEngine';
import {
  LIVE_PK_DURATION_MS,
  LIVE_PK_DOUBLE_THRESHOLD_COINS,
  LIVE_PK_TRIPLE_THRESHOLD_COINS,
  ActiveCoHostState,
  ActiveLivePkState,
  IncomingCoHostInvite,
  IncomingPkRequest,
  IncomingGuestInvite,
  LiveCoHostSignalType,
  PkMatchContributor,
  getFreeSoloLiveHosts,
  getPkPhaseState,
  persistOwnLiveCoHostState,
  persistOwnLivePkState,
  sanitizeCompactUser,
  sanitizePkContributors,
  sendLiveSignalToStream,
  upsertPkContributor,
} from '../services/liveCoHostPkService';
import {
  CoHostInviteModal,
  GuestInviteModal,
  IncomingCoHostInvitePopup,
  IncomingPkRequestPopup,
  IncomingGuestInvitePopup,
  PkContributorsModal,
  LiveHostExitModal,
} from '../components/live/LiveCoHostPkModals';
import {
  MAX_LIVE_GUEST_SLOTS,
  GUEST_HEARTBEAT_INTERVAL_MS,
  LiveGuestInvite,
  LiveGuestSeat,
  isInviteEffectivelyPending,
  subscribeToLiveGuests,
  subscribeToHostGuestInvites,
  subscribeToMyGuestInvite,
  sendSoloLiveGuestInvite,
  cancelSoloLiveGuestInvite,
  declineOrExpireGuestInvite,
  acceptSoloLiveGuestInvite,
  updateOwnGuestSeatState,
  hostControlLiveGuest,
  respondToSpotlightRequest,
  removeLiveGuestSlot,
  cleanupLiveGuestsOnStreamEnd,
  incrementLiveParticipantGiftCoins,
} from '../services/liveGuestService';
import { useMultiGuestRtc } from '../hooks/useMultiGuestRtc';
import { SoloLiveGuestStage } from '../components/live/SoloLiveGuestStage';
import {
  ViewerIncomingGuestInvitePopup,
  GuestSpotlightRequestPopup,
  HostGuestControlModal,
  HostMultiGuestPanelModal,
} from '../components/live/SoloLiveGuestModals';
import {
  GEMINI_ASSISTANT_AVATAR,
  GEMINI_ASSISTANT_NAME,
  GEMINI_ASSISTANT_USER_ID,
  GEMINI_CHATBOT_ENABLED,
  hasWelcomedInSession,
  isBotMentionMessage,
  markWelcomedInSession,
  requestGeminiChat,
  requestGeminiWelcome,
  stripBotMention,
} from '../services/geminiChatService';

const GIFT_COMBO_WINDOW_MS = 4200;

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  color: string;
}

export const LiveStreamScreen: React.FC = () => {
  const {
    activeStream,
    liveStreams,
    openLiveStream,
    publishLiveStream,
    closeLiveStream,
    coins,
    addCoins,
    sendLiveGift,
    publishedCatalogGifts,
    activeGiftBanner,
    clearActiveGiftBanner,
    currentUser,
    setCurrentScreen,
    startDirectMessage,
    openPublicUserProfile,
    sendNotificationToUser,
    refreshScope,
    liveRefreshTick,
    followingUserIds,
    followerUserIds,
    toggleFollowUser,
  } = useApp();

  const myEffectiveUid = auth.currentUser?.uid || currentUser.id;
  const broadcastSessionKey = `${activeStream?.id || ''}:${
    activeStream?.broadcastSessionId || activeStream?.broadcastStartedAtMs || ''
  }`;

  // Role perspective: Host or Viewer (only actual stream owner can be host)
  const isHostByUser = Boolean(
    activeStream?.host?.id &&
      (activeStream.host.id === currentUser?.id ||
        (auth.currentUser?.uid && activeStream.host.id === auth.currentUser.uid))
  );
  const [activeRole, setActiveRole] = useState<'host' | 'viewer'>(isHostByUser ? 'host' : 'viewer');

  useEffect(() => {
    setActiveRole(isHostByUser ? 'host' : 'viewer');
  }, [activeStream?.id, isHostByUser]);

  // Moderation & Audience state (Moderator limit: 10)
  const [moderatorIds, setModeratorIds] = useState<string[]>(
    activeStream?.moderatorIds || []
  );
  const [kickedUserIds, setKickedUserIds] = useState<string[]>(
    activeStream?.kickedUserIds || []
  );
  const [blockedUserIds, setBlockedUserIds] = useState<string[]>(
    activeStream?.blockedUserIds || []
  );
  const [selectedUserForActionSheet, setSelectedUserForActionSheet] = useState<User | null>(null);
  const [showUserActionSheet, setShowUserActionSheet] = useState(false);
  const [showViewersModal, setShowViewersModal] = useState(false);
  const [giftRecipientUser, setGiftRecipientUser] = useState<User | null>(null);

  // Host broadcast controls & hardware states
  const [isHostMicOn, setIsHostMicOn] = useState(true);
  const [isHostVideoOn, setIsHostVideoOn] = useState(true);
  const isHostMicOnRef = useRef(true);
  isHostMicOnRef.current = isHostMicOn;
  const isHostVideoOnRef = useRef(true);
  isHostVideoOnRef.current = isHostVideoOn;
  const latestPublishedPayloadRef = useRef<LiveStream | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');

  // Viewer subscription & remote broadcast states (Viewer local camera is ALWAYS OFF)
  const [isRemoteVideoOn, setIsRemoteVideoOn] = useState(true);
  const [isRemoteMicOn, setIsRemoteMicOn] = useState(true);
  const [isRemoteAudioMuted, setIsRemoteAudioMuted] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [streamStatus, setStreamStatus] = useState<'connecting' | 'live' | 'error'>('connecting');
  const [streamError, setStreamError] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState(0);

  // Audience & Social interaction state (persistent via Firestore userFollows)
  const isFollowing = Boolean(
    activeStream?.host?.id && followingUserIds.includes(activeStream.host.id)
  );
  const hostFollowsMe = Boolean(
    activeStream?.host?.id && followerUserIds.includes(activeStream.host.id)
  );
  const [viewerCount, setViewerCount] = useState(Math.max(1, activeStream?.viewerCount || 1));
  const [firestoreViewers, setFirestoreViewers] = useState<any[]>([]);
  const [wsViewers, setWsViewers] = useState<RealtimeViewerProfile[]>([]);
  const [remoteMediaStream, setRemoteMediaStream] = useState<MediaStream | null>(null);
  const [localHostMediaStream, setLocalHostMediaStream] = useState<MediaStream | null>(null);
  const [remoteTrackTick, setRemoteTrackTick] = useState(0);
  // Multi-Guest (Host + up to 8 Video Guests) core states
  const [liveGuests, setLiveGuests] = useState<LiveGuestSeat[]>([]);
  const liveGuestsRef = useRef<LiveGuestSeat[]>([]);
  liveGuestsRef.current = liveGuests;
  const [hostGuestInvites, setHostGuestInvites] = useState<LiveGuestInvite[]>([]);
  const [myIncomingGuestInvite, setMyIncomingGuestInvite] = useState<LiveGuestInvite | null>(null);
  const [wsIncomingGuestInvite, setWsIncomingGuestInvite] = useState<LiveGuestInvite | null>(null);
  const [hostGiftCoinsReceived, setHostGiftCoinsReceived] = useState<number>(0);
  const [showMultiGuestPanel, setShowMultiGuestPanel] = useState(false);
  const [targetInviteSlotIndex, setTargetInviteSlotIndex] = useState<number | null>(null);
  const [selectedGuestForHostControl, setSelectedGuestForHostControl] = useState<LiveGuestSeat | null>(null);
  const [guestControlBusyAction, setGuestControlBusyAction] = useState<string | null>(null);
  const [acceptingGuestInvite, setAcceptingGuestInvite] = useState(false);
  const [guestInviteAcceptError, setGuestInviteAcceptError] = useState<string | null>(null);
  const [respondingSpotlight, setRespondingSpotlight] = useState(false);
  const [myLocalGuestStream, setMyLocalGuestStream] = useState<MediaStream | null>(null);
  const [myLocalGuestFacing, setMyLocalGuestFacing] = useState<'user' | 'environment'>('user');
  const [myLocalGuestMicOn, setMyLocalGuestMicOn] = useState(true);
  const [myLocalGuestVideoOn, setMyLocalGuestVideoOn] = useState(true);
  const [selectedGiftRecipientIds, setSelectedGiftRecipientIds] = useState<string[]>([]);
  const [showOfficialWelcome, setShowOfficialWelcome] = useState<boolean>(true);
  const [editingLiveComment, setEditingLiveComment] = useState<{ id: string; text: string } | null>(null);
  const [showClearChatOverlay, setShowClearChatOverlay] = useState<boolean>(false);
  const clearChatOverlayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastDoubleTapClearAtRef = useRef<number>(0);
  const [durationSecs, setDurationSecs] = useState(0);
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [rawHeartCount, setRawHeartCount] = useState(0);
  const [heartCountBaseline, setHeartCountBaseline] = useState<number>(() =>
    Math.max(0, Number(activeStream?.heartCountBaseline || 0))
  );
  const totalHeartCount = Math.max(0, rawHeartCount - heartCountBaseline);
  const [comments, setComments] = useState<
    Array<{
      id: string;
      senderId?: string;
      user: string;
      avatar?: string;
      text: string;
      vipLevel?: number;
      level?: number;
      isGiftHighlight?: boolean;
      isEntryNotice?: boolean;
      isAiBot?: boolean;
      isEdited?: boolean;
      createdAtMs?: number;
    }>
  >([]);
  const [inputComment, setInputComment] = useState('');
  const [askAiMode, setAskAiMode] = useState(false);
  const [aiBotReplying, setAiBotReplying] = useState(false);
  const seenLiveViewerIdsRef = useRef<Set<string>>(new Set());
  const liveViewersSeededRef = useRef<boolean>(false);
  const lastLiveRemoteWelcomeAtRef = useRef<number>(0);
  const ignoredHistoricalMsgIdsRef = useRef<Set<string>>(new Set());
  const latestRemoteMsgIdsRef = useRef<Set<string>>(new Set());
  const acceptedLiveMsgIdsRef = useRef<Set<string>>(new Set());
  const [showGiftDrawer, setShowGiftDrawer] = useState(false);
  const [floatingLiveCombo, setFloatingLiveCombo] = useState<
    (FloatingComboSession & {
      quantity: number;
      targets: Array<{ id: string; displayName: string; streamId: string }>;
    }) | null
  >(null);
  const [showLuckyDrawModal, setShowLuckyDrawModal] = useState(false);
  const [selectedGift, setSelectedGift] = useState<Gift | null>(() => publishedCatalogGifts[0] || null);
  const publishedCatalogGiftsRef = useRef<Gift[]>(publishedCatalogGifts);
  // Keep the selected gift synchronized when Admin adds, edits, pauses, or removes gifts live.
  useEffect(() => {
    publishedCatalogGiftsRef.current = publishedCatalogGifts;
    if (!publishedCatalogGifts.length) {
      setSelectedGift(null);
      return;
    }
    setSelectedGift((current) =>
      (current && publishedCatalogGifts.find((gift) => gift.id === current.id)) ||
      publishedCatalogGifts[0]
    );
  }, [publishedCatalogGifts]);

  // Strictly enforce one-by-one sequential gift playback in Live, PK & Multi-Guest
  // so simultaneous gifts never overlap on screen while scores/coins still credit immediately.
  const giftPlaybackMode: GiftPlaybackMode = 'sequential';
  const getMaxConcurrentLiveGifts = useCallback(() => 1, []);
  const [activeGiftAnimations, setActiveGiftAnimations] = useState<ActiveGiftEvent[]>([]);
  const giftQueueRef = useRef<ActiveGiftEvent[]>([]);
  const seenLiveGiftEventIdsRef = useRef<Set<string>>(new Set());
  const liveMessagesHydratedRef = useRef<boolean>(false);
  const liveGiftStartedAtRef = useRef<Map<string, number>>(new Map());
  const liveGiftHeartbeatsRef = useRef<Map<string, number>>(new Map());
  const liveGiftDurationMapRef = useRef<Map<string, number>>(new Map());
  const [giftQuantityMultiplier, setGiftQuantityMultiplier] = useState<number>(1);
  const streamJoinedAtRef = useRef<number>(Date.now());
  const seenGiftBannerIdsRef = useRef<Set<string>>(new Set());
  const comboTrackingRef = useRef<{
    giftId: string;
    count: number;
    totalCoins: number;
    startedAt: number;
    lastTapAt: number;
  } | null>(null);

  const enqueueLiveGiftAnimation = useCallback(
    (incoming: ActiveGiftEvent) => {
      // Proactively ensure media is in persistent Device Cache + RAM Blob URL for 0ms playback
      void import('../services/giftMediaCache').then(({ downloadGiftToLocalCache }) => {
        void downloadGiftToLocalCache(incoming.gift);
      });

      setActiveGiftAnimations((current) => {
        if (current.some((item) => item.id === incoming.id)) return current;
        const maxConcurrent = getMaxConcurrentLiveGifts();
        const now = Date.now();
        if (current.length < maxConcurrent) {
          liveGiftStartedAtRef.current.set(incoming.id, now);
          liveGiftHeartbeatsRef.current.set(incoming.id, now);
          return [...current, incoming];
        }
        // Strictly queue behind the currently playing gift (FIFO up to 200 simultaneous gifts)
        if (!giftQueueRef.current.some((item) => item.id === incoming.id)) {
          giftQueueRef.current = [...giftQueueRef.current, incoming].slice(0, 200);
        }
        return current;
      });
    },
    [getMaxConcurrentLiveGifts]
  );

  const handleGiftOverlayComplete = useCallback((completedEventId?: string) => {
    setActiveGiftAnimations((current) => {
      const targetId = completedEventId || current[0]?.id;
      if (!targetId) return current;
      liveGiftStartedAtRef.current.delete(targetId);
      liveGiftHeartbeatsRef.current.delete(targetId);
      liveGiftDurationMapRef.current.delete(targetId);
      const remaining = current.filter((item) => item.id !== targetId);
      const maxConcurrent = getMaxConcurrentLiveGifts();
      while (remaining.length < maxConcurrent && giftQueueRef.current.length > 0) {
        const nextQueued = giftQueueRef.current.shift();
        if (nextQueued && !remaining.some((item) => item.id === nextQueued.id)) {
          const now = Date.now();
          liveGiftStartedAtRef.current.set(nextQueued.id, now);
          liveGiftHeartbeatsRef.current.set(nextQueued.id, now);
          remaining.push(nextQueued);
        }
      }
      // Pre-warm the next gift waiting behind the newly active one
      const upcoming = giftQueueRef.current[0];
      if (upcoming) {
        void import('../services/giftMediaCache').then(({ downloadGiftToLocalCache }) => {
          void downloadGiftToLocalCache(upcoming.gift);
        });
      }
      return remaining;
    });
  }, [getMaxConcurrentLiveGifts]);

  const handleLiveGiftDurationDetected = useCallback((eventId: string, durationMs: number) => {
    if (Number.isFinite(durationMs) && durationMs > 0) {
      liveGiftDurationMapRef.current.set(eventId, durationMs);
    }
    liveGiftHeartbeatsRef.current.set(eventId, Date.now());
  }, []);

  const handleLiveGiftPlaybackProgress = useCallback(
    (eventId: string, _currentTimeMs: number, durationMs: number) => {
      if (Number.isFinite(durationMs) && durationMs > 0) {
        liveGiftDurationMapRef.current.set(eventId, durationMs);
      }
      liveGiftHeartbeatsRef.current.set(eventId, Date.now());
    },
    []
  );

  // Hydrate persistent device gift cache & auto-download any uncached (especially large) gifts once on Live open
  const syncedLiveGiftIdsRef = useRef<string>('');
  useEffect(() => {
    if (!activeStream?.id) return;
    let cancelled = false;
    void hydrateGiftMediaCacheIndex().then(() => {
      if (cancelled || !publishedCatalogGifts.length) return;
      const key = publishedCatalogGifts.map((g) => g.id).join('|');
      if (syncedLiveGiftIdsRef.current === key) return;
      syncedLiveGiftIdsRef.current = key;
      void syncAdminGiftsCache(publishedCatalogGifts);
    });
    return () => {
      cancelled = true;
    };
  }, [activeStream?.id, publishedCatalogGifts]);

  // Top Givers Leaderboard State for Current Broadcast Session
  const [sessionGivers, setSessionGivers] = useState<SessionGiver[]>([]);

  const isAndroidNative = useMemo(
    () => Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android',
    []
  );

  // Host real-time GPU Beauty Engine & manual Camera Zoom (ALWAYS defaults to 100% Normal straight camera)
  const [beautyConfig, setBeautyConfig] = useState<LiveBeautyConfig>(() => ({
    ...DEFAULT_LIVE_BEAUTY_CONFIG,
  }));
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);
  const [filterDrawerInitialTab, setFilterDrawerInitialTab] = useState<'beauty' | 'zoom'>('beauty');
  const [isComparingOriginal, setIsComparingOriginal] = useState(false);
  const [beautyMediaStream, setBeautyMediaStream] = useState<MediaStream | null>(null);
  const [hostRawCameraTick, setHostRawCameraTick] = useState(0);
  const [hostVideoReady, setHostVideoReady] = useState(false);
  const [remoteVideoReady, setRemoteVideoReady] = useState(false);
  const [partnerVideoReady, setPartnerVideoReady] = useState(false);
  const beautyPipelineRef = useRef<LiveBeautyPipeline | null>(null);
  const beautyPublishedTrackIdRef = useRef<string | null>(null);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Surface Agora SDK autoplay blocks immediately (especially on Host A when Host B or Guest joins without a fresh Host tap)
  useEffect(() => {
    const onAgoraAutoplayBlocked = () => {
      setAutoplayBlocked(true);
    };
    window.addEventListener('alphamate-audio-autoplay-blocked', onAgoraAutoplayBlocked);
    return () => {
      window.removeEventListener('alphamate-audio-autoplay-blocked', onAgoraAutoplayBlocked);
    };
  }, []);

  const isHost = Boolean(isHostByUser && activeRole === 'host');
  const isModerator = Boolean(
    !isHost &&
      activeStream?.id &&
      (moderatorIds.includes(myEffectiveUid) || moderatorIds.includes(currentUser.id))
  );
  const canModerate = isHost || isModerator;

  // Hide Clear Comment History bar immediately if user loses Host/Moderator permission
  useEffect(() => {
    if (!canModerate && showClearChatOverlay) {
      setShowClearChatOverlay(false);
      if (clearChatOverlayTimerRef.current) {
        clearTimeout(clearChatOverlayTimerRef.current);
        clearChatOverlayTimerRef.current = null;
      }
    }
  }, [canModerate, showClearChatOverlay]);

  // Check if current user is blocked or kicked
  useEffect(() => {
    if (!activeStream || isHost) return;
    if (blockedUserIds.includes(myEffectiveUid) || blockedUserIds.includes(currentUser.id)) {
      showToast('You are blocked from this live stream by the host! ⛔');
      closeLiveStream();
    } else if (kickedUserIds.includes(myEffectiveUid) || kickedUserIds.includes(currentUser.id)) {
      showToast('You were kicked from this live session! 🚫');
      closeLiveStream();
    }
  }, [activeStream?.id, blockedUserIds, kickedUserIds, currentUser.id, myEffectiveUid, isHost]);

  // Remote Viewer: Instant detection when Host leaves or closes broadcast (5s auto-close)
  const [isBroadcastEnded, setIsBroadcastEnded] = useState(false);
  const [endCountdown, setEndCountdown] = useState(5);

  useEffect(() => {
    if (!activeStream?.id || isHost) return;

    let firestoreDocSeen = false;
    let pendingEndTimer: ReturnType<typeof setTimeout> | null = null;

    const cancelPendingEnd = () => {
      if (pendingEndTimer) {
        clearTimeout(pendingEndTimer);
        pendingEndTimer = null;
      }
      setIsBroadcastEnded(false);
      setEndCountdown(5);
    };

    const scheduleConfirmedEnd = (delayMs: number) => {
      if (pendingEndTimer) return;
      pendingEndTimer = setTimeout(() => {
        pendingEndTimer = null;
        setIsBroadcastEnded(true);
      }, delayMs);
    };

    const unsubDoc = onSnapshot(
      doc(db, 'liveStreams', activeStream.id),
      (snapshot) => {
        if (snapshot.exists()) {
          firestoreDocSeen = true;
          const data = snapshot.data() as any;
          if (data?.isActive === false) {
            scheduleConfirmedEnd(400);
          } else if (data?.isHostPresent === false) {
            // Only end if host explicitly left (autoCloseAtMs set) — wait briefly so transient reconnects cancel cleanly
            const hasExplicitClose = typeof data?.autoCloseAtMs === 'number' && data.autoCloseAtMs > 0;
            if (hasExplicitClose) {
              scheduleConfirmedEnd(2000);
            }
          } else if (data?.isActive === true && data?.isHostPresent !== false) {
            cancelPendingEnd();
          }
        } else if (firestoreDocSeen && !snapshot.metadata.fromCache) {
          // Only mark ended if doc previously existed in Firestore and was confirmed deleted on server
          scheduleConfirmedEnd(1200);
        }
      },
      () => {
        // Ignore transient offline listener errors — never kick viewers on brief network drops
      }
    );

    const unsubWsDiscovery = realtimeSocket.onDiscoveryUpdate((ev) => {
      if (ev.type === 'live:remove' && ev.streamId === activeStream.id) {
        scheduleConfirmedEnd(2500);
      } else if (ev.type === 'live:upsert' && ev.stream?.id === activeStream.id) {
        if (ev.stream.isActive === false) {
          scheduleConfirmedEnd(500);
        } else if (ev.stream.isHostPresent === false && typeof ev.stream.autoCloseAtMs === 'number' && ev.stream.autoCloseAtMs > 0) {
          scheduleConfirmedEnd(2000);
        } else if (ev.stream.isHostPresent !== false && ev.stream.isActive !== false) {
          cancelPendingEnd();
        }
      }
    });

    return () => {
      if (pendingEndTimer) {
        clearTimeout(pendingEndTimer);
        pendingEndTimer = null;
      }
      unsubDoc();
      unsubWsDiscovery();
    };
  }, [activeStream?.id, isHost]);

  useEffect(() => {
    if (!isBroadcastEnded) return;
    if (endCountdown <= 0) {
      closeLiveStream();
      return;
    }
    const timer = setTimeout(() => {
      setEndCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [isBroadcastEnded, endCountdown, closeLiveStream]);

  // Moderation Action Handlers (persisted to Firestore for real-time enforcement)
  const handleToggleModerator = (targetUserId: string) => {
    if (!isHost || !activeStream) {
      showToast('Only the stream Host can assign moderators! 👑');
      return;
    }
    if (moderatorIds.includes(targetUserId)) {
      const next = moderatorIds.filter((id) => id !== targetUserId);
      setModeratorIds(next);
      updateLiveStreamFields(activeStream.id, { moderatorIds: next }).catch(() => {});
      showToast('Removed as Moderator 🛡️');
    } else {
      if (moderatorIds.length >= 10) {
        showToast('Maximum 10 moderators limit reached! ⚠️');
        return;
      }
      const next = [...moderatorIds, targetUserId];
      setModeratorIds(next);
      updateLiveStreamFields(activeStream.id, { moderatorIds: next }).catch(() => {});
      showToast('Assigned as Live Stream Moderator! 🛡️ (Permanent until removed)');
    }
  };

  const handleKickUser = (targetUserId: string, targetDisplayName: string) => {
    if (!canModerate || !activeStream) return;
    if (targetUserId === activeStream.host.id || targetDisplayName === activeStream.host.displayName) {
      showToast('Cannot kick the stream Host! 👑');
      return;
    }
    const nextKicked = Array.from(new Set([...kickedUserIds, targetUserId]));
    setKickedUserIds(nextKicked);
    updateLiveStreamFields(activeStream.id, { kickedUserIds: nextKicked }).catch(() => {});
    // Also remove from Multi-Guest Video Stage if seated
    const seatedToKick = liveGuestsRef.current.find((g) => g.userId === targetUserId);
    if (seatedToKick) {
      void removeLiveGuestSlot(activeStream.id, seatedToKick.slotIndex);
    }
    showToast(`Kicked ${targetDisplayName} from this live session! 🚫`);
    setComments((prev) => [
      ...prev,
      {
        id: `sys_kick_${Date.now()}`,
        user: 'System',
        text: `🛡️ ${targetDisplayName} was kicked from the stream by ${isHost ? 'Host' : 'Moderator'}.`,
      },
    ]);
  };

  const handleBlockUser = (targetUserId: string, targetDisplayName: string) => {
    if (!canModerate || !activeStream) return;
    if (targetUserId === activeStream.host.id || targetDisplayName === activeStream.host.displayName) {
      showToast('Cannot block the stream Host! 👑');
      return;
    }
    const nextBlocked = Array.from(new Set([...blockedUserIds, targetUserId]));
    const nextKicked = Array.from(new Set([...kickedUserIds, targetUserId]));
    setBlockedUserIds(nextBlocked);
    setKickedUserIds(nextKicked);
    updateLiveStreamFields(activeStream.id, {
      blockedUserIds: nextBlocked,
      kickedUserIds: nextKicked,
    }).catch(() => {});
    // Also remove from Multi-Guest Video Stage if seated
    const seatedToBlock = liveGuestsRef.current.find((g) => g.userId === targetUserId);
    if (seatedToBlock) {
      void removeLiveGuestSlot(activeStream.id, seatedToBlock.slotIndex);
    }
    showToast(`Permanently blocked ${targetDisplayName}! ⛔`);
    setComments((prev) => [
      ...prev,
      {
        id: `sys_block_${Date.now()}`,
        user: 'System',
        text: `⛔ ${targetDisplayName} was permanently blocked by host.`,
      },
    ]);
  };

  const handleClearChat = async () => {
    if (!canModerate || !activeStream?.id) return;
    const byRole = isHost ? 'Host' : 'Moderator';
    setShowClearChatOverlay(false);
    if (clearChatOverlayTimerRef.current) {
      clearTimeout(clearChatOverlayTimerRef.current);
      clearChatOverlayTimerRef.current = null;
    }
    // Suppress all currently loaded remote doc IDs immediately so cleared messages never flicker back
    latestRemoteMsgIdsRef.current.forEach((id) => ignoredHistoricalMsgIdsRef.current.add(id));
    setComments((prev) => {
      prev.forEach((c) => {
        if (c.id) ignoredHistoricalMsgIdsRef.current.add(c.id);
      });
      return [];
    });
    realtimeSocket.sendRoomSignal('live', activeStream.id, {
      type: 'chat_cleared',
      byRole,
    });
    await clearLiveStreamMessages(activeStream.id, false);
    showToast(`Comment history cleared by ${byRole}! 🧹`);
  };

  const handleStartEditOwnComment = (msg: { id: string; text: string }) => {
    setReplyingToLiveComment(null);
    setEditingLiveComment({ id: msg.id, text: msg.text });
    setInputComment(msg.text);
    setShowLiveEmojiPicker(false);
    setTimeout(() => liveCommentInputRef.current?.focus(), 30);
  };

  const handleDeleteOwnComment = async (messageId: string) => {
    if (!activeStream?.id || !messageId) return;
    if (editingLiveComment?.id === messageId) {
      setEditingLiveComment(null);
      setInputComment('');
    }
    setComments((prev) => prev.filter((c) => c.id !== messageId));
    const ok = await deleteLiveStreamMessage(activeStream.id, messageId);
    if (ok) {
      showToast('Comment deleted.');
    }
  };

  const handleToggleFollowUser = async (targetUser: User) => {
    if (!targetUser?.id || targetUser.id === currentUser.id) return;
    const isNowFollowing = await toggleFollowUser(targetUser);
    const isMutual = isNowFollowing && followerUserIds.includes(targetUser.id);
    showToast(
      isMutual
        ? `You and ${targetUser.displayName} are now Friends! 🤝`
        : isNowFollowing
        ? `Following ${targetUser.displayName}! 💜`
        : `Unfollowed ${targetUser.displayName}`
    );
  };

  const handleCommentClick = (comment: {
    id: string;
    senderId?: string;
    user: string;
    avatar?: string;
    text: string;
    vipLevel?: number;
    level?: number;
    isAiBot?: boolean;
  }) => {
    if (comment.isAiBot || comment.senderId === GEMINI_ASSISTANT_USER_ID) return;
    const isTargetHost =
      Boolean(activeStream) &&
      ((comment.senderId && comment.senderId === activeStream?.host?.id) ||
        comment.user === activeStream?.host?.displayName);
    const matchedViewer = realViewersList.find(
      (v) => (comment.senderId && v.id === comment.senderId) || v.displayName === comment.user
    );

    const targetUser: User =
      isTargetHost && activeStream
        ? activeStream.host
        : matchedViewer
        ? {
            ...matchedViewer,
            avatar: safeImageSrc(matchedViewer.avatar || comment.avatar, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL,
            level: Number(comment.level ?? matchedViewer.level ?? 0),
            vipTier: Number(comment.vipLevel ?? matchedViewer.vipTier ?? 0),
          }
        : {
            id: comment.senderId || `user_${comment.user.replace(/[^a-zA-Z0-9]/g, '_')}`,
            uniqueId: comment.senderId || `user_${comment.user.replace(/[^a-zA-Z0-9]/g, '_')}`,
            username: comment.user.replace(/[^a-zA-Z0-9]/g, '').toLowerCase() || 'user',
            displayName: comment.user,
            avatar:
              comment.avatar ||
              'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
            bio: 'Alpha Mate Member',
            followersCount: 0,
            followingCount: 0,
            likesCount: 0,
            level: Number(comment.level ?? 0),
            xp: 0,
            nextLevelXp: 50000,
            vipTier: Number(comment.vipLevel ?? 0),
            coins: 0,
            diamonds: 0,
            isVerified: false,
            isHost: false,
          };

    setSelectedUserForActionSheet(targetUser);
    setShowUserActionSheet(true);
  };

  const isBeautyOrZoomActive = isBeautyConfigActive(beautyConfig);

  const commentsEndRef = useRef<HTMLDivElement>(null);
  const liveCommentInputRef = useRef<HTMLInputElement>(null);
  const [showLiveEmojiPicker, setShowLiveEmojiPicker] = useState(false);
  const [replyingToLiveComment, setReplyingToLiveComment] = useState<{ user: string; text: string } | null>(null);
  const hostVideoRef = useRef<HTMLVideoElement>(null);
  const localHostStreamRef = useRef<MediaStream | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const remoteAudioRef = useRef<HTMLAudioElement>(null);
  const remoteStreamRef = useRef<MediaStream | null>(null);
  const subscribedSfuKeyRef = useRef<string | null>(null);
  const liveRootRef = useRef<HTMLDivElement>(null);
  const pkStageBoundaryRef = useRef<HTMLDivElement>(null);
  const pkVideoFrameRef = useRef<HTMLDivElement>(null);
  const guestStageBoundaryRef = useRef<HTMLDivElement>(null);
  const [pkLowerTopPx, setPkLowerTopPx] = useState<number>(0);
  const [guestLowerTopPx, setGuestLowerTopPx] = useState<number>(0);
  const [giftBannerTopPx, setGiftBannerTopPx] = useState<number>(0);
  const [showHostToolsMenu, setShowHostToolsMenu] = useState<boolean>(false);
  const lastHandledRefreshTickRef = useRef<number>(liveRefreshTick);
  const lastTapRef = useRef<number>(0);
  const lastHeartSentAtRef = useRef<number>(0);

  // =========================================================================
  // LIVE STREAM SYNCHRONIZED MUSIC SYSTEM (Host DJ + Guests + Viewers)
  // =========================================================================
  const [showLiveMusicModal, setShowLiveMusicModal] = useState(false);
  const [isLiveMusicPlaying, setIsLiveMusicPlaying] = useState(false);
  const [activeLiveMusicTrack, setActiveLiveMusicTrack] = useState<PartyMusicTrack | null>(null);
  const [liveMusicStartedAtMs, setLiveMusicStartedAtMs] = useState<number>(0);
  const [liveMusicPositionSec, setLiveMusicPositionSec] = useState<number>(0);
  const [liveMusicQueue, setLiveMusicQueue] = useState<PartyMusicTrack[]>([]);
  const [liveMusicLoop, setLiveMusicLoop] = useState<boolean>(false);
  const [liveMusicUpdatedBy, setLiveMusicUpdatedBy] = useState<string>('');
  const [liveSongRequests, setLiveSongRequests] = useState<PartyMusicRequest[]>([]);
  const [liveMusicAutoplayBlocked, setLiveMusicAutoplayBlocked] = useState<boolean>(false);
  const lastLiveMusicSignalAtRef = useRef<number>(0);
  const liveLocalMusicBlobUrlsRef = useRef<Map<string, string>>(new Map());
  const liveMusicHistoryRef = useRef<PartyMusicTrack[]>([]);
  const isLiveSpeakerOn = activeRole === 'host' ? true : !isRemoteAudioMuted;

  const applyIncomingLiveMusicSnapshot = useCallback((raw: Record<string, any> | null | undefined) => {
    if (!raw || typeof raw !== 'object') return;
    const hasAnyMusicField =
      'isMusicPlaying' in raw ||
      'musicTrack' in raw ||
      'musicStartedAtMs' in raw ||
      'musicQueue' in raw ||
      'musicLoop' in raw;
    if (!hasAnyMusicField) return;
    const incomingTrack: PartyMusicTrack | null =
      raw.musicTrack && raw.musicTrack.id ? (raw.musicTrack as PartyMusicTrack) : null;
    const incomingStartedAt = Number(raw.musicStartedAtMs || raw.sentAtMs || 0);
    if (incomingStartedAt >= lastLiveMusicSignalAtRef.current - 1500 || !incomingStartedAt) {
      if (incomingStartedAt > lastLiveMusicSignalAtRef.current) {
        lastLiveMusicSignalAtRef.current = incomingStartedAt;
      }
      setActiveLiveMusicTrack((prev) => {
        if (!incomingTrack) return null;
        if (incomingTrack.source === 'local') {
          const cachedBlobUrl =
            liveLocalMusicBlobUrlsRef.current.get(incomingTrack.id) ||
            (prev && prev.id === incomingTrack.id ? prev.streamUrl : '');
          if (cachedBlobUrl) {
            return { ...incomingTrack, streamUrl: cachedBlobUrl };
          }
        }
        return incomingTrack;
      });
      setIsLiveMusicPlaying(Boolean(raw.isMusicPlaying && incomingTrack));
      setLiveMusicStartedAtMs(incomingStartedAt);
      setLiveMusicPositionSec(Math.max(0, Number(raw.musicPositionSec) || 0));
      setLiveMusicQueue(Array.isArray(raw.musicQueue) ? raw.musicQueue.slice(0, 15) : []);
      setLiveMusicLoop(Boolean(raw.musicLoop));
      setLiveMusicUpdatedBy(String(raw.musicUpdatedBy || ''));
    }
  }, []);

  // Hydrate initial Live Music state from activeStream on open/switch
  useEffect(() => {
    if (!activeStream?.id) {
      setIsLiveMusicPlaying(false);
      setActiveLiveMusicTrack(null);
      setLiveMusicStartedAtMs(0);
      setLiveMusicPositionSec(0);
      setLiveMusicQueue([]);
      setLiveMusicLoop(false);
      setLiveMusicUpdatedBy('');
      setLiveSongRequests([]);
      lastLiveMusicSignalAtRef.current = 0;
      partyMusicPlayer.stopAll();
      return;
    }
    applyIncomingLiveMusicSnapshot(activeStream as unknown as Record<string, any>);
  }, [
    activeStream?.id,
    activeStream?.isMusicPlaying,
    activeStream?.musicTrack,
    activeStream?.musicStartedAtMs,
    activeStream?.musicPositionSec,
    activeStream?.musicQueue,
    activeStream?.musicLoop,
    activeStream?.musicUpdatedBy,
    applyIncomingLiveMusicSnapshot,
  ]);

  // Keep synchronized voice-safe background music engine aligned for Host, Guests, and Viewers
  useEffect(() => {
    if (!activeStream?.id || isBroadcastEnded) {
      partyMusicPlayer.stopAll();
      return;
    }
    partyMusicPlayer.syncToRoomState({
      roomId: `live_${activeStream.id}`,
      isPlaying: Boolean(isLiveMusicPlaying && activeLiveMusicTrack),
      track: activeLiveMusicTrack,
      startedAtMs: liveMusicStartedAtMs,
      positionSec: liveMusicPositionSec,
      loop: liveMusicLoop,
      speakerOn: isLiveSpeakerOn,
    });
  }, [
    activeStream?.id,
    isBroadcastEnded,
    isLiveMusicPlaying,
    activeLiveMusicTrack,
    liveMusicStartedAtMs,
    liveMusicPositionSec,
    liveMusicLoop,
    isLiveSpeakerOn,
  ]);

  // Subscribe to music autoplay lock status and stop playback cleanly on unmount
  useEffect(() => {
    const unsub = partyMusicPlayer.subscribe((snap) => {
      setLiveMusicAutoplayBlocked(Boolean(snap.isAutoplayBlocked));
    });
    return () => {
      unsub();
      partyMusicPlayer.stopAll();
    };
  }, []);

  const broadcastLiveMusicState = useCallback(
    (next: {
      isPlaying: boolean;
      track: PartyMusicTrack | null;
      startedAtMs: number;
      positionSec: number;
      queue: PartyMusicTrack[];
      loop: boolean;
      updatedBy?: string;
    }) => {
      if (!activeStream?.id) return;
      if (next.track?.source === 'local' && next.track.streamUrl?.startsWith('blob:')) {
        liveLocalMusicBlobUrlsRef.current.set(next.track.id, next.track.streamUrl);
      }
      const cleanTrack = sanitizePartyMusicTrackForFirestore(next.track);
      const localPlayableTrack: PartyMusicTrack | null =
        cleanTrack && next.track?.source === 'local'
          ? {
              ...cleanTrack,
              streamUrl:
                next.track.streamUrl ||
                liveLocalMusicBlobUrlsRef.current.get(cleanTrack.id) ||
                '',
            }
          : cleanTrack;
      const cleanQueue = next.queue
        .slice(0, 15)
        .map((t) => {
          if (t.source === 'local' && t.streamUrl?.startsWith('blob:')) {
            liveLocalMusicBlobUrlsRef.current.set(t.id, t.streamUrl);
          }
          return sanitizePartyMusicTrackForFirestore(t);
        })
        .filter((t): t is PartyMusicTrack => Boolean(t));
      const djName = (next.updatedBy || currentUser.displayName || 'Host').slice(0, 64);

      lastLiveMusicSignalAtRef.current = Date.now();
      setActiveLiveMusicTrack(localPlayableTrack);
      setIsLiveMusicPlaying(Boolean(next.isPlaying && localPlayableTrack));
      setLiveMusicStartedAtMs(next.startedAtMs);
      setLiveMusicPositionSec(next.positionSec);
      setLiveMusicQueue(cleanQueue);
      setLiveMusicLoop(next.loop);
      setLiveMusicUpdatedBy(djName);

      // 1. Instant <150ms WebSocket broadcast to all currently connected viewers & guests
      realtimeSocket.sendRoomSignal('live', activeStream.id, {
        type: 'live_music_sync',
        isPlaying: Boolean(next.isPlaying && cleanTrack),
        track: cleanTrack,
        startedAtMs: next.startedAtMs,
        positionSec: next.positionSec,
        queue: cleanQueue,
        loop: next.loop,
        updatedBy: djName,
        sentAtMs: Date.now(),
      });

      // 2. Durable Firestore sync so late-joining viewers hear the exact synced beat
      updateLiveStreamFields(activeStream.id, {
        isMusicPlaying: Boolean(next.isPlaying && cleanTrack),
        musicTrack: cleanTrack,
        musicStartedAtMs: next.startedAtMs,
        musicPositionSec: next.positionSec,
        musicQueue: cleanQueue,
        musicLoop: next.loop,
        musicUpdatedBy: djName,
        nowPlaying: next.isPlaying && cleanTrack ? `${cleanTrack.title} — ${cleanTrack.artist}` : '',
      }).catch(() => {});
    },
    [activeStream?.id, currentUser.displayName]
  );

  const handlePlayLiveTrack = useCallback(
    async (track: PartyMusicTrack) => {
      if (!canModerate || !activeStream?.id) {
        showToast('Only Host & Moderators can play live music directly — tap Request! 🎵');
        return;
      }
      if (activeLiveMusicTrack && activeLiveMusicTrack.id !== track.id) {
        liveMusicHistoryRef.current = [...liveMusicHistoryRef.current.slice(-19), activeLiveMusicTrack];
      }
      partyMusicPlayer.unlock();
      let playableTrack = track;
      if (track.source === 'local' && (!track.streamUrl || track.streamUrl.startsWith('blob:'))) {
        showToast(`⏳ Sharing "${track.title}" to live viewers…`);
        playableTrack = await uploadLocalPartyMusicTrack(track);
      }
      broadcastLiveMusicState({
        isPlaying: true,
        track: playableTrack,
        startedAtMs: Date.now(),
        positionSec: 0,
        queue: liveMusicQueue,
        loop: liveMusicLoop,
        updatedBy: playableTrack.requestedBy
          ? `${currentUser.displayName} (for ${playableTrack.requestedBy})`
          : currentUser.displayName,
      });
      showToast(`🎶 Playing live for everyone: ${playableTrack.title}`);
    },
    [
      canModerate,
      activeStream?.id,
      activeLiveMusicTrack,
      broadcastLiveMusicState,
      liveMusicQueue,
      liveMusicLoop,
      currentUser.displayName,
    ]
  );

  const handleToggleLiveMusic = useCallback(() => {
    if (!canModerate || !activeStream?.id || !activeLiveMusicTrack) {
      setShowLiveMusicModal(true);
      return;
    }
    partyMusicPlayer.unlock();
    const nextPlaying = !isLiveMusicPlaying;
    const currentPos = nextPlaying
      ? liveMusicPositionSec
      : Math.max(0, partyMusicPlayer.getCurrentPositionSec());
    broadcastLiveMusicState({
      isPlaying: nextPlaying,
      track: activeLiveMusicTrack,
      startedAtMs: Date.now(),
      positionSec: currentPos,
      queue: liveMusicQueue,
      loop: liveMusicLoop,
      updatedBy: currentUser.displayName,
    });
  }, [
    canModerate,
    activeStream?.id,
    activeLiveMusicTrack,
    isLiveMusicPlaying,
    liveMusicPositionSec,
    liveMusicQueue,
    liveMusicLoop,
    currentUser.displayName,
    broadcastLiveMusicState,
  ]);

  const handleStopLiveMusic = useCallback(() => {
    if (!canModerate || !activeStream?.id) return;
    broadcastLiveMusicState({
      isPlaying: false,
      track: null,
      startedAtMs: Date.now(),
      positionSec: 0,
      queue: liveMusicQueue,
      loop: liveMusicLoop,
      updatedBy: currentUser.displayName,
    });
    showToast('Live music stopped ⏹️');
  }, [canModerate, activeStream?.id, broadcastLiveMusicState, liveMusicQueue, liveMusicLoop, currentUser.displayName]);

  const handleSkipPrevLiveMusic = useCallback(() => {
    if (!canModerate || !activeStream?.id) return;
    const prevTrack = liveMusicHistoryRef.current.pop();
    if (!prevTrack) {
      if (activeLiveMusicTrack) {
        partyMusicPlayer.unlock();
        broadcastLiveMusicState({
          isPlaying: true,
          track: activeLiveMusicTrack,
          startedAtMs: Date.now(),
          positionSec: 0,
          queue: liveMusicQueue,
          loop: liveMusicLoop,
          updatedBy: currentUser.displayName,
        });
        showToast(`⏮️ Restarted: ${activeLiveMusicTrack.title}`);
      } else {
        showToast('No previous track in history.');
      }
      return;
    }
    const nextQueue = activeLiveMusicTrack
      ? [activeLiveMusicTrack, ...liveMusicQueue].slice(0, 15)
      : liveMusicQueue;
    partyMusicPlayer.unlock();
    broadcastLiveMusicState({
      isPlaying: true,
      track: prevTrack,
      startedAtMs: Date.now(),
      positionSec: 0,
      queue: nextQueue,
      loop: liveMusicLoop,
      updatedBy: currentUser.displayName,
    });
    showToast(`⏮️ Previous: ${prevTrack.title}`);
  }, [
    canModerate,
    activeStream?.id,
    activeLiveMusicTrack,
    liveMusicQueue,
    liveMusicLoop,
    currentUser.displayName,
    broadcastLiveMusicState,
  ]);

  const handleSkipNextLiveMusic = useCallback(async () => {
    if (!canModerate || !activeStream?.id) return;
    if (liveMusicQueue.length === 0) {
      showToast('No songs in Up Next queue.');
      return;
    }
    if (activeLiveMusicTrack) {
      liveMusicHistoryRef.current = [...liveMusicHistoryRef.current.slice(-19), activeLiveMusicTrack];
    }
    const [nextTrack, ...restQueue] = liveMusicQueue;
    let playableNext: PartyMusicTrack =
      nextTrack.source === 'local'
        ? {
            ...nextTrack,
            streamUrl:
              nextTrack.streamUrl || liveLocalMusicBlobUrlsRef.current.get(nextTrack.id) || '',
          }
        : nextTrack;
    if (
      playableNext.source === 'local' &&
      (!playableNext.streamUrl || playableNext.streamUrl.startsWith('blob:'))
    ) {
      playableNext = await uploadLocalPartyMusicTrack(playableNext);
    }
    partyMusicPlayer.unlock();
    broadcastLiveMusicState({
      isPlaying: true,
      track: playableNext,
      startedAtMs: Date.now(),
      positionSec: 0,
      queue: restQueue,
      loop: liveMusicLoop,
      updatedBy: playableNext.requestedBy
        ? `${currentUser.displayName} (for ${playableNext.requestedBy})`
        : currentUser.displayName,
    });
    showToast(`⏭️ Up Next: ${playableNext.title}`);
  }, [
    canModerate,
    activeStream?.id,
    activeLiveMusicTrack,
    liveMusicQueue,
    liveMusicLoop,
    currentUser.displayName,
    broadcastLiveMusicState,
  ]);

  const handleToggleLiveMusicLoop = useCallback(() => {
    if (!canModerate || !activeStream?.id) return;
    const nextLoop = !liveMusicLoop;
    broadcastLiveMusicState({
      isPlaying: isLiveMusicPlaying,
      track: activeLiveMusicTrack,
      startedAtMs: liveMusicStartedAtMs || Date.now(),
      positionSec: isLiveMusicPlaying
        ? partyMusicPlayer.getCurrentPositionSec()
        : liveMusicPositionSec,
      queue: liveMusicQueue,
      loop: nextLoop,
      updatedBy: currentUser.displayName,
    });
    showToast(nextLoop ? '🔁 Track Repeat ON' : '🔁 Track Repeat OFF');
  }, [
    canModerate,
    activeStream?.id,
    liveMusicLoop,
    isLiveMusicPlaying,
    activeLiveMusicTrack,
    liveMusicStartedAtMs,
    liveMusicPositionSec,
    liveMusicQueue,
    currentUser.displayName,
    broadcastLiveMusicState,
  ]);

  const handleAddToLiveMusicQueue = useCallback(
    (track: PartyMusicTrack) => {
      if (!canModerate || !activeStream?.id) return;
      if (liveMusicQueue.length >= 15) {
        showToast('Queue is full (max 15 songs).');
        return;
      }
      broadcastLiveMusicState({
        isPlaying: isLiveMusicPlaying,
        track: activeLiveMusicTrack,
        startedAtMs: liveMusicStartedAtMs || Date.now(),
        positionSec: isLiveMusicPlaying
          ? partyMusicPlayer.getCurrentPositionSec()
          : liveMusicPositionSec,
        queue: [...liveMusicQueue, track],
        loop: liveMusicLoop,
        updatedBy: currentUser.displayName,
      });
      showToast(`➕ Queued: ${track.title}`);
    },
    [
      canModerate,
      activeStream?.id,
      liveMusicQueue,
      isLiveMusicPlaying,
      activeLiveMusicTrack,
      liveMusicStartedAtMs,
      liveMusicPositionSec,
      liveMusicLoop,
      currentUser.displayName,
      broadcastLiveMusicState,
    ]
  );

  const handleRemoveFromLiveMusicQueue = useCallback(
    (_trackId: string, index: number) => {
      if (!canModerate || !activeStream?.id) return;
      broadcastLiveMusicState({
        isPlaying: isLiveMusicPlaying,
        track: activeLiveMusicTrack,
        startedAtMs: liveMusicStartedAtMs || Date.now(),
        positionSec: isLiveMusicPlaying
          ? partyMusicPlayer.getCurrentPositionSec()
          : liveMusicPositionSec,
        queue: liveMusicQueue.filter((_, i) => i !== index),
        loop: liveMusicLoop,
        updatedBy: currentUser.displayName,
      });
    },
    [
      canModerate,
      activeStream?.id,
      liveMusicQueue,
      isLiveMusicPlaying,
      activeLiveMusicTrack,
      liveMusicStartedAtMs,
      liveMusicPositionSec,
      liveMusicLoop,
      currentUser.displayName,
      broadcastLiveMusicState,
    ]
  );

  const handleRequestLiveMusicTrack = useCallback(
    (track: PartyMusicTrack) => {
      if (!activeStream?.id) return;
      const cleanTrack = sanitizePartyMusicTrackForFirestore(track, currentUser.displayName);
      if (!cleanTrack) return;
      const reqId = `lmreq_${myEffectiveUid}_${Date.now()}`;
      realtimeSocket.sendRoomSignal('live', activeStream.id, {
        type: 'live_music_request',
        requestId: reqId,
        track: cleanTrack,
        requesterId: myEffectiveUid,
        requesterName: currentUser.displayName,
        requestedAtMs: Date.now(),
      });
      setLiveSongRequests((prev) => {
        if (prev.some((r) => r.track.id === cleanTrack.id && r.requesterId === myEffectiveUid)) return prev;
        return [
          {
            id: reqId,
            track: cleanTrack,
            requesterId: myEffectiveUid,
            requesterName: currentUser.displayName,
            requestedAtMs: Date.now(),
          },
          ...prev,
        ].slice(0, 12);
      });
      sendLiveStreamMessage(activeStream.id, {
        senderId: myEffectiveUid,
        user: currentUser.displayName,
        avatar: currentUser.avatar,
        text: `🎵 Requested song: "${cleanTrack.title}" — ${cleanTrack.artist}`,
        vipLevel: currentUser.vipTier ?? 0,
        level: currentUser.level ?? 1,
        sentAtMs: Date.now(),
      }).catch(() => {});
      showToast(`🎵 Requested "${cleanTrack.title}" for the Live!`);
    },
    [
      activeStream?.id,
      currentUser.avatar,
      currentUser.displayName,
      currentUser.level,
      currentUser.vipTier,
      myEffectiveUid,
    ]
  );

  const handleDismissLiveMusicRequest = useCallback((requestId: string) => {
    setLiveSongRequests((prev) => prev.filter((r) => r.id !== requestId));
  }, []);

  // Host automatically advances the Live Up Next queue when the current song finishes
  useEffect(() => {
    if (!activeStream?.id || !isHost) return;
    return partyMusicPlayer.onTrackEnded(() => {
      if (liveMusicLoop) return;
      if (liveMusicQueue.length > 0) {
        const [nextTrack, ...restQueue] = liveMusicQueue;
        broadcastLiveMusicState({
          isPlaying: true,
          track: nextTrack,
          startedAtMs: Date.now(),
          positionSec: 0,
          queue: restQueue,
          loop: false,
          updatedBy: nextTrack.requestedBy
            ? `${currentUser.displayName} (for ${nextTrack.requestedBy})`
            : currentUser.displayName,
        });
      } else {
        broadcastLiveMusicState({
          isPlaying: false,
          track: activeLiveMusicTrack,
          startedAtMs: Date.now(),
          positionSec: 0,
          queue: [],
          loop: false,
          updatedBy: currentUser.displayName,
        });
      }
    });
  }, [
    activeStream?.id,
    isHost,
    liveMusicLoop,
    liveMusicQueue,
    activeLiveMusicTrack,
    currentUser.displayName,
    broadcastLiveMusicState,
  ]);

  // =========================================================================
  // 1v1 CO-HOST, GUEST & 5-MINUTE PK BATTLE STATE & REFS
  // =========================================================================
  const [coHostState, setCoHostState] = useState<ActiveCoHostState | null>(null);
  const [partnerMediaStream, setPartnerMediaStream] = useState<MediaStream | null>(null);
  const [partnerTrackTick, setPartnerTrackTick] = useState(0);
  const [partnerIsVideoOn, setPartnerIsVideoOn] = useState(true);
  const [partnerIsMicOn, setPartnerIsMicOn] = useState(true);
  const [pkState, setPkState] = useState<ActiveLivePkState | null>(null);
  const [pkRemainingSec, setPkRemainingSec] = useState(0);
  const [pkClockNowMs, setPkClockNowMs] = useState<number>(() => Date.now());
  const [pkRequestPending, setPkRequestPending] = useState(false);
  const [pkWinnerBanner, setPkWinnerBanner] = useState<{
    matchId?: string;
    winnerName: string;
    leftHostName: string;
    rightHostName: string;
    winnerSide: 'left' | 'right' | 'draw';
    isDraw: boolean;
    leftScore: number;
    rightScore: number;
    mvpContributor: PkMatchContributor | null;
  } | null>(null);
  const [isPartnerMutedByHost, setIsPartnerMutedByHost] = useState(false);
  const [pkContributorsModalSide, setPkContributorsModalSide] = useState<'left' | 'right' | null>(null);
  const [hostExitModalMode, setHostExitModalMode] = useState<'pk' | 'cohost_1v1' | 'close_broadcast' | null>(null);
  const [switchBroadConfirmTarget, setSwitchBroadConfirmTarget] = useState<{
    host: User;
    streamId: string;
  } | null>(null);
  const [isSwitchingBroad, setIsSwitchingBroad] = useState(false);
  const [activeLiveGuest, setActiveLiveGuest] = useState<User | null>(null);
  const [showCoHostModal, setShowCoHostModal] = useState(false);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [incomingCoHostInvite, setIncomingCoHostInvite] = useState<IncomingCoHostInvite | null>(null);
  const [incomingPkRequest, setIncomingPkRequest] = useState<IncomingPkRequest | null>(null);
  const [incomingGuestInvite, setIncomingGuestInvite] = useState<IncomingGuestInvite | null>(null);
  const [pendingCoHostInviteIds, setPendingCoHostInviteIds] = useState<Set<string>>(() => new Set());
  const [pendingGuestInviteIds, setPendingGuestInviteIds] = useState<Set<string>>(() => new Set());

  const partnerVideoRef = useRef<HTMLVideoElement>(null);
  const partnerAudioRef = useRef<HTMLAudioElement>(null);
  const partnerStreamRef = useRef<MediaStream | null>(null);
  const subscribedPartnerSfuKeyRef = useRef<string | null>(null);
  const seenLiveSignalIdsRef = useRef<Set<string>>(new Set());
  const seenPkScoreEventIdsRef = useRef<Set<string>>(new Set());
  const pkResultShownMatchIdRef = useRef<string | null>(null);
  const pkBannerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pkScorePersistTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const coHostStateRef = useRef<ActiveCoHostState | null>(null);
  coHostStateRef.current = coHostState;
  const pkStateRef = useRef<ActiveLivePkState | null>(null);
  pkStateRef.current = pkState;
  const isHostRef = useRef<boolean>(isHost);
  isHostRef.current = isHost;
  const isPartnerMutedByHostRef = useRef<boolean>(isPartnerMutedByHost);
  isPartnerMutedByHostRef.current = isPartnerMutedByHost;

  const isInCoHost1v1 = Boolean(coHostState?.partnerStreamId);
  const isPkActive = Boolean(pkState?.status === 'active' && pkRemainingSec > 0);

  // Close Switch Broad confirmation if 1v1 / PK session ends
  useEffect(() => {
    if (!isInCoHost1v1) {
      setSwitchBroadConfirmTarget(null);
      setIsSwitchingBroad(false);
    }
  }, [isInCoHost1v1]);

  // True Broad Switch: leaves Host A's broad completely and enters Host B's broad
  // so Host B moves to the LEFT (active broad) and Host A becomes the RIGHT PK opponent.
  const handleConfirmSwitchBroad = useCallback(async () => {
    if (!switchBroadConfirmTarget || !activeStream || isSwitchingBroad) return;
    const { host: targetHost, streamId: targetStreamId } = switchBroadConfirmTarget;
    if (!targetStreamId || targetStreamId === activeStream.id) {
      setSwitchBroadConfirmTarget(null);
      return;
    }

    setIsSwitchingBroad(true);
    try {
      const existingCached = liveStreams.find(
        (s) => s.id === targetStreamId || (targetHost.id && s.host?.id === targetHost.id)
      );
      let remoteDoc: Record<string, any> | null = null;
      try {
        const snap = await getDoc(doc(db, 'liveStreams', targetStreamId));
        if (snap.exists()) {
          remoteDoc = snap.data() as Record<string, any>;
        }
      } catch {
        // Fallback cleanly to cached stream / current PK metadata
      }

      const currentCoHost = coHostStateRef.current;
      const currentPk = pkStateRef.current;
      const invertedRole: 'hostA' | 'hostB' =
        remoteDoc?.coHostRole === 'hostA' || remoteDoc?.coHostRole === 'hostB'
          ? remoteDoc.coHostRole
          : currentCoHost?.role === 'hostB'
          ? 'hostA'
          : 'hostB';

      const hydratedHost: User = {
        ...targetHost,
        ...(existingCached?.host || {}),
        ...(remoteDoc?.host && typeof remoteDoc.host === 'object' ? remoteDoc.host : {}),
        id: String(remoteDoc?.host?.id || existingCached?.host?.id || targetHost.id),
        displayName: String(
          remoteDoc?.host?.displayName ||
            existingCached?.host?.displayName ||
            targetHost.displayName ||
            'Host'
        ),
        avatar:
          remoteDoc?.host?.avatar ||
          existingCached?.host?.avatar ||
          targetHost.avatar ||
          DEFAULT_AVATAR_URL,
      };

      const hasActivePkNow = Boolean(
        currentPk && currentPk.status === 'active' && currentPk.endsAtMs > Date.now()
      );

      const validCategories: LiveStream['category'][] = [
        'Live',
        'Gaming',
        'Music',
        'Chat',
        'Dancing',
        'PK Battle',
      ];
      const rawCategory = remoteDoc?.category || existingCached?.category || activeStream.category;
      const safeCategory: LiveStream['category'] = validCategories.includes(rawCategory)
        ? rawCategory
        : hasActivePkNow
        ? 'PK Battle'
        : 'Live';

      const nextStream: LiveStream = {
        ...(existingCached || {}),
        id: targetStreamId,
        host: hydratedHost,
        title: String(
          remoteDoc?.title || existingCached?.title || `${hydratedHost.displayName}'s Live`
        ),
        category: safeCategory,
        tag: String(remoteDoc?.tag || existingCached?.tag || (hasActivePkNow ? 'PK Battle' : '1v1 Live')),
        durationMinutes: Math.max(
          0,
          Number(remoteDoc?.durationMinutes ?? existingCached?.durationMinutes ?? 0)
        ),
        thumbnail: String(
          remoteDoc?.thumbnail ||
            existingCached?.thumbnail ||
            hydratedHost.avatar ||
            DEFAULT_AVATAR_URL
        ),
        viewerCount: Math.max(
          0,
          Number(remoteDoc?.viewerCount ?? existingCached?.viewerCount ?? 0)
        ),
        isActive: true,
        isPK: hasActivePkNow || Boolean(remoteDoc?.isPK ?? existingCached?.isPK),
        pkOpponent: activeStream.host,
        pkLeftScore: hasActivePkNow
          ? currentPk!.hostAScore
          : Number(remoteDoc?.pkLeftScore ?? existingCached?.pkLeftScore ?? 0),
        pkRightScore: hasActivePkNow
          ? currentPk!.hostBScore
          : Number(remoteDoc?.pkRightScore ?? existingCached?.pkRightScore ?? 0),
        isCoHostConnected: true,
        coHostStreamId: activeStream.id,
        coHostSessionId: String(
          remoteDoc?.coHostSessionId || currentCoHost?.sessionId || existingCached?.coHostSessionId || ''
        ),
        coHostRole: invertedRole,
        coHost: activeStream.host,
        isPkMatchActive: hasActivePkNow,
        pkMatchId: hasActivePkNow ? currentPk!.matchId : remoteDoc?.pkMatchId || undefined,
        pkStartedAtMs: hasActivePkNow ? currentPk!.startedAtMs : remoteDoc?.pkStartedAtMs || undefined,
        pkEndsAtMs: hasActivePkNow ? currentPk!.endsAtMs : remoteDoc?.pkEndsAtMs || undefined,
        pkHostAId: hasActivePkNow ? currentPk!.hostAId : remoteDoc?.pkHostAId || undefined,
        pkHostBId: hasActivePkNow ? currentPk!.hostBId : remoteDoc?.pkHostBId || undefined,
        pkHostAStreamId: hasActivePkNow
          ? currentPk!.hostAStreamId
          : remoteDoc?.pkHostAStreamId || undefined,
        pkHostBStreamId: hasActivePkNow
          ? currentPk!.hostBStreamId
          : remoteDoc?.pkHostBStreamId || undefined,
        rtcEngine:
          remoteDoc?.rtcEngine || existingCached?.rtcEngine || activeStream.rtcEngine,
        agoraChannelName:
          remoteDoc?.agoraChannelName || existingCached?.agoraChannelName,
        broadcastSessionId:
          remoteDoc?.broadcastSessionId || existingCached?.broadcastSessionId,
        broadcastStartedAtMs:
          remoteDoc?.broadcastStartedAtMs || existingCached?.broadcastStartedAtMs,
        isVideoOn:
          typeof remoteDoc?.isVideoOn === 'boolean'
            ? remoteDoc.isVideoOn
            : existingCached?.isVideoOn ?? true,
        isMicOn:
          typeof remoteDoc?.isMicOn === 'boolean'
            ? remoteDoc.isMicOn
            : existingCached?.isMicOn ?? true,
      };

      setSwitchBroadConfirmTarget(null);
      setShowGiftDrawer(false);
      setGiftRecipientUser(null);
      openLiveStream(nextStream);
    } finally {
      setIsSwitchingBroad(false);
    }
  }, [switchBroadConfirmTarget, activeStream, isSwitchingBroad, liveStreams, openLiveStream]);

  // Builds the authoritative real-time Live Discovery patch (Solo / 1v1 / PK + mic/cam) so the 6s WS heartbeat
  // and state transitions NEVER overwrite active 1v1 / PK discovery cards back to Solo!
  const buildLiveDiscoveryCoHostPatch = useCallback(
    (
      overrideCoHost?: ActiveCoHostState | null,
      overridePk?: ActiveLivePkState | null
    ): Partial<LiveStream> & { coHostUpdatedAtMs: number } => {
      const nowMs = Date.now();
      const ch = overrideCoHost !== undefined ? overrideCoHost : coHostStateRef.current;
      const pk = overridePk !== undefined ? overridePk : pkStateRef.current;
      const hasPk = Boolean(pk && pk.status === 'active' && pk.endsAtMs > nowMs);
      if (!ch || !ch.partnerStreamId || !ch.partnerHost?.id) {
        return {
          liveMode: 'solo',
          isCoHostConnected: false,
          coHost: null,
          pkOpponent: undefined,
          coHostStreamId: null,
          coHostSessionId: null,
          coHostRole: null,
          isPkMatchActive: false,
          isPK: false,
          pkStatus: 'idle',
          pkMatchId: null,
          pkStartedAtMs: null,
          pkEndsAtMs: null,
          pkLeftScore: 0,
          pkRightScore: 0,
          pkHostAId: null,
          pkHostBId: null,
          pkHostAStreamId: null,
          pkHostBStreamId: null,
          isVideoOn: isHostVideoOnRef.current,
          isMicOn: isHostMicOnRef.current,
          coHostUpdatedAtMs: nowMs,
        };
      }
      return {
        liveMode: hasPk ? 'pk' : '1v1',
        isCoHostConnected: true,
        coHost: {
          ...ch.partnerHost,
          id: ch.partnerHost.id,
        },
        pkOpponent: {
          ...ch.partnerHost,
          id: ch.partnerHost.id,
        },
        coHostStreamId: ch.partnerStreamId,
        coHostSessionId: ch.sessionId,
        coHostRole: ch.role,
        isPkMatchActive: hasPk,
        isPK: hasPk,
        pkStatus: hasPk ? 'active' : 'connected',
        pkMatchId: hasPk && pk ? pk.matchId : null,
        pkStartedAtMs: hasPk && pk ? pk.startedAtMs : null,
        pkEndsAtMs: hasPk && pk ? pk.endsAtMs : null,
        pkLeftScore: hasPk && pk ? Math.max(0, Math.floor(pk.hostAScore)) : 0,
        pkRightScore: hasPk && pk ? Math.max(0, Math.floor(pk.hostBScore)) : 0,
        pkHostAId: hasPk && pk ? pk.hostAId : null,
        pkHostBId: hasPk && pk ? pk.hostBId : null,
        pkHostAStreamId: hasPk && pk ? pk.hostAStreamId : null,
        pkHostBStreamId: hasPk && pk ? pk.hostBStreamId : null,
        isVideoOn: isHostVideoOnRef.current,
        isMicOn: isHostMicOnRef.current,
        coHostUpdatedAtMs: nowMs,
      };
    },
    []
  );

  const announceLiveDiscoveryState = useCallback(
    (overrideCoHost?: ActiveCoHostState | null, overridePk?: ActiveLivePkState | null) => {
      if (!isHostRef.current || !latestPublishedPayloadRef.current) return;
      const patch = buildLiveDiscoveryCoHostPatch(overrideCoHost, overridePk);
      const nextPayload = {
        ...latestPublishedPayloadRef.current,
        ...patch,
        isHostPresent: true,
        hostLeftAtMs: null,
        autoCloseAtMs: null,
        lastSeenAtMs: Date.now(),
      };
      latestPublishedPayloadRef.current = nextPayload;
      realtimeSocket.announceLiveStream(nextPayload);
    },
    [buildLiveDiscoveryCoHostPatch]
  );

  const myGuestSeat = useMemo(
    () => (!isHost ? liveGuests.find((g) => g.userId === myEffectiveUid) || null : null),
    [isHost, liveGuests, myEffectiveUid]
  );
  const myGuestSeatRef = useRef(myGuestSeat);
  myGuestSeatRef.current = myGuestSeat;
  const isMultiGuestStageActive = !isInCoHost1v1 && liveGuests.length > 0;

  // Measure exact stage pixel boundaries for PK/1v1 and Multi-Guest:
  // - Gift banner + SFX sit strictly BELOW the PK score bar (never overlapping score/timer)
  // - PK/1v1 gift animations start up at the Cancel PK line (uncropped full animation height)
  // - Multi-Guest gift animations start strictly BELOW the guest video stage
  useEffect(() => {
    if (!isInCoHost1v1 && !isPkActive && !isMultiGuestStageActive) {
      setPkLowerTopPx(0);
      setGuestLowerTopPx(0);
      setGiftBannerTopPx(0);
      return;
    }
    const measureBoundary = () => {
      const rootEl = liveRootRef.current;
      if (!rootEl) return;
      const rootRect = rootEl.getBoundingClientRect();

      if (isInCoHost1v1 || isPkActive) {
        const videoEl = pkVideoFrameRef.current || pkStageBoundaryRef.current;
        if (videoEl) {
          const videoRect = videoEl.getBoundingClientRect();
          // Start PK/1v1 lower gift viewport right at the Cancel PK button line (~26px above video frame bottom)
          const nextPkLowerTop = Math.max(0, Math.round(videoRect.bottom - rootRect.top - 26));
          if (nextPkLowerTop > 40) {
            setPkLowerTopPx((prev) => (Math.abs(prev - nextPkLowerTop) >= 1 ? nextPkLowerTop : prev));
          }
          // Keep top gift banner & SFX strictly below the 20px PK Score Bar (+6px breathing gap)
          const nextBannerTop = Math.max(
            40,
            Math.round(videoRect.top - rootRect.top + (isPkActive ? 26 : 8))
          );
          setGiftBannerTopPx((prev) => (Math.abs(prev - nextBannerTop) >= 1 ? nextBannerTop : prev));
        }
      } else if (isMultiGuestStageActive) {
        const guestEl = guestStageBoundaryRef.current;
        if (guestEl) {
          const guestRect = guestEl.getBoundingClientRect();
          // Confine Multi-Guest gifts strictly below the guest video window
          const nextGuestLowerTop = Math.max(0, Math.round(guestRect.bottom - rootRect.top));
          if (nextGuestLowerTop > 40) {
            setGuestLowerTopPx((prev) =>
              Math.abs(prev - nextGuestLowerTop) >= 1 ? nextGuestLowerTop : prev
            );
          }
          const nextBannerTop = Math.max(40, Math.round(guestRect.top - rootRect.top + 6));
          setGiftBannerTopPx((prev) => (Math.abs(prev - nextBannerTop) >= 1 ? nextBannerTop : prev));
        }
      }
    };
    measureBoundary();
    const rafId = window.requestAnimationFrame(measureBoundary);
    const timerId = window.setTimeout(measureBoundary, 180);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measureBoundary);
      if (pkVideoFrameRef.current) ro.observe(pkVideoFrameRef.current);
      if (pkStageBoundaryRef.current) ro.observe(pkStageBoundaryRef.current);
      if (guestStageBoundaryRef.current) ro.observe(guestStageBoundaryRef.current);
      if (liveRootRef.current) ro.observe(liveRootRef.current);
    }
    window.addEventListener('resize', measureBoundary);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      ro?.disconnect();
      window.removeEventListener('resize', measureBoundary);
    };
  }, [isInCoHost1v1, isPkActive, isMultiGuestStageActive, Boolean(pkState?.startedAtMs)]);
  const handleGuestAudioAutoplayBlocked = useCallback(() => {
    setAutoplayBlocked(true);
  }, []);

  // Concurrent isolated RTC subscriptions for up to 8 Solo Live Guests
  const {
    remoteStreamsByUserId: remoteGuestStreamsByUserId,
    connectionStatesByUserId: remoteGuestConnStates,
    trackTick: multiGuestTrackTick,
  } = useMultiGuestRtc({
    enabled: isMultiGuestStageActive && Boolean(activeStream?.id),
    parentStreamId: activeStream?.id,
    guests: liveGuests,
    currentUserId: myEffectiveUid,
  });

  // Party-style Multi-Recipient list (Host + all seated Guests) when Guest Stage is active
  const liveStageRecipients = useMemo<FastGiftRecipient[]>(() => {
    if (!isMultiGuestStageActive || !activeStream?.host?.id) return [];
    const list: FastGiftRecipient[] = [
      {
        id: activeStream.host.id,
        displayName: activeStream.host.displayName || 'Host',
        avatar: activeStream.host.avatar || DEFAULT_AVATAR_URL,
        seatLabel: 'Host',
        isHost: true,
        vipTier: activeStream.host.vipTier ?? 0,
      },
    ];
    liveGuests.forEach((g) => {
      list.push({
        id: g.userId,
        displayName: g.displayName || 'Guest',
        avatar: g.avatar || DEFAULT_AVATAR_URL,
        seatLabel: `Guest #${g.slotIndex + 1}`,
        isHost: false,
        vipTier: g.vipTier ?? 0,
      });
    });
    return list;
  }, [isMultiGuestStageActive, activeStream?.host, liveGuests]);

  // Keep selectedGiftRecipientIds synchronized with active Host + Guest participants
  useEffect(() => {
    if (!isMultiGuestStageActive || liveStageRecipients.length === 0) {
      setSelectedGiftRecipientIds([]);
      return;
    }
    setSelectedGiftRecipientIds((prev) => {
      const validIds = new Set(liveStageRecipients.map((r) => r.id));
      const kept = prev.filter((id) => validIds.has(id));
      if (kept.length > 0) return kept;
      if (giftRecipientUser && validIds.has(giftRecipientUser.id)) {
        return [giftRecipientUser.id];
      }
      return [liveStageRecipients[0].id];
    });
  }, [isMultiGuestStageActive, liveStageRecipients, giftRecipientUser]);

  // Keep Host Guest Control modal synced with live Firestore updates (or close if guest left)
  useEffect(() => {
    if (!selectedGuestForHostControl) return;
    const updated = liveGuests.find((g) => g.userId === selectedGuestForHostControl.userId) || null;
    if (!updated) {
      setSelectedGuestForHostControl(null);
    } else if (updated.updatedAtMs !== selectedGuestForHostControl.updatedAtMs) {
      setSelectedGuestForHostControl(updated);
    }
  }, [liveGuests, selectedGuestForHostControl]);

  // Cache WebSocket-delivered Guest RTC metadata so slightly older Firestore snapshots NEVER wipe
  // a Guest's active sfuSessionId / agoraChannelName / publishedTracks (prevents connect/disconnect churn!)
  const guestRtcSignalCacheRef = useRef<
    Map<
      string,
      {
        publishStreamId?: string;
        rtcEngine?: RtcEngineId;
        sfuSessionId?: string;
        agoraChannelName?: string;
        publishedTracks?: any[];
        isMicOn?: boolean;
        isVideoOn?: boolean;
        sentAtMs: number;
      }
    >
  >(new Map());

  const myActiveGuestRtcAnnounceRef = useRef<(() => void) | null>(null);

  // Real-time Firestore subscription to Solo Live Guest slots (slot_0 .. slot_7)
  useEffect(() => {
    const streamId = activeStream?.id;
    guestRtcSignalCacheRef.current.clear();
    if (!streamId) {
      setLiveGuests([]);
      return;
    }
    const unsub = subscribeToLiveGuests(streamId, (guests) => {
      const presentUids = new Set(guests.map((g) => g.userId));
      // Prune cache entries for guests who are no longer seated
      guestRtcSignalCacheRef.current.forEach((_val, cachedUid) => {
        if (!presentUids.has(cachedUid)) {
          guestRtcSignalCacheRef.current.delete(cachedUid);
        }
      });

      const merged = guests.map((g) => {
        const cached = guestRtcSignalCacheRef.current.get(g.userId);
        if (!cached) return g;
        // Merge cached WebSocket RTC fields whenever Firestore snapshot is missing them or older than WS signal
        const firestoreHasRtc = Boolean(
          g.sfuSessionId || g.agoraChannelName || (g.publishedTracks && g.publishedTracks.length > 0)
        );
        const wsIsNewer = cached.sentAtMs > (g.updatedAtMs || 0);
        if (!firestoreHasRtc || wsIsNewer) {
          return {
            ...g,
            ...(cached.publishStreamId ? { publishStreamId: cached.publishStreamId } : {}),
            ...(cached.rtcEngine ? { rtcEngine: cached.rtcEngine } : {}),
            ...(cached.sfuSessionId ? { sfuSessionId: cached.sfuSessionId } : {}),
            ...(cached.agoraChannelName ? { agoraChannelName: cached.agoraChannelName } : {}),
            ...(cached.publishedTracks && cached.publishedTracks.length > 0
              ? { publishedTracks: cached.publishedTracks }
              : {}),
            ...(wsIsNewer && typeof cached.isMicOn === 'boolean' && !g.hostMicLocked
              ? { isMicOn: cached.isMicOn }
              : {}),
            ...(wsIsNewer && typeof cached.isVideoOn === 'boolean' && !g.hostCameraLocked
              ? { isVideoOn: cached.isVideoOn }
              : {}),
          };
        }
        return g;
      });
      setLiveGuests(merged);
    });
    return () => unsub();
  }, [activeStream?.id]);

  // Show Official Welcome Banner for exactly 5 seconds for Host & every newly joined Viewer
  useEffect(() => {
    if (!activeStream?.id) {
      setShowOfficialWelcome(false);
      return;
    }
    setShowOfficialWelcome(true);
    const welcomeTimer = window.setTimeout(() => {
      setShowOfficialWelcome(false);
    }, 5000);
    return () => window.clearTimeout(welcomeTimer);
  }, [broadcastSessionKey]);

  // Real-time Firestore subscription to Guest Invitations (Host tracks all; Viewer tracks own)
  useEffect(() => {
    const streamId = activeStream?.id;
    if (!streamId) {
      setHostGuestInvites([]);
      setMyIncomingGuestInvite(null);
      setWsIncomingGuestInvite(null);
      return;
    }
    if (isHost) {
      setMyIncomingGuestInvite(null);
      setWsIncomingGuestInvite(null);
      return subscribeToHostGuestInvites(streamId, setHostGuestInvites);
    }
    setHostGuestInvites([]);
    return subscribeToMyGuestInvite(streamId, myEffectiveUid, (inv) => {
      setMyIncomingGuestInvite(inv);
      if (inv && inv.status !== 'pending') {
        setWsIncomingGuestInvite((prev) => (prev && prev.inviteId === inv.inviteId ? null : prev));
      }
    });
  }, [activeStream?.id, isHost, myEffectiveUid]);

  // Effective incoming Guest Invite merges Firestore + instant WebSocket delivery
  const effectiveIncomingGuestInvite = useMemo(() => {
    if (myIncomingGuestInvite && myIncomingGuestInvite.status === 'pending') {
      return myIncomingGuestInvite;
    }
    if (
      wsIncomingGuestInvite &&
      wsIncomingGuestInvite.status === 'pending' &&
      (!myIncomingGuestInvite || myIncomingGuestInvite.inviteId !== wsIncomingGuestInvite.inviteId)
    ) {
      return wsIncomingGuestInvite;
    }
    return null;
  }, [myIncomingGuestInvite, wsIncomingGuestInvite]);

  const resolvedHostRtcEngineRef = useRef<RtcEngineId | undefined>(activeStream?.rtcEngine);
  if (activeStream?.rtcEngine) {
    resolvedHostRtcEngineRef.current = activeStream.rtcEngine;
  } else if (
    activeStream?.agoraChannelName ||
    String(activeStream?.sfuSessionId || '').startsWith('agora:')
  ) {
    resolvedHostRtcEngineRef.current = 'agora';
  } else if (String(activeStream?.sfuSessionId || '').startsWith('builtin_webrtc:')) {
    resolvedHostRtcEngineRef.current = 'builtin_webrtc';
  }
  // Removed full-stream reconnect switcher refs — PK host support switching now happens seamlessly in-place!

  // Recovers Host + all seated Guests audio playback immediately after local mic capture/release
  // (Android/iOS switches hardware audio route MODE_NORMAL <-> MODE_IN_COMMUNICATION which can stall active tracks)
  const recoverAllLiveAudioPlayback = useCallback(
    (forceRestartAgora = false) => {
      void audioManager.unlock();
      if (activeRole === 'viewer' && !isRemoteAudioMuted) {
        if (activeStream?.id) {
          liveRtcRouter.setViewerAudioMuted(activeStream.id, false);
          liveRtcRouter.resumeViewerAudio(activeStream.id, forceRestartAgora);
        }
        if (
          remoteAudioRef.current &&
          activeStream?.id &&
          !liveRtcRouter.isStreamAudioManagedByEngine(activeStream.id)
        ) {
          remoteAudioRef.current.muted = false;
          remoteAudioRef.current.volume = 1;
          remoteAudioRef.current.play().catch(() => {});
        }
      }
      liveGuestsRef.current.forEach((g) => {
        if (g.userId !== myEffectiveUid && g.publishStreamId && g.isMicOn && !g.hostMicLocked) {
          const roomMuted = activeRole === 'viewer' && isRemoteAudioMuted;
          if (!roomMuted) {
            liveRtcRouter.setViewerAudioMuted(g.publishStreamId, false);
            liveRtcRouter.resumeViewerAudio(g.publishStreamId, forceRestartAgora);
          }
        }
      });
      if (activeRole === 'host' || !isRemoteAudioMuted) {
        liveRtcRouter.resumeAllViewerAudio(forceRestartAgora);
        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new CustomEvent('alphamate-unlock-live-audio', {
              detail: { forceRestart: forceRestartAgora },
            })
          );
        }
      }
    },
    [activeRole, activeStream?.id, isRemoteAudioMuted, myEffectiveUid]
  );

  // Local Guest RTC Publisher Lifecycle (when Viewer accepts invite and occupies a Guest slot)
  const myGuestPublishId = myGuestSeat?.publishStreamId || '';
  const myGuestSlotIndex = typeof myGuestSeat?.slotIndex === 'number' ? myGuestSeat.slotIndex : -1;
  useEffect(() => {
    if (isHost || !activeStream?.id || !myGuestPublishId || myGuestSlotIndex < 0) {
      setMyLocalGuestStream(null);
      return;
    }

    let cancelled = false;
    const streamId = activeStream.id;
    const publishStreamId = myGuestPublishId;
    const slotIdx = myGuestSlotIndex;
    const recoveryTimers: number[] = [];
    let publishedRtcSnapshot: Partial<
      Pick<LiveGuestSeat, 'rtcEngine' | 'sfuSessionId' | 'agoraChannelName' | 'publishedTracks'>
    > | null = null;

    const scheduleAudioRecoveryBurst = () => {
      if (cancelled) return;
      recoverAllLiveAudioPlayback(true);
      recoveryTimers.push(
        window.setTimeout(() => {
          if (!cancelled) recoverAllLiveAudioPlayback(true);
        }, 450),
        window.setTimeout(() => {
          if (!cancelled) recoverAllLiveAudioPlayback(true);
        }, 1250)
      );
    };

    const pushSeatMediaState = (
      fields: Parameters<typeof updateOwnGuestSeatState>[2],
      retriesLeft = 2
    ) => {
      if (cancelled) return;
      void updateOwnGuestSeatState(streamId, slotIdx, fields).catch((err) => {
        if (cancelled) return;
        if (retriesLeft > 0) {
          const retryDelay = retriesLeft === 2 ? 450 : 1200;
          recoveryTimers.push(
            window.setTimeout(() => {
              if (!cancelled) pushSeatMediaState(fields, retriesLeft - 1);
            }, retryDelay)
          );
        } else {
          console.warn('[Solo Live Guest] Seat RTC state update failed after retries:', err);
        }
      });
    };

    const broadcastGuestRtcReady = (meta: {
      rtcEngine: RtcEngineId;
      sfuSessionId?: string;
      agoraChannelName?: string;
      publishedTracks?: any[];
      isMicOn?: boolean;
      isVideoOn?: boolean;
    }) => {
      if (cancelled) return;
      publishedRtcSnapshot = {
        rtcEngine: meta.rtcEngine,
        sfuSessionId: meta.sfuSessionId,
        agoraChannelName: meta.agoraChannelName,
        publishedTracks: meta.publishedTracks,
      };
      const sendNow = () => {
        if (cancelled || !publishedRtcSnapshot?.rtcEngine) return;
        realtimeSocket.sendRoomSignal('live', streamId, {
          type: 'multi_guest_rtc_ready',
          userId: myEffectiveUid,
          slotIndex: slotIdx,
          publishStreamId,
          rtcEngine: publishedRtcSnapshot.rtcEngine,
          sfuSessionId: publishedRtcSnapshot.sfuSessionId,
          agoraChannelName: publishedRtcSnapshot.agoraChannelName,
          publishedTracks: publishedRtcSnapshot.publishedTracks,
          ...(typeof meta.isMicOn === 'boolean' ? { isMicOn: meta.isMicOn } : {}),
          ...(typeof meta.isVideoOn === 'boolean' ? { isVideoOn: meta.isVideoOn } : {}),
          sentAtMs: Date.now(),
        });
      };
      myActiveGuestRtcAnnounceRef.current = sendNow;
      sendNow();
    };

    const startGuestPublisher = async () => {
      try {
        const preferredGuestEngine = resolvedHostRtcEngineRef.current;
        const result = await liveRtcRouter.startSoloLiveHost({
          streamId: publishStreamId,
          hostId: myEffectiveUid,
          parentStreamId: streamId,
          isGuestPublisher: true,
          facing: 'user',
          isVideoOn: true,
          isMicOn: true,
          preferredEngine: preferredGuestEngine,
          onLocalStreamReady: (localStream) => {
            if (cancelled) return;
            setMyLocalGuestStream(localStream);
            // Acquiring mic on Android switches audio hardware to voice-call mode; recover Host + other Guests' voices immediately
            scheduleAudioRecoveryBurst();
          },
          onPublishedEarly: (early) => {
            if (cancelled) return;
            setMyLocalGuestStream(early.stream);
            broadcastGuestRtcReady({
              rtcEngine: early.rtcEngine,
              sfuSessionId: early.sfuSessionId,
              agoraChannelName: early.agoraChannelName,
              publishedTracks: early.publishedTracks,
            });
            pushSeatMediaState({
              rtcEngine: early.rtcEngine,
              sfuSessionId: early.sfuSessionId,
              agoraChannelName: early.agoraChannelName,
              publishedTracks: early.publishedTracks,
              connectionStatus: 'connected',
              lastHeartbeatMs: Date.now(),
            });
          },
          onConnectionStateChange: (connState) => {
            if (cancelled) return;
            pushSeatMediaState({
              connectionStatus:
                connState === 'connected'
                  ? 'connected'
                  : connState === 'reconnecting' || connState === 'disconnected'
                  ? 'reconnecting'
                  : 'connecting',
              lastHeartbeatMs: Date.now(),
            });
          },
          onReconnected: ({ stream, sfuSessionId, publishedTracks }) => {
            if (cancelled) return;
            setMyLocalGuestStream(stream);
            const activeEngine = liveRtcRouter.getHostEngine(publishStreamId);
            broadcastGuestRtcReady({
              rtcEngine: activeEngine,
              ...(sfuSessionId ? { sfuSessionId } : {}),
              ...(publishedTracks && publishedTracks.length > 0 ? { publishedTracks } : {}),
            });
            pushSeatMediaState({
              ...(sfuSessionId ? { sfuSessionId } : {}),
              ...(publishedTracks && publishedTracks.length > 0 ? { publishedTracks } : {}),
              connectionStatus: 'connected',
              lastHeartbeatMs: Date.now(),
            });
            scheduleAudioRecoveryBurst();
          },
        });

        if (cancelled) {
          void liveRtcRouter.stopHostBroadcast(publishStreamId).catch(() => {});
          return;
        }

        setMyLocalGuestStream(result.stream);
        setMyLocalGuestMicOn(result.isMicOn);
        setMyLocalGuestVideoOn(result.isVideoOn);
        broadcastGuestRtcReady({
          rtcEngine: result.rtcEngine,
          sfuSessionId: result.sfuSessionId,
          agoraChannelName: result.agoraChannelName,
          publishedTracks: result.publishedTracks,
          isMicOn: result.isMicOn,
          isVideoOn: result.isVideoOn,
        });
        pushSeatMediaState({
          rtcEngine: result.rtcEngine,
          sfuSessionId: result.sfuSessionId,
          agoraChannelName: result.agoraChannelName,
          publishedTracks: result.publishedTracks,
          isMicOn: result.isMicOn,
          isVideoOn: result.isVideoOn,
          connectionStatus: 'connected',
          lastHeartbeatMs: Date.now(),
        });
        scheduleAudioRecoveryBurst();
      } catch (err: any) {
        if (cancelled) return;
        console.warn('[Solo Live Guest] Could not publish camera/mic stream:', err);
        const msg = String(err?.message || '');
        const isPerm =
          err?.code === 'MEDIA_PERMISSION_DENIED' ||
          err?.name === 'NotAllowedError' ||
          /permission/i.test(msg);
        showToast(
          isPerm
            ? 'Camera/Mic permission denied. Please allow access to join as Video Guest.'
            : 'Could not connect Guest video stream. Leaving seat cleanly.'
        );
        void removeLiveGuestSlot(streamId, slotIdx);
      }
    };

    void startGuestPublisher();

    // Heartbeat keeps Guest seat & RTC metadata fresh across mobile network changes
    const hbTimer = window.setInterval(() => {
      if (cancelled) return;
      pushSeatMediaState(
        {
          ...(publishedRtcSnapshot || {}),
          lastHeartbeatMs: Date.now(),
        },
        0
      );
    }, GUEST_HEARTBEAT_INTERVAL_MS);

    const unsubWsGuestReconnect = realtimeSocket.onConnectionChange((status) => {
      if (!cancelled && status === 'connected' && myActiveGuestRtcAnnounceRef.current) {
        myActiveGuestRtcAnnounceRef.current();
      }
    });

    const handleGuestPageHide = () => {
      realtimeSocket.sendRoomSignal('live', streamId, {
        type: 'multi_guest_left',
        userId: myEffectiveUid,
        slotIndex: slotIdx,
        sentAtMs: Date.now(),
      });
      void liveRtcRouter.stopHostBroadcast(publishStreamId, true).catch(() => {});
    };
    window.addEventListener('pagehide', handleGuestPageHide);

    return () => {
      cancelled = true;
      myActiveGuestRtcAnnounceRef.current = null;
      unsubWsGuestReconnect();
      recoveryTimers.forEach((t) => window.clearTimeout(t));
      window.clearInterval(hbTimer);
      window.removeEventListener('pagehide', handleGuestPageHide);
      realtimeSocket.sendRoomSignal('live', streamId, {
        type: 'multi_guest_left',
        userId: myEffectiveUid,
        slotIndex: slotIdx,
        sentAtMs: Date.now(),
      });
      setMyLocalGuestStream(null);
      void liveRtcRouter.stopHostBroadcast(publishStreamId).catch(() => {});
    };
  }, [isHost, activeStream?.id, myGuestPublishId, myGuestSlotIndex, myEffectiveUid]);

  // Enforce Server-Backed Host Mic & Camera Locks immediately on local Guest hardware tracks
  const prevHostMicLockedRef = useRef<boolean>(false);
  const prevHostCamLockedRef = useRef<boolean>(false);
  useEffect(() => {
    if (!myGuestSeat) {
      prevHostMicLockedRef.current = false;
      prevHostCamLockedRef.current = false;
      return;
    }

    if (myGuestSeat.hostMicLocked) {
      liveRtcRouter.setHostMicState(myGuestSeat.publishStreamId, false);
      setMyLocalGuestMicOn(false);
      if (!prevHostMicLockedRef.current) {
        showToast('🔒 Host muted and locked your microphone.');
      }
    } else if (prevHostMicLockedRef.current) {
      showToast('🔓 Host unlocked your microphone. You can unmute now.');
    }
    prevHostMicLockedRef.current = myGuestSeat.hostMicLocked;

    if (myGuestSeat.hostCameraLocked) {
      liveRtcRouter.setHostCameraState(myGuestSeat.publishStreamId, false);
      setMyLocalGuestVideoOn(false);
      if (!prevHostCamLockedRef.current) {
        showToast('🔒 Host disabled and locked your camera.');
      }
    } else if (prevHostCamLockedRef.current) {
      showToast('🔓 Host unlocked your camera. You can enable it now.');
    }
    prevHostCamLockedRef.current = myGuestSeat.hostCameraLocked;
  }, [myGuestSeat?.hostMicLocked, myGuestSeat?.hostCameraLocked, myGuestSeat?.publishStreamId]);

  const freeSoloHosts = useMemo(
    () =>
      getFreeSoloLiveHosts(
        liveStreams,
        activeStream?.id || '',
        activeStream?.host?.id || currentUser.id
      ),
    [liveStreams, activeStream?.id, activeStream?.host?.id, currentUser.id]
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Multi-Guest Handlers (Host Invite, Viewer Accept/Reject, Guest Controls, Host Moderation, Spotlight)
  const handleSendMultiGuestInvite = async (targetUser: User, preferredSlot?: number) => {
    if (!isHost || !activeStream) return;
    if (isInCoHost1v1) {
      showToast('End 1v1 Co-Host first before inviting Multi-Guests.');
      return;
    }
    // Resolve canonical Auth UID if a synthetic comment fallback ID was passed
    const resolvedTarget: User =
      String(targetUser.id || '').startsWith('user_')
        ? realViewersList.find((v) => v.displayName === targetUser.displayName) || targetUser
        : targetUser;

    const res = await sendSoloLiveGuestInvite({
      stream: activeStream,
      hostUser: { ...currentUser, id: myEffectiveUid },
      targetUser: resolvedTarget,
      currentGuests: liveGuests,
      preferredSlotIndex: preferredSlot,
    });
    if (!res.ok) {
      showToast(res.reason || 'Could not send Guest invitation.');
      return;
    }
    showToast(`Guest invitation sent to ${resolvedTarget.displayName}! 🎥`);
    setTargetInviteSlotIndex(null);
  };

  const handleAcceptMultiGuestInvite = async (invite: LiveGuestInvite) => {
    if (!activeStream?.id || acceptingGuestInvite) return;
    setAcceptingGuestInvite(true);
    setGuestInviteAcceptError(null);
    try {
      const res = await acceptSoloLiveGuestInvite({
        streamId: activeStream.id,
        hostId: invite.hostId || activeStream.host.id,
        inviteeUser: { ...currentUser, id: myEffectiveUid },
        preferredSlotIndex: invite.slotIndex,
        initialRtcEngine: resolvedHostRtcEngineRef.current || activeStream.rtcEngine,
      });
      if (!res.ok) {
        const reason = res.reason || 'Could not join Guest Stage. Please try again.';
        setGuestInviteAcceptError(reason);
        showToast(reason);
        if (/cancelled|expired|declined/i.test(reason)) {
          setWsIncomingGuestInvite(null);
          setMyIncomingGuestInvite(null);
        }
      } else {
        setGuestInviteAcceptError(null);
        setWsIncomingGuestInvite(null);
        setMyIncomingGuestInvite(null);
        if (res.seat) {
          const claimed = res.seat;
          setLiveGuests((prev) => {
            const withoutMe = prev.filter(
              (g) => g.userId !== claimed.userId && g.slotIndex !== claimed.slotIndex
            );
            return [...withoutMe, claimed].sort((a, b) => a.slotIndex - b.slotIndex);
          });
        }
        showToast('Joined Live Guest Video Stage! 🎥✨');
      }
    } finally {
      setAcceptingGuestInvite(false);
    }
  };

  const handleRejectMultiGuestInvite = async (invite: LiveGuestInvite) => {
    if (!activeStream?.id) return;
    setGuestInviteAcceptError(null);
    setWsIncomingGuestInvite(null);
    setMyIncomingGuestInvite(null);
    await declineOrExpireGuestInvite(activeStream.id, myEffectiveUid, 'rejected');
    showToast('Guest invitation declined.');
  };

  const handleExpireMultiGuestInvite = useCallback(
    (invite: LiveGuestInvite) => {
      if (!activeStream?.id || invite.status !== 'pending') return;
      setGuestInviteAcceptError(null);
      setWsIncomingGuestInvite((prev) => (prev?.inviteId === invite.inviteId ? null : prev));
      setMyIncomingGuestInvite((prev) => (prev?.inviteId === invite.inviteId ? null : prev));
      void declineOrExpireGuestInvite(activeStream.id, myEffectiveUid, 'expired');
    },
    [activeStream?.id, myEffectiveUid]
  );

  const handleGuestToggleMic = async () => {
    if (!activeStream?.id || !myGuestSeat) return;
    if (myGuestSeat.hostMicLocked) {
      showToast('🔒 Your microphone is locked by the Host.');
      return;
    }
    const nextMic = !myLocalGuestMicOn;
    setMyLocalGuestMicOn(nextMic);
    liveRtcRouter.setHostMicState(myGuestSeat.publishStreamId, nextMic);
    realtimeSocket.sendRoomSignal('live', activeStream.id, {
      type: 'live_media_state',
      scope: 'guest',
      userId: myEffectiveUid,
      slotIndex: myGuestSeat.slotIndex,
      isMicOn: nextMic,
      sentAtMs: Date.now(),
    });
    realtimeSocket.sendRoomSignal('live', activeStream.id, {
      type: 'multi_guest_media_state',
      userId: myEffectiveUid,
      slotIndex: myGuestSeat.slotIndex,
      isMicOn: nextMic,
      sentAtMs: Date.now(),
    });
    await updateOwnGuestSeatState(activeStream.id, myGuestSeat.slotIndex, { isMicOn: nextMic }).catch(() => {});
    showToast(nextMic ? 'Guest Mic On 🎙️' : 'Guest Mic Muted 🔇');
  };

  const handleGuestToggleCamera = async () => {
    if (!activeStream?.id || !myGuestSeat) return;
    if (myGuestSeat.hostCameraLocked) {
      showToast('🔒 Your camera is disabled by the Host.');
      return;
    }
    const nextCam = !myLocalGuestVideoOn;
    setMyLocalGuestVideoOn(nextCam);
    liveRtcRouter.setHostCameraState(myGuestSeat.publishStreamId, nextCam);
    realtimeSocket.sendRoomSignal('live', activeStream.id, {
      type: 'live_media_state',
      scope: 'guest',
      userId: myEffectiveUid,
      slotIndex: myGuestSeat.slotIndex,
      isVideoOn: nextCam,
      sentAtMs: Date.now(),
    });
    realtimeSocket.sendRoomSignal('live', activeStream.id, {
      type: 'multi_guest_media_state',
      userId: myEffectiveUid,
      slotIndex: myGuestSeat.slotIndex,
      isVideoOn: nextCam,
      sentAtMs: Date.now(),
    });
    await updateOwnGuestSeatState(activeStream.id, myGuestSeat.slotIndex, { isVideoOn: nextCam }).catch(() => {});
    showToast(nextCam ? 'Guest Camera On 📹' : 'Guest Camera Off 📷');
  };

  const handleGuestFlipCamera = async () => {
    if (!myGuestSeat) return;
    const nextFacing = myLocalGuestFacing === 'user' ? 'environment' : 'user';
    try {
      const flipped = await liveRtcRouter.flipCamera(myGuestSeat.publishStreamId);
      setMyLocalGuestFacing(nextFacing);
      if (flipped) setMyLocalGuestStream(flipped);
      showToast(nextFacing === 'user' ? 'Front Camera 🤳' : 'Rear Camera 📷');
    } catch {
      showToast('Unable to switch camera on this device.');
    }
  };

  const handleGuestLeaveSeat = async () => {
    if (!activeStream?.id || !myGuestSeat) return;
    const slotIdx = myGuestSeat.slotIndex;
    const pubId = myGuestSeat.publishStreamId;
    realtimeSocket.sendRoomSignal('live', activeStream.id, {
      type: 'multi_guest_left',
      userId: myEffectiveUid,
      slotIndex: slotIdx,
      sentAtMs: Date.now(),
    });
    await removeLiveGuestSlot(activeStream.id, slotIdx);
    await liveRtcRouter.stopHostBroadcast(pubId).catch(() => {});
    setMyLocalGuestStream(null);
    window.setTimeout(() => recoverAllLiveAudioPlayback(true), 350);
    showToast('Left Guest Video Stage. Returned to audience.');
  };

  const handleRespondToSpotlight = async (accept: boolean) => {
    if (!activeStream?.id || !myGuestSeat || respondingSpotlight) return;
    setRespondingSpotlight(true);
    try {
      await respondToSpotlightRequest(activeStream.id, myGuestSeat.slotIndex, accept);
      showToast(accept ? '✨ You are now on the Main Spotlight Screen!' : 'Spotlight request declined.');
    } catch {
      showToast('Could not update Spotlight status.');
    } finally {
      setRespondingSpotlight(false);
    }
  };

  const handleHostGuestAction = async (
    guest: LiveGuestSeat,
    action: 'spotlight' | 'remove_spotlight' | 'toggle_mic' | 'toggle_cam' | 'remove'
  ) => {
    if (!isHost || !activeStream?.id) return;
    setGuestControlBusyAction(action);
    try {
      if (action === 'spotlight') {
        await hostControlLiveGuest(activeStream.id, guest.slotIndex, 'request_spotlight', liveGuests);
        showToast(`Spotlight permission request sent to ${guest.displayName} ✨`);
      } else if (action === 'remove_spotlight') {
        await hostControlLiveGuest(activeStream.id, guest.slotIndex, 'remove_spotlight', liveGuests);
        showToast(`${guest.displayName} returned to Guest Grid.`);
      } else if (action === 'toggle_mic') {
        const nextLock = !guest.hostMicLocked;
        await hostControlLiveGuest(
          activeStream.id,
          guest.slotIndex,
          nextLock ? 'lock_mute' : 'unlock_mute'
        );
        showToast(
          nextLock
            ? `🔒 Muted & locked ${guest.displayName}'s mic.`
            : `🔓 Unlocked ${guest.displayName}'s mic.`
        );
      } else if (action === 'toggle_cam') {
        const nextLock = !guest.hostCameraLocked;
        await hostControlLiveGuest(
          activeStream.id,
          guest.slotIndex,
          nextLock ? 'lock_camera_off' : 'unlock_camera'
        );
        showToast(
          nextLock
            ? `🔒 Disabled & locked ${guest.displayName}'s camera.`
            : `🔓 Enabled ${guest.displayName}'s camera.`
        );
      } else if (action === 'remove') {
        await removeLiveGuestSlot(activeStream.id, guest.slotIndex);
        setSelectedGuestForHostControl(null);
        showToast(`Removed ${guest.displayName} from Guest Stage.`);
      }
    } catch (err) {
      console.warn('[HostGuestControl] Action failed:', err);
      showToast('Action failed. Please try again.');
    } finally {
      setGuestControlBusyAction(null);
    }
  };

  const openGiftDrawerForParticipant = (participant: {
    id: string;
    displayName: string;
    avatar: string;
    uniqueId?: string;
    level?: number;
    vipTier?: number;
    isHost?: boolean;
  }) => {
    setGiftRecipientUser({
      id: participant.id,
      uniqueId: participant.uniqueId || participant.id,
      username: participant.displayName.toLowerCase().replace(/\s+/g, '') || 'user',
      displayName: participant.displayName,
      avatar: participant.avatar || DEFAULT_AVATAR_URL,
      bio: '',
      followersCount: 0,
      followingCount: 0,
      likesCount: 0,
      level: participant.level ?? 1,
      xp: 0,
      nextLevelXp: 1000,
      vipTier: participant.vipTier ?? 0,
      coins: 0,
      diamonds: 0,
      isVerified: false,
      isHost: Boolean(participant.isHost),
    });
    if (isMultiGuestStageActive) {
      setSelectedGiftRecipientIds([participant.id]);
    }
    setShowGiftDrawer(true);
  };

  const handleToggleGiftRecipient = useCallback((userId: string) => {
    setSelectedGiftRecipientIds((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  }, []);

  const handleToggleSelectAllGiftRecipients = useCallback(() => {
    setSelectedGiftRecipientIds((prev) => {
      const allIds = liveStageRecipients.map((r) => r.id);
      if (allIds.length === 0) return [];
      const allSelected = allIds.every((id) => prev.includes(id));
      return allSelected ? [] : allIds;
    });
  }, [liveStageRecipients]);

  // Zero-latency Android/WebView video surface attach: binds immediately when connected,
  // refreshes whenever a new live video track arrives or re-publishes after Camera Off -> On,
  // and clears stale surfaces when no live video track exists so Chrome Android never sticks on black.
  const attachStreamToVideoSafely = useCallback(
    (
      videoEl: HTMLVideoElement | null,
      stream: MediaStream | null,
      muted: boolean = true,
      videoOnly: boolean = false
    ) => {
      if (!videoEl || !stream || !videoEl.isConnected) return;
      try {
        const liveVideoTracks = stream
          .getVideoTracks()
          .filter((t) => t.readyState === 'live' && t.enabled !== false);
        const videoSig = liveVideoTracks.map((t) => t.id).join(',');
        const prevSig = videoEl.dataset.attachedVideoSig || '';

        if (videoOnly) {
          if (liveVideoTracks.length === 0) {
            if (videoEl.srcObject !== null) {
              videoEl.srcObject = null;
            }
            videoEl.dataset.attachedVideoSig = '';
            return;
          }
          if (prevSig !== videoSig || !videoEl.srcObject) {
            videoEl.srcObject = new MediaStream(liveVideoTracks);
            videoEl.dataset.attachedVideoSig = videoSig;
          }
          liveVideoTracks.forEach((track) => {
            track.onunmute = () => {
              if (videoEl.isConnected && videoEl.paused) {
                videoEl.play().catch(() => {});
              }
            };
          });
        } else {
          if (videoEl.srcObject !== stream || (videoSig && prevSig !== videoSig)) {
            videoEl.srcObject = stream;
            videoEl.dataset.attachedVideoSig = videoSig;
          }
        }

        videoEl.muted = muted;
        if (videoEl.paused || videoEl.readyState < 2) {
          const playPromise = videoEl.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {});
          }
        }
      } catch {
        // Ignore transient WebView media attach race
      }
    },
    []
  );

  const detachVideoElementSafely = useCallback((videoEl: HTMLVideoElement | null) => {
    if (!videoEl) return;
    try {
      videoEl.pause();
      if (videoEl.srcObject !== null) {
        videoEl.srcObject = null;
      }
      videoEl.dataset.attachedVideoSig = '';
      videoEl.removeAttribute('src');
      videoEl.load();
    } catch {
      // Ignore cleanup race during Activity/WebView teardown
    }
  }, []);

  // Determine currently active camera/mic states based on perspective
  const isCameraActive = activeRole === 'host' ? isHostVideoOn : isRemoteVideoOn;
  const isMicActive = activeRole === 'host' ? isHostMicOn : isRemoteMicOn;

  // Reset beauty & zoom whenever a new Solo Live session opens so camera always starts in straight Normal full-screen mode
  useEffect(() => {
    setBeautyConfig({ ...DEFAULT_LIVE_BEAUTY_CONFIG });
    setIsComparingOriginal(false);
    setBeautyMediaStream(null);
    beautyPublishedTrackIdRef.current = null;
    if (beautyPipelineRef.current) {
      beautyPipelineRef.current.stop();
    }
  }, [activeStream?.id]);

  // Real-time GPU Beauty & Camera Zoom Pipeline (zero overhead when Normal + 1.0x; publishes live to viewers when active)
  useEffect(() => {
    const streamId = activeStream?.id;
    const rawStream = localHostStreamRef.current;
    const effectiveConfig: LiveBeautyConfig = isComparingOriginal
      ? {
          ...DEFAULT_LIVE_BEAUTY_CONFIG,
          zoom: beautyConfig.zoom,
          panX: beautyConfig.panX,
          panY: beautyConfig.panY,
          fitMode: beautyConfig.fitMode,
        }
      : beautyConfig;

    const shouldRun =
      activeRole === 'host' &&
      Boolean(streamId) &&
      isHostVideoOn &&
      Boolean(rawStream && rawStream.getVideoTracks()[0]?.readyState === 'live') &&
      isBeautyConfigActive(effectiveConfig);

    if (!shouldRun || !rawStream || !streamId) {
      if (beautyPipelineRef.current?.isRunning()) {
        beautyPipelineRef.current.stop();
      }
      if (beautyPublishedTrackIdRef.current && streamId) {
        beautyPublishedTrackIdRef.current = null;
        void liveRtcRouter.replaceHostVideoTrack(streamId, null).catch(() => {});
      }
      setBeautyMediaStream((prev) => (prev ? null : prev));
      if (activeRole === 'host' && isHostVideoOn && hostVideoRef.current && rawStream) {
        attachStreamToVideoSafely(hostVideoRef.current, rawStream, true);
      }
      return;
    }

    if (!beautyPipelineRef.current) {
      beautyPipelineRef.current = new LiveBeautyPipeline();
    }
    const pipeline = beautyPipelineRef.current;
    // Live shader uniforms update instantaneously with zero canvas restart or track drop
    pipeline.updateConfig(effectiveConfig);

    let cancelled = false;
    void pipeline.start(rawStream, effectiveConfig).then((processedStream) => {
      if (cancelled || !processedStream) return;
      setBeautyMediaStream((prev) => (prev === processedStream ? prev : processedStream));
      if (hostVideoRef.current) {
        attachStreamToVideoSafely(hostVideoRef.current, processedStream, true);
      }
      const processedTrack = processedStream.getVideoTracks()[0] || null;
      if (processedTrack && beautyPublishedTrackIdRef.current !== processedTrack.id) {
        beautyPublishedTrackIdRef.current = processedTrack.id;
        void liveRtcRouter.replaceHostVideoTrack(streamId, processedTrack).catch(() => {});
      }
    });

    return () => {
      cancelled = true;
    };
  }, [
    activeRole,
    activeStream?.id,
    isHostVideoOn,
    beautyConfig,
    isComparingOriginal,
    hostRawCameraTick,
    attachStreamToVideoSafely,
  ]);

  // Stop GPU beauty pipeline cleanly on unmount
  useEffect(() => {
    return () => {
      beautyPipelineRef.current?.stop();
      beautyPipelineRef.current = null;
      beautyPublishedTrackIdRef.current = null;
    };
  }, []);

  // Reset video-frame readiness immediately whenever camera turns off or track stops so full-card DP shows with zero black frames
  useEffect(() => {
    const stream = beautyMediaStream || localHostMediaStream || localHostStreamRef.current;
    const hasLive = Boolean(
      isHostVideoOn &&
        stream &&
        stream.getVideoTracks().some((t) => t.readyState === 'live' && t.enabled !== false)
    );
    if (!hasLive) {
      setHostVideoReady(false);
    } else if (hostVideoRef.current && hostVideoRef.current.readyState >= 2 && hostVideoRef.current.videoWidth > 0) {
      setHostVideoReady(true);
    }
  }, [isHostVideoOn, beautyMediaStream, localHostMediaStream, hostRawCameraTick, isInCoHost1v1]);

  useEffect(() => {
    const stream = remoteMediaStream || remoteStreamRef.current;
    const hasLive = Boolean(
      isRemoteVideoOn &&
        stream &&
        stream.getVideoTracks().some((t) => t.readyState === 'live' && t.enabled !== false)
    );
    if (!hasLive) {
      setRemoteVideoReady(false);
    } else if (remoteVideoRef.current && remoteVideoRef.current.readyState >= 2 && remoteVideoRef.current.videoWidth > 0) {
      setRemoteVideoReady(true);
    }
  }, [isRemoteVideoOn, remoteMediaStream, remoteTrackTick, isInCoHost1v1]);

  useEffect(() => {
    const stream = partnerMediaStream || partnerStreamRef.current;
    const hasLive = Boolean(
      isInCoHost1v1 &&
        partnerIsVideoOn &&
        stream &&
        stream.getVideoTracks().some((t) => t.readyState === 'live' && t.enabled !== false)
    );
    if (!hasLive) {
      setPartnerVideoReady(false);
    } else if (partnerVideoRef.current && partnerVideoRef.current.readyState >= 2 && partnerVideoRef.current.videoWidth > 0) {
      setPartnerVideoReady(true);
    }
  }, [isInCoHost1v1, partnerIsVideoOn, partnerMediaStream, partnerTrackTick]);

  // Keep remote, local host (raw or GPU beauty), and 1v1 partner video elements synchronized
  useEffect(() => {
    const activeViewerStream = remoteMediaStream || remoteStreamRef.current;
    if (activeRole === 'viewer' && isRemoteVideoOn && remoteVideoRef.current && activeViewerStream) {
      attachStreamToVideoSafely(remoteVideoRef.current, activeViewerStream, true, true);
    }
    const hostDisplayStream = beautyMediaStream || localHostMediaStream || localHostStreamRef.current;
    if (activeRole === 'host' && isHostVideoOn && hostVideoRef.current && hostDisplayStream) {
      attachStreamToVideoSafely(hostVideoRef.current, hostDisplayStream, true, false);
    }
    if (isInCoHost1v1 && partnerIsVideoOn && partnerVideoRef.current && (partnerMediaStream || partnerStreamRef.current)) {
      attachStreamToVideoSafely(partnerVideoRef.current, partnerMediaStream || partnerStreamRef.current, true, true);
    }
  }, [
    activeRole,
    isHostVideoOn,
    isRemoteVideoOn,
    isInCoHost1v1,
    isMultiGuestStageActive,
    hostRawCameraTick,
    localHostMediaStream,
    partnerIsVideoOn,
    beautyMediaStream,
    remoteMediaStream,
    remoteTrackTick,
    partnerMediaStream,
    partnerTrackTick,
    attachStreamToVideoSafely,
  ]);

  // Listen for late-arriving WebRTC / Agora track publish & unpublish events (handles camera off -> on cleanly!)
  useEffect(() => {
    const streamId = activeStream?.id;
    if (!streamId || activeRole !== 'viewer') return;
    const handleTrackEvent = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (!detail || detail.streamId !== streamId || !detail.stream) return;
      remoteStreamRef.current = detail.stream;
      setRemoteMediaStream(detail.stream);
      setRemoteTrackTick((t) => t + 1);
      if (detail.mediaType === 'video' && detail.action === 'unpublished') {
        setRemoteVideoReady(false);
      }
    };
    window.addEventListener('alphamate-live-remote-track', handleTrackEvent);
    return () => window.removeEventListener('alphamate-live-remote-track', handleTrackEvent);
  }, [activeStream?.id, activeRole]);

  // Keep viewer audio on a single clean output path (Agora SDK OR dedicated SFU <audio> — NEVER both simultaneously!).
  useEffect(() => {
    if (activeRole !== 'viewer' || !activeStream?.id) return;
    const streamId = activeStream.id;
    const audioEl = remoteAudioRef.current;
    const source = remoteMediaStream || remoteStreamRef.current;

    const isAgoraManaged = liveRtcRouter.isStreamAudioManagedByEngine(streamId);
    if (isAgoraManaged) {
      if (audioEl) {
        audioEl.muted = true;
        audioEl.pause();
        audioEl.srcObject = null;
        audioEl.dataset.attachedAudioSig = '';
      }
      liveRtcRouter.setViewerAudioMuted(streamId, isRemoteAudioMuted);
      if (!isRemoteAudioMuted) {
        liveRtcRouter.resumeViewerAudio(streamId);
      }
      const onUnlock = (ev?: Event) => {
        if (!isRemoteAudioMuted) {
          const forceRestart = Boolean((ev as CustomEvent | undefined)?.detail?.forceRestart);
          liveRtcRouter.setViewerAudioMuted(streamId, false);
          liveRtcRouter.resumeViewerAudio(streamId, forceRestart);
          setAutoplayBlocked(false);
        }
      };
      window.addEventListener('alphamate-unlock-live-audio', onUnlock);
      window.addEventListener('pointerdown', onUnlock, { passive: true });
      window.addEventListener('touchstart', onUnlock, { passive: true });
      window.addEventListener('click', onUnlock, { passive: true });
      return () => {
        window.removeEventListener('alphamate-unlock-live-audio', onUnlock);
        window.removeEventListener('pointerdown', onUnlock);
        window.removeEventListener('touchstart', onUnlock);
        window.removeEventListener('click', onUnlock);
      };
    }

    if (!audioEl || !source) return;

    const syncAudioTracks = () => {
      const liveAudioTracks = source.getAudioTracks().filter((t) => t.readyState === 'live');
      liveAudioTracks.forEach((track) => {
        track.enabled = !isRemoteAudioMuted;
      });
      const audioSig = liveAudioTracks.map((t) => t.id).join(',');
      const prevSig = audioEl.dataset.attachedAudioSig || '';
      if (liveAudioTracks.length > 0 && (prevSig !== audioSig || !audioEl.srcObject)) {
        audioEl.srcObject = new MediaStream(liveAudioTracks);
        audioEl.dataset.attachedAudioSig = audioSig;
      }
      audioEl.autoplay = !isRemoteAudioMuted;
      audioEl.muted = isRemoteAudioMuted;
      audioEl.volume = isRemoteAudioMuted ? 0 : 1;
      return liveAudioTracks.length > 0;
    };

    const attemptAudioPlayback = () => {
      if (isRemoteAudioMuted) {
        setAutoplayBlocked(false);
        return;
      }
      if (!syncAudioTracks()) return;
      audioEl.muted = false;
      audioEl.volume = 1;
      audioEl
        .play()
        .then(() => setAutoplayBlocked(false))
        .catch(() => setAutoplayBlocked(true));
    };

    const onAddTrack = () => {
      syncAudioTracks();
      setRemoteTrackTick((t) => t + 1);
      attemptAudioPlayback();
    };
    const onPlaying = () => setAutoplayBlocked(false);
    const onUnlockGesture = () => {
      if (isRemoteAudioMuted) return;
      if (audioEl.paused || audioEl.muted || !audioEl.srcObject) {
        attemptAudioPlayback();
      }
    };

    syncAudioTracks();
    const tracks = source.getAudioTracks();
    tracks.forEach((track) => track.addEventListener('unmute', attemptAudioPlayback));
    source.addEventListener('addtrack', onAddTrack);
    audioEl.addEventListener('canplay', attemptAudioPlayback);
    audioEl.addEventListener('playing', onPlaying);
    window.addEventListener('alphamate-unlock-live-audio', onUnlockGesture);
    window.addEventListener('pointerdown', onUnlockGesture, { passive: true });
    window.addEventListener('touchstart', onUnlockGesture, { passive: true });
    window.addEventListener('click', onUnlockGesture, { passive: true });
    attemptAudioPlayback();

    // Watchdog keeps Host voice playing even if Android pauses <audio> after a Guest opens their mic
    const watchdog = window.setInterval(() => {
      if (!isRemoteAudioMuted && audioEl.isConnected && (audioEl.paused || audioEl.muted)) {
        attemptAudioPlayback();
      }
    }, 2500);

    return () => {
      window.clearInterval(watchdog);
      source.removeEventListener('addtrack', onAddTrack);
      tracks.forEach((track) => track.removeEventListener('unmute', attemptAudioPlayback));
      audioEl.removeEventListener('canplay', attemptAudioPlayback);
      audioEl.removeEventListener('playing', onPlaying);
      window.removeEventListener('alphamate-unlock-live-audio', onUnlockGesture);
      window.removeEventListener('pointerdown', onUnlockGesture);
      window.removeEventListener('touchstart', onUnlockGesture);
      window.removeEventListener('click', onUnlockGesture);
    };
  }, [activeRole, activeStream?.id, isRemoteAudioMuted, remoteMediaStream, remoteTrackTick]);

  // Release remoteAudioRef cleanly ONLY when leaving the stream or switching role (never on mid-stream trackTick updates)
  useEffect(() => {
    return () => {
      const audioEl = remoteAudioRef.current;
      if (audioEl) {
        audioEl.pause();
        audioEl.srcObject = null;
        audioEl.dataset.attachedAudioSig = '';
      }
    };
  }, [activeRole, activeStream?.id]);

  // =========================================================================
  // 1v1 CO-HOST & PK REAL-TIME ENGINE (DUAL VIDEO + DUAL AUDIO FOR HOSTS & VIEWERS)
  // =========================================================================
  const schedulePersistPkScores = useCallback(
    (nextPk: ActiveLivePkState) => {
      if (!isHostRef.current || !activeStream?.id) return;
      if (pkScorePersistTimerRef.current) {
        clearTimeout(pkScorePersistTimerRef.current);
      }
      pkScorePersistTimerRef.current = setTimeout(() => {
        pkScorePersistTimerRef.current = null;
        if (!activeStream?.id) return;
        void updateLiveStreamFields(activeStream.id, {
          pkLeftScore: Math.max(0, Math.floor(nextPk.hostAScore)),
          pkRightScore: Math.max(0, Math.floor(nextPk.hostBScore)),
          pkFirst2MinCoinsA: Math.max(0, Math.floor(nextPk.hostAFirst2MinCoins || 0)),
          pkFirst2MinCoinsB: Math.max(0, Math.floor(nextPk.hostBFirst2MinCoins || 0)),
          pkContributorsA: sanitizePkContributors(nextPk.hostAContributors).slice(0, 15),
          pkContributorsB: sanitizePkContributors(nextPk.hostBContributors).slice(0, 15),
        }).catch(() => {});
        announceLiveDiscoveryState(coHostStateRef.current, nextPk);
      }, 300);
    },
    [activeStream?.id, announceLiveDiscoveryState]
  );

  // Show synchronized PK Win / Lose celebration + crying animation + actual scores for 9s
  const showPkResultCelebration = useCallback(
    (result: {
      matchId?: string;
      winnerName: string;
      leftHostName: string;
      rightHostName: string;
      winnerSide: 'left' | 'right' | 'draw';
      isDraw: boolean;
      leftScore: number;
      rightScore: number;
      mvpContributor: PkMatchContributor | null;
    }) => {
      if (result.matchId && pkResultShownMatchIdRef.current === result.matchId) return;
      if (result.matchId) pkResultShownMatchIdRef.current = result.matchId;
      if (pkBannerTimerRef.current) clearTimeout(pkBannerTimerRef.current);
      setPkWinnerBanner(result);
      pkBannerTimerRef.current = setTimeout(() => {
        setPkWinnerBanner(null);
      }, 9000);
    },
    []
  );

  // One-sided Opponent Mute Toggle: Host A mutes Host B ONLY for Host A + Host A's audience.
  // Host B and Host B's audience continue hearing Host B normally!
  const handleToggleMutePartnerHost = useCallback(() => {
    if (!isHostRef.current || !activeStream?.id || !coHostStateRef.current?.partnerStreamId) return;
    const partnerStreamId = coHostStateRef.current.partnerStreamId;
    const partnerName = coHostStateRef.current.partnerHost.displayName || 'Co-Host';
    const nextMuted = !isPartnerMutedByHostRef.current;

    isPartnerMutedByHostRef.current = nextMuted;
    setIsPartnerMutedByHost(nextMuted);

    // Silence/restore Agora + WebRTC audio tracks immediately on Host's own device
    liveRtcRouter.setViewerAudioMuted(partnerStreamId, nextMuted);
    if (partnerAudioRef.current) {
      partnerAudioRef.current.muted = nextMuted;
      if (nextMuted) {
        partnerAudioRef.current.pause();
      } else {
        partnerAudioRef.current.volume = 1;
        partnerAudioRef.current.play().catch(() => {});
      }
    }
    const pStream = partnerStreamRef.current;
    if (pStream) {
      pStream.getAudioTracks().forEach((t) => {
        t.enabled = !nextMuted;
      });
    }

    // Persist ONLY on THIS host's own Firestore doc and signal ONLY THIS host's room viewers
    void updateLiveStreamFields(activeStream.id, { coHostPartnerMuted: nextMuted }).catch(() => {});
    void sendLiveSignalToStream(activeStream.id, 'cohost_partner_mute', {
      streamId: activeStream.id,
      muted: nextMuted,
      sentAtMs: Date.now(),
    });
    showToast(
      nextMuted
        ? `Muted ${partnerName} for you & your viewers 🔇`
        : `Unmuted ${partnerName} for you & your viewers 🔊`
    );
  }, [activeStream?.id]);

  // Award PK match points strictly from virtual gifts (NEVER double-tap hearts).
  // Applies 2x (300-499 coins in first 2 min) or 3x (500+ coins in first 2 min) during the 3rd minute
  // while keeping actual played coins unchanged, and tracks per-match contributors per side.
  const awardPkPoints = useCallback(
    (
      actualCoinsDelta: number,
      source: 'heart' | 'gift',
      customEventId?: string,
      contributor?: {
        id: string;
        displayName: string;
        avatar?: string;
        level?: number;
        vipTier?: number;
        giftCount?: number;
        lastGiftIcon?: string;
        giftName?: string;
        giftThumbnailUrl?: string;
        comboCount?: number;
        recipientName?: string;
        recipientHostId?: string;
      }
    ) => {
      if (source !== 'gift') return;
      const currentPk = pkStateRef.current;
      const nowMs = Date.now();
      if (!currentPk || currentPk.status !== 'active' || nowMs >= currentPk.endsAtMs) return;
      if (!activeStream?.id || actualCoinsDelta <= 0) return;

      const actualCoins = Math.max(1, Math.floor(actualCoinsDelta));
      // Strictly attribute PK score to THIS broad's host (Host A when inside Host A's broad, Host B inside Host B's broad)
      const targetSide: 'hostA' | 'hostB' =
        activeStream.id === currentPk.hostAStreamId
          ? 'hostA'
          : activeStream.id === currentPk.hostBStreamId
          ? 'hostB'
          : coHostStateRef.current?.role === 'hostB'
          ? 'hostB'
          : 'hostA';
      const eventId =
        customEventId ||
        `pk_pts_gift_${nowMs}_${Math.random().toString(36).slice(2, 7)}`;
      if (seenPkScoreEventIdsRef.current.has(eventId)) return;
      seenPkScoreEventIdsRef.current.add(eventId);

      const phaseSnap = getPkPhaseState(
        currentPk.startedAtMs,
        currentPk.endsAtMs,
        nowMs,
        currentPk.hostAFirst2MinCoins || 0,
        currentPk.hostBFirst2MinCoins || 0
      );
      const activeMultiplier =
        targetSide === 'hostA' ? phaseSnap.activeMultiplierA : phaseSnap.activeMultiplierB;
      const awardedPoints = actualCoins * activeMultiplier;
      const isFirst2Min = phaseSnap.phase === 'qualifying';

      setPkState((prev) => {
        if (!prev || prev.matchId !== currentPk.matchId || prev.status !== 'active') return prev;
        const updated: ActiveLivePkState = {
          ...prev,
          hostAScore: prev.hostAScore + (targetSide === 'hostA' ? awardedPoints : 0),
          hostBScore: prev.hostBScore + (targetSide === 'hostB' ? awardedPoints : 0),
          hostAFirst2MinCoins:
            (prev.hostAFirst2MinCoins || 0) + (isFirst2Min && targetSide === 'hostA' ? actualCoins : 0),
          hostBFirst2MinCoins:
            (prev.hostBFirst2MinCoins || 0) + (isFirst2Min && targetSide === 'hostB' ? actualCoins : 0),
          hostAContributors:
            targetSide === 'hostA' && contributor?.id
              ? upsertPkContributor(prev.hostAContributors || [], {
                  id: contributor.id,
                  displayName: contributor.displayName,
                  avatar: contributor.avatar,
                  level: contributor.level,
                  vipTier: contributor.vipTier,
                  coinsDelta: actualCoins,
                  pointsDelta: awardedPoints,
                  giftCountDelta: contributor.giftCount || 1,
                  lastGiftIcon: contributor.lastGiftIcon,
                })
              : prev.hostAContributors || [],
          hostBContributors:
            targetSide === 'hostB' && contributor?.id
              ? upsertPkContributor(prev.hostBContributors || [], {
                  id: contributor.id,
                  displayName: contributor.displayName,
                  avatar: contributor.avatar,
                  level: contributor.level,
                  vipTier: contributor.vipTier,
                  coinsDelta: actualCoins,
                  pointsDelta: awardedPoints,
                  giftCountDelta: contributor.giftCount || 1,
                  lastGiftIcon: contributor.lastGiftIcon,
                })
              : prev.hostBContributors || [],
        };
        pkStateRef.current = updated;
        if (isHostRef.current) {
          schedulePersistPkScores(updated);
        }
        return updated;
      });

      const payload = {
        eventId,
        matchId: currentPk.matchId,
        side: targetSide,
        actualCoins,
        delta: awardedPoints,
        multiplier: activeMultiplier,
        isFirst2Min,
        source: 'gift',
        giftMeta: contributor?.giftName
          ? {
              giftName: contributor.giftName,
              giftIcon: contributor.lastGiftIcon || '🎁',
              giftThumbnailUrl: contributor.giftThumbnailUrl || '',
              quantity: contributor.giftCount || 1,
              comboCount: contributor.comboCount || 1,
              recipientName: contributor.recipientName || activeStream.host.displayName || 'Host',
            }
          : undefined,
        contributor: contributor?.id
          ? {
              id: contributor.id,
              displayName: contributor.displayName,
              avatar: contributor.avatar,
              level: contributor.level ?? 0,
              vipTier: contributor.vipTier ?? 0,
              giftCount: contributor.giftCount || 1,
              lastGiftIcon: contributor.lastGiftIcon,
            }
          : undefined,
        giftedFromStreamId: activeStream.id,
        sentAtMs: nowMs,
      };
      const targetStreams = Array.from(
        new Set([currentPk.hostAStreamId, currentPk.hostBStreamId].filter(Boolean))
      );
      targetStreams.forEach((sid) => {
        void sendLiveSignalToStream(sid, 'pk_score', payload);
      });
    },
    [activeStream?.id, activeStream?.host?.displayName, schedulePersistPkScores]
  );

  // Unified handler for Co-Host / PK / Guest signals arriving over WebSocket or Firestore
  const handleIncomingLiveSignal = useCallback(
    (signalType: LiveCoHostSignalType, payload: Record<string, any>, signalId?: string, sentAtMs?: number) => {
      if (!activeStream?.id) return;
      const dedupKey = signalId || `${signalType}_${payload?.inviteId || payload?.requestId || payload?.eventId || sentAtMs || ''}`;
      if (dedupKey && seenLiveSignalIdsRef.current.has(dedupKey)) return;
      if (dedupKey) seenLiveSignalIdsRef.current.add(dedupKey);

      const myUid = auth.currentUser?.uid || currentUser.id;
      const amHost = isHostRef.current;

      if (signalType === 'cohost_invite') {
        if (!amHost) return;
        if (coHostStateRef.current || pkStateRef.current?.status === 'active') return;
        const fromStreamId = String(payload.fromStreamId || '');
        if (!fromStreamId || fromStreamId === activeStream.id) return;
        setIncomingCoHostInvite({
          inviteId: String(payload.inviteId || dedupKey),
          fromStreamId,
          fromHost: sanitizeCompactUser(payload.fromHost),
          createdAtMs: Number(payload.createdAtMs || sentAtMs || Date.now()),
        });
        return;
      }

      if (signalType === 'cohost_accept') {
        if (!amHost) return;
        const partnerStreamId = String(payload.fromStreamId || '');
        if (!partnerStreamId || partnerStreamId === activeStream.id) return;
        const partnerHost = sanitizeCompactUser(payload.fromHost);
        const nextCoHost: ActiveCoHostState = {
          sessionId: String(payload.sessionId || `cohost_${Date.now()}`),
          partnerStreamId,
          partnerHost,
          role: 'hostA',
          startedAtMs: Number(payload.startedAtMs || Date.now()),
        };
        setCoHostState(nextCoHost);
        coHostStateRef.current = nextCoHost;
        setPendingCoHostInviteIds(new Set());
        setShowCoHostModal(false);
        void persistOwnLiveCoHostState(activeStream.id, nextCoHost);
        announceLiveDiscoveryState(nextCoHost, null);
        showToast(`1v1 Co-Host connected with ${partnerHost.displayName}! 🤝`);
        return;
      }

      if (signalType === 'cohost_reject') {
        if (!amHost) return;
        const fromHostId = String(payload.fromHostId || '');
        if (fromHostId) {
          setPendingCoHostInviteIds((prev) => {
            const next = new Set(prev);
            next.delete(fromHostId);
            return next;
          });
        }
        showToast(`${String(payload.fromHostName || 'Host')} declined your Co-Host invite.`);
        return;
      }

      if (signalType === 'cohost_end') {
        setCoHostState(null);
        coHostStateRef.current = null;
        setPkState(null);
        pkStateRef.current = null;
        setPkRequestPending(false);
        setIncomingPkRequest(null);
        setIsPartnerMutedByHost(false);
        if (amHost) {
          void persistOwnLiveCoHostState(activeStream.id, null);
          announceLiveDiscoveryState(null, null);
        }
        showToast('1v1 Co-Host session ended.');
        return;
      }

      if (signalType === 'cohost_partner_mute') {
        // Applies ONLY to viewers in this specific host's room (never crosses over to opponent's room)
        if (!amHost && (!payload.streamId || String(payload.streamId) === activeStream.id)) {
          const nextMuted = Boolean(payload.muted);
          isPartnerMutedByHostRef.current = nextMuted;
          setIsPartnerMutedByHost(nextMuted);
          if (coHostStateRef.current?.partnerStreamId) {
            liveRtcRouter.setViewerAudioMuted(coHostStateRef.current.partnerStreamId, nextMuted);
          }
        }
        return;
      }

      if (signalType === 'live_media_state') {
        const scope = String(payload.scope || 'host');
        if (scope === 'guest') {
          const gUid = String(payload.userId || '');
          if (gUid) {
            setLiveGuests((prev) =>
              prev.map((g) => {
                if (g.userId !== gUid) return g;
                return {
                  ...g,
                  ...(typeof payload.isVideoOn === 'boolean' && !g.hostCameraLocked
                    ? { isVideoOn: payload.isVideoOn }
                    : {}),
                  ...(typeof payload.isMicOn === 'boolean' && !g.hostMicLocked
                    ? { isMicOn: payload.isMicOn }
                    : {}),
                };
              })
            );
          }
          return;
        }
        const fromStreamId = String(payload.streamId || '');
        if (fromStreamId && fromStreamId === activeStream.id && !amHost) {
          if (typeof payload.isVideoOn === 'boolean') {
            setIsRemoteVideoOn(payload.isVideoOn);
            if (!payload.isVideoOn) setRemoteVideoReady(false);
          }
          if (typeof payload.isMicOn === 'boolean') {
            setIsRemoteMicOn(payload.isMicOn);
          }
        } else if (
          fromStreamId &&
          coHostStateRef.current?.partnerStreamId &&
          fromStreamId === coHostStateRef.current.partnerStreamId
        ) {
          if (typeof payload.isVideoOn === 'boolean') {
            setPartnerIsVideoOn(payload.isVideoOn);
            if (!payload.isVideoOn) setPartnerVideoReady(false);
          }
          if (typeof payload.isMicOn === 'boolean') {
            setPartnerIsMicOn(payload.isMicOn);
          }
        }
        return;
      }

      if (signalType === 'pk_request') {
        if (!amHost || !coHostStateRef.current) return;
        if (pkStateRef.current?.status === 'active') return;
        setIncomingPkRequest({
          requestId: String(payload.requestId || dedupKey),
          sessionId: String(payload.sessionId || coHostStateRef.current.sessionId),
          fromStreamId: String(payload.fromStreamId || coHostStateRef.current.partnerStreamId),
          fromHostId: String(payload.fromHostId || coHostStateRef.current.partnerHost.id),
          fromHostName: String(payload.fromHostName || coHostStateRef.current.partnerHost.displayName),
          fromHostAvatar: String(payload.fromHostAvatar || coHostStateRef.current.partnerHost.avatar),
          durationMs: Number(payload.durationMs || LIVE_PK_DURATION_MS),
          createdAtMs: Number(payload.createdAtMs || Date.now()),
        });
        return;
      }

      if (signalType === 'pk_accept') {
        const startedAtMs = Number(payload.startedAtMs || Date.now());
        const endsAtMs = Number(payload.endsAtMs || startedAtMs + LIVE_PK_DURATION_MS);
        const nextPk: ActiveLivePkState = {
          matchId: String(payload.matchId || `pk_${startedAtMs}`),
          sessionId: String(payload.sessionId || coHostStateRef.current?.sessionId || ''),
          status: 'active',
          startedAtMs,
          endsAtMs,
          hostAId: String(payload.hostAId || ''),
          hostBId: String(payload.hostBId || ''),
          hostAStreamId: String(payload.hostAStreamId || ''),
          hostBStreamId: String(payload.hostBStreamId || ''),
          hostAScore: 0,
          hostBScore: 0,
          hostAFirst2MinCoins: 0,
          hostBFirst2MinCoins: 0,
          hostAContributors: [],
          hostBContributors: [],
        };
        pkResultShownMatchIdRef.current = null;
        setPkState(nextPk);
        pkStateRef.current = nextPk;
        setPkClockNowMs(Date.now());
        setPkRemainingSec(Math.max(0, Math.ceil((endsAtMs - Date.now()) / 1000)));
        setPkRequestPending(false);
        setPkWinnerBanner(null);
        setPkContributorsModalSide(null);
        if (amHost) {
          void persistOwnLivePkState(activeStream.id, nextPk, true);
          announceLiveDiscoveryState(coHostStateRef.current, nextPk);
        }
        showToast('⚔️ 5-Min PK Started! Hit 300 coins for 2x or 500+ for 3x in Minute 3!');
        return;
      }

      if (signalType === 'pk_reject') {
        if (!amHost) return;
        setPkRequestPending(false);
        showToast(`${String(payload.fromHostName || 'Co-Host')} declined the PK request.`);
        return;
      }

      if (signalType === 'pk_result') {
        const leftScore = Math.max(0, Math.floor(Number(payload.leftScore || 0)));
        const rightScore = Math.max(0, Math.floor(Number(payload.rightScore || 0)));
        const isDraw = Boolean(payload.isDraw ?? leftScore === rightScore);
        const winnerSide: 'left' | 'right' | 'draw' = isDraw
          ? 'draw'
          : payload.winnerSide === 'left' || payload.winnerSide === 'right'
          ? payload.winnerSide
          : leftScore > rightScore
          ? 'left'
          : 'right';
        const mvpSanitized = payload.mvpContributor
          ? sanitizePkContributors([payload.mvpContributor])[0] || null
          : null;
        showPkResultCelebration({
          matchId: payload.matchId ? String(payload.matchId) : undefined,
          winnerName: String(payload.winnerName || (winnerSide === 'left' ? payload.leftHostName : payload.rightHostName) || 'Winner'),
          leftHostName: String(payload.leftHostName || 'Host A'),
          rightHostName: String(payload.rightHostName || 'Host B'),
          winnerSide,
          isDraw,
          leftScore,
          rightScore,
          mvpContributor: mvpSanitized,
        });
        setPkState(null);
        pkStateRef.current = null;
        setPkRemainingSec(0);
        setHostExitModalMode((prev) => (prev === 'pk' ? null : prev));
        if (amHost) {
          void persistOwnLivePkState(activeStream.id, null, Boolean(coHostStateRef.current));
          announceLiveDiscoveryState(coHostStateRef.current, null);
        }
        return;
      }

      if (signalType === 'pk_end') {
        setPkState(null);
        pkStateRef.current = null;
        setPkRemainingSec(0);
        setPkRequestPending(false);
        setPkWinnerBanner(null);
        setPkContributorsModalSide(null);
        setHostExitModalMode((prev) => (prev === 'pk' ? null : prev));
        if (amHost) {
          void persistOwnLivePkState(activeStream.id, null, Boolean(coHostStateRef.current));
          announceLiveDiscoveryState(coHostStateRef.current, null);
        }
        showToast('PK Match ended — returned to 1v1 Co-Host!');
        return;
      }

      if (signalType === 'pk_score') {
        if (payload.source === 'heart') return;
        const eventId = String(payload.eventId || dedupKey);
        if (!eventId || seenPkScoreEventIdsRef.current.has(eventId)) return;
        seenPkScoreEventIdsRef.current.add(eventId);
        const actualCoins = Math.max(1, Math.floor(Number(payload.actualCoins || payload.delta || 1)));
        const pointsDelta = Math.max(actualCoins, Math.floor(Number(payload.delta || actualCoins)));
        const side = payload.side === 'hostA' ? 'hostA' : 'hostB';
        const matchId = String(payload.matchId || '');
        const incomingContributor = payload.contributor?.id ? payload.contributor : null;

        // Strict single-broad PK isolation:
        // Opponent gifts NEVER show any banner, strip, animation, or sound on THIS side —
        // ONLY the PK Score Bar & match contributors update in real time!

        setPkState((prev) => {
          if (!prev || prev.status !== 'active') return prev;
          if (matchId && prev.matchId !== matchId) return prev;
          const isFirst2Min =
            typeof payload.isFirst2Min === 'boolean'
              ? payload.isFirst2Min
              : Number(payload.sentAtMs || Date.now()) - prev.startedAtMs < 120_000;
          const updated: ActiveLivePkState = {
            ...prev,
            hostAScore: prev.hostAScore + (side === 'hostA' ? pointsDelta : 0),
            hostBScore: prev.hostBScore + (side === 'hostB' ? pointsDelta : 0),
            hostAFirst2MinCoins:
              (prev.hostAFirst2MinCoins || 0) + (isFirst2Min && side === 'hostA' ? actualCoins : 0),
            hostBFirst2MinCoins:
              (prev.hostBFirst2MinCoins || 0) + (isFirst2Min && side === 'hostB' ? actualCoins : 0),
            hostAContributors:
              side === 'hostA' && incomingContributor
                ? upsertPkContributor(prev.hostAContributors || [], {
                    id: String(incomingContributor.id),
                    displayName: String(incomingContributor.displayName || 'Viewer'),
                    avatar: incomingContributor.avatar,
                    level: Number(incomingContributor.level ?? 0),
                    vipTier: Number(incomingContributor.vipTier ?? 0),
                    coinsDelta: actualCoins,
                    pointsDelta,
                    giftCountDelta: Number(incomingContributor.giftCount || 1),
                    lastGiftIcon: incomingContributor.lastGiftIcon,
                  })
                : prev.hostAContributors || [],
            hostBContributors:
              side === 'hostB' && incomingContributor
                ? upsertPkContributor(prev.hostBContributors || [], {
                    id: String(incomingContributor.id),
                    displayName: String(incomingContributor.displayName || 'Viewer'),
                    avatar: incomingContributor.avatar,
                    level: Number(incomingContributor.level ?? 0),
                    vipTier: Number(incomingContributor.vipTier ?? 0),
                    coinsDelta: actualCoins,
                    pointsDelta,
                    giftCountDelta: Number(incomingContributor.giftCount || 1),
                    lastGiftIcon: incomingContributor.lastGiftIcon,
                  })
                : prev.hostBContributors || [],
          };
          pkStateRef.current = updated;
          if (amHost) {
            schedulePersistPkScores(updated);
          }
          return updated;
        });
        return;
      }

      if (signalType === 'guest_invite') {
        if (amHost) return;
        if (String(payload.targetUserId || '') !== myUid) return;
        setIncomingGuestInvite({
          inviteId: String(payload.inviteId || dedupKey),
          streamId: String(payload.streamId || activeStream.id),
          hostId: String(payload.hostId || activeStream.host.id),
          hostName: String(payload.hostName || activeStream.host.displayName),
          hostAvatar: String(payload.hostAvatar || activeStream.host.avatar),
          targetUserId: myUid,
          createdAtMs: Number(payload.createdAtMs || Date.now()),
        });
        return;
      }

      if (signalType === 'guest_accept') {
        const guest = sanitizeCompactUser(payload.guestUser);
        if (!guest.id) return;
        setActiveLiveGuest(guest);
        setPendingGuestInviteIds((prev) => {
          const next = new Set(prev);
          next.delete(guest.id);
          return next;
        });
        if (amHost) {
          void updateLiveStreamFields(activeStream.id, { liveGuest: guest }).catch(() => {});
          showToast(`${guest.displayName} joined as Live Guest! 🎉`);
        }
        return;
      }

      if (signalType === 'guest_reject') {
        if (!amHost) return;
        const uid = String(payload.userId || '');
        if (uid) {
          setPendingGuestInviteIds((prev) => {
            const next = new Set(prev);
            next.delete(uid);
            return next;
          });
        }
        showToast(`${String(payload.userName || 'Viewer')} declined your Guest invite.`);
        return;
      }

      if (signalType === 'guest_end') {
        setActiveLiveGuest(null);
        if (amHost) {
          void updateLiveStreamFields(activeStream.id, { liveGuest: null }).catch(() => {});
        }
      }
    },
    [
      activeStream?.id,
      activeStream?.host?.id,
      activeStream?.host?.displayName,
      activeStream?.host?.avatar,
      currentUser.id,
      schedulePersistPkScores,
      announceLiveDiscoveryState,
      showPkResultCelebration,
    ]
  );

  // Co-Host, Guest & PK Action Handlers
  const handleInviteCoHost = useCallback(
    (targetStream: LiveStream) => {
      if (!activeStream?.id || !isHost) return;
      if (coHostState) {
        showToast('You are already in a 1v1 Co-Host session!');
        return;
      }
      const inviteId = `cohost_inv_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      setPendingCoHostInviteIds((prev) => new Set(prev).add(targetStream.host.id));
      void sendLiveSignalToStream(targetStream.id, 'cohost_invite', {
        inviteId,
        fromStreamId: activeStream.id,
        fromHost: sanitizeCompactUser(activeStream.host),
        createdAtMs: Date.now(),
      });
      showToast(`Co-Host invite sent to ${targetStream.host.displayName}! 🤝`);
    },
    [activeStream?.id, activeStream?.host, isHost, coHostState]
  );

  const handleAcceptCoHostInvite = useCallback(() => {
    if (!incomingCoHostInvite || !activeStream?.id || !isHost) return;
    const sessionId = `cohost_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const startedAtMs = Date.now();
    const nextCoHostB: ActiveCoHostState = {
      sessionId,
      partnerStreamId: incomingCoHostInvite.fromStreamId,
      partnerHost: incomingCoHostInvite.fromHost,
      role: 'hostB',
      startedAtMs,
    };
    setCoHostState(nextCoHostB);
    coHostStateRef.current = nextCoHostB;
    setIncomingCoHostInvite(null);
    void persistOwnLiveCoHostState(activeStream.id, nextCoHostB);
    announceLiveDiscoveryState(nextCoHostB, null);
    void sendLiveSignalToStream(incomingCoHostInvite.fromStreamId, 'cohost_accept', {
      inviteId: incomingCoHostInvite.inviteId,
      sessionId,
      fromStreamId: activeStream.id,
      fromHost: sanitizeCompactUser(activeStream.host),
      startedAtMs,
    });
    showToast(`1v1 Co-Host started with ${incomingCoHostInvite.fromHost.displayName}! 🎬`);
  }, [incomingCoHostInvite, activeStream?.id, activeStream?.host, isHost, announceLiveDiscoveryState]);

  const handleRejectCoHostInvite = useCallback(() => {
    if (!incomingCoHostInvite || !activeStream?.id) return;
    void sendLiveSignalToStream(incomingCoHostInvite.fromStreamId, 'cohost_reject', {
      inviteId: incomingCoHostInvite.inviteId,
      fromHostId: activeStream.host.id,
      fromHostName: activeStream.host.displayName,
    });
    setIncomingCoHostInvite(null);
  }, [incomingCoHostInvite, activeStream?.id, activeStream?.host]);

  const handleCancelPkTo1v1 = useCallback(() => {
    const activeCoHost = coHostStateRef.current;
    const currentPk = pkStateRef.current;
    if (!activeStream?.id) return;
    setPkState(null);
    pkStateRef.current = null;
    setPkRemainingSec(0);
    setPkRequestPending(false);
    setPkWinnerBanner(null);
    setPkContributorsModalSide(null);
    setHostExitModalMode(null);
    if (isHost) {
      void persistOwnLivePkState(activeStream.id, null, Boolean(activeCoHost));
      announceLiveDiscoveryState(activeCoHost, null);
      if (activeCoHost?.partnerStreamId) {
        void sendLiveSignalToStream(activeCoHost.partnerStreamId, 'pk_end', {
          matchId: currentPk?.matchId || '',
          sessionId: activeCoHost.sessionId,
          fromStreamId: activeStream.id,
        });
      }
    }
    showToast('PK cancelled — both hosts returned to 1v1 Live.');
  }, [activeStream?.id, isHost, announceLiveDiscoveryState]);

  const handleEndCoHostSession = useCallback(() => {
    const active = coHostStateRef.current;
    if (!activeStream?.id) return;
    setCoHostState(null);
    coHostStateRef.current = null;
    setPkState(null);
    pkStateRef.current = null;
    setPkRemainingSec(0);
    setPkRequestPending(false);
    setPkWinnerBanner(null);
    setPkContributorsModalSide(null);
    setHostExitModalMode(null);
    setShowCoHostModal(false);
    if (isHost) {
      void persistOwnLiveCoHostState(activeStream.id, null);
      announceLiveDiscoveryState(null, null);
      if (active?.partnerStreamId) {
        void sendLiveSignalToStream(active.partnerStreamId, 'cohost_end', {
          sessionId: active.sessionId,
          fromStreamId: activeStream.id,
        });
      }
    }
    showToast('Returned to Solo Live');
  }, [activeStream?.id, isHost, announceLiveDiscoveryState]);

  const handleRequestPkMatch = useCallback(() => {
    const active = coHostStateRef.current;
    if (!active || !activeStream?.id || !isHost) return;
    if (pkStateRef.current?.status === 'active' || pkRequestPending) return;
    const requestId = `pk_req_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setPkRequestPending(true);
    void sendLiveSignalToStream(active.partnerStreamId, 'pk_request', {
      requestId,
      sessionId: active.sessionId,
      fromStreamId: activeStream.id,
      fromHostId: activeStream.host.id,
      fromHostName: activeStream.host.displayName,
      fromHostAvatar: activeStream.host.avatar,
      durationMs: LIVE_PK_DURATION_MS,
      createdAtMs: Date.now(),
    });
    showToast(`PK Match request sent to ${active.partnerHost.displayName}! ⚔️`);
  }, [activeStream?.id, activeStream?.host, isHost, pkRequestPending]);

  const handleAcceptPkRequest = useCallback(() => {
    const req = incomingPkRequest;
    const active = coHostStateRef.current;
    if (!req || !active || !activeStream?.id || !isHost) return;
    const startedAtMs = Date.now();
    const endsAtMs = startedAtMs + LIVE_PK_DURATION_MS;
    const matchId = `pk_${startedAtMs}_${Math.random().toString(36).slice(2, 6)}`;
    const hostAId = active.role === 'hostA' ? activeStream.host.id : active.partnerHost.id;
    const hostBId = active.role === 'hostB' ? activeStream.host.id : active.partnerHost.id;
    const hostAStreamId = active.role === 'hostA' ? activeStream.id : active.partnerStreamId;
    const hostBStreamId = active.role === 'hostB' ? activeStream.id : active.partnerStreamId;
    const nextPk: ActiveLivePkState = {
      matchId,
      sessionId: active.sessionId,
      status: 'active',
      startedAtMs,
      endsAtMs,
      hostAId,
      hostBId,
      hostAStreamId,
      hostBStreamId,
      hostAScore: 0,
      hostBScore: 0,
      hostAFirst2MinCoins: 0,
      hostBFirst2MinCoins: 0,
      hostAContributors: [],
      hostBContributors: [],
    };
    setIncomingPkRequest(null);
    setPkState(nextPk);
    pkStateRef.current = nextPk;
    setPkClockNowMs(startedAtMs);
    setPkRemainingSec(Math.ceil(LIVE_PK_DURATION_MS / 1000));
    setPkWinnerBanner(null);
    setPkContributorsModalSide(null);
    void persistOwnLivePkState(activeStream.id, nextPk, true);
    announceLiveDiscoveryState(active, nextPk);
    void sendLiveSignalToStream(active.partnerStreamId, 'pk_accept', {
      requestId: req.requestId,
      matchId,
      sessionId: active.sessionId,
      startedAtMs,
      endsAtMs,
      hostAId,
      hostBId,
      hostAStreamId,
      hostBStreamId,
    });
    showToast('⚔️ 5-Min PK Started! 300 coins = 2x · 500+ coins = 3x in Minute 3!');
  }, [incomingPkRequest, activeStream?.id, activeStream?.host?.id, isHost, announceLiveDiscoveryState]);

  const handleRejectPkRequest = useCallback(() => {
    const req = incomingPkRequest;
    if (!req || !activeStream?.id) return;
    void sendLiveSignalToStream(req.fromStreamId, 'pk_reject', {
      requestId: req.requestId,
      fromHostName: activeStream.host.displayName,
    });
    setIncomingPkRequest(null);
  }, [incomingPkRequest, activeStream?.id, activeStream?.host?.displayName]);

  const handleInviteLiveGuest = useCallback(
    (viewer: User) => {
      if (!activeStream?.id || !isHost || !viewer?.id) return;
      const inviteId = `guest_inv_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      setPendingGuestInviteIds((prev) => new Set(prev).add(viewer.id));
      void sendLiveSignalToStream(activeStream.id, 'guest_invite', {
        inviteId,
        streamId: activeStream.id,
        hostId: activeStream.host.id,
        hostName: activeStream.host.displayName,
        hostAvatar: activeStream.host.avatar,
        targetUserId: viewer.id,
        createdAtMs: Date.now(),
      });
      showToast(`Guest invite sent to ${viewer.displayName}! 🎤`);
    },
    [activeStream?.id, activeStream?.host, isHost]
  );

  const handleAcceptGuestInvite = useCallback(() => {
    if (!incomingGuestInvite || !activeStream?.id) return;
    const guestUser = sanitizeCompactUser({
      ...currentUser,
      id: auth.currentUser?.uid || currentUser.id,
    });
    setIncomingGuestInvite(null);
    setActiveLiveGuest(guestUser);
    void sendLiveSignalToStream(activeStream.id, 'guest_accept', {
      inviteId: incomingGuestInvite.inviteId,
      guestUser,
    });
    showToast('You joined as a Live Guest! 🎉');
  }, [incomingGuestInvite, activeStream?.id, currentUser]);

  const handleRejectGuestInvite = useCallback(() => {
    if (!incomingGuestInvite || !activeStream?.id) return;
    void sendLiveSignalToStream(activeStream.id, 'guest_reject', {
      inviteId: incomingGuestInvite.inviteId,
      userId: auth.currentUser?.uid || currentUser.id,
      userName: currentUser.displayName,
    });
    setIncomingGuestInvite(null);
  }, [incomingGuestInvite, activeStream?.id, currentUser]);

  const handleRemoveLiveGuest = useCallback(() => {
    if (!activeStream?.id || !isHost) return;
    setActiveLiveGuest(null);
    void updateLiveStreamFields(activeStream.id, { liveGuest: null }).catch(() => {});
    void sendLiveSignalToStream(activeStream.id, 'guest_end', {
      streamId: activeStream.id,
    });
    showToast('Guest removed from stage.');
  }, [activeStream?.id, isHost]);

  // Reset & hydrate Co-Host / PK / Guest state when opening or switching stream
  useEffect(() => {
    seenLiveSignalIdsRef.current.clear();
    seenPkScoreEventIdsRef.current.clear();
    pkResultShownMatchIdRef.current = null;
    setSwitchBroadConfirmTarget(null);
    setPartnerMediaStream(null);
    setIsPartnerMutedByHost(false);
    setPkRequestPending(false);
    setPkWinnerBanner(null);
    setPkContributorsModalSide(null);
    setHostExitModalMode(null);
    setActiveLiveGuest(null);
    setIncomingCoHostInvite(null);
    setIncomingPkRequest(null);
    setIncomingGuestInvite(null);
    setPendingCoHostInviteIds(new Set());
    setPendingGuestInviteIds(new Set());

    // Immediately hydrate reconciled shared 1v1 / PK session state for viewers tapping either Host A's or Host B's Live Card
    if (
      !isHostRef.current &&
      activeStream?.isCoHostConnected &&
      activeStream?.coHostStreamId &&
      activeStream?.coHost?.id
    ) {
      const hydratedCoHost: ActiveCoHostState = {
        sessionId: String(activeStream.coHostSessionId || `cohost_${activeStream.coHostStreamId}`),
        partnerStreamId: String(activeStream.coHostStreamId),
        partnerHost: sanitizeCompactUser(activeStream.coHost),
        role: activeStream.coHostRole === 'hostB' ? 'hostB' : 'hostA',
        startedAtMs: Number(activeStream.pkStartedAtMs || Date.now()),
      };
      setCoHostState(hydratedCoHost);
      coHostStateRef.current = hydratedCoHost;
      if (
        activeStream.isPkMatchActive &&
        activeStream.pkMatchId &&
        typeof activeStream.pkEndsAtMs === 'number' &&
        activeStream.pkEndsAtMs > Date.now()
      ) {
        const hydratedPk: ActiveLivePkState = {
          matchId: String(activeStream.pkMatchId),
          sessionId: hydratedCoHost.sessionId,
          status: 'active',
          startedAtMs: Number(activeStream.pkStartedAtMs || Date.now()),
          endsAtMs: Number(activeStream.pkEndsAtMs),
          hostAId: String(
            activeStream.pkHostAId ||
              (hydratedCoHost.role === 'hostA' ? activeStream.host.id : hydratedCoHost.partnerHost.id)
          ),
          hostBId: String(
            activeStream.pkHostBId ||
              (hydratedCoHost.role === 'hostB' ? activeStream.host.id : hydratedCoHost.partnerHost.id)
          ),
          hostAStreamId: String(
            activeStream.pkHostAStreamId ||
              (hydratedCoHost.role === 'hostA' ? activeStream.id : hydratedCoHost.partnerStreamId)
          ),
          hostBStreamId: String(
            activeStream.pkHostBStreamId ||
              (hydratedCoHost.role === 'hostB' ? activeStream.id : hydratedCoHost.partnerStreamId)
          ),
          hostAScore: Math.max(0, Number(activeStream.pkLeftScore || 0)),
          hostBScore: Math.max(0, Number(activeStream.pkRightScore || 0)),
          hostAFirst2MinCoins: 0,
          hostBFirst2MinCoins: 0,
          hostAContributors: [],
          hostBContributors: [],
        };
        setPkState(hydratedPk);
        pkStateRef.current = hydratedPk;
        setPkRemainingSec(Math.max(0, Math.ceil((hydratedPk.endsAtMs - Date.now()) / 1000)));
      } else {
        setPkState(null);
        pkStateRef.current = null;
        setPkRemainingSec(0);
      }
    } else {
      setCoHostState(null);
      coHostStateRef.current = null;
      setPkState(null);
      pkStateRef.current = null;
      setPkRemainingSec(0);
    }
  }, [activeStream?.id]);

  // Keep viewer hydrated if AppContext reconciles shared PK/1v1 session metadata before the individual Firestore doc updates
  useEffect(() => {
    if (isHostRef.current || !activeStream?.id) return;
    if (
      activeStream.isCoHostConnected &&
      activeStream.coHostStreamId &&
      activeStream.coHost?.id &&
      (!coHostStateRef.current ||
        coHostStateRef.current.partnerStreamId !== activeStream.coHostStreamId)
    ) {
      const nextCoHost: ActiveCoHostState = {
        sessionId: String(activeStream.coHostSessionId || `cohost_${activeStream.coHostStreamId}`),
        partnerStreamId: String(activeStream.coHostStreamId),
        partnerHost: sanitizeCompactUser(activeStream.coHost),
        role: activeStream.coHostRole === 'hostB' ? 'hostB' : 'hostA',
        startedAtMs: Number(activeStream.pkStartedAtMs || Date.now()),
      };
      setCoHostState(nextCoHost);
      coHostStateRef.current = nextCoHost;
    }
    if (
      activeStream.isPkMatchActive &&
      activeStream.pkMatchId &&
      typeof activeStream.pkEndsAtMs === 'number' &&
      activeStream.pkEndsAtMs > Date.now()
    ) {
      setPkState((prev) => {
        const scoreA = Math.max(0, Number(activeStream.pkLeftScore || 0));
        const scoreB = Math.max(0, Number(activeStream.pkRightScore || 0));
        if (prev && prev.matchId === activeStream.pkMatchId) {
          if (scoreA <= prev.hostAScore && scoreB <= prev.hostBScore) return prev;
          return {
            ...prev,
            hostAScore: Math.max(prev.hostAScore, scoreA),
            hostBScore: Math.max(prev.hostBScore, scoreB),
          };
        }
        const role = activeStream.coHostRole === 'hostB' ? 'hostB' : 'hostA';
        const partnerId = activeStream.coHost?.id || '';
        const partnerStream = activeStream.coHostStreamId || '';
        return {
          matchId: String(activeStream.pkMatchId),
          sessionId: String(activeStream.coHostSessionId || ''),
          status: 'active',
          startedAtMs: Number(activeStream.pkStartedAtMs || Date.now()),
          endsAtMs: Number(activeStream.pkEndsAtMs),
          hostAId: String(activeStream.pkHostAId || (role === 'hostA' ? activeStream.host.id : partnerId)),
          hostBId: String(activeStream.pkHostBId || (role === 'hostB' ? activeStream.host.id : partnerId)),
          hostAStreamId: String(
            activeStream.pkHostAStreamId || (role === 'hostA' ? activeStream.id : partnerStream)
          ),
          hostBStreamId: String(
            activeStream.pkHostBStreamId || (role === 'hostB' ? activeStream.id : partnerStream)
          ),
          hostAScore: scoreA,
          hostBScore: scoreB,
          hostAFirst2MinCoins: 0,
          hostBFirst2MinCoins: 0,
          hostAContributors: [],
          hostBContributors: [],
        };
      });
    }
  }, [
    activeStream?.id,
    activeStream?.isCoHostConnected,
    activeStream?.coHostStreamId,
    activeStream?.coHostSessionId,
    activeStream?.coHost?.id,
    activeStream?.isPkMatchActive,
    activeStream?.pkMatchId,
    activeStream?.pkEndsAtMs,
    activeStream?.pkLeftScore,
    activeStream?.pkRightScore,
  ]);

  // Sync own stream doc Co-Host / PK / Guest / Mic & Camera metadata so VIEWERS (including late joiners) immediately see live status!
  useEffect(() => {
    if (!activeStream?.id) return;
    const unsub = onSnapshot(
      doc(db, 'liveStreams', activeStream.id),
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() as any;

        if (typeof data?.hostGiftCoinsReceived === 'number' && data.hostGiftCoinsReceived >= 0) {
          setHostGiftCoinsReceived(Math.floor(data.hostGiftCoinsReceived));
        }

        if (data?.liveGuest?.id) {
          setActiveLiveGuest(sanitizeCompactUser(data.liveGuest));
        } else if (data?.liveGuest === null) {
          setActiveLiveGuest(null);
        }

        // Viewers mirror Host's mic/camera status, 1v1 Co-Host state & one-sided opponent mute directly from Firestore
        if (!isHostRef.current) {
          if (typeof data?.isVideoOn === 'boolean') {
            setIsRemoteVideoOn(data.isVideoOn);
            if (!data.isVideoOn) setRemoteVideoReady(false);
          }
          if (typeof data?.isMicOn === 'boolean') {
            setIsRemoteMicOn(data.isMicOn);
          }
          if (typeof data?.coHostPartnerMuted === 'boolean') {
            isPartnerMutedByHostRef.current = data.coHostPartnerMuted;
            setIsPartnerMutedByHost(data.coHostPartnerMuted);
          }
          if (data?.isCoHostConnected && data?.coHostStreamId && data?.coHost?.id) {
            setCoHostState((prev) => {
              if (
                prev &&
                prev.partnerStreamId === data.coHostStreamId &&
                prev.sessionId === (data.coHostSessionId || prev.sessionId)
              ) {
                return prev;
              }
              return {
                sessionId: String(data.coHostSessionId || `cohost_${data.coHostStreamId}`),
                partnerStreamId: String(data.coHostStreamId),
                partnerHost: sanitizeCompactUser(data.coHost),
                role: data.coHostRole === 'hostB' ? 'hostB' : 'hostA',
                startedAtMs: Number(data.pkStartedAtMs || Date.now()),
              };
            });
          } else if (data?.isCoHostConnected === false) {
            setCoHostState(null);
            setIsPartnerMutedByHost(false);
          }

          if (data?.isPkMatchActive && data?.pkMatchId && typeof data?.pkEndsAtMs === 'number' && data.pkEndsAtMs > Date.now()) {
            setPkState((prev) => {
              const incomingLeft = Math.max(0, Number(data.pkLeftScore || 0));
              const incomingRight = Math.max(0, Number(data.pkRightScore || 0));
              const incomingFirst2A = Math.max(0, Number(data.pkFirst2MinCoinsA || 0));
              const incomingFirst2B = Math.max(0, Number(data.pkFirst2MinCoinsB || 0));
              const incomingContribA = sanitizePkContributors(data.pkContributorsA);
              const incomingContribB = sanitizePkContributors(data.pkContributorsB);
              if (prev && prev.matchId === data.pkMatchId) {
                return {
                  ...prev,
                  hostAScore: Math.max(prev.hostAScore, incomingLeft),
                  hostBScore: Math.max(prev.hostBScore, incomingRight),
                  hostAFirst2MinCoins: Math.max(prev.hostAFirst2MinCoins || 0, incomingFirst2A),
                  hostBFirst2MinCoins: Math.max(prev.hostBFirst2MinCoins || 0, incomingFirst2B),
                  hostAContributors:
                    incomingContribA.length >= (prev.hostAContributors?.length || 0)
                      ? incomingContribA
                      : prev.hostAContributors || [],
                  hostBContributors:
                    incomingContribB.length >= (prev.hostBContributors?.length || 0)
                      ? incomingContribB
                      : prev.hostBContributors || [],
                };
              }
              return {
                matchId: String(data.pkMatchId),
                sessionId: String(data.coHostSessionId || ''),
                status: 'active',
                startedAtMs: Number(data.pkStartedAtMs || Date.now()),
                endsAtMs: Number(data.pkEndsAtMs),
                hostAId: String(data.pkHostAId || ''),
                hostBId: String(data.pkHostBId || ''),
                hostAStreamId: String(data.pkHostAStreamId || ''),
                hostBStreamId: String(data.pkHostBStreamId || ''),
                hostAScore: incomingLeft,
                hostBScore: incomingRight,
                hostAFirst2MinCoins: incomingFirst2A,
                hostBFirst2MinCoins: incomingFirst2B,
                hostAContributors: incomingContribA,
                hostBContributors: incomingContribB,
              };
            });
          } else if (data?.isPkMatchActive === false && pkStateRef.current?.status === 'active') {
            setPkState(null);
          }
        }
      },
      () => {}
    );
    return () => unsub();
  }, [activeStream?.id]);

  // Subscribe to Partner Host's live video & audio stream while in 1v1 mode (works for BOTH Hosts & BOTH Viewers!)
  useEffect(() => {
    const partnerStreamId = coHostState?.partnerStreamId;
    const partnerHost = coHostState?.partnerHost;
    if (!partnerStreamId || !partnerHost) {
      subscribedPartnerSfuKeyRef.current = null;
      partnerStreamRef.current = null;
      setPartnerMediaStream(null);
      return;
    }

    let cancelled = false;
    subscribedPartnerSfuKeyRef.current = null;

    const subscribePartnerRtc = async (sfuSessionId: string, publishedTracks: any[], meta: any) => {
      const inferredEngine: RtcEngineId =
        meta?.rtcEngine === 'agora' ||
        meta?.rtcEngine === 'cloudflare_sfu' ||
        meta?.rtcEngine === 'builtin_webrtc'
          ? meta.rtcEngine
          : sfuSessionId.startsWith('agora:') || Boolean(meta?.agoraChannelName)
          ? 'agora'
          : sfuSessionId.startsWith('builtin_webrtc:')
          ? 'builtin_webrtc'
          : 'cloudflare_sfu';
      const effectiveSessionKey =
        sfuSessionId ||
        (meta?.agoraChannelName
          ? `agora:${meta.agoraChannelName}`
          : inferredEngine === 'builtin_webrtc'
          ? `builtin_webrtc:${partnerStreamId}`
          : '');
      const key = `${inferredEngine}:${effectiveSessionKey}:${(publishedTracks || [])
        .map((t: any) => t.trackName)
        .join(',')}`;
      if (!effectiveSessionKey && inferredEngine !== 'agora' && inferredEngine !== 'builtin_webrtc') return;
      if (subscribedPartnerSfuKeyRef.current === key) return;
      subscribedPartnerSfuKeyRef.current = key;

      try {
        const { stream, isVideoOn, isMicOn } = await liveRtcRouter.subscribeToRemoteBroadcast(
          partnerStreamId,
          partnerHost,
          {
            rtcEngine: inferredEngine,
            sfuSessionId: effectiveSessionKey,
            publishedTracks,
            isVideoOn: meta?.isVideoOn,
            isMicOn: meta?.isMicOn,
            preserveLocalHostStream: true,
            onStreamReconnected: (reconnected) => {
              if (cancelled) return;
              partnerStreamRef.current = reconnected;
              setPartnerMediaStream(reconnected);
              setPartnerTrackTick((t) => t + 1);
              attachStreamToVideoSafely(partnerVideoRef.current, reconnected, true, true);
            },
            onTrackAdded: (_track, updatedStream) => {
              if (cancelled) return;
              partnerStreamRef.current = updatedStream;
              setPartnerMediaStream(updatedStream);
              setPartnerTrackTick((t) => t + 1);
            },
          },
          (st) => {
            if (!cancelled) {
              setPartnerIsVideoOn(st.isVideoOn);
              setPartnerIsMicOn(st.isMicOn);
            }
          }
        );
        if (cancelled) return;
        partnerStreamRef.current = stream;
        setPartnerMediaStream(stream);
        setPartnerTrackTick((t) => t + 1);
        setPartnerIsVideoOn(isVideoOn);
        setPartnerIsMicOn(isMicOn);
        attachStreamToVideoSafely(partnerVideoRef.current, stream, true, true);
        // Apply current host's one-sided opponent mute immediately upon connecting to partner RTC
        const initialMute =
          isPartnerMutedByHostRef.current || (activeRole === 'viewer' && isRemoteAudioMuted);
        liveRtcRouter.setViewerAudioMuted(partnerStreamId, initialMute);
        if (!initialMute) {
          liveRtcRouter.resumeViewerAudio(partnerStreamId);
        }
      } catch {
        subscribedPartnerSfuKeyRef.current = null;
      }
    };

    const handlePartnerTrackEvent = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (!detail || detail.streamId !== partnerStreamId || !detail.stream) return;
      partnerStreamRef.current = detail.stream;
      setPartnerMediaStream(detail.stream);
      setPartnerTrackTick((t) => t + 1);
      if (detail.mediaType === 'video' && detail.action === 'unpublished') {
        setPartnerVideoReady(false);
      }
    };
    window.addEventListener('alphamate-live-remote-track', handlePartnerTrackEvent);

    let partnerDocSeen = false;
    const unsubPartnerDoc = onSnapshot(
      doc(db, 'liveStreams', partnerStreamId),
      (snap) => {
        if (cancelled) return;
        if (!snap.exists()) {
          if (partnerDocSeen && isHostRef.current && activeStream?.id) {
            setCoHostState(null);
            coHostStateRef.current = null;
            setPkState(null);
            pkStateRef.current = null;
            void persistOwnLiveCoHostState(activeStream.id, null);
            announceLiveDiscoveryState(null, null);
            showToast(`${partnerHost.displayName} ended their live stream.`);
          }
          return;
        }
        partnerDocSeen = true;
        const data = snap.data() as any;
        if (data?.isActive === false && isHostRef.current && activeStream?.id) {
          setCoHostState(null);
          coHostStateRef.current = null;
          setPkState(null);
          pkStateRef.current = null;
          void persistOwnLiveCoHostState(activeStream.id, null);
          announceLiveDiscoveryState(null, null);
          showToast(`${partnerHost.displayName} ended their live stream.`);
          return;
        }
        setPartnerIsVideoOn(data.isVideoOn !== false);
        setPartnerIsMicOn(data.isMicOn !== false);

        // Belt-and-suspenders PK score sync from partner host doc
        if (data?.pkMatchId && pkStateRef.current?.matchId === data.pkMatchId) {
          const pLeft = Math.max(0, Number(data.pkLeftScore || 0));
          const pRight = Math.max(0, Number(data.pkRightScore || 0));
          setPkState((prev) => {
            if (!prev || prev.matchId !== data.pkMatchId) return prev;
            if (pLeft <= prev.hostAScore && pRight <= prev.hostBScore) return prev;
            return {
              ...prev,
              hostAScore: Math.max(prev.hostAScore, pLeft),
              hostBScore: Math.max(prev.hostBScore, pRight),
            };
          });
        }

        const hasAgora =
          data.rtcEngine === 'agora' ||
          Boolean(data.agoraChannelName) ||
          String(data.sfuSessionId || '').startsWith('agora:');
        const hasBuiltin =
          data.rtcEngine === 'builtin_webrtc' ||
          String(data.sfuSessionId || '').startsWith('builtin_webrtc:');
        if (
          (data.sfuSessionId && Array.isArray(data.publishedTracks) && data.publishedTracks.length > 0) ||
          hasAgora ||
          hasBuiltin
        ) {
          void subscribePartnerRtc(
            data.sfuSessionId ||
              (data.agoraChannelName
                ? `agora:${data.agoraChannelName}`
                : hasBuiltin
                ? `builtin_webrtc:${partnerStreamId}`
                : ''),
            Array.isArray(data.publishedTracks) ? data.publishedTracks : [],
            data
          );
        }
      },
      () => {}
    );

    return () => {
      cancelled = true;
      window.removeEventListener('alphamate-live-remote-track', handlePartnerTrackEvent);
      unsubPartnerDoc();
      subscribedPartnerSfuKeyRef.current = null;
      partnerStreamRef.current = null;
      setPartnerMediaStream(null);
      setPartnerVideoReady(false);
      detachVideoElementSafely(partnerVideoRef.current);
      void liveRtcRouter.unsubscribeFromRemoteBroadcast(partnerStreamId).catch(() => {});
    };
  }, [coHostState?.partnerStreamId, coHostState?.partnerHost?.id, activeStream?.id, attachStreamToVideoSafely, detachVideoElementSafely]);

  // Dedicated bidirectional audio playback for 1v1 / PK Partner Host (Host A <-> Host B <-> BOTH Viewers).
  // Guarantees:
  // 1. Single clean audio path: Agora SDK manages Agora streams (zero double-playback echo), DOM <audio> manages SFU streams.
  // 2. Full autoplay recovery for Host A (who received cohost_accept without a tap): listens for any pointer/touch/click gesture,
  //    track unmute, and surfaces the 1-tap unmute banner if the browser blocks initial playback.
  // 3. Respects Host's one-sided Opponent Mute for Host + own Viewers without touching Opponent's side.
  useEffect(() => {
    if (!isInCoHost1v1 || !coHostState?.partnerStreamId) return;
    const partnerStreamId = coHostState.partnerStreamId;
    const shouldMute = isPartnerMutedByHost || (activeRole === 'viewer' && isRemoteAudioMuted);

    // Enforce mute/unmute on Agora remote audio track immediately
    liveRtcRouter.setViewerAudioMuted(partnerStreamId, shouldMute);

    const audioEl = partnerAudioRef.current;
    const isAgoraManaged = liveRtcRouter.isStreamAudioManagedByEngine(partnerStreamId);

    if (isAgoraManaged) {
      if (audioEl) {
        audioEl.muted = true;
        audioEl.pause();
        audioEl.srcObject = null;
        audioEl.dataset.attachedAudioSig = '';
      }
      if (!shouldMute) {
        liveRtcRouter.resumeViewerAudio(partnerStreamId);
      }
      const onUnlockAgora = () => {
        if (!shouldMute) {
          liveRtcRouter.setViewerAudioMuted(partnerStreamId, false);
          liveRtcRouter.resumeViewerAudio(partnerStreamId);
          setAutoplayBlocked(false);
        }
      };
      window.addEventListener('alphamate-unlock-live-audio', onUnlockAgora);
      window.addEventListener('pointerdown', onUnlockAgora, { passive: true });
      window.addEventListener('touchstart', onUnlockAgora, { passive: true });
      window.addEventListener('click', onUnlockAgora, { passive: true });
      return () => {
        window.removeEventListener('alphamate-unlock-live-audio', onUnlockAgora);
        window.removeEventListener('pointerdown', onUnlockAgora);
        window.removeEventListener('touchstart', onUnlockAgora);
        window.removeEventListener('click', onUnlockAgora);
      };
    }

    const source = partnerMediaStream || partnerStreamRef.current;
    if (!audioEl || !source) return;

    const syncPartnerAudio = () => {
      const liveAudioTracks = source.getAudioTracks().filter((t) => t.readyState === 'live');
      liveAudioTracks.forEach((t) => {
        t.enabled = !shouldMute;
      });
      const audioSig = liveAudioTracks.map((t) => t.id).join(',');
      const prevSig = audioEl.dataset.attachedAudioSig || '';
      if (liveAudioTracks.length > 0 && (prevSig !== audioSig || !audioEl.srcObject)) {
        audioEl.srcObject = new MediaStream(liveAudioTracks);
        audioEl.dataset.attachedAudioSig = audioSig;
      }
      audioEl.autoplay = !shouldMute;
      audioEl.muted = shouldMute;
      audioEl.volume = shouldMute ? 0 : 1;
      if (shouldMute) {
        audioEl.pause();
      }
      return liveAudioTracks.length > 0;
    };

    const attemptPlay = () => {
      if (shouldMute) return;
      if (!syncPartnerAudio()) return;
      audioEl.muted = false;
      audioEl.volume = 1;
      audioEl
        .play()
        .then(() => setAutoplayBlocked(false))
        .catch(() => setAutoplayBlocked(true));
    };

    const onAddTrack = () => {
      syncPartnerAudio();
      attemptPlay();
    };
    const onPlaying = () => setAutoplayBlocked(false);
    const onUnlockGesture = () => {
      if (shouldMute) return;
      if (audioEl.paused || !audioEl.srcObject) {
        attemptPlay();
      }
    };

    syncPartnerAudio();
    const tracks = source.getAudioTracks();
    tracks.forEach((t) => t.addEventListener('unmute', attemptPlay));
    source.addEventListener('addtrack', onAddTrack);
    audioEl.addEventListener('canplay', attemptPlay);
    audioEl.addEventListener('playing', onPlaying);
    window.addEventListener('alphamate-unlock-live-audio', onUnlockGesture);
    window.addEventListener('pointerdown', onUnlockGesture, { passive: true });
    window.addEventListener('touchstart', onUnlockGesture, { passive: true });
    window.addEventListener('click', onUnlockGesture, { passive: true });
    attemptPlay();

    return () => {
      source.removeEventListener('addtrack', onAddTrack);
      tracks.forEach((t) => t.removeEventListener('unmute', attemptPlay));
      audioEl.removeEventListener('canplay', attemptPlay);
      audioEl.removeEventListener('playing', onPlaying);
      window.removeEventListener('alphamate-unlock-live-audio', onUnlockGesture);
      window.removeEventListener('pointerdown', onUnlockGesture);
      window.removeEventListener('touchstart', onUnlockGesture);
      window.removeEventListener('click', onUnlockGesture);
      audioEl.pause();
      audioEl.srcObject = null;
      audioEl.dataset.attachedAudioSig = '';
    };
  }, [
    isInCoHost1v1,
    coHostState?.partnerStreamId,
    isPartnerMutedByHost,
    activeRole,
    isRemoteAudioMuted,
    partnerMediaStream,
    partnerTrackTick,
  ]);

  // Exact 5-Minute PK Match Countdown Timer, 2x/3x Clock Tick & Winner + Spinning MVP Announcement
  useEffect(() => {
    if (!pkState || pkState.status !== 'active') {
      setPkRemainingSec(0);
      return;
    }

    const updateCountdown = () => {
      const nowMs = Date.now();
      setPkClockNowMs(nowMs);
      const remaining = Math.max(0, Math.ceil((pkState.endsAtMs - nowMs) / 1000));
      setPkRemainingSec(remaining);
      if (remaining <= 0) {
        const latest = pkStateRef.current;
        const leftScore = latest?.hostAScore ?? pkState.hostAScore;
        const rightScore = latest?.hostBScore ?? pkState.hostBScore;
        const hostAName =
          coHostStateRef.current?.role === 'hostA'
            ? activeStream?.host?.displayName || 'Host A'
            : coHostStateRef.current?.partnerHost?.displayName || 'Host A';
        const hostBName =
          coHostStateRef.current?.role === 'hostB'
            ? activeStream?.host?.displayName || 'Host B'
            : coHostStateRef.current?.partnerHost?.displayName || 'Host B';
        const isDraw = leftScore === rightScore;
        const winnerSide: 'left' | 'right' | 'draw' = isDraw
          ? 'draw'
          : leftScore > rightScore
          ? 'left'
          : 'right';
        const winnerName = leftScore > rightScore ? hostAName : hostBName;
        const mvpContributor: PkMatchContributor | null =
          winnerSide === 'left'
            ? latest?.hostAContributors?.[0] || null
            : winnerSide === 'right'
            ? latest?.hostBContributors?.[0] || null
            : null;

        const resultPayload = {
          matchId: latest?.matchId || pkState.matchId,
          winnerName,
          leftHostName: hostAName,
          rightHostName: hostBName,
          winnerSide,
          isDraw,
          leftScore,
          rightScore,
          mvpContributor,
        };

        showPkResultCelebration(resultPayload);
        setPkState(null);
        pkStateRef.current = null;
        setHostExitModalMode((prev) => (prev === 'pk' ? null : prev));
        if (isHostRef.current && activeStream?.id) {
          void persistOwnLivePkState(activeStream.id, null, Boolean(coHostStateRef.current));
          announceLiveDiscoveryState(coHostStateRef.current, null);
          const targetStreams = Array.from(
            new Set([latest?.hostAStreamId || pkState.hostAStreamId, latest?.hostBStreamId || pkState.hostBStreamId].filter(Boolean))
          );
          targetStreams.forEach((sid) => {
            void sendLiveSignalToStream(sid, 'pk_result', {
              eventId: `pk_res_${resultPayload.matchId}`,
              ...resultPayload,
              sentAtMs: Date.now(),
            });
          });
        }
        return false;
      }
      return true;
    };

    if (!updateCountdown()) return;
    const interval = setInterval(() => {
      if (!updateCountdown()) {
        clearInterval(interval);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [
    pkState?.matchId,
    pkState?.endsAtMs,
    pkState?.status,
    activeStream?.id,
    activeStream?.host?.displayName,
    showPkResultCelebration,
  ]);

  // Real-time viewer presence & accurate viewer list (WebSocket + Firestore liveStreams/{id}/viewers)
  useEffect(() => {
    const streamId = activeStream?.id;
    if (!streamId) return;
    const uid = auth.currentUser?.uid || currentUser.id;
    const profile: RealtimeViewerProfile = {
      id: uid,
      uniqueId: currentUser.uniqueId || uid,
      username: currentUser.username || currentUser.displayName,
      displayName: currentUser.displayName,
      avatar: currentUser.avatar,
      level: currentUser.level,
      vipTier: currentUser.vipTier,
      countryFlag: currentUser.countryFlag,
      isVerified: currentUser.isVerified,
      isHost: activeStream.host?.id === uid,
      joinedAtMs: Date.now(),
    };

    realtimeSocket.joinRoom('live', streamId, profile, totalHeartCount);
    joinLiveStreamViewer(streamId, profile).catch(() => {});

    let cancelled = false;
    seenLiveViewerIdsRef.current = new Set([uid]);
    liveViewersSeededRef.current = false;

    const postLiveAiWelcome = (targetName: string, targetUid: string, isSelf: boolean, vipTier = 0) => {
      if (!GEMINI_CHATBOT_ENABLED) return;
      const welcomeKey = `live:${streamId}:${targetUid}`;
      if (hasWelcomedInSession(welcomeKey)) return;
      if (!isSelf) {
        const now = Date.now();
        if (now - lastLiveRemoteWelcomeAtRef.current < 8000) return;
        lastLiveRemoteWelcomeAtRef.current = now;
      }
      markWelcomedInSession(welcomeKey);
      requestGeminiWelcome({
        userName: targetName || 'Friend',
        roomType: 'live',
        roomTitle: activeStream.title || '',
        hostName: activeStream.host?.displayName || '',
        isSelf,
        vipTier,
      })
        .then(({ text }) => {
          if (cancelled || !text) return;
          const nowMs = Date.now();
          setComments((prev) => [
            ...prev.slice(-149),
            {
              id: `ai_welcome_${streamId}_${targetUid}_${nowMs}`,
              senderId: GEMINI_ASSISTANT_USER_ID,
              user: GEMINI_ASSISTANT_NAME,
              avatar: GEMINI_ASSISTANT_AVATAR,
              text,
              vipLevel: 0,
              level: 0,
              isAiBot: true,
              createdAtMs: nowMs,
            },
          ]);
        })
        .catch((err) => {
          console.warn('[Gemini Live Welcome]', err?.message || err);
        });
    };

    // Welcome the current user automatically on entering the Live Stream
    postLiveAiWelcome(currentUser.displayName || 'Friend', uid, true, currentUser.vipTier ?? 0);

    const heartbeatTimer = setInterval(() => {
      joinLiveStreamViewer(streamId, profile).catch(() => {});
    }, 25_000);

    const unsubWsRoom = realtimeSocket.onRoomEvent('live', streamId, (ev) => {
      if (ev.type === 'room:state_init' || ev.type === 'room:viewers') {
        const incomingViewers = Array.isArray(ev.viewers) ? ev.viewers : [];
        setWsViewers(incomingViewers);
        if (ev.type === 'room:state_init' || !liveViewersSeededRef.current) {
          liveViewersSeededRef.current = true;
          incomingViewers.forEach((v) => {
            if (v?.id) seenLiveViewerIdsRef.current.add(v.id);
          });
        } else {
          for (const v of incomingViewers) {
            if (!v?.id || v.id === uid || seenLiveViewerIdsRef.current.has(v.id)) continue;
            seenLiveViewerIdsRef.current.add(v.id);
            const nowMs = Date.now();
            setComments((prev) => [
              ...prev.slice(-149),
              {
                id: `join_${streamId}_${v.id}_${nowMs}`,
                senderId: v.id,
                user: v.displayName || 'Viewer',
                avatar: v.avatar,
                text: 'joined the live stream ✨',
                vipLevel: Number(v.vipTier || 0),
                level: Number(v.level || 0),
                isEntryNotice: true,
                createdAtMs: nowMs,
              },
            ]);
            postLiveAiWelcome(v.displayName || 'Viewer', v.id, false, Number(v.vipTier || 0));
            break;
          }
        }
      } else if (
        ev.type === 'room:signal' &&
        (ev.signal?.type === 'stream_ended' || ev.signal?.type === 'host_left') &&
        !isHost
      ) {
        setIsBroadcastEnded(true);
      } else if (
        ev.type === 'room:signal' &&
        ev.roomId === streamId &&
        ev.signal?.type === 'gift_combo' &&
        ev.senderId !== (auth.currentUser?.uid || currentUser.id)
      ) {
        const sig = ev.signal;
        const localNow = Date.now();
        const wsEventId =
          String(sig.eventId || '').trim() || `ws_gift_${streamId}_${ev.senderId}_${localNow}`;
        // Live WebSocket room signals are never replayed from history — immune to device clock skew!
        if (sig.gift && !seenLiveGiftEventIdsRef.current.has(wsEventId)) {
          seenLiveGiftEventIdsRef.current.add(wsEventId);
          const incomingGift = sig.gift as Gift;
          const resolvedGift = resolveGiftWithOfficialCatalog(
            { gift: incomingGift },
            publishedCatalogGiftsRef.current
          );
          enqueueLiveGiftAnimation({
            id: wsEventId,
            gift: resolvedGift,
            senderName: String(sig.senderName || 'Viewer'),
            senderAvatar: sig.senderAvatar ? String(sig.senderAvatar) : undefined,
            senderVipTier: Number(sig.senderVipTier || 1),
            recipientName: String(sig.recipientName || activeStream.host.displayName || 'Host'),
            comboCount: Number(sig.comboCount || 1),
            quantity: Number(sig.quantity || 1),
            timestamp: localNow,
            streamId,
          });
        }
      } else if (
        ev.type === 'room:signal' &&
        ev.roomId === streamId &&
        ev.signal?.type === 'live_music_sync' &&
        ev.senderId !== (auth.currentUser?.uid || currentUser.id)
      ) {
        const sig = ev.signal;
        applyIncomingLiveMusicSnapshot({
          isMusicPlaying: Boolean(sig.isPlaying),
          musicTrack: sig.track || null,
          musicStartedAtMs: Number(sig.startedAtMs || sig.sentAtMs || Date.now()),
          musicPositionSec: Math.max(0, Number(sig.positionSec) || 0),
          musicQueue: Array.isArray(sig.queue) ? sig.queue : [],
          musicLoop: Boolean(sig.loop),
          musicUpdatedBy: String(sig.updatedBy || ''),
        });
      } else if (
        ev.type === 'room:signal' &&
        ev.roomId === streamId &&
        ev.signal?.type === 'live_music_request' &&
        ev.signal.track
      ) {
        const sig = ev.signal;
        const reqId = String(sig.requestId || `lmreq_${Date.now()}`);
        const reqTrack = sig.track as PartyMusicTrack;
        setLiveSongRequests((prev) => {
          if (prev.some((r) => r.id === reqId)) return prev;
          return [
            {
              id: reqId,
              track: reqTrack,
              requesterId: String(sig.requesterId || ev.senderId || ''),
              requesterName: String(sig.requesterName || 'Viewer'),
              requestedAtMs: Number(sig.requestedAtMs || Date.now()),
            },
            ...prev,
          ].slice(0, 12);
        });
        if (isHostRef.current) {
          showToast(`🎵 ${String(sig.requesterName || 'Viewer')} requested "${reqTrack.title}"`);
        }
      } else if (
        ev.type === 'room:signal' &&
        ev.roomId === streamId &&
        ev.signal?.type &&
        [
          'cohost_invite',
          'cohost_accept',
          'cohost_reject',
          'cohost_end',
          'cohost_partner_mute',
          'live_media_state',
          'pk_request',
          'pk_accept',
          'pk_reject',
          'pk_score',
          'pk_result',
          'pk_end',
          'guest_invite',
          'guest_accept',
          'guest_reject',
          'guest_end',
        ].includes(String(ev.signal.type))
      ) {
        handleIncomingLiveSignal(
          ev.signal.type as LiveCoHostSignalType,
          ev.signal,
          ev.signal.signalId ? String(ev.signal.signalId) : undefined,
          Date.now()
        );
      } else if (
        ev.type === 'room:signal' &&
        ev.roomId === streamId &&
        ev.signal?.type === 'multi_guest_invite' &&
        ev.signal.invite
      ) {
        const incoming = ev.signal.invite as LiveGuestInvite;
        const myAuthUid = auth.currentUser?.uid || currentUser.id;
        if (
          !isHostRef.current &&
          (incoming.inviteeId === myAuthUid || incoming.inviteeId === currentUser.id)
        ) {
          setGuestInviteAcceptError(null);
          setWsIncomingGuestInvite({ ...incoming, status: 'pending' });
        }
      } else if (
        ev.type === 'room:signal' &&
        ev.roomId === streamId &&
        ev.signal?.type === 'multi_guest_invite_cancelled'
      ) {
        const myAuthUid = auth.currentUser?.uid || currentUser.id;
        if (ev.signal.inviteeId === myAuthUid || ev.signal.inviteeId === currentUser.id) {
          setGuestInviteAcceptError(null);
          setWsIncomingGuestInvite(null);
        }
      } else if (
        ev.type === 'room:signal' &&
        ev.roomId === streamId &&
        ev.signal?.type === 'multi_guest_accepted' &&
        ev.signal.seat
      ) {
        const incomingSeat = ev.signal.seat as LiveGuestSeat;
        if (typeof incomingSeat.slotIndex === 'number' && incomingSeat.userId) {
          setLiveGuests((prev) => {
            if (prev.some((g) => g.userId === incomingSeat.userId)) return prev;
            const filtered = prev.filter((g) => g.slotIndex !== incomingSeat.slotIndex);
            return [...filtered, incomingSeat].sort((a, b) => a.slotIndex - b.slotIndex);
          });
        }
      } else if (
        ev.type === 'room:signal' &&
        ev.roomId === streamId &&
        ev.signal?.type === 'multi_guest_rtc_ready' &&
        ev.signal.userId
      ) {
        const sig = ev.signal;
        const targetUid = String(sig.userId);
        const sentAtMs = Number(sig.sentAtMs || Date.now());
        const prevCached = guestRtcSignalCacheRef.current.get(targetUid);
        guestRtcSignalCacheRef.current.set(targetUid, {
          ...prevCached,
          ...(sig.publishStreamId ? { publishStreamId: String(sig.publishStreamId) } : {}),
          ...(sig.rtcEngine === 'agora' ||
          sig.rtcEngine === 'cloudflare_sfu' ||
          sig.rtcEngine === 'builtin_webrtc'
            ? { rtcEngine: sig.rtcEngine }
            : {}),
          ...(typeof sig.sfuSessionId === 'string' && sig.sfuSessionId
            ? { sfuSessionId: sig.sfuSessionId }
            : {}),
          ...(typeof sig.agoraChannelName === 'string' && sig.agoraChannelName
            ? { agoraChannelName: sig.agoraChannelName }
            : {}),
          ...(Array.isArray(sig.publishedTracks) && sig.publishedTracks.length > 0
            ? { publishedTracks: sig.publishedTracks }
            : {}),
          ...(typeof sig.isMicOn === 'boolean' ? { isMicOn: sig.isMicOn } : {}),
          ...(typeof sig.isVideoOn === 'boolean' ? { isVideoOn: sig.isVideoOn } : {}),
          sentAtMs: Math.max(sentAtMs, prevCached?.sentAtMs || 0),
        });
        setLiveGuests((prev) =>
          prev.map((g) => {
            if (g.userId !== targetUid) return g;
            return {
              ...g,
              ...(sig.publishStreamId ? { publishStreamId: String(sig.publishStreamId) } : {}),
              ...(sig.rtcEngine === 'agora' ||
              sig.rtcEngine === 'cloudflare_sfu' ||
              sig.rtcEngine === 'builtin_webrtc'
                ? { rtcEngine: sig.rtcEngine }
                : {}),
              ...(typeof sig.sfuSessionId === 'string' && sig.sfuSessionId
                ? { sfuSessionId: sig.sfuSessionId }
                : {}),
              ...(typeof sig.agoraChannelName === 'string' && sig.agoraChannelName
                ? { agoraChannelName: sig.agoraChannelName }
                : {}),
              ...(Array.isArray(sig.publishedTracks) && sig.publishedTracks.length > 0
                ? { publishedTracks: sig.publishedTracks }
                : {}),
              ...(typeof sig.isMicOn === 'boolean' && !g.hostMicLocked ? { isMicOn: sig.isMicOn } : {}),
              ...(typeof sig.isVideoOn === 'boolean' && !g.hostCameraLocked
                ? { isVideoOn: sig.isVideoOn }
                : {}),
              connectionStatus: 'connected',
              updatedAtMs: Math.max(sentAtMs, g.updatedAtMs || 0),
            };
          })
        );
      } else if (
        ev.type === 'room:signal' &&
        ev.roomId === streamId &&
        ev.signal?.type === 'multi_guest_media_state' &&
        ev.signal.userId
      ) {
        const sig = ev.signal;
        const targetUid = String(sig.userId);
        const sentAtMs = Number(sig.sentAtMs || Date.now());
        const prevCached = guestRtcSignalCacheRef.current.get(targetUid);
        if (prevCached) {
          guestRtcSignalCacheRef.current.set(targetUid, {
            ...prevCached,
            ...(typeof sig.isMicOn === 'boolean' ? { isMicOn: sig.isMicOn } : {}),
            ...(typeof sig.isVideoOn === 'boolean' ? { isVideoOn: sig.isVideoOn } : {}),
            sentAtMs: Math.max(sentAtMs, prevCached.sentAtMs),
          });
        }
        setLiveGuests((prev) =>
          prev.map((g) => {
            if (g.userId !== targetUid) return g;
            return {
              ...g,
              ...(typeof sig.isMicOn === 'boolean' && !g.hostMicLocked ? { isMicOn: sig.isMicOn } : {}),
              ...(typeof sig.isVideoOn === 'boolean' && !g.hostCameraLocked
                ? { isVideoOn: sig.isVideoOn }
                : {}),
              updatedAtMs: Math.max(sentAtMs, g.updatedAtMs || 0),
            };
          })
        );
      } else if (
        ev.type === 'room:signal' &&
        ev.roomId === streamId &&
        ev.signal?.type === 'multi_guest_left' &&
        ev.signal.userId
      ) {
        guestRtcSignalCacheRef.current.delete(String(ev.signal.userId));
      } else if (
        ev.type === 'room:signal' &&
        ev.roomId === streamId &&
        ev.signal?.type === 'multi_guest_rtc_sync_request'
      ) {
        // If we are an active local Guest publisher, immediately re-announce our live RTC metadata
        if (myActiveGuestRtcAnnounceRef.current) {
          myActiveGuestRtcAnnounceRef.current();
        }
      } else if (
        ev.type === 'room:signal' &&
        ev.roomId === streamId &&
        ev.signal?.type === 'chat_cleared'
      ) {
        latestRemoteMsgIdsRef.current.forEach((id) => ignoredHistoricalMsgIdsRef.current.add(id));
        setComments((prev) => {
          prev.forEach((c) => {
            if (c.id) ignoredHistoricalMsgIdsRef.current.add(c.id);
          });
          return [];
        });
      }
    });

    const unsubFirestoreViewers = subscribeToLiveStreamViewers(streamId, (list) => {
      setFirestoreViewers(list);
    });

    const handleLeavePage = () => {
      leaveLiveStreamViewer(streamId, uid).catch(() => {});
    };
    window.addEventListener('pagehide', handleLeavePage);

    return () => {
      cancelled = true;
      clearInterval(heartbeatTimer);
      window.removeEventListener('pagehide', handleLeavePage);
      unsubWsRoom();
      unsubFirestoreViewers();
      realtimeSocket.leaveRoom('live', streamId);
      leaveLiveStreamViewer(streamId, uid).catch(() => {});
    };
    // CRITICAL: Do NOT include liveRefreshTick here — refreshing playback must NEVER trigger
    // explicit realtimeSocket.leaveRoom('live', streamId) which would end the host's stream!
  }, [activeStream?.id, currentUser.id, isHost]);

  const realViewersList: User[] = useMemo(() => {
    if (!activeStream) return [];
    const byId = new Map<string, User>();
    const addEntry = (raw: any) => {
      if (!raw?.id || byId.has(raw.id)) return;
      byId.set(raw.id, {
        id: raw.id,
        uniqueId: raw.uniqueId || raw.id,
        username: raw.username || (raw.displayName || 'viewer').replace(/\s+/g, '_'),
        displayName: raw.displayName || 'Viewer',
        avatar: safeImageSrc(raw.avatar, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL,
        bio: 'Alpha Mate live viewer',
        followersCount: 0,
        followingCount: 0,
        likesCount: 0,
        level: Number(raw.level ?? 0),
        xp: 0,
        nextLevelXp: 50000,
        vipTier: Number(raw.vipTier ?? 0),
        countryFlag: raw.countryFlag,
        coins: 0,
        diamonds: 0,
        isVerified: Boolean(raw.isVerified),
        isHost: raw.id === activeStream.host?.id || Boolean(raw.isHost),
      });
    };
    if (activeStream.host) addEntry({ ...activeStream.host, isHost: true });
    wsViewers.forEach(addEntry);
    firestoreViewers.forEach(addEntry);
    const selfId = auth.currentUser?.uid || currentUser.id;
    if (selfId) {
      addEntry({ ...currentUser, id: selfId, isHost: selfId === activeStream.host?.id });
    }
    return Array.from(byId.values());
  }, [activeStream, wsViewers, firestoreViewers, currentUser]);

  useEffect(() => {
    if (!activeStream?.id) return;
    const count = Math.max(1, realViewersList.length);
    setViewerCount(count);
    if (isHost && activeStream.viewerCount !== count) {
      updateLiveStreamFields(activeStream.id, { viewerCount: count }).catch(() => {});
    }
  }, [activeStream?.id, realViewersList.length, isHost]);

  // Real-time heart counter and incoming double-tap reactions.
  useEffect(() => {
    if (!activeStream?.id) return;
    const offCount = subscribeToLiveHeartCount('live', activeStream.id, setRawHeartCount, (e) => console.warn('[Live hearts]', e));
    const offEvents = subscribeToLiveHeartEvents('live', activeStream.id, (event) => {
      if (event.senderId !== auth.currentUser?.uid) {
        spawnHeart();
        spawnHeart();
      }
    }, (e) => console.warn('[Live heart events]', e));
    return () => { offCount(); offEvents(); };
  }, [activeStream?.id, liveRefreshTick]);

  // =========================================================================
  // STRICT CLOUDFLARE REALTIME SFU PIPELINE: HOST PUBLISHING VS VIEWER SUBSCRIPTION
  // =========================================================================
  useEffect(() => {
    if (!activeStream) return;
    let isMounted = true;

    const handlePageHide = () => {
      if (activeRole === 'host') {
        detachVideoElementSafely(hostVideoRef.current);
        realtimeSocket.sendRoomSignal('live', activeStream.id, { type: 'stream_ended' });
        realtimeSocket.removeLiveStream(activeStream.id);
        liveRtcRouter.stopHostBroadcast(activeStream.id, true).catch(() => {});
        deleteLiveStreamFromFirestore(activeStream.id).catch(() => {});
      } else {
        detachVideoElementSafely(remoteVideoRef.current);
        liveRtcRouter.unsubscribeFromRemoteBroadcast(activeStream.id, true).catch(() => {});
      }
    };
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('beforeunload', handlePageHide);

    if (activeRole === 'viewer') {
      // STRICT VIEWER MODE: Camera & mic are NEVER acquired unless currently seated as a Live Guest.
      if (!myGuestSeatRef.current) {
        p2pStreamingEngine.stopLocalMediaStream();
      }
      setStreamStatus('connecting');
      setStreamError(null);
      subscribedSfuKeyRef.current = null;
      remoteStreamRef.current = null;

      let viewerAutoRetryTimer: ReturnType<typeof setTimeout> | null = null;
      let viewerRetryCount = 0;

      const attemptViewerSubscribe = async (sfuSessionId: string, publishedTracks: any[], meta?: any) => {
        const inferredEngine: RtcEngineId =
          meta?.rtcEngine === 'agora' ||
          meta?.rtcEngine === 'cloudflare_sfu' ||
          meta?.rtcEngine === 'builtin_webrtc'
            ? meta.rtcEngine
            : sfuSessionId.startsWith('agora:') || Boolean(meta?.agoraChannelName)
            ? 'agora'
            : sfuSessionId.startsWith('builtin_webrtc:')
            ? 'builtin_webrtc'
            : 'cloudflare_sfu';
        const effectiveSessionKey =
          sfuSessionId ||
          (meta?.agoraChannelName
            ? `agora:${meta.agoraChannelName}`
            : inferredEngine === 'builtin_webrtc'
            ? `builtin_webrtc:${activeStream.id}`
            : '');
        const trackKey = `${inferredEngine}:${effectiveSessionKey}:${(publishedTracks || []).map((t) => t.trackName).join(',')}`;
        if (subscribedSfuKeyRef.current === trackKey) return;
        subscribedSfuKeyRef.current = trackKey;
        if (viewerAutoRetryTimer) {
          clearTimeout(viewerAutoRetryTimer);
          viewerAutoRetryTimer = null;
        }
        setStreamStatus('connecting');
        setStreamError(null);

        try {
          const { stream, isVideoOn, isMicOn } = await liveRtcRouter.subscribeToRemoteBroadcast(
            activeStream.id,
            activeStream.host,
            {
              rtcEngine: inferredEngine,
              sfuSessionId: effectiveSessionKey,
              publishedTracks,
              isVideoOn: meta?.isVideoOn,
              isMicOn: meta?.isMicOn,
              preserveLocalHostStream: Boolean(myGuestSeatRef.current),
              onConnectionStateChange: (connState) => {
                if (!isMounted) return;
                if (connState === 'disconnected' || connState === 'connecting' || connState === 'reconnecting') {
                  setStreamStatus('connecting');
                  setStreamError(null);
                } else if (connState === 'connected') {
                  viewerRetryCount = 0;
                  setStreamStatus('live');
                  setStreamError(null);
                } else if (connState === 'failed') {
                  setStreamStatus('error');
                  setStreamError('Network Error — Alpha Mate could not reconnect. Tap Retry.');
                }
              },
              onStreamReconnected: (reconnectedStream) => {
                if (!isMounted) return;
                remoteStreamRef.current = reconnectedStream;
                setRemoteMediaStream(reconnectedStream);
                setRemoteTrackTick((t) => t + 1);
                setStreamStatus('live');
                setStreamError(null);
                attachStreamToVideoSafely(remoteVideoRef.current, reconnectedStream, true, true);
              },
              onTrackAdded: (_track, updatedStream) => {
                if (!isMounted) return;
                remoteStreamRef.current = updatedStream;
                setRemoteMediaStream(updatedStream);
                setRemoteTrackTick((t) => t + 1);
                attachStreamToVideoSafely(remoteVideoRef.current, updatedStream, true, true);
              },
            },
            (state) => {
              if (isMounted) {
                setIsRemoteVideoOn(state.isVideoOn);
                setIsRemoteMicOn(state.isMicOn);
              }
            }
          );

          if (!isMounted) return;
          viewerRetryCount = 0;
          remoteStreamRef.current = stream;
          setRemoteMediaStream(stream);
          setRemoteTrackTick((t) => t + 1);
          setIsRemoteVideoOn(isVideoOn);
          setIsRemoteMicOn(isMicOn);
          setStreamStatus('live');

          attachStreamToVideoSafely(remoteVideoRef.current, stream, true, true);
        } catch {
          if (!isMounted) return;
          subscribedSfuKeyRef.current = null;
          if (viewerRetryCount < 6) {
            viewerRetryCount += 1;
            setStreamStatus('connecting');
            setStreamError(null);
            const delay = Math.min(4500, 1400 * viewerRetryCount);
            viewerAutoRetryTimer = setTimeout(() => {
              if (!isMounted) return;
              void attemptViewerSubscribe(sfuSessionId, publishedTracks, meta);
            }, delay);
          } else {
            setStreamStatus('error');
            setStreamError('Live video connection timed out. Tap Retry.');
          }
        }
      };

      // Subscribe immediately if activeStream already carries SFU, Agora, or Built-in WebRTC session metadata
      if (
        (activeStream.sfuSessionId && activeStream.publishedTracks?.length) ||
        activeStream.rtcEngine === 'agora' ||
        activeStream.rtcEngine === 'builtin_webrtc' ||
        String(activeStream.sfuSessionId || '').startsWith('builtin_webrtc:') ||
        activeStream.agoraChannelName
      ) {
        attemptViewerSubscribe(
          activeStream.sfuSessionId ||
            (activeStream.agoraChannelName
              ? `agora:${activeStream.agoraChannelName}`
              : activeStream.rtcEngine === 'builtin_webrtc'
              ? `builtin_webrtc:${activeStream.id}`
              : ''),
          activeStream.publishedTracks || [],
          activeStream
        );
      }

      let firestoreDocSeen = false;
      const unsubDoc = onSnapshot(doc(db, 'liveStreams', activeStream.id), (snapshot) => {
        if (!isMounted) return;
        if (!snapshot.exists()) {
          if (firestoreDocSeen) {
            setIsBroadcastEnded(true);
            liveRtcRouter.unsubscribeFromRemoteBroadcast(activeStream.id).catch(() => {});
          }
          return;
        }
        firestoreDocSeen = true;
        const data = snapshot.data() as any;
        if (data?.isActive === false) {
          setIsBroadcastEnded(true);
          liveRtcRouter.unsubscribeFromRemoteBroadcast(activeStream.id).catch(() => {});
          return;
        }
        setIsRemoteVideoOn(data.isVideoOn !== false);
        setIsRemoteMicOn(data.isMicOn !== false);
        if (typeof data.viewerCount === 'number' && realViewersList.length <= 1) {
          setViewerCount((prev) => Math.max(prev, data.viewerCount));
        }
        setModeratorIds(Array.isArray(data.moderatorIds) ? data.moderatorIds : []);
        setKickedUserIds(Array.isArray(data.kickedUserIds) ? data.kickedUserIds : []);
        setBlockedUserIds(Array.isArray(data.blockedUserIds) ? data.blockedUserIds : []);
        if (typeof data.heartCountBaseline === 'number' && Number.isFinite(data.heartCountBaseline)) {
          setHeartCountBaseline(Math.max(0, Math.floor(data.heartCountBaseline)));
        }
        applyIncomingLiveMusicSnapshot(data);

        const hasAgoraChannel = data.rtcEngine === 'agora' || Boolean(data.agoraChannelName) || String(data.sfuSessionId || '').startsWith('agora:');
        const hasBuiltinChannel = data.rtcEngine === 'builtin_webrtc' || String(data.sfuSessionId || '').startsWith('builtin_webrtc:');
        if (hasAgoraChannel) {
          resolvedHostRtcEngineRef.current = 'agora';
        } else if (hasBuiltinChannel) {
          resolvedHostRtcEngineRef.current = 'builtin_webrtc';
        } else if (data.rtcEngine === 'cloudflare_sfu' || (data.sfuSessionId && !String(data.sfuSessionId).startsWith('agora:'))) {
          resolvedHostRtcEngineRef.current = 'cloudflare_sfu';
        }
        if (
          (data.sfuSessionId && Array.isArray(data.publishedTracks) && data.publishedTracks.length > 0) ||
          hasAgoraChannel ||
          hasBuiltinChannel
        ) {
          attemptViewerSubscribe(
            data.sfuSessionId ||
              (data.agoraChannelName
                ? `agora:${data.agoraChannelName}`
                : hasBuiltinChannel
                ? `builtin_webrtc:${activeStream.id}`
                : ''),
            Array.isArray(data.publishedTracks) ? data.publishedTracks : [],
            data
          );
        } else if (!subscribedSfuKeyRef.current) {
          setStreamStatus('connecting');
          setStreamError(null);
        }
      });

      const unsubWsLiveMeta = realtimeSocket.onDiscoveryUpdate((ev) => {
        if (!isMounted) return;
        if (ev.type === 'live:remove' && ev.streamId === activeStream.id) {
          setIsBroadcastEnded(true);
          liveRtcRouter.unsubscribeFromRemoteBroadcast(activeStream.id).catch(() => {});
        } else if (ev.type === 'live:upsert' && ev.stream?.id === activeStream.id) {
          const item = ev.stream;
          if (typeof item.isVideoOn === 'boolean') setIsRemoteVideoOn(item.isVideoOn);
          if (typeof item.isMicOn === 'boolean') setIsRemoteMicOn(item.isMicOn);
          const hasAgoraItem = item.rtcEngine === 'agora' || Boolean(item.agoraChannelName) || String(item.sfuSessionId || '').startsWith('agora:');
          const hasBuiltinItem = item.rtcEngine === 'builtin_webrtc' || String(item.sfuSessionId || '').startsWith('builtin_webrtc:');
          if (
            (item.sfuSessionId && Array.isArray(item.publishedTracks) && item.publishedTracks.length > 0) ||
            hasAgoraItem ||
            hasBuiltinItem
          ) {
            attemptViewerSubscribe(
              item.sfuSessionId ||
                (item.agoraChannelName
                  ? `agora:${item.agoraChannelName}`
                  : hasBuiltinItem
                  ? `builtin_webrtc:${activeStream.id}`
                  : ''),
              Array.isArray(item.publishedTracks) ? item.publishedTracks : [],
              item
            );
          }
        }
      });

      return () => {
        isMounted = false;
        if (viewerAutoRetryTimer) {
          clearTimeout(viewerAutoRetryTimer);
          viewerAutoRetryTimer = null;
        }
        unsubDoc();
        unsubWsLiveMeta();
        window.removeEventListener('pagehide', handlePageHide);
        window.removeEventListener('beforeunload', handlePageHide);
        subscribedSfuKeyRef.current = null;
        remoteStreamRef.current = null;
        setRemoteMediaStream(null);
        // Detach WebView video surface cleanly before releasing WebRTC tracks
        detachVideoElementSafely(remoteVideoRef.current);
        liveRtcRouter.unsubscribeFromRemoteBroadcast(activeStream.id).catch(() => {});
      };
    } else {
      // STRICT HOST MODE: Acquire real camera/mic, publish to Cloudflare SFU, mark active & announce card.
      setStreamStatus('connecting');
      setStreamError(null);

      const hostSessionStartedAtMs =
        typeof activeStream.broadcastStartedAtMs === 'number' &&
        Number.isFinite(activeStream.broadcastStartedAtMs) &&
        Date.now() - activeStream.broadcastStartedAtMs < 60_000
          ? activeStream.broadcastStartedAtMs
          : Date.now();
      const hostSessionId =
        activeStream.broadcastSessionId ||
        `live_${hostSessionStartedAtMs}_${Math.random().toString(36).slice(2, 7)}`;
      let hostHeartBaselineRef = Math.max(0, Number(activeStream.heartCountBaseline || 0));

      let earlyPublishedKey = '';
      let latestPublishedPayload: any = null;
      const announceStreamReady = async (
        sfuSessionId: string,
        publishedTracks: any[],
        stream: MediaStream,
        rtcEngine: RtcEngineId = 'builtin_webrtc',
        agoraChannelName?: string
      ) => {
        const key = `${rtcEngine}:${sfuSessionId}:${publishedTracks.map((t) => t.trackName).join(',')}`;
        if (earlyPublishedKey === key || !isMounted) return;
        earlyPublishedKey = key;
        localHostStreamRef.current = stream;
        setLocalHostMediaStream(stream);
        setHostRawCameraTick((t) => t + 1);
        attachStreamToVideoSafely(hostVideoRef.current, stream, true);
        const streamPayload = {
          ...activeStream,
          host: {
            ...activeStream.host,
            id: auth.currentUser?.uid || activeStream.host.id,
          },
          broadcastSessionId: hostSessionId,
          broadcastStartedAtMs: hostSessionStartedAtMs,
          createdAt: new Date(hostSessionStartedAtMs).toISOString(),
          heartCountBaseline: hostHeartBaselineRef,
          hostGiftCoinsReceived: 0,
          totalGiftCoins: 0,
          moderatorIds: [],
          kickedUserIds: [],
          blockedUserIds: [],
          isActive: true,
          rtcEngine,
          ...(agoraChannelName ? { agoraChannelName } : {}),
          sfuSessionId,
          publishedTracks,
          isVideoOn: isHostVideoOnRef.current,
          isMicOn: isHostMicOnRef.current,
          ...buildLiveDiscoveryCoHostPatch(),
          lastSeenAtMs: Date.now(),
        };
        latestPublishedPayload = streamPayload;
        latestPublishedPayloadRef.current = streamPayload;
        await publishLiveStream(streamPayload);
      };

      // Continuous 6s WebSocket discovery heartbeat preserving live 1v1/PK session + mic/cam state (NEVER reverts to Solo!)
      const wsHeartbeatTimer = setInterval(() => {
        if (!isMounted || !latestPublishedPayload) return;
        const livePayload = {
          ...latestPublishedPayload,
          ...buildLiveDiscoveryCoHostPatch(),
          isHostPresent: true,
          hostLeftAtMs: null,
          autoCloseAtMs: null,
          lastSeenAtMs: Date.now(),
        };
        latestPublishedPayload = livePayload;
        latestPublishedPayloadRef.current = livePayload;
        realtimeSocket.announceLiveStream(livePayload);
      }, 6_000);

      const initHostCameraAndSfu = async () => {
        try {
          // Guarantee brand-new Solo Live broadcast starts cleanly from zero (even after an abrupt previous close)
          setDurationSecs(0);
          setComments([]);
          setSessionGivers([]);
          setHostGiftCoinsReceived(0);
          void clearLiveStreamMessages(activeStream.id, true).catch(() => {});
          getCurrentLiveHeartCount(activeStream.id)
            .then((currentHearts) => {
              if (!isMounted) return;
              hostHeartBaselineRef = currentHearts;
              setHeartCountBaseline(currentHearts);
              if (latestPublishedPayload) {
                latestPublishedPayload = {
                  ...latestPublishedPayload,
                  heartCountBaseline: currentHearts,
                };
                updateLiveStreamFields(activeStream.id, { heartCountBaseline: currentHearts }).catch(() => {});
              }
            })
            .catch(() => {});

          const result = await liveRtcRouter.startSoloLiveHost({
            streamId: activeStream.id,
            hostId: auth.currentUser?.uid || currentUser.id,
            facing: facingMode,
            isVideoOn: isHostVideoOn,
            isMicOn: isHostMicOn,
            preferredEngine: activeStream.rtcEngine,
            onLocalStreamReady: (localStream) => {
              if (!isMounted) return;
              localHostStreamRef.current = localStream;
              setLocalHostMediaStream(localStream);
              setHostRawCameraTick((t) => t + 1);
              attachStreamToVideoSafely(hostVideoRef.current, localStream, true, false);
            },
            onPublishedEarly: (early) => {
              announceStreamReady(
                early.sfuSessionId,
                early.publishedTracks,
                early.stream,
                early.rtcEngine,
                early.agoraChannelName
              ).catch(() => {});
            },
            onConnectionStateChange: (connState) => {
              if (!isMounted) return;
              if (connState === 'disconnected' || connState === 'connecting' || connState === 'reconnecting') {
                setStreamStatus('connecting');
                setStreamError(null);
              } else if (connState === 'connected') {
                setStreamStatus('live');
                setStreamError(null);
              } else if (connState === 'failed') {
                setStreamStatus('error');
                setStreamError('Live WebRTC connection lost after reconnect attempts. Tap Retry.');
              }
            },
            onReconnected: ({ stream }) => {
              if (!isMounted) return;
              localHostStreamRef.current = stream;
              setLocalHostMediaStream(stream);
              setHostRawCameraTick((t) => t + 1);
              attachStreamToVideoSafely(hostVideoRef.current, stream, true, false);
              setStreamStatus('live');
              setStreamError(null);
              showToast('Live stream reconnected!');
            },
          });

          if (!isMounted) {
            await liveRtcRouter.stopHostBroadcast(activeStream.id);
            return;
          }

          await announceStreamReady(
            result.sfuSessionId,
            result.publishedTracks,
            result.stream,
            result.rtcEngine,
            result.agoraChannelName
          );

          // Re-announce over WebSocket once SFU peer is fully connected so waiting viewers lock on immediately
          if (latestPublishedPayload) {
            realtimeSocket.announceLiveStream({
              ...latestPublishedPayload,
              isHostPresent: true,
              lastSeenAtMs: Date.now(),
            });
          }

          if (!isMounted) return;
          setStreamStatus('live');
        } catch (err: any) {
          if (!isMounted) return;
          const errMsg = String(err?.message || '');
          const isPermissionDenied =
            err?.code === 'MEDIA_PERMISSION_DENIED' ||
            err?.code === 'MEDIA_DEVICE_NOT_FOUND' ||
            err?.code === 'MEDIA_UNAVAILABLE' ||
            err?.name === 'NotAllowedError' ||
            err?.name === 'PermissionDeniedError' ||
            err?.name === 'SecurityError' ||
            /permission denied|permission dismissed|not allowed/i.test(errMsg);

          if (err?.code === 'SFU_NOT_CONFIGURED' || err?.code === 'AGORA_NOT_CONFIGURED' || err?.status === 503) {
            console.warn('[Solo Live Host] RTC engine unavailable:', errMsg || err);
          } else if (isPermissionDenied) {
            console.warn('[Solo Live Host] Camera/microphone permission or device unavailable:', errMsg || err);
          } else {
            console.error('[Solo Live Host] Broadcast publish failed:', err);
          }
          setStreamStatus('error');
          setStreamError(
            isPermissionDenied
              ? errMsg || 'Camera and microphone permission was denied. Please allow access in your browser or device settings, then tap Retry.'
              : err instanceof Error
              ? err.message
              : 'Alpha Mate Live could not connect. Please try again.'
          );
        }
      };

      initHostCameraAndSfu();

      return () => {
        isMounted = false;
        clearInterval(wsHeartbeatTimer);
        window.removeEventListener('pagehide', handlePageHide);
        window.removeEventListener('beforeunload', handlePageHide);
        // Detach WebView camera preview surface cleanly before stopping camera tracks
        detachVideoElementSafely(hostVideoRef.current);
        setLocalHostMediaStream(null);
        liveRtcRouter.stopHostBroadcast(activeStream.id).catch(() => {});
      };
    }
  }, [activeRole, activeStream?.id, retryToken, attachStreamToVideoSafely, detachVideoElementSafely]);

  // Flip / Rotate Camera for Host (Front <-> Rear via RTCRtpSender.replaceTrack or Agora track swap)
  const handleFlipCamera = async () => {
    if (activeRole !== 'host' || !activeStream) return;
    const nextFacing = facingMode === 'user' ? 'environment' : 'user';
    try {
      const newStream = await liveRtcRouter.flipCamera(activeStream.id);
      setFacingMode(nextFacing);
      if (newStream) {
        localHostStreamRef.current = newStream;
        setLocalHostMediaStream(newStream);
        beautyPublishedTrackIdRef.current = null;
        setHostRawCameraTick((t) => t + 1);
        attachStreamToVideoSafely(hostVideoRef.current, newStream, true);
      }
      showToast(nextFacing === 'user' ? 'Front Camera 🤳' : 'Rear Camera 📷');
    } catch (err) {
      console.warn('Flip camera error', err);
      showToast('Unable to switch camera on this device.');
    }
  };

  // Toggle Host Microphone (instant WebSocket signal to viewers & 1v1 partner + Firestore persistence)
  const handleToggleHostMic = () => {
    if (!activeStream) return;
    const nextState = !isHostMicOn;
    isHostMicOnRef.current = nextState;
    setIsHostMicOn(nextState);
    liveRtcRouter.setHostMicState(activeStream.id, nextState);
    const mediaSignal = {
      type: 'live_media_state',
      scope: 'host',
      streamId: activeStream.id,
      isMicOn: nextState,
      sentAtMs: Date.now(),
    };
    realtimeSocket.sendRoomSignal('live', activeStream.id, mediaSignal);
    if (coHostStateRef.current?.partnerStreamId) {
      realtimeSocket.sendRoomSignal('live', coHostStateRef.current.partnerStreamId, mediaSignal);
    }
    updateLiveStreamFields(activeStream.id, { isMicOn: nextState }).catch(() => {});
    announceLiveDiscoveryState();
    showToast(nextState ? 'Microphone Active 🎙️' : 'Microphone Muted 🔇');
  };

  // Toggle Host Video Camera (instant DP <-> live video sync for Host, 1v1 Partner, and ALL Viewers)
  const handleToggleHostVideo = () => {
    if (!activeStream) return;
    const nextState = !isHostVideoOn;
    isHostVideoOnRef.current = nextState;
    setIsHostVideoOn(nextState);
    if (!nextState) {
      setHostVideoReady(false);
    }
    liveRtcRouter.setHostCameraState(activeStream.id, nextState);
    const mediaSignal = {
      type: 'live_media_state',
      scope: 'host',
      streamId: activeStream.id,
      isVideoOn: nextState,
      sentAtMs: Date.now(),
    };
    realtimeSocket.sendRoomSignal('live', activeStream.id, mediaSignal);
    if (coHostStateRef.current?.partnerStreamId) {
      realtimeSocket.sendRoomSignal('live', coHostStateRef.current.partnerStreamId, mediaSignal);
    }
    updateLiveStreamFields(activeStream.id, { isVideoOn: nextState }).catch(() => {});
    announceLiveDiscoveryState();
    showToast(nextState ? 'Camera Video Active 📹' : 'Camera is Off 📷🚫');
  };

  // Switch Role Perspective (Host Only)
  const handleToggleRolePerspective = () => {
    if (!isHostByUser) return;
    const nextRole = activeRole === 'host' ? 'viewer' : 'host';
    setActiveRole(nextRole);
    showToast(nextRole === 'host' ? 'Switched to Host HUD 🎙️' : 'Switched to Viewer Mode 👁️');
  };

  const handleUnmuteRemoteAudio = () => {
    setIsRemoteAudioMuted(false);
    setAutoplayBlocked(false);
    void audioManager.unlock();
    if (activeStream?.id) {
      liveRtcRouter.setViewerAudioMuted(activeStream.id, false);
      liveRtcRouter.resumeViewerAudio(activeStream.id);
    }
    if (coHostStateRef.current?.partnerStreamId && !isPartnerMutedByHostRef.current) {
      liveRtcRouter.setViewerAudioMuted(coHostStateRef.current.partnerStreamId, false);
      liveRtcRouter.resumeViewerAudio(coHostStateRef.current.partnerStreamId);
    }
    liveGuests.forEach((g) => {
      if (g.userId !== myEffectiveUid && g.publishStreamId) {
        liveRtcRouter.setViewerAudioMuted(g.publishStreamId, false);
        liveRtcRouter.resumeViewerAudio(g.publishStreamId);
      }
    });
    liveRtcRouter.resumeAllViewerAudio();
    window.dispatchEvent(new CustomEvent('alphamate-unlock-live-audio'));
    if (remoteVideoRef.current) {
      remoteVideoRef.current.muted = true; // audio is rendered by the dedicated audio element / Agora SDK
      remoteVideoRef.current.play().catch(() => {});
    }
    if (remoteAudioRef.current && activeStream?.id && !liveRtcRouter.isStreamAudioManagedByEngine(activeStream.id)) {
      remoteAudioRef.current.muted = false;
      remoteAudioRef.current.play().catch(() => setAutoplayBlocked(true));
    }
    if (
      partnerAudioRef.current &&
      coHostStateRef.current?.partnerStreamId &&
      !isPartnerMutedByHostRef.current &&
      !liveRtcRouter.isStreamAudioManagedByEngine(coHostStateRef.current.partnerStreamId)
    ) {
      partnerAudioRef.current.muted = false;
      partnerAudioRef.current.play().catch(() => setAutoplayBlocked(true));
    }
    showToast(
      isInCoHost1v1
        ? '1v1 Live Audio Playing 🔊'
        : isMultiGuestStageActive
        ? 'Live Audio Playing 🔊'
        : 'Host Audio Playing 🔊'
    );
  };

  // Trigger scoped SFU & media recovery when user refreshes the active Live Broadcast
  useEffect(() => {
    if (liveRefreshTick <= 0 || liveRefreshTick === lastHandledRefreshTickRef.current) return;
    lastHandledRefreshTickRef.current = liveRefreshTick;
    if (!activeStream?.id) return;

    setStreamError(null);
    setStreamStatus('connecting');
    subscribedSfuKeyRef.current = null;
    setRetryToken((n) => n + 1);
    if (activeRole === 'viewer' && !isRemoteAudioMuted) {
      remoteAudioRef.current?.play().then(() => setAutoplayBlocked(false)).catch(() => {});
    }
    showToast('Broadcast & network refreshed');
  }, [liveRefreshTick, activeStream?.id, activeRole, isRemoteAudioMuted]);

  // Auto-scroll comments feed
  useEffect(() => {
    commentsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [comments]);

  // Stream broadcast elapsed timer (always starts at 00:00 for a fresh Host broadcast)
  useEffect(() => {
    if (!activeStream?.id) {
      setDurationSecs(0);
      return;
    }
    const startedAtMs =
      !isHost &&
      typeof activeStream.broadcastStartedAtMs === 'number' &&
      Number.isFinite(activeStream.broadcastStartedAtMs) &&
      activeStream.broadcastStartedAtMs <= Date.now() + 5_000 &&
      Date.now() - activeStream.broadcastStartedAtMs < 12 * 60 * 60 * 1000
        ? activeStream.broadcastStartedAtMs
        : null;
    const initialSecs = startedAtMs ? Math.max(0, Math.floor((Date.now() - startedAtMs) / 1000)) : 0;
    setDurationSecs(initialSecs);

    const timer = setInterval(() => {
      setDurationSecs((d) => d + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [broadcastSessionKey, isHost]);

  // Format MM:SS duration
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Host & Moderator ONLY: double-tapping screen reveals top Clear Comment History option
  const triggerHostModeratorClearOverlay = useCallback(
    (target?: EventTarget | null) => {
      if (!canModerate || isBroadcastEnded) return;
      const el = target as HTMLElement | null;
      if (el?.closest?.('button, input, textarea, a, [role="button"], [data-no-doubletap-clear="true"]')) {
        return;
      }
      const now = Date.now();
      if (now - lastDoubleTapClearAtRef.current < 400) return;
      lastDoubleTapClearAtRef.current = now;
      setShowClearChatOverlay(true);
      if (clearChatOverlayTimerRef.current) {
        clearTimeout(clearChatOverlayTimerRef.current);
      }
      clearChatOverlayTimerRef.current = setTimeout(() => {
        setShowClearChatOverlay(false);
        clearChatOverlayTimerRef.current = null;
      }, 5500);
    },
    [canModerate, isBroadcastEnded]
  );

  // Spawn floating heart
  const spawnHeart = (clientX?: number, clientY?: number) => {
    const colors = ['#EC4899', '#A855F7', '#F43F5E', '#C084FC', '#F59E0B', '#38BDF8'];
    const newHeart: FloatingHeart = {
      id: Date.now() + Math.random(),
      x: clientX ? clientX - 20 + (Math.random() * 30 - 15) : Math.floor(Math.random() * 60) - 30,
      y: clientY ? clientY - 40 : 0,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
    setHearts((prev) => [...prev, newHeart]);

    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
    }, 1800);
  };

  // Double tap handler on entire screen (allowed for both host and viewers; Clear Chat reveal for Host/Moderator ONLY)
  const handleScreenTouchOrClick = (e: React.MouseEvent | React.TouchEvent) => {
    // Resume Host + Partner + Guest audio playback on ANY user touch if paused by browser autoplay policy
    if (activeRole === 'viewer' && remoteVideoRef.current) {
      remoteVideoRef.current.play().catch(() => {});
    }
    if (
      activeRole === 'viewer' &&
      remoteAudioRef.current &&
      !isRemoteAudioMuted &&
      activeStream?.id &&
      !liveRtcRouter.isStreamAudioManagedByEngine(activeStream.id)
    ) {
      remoteAudioRef.current.play().then(() => setAutoplayBlocked(false)).catch(() => setAutoplayBlocked(true));
    }
    if (activeRole === 'host' || !isRemoteAudioMuted) {
      window.dispatchEvent(new CustomEvent('alphamate-unlock-live-audio'));
      liveRtcRouter.resumeAllViewerAudio();
      if (
        isInCoHost1v1 &&
        coHostStateRef.current?.partnerStreamId &&
        !isPartnerMutedByHostRef.current
      ) {
        const pId = coHostStateRef.current.partnerStreamId;
        liveRtcRouter.resumeViewerAudio(pId);
        if (partnerAudioRef.current && !liveRtcRouter.isStreamAudioManagedByEngine(pId)) {
          partnerAudioRef.current.muted = false;
          partnerAudioRef.current.play().then(() => setAutoplayBlocked(false)).catch(() => {});
        }
      }
      if (isMultiGuestStageActive) {
        liveGuests.forEach((g) => {
          if (g.userId !== myEffectiveUid && g.publishStreamId) {
            liveRtcRouter.resumeViewerAudio(g.publishStreamId);
          }
        });
      }
      if (activeRole === 'host' && autoplayBlocked) {
        setAutoplayBlocked(false);
      }
    }

    const now = Date.now();
    const timeDiff = now - lastTapRef.current;
    if (timeDiff < 320) {
      const clientX = 'touches' in e && e.touches[0] ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
      const clientY = 'touches' in e && e.touches[0] ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
      spawnHeart(clientX, clientY);
      spawnHeart(clientX ? clientX + 15 : undefined, clientY ? clientY - 15 : undefined);
      triggerHostModeratorClearOverlay(e.target);
      lastHeartSentAtRef.current = Date.now();
      if (activeStream?.id) {
        sendLiveHeart('live', activeStream.id).catch((err) => console.warn('[Live heart send]', err));
      }
      lastTapRef.current = 0;
    } else {
      lastTapRef.current = now;
    }
  };

  // Real-time Live Stream Comments & reliable room-wide Gift Animation sync via Firestore
  // Strictly join-scoped: new Viewers & fresh Host broadcasts ONLY see comments/entries sent AFTER entry.
  useEffect(() => {
    if (!activeStream?.id) return;
    const currentStreamId = activeStream.id;
    liveMessagesHydratedRef.current = false;
    ignoredHistoricalMsgIdsRef.current.clear();
    latestRemoteMsgIdsRef.current.clear();
    acceptedLiveMsgIdsRef.current.clear();
    const unsubscribe = subscribeToLiveStreamMessages(currentStreamId, (remoteComments) => {
      if (remoteComments && remoteComments.length > 0) {
        // Process durable Co-Host / PK / Guest system signals (never rendered as chat bubbles)
        remoteComments.forEach((rc: any) => {
          if (!rc?.isSystemSignal || !rc?.signalType) return;
          const sigKey = String(rc.signalId || rc.id || '').trim();
          const sentMs = Number(
            rc.sentAtMs || (rc.createdAt?.toMillis ? rc.createdAt.toMillis() : Date.now())
          );
          if (!liveMessagesHydratedRef.current) {
            // Ignore stale historical signals on initial room load; allow brand-new ones within 6s
            if (sentMs < streamJoinedAtRef.current - 6000) {
              if (sigKey) seenLiveSignalIdsRef.current.add(sigKey);
              return;
            }
          }
          handleIncomingLiveSignal(
            rc.signalType as LiveCoHostSignalType,
            rc.signalPayload || {},
            sigKey,
            sentMs
          );
        });

        const visibleRemoteComments = remoteComments.filter((rc: any) => !rc?.isSystemSignal);
        latestRemoteMsgIdsRef.current = new Set(
          visibleRemoteComments.map((rc: any) => String(rc.id || '')).filter(Boolean)
        );

        // Initial snapshot on stream entry or fresh broadcast start:
        // Hide ALL pre-existing comments/entries from before join (clock-skew-safe ID exclusion)
        if (!liveMessagesHydratedRef.current) {
          liveMessagesHydratedRef.current = true;
          visibleRemoteComments.forEach((rc: any) => {
            if (rc.isGiftHighlight) {
              const key = String(rc.giftEventId || rc.id || '').trim();
              if (key) seenLiveGiftEventIdsRef.current.add(key);
            }
            const rcId = String(rc.id || '');
            const rcSentMs = Number(rc.sentAtMs || 0);
            const isOwnBrandNewMsg =
              Boolean(rc.senderId) &&
              (rc.senderId === myEffectiveUid || rc.senderId === currentUser.id) &&
              rcSentMs >= streamJoinedAtRef.current;
            if (rcId && !isOwnBrandNewMsg) {
              ignoredHistoricalMsgIdsRef.current.add(rcId);
            } else if (rcId && isOwnBrandNewMsg) {
              acceptedLiveMsgIdsRef.current.add(rcId);
            }
          });
        } else {
          visibleRemoteComments.forEach((rc: any) => {
            if (!rc.isGiftHighlight || (!rc.giftId && !rc.giftName)) return;
            const eventKey = String(rc.giftEventId || rc.id || '').trim();
            if (!eventKey || seenLiveGiftEventIdsRef.current.has(eventKey)) return;
            const sentMs = Number(
              rc.sentAtMs || (rc.createdAt?.toMillis ? rc.createdAt.toMillis() : Date.now())
            );
            if (sentMs < streamJoinedAtRef.current - 120_000) {
              seenLiveGiftEventIdsRef.current.add(eventKey);
              return;
            }
            seenLiveGiftEventIdsRef.current.add(eventKey);
            const resolvedGift: Gift = resolveGiftWithOfficialCatalog(
              {
                id: rc.giftId ? String(rc.giftId) : undefined,
                name: rc.giftName ? String(rc.giftName) : undefined,
                icon: rc.giftIcon ? String(rc.giftIcon) : undefined,
                coins: Math.max(1, Number(rc.giftCoins) || 100),
              },
              publishedCatalogGiftsRef.current
            );
            enqueueLiveGiftAnimation({
              id: eventKey,
              gift: resolvedGift,
              senderName: String(rc.user || 'Viewer'),
              senderAvatar: rc.avatar ? String(rc.avatar) : undefined,
              senderVipTier: Number(rc.vipLevel || 0),
              recipientName: String(rc.recipientName || activeStream.host?.displayName || 'Host'),
              comboCount: Math.max(1, Number(rc.comboCount || 1)),
              quantity: Math.max(1, Number(rc.quantity || 1)),
              timestamp: sentMs,
              streamId: currentStreamId,
            });
          });
        }

        const postJoinRemoteComments = visibleRemoteComments.filter((rc: any) => {
          // Gift events render strictly via the top sliding gift banner — never inside the bottom comment area
          if (rc.isGiftHighlight || rc.giftId || rc.giftName) return false;
          const rcId = String(rc.id || '');
          if (!rcId || ignoredHistoricalMsgIdsRef.current.has(rcId)) return false;
          if (!acceptedLiveMsgIdsRef.current.has(rcId)) {
            const sentMs = Number(
              rc.sentAtMs || (rc.createdAt?.toMillis ? rc.createdAt.toMillis() : 0)
            );
            // Guard against older pre-join messages shifting back into limit(100) after deletions
            if (sentMs > 0 && sentMs < streamJoinedAtRef.current - 15_000) {
              ignoredHistoricalMsgIdsRef.current.add(rcId);
              return false;
            }
            acceptedLiveMsgIdsRef.current.add(rcId);
          }
          return true;
        });

        const mappedRemote = postJoinRemoteComments.map((rc: any, idx: number) => ({
          id: rc.id,
          senderId: rc.senderId,
          user: rc.user || 'Viewer',
          avatar: rc.avatar,
          text: rc.text || '',
          vipLevel: rc.vipLevel ?? 0,
          level: rc.level ?? 0,
          isGiftHighlight: rc.isGiftHighlight,
          isEntryNotice: rc.isEntryNotice,
          isEdited: Boolean(rc.isEdited),
          createdAtMs: Number(
            rc.sentAtMs || (rc.createdAt?.toMillis ? rc.createdAt.toMillis() : streamJoinedAtRef.current + idx)
          ),
        }));

        setComments((prev) => {
          const localOnly = prev.filter((c) => c.isAiBot || (c.isEntryNotice && String(c.id).startsWith('join_')));
          if (localOnly.length === 0) return mappedRemote;
          return [...mappedRemote, ...localOnly]
            .sort((a, b) => (a.createdAtMs ?? 0) - (b.createdAtMs ?? 0))
            .slice(-150);
        });
      } else {
        latestRemoteMsgIdsRef.current.clear();
        if (!liveMessagesHydratedRef.current) {
          liveMessagesHydratedRef.current = true;
        } else {
          // Reflect Host/Moderator chat clear cleanly when Firestore collection becomes empty
          setComments((prev) => prev.filter((c) => c.isAiBot));
        }
      }
    });
    return () => {
      unsubscribe();
    };
  }, [broadcastSessionKey, liveRefreshTick, enqueueLiveGiftAnimation, handleIncomingLiveSignal, myEffectiveUid, currentUser.id]);

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedInput = inputComment.trim();
    if (!trimmedInput || !activeStream?.id) return;

    const corrected = applyChatAutoCorrect(trimmedInput);

    // Handle saving an edited own comment
    if (editingLiveComment) {
      const targetId = editingLiveComment.id;
      setEditingLiveComment(null);
      setInputComment('');
      setShowLiveEmojiPicker(false);
      setComments((prev) =>
        prev.map((c) => (c.id === targetId ? { ...c, text: corrected, isEdited: true } : c))
      );
      void updateLiveStreamMessageText(activeStream.id, targetId, corrected).then((ok) => {
        if (ok) showToast('Comment updated!');
      });
      return;
    }

    const mentionTag = replyingToLiveComment ? `@${replyingToLiveComment.user.replace(/\s+/g, '')}` : '';
    const rawText =
      mentionTag && !corrected.toLowerCase().startsWith(mentionTag.toLowerCase())
        ? `${mentionTag} ${corrected}`
        : corrected;

    const shouldAskAi = GEMINI_CHATBOT_ENABLED && (askAiMode || isBotMentionMessage(rawText));
    const uid = auth.currentUser?.uid || currentUser.id;
    const nowMs = Date.now();
    const newComment = {
      id: String(nowMs),
      senderId: uid,
      user: currentUser.displayName,
      avatar: currentUser.avatar,
      text: rawText,
      vipLevel: currentUser.vipTier ?? 0,
      level: currentUser.level ?? 0,
      createdAtMs: nowMs,
    };

    const recentHistory = comments.slice(-10).map((c) => ({
      role: (c.isAiBot ? 'model' : 'user') as 'user' | 'model',
      text: c.isAiBot ? c.text : `${c.user}: ${c.text}`,
    }));

    setComments((prev) => [...prev.slice(-149), newComment]);
    setInputComment('');
    setReplyingToLiveComment(null);
    setShowLiveEmojiPicker(false);

    sendLiveStreamMessage(activeStream.id, {
      user: currentUser.displayName,
      avatar: currentUser.avatar,
      text: newComment.text,
      vipLevel: currentUser.vipTier ?? 0,
      level: currentUser.level ?? 0,
      senderId: uid,
      sentAtMs: nowMs,
    }).catch((err) => console.warn('Failed to send live comment:', err));

    if (shouldAskAi && !aiBotReplying) {
      const cleanPrompt = stripBotMention(rawText);
      const currentStreamId = activeStream.id;
      setAiBotReplying(true);
      requestGeminiChat({
        message: cleanPrompt,
        history: recentHistory,
        mode: 'live',
        context: {
          userName: currentUser.displayName || 'Viewer',
          roomTitle: activeStream.title || '',
          hostName: activeStream.host?.displayName || '',
        },
      })
        .then(({ reply }) => {
          const replyMs = Date.now();
          setComments((prev) => [
            ...prev.slice(-149),
            {
              id: `ai_reply_${currentStreamId}_${replyMs}`,
              senderId: GEMINI_ASSISTANT_USER_ID,
              user: GEMINI_ASSISTANT_NAME,
              avatar: GEMINI_ASSISTANT_AVATAR,
              text: reply,
              vipLevel: 0,
              level: 0,
              isAiBot: true,
              createdAtMs: replyMs,
            },
          ]);
        })
        .catch((err) => {
          showToast(err instanceof Error ? err.message : 'Alpha AI could not reply right now.');
        })
        .finally(() => {
          setAiBotReplying(false);
        });
    }
  };

  // Reset all session state, comments, moderation lists, hearts, and gift animations when entering/starting/leaving streams
  useEffect(() => {
    streamJoinedAtRef.current = Date.now();
    seenLiveGiftEventIdsRef.current.clear();
    seenLiveViewerIdsRef.current.clear();
    liveViewersSeededRef.current = false;
    liveMessagesHydratedRef.current = false;
    ignoredHistoricalMsgIdsRef.current.clear();
    latestRemoteMsgIdsRef.current.clear();
    acceptedLiveMsgIdsRef.current.clear();
    liveGiftStartedAtRef.current.clear();
    liveGiftHeartbeatsRef.current.clear();
    giftQueueRef.current = [];
    comboTrackingRef.current = null;
    setComments([]);
    setSessionGivers([]);
    setHostGiftCoinsReceived(0);
    setRawHeartCount(0);
    setHeartCountBaseline(Math.max(0, Number(activeStream?.heartCountBaseline || 0)));
    setModeratorIds(Array.isArray(activeStream?.moderatorIds) ? activeStream.moderatorIds : []);
    setKickedUserIds(Array.isArray(activeStream?.kickedUserIds) ? activeStream.kickedUserIds : []);
    setBlockedUserIds(Array.isArray(activeStream?.blockedUserIds) ? activeStream.blockedUserIds : []);
    setShowClearChatOverlay(false);
    setEditingLiveComment(null);
    setReplyingToLiveComment(null);
    setShowOfficialWelcome(true);
    setActiveGiftAnimations([]);
    clearActiveGiftBanner();
    audioManager.stopAll();

    return () => {
      if (clearChatOverlayTimerRef.current) {
        clearTimeout(clearChatOverlayTimerRef.current);
        clearChatOverlayTimerRef.current = null;
      }
      liveGiftStartedAtRef.current.clear();
      liveGiftHeartbeatsRef.current.clear();
      giftQueueRef.current = [];
      comboTrackingRef.current = null;
      setActiveGiftAnimations([]);
      clearActiveGiftBanner();
      audioManager.stopAll();
    };
  }, [broadcastSessionKey, clearActiveGiftBanner]);

  // Tight duration-aware fail-safe for the active sequential live gift (prevents any frozen gift)
  useEffect(() => {
    if (activeGiftAnimations.length === 0) return;

    const pruneExpired = () => {
      const now = Date.now();
      const expiredIds: string[] = [];
      for (const item of activeGiftAnimations) {
        const startedAt = liveGiftStartedAtRef.current.get(item.id) || item.timestamp || now;
        const lastActiveAt = liveGiftHeartbeatsRef.current.get(item.id) || startedAt;
        const coinsVal = Number(item.gift?.costInCoins ?? item.gift?.coins ?? 0);
        const isAdv = Boolean(item.gift?.advancedConfig);
        if (!isAdv) {
          const hardCeiling = coinsVal <= 100 ? 4500 : 14_000;
          const inactivityLimit = coinsVal <= 100 ? 3500 : 6000;
          if (now - startedAt >= hardCeiling || now - lastActiveAt >= inactivityLimit) {
            expiredIds.push(item.id);
          }
        } else {
          const detectedMs =
            liveGiftDurationMapRef.current.get(item.id) ||
            Number(item.gift?.advancedConfig?.durationMs || 10_000);
          const hardCeiling = Math.min(45_000, Math.max(14_000, detectedMs + 10_000));
          const inactivityLimit = 14_000;
          if (now - startedAt >= hardCeiling || now - lastActiveAt >= inactivityLimit) {
            expiredIds.push(item.id);
          }
        }
      }
      if (expiredIds.length > 0) {
        expiredIds.forEach((id) => handleGiftOverlayComplete(id));
      }
    };

    const failSafePoll = setInterval(pruneExpired, 1500);
    window.addEventListener('focus', pruneExpired);
    window.addEventListener('pageshow', pruneExpired);
    document.addEventListener('visibilitychange', pruneExpired);

    return () => {
      clearInterval(failSafePoll);
      window.removeEventListener('focus', pruneExpired);
      window.removeEventListener('pageshow', pruneExpired);
      document.removeEventListener('visibilitychange', pruneExpired);
    };
  }, [activeGiftAnimations, handleGiftOverlayComplete]);

  // Sync incoming external gift banner ONLY if strictly scoped to this live stream and fresh
  useEffect(() => {
    if (!activeGiftBanner) return;
    const now = Date.now();
    const isCurrentStreamBanner =
      activeGiftBanner.context === 'live' &&
      Boolean(activeStream?.id) &&
      activeGiftBanner.streamId === activeStream?.id &&
      activeGiftBanner.createdAtMs >= streamJoinedAtRef.current - 500 &&
      now - activeGiftBanner.createdAtMs < 3500 &&
      !seenGiftBannerIdsRef.current.has(activeGiftBanner.id);

    if (isCurrentStreamBanner && activeStream?.id) {
      seenGiftBannerIdsRef.current.add(activeGiftBanner.id);
      enqueueLiveGiftAnimation({
        id: `ext_gift_${activeGiftBanner.id}`,
        gift: activeGiftBanner.gift,
        senderName: activeGiftBanner.sender,
        senderAvatar: activeGiftBanner.senderAvatar,
        senderVipTier: activeGiftBanner.senderVipTier ?? 0,
        recipientName: activeGiftBanner.recipient,
        comboCount: 1,
        quantity: activeGiftBanner.quantity || 1,
        timestamp: activeGiftBanner.createdAtMs,
        streamId: activeStream.id,
      });
    }
    clearActiveGiftBanner();
  }, [activeGiftBanner, activeStream?.id, clearActiveGiftBanner, enqueueLiveGiftAnimation]);

  // Reset floating gift combo whenever switching/exiting live streams or reopening the gift drawer
  useEffect(() => {
    setFloatingLiveCombo(null);
  }, [activeStream?.id]);

  useEffect(() => {
    if (showGiftDrawer) {
      setFloatingLiveCombo(null);
    }
  }, [showGiftDrawer]);

  // Enhanced Virtual Gift Sending Handler with Multi-Recipient / Select All, Live Counters & TikTok-Style Floating Combos (up to x100)
  const handleSendSelectedGift = (
    customMultiplier?: number,
    overrideGift?: Gift,
    comboContext?: {
      lockedTargets?: Array<{ id: string; displayName: string; streamId: string }>;
      forcedComboCount?: number;
      fromFloatingCombo?: boolean;
    }
  ): boolean => {
    if (!activeStream?.id) return false;
    const giftToSend = overrideGift || selectedGift;
    if (!giftToSend) {
      showToast('No gifts are available right now.');
      return false;
    }
    const qty = customMultiplier || giftQuantityMultiplier;
    const unitCost = giftToSend.costInCoins ?? giftToSend.coins;

    // Strict single-broad targeting: gifts in this broad ALWAYS go to THIS broad's Host
    // (or selected Multi-Guest stage seats in Solo Multi-Guest mode — NEVER cross-side to a PK opponent).
    const directRecipient = giftRecipientUser || activeStream.host;

    const multiTargets: Array<{ id: string; displayName: string; streamId: string }> =
      comboContext?.lockedTargets && comboContext.lockedTargets.length > 0
        ? comboContext.lockedTargets
        : isMultiGuestStageActive && liveStageRecipients.length > 0 && selectedGiftRecipientIds.length > 0
        ? liveStageRecipients
            .filter((r) => selectedGiftRecipientIds.includes(r.id))
            .map((r) => ({ id: r.id, displayName: r.displayName, streamId: activeStream.id }))
        : [
            {
              id: directRecipient?.id || activeStream.host.id || 'host_01',
              displayName: directRecipient?.displayName || activeStream.host.displayName || 'Host',
              streamId: activeStream.id,
            },
          ];

    if (multiTargets.length === 0) {
      showToast('Please select at least one recipient.');
      return false;
    }

    const perTargetCoins = unitCost * qty;
    const requiredCoins = perTargetCoins * multiTargets.length;

    if (coins < requiredCoins) {
      showToast(
        `Insufficient coins! You need ${requiredCoins.toLocaleString()} coins for ${
          multiTargets.length > 1 ? `${multiTargets.length} recipients × ` : ''
        }${qty}x ${giftToSend.name}. Recharge in Wallet 💰`
      );
      return false;
    }

    // Deduct coins & record 60% Diamonds / 40% App Share via AppContext for EACH selected recipient
    const succeededTargets: Array<{ id: string; displayName: string; streamId: string }> = [];
    for (const target of multiTargets) {
      const ok = sendLiveGift(giftToSend, target.id, qty, target.displayName, {
        context: 'live',
        streamId: target.streamId,
      });
      if (ok) {
        succeededTargets.push(target);
        // Atomically update live received gift coin counter on target Host or Guest tile in real time
        void incrementLiveParticipantGiftCoins({
          streamId: target.streamId,
          hostId: target.streamId === activeStream.id ? activeStream.host.id : target.id,
          recipientId: target.id,
          guests: target.streamId === activeStream.id ? liveGuests : [],
          deltaCoins: perTargetCoins,
        });
      }
    }
    if (succeededTargets.length === 0) return false;

    const totalActualCoins = perTargetCoins * succeededTargets.length;
    const primaryTarget = succeededTargets[0];
    const allStageSelected =
      isMultiGuestStageActive &&
      liveStageRecipients.length > 1 &&
      succeededTargets.length === liveStageRecipients.length;
    const recipientName =
      succeededTargets.length === 1
        ? primaryTarget.displayName
        : allStageSelected
        ? `All Stage (${succeededTargets.length})`
        : `${succeededTargets.length} participants`;

    // Clear global banner immediately since LiveStreamScreen drives the scoped gift overlay directly
    clearActiveGiftBanner();

    // Atomically calculate rapid combo streaks (capped at x100 for floating round COMBO button)
    const now = Date.now();
    const prevCombo = comboTrackingRef.current;
    const isSameComboChain =
      prevCombo !== null &&
      prevCombo.giftId === giftToSend.id &&
      now - prevCombo.lastTapAt < Math.max(GIFT_COMBO_WINDOW_MS, FLOATING_COMBO_WINDOW_MS + 600);

    const computedCombo =
      typeof comboContext?.forcedComboCount === 'number'
        ? Math.min(FLOATING_COMBO_MAX, Math.max(1, comboContext.forcedComboCount))
        : isSameComboChain
        ? Math.min(FLOATING_COMBO_MAX, prevCombo.count + 1)
        : 1;
    const nextCombo = computedCombo;
    const nextTotalCoins = (isSameComboChain ? prevCombo.totalCoins : 0) + totalActualCoins;
    const startedAt = isSameComboChain ? prevCombo.startedAt : now;

    comboTrackingRef.current = {
      giftId: giftToSend.id,
      count: nextCombo,
      totalCoins: nextTotalCoins,
      startedAt,
      lastTapAt: now,
    };

    const giftEventId = `live_gift_${now}_${Math.random().toString(36).slice(2, 7)}`;
    seenLiveGiftEventIdsRef.current.add(giftEventId);

    const hydratedGiftToSend = resolveGiftWithOfficialCatalog(
      { gift: giftToSend },
      publishedCatalogGiftsRef.current
    );

    // Strict single-broad isolation: broadcast gift animation & metadata ONLY inside THIS broad (`activeStream.id`).
    // Opponent host & opponent's audience NEVER receive this gift animation or any gift banner —
    // they ONLY see the PK Score Bar update via `awardPkPoints`!
    realtimeSocket.sendRoomSignal('live', activeStream.id, {
      type: 'gift_combo',
      eventId: giftEventId,
      streamId: activeStream.id,
      gift: hydratedGiftToSend,
      senderName: currentUser.displayName,
      senderAvatar: currentUser.avatar,
      senderVipTier: currentUser.vipTier ?? 0,
      recipientName,
      comboCount: nextCombo,
      quantity: qty * succeededTargets.length,
      timestamp: now,
    });

    // Enqueue Gift Animation strictly one-by-one (starts immediately if idle, otherwise plays next in FIFO order)
    enqueueLiveGiftAnimation({
      id: giftEventId,
      gift: hydratedGiftToSend,
      senderName: currentUser.displayName,
      senderAvatar: currentUser.avatar,
      senderVipTier: currentUser.vipTier ?? 0,
      recipientName,
      comboCount: nextCombo,
      quantity: qty * succeededTargets.length,
      timestamp: now,
      streamId: activeStream.id,
    });

    const giftChatText = `sent ${giftToSend.name} ${qty > 1 ? `x${qty} ` : ''}to ${recipientName}! ${giftToSend.icon} (+${totalActualCoins.toLocaleString()} 💰)${
      nextCombo > 1 ? ` [Combo x${nextCombo} 🔥]` : ''
    }`;

    // Sync gift metadata to THIS broad's Firestore subcollection ONLY for remote animation fallback
    // (never sent to opponent's broad and never appended to bottom comment list)
    const senderUid = auth.currentUser?.uid || currentUser.id;
    sendLiveStreamMessage(activeStream.id, {
      user: currentUser.displayName,
      avatar: currentUser.avatar,
      text: giftChatText,
      vipLevel: currentUser.vipTier ?? 0,
      level: currentUser.level ?? 0,
      isGiftHighlight: true,
      senderId: senderUid,
      giftEventId,
      giftId: giftToSend.id,
      giftName: giftToSend.name,
      giftIcon: giftToSend.icon,
      giftCoins: unitCost,
      recipientName,
      quantity: qty * succeededTargets.length,
      comboCount: nextCombo,
      sentAtMs: now,
    }).catch(() => {});

    // Spawn floating celebration hearts & count actual gift coins toward the SELECTED host in active 5-min PK Battle
    spawnHeart();
    spawnHeart();
    awardPkPoints(totalActualCoins, 'gift', `pk_gift_${giftEventId}`, {
      id: senderUid,
      displayName: currentUser.displayName,
      avatar: currentUser.avatar,
      level: currentUser.level ?? 0,
      vipTier: currentUser.vipTier ?? 0,
      giftCount: qty * succeededTargets.length,
      lastGiftIcon: giftToSend.icon,
      giftName: giftToSend.name,
      giftThumbnailUrl: hydratedGiftToSend.thumbnailUrl,
      comboCount: nextCombo,
      recipientName,
      recipientHostId: primaryTarget.id,
    });

    // Dynamically update Session Top Givers Leaderboard
    setSessionGivers((prev) => {
      const existingIdx = prev.findIndex((g) => g.user.id === currentUser.id);
      let updated: SessionGiver[];
      if (existingIdx !== -1) {
        updated = prev.map((g, idx) =>
          idx === existingIdx
            ? {
                ...g,
                totalCoins: g.totalCoins + totalActualCoins,
                giftCount: g.giftCount + qty * succeededTargets.length,
                lastGiftName: giftToSend.name,
                lastGiftIcon: giftToSend.icon,
              }
            : g
        );
      } else {
        updated = [
          ...prev,
          {
            user: currentUser,
            totalCoins: totalActualCoins,
            giftCount: qty * succeededTargets.length,
            lastGiftName: giftToSend.name,
            lastGiftIcon: giftToSend.icon,
          },
        ];
      }
      return updated.sort((a, b) => b.totalCoins - a.totalCoins);
    });

    // Activate / refresh TikTok-style floating round COMBO button (drawer closes, user taps COMBO up to x100)
    const comboSessionKey = `${giftToSend.id}_${succeededTargets.map((t) => t.id).join(',')}_${qty}`;
    setFloatingLiveCombo({
      sessionKey: comboSessionKey,
      gift: hydratedGiftToSend,
      comboCount: nextCombo,
      unitTapCost: totalActualCoins,
      recipientLabel: recipientName,
      lastTapAtMs: now,
      durationMs: FLOATING_COMBO_WINDOW_MS,
      quantity: qty,
      targets: succeededTargets,
    });

    if (!comboContext?.fromFloatingCombo) {
      showToast(
        `Sent ${qty > 1 ? `${qty}x ` : ''}${giftToSend.name} to ${recipientName}! ${giftToSend.icon}`
      );
    }
    return true;
  };

  const handleLiveFloatingComboTap = () => {
    if (!floatingLiveCombo) return;
    if (floatingLiveCombo.comboCount >= FLOATING_COMBO_MAX) return;
    const nextCount = Math.min(FLOATING_COMBO_MAX, floatingLiveCombo.comboCount + 1);
    handleSendSelectedGift(floatingLiveCombo.quantity, floatingLiveCombo.gift, {
      lockedTargets: floatingLiveCombo.targets,
      forcedComboCount: nextCount,
      fromFloatingCombo: true,
    });
  };

  // Share broadcast handler
  const handleShareBroadcast = async () => {
    const url = window.location.href;
    const copied = await copyToClipboard(url);
    if (copied) {
      showToast('Live stream link copied to clipboard! 🔗');
    }
    setShowShareModal(true);
  };

  // Performs final teardown & closes the broadcast (called after Host confirms Close Broadcast or for Viewers)
  const performCloseLiveStream = () => {
    const active = coHostStateRef.current;
    setHostExitModalMode(null);
    partyMusicPlayer.stopAll();
    if (isHost && activeStream?.id) {
      if (active?.partnerStreamId) {
        void persistOwnLiveCoHostState(activeStream.id, null);
        void sendLiveSignalToStream(active.partnerStreamId, 'cohost_end', {
          sessionId: active.sessionId,
          fromStreamId: activeStream.id,
        });
      }
      void cleanupLiveGuestsOnStreamEnd(activeStream.id);
    } else if (!isHost && activeStream?.id && myGuestSeat) {
      void removeLiveGuestSlot(activeStream.id, myGuestSeat.slotIndex);
      void liveRtcRouter.stopHostBroadcast(myGuestSeat.publishStreamId, true).catch(() => {});
    }
    closeLiveStream();
  };

  // Staged Host Exit Ladder (Multi-Function Top X Button):
  // 1) Active PK -> asks "Cancel PK Match?" (cancels PK only, stays in 1v1 Co-Host)
  // 2) 1v1 Co-Host -> asks "Return to Solo Live?" (exits 1v1 back to Solo Live)
  // 3) Solo Live -> asks "End Broadcast?" (closes broadcast completely)
  const handleExitLiveStream = () => {
    if (!isHost) {
      performCloseLiveStream();
      return;
    }
    if (pkStateRef.current?.status === 'active') {
      setHostExitModalMode('pk');
      return;
    }
    if (coHostStateRef.current) {
      setHostExitModalMode('cohost_1v1');
      return;
    }
    setHostExitModalMode('close_broadcast');
  };

  // Viewers can tap the Opponent Host's name on the right pane to confirm & switch directly into their broad.

  if (!activeStream) return null;

  // Host metadata
  const hostVipTier = activeStream.host.vipTier ?? 0;
  const hostLevel = activeStream.host.level ?? 0;

  // LOCKED PERSPECTIVE FOR 1v1 & PK:
  // Whose broadcast this is (`activeStream.host`) ALWAYS stays fixed on the LEFT (first) side
  // and NEVER shifts to the right side — whether this host sent the invite (hostA) or accepted it (hostB).
  // The partner / opponent host ALWAYS appears on the RIGHT (next to it) side.
  const isThisBroadcastHostB = coHostState?.role === 'hostB';
  const leftCoHostMeta = {
    user: activeStream.host,
    isPrimary: true,
    isVideoOn: isCameraActive,
    isMicOn: isMicActive,
  };
  const rightCoHostMeta = {
    user: coHostState?.partnerHost || activeStream.host,
    isPrimary: false,
    isVideoOn: partnerIsVideoOn,
    isMicOn: partnerIsMicOn,
  };
  const pkLeftScoreVal = isThisBroadcastHostB
    ? pkState?.hostBScore ?? 0
    : pkState?.hostAScore ?? 0;
  const pkRightScoreVal = isThisBroadcastHostB
    ? pkState?.hostAScore ?? 0
    : pkState?.hostBScore ?? 0;
  const pkTotalPoints = pkLeftScoreVal + pkRightScoreVal;
  const pkLeftPct =
    pkTotalPoints > 0
      ? Math.max(12, Math.min(88, Math.round((pkLeftScoreVal / pkTotalPoints) * 100)))
      : 50;
  const pkPhase =
    isPkActive && pkState
      ? getPkPhaseState(
          pkState.startedAtMs,
          pkState.endsAtMs,
          pkClockNowMs,
          pkState.hostAFirst2MinCoins || 0,
          pkState.hostBFirst2MinCoins || 0
        )
      : null;
  const pkLeftContributors = isThisBroadcastHostB
    ? pkState?.hostBContributors || []
    : pkState?.hostAContributors || [];
  const pkRightContributors = isThisBroadcastHostB
    ? pkState?.hostAContributors || []
    : pkState?.hostBContributors || [];
  const pkLeftFirst2MinCoins = isThisBroadcastHostB
    ? pkState?.hostBFirst2MinCoins || 0
    : pkState?.hostAFirst2MinCoins || 0;
  const pkRightFirst2MinCoins = isThisBroadcastHostB
    ? pkState?.hostAFirst2MinCoins || 0
    : pkState?.hostBFirst2MinCoins || 0;
  const pkLeftActiveMult = isThisBroadcastHostB
    ? pkPhase?.activeMultiplierB ?? 1
    : pkPhase?.activeMultiplierA ?? 1;
  const pkRightActiveMult = isThisBroadcastHostB
    ? pkPhase?.activeMultiplierA ?? 1
    : pkPhase?.activeMultiplierB ?? 1;
  const pkLeftQualifiedMult = isThisBroadcastHostB
    ? pkPhase?.qualifiedB ?? 1
    : pkPhase?.qualifiedA ?? 1;
  const pkRightQualifiedMult = isThisBroadcastHostB
    ? pkPhase?.qualifiedA ?? 1
    : pkPhase?.qualifiedB ?? 1;

  return (
    <div
      ref={liveRootRef}
      onDoubleClick={(e) => {
        if (activeRole === 'viewer' && remoteVideoRef.current) remoteVideoRef.current.play().catch(() => {});
        if (activeRole === 'viewer' && remoteAudioRef.current && !isRemoteAudioMuted) {
          remoteAudioRef.current.play().then(() => setAutoplayBlocked(false)).catch(() => {});
        }
        if (activeRole === 'host' || !isRemoteAudioMuted) {
          window.dispatchEvent(new CustomEvent('alphamate-unlock-live-audio'));
        }
        spawnHeart(e.clientX, e.clientY);
        spawnHeart(e.clientX + 10, e.clientY - 20);
        triggerHostModeratorClearOverlay(e.target);
        if (Date.now() - lastHeartSentAtRef.current > 180) {
          lastHeartSentAtRef.current = Date.now();
          if (activeStream?.id) {
            sendLiveHeart('live', activeStream.id).catch((err) => console.warn('[Live heart send]', err));
          }
        }
      }}
      onTouchStart={handleScreenTouchOrClick}
      className={`relative w-full h-full bg-black text-white overflow-hidden flex flex-col justify-start select-none ${
        isAndroidNative ? 'am-live-gpu-safe' : ''
      }`}
    >
      <PullToRefresh
        scrollContainerRef={liveRootRef}
        label="Refreshing broadcast..."
        onRefresh={() => refreshScope('live_stream')}
      />
      {/* Dedicated remote audio output. The video element stays muted to avoid duplicate playback. */}
      {activeRole === 'viewer' && (
        <audio
          ref={remoteAudioRef}
          autoPlay
          playsInline
          preload="auto"
          className="fixed w-px h-px opacity-0 pointer-events-none"
          aria-hidden="true"
        />
      )}
      {/* Dedicated partner audio output for 1v1 Co-Host (audible to Host A, Host B, and all viewers) */}
      {isInCoHost1v1 && (
        <audio
          ref={partnerAudioRef}
          autoPlay
          playsInline
          preload="auto"
          className="fixed w-px h-px opacity-0 pointer-events-none"
          aria-hidden="true"
        />
      )}


      {/* Host / Moderator ONLY: Floating top Clear Comment History action revealed via double-tap on screen */}
      {canModerate && showClearChatOverlay && !isBroadcastEnded && (
        <div
          data-no-doubletap-clear="true"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[115] flex items-center gap-1.5 pl-3 pr-1.5 py-1.5 rounded-full bg-[#160B28]/95 border border-rose-500/45 shadow-[0_10px_30px_rgba(0,0,0,0.65)] backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-200"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              void handleClearChat();
            }}
            className="flex items-center gap-1.5 text-[11px] font-bold text-rose-100 hover:text-white cursor-pointer pr-1"
          >
            <Trash2 className="w-3.5 h-3.5 text-rose-400 shrink-0" />
            <span className="whitespace-nowrap">Clear Comment History</span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowClearChatOverlay(false);
              if (clearChatOverlayTimerRef.current) {
                clearTimeout(clearChatOverlayTimerRef.current);
                clearChatOverlayTimerRef.current = null;
              }
            }}
            className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
            aria-label="Dismiss clear comment history option"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Toast Alert Feedback */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-[120] px-4 py-2 rounded-full bg-[#180E2C]/95 border border-[#A855F7]/40 text-white text-xs font-bold shadow-2xl backdrop-blur-md flex items-center gap-2 animate-bounce pointer-events-none">
          <Sparkles className="w-3.5 h-3.5 text-[#EC4899]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* =========================================================================
          BROADCAST BACKGROUND LAYER:
          - SOLO MODE: Fullscreen real-time video (or Host DP when Camera Off)
          - 1v1 CO-HOST MODE: Deep ambient dark studio backdrop (videos live in upper 50% split box)
         ========================================================================= */}
      <div className="absolute inset-0 z-0 bg-[#0A0614] overflow-hidden">
        {!isInCoHost1v1 && !isMultiGuestStageActive ? (
          <>
            {/* Single stable <video> surface per role — shown ONLY once a live video frame is decoded (ZERO black screen!) */}
            <div className="relative w-full h-full flex items-center justify-center bg-[#0A0614] overflow-hidden">
              {activeRole === 'host' ? (
                <video
                  ref={hostVideoRef}
                  autoPlay
                  playsInline
                  muted
                  onLoadedData={() => setHostVideoReady(true)}
                  onPlaying={() => setHostVideoReady(true)}
                  className={`w-full h-full ${
                    beautyConfig.fitMode === 'wide' ? 'object-contain' : 'object-cover'
                  } ${
                    facingMode === 'user' ? 'scale-x-[-1]' : 'scale-x-100'
                  } ${isCameraActive && hostVideoReady ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                />
              ) : (
                <video
                  ref={remoteVideoRef}
                  autoPlay
                  playsInline
                  muted
                  onLoadedData={() => setRemoteVideoReady(true)}
                  onPlaying={() => setRemoteVideoReady(true)}
                  className={`w-full h-full object-cover ${
                    isCameraActive && remoteVideoReady ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                />
              )}

              {isCameraActive && (activeRole === 'host' ? hostVideoReady : remoteVideoReady) && (
                /* Clean neutral bottom/top edge readability gradient ONLY — zero pink or purple tint over the camera face */
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25 pointer-events-none" />
              )}
            </div>

            {/* =====================================================================
                HOST CAMERA OFF / AWAITING FIRST FRAME – FULLSCREEN PROFILE BACKGROUND
                - Guarantees ZERO black screen when camera toggles Off <-> On or loads
               ===================================================================== */}
            {(!isCameraActive || !(activeRole === 'host' ? hostVideoReady : remoteVideoReady)) && (
              <div className="absolute inset-0 z-[1] overflow-hidden bg-[#0A0614]">
                {/* Fullscreen Host Profile Picture (DP) */}
                <img
                  src={getHdImageUrl(activeStream.host.avatar, DEFAULT_AVATAR_URL)}
                  alt={activeStream.host.displayName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center select-none"
                />

                {/* Subtle dark gradient overlay to ensure comments and controls remain crisp & readable */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-black/75 pointer-events-none" />

                {/* Off-Camera Indicator Badge (shown only when camera is intentionally OFF) */}
                {!isCameraActive && (
                  <div className="absolute top-20 left-4 z-10 px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/10 text-white text-[11px] font-semibold flex items-center gap-1.5 pointer-events-none shadow-lg">
                    <VideoOff className="w-3.5 h-3.5 text-rose-400" />
                    <span>Host Camera is Off</span>
                  </div>
                )}
              </div>
            )}
          </>
        ) : (
          <div
            className="w-full h-full"
            style={{
              background:
                'radial-gradient(circle at 50% 25%, rgba(121, 40, 202, 0.35), rgba(10, 6, 20, 0.98) 70%)',
            }}
          />
        )}
      </div>

      {/* LAYER 2 (z-[5]): Background Gift Animation Layers (confined below stage in PK/1v1 & Multi-Guest) */}
      {activeGiftAnimations
        .filter((ev) => ev.streamId === activeStream.id)
        .map((giftEv, idx) => (
          <GiftAnimationOverlay
            key={`live_bg_${giftEv.id}`}
            layer="background"
            slotIndex={idx}
            preserveVoiceAudio={true}
            roomSpeakerMuted={activeRole === 'viewer' && isRemoteAudioMuted}
            pkLowerViewport={isInCoHost1v1 || isPkActive || isMultiGuestStageActive}
            pkLowerTopPx={isMultiGuestStageActive ? guestLowerTopPx : pkLowerTopPx}
            bannerTopPx={giftBannerTopPx > 0 ? giftBannerTopPx : undefined}
            foregroundOverComments={true}
            currentEvent={giftEv}
            onComplete={handleGiftOverlayComplete}
            onDurationDetected={handleLiveGiftDurationDetected}
            onProgress={handleLiveGiftPlaybackProgress}
          />
        ))}

      {/* Large floating mic-off overlay removed — mic/camera states are shown via compact host status icons & bottom mic control */}

      {/* Live Audio Autoplay Unmute Prompt (Audience + Host in 1v1/PK or Multi-Guest listening to Partner/Guests) */}
      {(activeRole === 'viewer' || isMultiGuestStageActive || isInCoHost1v1) && streamStatus === 'live' && autoplayBlocked && !isBroadcastEnded && (
        <button
          onClick={handleUnmuteRemoteAudio}
          className="absolute top-24 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] border border-white/30 text-white text-xs font-black shadow-2xl flex items-center gap-2 cursor-pointer animate-bounce"
        >
          <Volume2 className="w-4 h-4" />
          <span>
            {isInCoHost1v1
              ? 'Tap to Enable Partner Voice'
              : isMultiGuestStageActive
              ? 'Tap to Enable Guest Audio'
              : 'Tap to Unmute Host Audio'}
          </span>
        </button>
      )}

      {/* SFU Connecting Indicator */}
      {streamStatus === 'connecting' && !isBroadcastEnded && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1.5 rounded-full bg-black/75 border border-[#A855F7]/40 text-purple-200 text-[11px] font-bold backdrop-blur-md flex items-center gap-2 pointer-events-none">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span>{activeRole === 'host' ? 'Alpha Mate is connecting your Live...' : 'Connecting to Live Broadcast...'}</span>
        </div>
      )}

      {/* Real SFU / Media Error Overlay (Never fakes live state) */}
      {streamStatus === 'error' && !isBroadcastEnded && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl bg-[#160B2A] border border-rose-500/40 p-6 text-center shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center mx-auto mb-3">
              <Radio className="w-6 h-6 text-rose-400" />
            </div>
            <h3 className="text-base font-black text-white mb-1.5">
              {activeRole === 'host'
                ? /permission|camera|microphone/i.test(streamError || '')
                  ? 'Camera & Mic Permission Required'
                  : 'Could Not Start Live Stream'
                : 'Stream Connection Unavailable'}
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed mb-5">
              {streamError || 'Network Error — please check your connection and try again.'}
            </p>
            <div className="flex gap-2">
              <button
                onClick={closeLiveStream}
                className="flex-1 h-11 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold hover:bg-zinc-700 cursor-pointer"
              >
                Exit
              </button>
              <button
                onClick={() => {
                  setStreamStatus('connecting');
                  setStreamError(null);
                  setRetryToken((n) => n + 1);
                  void refreshScope('live_stream');
                }}
                className="flex-1 h-11 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold cursor-pointer"
              >
                Retry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Animated Hearts Area */}
      <div className="absolute right-6 bottom-28 z-20 pointer-events-none w-20 h-56 flex flex-col items-center justify-end">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute animate-float-heart"
            style={{
              transform: `translateX(${heart.x}px)`,
              color: heart.color,
            }}
          >
            <Heart className="w-7 h-7 fill-current drop-shadow-[0_0_8px_currentColor]" />
          </div>
        ))}
      </div>

      {/* LAYER 5 (z-[42]): Foreground Gift Animation Layers (IN FRONT OF comments z-30, rising up to Cancel PK line in PK/1v1 and strictly below Guest window in Multi-Guest) */}
      {activeGiftAnimations
        .filter((ev) => ev.streamId === activeStream.id)
        .map((giftEv, idx) => (
          <GiftAnimationOverlay
            key={`live_fg_${giftEv.id}`}
            layer="foreground"
            slotIndex={idx}
            preserveVoiceAudio={true}
            roomSpeakerMuted={activeRole === 'viewer' && isRemoteAudioMuted}
            pkLowerViewport={isInCoHost1v1 || isPkActive || isMultiGuestStageActive}
            pkLowerTopPx={isMultiGuestStageActive ? guestLowerTopPx : pkLowerTopPx}
            bannerTopPx={giftBannerTopPx > 0 ? giftBannerTopPx : undefined}
            foregroundOverComments={true}
            currentEvent={giftEv}
            onComplete={handleGiftOverlayComplete}
            onDurationDetected={handleLiveGiftDurationDetected}
            onProgress={handleLiveGiftPlaybackProgress}
          />
        ))}

      {/* LAYER 7 (z-[45]): Top Overlay Bar
          - In 1v1 / PK mode: Strictly 2 compact horizontal rows with ZERO wrapping into 3 lines and ZERO gap above the PK box
          - In Solo mode: Classic spacious top overlay layout */}
      {isInCoHost1v1 ? (
        <div className="relative z-[45] pt-1.5 pb-1 px-2 shrink-0 flex flex-col gap-1 pointer-events-none bg-gradient-to-b from-[#0E071B]/95 to-transparent">
          {/* Row 1 (Single Line): Host Capsule (Avatar, Name, Level, Timer, Follow) <-> Viewers, Hearts, Close */}
          <div className="flex items-center justify-between gap-1.5 flex-nowrap min-w-0 pointer-events-auto">
            <div
              onClick={() => {
                if (activeRole === 'viewer') {
                  setSelectedUserForActionSheet(activeStream.host);
                  setShowUserActionSheet(true);
                }
              }}
              className={`flex items-center gap-1.5 p-0.5 pl-1 pr-2 rounded-full bg-black/70 border border-white/10 shadow-md min-w-0 flex-1 max-w-[62%] ${
                activeRole === 'viewer' ? 'cursor-pointer hover:border-[#A855F7]/40' : ''
              }`}
            >
              <VipAvatarFrame
                avatarUrl={activeStream.host.avatar}
                vipTier={hostVipTier}
                size="sm"
                showCrownBadge={true}
              />
              <div className="flex flex-col min-w-0 flex-1">
                <div className="flex items-center gap-1 min-w-0">
                  <span className="text-[11px] font-black text-white truncate">
                    {activeStream.host.displayName}
                  </span>
                  <LevelBadgeIcon level={hostLevel} size="xs" className="shrink-0" />
                  {hostVipTier > 0 && (
                    <span className="hidden sm:inline px-1 rounded bg-[#7928CA]/30 text-[#C084FC] text-[8px] font-black shrink-0 whitespace-nowrap">
                      VIP {hostVipTier}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-[9px] text-zinc-300 leading-none mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span className="tabular-nums">{formatTime(durationSecs)}</span>
                </div>
              </div>

              {!isHost && activeStream?.host?.id && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    void handleToggleFollowUser(activeStream.host);
                  }}
                  className={`px-2 py-0.5 rounded-full text-[9px] font-bold transition-all cursor-pointer shrink-0 whitespace-nowrap ${
                    isFollowing && hostFollowsMe
                      ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/40'
                      : isFollowing
                      ? 'bg-zinc-700 text-zinc-200'
                      : 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-sm'
                  }`}
                >
                  {isFollowing && hostFollowsMe
                    ? 'Friends'
                    : isFollowing
                    ? 'Following'
                    : hostFollowsMe
                    ? 'Follow'
                    : '+ Follow'}
                </button>
              )}
            </div>

            <div className="flex items-center gap-1 shrink-0 flex-nowrap">
              <button
                onClick={() => setShowViewersModal(true)}
                className="flex items-center gap-1 px-2 py-1 rounded-full bg-black/70 border border-white/10 hover:border-[#A855F7]/40 text-[10px] font-bold text-zinc-200 hover:text-white cursor-pointer whitespace-nowrap"
                title="View Live Audience"
              >
                <Users className="w-3 h-3 text-[#C084FC] shrink-0" />
                <span className="tabular-nums">{viewerCount.toLocaleString()}</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  spawnHeart();
                  if (activeStream?.id) {
                    sendLiveHeart('live', activeStream.id).catch((err) => console.warn('[Live heart send]', err));
                  }
                }}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-pink-500/15 border border-pink-400/40 text-pink-200 hover:bg-pink-500/25 active:scale-95 transition-all cursor-pointer shrink-0 whitespace-nowrap"
                title="Send a heart"
                aria-label="Send a heart"
              >
                <Heart className="w-3 h-3 fill-pink-500 text-pink-300 shrink-0" />
                <span className="text-[10px] font-black tabular-nums">{totalHeartCount.toLocaleString()}</span>
              </button>

              <button
                onClick={handleExitLiveStream}
                className="w-7 h-7 rounded-full bg-black/70 border border-white/15 flex items-center justify-center text-zinc-200 hover:text-white cursor-pointer shrink-0"
                title="Leave Stream"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Row 2 (Single Line): Stream Top Givers <-> PK Button, Perspective, Latency, Refresh */}
          <div className="flex items-center justify-between gap-1.5 flex-nowrap min-w-0 pointer-events-auto">
            <div className="min-w-0 flex-1 overflow-hidden">
              <TopGiversLeaderboard
                givers={sessionGivers}
                currentUser={currentUser}
                onSelectUser={(targetUser) => {
                  setSelectedUserForActionSheet(targetUser);
                  setShowUserActionSheet(true);
                }}
                onOpenGiftDrawer={() => setShowGiftDrawer(true)}
              />
            </div>

            <div className="flex items-center gap-1 shrink-0 flex-nowrap">
              {activeRole === 'host' && !isPkActive && (
                <button
                  type="button"
                  disabled={pkRequestPending}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRequestPkMatch();
                  }}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black shadow-md transition-all shrink-0 whitespace-nowrap ${
                    pkRequestPending
                      ? 'bg-amber-500/25 text-amber-200 border border-amber-400/40 cursor-wait'
                      : 'bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white border border-white/30 active:scale-95 cursor-pointer'
                  }`}
                  title="Request 5-Minute PK Match"
                >
                  <Swords className="w-3 h-3 shrink-0" />
                  <span className="tabular-nums">
                    {pkRequestPending ? 'PK...' : 'PK'}
                  </span>
                </button>
              )}

              {isHostByUser && (
                <button
                  onClick={handleToggleRolePerspective}
                  className="px-1.5 py-0.5 rounded-full bg-[#180E2C]/90 border border-[#A855F7]/40 text-[9px] font-bold text-[#C084FC] hover:text-white transition-colors cursor-pointer flex items-center gap-0.5 shrink-0 whitespace-nowrap"
                  title="Toggle between Host Controls and Viewer Mode"
                >
                  {activeRole === 'host' ? (
                    <Radio className="w-3 h-3 text-emerald-400 shrink-0" />
                  ) : (
                    <Eye className="w-3 h-3 text-cyan-400 shrink-0" />
                  )}
                  <span className="hidden xs:inline">{activeRole === 'host' ? 'Host' : 'Viewer'}</span>
                </button>
              )}

              {isHost && activeStream?.id && (
                <NetworkLatencyMonitor
                  mode="solo_live"
                  sessionId={activeStream.id}
                  enabled={isHost}
                />
              )}

              <RefreshScopeButton
                scope="live_stream"
                compact
                className="w-6 h-6 shrink-0"
                title="Refresh Broadcast & Network"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="relative z-[45] pt-2.5 px-2 sm:px-3 shrink-0 flex items-start justify-between gap-1.5 pointer-events-none">
          {/* Left Column: Host Capsule on top + Top Givers Leaderboard line directly underneath it */}
          <div className="flex flex-col items-start gap-1 flex-1 min-w-0 max-w-[56%] sm:max-w-[60%] pointer-events-auto">
            {/* Host Capsule with VIP Avatar Frame, Name, Level & VIP */}
            <div
              onClick={() => {
                if (activeRole === 'viewer') {
                  setSelectedUserForActionSheet(activeStream.host);
                  setShowUserActionSheet(true);
                }
              }}
              className={`flex items-center gap-1.5 p-1 pl-1.5 pr-2 rounded-full bg-black/65 backdrop-blur-md border border-white/10 shadow-lg min-w-0 max-w-full ${
                activeRole === 'viewer' ? 'cursor-pointer hover:border-[#A855F7]/40' : ''
              }`}
            >
              <VipAvatarFrame
                avatarUrl={activeStream.host.avatar}
                vipTier={hostVipTier}
                size="sm"
                showCrownBadge={true}
              />
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-black text-white truncate max-w-[65px] sm:max-w-[85px]">
                    {activeStream.host.displayName}
                  </span>
                  <LevelBadgeIcon level={hostLevel} size="xs" className="shrink-0" />
                  {hostVipTier > 0 && (
                    <span className="hidden xs:inline px-1 py-0.2 rounded bg-[#7928CA]/30 text-[#C084FC] text-[8px] font-black shrink-0">
                      VIP {hostVipTier}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-[9px] text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{formatTime(durationSecs)}</span>
                </div>
              </div>

              {/* Follow / Following / Friends Button (Persisted in Firestore) */}
              {!isHost && activeStream?.host?.id && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    void handleToggleFollowUser(activeStream.host);
                  }}
                  className={`ml-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold transition-all cursor-pointer shrink-0 ${
                    isFollowing && hostFollowsMe
                      ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/40'
                      : isFollowing
                      ? 'bg-zinc-700 text-zinc-200'
                      : 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-sm'
                  }`}
                >
                  {isFollowing && hostFollowsMe
                    ? 'Friends'
                    : isFollowing
                    ? 'Following'
                    : hostFollowsMe
                    ? 'Follow Back'
                    : '+ Follow'}
                </button>
              )}
            </div>

            {/* Top Givers Leaderboard Line (Directly Below Host Name on Left) */}
            <TopGiversLeaderboard
              givers={sessionGivers}
              currentUser={currentUser}
              onSelectUser={(targetUser) => {
                setSelectedUserForActionSheet(targetUser);
                setShowUserActionSheet(true);
              }}
              onOpenGiftDrawer={() => setShowGiftDrawer(true)}
            />
          </div>

          {/* Right Top Actions: Viewer Count, Perspective Switcher (Host <-> Viewer), Close */}
          <div className="flex flex-wrap items-center justify-end gap-1 shrink-0 max-w-[44%] sm:max-w-none pointer-events-auto">
            {/* Audience Rush / Viewers Count */}
            <button
              onClick={() => setShowViewersModal(true)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/10 hover:border-[#A855F7]/40 text-[10px] font-bold text-zinc-200 hover:text-white cursor-pointer transition-all"
              title="View Live Audience"
            >
              <Users className="w-3 h-3 text-[#C084FC]" />
              <span>{viewerCount.toLocaleString()}</span>
            </button>

            {/* Separate interactive Heart action; kept beside viewers and away from Exit. */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                spawnHeart();
                if (activeStream?.id) {
                  sendLiveHeart('live', activeStream.id).catch((err) => console.warn('[Live heart send]', err));
                }
              }}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-pink-500/15 border border-pink-400/40 text-pink-200 hover:bg-pink-500/25 active:scale-95 transition-all cursor-pointer shrink-0"
              title="Send a heart"
              aria-label="Send a heart"
            >
              <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-300" />
              <span className="text-[10px] font-black tabular-nums">{totalHeartCount.toLocaleString()}</span>
            </button>

            {/* Perspective Tester Toggle (Host Only) */}
            {isHostByUser && (
              <button
                onClick={handleToggleRolePerspective}
                className="px-1.5 py-1 rounded-full bg-[#180E2C]/90 border border-[#A855F7]/40 text-[9px] font-bold text-[#C084FC] hover:text-white transition-colors cursor-pointer flex items-center gap-0.5"
                title="Toggle between Host Controls and Viewer Mode"
              >
                {activeRole === 'host' ? <Radio className="w-3 h-3 text-emerald-400" /> : <Eye className="w-3 h-3 text-cyan-400" />}
                <span className="hidden xs:inline">{activeRole === 'host' ? 'Host' : 'Viewer'}</span>
              </button>
            )}

            {/* Real-Time Network Latency Monitor (Host Only, Solo WebRTC) */}
            {isHost && activeStream?.id && (
              <NetworkLatencyMonitor
                mode="solo_live"
                sessionId={activeStream.id}
                enabled={isHost}
              />
            )}

            {/* Scoped Broadcast Refresh Button (never closes broadcast) */}
            <RefreshScopeButton
              scope="live_stream"
              compact
              className="w-7 h-7"
              title="Refresh Broadcast & Network"
            />

            {/* Close Live Button */}
            <button
              onClick={handleExitLiveStream}
              className="w-7 h-7 rounded-full bg-black/65 backdrop-blur-md border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
              title="Leave Stream"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          1v1 CO-HOST & PK UPPER 43% SPLIT-SCREEN (FLUSH DIRECTLY BELOW 2-ROW TOP BAR)
          Left 50% = Host A | Right 50% = Host B | Video + Audio for Both Hosts & Viewers
         ========================================================================= */}
      {isInCoHost1v1 && coHostState && (
        <div className="relative z-20 w-full shrink-0 mt-0 flex flex-col">
          {/* Measured upper boundary (Split Stage + PK Top-3 / MVP Strip): PK/1v1 gifts start strictly below this line */}
          <div ref={pkStageBoundaryRef} className="w-full flex flex-col">
            {/* Upper 43vh 1v1 / PK Video Split Frame */}
            <div
              ref={pkVideoFrameRef}
              className="relative w-full h-[43vh] bg-[#140926] border-y border-purple-500/40 overflow-hidden shadow-2xl"
            >
            {/* Active 5-Minute PK Top Progress Bar & Match Timer (TOP) */}
            {isPkActive && (
              <div className="absolute top-0 inset-x-0 z-30 pointer-events-none">
                <div className="relative h-5 w-full flex overflow-hidden bg-black/65 border-b border-white/15">
                  <div
                    className="h-full bg-gradient-to-r from-[#7928CA] via-[#EC4899] to-pink-400 transition-all duration-300 flex items-center pl-2"
                    style={{ width: `${pkLeftPct}%` }}
                  >
                    <span className="text-[10px] font-black text-white drop-shadow tabular-nums">
                      {pkLeftScoreVal.toLocaleString()}
                    </span>
                  </div>
                  <div
                    className="h-full bg-gradient-to-l from-amber-500 via-orange-500 to-rose-500 transition-all duration-300 flex items-center justify-end pr-2"
                    style={{ width: `${100 - pkLeftPct}%` }}
                  >
                    <span className="text-[10px] font-black text-white drop-shadow tabular-nums">
                      {pkRightScoreVal.toLocaleString()}
                    </span>
                  </div>
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-2.5 py-0.5 rounded-full bg-[#120722]/95 border border-amber-400/70 text-[10px] font-black text-amber-300 flex items-center gap-1 shadow-lg">
                    <Swords className="w-3 h-3 text-pink-400" />
                    <span className="tabular-nums">{formatTime(pkRemainingSec)}</span>
                  </div>
                </div>
              </div>
            )}

            {/* PK Match End: Winner Celebration (Laughing/Happy Emoji + Confetti + Big Score + Spinning MVP DP)
                vs Loser Crying Animation (Crying Emoji + Falling Teardrops + Big Score) — Visible to Both Hosts & Viewers */}
            {pkWinnerBanner && (() => {
              const bannerLeftScore = isThisBroadcastHostB
                ? pkWinnerBanner.rightScore
                : pkWinnerBanner.leftScore;
              const bannerRightScore = isThisBroadcastHostB
                ? pkWinnerBanner.leftScore
                : pkWinnerBanner.rightScore;
              const bannerLeftHostName = isThisBroadcastHostB
                ? pkWinnerBanner.rightHostName
                : pkWinnerBanner.leftHostName;
              const bannerRightHostName = isThisBroadcastHostB
                ? pkWinnerBanner.leftHostName
                : pkWinnerBanner.rightHostName;
              const bannerWinnerSide: 'left' | 'right' | 'draw' = pkWinnerBanner.isDraw
                ? 'draw'
                : isThisBroadcastHostB
                ? pkWinnerBanner.winnerSide === 'left'
                  ? 'right'
                  : 'left'
                : pkWinnerBanner.winnerSide;
              return (
              <div className="absolute inset-0 z-40 pointer-events-none overflow-hidden">
                {pkWinnerBanner.isDraw ? (
                  <div className="w-full h-full bg-black/65 flex items-center justify-center p-4 text-center">
                    <div className="px-5 py-3.5 rounded-2xl bg-[#1A0D32]/95 border border-amber-400/70 shadow-2xl animate-pk-score-pop">
                      <div className="text-3xl mb-1">🤝✨</div>
                      <p className="text-base font-black text-white tracking-wide">PK MATCH DRAW!</p>
                      <div className="mt-1.5 flex items-center justify-center gap-3 text-lg font-black text-amber-300 tabular-nums">
                        <span>{bannerLeftScore.toLocaleString()}</span>
                        <span className="text-xs text-zinc-400">VS</span>
                        <span>{bannerRightScore.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full grid grid-cols-2">
                    {(['left', 'right'] as const).map((panelSide) => {
                      const isWinnerPanel = bannerWinnerSide === panelSide;
                      const sideScore =
                        panelSide === 'left' ? bannerLeftScore : bannerRightScore;
                      const sideHostName =
                        panelSide === 'left'
                          ? bannerLeftHostName
                          : bannerRightHostName;
                      return (
                        <div
                          key={panelSide}
                          className={`relative flex flex-col items-center justify-center p-2 overflow-hidden ${
                            isWinnerPanel
                              ? 'bg-gradient-to-b from-amber-500/30 via-yellow-500/15 to-black/75 border-r border-amber-400/40'
                              : 'bg-gradient-to-b from-sky-950/60 via-slate-900/55 to-black/80'
                          }`}
                        >
                          {isWinnerPanel ? (
                            <>
                              {/* Rising / Falling Celebration Confetti Sparks on Winner Side */}
                              {[
                                { left: '10%', delay: '0s', x: '-12px', icon: '🎉' },
                                { left: '28%', delay: '0.35s', x: '14px', icon: '✨' },
                                { left: '52%', delay: '0.15s', x: '-10px', icon: '🎊' },
                                { left: '74%', delay: '0.55s', x: '16px', icon: '⭐' },
                                { left: '88%', delay: '0.25s', x: '-14px', icon: '🎉' },
                              ].map((c, idx) => (
                                <span
                                  key={idx}
                                  className="absolute top-0 text-sm animate-pk-confetti pointer-events-none select-none"
                                  style={
                                    {
                                      left: c.left,
                                      animationDelay: c.delay,
                                      '--confetti-x': c.x,
                                    } as React.CSSProperties
                                  }
                                >
                                  {c.icon}
                                </span>
                              ))}

                              <div className="relative z-10 flex flex-col items-center text-center">
                                {/* Laughing / Happy Celebration Emoji + WIN Crown Ribbon */}
                                <div className="flex items-center gap-1 mb-1">
                                  <span className="text-2xl sm:text-3xl animate-pk-win-joy drop-shadow-[0_0_12px_rgba(251,191,36,0.9)]">
                                    🥳
                                  </span>
                                  <div className="px-3 py-0.5 rounded-md bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-[#1E1102] text-xs font-black tracking-wider shadow-[0_0_20px_rgba(251,191,36,0.75)] flex items-center gap-1">
                                    <Crown className="w-3.5 h-3.5" />
                                    <span>WIN</span>
                                  </div>
                                  <span
                                    className="text-2xl sm:text-3xl animate-pk-win-joy drop-shadow-[0_0_12px_rgba(251,191,36,0.9)]"
                                    style={{ animationDelay: '0.2s' }}
                                  >
                                    😄
                                  </span>
                                </div>

                                {/* Large Prominent Actual Score for Winner */}
                                <div className="animate-pk-score-pop mb-1.5">
                                  <p className="text-xl sm:text-2xl font-black text-amber-200 tabular-nums leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                                    {sideScore.toLocaleString()}
                                  </p>
                                  <p className="text-[9px] font-bold text-amber-100/90 truncate max-w-[135px] mt-0.5">
                                    {sideHostName}
                                  </p>
                                </div>

                                {/* Spinning Enlarged MVP DP Directly Underneath WIN Tag */}
                                {pkWinnerBanner.mvpContributor && (
                                  <div className="flex flex-col items-center animate-mvp-spin">
                                    <div className="relative">
                                      <img
                                        src={pkWinnerBanner.mvpContributor.avatar}
                                        alt={pkWinnerBanner.mvpContributor.displayName}
                                        referrerPolicy="no-referrer"
                                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover ring-[3px] ring-amber-400 shadow-[0_0_28px_rgba(251,191,36,0.85)]"
                                      />
                                      <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-gradient-to-r from-amber-400 to-orange-500 text-[#1D0F02] text-[9.5px] font-black tracking-wider shadow-lg border border-yellow-200">
                                        MVP
                                      </span>
                                    </div>
                                    <p className="mt-2.5 text-[10px] font-black text-white truncate max-w-[130px] drop-shadow">
                                      {pkWinnerBanner.mvpContributor.displayName}
                                    </p>
                                    <p className="text-[9.5px] font-bold text-amber-300 tabular-nums drop-shadow">
                                      {pkWinnerBanner.mvpContributor.points.toLocaleString()} pts
                                    </p>
                                  </div>
                                )}
                              </div>
                            </>
                          ) : (
                            <>
                              {/* Falling Crying Teardrops on Loser Side */}
                              {[
                                { left: '18%', delay: '0s' },
                                { left: '38%', delay: '0.45s' },
                                { left: '62%', delay: '0.2s' },
                                { left: '82%', delay: '0.65s' },
                              ].map((drop, idx) => (
                                <span
                                  key={idx}
                                  className="absolute top-6 text-sm animate-pk-teardrop pointer-events-none select-none"
                                  style={{ left: drop.left, animationDelay: drop.delay }}
                                >
                                  💧
                                </span>
                              ))}

                              <div className="relative z-10 flex flex-col items-center text-center">
                                <span className="text-4xl sm:text-5xl animate-pk-lose-cry drop-shadow-[0_4px_14px_rgba(56,189,248,0.6)] mb-1">
                                  😭
                                </span>
                                <div className="px-3 py-0.5 rounded-md bg-slate-900/90 border border-sky-400/50 text-sky-200 text-xs font-black tracking-wider shadow-lg mb-1.5">
                                  LOSE
                                </div>
                                {/* Large Prominent Actual Score for Loser */}
                                <div className="animate-pk-score-pop">
                                  <p className="text-xl sm:text-2xl font-black text-sky-200 tabular-nums leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                                    {sideScore.toLocaleString()}
                                  </p>
                                  <p className="text-[9px] font-bold text-slate-300 truncate max-w-[135px] mt-0.5">
                                    {sideHostName}
                                  </p>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
              );
            })()}

            {/* 50/50 Dual Host Split Grid (Left = Always THIS broadcast's Host, Right = Always Partner/Opponent Host) */}
            <div className="w-full h-full grid grid-cols-2 gap-[2px] bg-purple-500/30">
              {[
                {
                  side: 'left' as const,
                  meta: leftCoHostMeta,
                  score: pkLeftScoreVal,
                  activeMult: pkLeftActiveMult,
                  qualifiedMult: pkLeftQualifiedMult,
                },
                {
                  side: 'right' as const,
                  meta: rightCoHostMeta,
                  score: pkRightScoreVal,
                  activeMult: pkRightActiveMult,
                  qualifiedMult: pkRightQualifiedMult,
                },
              ].map(({ side, meta, score, activeMult, qualifiedMult }) => {
                const tileVideoReady = meta.isPrimary
                  ? activeRole === 'host'
                    ? hostVideoReady
                    : remoteVideoReady
                  : partnerVideoReady;
                const showLiveTileVideo = meta.isVideoOn && tileVideoReady;
                return (
                <div key={side} className="relative w-full h-full bg-[#0C0618] overflow-hidden">
                  {meta.isPrimary ? (
                    activeRole === 'host' ? (
                      <video
                        ref={hostVideoRef}
                        autoPlay
                        playsInline
                        muted
                        onLoadedData={() => setHostVideoReady(true)}
                        onPlaying={() => setHostVideoReady(true)}
                        className={`w-full h-full object-cover ${
                          facingMode === 'user' ? 'scale-x-[-1]' : 'scale-x-100'
                        } ${showLiveTileVideo ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                      />
                    ) : (
                      <video
                        ref={remoteVideoRef}
                        autoPlay
                        playsInline
                        muted
                        onLoadedData={() => setRemoteVideoReady(true)}
                        onPlaying={() => setRemoteVideoReady(true)}
                        className={`w-full h-full object-cover ${
                          showLiveTileVideo ? 'opacity-100' : 'opacity-0 pointer-events-none'
                        }`}
                      />
                    )
                  ) : (
                    <video
                      ref={partnerVideoRef}
                      autoPlay
                      playsInline
                      muted
                      onLoadedData={() => setPartnerVideoReady(true)}
                      onPlaying={() => setPartnerVideoReady(true)}
                      className={`w-full h-full object-cover ${
                        showLiveTileVideo ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                    />
                  )}

                  {/* Full-Card Crisp HD Profile Picture (DP) whenever Camera is OFF OR waiting for first decoded frame — ZERO black screen & NO large overlay banner! */}
                  {!showLiveTileVideo && (
                    <div className="absolute inset-0 z-[1] bg-[#0D071B]">
                      <img
                        src={getHdImageUrl(meta.user.avatar, DEFAULT_AVATAR_URL)}
                        alt={meta.user.displayName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center select-none"
                      />
                      <div className="absolute inset-0 bg-black/20 pointer-events-none" />
                    </div>
                  )}

                  {/* One-Sided Opponent Mute Control (On Opponent's Video Frame ONLY):
                      Positioned cleanly above the opponent's bottom name bar so it never collides with the PK Score Bar or below-bar Gift Banner / SFX */}
                  {!meta.isPrimary && activeRole === 'host' && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleMutePartnerHost();
                      }}
                      className={`absolute bottom-8 ${
                        side === 'left' ? 'left-1.5' : 'right-1.5'
                      } z-30 flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-black shadow-lg border transition-all active:scale-95 cursor-pointer ${
                        isPartnerMutedByHost
                          ? 'bg-rose-600/95 text-white border-rose-300/60'
                          : 'bg-black/70 text-zinc-100 border-white/20 hover:bg-black/85'
                      }`}
                      title={
                        isPartnerMutedByHost
                          ? 'Unmute opponent for you & your audience'
                          : 'Mute opponent for you & your audience only'
                      }
                    >
                      {isPartnerMutedByHost ? (
                        <>
                          <VolumeX className="w-3 h-3 shrink-0" />
                          <span>Muted</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3 h-3 shrink-0 text-emerald-300" />
                          <span>Mute</span>
                        </>
                      )}
                    </button>
                  )}

                  {/* Viewer indicator when their Host has muted the Opponent's audio for this side */}
                  {!meta.isPrimary && activeRole === 'viewer' && isPartnerMutedByHost && (
                    <div
                      className={`absolute bottom-8 ${
                        side === 'left' ? 'left-1.5' : 'right-1.5'
                      } z-20 flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-600/90 border border-rose-300/50 text-[9px] font-black text-white pointer-events-none shadow-md`}
                    >
                      <VolumeX className="w-3 h-3 shrink-0" />
                      <span>Muted</span>
                    </div>
                  )}

                  {/* Active 2x / 3x Corner Indicator on Qualified Side during Minute 3 */}
                  {isPkActive && pkPhase?.phase === 'bonus' && activeMult > 1 && (
                    <div
                      className={`absolute ${
                        !meta.isPrimary ? 'top-14' : 'top-6'
                      } ${
                        side === 'left' ? 'left-1.5' : 'right-1.5'
                      } z-20 px-2 py-0.5 rounded-md font-black text-[10px] tracking-wide shadow-lg flex items-center gap-1 pointer-events-none ${
                        activeMult === 3
                          ? 'bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-500 text-[#1D0F02] border border-yellow-100'
                          : 'bg-gradient-to-r from-[#EC4899] to-[#7928CA] text-white border border-pink-200/70'
                      }`}
                    >
                      <Flame className="w-3 h-3 shrink-0" />
                      <span>{activeMult}X ACTIVE</span>
                    </div>
                  )}

                  {/* Subtle bottom gradient + Host Name/Profile Area + Independent Small Mic & Camera Status Icons:
                      - Left pane = current broad host (always where viewer's gifts & double-taps count)
                      - Right pane = opponent host: tapping their name prompts Viewer to Switch to Opponent's Broad */}
                  {(() => {
                    const isSecondHostPane = !meta.isPrimary;
                    const isFollowingSecondHost = Boolean(
                      meta.user?.id && followingUserIds.includes(meta.user.id)
                    );
                    const canFollowSecondHost =
                      isSecondHostPane &&
                      Boolean(meta.user?.id) &&
                      meta.user.id !== myEffectiveUid;
                    const canViewerSwitchToOpponentBroad =
                      isSecondHostPane &&
                      !isHost &&
                      activeRole === 'viewer' &&
                      !myGuestSeat &&
                      Boolean(meta.user?.id) &&
                      Boolean(coHostState?.partnerStreamId) &&
                      coHostState?.partnerStreamId !== activeStream.id;

                    return (
                      <div
                        className={`absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-black/95 via-black/60 to-transparent flex items-center justify-between gap-1 z-20 ${
                          canViewerSwitchToOpponentBroad || isSecondHostPane
                            ? 'pointer-events-auto'
                            : 'pointer-events-none'
                        }`}
                      >
                        <div className="flex items-center gap-1 min-w-0">
                          {canViewerSwitchToOpponentBroad ? (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (coHostState?.partnerStreamId) {
                                  setSwitchBroadConfirmTarget({
                                    host: meta.user,
                                    streamId: coHostState.partnerStreamId,
                                  });
                                }
                              }}
                              className="flex items-center gap-1 min-w-0 max-w-full px-1.5 py-0.5 rounded-full bg-black/70 hover:bg-[#7928CA]/80 border border-white/25 hover:border-pink-300/70 active:scale-95 transition-all cursor-pointer shadow-sm"
                              title={`Switch to ${meta.user.displayName}'s Broad`}
                            >
                              <img
                                src={safeImageSrc(meta.user.avatar, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL}
                                alt={meta.user.displayName}
                                referrerPolicy="no-referrer"
                                className="w-4 h-4 rounded-full object-cover border border-white/45 shrink-0"
                              />
                              <span className="text-[10px] font-black text-white truncate max-w-[62px] sm:max-w-[88px]">
                                {meta.user.displayName}
                              </span>
                              <ArrowRightLeft className="w-2.5 h-2.5 text-pink-300 shrink-0" />
                            </button>
                          ) : (
                            <div className="flex items-center gap-1 min-w-0">
                              <img
                                src={safeImageSrc(meta.user.avatar, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL}
                                alt={meta.user.displayName}
                                referrerPolicy="no-referrer"
                                className="w-4.5 h-4.5 rounded-full object-cover border border-white/40 shrink-0"
                              />
                              <span className="text-[10px] font-black text-white truncate max-w-[68px] sm:max-w-[92px]">
                                {meta.user.displayName}
                              </span>
                            </div>
                          )}

                          {/* Independent Real-Time Microphone & Camera Status Icons for THIS Host (Visible to Viewers & Hosts) */}
                          <div className="flex items-center gap-0.5 shrink-0 pointer-events-none">
                            <span
                              className={`w-4 h-4 rounded-full flex items-center justify-center border ${
                                meta.isMicOn
                                  ? 'bg-black/55 border-emerald-400/45 text-emerald-300'
                                  : 'bg-rose-600/85 border-rose-300/70 text-white'
                              }`}
                              title={
                                meta.isMicOn
                                  ? `${meta.user.displayName}'s Microphone is ON`
                                  : `${meta.user.displayName}'s Microphone is OFF`
                              }
                            >
                              {meta.isMicOn ? (
                                <Mic className="w-2.5 h-2.5" />
                              ) : (
                                <MicOff className="w-2.5 h-2.5" />
                              )}
                            </span>
                            <span
                              className={`w-4 h-4 rounded-full flex items-center justify-center border ${
                                meta.isVideoOn
                                  ? 'bg-black/55 border-emerald-400/45 text-emerald-300'
                                  : 'bg-rose-600/85 border-rose-300/70 text-white'
                              }`}
                              title={
                                meta.isVideoOn
                                  ? `${meta.user.displayName}'s Camera is ON`
                                  : `${meta.user.displayName}'s Camera is OFF`
                              }
                            >
                              {meta.isVideoOn ? (
                                <Video className="w-2.5 h-2.5" />
                              ) : (
                                <VideoOff className="w-2.5 h-2.5" />
                              )}
                            </span>
                          </div>

                          {/* '+' Follow button right beside the second host's name (follows without switching stream) */}
                          {canFollowSecondHost && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                void handleToggleFollowUser(meta.user);
                              }}
                              className={`w-4.5 h-4.5 rounded-full flex items-center justify-center shrink-0 transition-all active:scale-90 cursor-pointer shadow-md border ${
                                isFollowingSecondHost
                                  ? 'bg-emerald-500/30 border-emerald-400/60 text-emerald-200'
                                  : 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] border-white/35 text-white'
                              }`}
                              title={
                                isFollowingSecondHost
                                  ? `Following ${meta.user.displayName}`
                                  : `Follow ${meta.user.displayName}`
                              }
                              aria-label={
                                isFollowingSecondHost
                                  ? `Following ${meta.user.displayName}`
                                  : `Follow ${meta.user.displayName}`
                              }
                            >
                              {isFollowingSecondHost ? (
                                <Check className="w-2.5 h-2.5 stroke-[3]" />
                              ) : (
                                <Plus className="w-2.5 h-2.5 stroke-[3]" />
                              )}
                            </button>
                          )}
                        </div>
                        <div className="flex items-center gap-1 shrink-0 pointer-events-none">
                          {isPkActive && pkPhase?.phase === 'qualifying' && qualifiedMult > 1 && (
                            <span className="text-[9px] font-black text-amber-300">
                              {qualifiedMult}x Ready
                            </span>
                          )}
                          {isPkActive && (
                            <span className="text-[10px] font-black text-pink-200 tabular-nums drop-shadow">
                              {score.toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </div>
                );
              })}
            </div>

          </div>

          {/* =====================================================================
              PK MATCH BOTTOM STRIP (Directly Below Split Stage):
              1) Per-Side Top 3 Match Contributors (#1, #2, #3 + MVP on leader) — tappable to open full match list
              2) Bottom 2x / 3x Multiplier Countdown Timer (Minute 1-2 qualification & Minute 3 active 2x/3x timer)
             ===================================================================== */}
          {isPkActive && pkPhase && (
            <div className="w-full bg-[#120824]/95 border-b border-purple-500/35 px-2 py-1 flex flex-col gap-1 pointer-events-auto">
              {/* Row 1: Left Top-3 Match Contributors | Bottom Multiplier Timer | Right Top-3 Match Contributors */}
              <div className="flex items-center justify-between gap-1.5">
                {/* Left Host Top 3 Match Contributors */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPkContributorsModalSide('left');
                  }}
                  className="flex items-center gap-1 min-w-0 cursor-pointer group"
                  title="Tap to view all PK match contributors for left host"
                >
                  {[0, 1, 2].map((slotIdx) => {
                    const contrib = pkLeftContributors[slotIdx];
                    const rank = slotIdx + 1;
                    const isMvp = rank === 1 && pkLeftScoreVal > pkRightScoreVal && Boolean(contrib);
                    return (
                      <div key={slotIdx} className="relative shrink-0">
                        {contrib ? (
                          <img
                            src={contrib.avatar}
                            alt={contrib.displayName}
                            referrerPolicy="no-referrer"
                            className={`w-6 h-6 rounded-full object-cover ${
                              rank === 1
                                ? 'ring-[1.5px] ring-amber-400'
                                : rank === 2
                                ? 'ring-[1.5px] ring-slate-300'
                                : 'ring-[1.5px] ring-orange-400'
                            }`}
                          />
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-[8px] font-bold text-zinc-500">
                            {rank}
                          </div>
                        )}
                        {contrib && (
                          <span
                            className={`absolute -bottom-1 left-1/2 -translate-x-1/2 px-1 rounded text-[7px] font-black leading-tight ${
                              isMvp
                                ? 'bg-amber-400 text-[#1D0F02]'
                                : rank === 1
                                ? 'bg-amber-400 text-[#1D0F02]'
                                : rank === 2
                                ? 'bg-slate-200 text-slate-950'
                                : 'bg-orange-400 text-[#1D0F02]'
                            }`}
                          >
                            {isMvp ? 'MVP' : rank}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </button>

                {/* Center Bottom Multiplier Timer & Status */}
                <div className="flex flex-col items-center justify-center text-center min-w-0 px-1">
                  {pkPhase.phase === 'qualifying' ? (
                    <>
                      <span className="text-[9px] font-black text-amber-300 whitespace-nowrap tabular-nums">
                        2x/3x in {formatTime(pkPhase.phaseRemainingSec)}
                      </span>
                      <span className="text-[8px] text-zinc-300 whitespace-nowrap tabular-nums">
                        {pkLeftFirst2MinCoins}/{pkLeftFirst2MinCoins >= LIVE_PK_DOUBLE_THRESHOLD_COINS ? LIVE_PK_TRIPLE_THRESHOLD_COINS : LIVE_PK_DOUBLE_THRESHOLD_COINS} · {pkRightFirst2MinCoins}/{pkRightFirst2MinCoins >= LIVE_PK_DOUBLE_THRESHOLD_COINS ? LIVE_PK_TRIPLE_THRESHOLD_COINS : LIVE_PK_DOUBLE_THRESHOLD_COINS}
                      </span>
                    </>
                  ) : pkPhase.phase === 'bonus' ? (
                    pkLeftActiveMult > 1 || pkRightActiveMult > 1 ? (
                      <>
                        <div className="flex items-center gap-1 text-[9.5px] font-black text-amber-300 whitespace-nowrap tabular-nums">
                          <Flame className="w-3 h-3 text-orange-400 shrink-0" />
                          <span>
                            {pkLeftActiveMult > 1 ? `${pkLeftActiveMult}X` : '1x'}
                            {' / '}
                            {pkRightActiveMult > 1 ? `${pkRightActiveMult}X` : '1x'}
                            {' · '}
                            {formatTime(pkPhase.phaseRemainingSec)}
                          </span>
                        </div>
                        <span className="text-[8px] text-amber-200/85 whitespace-nowrap">
                          Score Multiplier Active
                        </span>
                      </>
                    ) : (
                      <span className="text-[9px] font-bold text-zinc-400 whitespace-nowrap">
                        1x Normal Score
                      </span>
                    )
                  ) : (
                    <span className="text-[9px] font-bold text-zinc-400 whitespace-nowrap">
                      Final Round · 1x Score
                    </span>
                  )}
                </div>

                {/* Right Host Top 3 Match Contributors */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPkContributorsModalSide('right');
                  }}
                  className="flex items-center gap-1 min-w-0 cursor-pointer group"
                  title="Tap to view all PK match contributors for right host"
                >
                  {[2, 1, 0].map((slotIdx) => {
                    const contrib = pkRightContributors[slotIdx];
                    const rank = slotIdx + 1;
                    const isMvp = rank === 1 && pkRightScoreVal > pkLeftScoreVal && Boolean(contrib);
                    return (
                      <div key={slotIdx} className="relative shrink-0">
                        {contrib ? (
                          <img
                            src={contrib.avatar}
                            alt={contrib.displayName}
                            referrerPolicy="no-referrer"
                            className={`w-6 h-6 rounded-full object-cover ${
                              rank === 1
                                ? 'ring-[1.5px] ring-amber-400'
                                : rank === 2
                                ? 'ring-[1.5px] ring-slate-300'
                                : 'ring-[1.5px] ring-orange-400'
                            }`}
                          />
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-[8px] font-bold text-zinc-500">
                            {rank}
                          </div>
                        )}
                        {contrib && (
                          <span
                            className={`absolute -bottom-1 left-1/2 -translate-x-1/2 px-1 rounded text-[7px] font-black leading-tight ${
                              isMvp
                                ? 'bg-amber-400 text-[#1D0F02]'
                                : rank === 1
                                ? 'bg-amber-400 text-[#1D0F02]'
                                : rank === 2
                                ? 'bg-slate-200 text-slate-950'
                                : 'bg-orange-400 text-[#1D0F02]'
                            }`}
                          >
                            {isMvp ? 'MVP' : rank}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </button>
              </div>
            </div>
          )}

          </div>
        </div>
      )}

      {/* =========================================================================
          SOLO LIVE MULTI-GUEST DYNAMIC VIDEO STAGE (HOST + UP TO 8 GUESTS = 9)
          Strictly confined to upper 43% (h-[43vh]) below top header so comments & gifts stay strictly below
         ========================================================================= */}
      {isMultiGuestStageActive && (
        <div
          ref={guestStageBoundaryRef}
          className="relative z-20 w-full h-[43vh] shrink-0 mt-1 border-y border-purple-500/35 overflow-hidden shadow-2xl"
        >
          <SoloLiveGuestStage
            hostUser={activeStream.host}
            hostVideoStream={
              activeRole === 'host'
                ? beautyMediaStream || localHostMediaStream || localHostStreamRef.current
                : remoteMediaStream || remoteStreamRef.current
            }
            hostIsVideoOn={isCameraActive}
            hostIsMicOn={isMicActive}
            hostIsMirrored={activeRole === 'host' && facingMode === 'user'}
            hostVideoFilterStyle={undefined}
            hostGiftCoinsReceived={hostGiftCoinsReceived}
            guests={liveGuests}
            currentUserId={myEffectiveUid}
            isCurrentUserHost={isHost}
            myLocalGuestStream={myLocalGuestStream}
            myLocalGuestFacing={myLocalGuestFacing}
            remoteGuestStreamsByUserId={remoteGuestStreamsByUserId}
            remoteGuestConnStates={remoteGuestConnStates}
            trackTick={remoteTrackTick + multiGuestTrackTick}
            isRoomAudioMuted={activeRole === 'viewer' && isRemoteAudioMuted}
            onTapGiftParticipant={openGiftDrawerForParticipant}
            onTapParticipantProfile={(participant) => {
              setSelectedUserForActionSheet({
                id: participant.id,
                uniqueId: participant.uniqueId || participant.id,
                username: participant.displayName.toLowerCase().replace(/\s+/g, '') || 'user',
                displayName: participant.displayName,
                avatar: participant.avatar || DEFAULT_AVATAR_URL,
                bio: '',
                followersCount: 0,
                followingCount: 0,
                likesCount: 0,
                level: participant.level ?? 1,
                xp: 0,
                nextLevelXp: 1000,
                vipTier: participant.vipTier ?? 0,
                coins: 0,
                diamonds: 0,
                isVerified: false,
                isHost: Boolean(participant.isHost),
              });
              setShowUserActionSheet(true);
            }}
            onHostManageGuest={(guest) => setSelectedGuestForHostControl(guest)}
            onHostRemoveSpotlight={(guest) => void handleHostGuestAction(guest, 'remove_spotlight')}
            onHostTapEmptySlot={(slotIdx) => {
              setTargetInviteSlotIndex(slotIdx);
              setShowMultiGuestPanel(true);
            }}
            onGuestAudioAutoplayBlocked={handleGuestAudioAutoplayBlocked}
          />
        </div>
      )}

      {/* Active Legacy Guest Floating Pill (only if no Multi-Guest stage active) */}
      {activeLiveGuest && !isMultiGuestStageActive && (
        <div className="relative z-30 px-3 pt-1 flex items-center justify-end pointer-events-none">
          <div className="pointer-events-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-950/85 border border-cyan-400/45 text-[10px] font-bold text-cyan-100 shadow-lg">
            <img
              src={safeImageSrc(activeLiveGuest.avatar, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL}
              alt={activeLiveGuest.displayName}
              className="w-4 h-4 rounded-full object-cover border border-cyan-300"
            />
            <span>Guest: {activeLiveGuest.displayName}</span>
            {isHost && (
              <button
                type="button"
                onClick={handleRemoveLiveGuest}
                className="ml-1 text-rose-300 hover:text-white cursor-pointer"
                title="Remove Guest"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* LAYERS 6 & 7: Comments Feed (z-30, BEHIND foreground gifts z-[42]) & Bottom Controls HUD (z-[45], ABOVE gifts) — Keyboard-aware */}
      <div
        className="mt-auto px-2.5 shrink-0 flex flex-col justify-end pointer-events-none"
        style={{ paddingBottom: 'calc(var(--app-keyboard-inset, 0px) + max(0.625rem, var(--app-safe-bottom, 0px)))' }}
      >
        {/* Dedicated Lower Area Above Comment Bar (z-30 so semi-transparent gifts play cleanly IN FRONT OF comments):
            - Welcome Message starts right at the top of the zone
            - All Comments & Joinings stream underneath with Latest Comment always anchored at the bottom */}
        <div
          className={`relative z-30 ${
            isInCoHost1v1 || isMultiGuestStageActive ? 'h-[26vh]' : 'h-[36vh]'
          } flex flex-col mb-1.5 pointer-events-auto ${activeRole === 'host' || Boolean(myGuestSeat) ? 'pr-13' : ''}`}
        >
          {/* Official Welcome Banner (auto-hides after 5s for Host & new Viewers) */}
          {showOfficialWelcome && (
            <div className="shrink-0 flex items-start justify-between gap-2 mb-1">
              <div className="inline-block px-2.5 py-1 rounded-xl bg-purple-900/75 backdrop-blur-md border border-[#A855F7]/40 text-[10px] text-purple-100 font-semibold leading-snug shadow-md animate-in fade-in duration-200">
                👋 Welcome to Alpha Mate Live! Tap any comment to view profile & actions! 💜
              </div>
            </div>
          )}

          {/* Scrollable Compact Comments & Joinings Stream — Latest always anchored at bottom (NO gift entries) */}
          <div className="flex-1 min-h-0 overflow-y-auto pr-1 scrollbar-none flex flex-col pointer-events-auto">
            <div className="mt-auto space-y-1 flex flex-col items-start">
              {comments.filter((msg) => !msg.isGiftHighlight).map((msg) => {
                const isOwnEditableComment = Boolean(
                  msg.senderId &&
                    (msg.senderId === myEffectiveUid || msg.senderId === currentUser.id) &&
                    !msg.isGiftHighlight &&
                    !msg.isEntryNotice &&
                    !msg.isAiBot &&
                    msg.user !== 'System' &&
                    !String(msg.id).startsWith('join_') &&
                    !String(msg.id).startsWith('sys_') &&
                    !String(msg.id).startsWith('clear_')
                );

                // Compact small-font single-line Joining Entry Notice
                if (msg.isEntryNotice) {
                  return (
                    <div
                      key={msg.id}
                      onClick={() => handleCommentClick(msg)}
                      className="inline-flex items-center gap-1 max-w-[88%] px-2 py-0.5 rounded-lg backdrop-blur-md bg-gradient-to-r from-purple-950/70 to-pink-950/55 border border-purple-400/35 text-[9.5px] text-amber-200 shadow-sm cursor-pointer hover:border-pink-400/60 transition-all"
                      title="Tap to view user profile & controls"
                    >
                      <LevelBadgeIcon level={msg.level ?? 0} size="xs" className="shrink-0 scale-90" />
                      {msg.vipLevel && msg.vipLevel > 0 ? (
                        <span className="px-1 rounded bg-amber-500/20 text-amber-300 text-[7px] font-black border border-amber-500/40 shrink-0">
                          V{msg.vipLevel}
                        </span>
                      ) : null}
                      <span className="font-bold text-amber-200 truncate max-w-[110px]">{msg.user}</span>
                      <span className="text-purple-200/85 truncate">{msg.text}</span>
                    </div>
                  );
                }

                // Sleek 2-Line Stacked Comment Card: Name & Level/VIP Badges on Top, Comment Text Underneath
                return (
                  <div
                    key={msg.id}
                    onClick={() => handleCommentClick(msg)}
                    className={`flex flex-col items-start gap-0.5 max-w-[90%] px-2.5 py-1 rounded-xl backdrop-blur-md border text-white shadow-sm transition-all ${
                      msg.isAiBot
                        ? 'bg-indigo-950/75 border-indigo-400/45 text-indigo-50 cursor-default'
                        : msg.isGiftHighlight
                        ? 'bg-gradient-to-r from-amber-500/25 via-pink-500/20 to-purple-600/30 border-amber-400/60 shadow-[0_0_12px_rgba(251,191,36,0.3)] cursor-pointer'
                        : 'bg-black/55 border-white/10 hover:border-[#A855F7]/45 hover:bg-black/75 cursor-pointer'
                    }`}
                    title={msg.isAiBot ? 'Alpha AI Live Assistant' : 'Tap to view user profile & controls'}
                  >
                    {/* Top Line: Compact Badges + Username + Inline Actions (Edit/Delete for own, Reply for others) */}
                    <div className="flex items-center gap-1 w-full">
                      {msg.isAiBot ? (
                        <img
                          src={GEMINI_ASSISTANT_AVATAR}
                          alt={GEMINI_ASSISTANT_NAME}
                          className="w-3.5 h-3.5 rounded-full shrink-0 border border-indigo-300/50"
                        />
                      ) : (
                        <LevelBadgeIcon
                          level={msg.level ?? 0}
                          size="xs"
                          className="shrink-0 scale-90"
                        />
                      )}

                      {msg.isGiftHighlight ? (
                        <span className="px-1 rounded bg-gradient-to-r from-amber-400 to-pink-500 text-black text-[7px] font-black uppercase shadow shrink-0">
                          🎁 GIFT
                        </span>
                      ) : msg.vipLevel && msg.vipLevel > 0 ? (
                        <span className="px-1 rounded bg-amber-500/20 text-amber-300 text-[7px] font-bold uppercase border border-amber-500/40 shrink-0">
                          VIP {msg.vipLevel}
                        </span>
                      ) : null}

                      <span
                        className={`text-[10px] font-extrabold leading-tight truncate ${
                          msg.isAiBot
                            ? 'text-indigo-200'
                            : msg.isGiftHighlight
                            ? 'text-amber-300'
                            : 'text-[#C084FC]'
                        }`}
                      >
                        {msg.user}
                      </span>

                      {msg.isEdited && (
                        <span className="text-[8px] text-zinc-400 italic shrink-0">(edited)</span>
                      )}

                      <div className="ml-auto flex items-center gap-1 pl-1 shrink-0">
                        {isOwnEditableComment && (
                          <>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleStartEditOwnComment({ id: msg.id, text: msg.text });
                              }}
                              className="w-4.5 h-4.5 rounded-full bg-white/10 hover:bg-purple-500/40 text-purple-200 flex items-center justify-center cursor-pointer"
                              title="Edit your comment"
                            >
                              <Pencil className="w-2.5 h-2.5" />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                void handleDeleteOwnComment(msg.id);
                              }}
                              className="w-4.5 h-4.5 rounded-full bg-white/10 hover:bg-rose-500/45 text-rose-300 flex items-center justify-center cursor-pointer"
                              title="Delete your comment"
                            >
                              <Trash2 className="w-2.5 h-2.5" />
                            </button>
                          </>
                        )}

                        {!msg.isAiBot && msg.user !== 'System' && !isOwnEditableComment && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              const handle = `@${msg.user.replace(/\s+/g, '')}`;
                              setEditingLiveComment(null);
                              setReplyingToLiveComment({ user: msg.user, text: msg.text });
                              setInputComment((prev) =>
                                prev.toLowerCase().startsWith(handle.toLowerCase()) ? prev : `${handle} ${prev}`.trimStart()
                              );
                              liveCommentInputRef.current?.focus();
                            }}
                            className="px-1.5 py-0.5 rounded-full bg-white/10 hover:bg-purple-500/35 text-[8.5px] text-cyan-200 font-bold cursor-pointer flex items-center gap-0.5"
                            title={`Mention & reply to ${msg.user}`}
                          >
                            <Reply className="w-2.5 h-2.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Bottom Line: Comment Message Underneath Name & Badges */}
                    <div
                      className={`text-[11.5px] leading-snug break-words w-full ${
                        msg.isAiBot
                          ? 'text-white'
                          : msg.isGiftHighlight
                          ? 'text-white font-semibold'
                          : 'text-zinc-100'
                      }`}
                    >
                      {splitTextWithMentions(msg.text).map((seg, i) =>
                        seg.isMention ? (
                          <span key={i} className="text-cyan-300 font-bold">
                            {seg.text}
                          </span>
                        ) : (
                          <React.Fragment key={i}>{seg.text}</React.Fragment>
                        )
                      )}
                    </div>
                  </div>
                );
              })}
              <div ref={commentsEndRef} />
            </div>
          </div>
        </div>

        {/* Bottom Interactive Controls Layer (z-[45] — always stays crisp & interactive ABOVE foreground gift animations z-[42]) */}
        <div className="relative z-[45] pointer-events-auto">
        {editingLiveComment && (
          <div className="mb-1.5 flex items-center justify-between gap-2 px-2.5 py-1 rounded-xl bg-amber-950/90 border border-amber-400/45 text-[10px] text-amber-100">
            <span className="truncate flex items-center gap-1">
              <Pencil className="w-3 h-3 text-amber-300 shrink-0" />
              <span>Editing your comment…</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setEditingLiveComment(null);
                setInputComment('');
              }}
              className="text-zinc-200 hover:text-white font-bold cursor-pointer px-1.5 py-0.5 rounded bg-white/10"
            >
              Cancel
            </button>
          </div>
        )}

        {replyingToLiveComment && !editingLiveComment && (
          <div className="mb-1.5 flex items-center justify-between gap-2 px-2.5 py-1 rounded-xl bg-purple-950/85 border border-purple-400/35 text-[10px] text-purple-100">
            <span className="truncate">
              Replying to <b className="text-cyan-300">@{replyingToLiveComment.user.replace(/\s+/g, '')}</b>
            </span>
            <button
              type="button"
              onClick={() => setReplyingToLiveComment(null)}
              className="text-zinc-300 hover:text-white cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        {showLiveEmojiPicker && (
          <div className="mb-1.5">
            <EmojiPickerPopover
              onSelect={(emoji) => {
                setInputComment((prev) => prev + emoji);
                liveCommentInputRef.current?.focus();
              }}
              onClose={() => setShowLiveEmojiPicker(false)}
            />
          </div>
        )}

        {/* =========================================================================
            BOTTOM CONTROLS HUD — VIEWER vs SEATED GUEST vs HOST
           ========================================================================= */}
        {activeRole === 'viewer' && myGuestSeat ? (
          /* SEATED GUEST CONTROLS: Same sleek Right-Side Vertical Rail (Gift, Share, Leave) + Single Compact Bottom Row (Chat, Cam, Mic, Flip, Volume) as Host */
          <div className="relative w-full">
            {/* Right-Side Vertical Action Stack (Floating cleanly above the single bottom bar) */}
            <div className="absolute right-0 bottom-11 z-[46] flex flex-col items-center gap-1.5 pointer-events-auto">
              {/* 1. Gift Button */}
              <button
                type="button"
                onClick={() => setShowGiftDrawer(true)}
                className="w-11 py-1.5 rounded-xl bg-gradient-to-b from-[#7928CA]/95 via-[#EC4899]/95 to-amber-500/95 border border-amber-200/60 flex flex-col items-center justify-center gap-0.5 text-white shadow-lg active:scale-95 transition-all cursor-pointer"
                title="Send Gift"
              >
                <GiftIcon className="w-3.5 h-3.5 text-amber-200 shrink-0" />
                <span className="text-[8px] font-black leading-none tracking-tight">Gift</span>
              </button>

              {/* 2. Share Live Button */}
              <button
                type="button"
                onClick={handleShareBroadcast}
                className="w-11 py-1.5 rounded-xl bg-[#160D2B]/88 backdrop-blur-md border border-white/15 flex flex-col items-center justify-center gap-0.5 text-zinc-100 hover:text-white shadow-lg active:scale-95 transition-all cursor-pointer"
                title="Share Live"
              >
                <Share2 className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span className="text-[8px] font-bold leading-none tracking-tight">Share</span>
              </button>

              {/* 2b. Live Music Button */}
              <button
                type="button"
                onClick={() => {
                  partyMusicPlayer.unlock();
                  setShowLiveMusicModal(true);
                }}
                className={`w-11 py-1.5 rounded-xl border backdrop-blur-md flex flex-col items-center justify-center gap-0.5 shadow-lg active:scale-95 transition-all cursor-pointer ${
                  isLiveMusicPlaying
                    ? 'bg-gradient-to-b from-[#7928CA]/95 to-[#EC4899]/95 border-pink-300/60 text-white'
                    : 'bg-[#160D2B]/88 border-white/15 text-zinc-100 hover:text-white'
                }`}
                title={isLiveMusicPlaying && activeLiveMusicTrack ? `Now Playing: ${activeLiveMusicTrack.title}` : 'Live Music'}
              >
                <Music className={`w-3.5 h-3.5 shrink-0 ${isLiveMusicPlaying ? 'text-amber-200 animate-pulse' : 'text-pink-300'}`} />
                <span className="text-[8px] font-bold leading-none tracking-tight">Music</span>
              </button>

              {/* 3. Leave Guest Seat Button */}
              <button
                type="button"
                onClick={handleGuestLeaveSeat}
                className="w-11 py-1.5 rounded-xl bg-rose-600/90 hover:bg-rose-500 border border-rose-300/60 flex flex-col items-center justify-center gap-0.5 text-white shadow-lg active:scale-95 transition-all cursor-pointer"
                title="Leave Guest Seat"
              >
                <LogOut className="w-3.5 h-3.5 text-white shrink-0" />
                <span className="text-[8px] font-black leading-none tracking-tight">Leave</span>
              </button>
            </div>

            {/* Single Compact Bottom Row: Chat Input + 4 Small Controls (Cam, Mic, Rotate, Room Volume) */}
            <div className="flex items-center gap-1.5 w-full">
              <form onSubmit={handleSendComment} className="flex-1 min-w-0 flex items-center relative">
                {GEMINI_CHATBOT_ENABLED && (
                  <button
                    type="button"
                    onClick={() => setAskAiMode((v) => !v)}
                    className={`absolute left-1 h-6 px-2 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${
                      askAiMode
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white/10 text-zinc-300 hover:bg-white/20'
                    }`}
                    title="Toggle Ask Alpha AI mode (or type @ai)"
                  >
                    AI
                  </button>
                )}
                <input
                  ref={liveCommentInputRef}
                  {...NATIVE_CHAT_INPUT_PROPS}
                  placeholder={
                    GEMINI_CHATBOT_ENABLED
                      ? askAiMode
                        ? 'Ask Alpha AI...'
                        : 'Chat as Guest...'
                      : 'Chat as Guest...'
                  }
                  value={inputComment}
                  onChange={(e) => setInputComment(e.target.value)}
                  onKeyDown={preventSubmitWhileComposing}
                  className={`w-full h-9 ${GEMINI_CHATBOT_ENABLED ? 'pl-10' : 'pl-3'} pr-14 rounded-full bg-[#190F2E]/92 backdrop-blur-md border border-purple-400/40 text-white placeholder-zinc-300 text-[12px] font-medium caret-pink-400 focus:outline-none focus:border-[#EC4899]`}
                />
                <button
                  type="button"
                  onClick={() => setShowLiveEmojiPicker((prev) => !prev)}
                  className="absolute right-8 w-6 h-6 rounded-full flex items-center justify-center text-amber-300 hover:bg-white/10 transition-colors cursor-pointer"
                  title="Emoji"
                >
                  <Smile className="w-3.5 h-3.5" />
                </button>
                <button
                  type="submit"
                  className="absolute right-1 w-6.5 h-6.5 rounded-full bg-[#7928CA] flex items-center justify-center text-white hover:bg-[#A855F7] transition-colors cursor-pointer"
                >
                  <Send className="w-2.5 h-2.5" />
                </button>
              </form>

              {/* 1. Guest Camera ON/OFF (respects Host Lock) */}
              <button
                type="button"
                onClick={handleGuestToggleCamera}
                className={`w-8.5 h-8.5 rounded-full border backdrop-blur-md flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer ${
                  myGuestSeat.hostCameraLocked
                    ? 'bg-rose-950/90 border-rose-400/60 text-rose-400'
                    : myLocalGuestVideoOn
                    ? 'bg-black/65 border-white/15 text-emerald-400 hover:bg-black/80'
                    : 'bg-rose-950/90 border-rose-500/60 text-rose-400'
                }`}
                title={
                  myGuestSeat.hostCameraLocked
                    ? 'Camera Disabled by Host'
                    : myLocalGuestVideoOn
                    ? 'Turn Off Camera'
                    : 'Turn On Camera'
                }
              >
                {myGuestSeat.hostCameraLocked ? (
                  <Lock className="w-4 h-4" />
                ) : myLocalGuestVideoOn ? (
                  <Video className="w-4 h-4" />
                ) : (
                  <VideoOff className="w-4 h-4" />
                )}
              </button>

              {/* 2. Guest Mic ON/OFF (respects Host Lock) */}
              <button
                type="button"
                onClick={handleGuestToggleMic}
                className={`w-8.5 h-8.5 rounded-full border backdrop-blur-md flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer ${
                  myGuestSeat.hostMicLocked
                    ? 'bg-rose-950/90 border-rose-400/60 text-rose-400'
                    : myLocalGuestMicOn
                    ? 'bg-black/65 border-white/15 text-emerald-400 hover:bg-black/80'
                    : 'bg-rose-950/90 border-rose-500/60 text-rose-400'
                }`}
                title={
                  myGuestSeat.hostMicLocked
                    ? 'Microphone Locked by Host'
                    : myLocalGuestMicOn
                    ? 'Mute Microphone'
                    : 'Unmute Microphone'
                }
              >
                {myGuestSeat.hostMicLocked ? (
                  <Lock className="w-4 h-4" />
                ) : myLocalGuestMicOn ? (
                  <Mic className="w-4 h-4" />
                ) : (
                  <MicOff className="w-4 h-4" />
                )}
              </button>

              {/* 3. Rotate / Flip Guest Camera */}
              <button
                type="button"
                onClick={handleGuestFlipCamera}
                className="w-8.5 h-8.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#C084FC] hover:text-white shrink-0 active:scale-95 transition-all cursor-pointer"
                title="Rotate / Flip Camera"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              {/* 4. Room Speaker Volume Toggle */}
              <button
                type="button"
                onClick={() => {
                  const nextMute = !isRemoteAudioMuted;
                  setIsRemoteAudioMuted(nextMute);
                  partyMusicPlayer.setSpeakerOn(!nextMute);
                  if (!nextMute) partyMusicPlayer.unlock();
                  showToast(nextMute ? 'Room Audio Muted 🔇' : 'Room Audio Playing 🔊');
                }}
                className={`w-8.5 h-8.5 rounded-full border backdrop-blur-md flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer ${
                  isRemoteAudioMuted
                    ? 'bg-rose-950/90 border-rose-500/60 text-rose-400'
                    : 'bg-black/65 border-white/15 text-[#C084FC] hover:text-white'
                }`}
                title={isRemoteAudioMuted ? 'Unmute Room Audio' : 'Mute Room Audio'}
              >
                {isRemoteAudioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
            {isLiveMusicPlaying && activeLiveMusicTrack && (
              <div className="absolute right-13 bottom-12 z-[46] pointer-events-auto">
                <PartyMusicVinylWidget
                  isPlaying={isLiveMusicPlaying}
                  trackTitle={activeLiveMusicTrack.title}
                  canModerate={canModerate}
                  onOpenMusicModal={() => {
                    partyMusicPlayer.unlock();
                    setShowLiveMusicModal(true);
                  }}
                />
              </div>
            )}
          </div>
        ) : activeRole === 'viewer' ? (
          /* VIEWER BOTTOM BAR: Share, Volume, Music, Comment Input, Lucky Draw, Gift Box */
          <div className="relative w-full">
            {isLiveMusicPlaying && activeLiveMusicTrack && (
              <div className="absolute right-0 bottom-11 z-[46] flex flex-col items-end gap-1.5 pointer-events-auto">
                {liveMusicAutoplayBlocked && isLiveSpeakerOn && (
                  <button
                    type="button"
                    onClick={() => partyMusicPlayer.unlock()}
                    className="px-2.5 py-1 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] border border-pink-300/60 text-[10px] font-bold text-white shadow-lg active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
                  >
                    Tap to hear Music 🎵
                  </button>
                )}
                <PartyMusicVinylWidget
                  isPlaying={isLiveMusicPlaying}
                  trackTitle={activeLiveMusicTrack.title}
                  canModerate={canModerate}
                  onOpenMusicModal={() => {
                    partyMusicPlayer.unlock();
                    setShowLiveMusicModal(true);
                  }}
                />
              </div>
            )}
            <div className="flex items-center gap-1.5">
            {/* 1. Share Broadcast */}
            <button
              onClick={handleShareBroadcast}
              className="w-8.5 h-8.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-zinc-300 hover:text-white active:scale-95 transition-all cursor-pointer shrink-0"
              title="Share Broadcast"
            >
              <Share2 className="w-4 h-4 text-zinc-200" />
            </button>

            {/* Remote Audio Volume Toggle for Viewer */}
            <button
              onClick={() => {
                const nextMute = !isRemoteAudioMuted;
                setIsRemoteAudioMuted(nextMute);
                partyMusicPlayer.setSpeakerOn(!nextMute);
                if (!nextMute) partyMusicPlayer.unlock();
                showToast(nextMute ? 'Host Audio Muted 🔇' : 'Host Audio Playing 🔊');
              }}
              className={`w-8.5 h-8.5 rounded-full backdrop-blur-md border flex items-center justify-center active:scale-95 transition-all cursor-pointer shrink-0 ${
                isRemoteAudioMuted
                  ? 'bg-rose-950/80 border-rose-500/50 text-rose-300'
                  : 'bg-black/60 border-white/15 text-zinc-200 hover:text-white'
              }`}
              title={isRemoteAudioMuted ? 'Unmute Host Audio' : 'Mute Host Audio'}
            >
              {isRemoteAudioMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-[#C084FC]" />}
            </button>

            {/* Live Music Hub / Volume / Song Requests */}
            <button
              type="button"
              onClick={() => {
                partyMusicPlayer.unlock();
                setShowLiveMusicModal(true);
              }}
              className={`w-8.5 h-8.5 rounded-full backdrop-blur-md border flex items-center justify-center active:scale-95 transition-all cursor-pointer shrink-0 ${
                isLiveMusicPlaying
                  ? 'bg-gradient-to-tr from-[#7928CA] to-[#EC4899] border-pink-300/60 text-white shadow-md'
                  : 'bg-black/60 border-white/15 text-pink-300 hover:text-white'
              }`}
              title={isLiveMusicPlaying && activeLiveMusicTrack ? `Now Playing: ${activeLiveMusicTrack.title}` : 'Live Music & Song Requests'}
            >
              <Music className={`w-4 h-4 ${isLiveMusicPlaying ? 'animate-pulse text-amber-200' : ''}`} />
            </button>

            {/* 2. Send Comment with Emoji & Auto-Correct */}
            <form onSubmit={handleSendComment} className="flex-1 flex items-center relative">
              {GEMINI_CHATBOT_ENABLED && (
                <button
                  type="button"
                  onClick={() => setAskAiMode((v) => !v)}
                  className={`absolute left-1 h-6.5 px-2 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${
                    askAiMode
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white/10 text-zinc-300 hover:bg-white/20'
                  }`}
                  title="Toggle Ask Alpha AI mode (or type @ai)"
                >
                  AI
                </button>
              )}
              <input
                ref={liveCommentInputRef}
                {...NATIVE_CHAT_INPUT_PROPS}
                placeholder={
                  GEMINI_CHATBOT_ENABLED
                    ? askAiMode
                      ? 'Ask Alpha AI in live chat...'
                      : 'Say something nice (or @mention)...'
                    : 'Say something nice...'
                }
                value={inputComment}
                onChange={(e) => setInputComment(e.target.value)}
                onKeyDown={preventSubmitWhileComposing}
                className={`w-full h-9 ${GEMINI_CHATBOT_ENABLED ? 'pl-10' : 'pl-3'} pr-16 rounded-full bg-[#190F2E]/95 backdrop-blur-md border border-purple-400/40 text-white placeholder-zinc-300 text-[13px] font-medium caret-pink-400 focus:outline-none focus:border-[#EC4899]`}
              />
              <button
                type="button"
                onClick={() => setShowLiveEmojiPicker((prev) => !prev)}
                className="absolute right-8.5 w-6.5 h-6.5 rounded-full flex items-center justify-center text-amber-300 hover:bg-white/10 transition-colors cursor-pointer"
                title="Emoji"
              >
                <Smile className="w-3.5 h-3.5" />
              </button>
              <button
                type="submit"
                className="absolute right-1 w-7 h-7 rounded-full bg-[#7928CA] flex items-center justify-center text-white hover:bg-[#A855F7] transition-colors cursor-pointer"
              >
                <Send className="w-3 h-3" />
              </button>
            </form>

            {/* 3. Lucky Draw Mini-Game Button */}
            <button
              onClick={() => setShowLuckyDrawModal(true)}
              className="w-8.5 h-8.5 rounded-full bg-gradient-to-tr from-amber-400 via-[#EC4899] to-[#7928CA] p-[1.5px] shadow-lg shadow-amber-500/40 active:scale-95 transition-transform cursor-pointer shrink-0"
              title="Lucky Draw Wheel"
            >
              <div className="w-full h-full rounded-full bg-[#1A0D30] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-amber-300 animate-spin-slow" />
              </div>
            </button>

            {/* 4. Gift Box Button */}
            <button
              onClick={() => setShowGiftDrawer(true)}
              className="w-8.5 h-8.5 rounded-full bg-gradient-to-tr from-[#7928CA] via-[#EC4899] to-[#F59E0B] p-[1.5px] shadow-lg shadow-[#EC4899]/40 active:scale-95 transition-transform cursor-pointer shrink-0"
              title="Gift Box"
            >
              <div className="w-full h-full rounded-full bg-[#180E2B] flex items-center justify-center">
                <GiftIcon className="w-4 h-4 text-amber-300 animate-pulse" />
              </div>
            </button>
            </div>
          </div>
        ) : (
          /* HOST CONTROLS: Right-Side Vertical Rail (Co-Host, Guests, Share [+Gift]) + Single Compact Party-Style Bottom Row */
          <div className="relative w-full">
            {/* Right-Side Vertical Action Stack (Floating cleanly above the single bottom bar, Host Side ONLY) */}
            <div className="absolute right-0 bottom-11 z-[46] flex flex-col items-center gap-1.5 pointer-events-auto">
              {/* 1. Co-Host / 1v1 Button */}
              <button
                type="button"
                onClick={() => setShowCoHostModal(true)}
                className={`relative w-11 py-1.5 rounded-xl border backdrop-blur-md flex flex-col items-center justify-center gap-0.5 shadow-lg active:scale-95 transition-all cursor-pointer ${
                  isInCoHost1v1
                    ? 'bg-gradient-to-b from-emerald-600/95 to-teal-600/95 border-emerald-300/60 text-white'
                    : 'bg-gradient-to-b from-[#7928CA]/90 to-[#EC4899]/90 border-pink-300/50 text-white'
                }`}
                title="Invite Co-Host (1v1 Live)"
              >
                <Users className="w-3.5 h-3.5 shrink-0" />
                <span className="text-[8px] font-black leading-none tracking-tight">
                  {isInCoHost1v1 ? '1v1' : 'Co-Host'}
                </span>
                {!isInCoHost1v1 && freeSoloHosts.length > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-emerald-500 border border-[#120824] text-[8px] font-black text-white flex items-center justify-center shadow">
                    {freeSoloHosts.length}
                  </span>
                )}
              </button>

              {/* 2. Guests Button (Host + up to 8 Guests) */}
              <button
                type="button"
                disabled={isInCoHost1v1}
                onClick={() => {
                  setTargetInviteSlotIndex(null);
                  setShowMultiGuestPanel(true);
                }}
                className={`w-11 py-1.5 rounded-xl border backdrop-blur-md flex flex-col items-center justify-center gap-0.5 shadow-lg active:scale-95 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                  liveGuests.length > 0
                    ? 'bg-gradient-to-b from-cyan-600/95 to-purple-600/95 border-cyan-300/60 text-white'
                    : 'bg-[#160D2B]/88 border-cyan-400/40 text-cyan-200 hover:text-white'
                }`}
                title="Manage & Invite up to 8 Video Guests"
              >
                <UserPlus className="w-3.5 h-3.5 shrink-0" />
                <span className="text-[8px] font-black leading-none tracking-tight">
                  {liveGuests.length > 0 ? `${liveGuests.length}/8` : 'Guests'}
                </span>
              </button>

              {/* 2b. Live Music DJ Button */}
              <button
                type="button"
                onClick={() => {
                  partyMusicPlayer.unlock();
                  setShowLiveMusicModal(true);
                }}
                className={`relative w-11 py-1.5 rounded-xl border backdrop-blur-md flex flex-col items-center justify-center gap-0.5 shadow-lg active:scale-95 transition-all cursor-pointer ${
                  isLiveMusicPlaying
                    ? 'bg-gradient-to-b from-[#7928CA]/95 to-[#EC4899]/95 border-pink-300/65 text-white'
                    : 'bg-[#160D2B]/88 border-pink-400/35 text-pink-200 hover:text-white'
                }`}
                title={isLiveMusicPlaying && activeLiveMusicTrack ? `Playing: ${activeLiveMusicTrack.title}` : 'Live Background Music'}
              >
                <Music className={`w-3.5 h-3.5 shrink-0 ${isLiveMusicPlaying ? 'text-amber-200 animate-pulse' : 'text-pink-300'}`} />
                <span className="text-[8px] font-black leading-none tracking-tight">Music</span>
                {liveSongRequests.length > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-amber-500 border border-[#120824] text-[8px] font-black text-black flex items-center justify-center shadow">
                    {liveSongRequests.length}
                  </span>
                )}
              </button>

              {/* 3. Share Broadcast Button */}
              <button
                type="button"
                onClick={handleShareBroadcast}
                className="w-11 py-1.5 rounded-xl bg-[#160D2B]/88 backdrop-blur-md border border-white/15 flex flex-col items-center justify-center gap-0.5 text-zinc-100 hover:text-white shadow-lg active:scale-95 transition-all cursor-pointer"
                title="Share Broadcast"
              >
                <Share2 className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span className="text-[8px] font-bold leading-none tracking-tight">Share</span>
              </button>

              {/* 4. Host Gift Button (when Guests are on Stage) */}
              {isMultiGuestStageActive && (
                <button
                  type="button"
                  onClick={() => setShowGiftDrawer(true)}
                  className="w-11 py-1.5 rounded-xl bg-gradient-to-b from-[#7928CA]/95 via-[#EC4899]/95 to-amber-500/95 border border-amber-200/60 flex flex-col items-center justify-center gap-0.5 text-white shadow-lg active:scale-95 transition-all cursor-pointer"
                  title="Send Gift to Guests or All"
                >
                  <GiftIcon className="w-3.5 h-3.5 text-amber-200 shrink-0" />
                  <span className="text-[8px] font-black leading-none tracking-tight">Gift</span>
                </button>
              )}
            </div>

            {isLiveMusicPlaying && activeLiveMusicTrack && (
              <div className="absolute right-13 bottom-12 z-[46] pointer-events-auto">
                <PartyMusicVinylWidget
                  isPlaying={isLiveMusicPlaying}
                  trackTitle={activeLiveMusicTrack.title}
                  canModerate={canModerate}
                  onOpenMusicModal={() => {
                    partyMusicPlayer.unlock();
                    setShowLiveMusicModal(true);
                  }}
                />
              </div>
            )}

            {/* 4-Square Host Tools Popover (Beauty & Filters + Live Music + Stream Config) */}
            {showHostToolsMenu && (
              <>
                <div
                  className="fixed inset-0 z-[55]"
                  onClick={() => setShowHostToolsMenu(false)}
                />
                <div className="absolute right-0 bottom-11 z-[60] w-44 rounded-2xl bg-[#160B2A]/95 backdrop-blur-xl border border-purple-400/35 shadow-[0_12px_36px_rgba(0,0,0,0.7)] p-1.5 flex flex-col gap-1 animate-in fade-in zoom-in-95 duration-150">
                  <button
                    type="button"
                    onClick={() => {
                      setShowHostToolsMenu(false);
                      setFilterDrawerInitialTab('beauty');
                      setShowFilterDrawer(true);
                    }}
                    className={`w-full px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                      isBeautyOrZoomActive
                        ? 'bg-gradient-to-r from-amber-500/25 to-pink-500/25 border border-amber-300/40 text-amber-200'
                        : 'hover:bg-white/10 text-zinc-100'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Wand2 className="w-4 h-4 text-amber-300 shrink-0" />
                      <span className="text-xs font-bold truncate">Beauty & Filters</span>
                    </div>
                    {isBeautyOrZoomActive && (
                      <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowHostToolsMenu(false);
                      partyMusicPlayer.unlock();
                      setShowLiveMusicModal(true);
                    }}
                    className={`w-full px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                      isLiveMusicPlaying
                        ? 'bg-gradient-to-r from-[#7928CA]/35 to-[#EC4899]/35 border border-pink-400/40 text-pink-100'
                        : 'hover:bg-white/10 text-zinc-100'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Music className="w-4 h-4 text-pink-300 shrink-0" />
                      <span className="text-xs font-bold truncate">Live Music DJ</span>
                    </div>
                    {isLiveMusicPlaying && (
                      <span className="text-[9px] font-black text-amber-300 shrink-0">ON</span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowHostToolsMenu(false);
                      setShowSettingsModal(true);
                    }}
                    className="w-full px-2.5 py-2 rounded-xl flex items-center gap-2 text-left text-zinc-100 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <Settings className="w-4 h-4 text-[#C084FC] shrink-0" />
                    <span className="text-xs font-bold truncate">Stream Settings</span>
                  </button>
                </div>
              </>
            )}

            {/* Single Compact Bottom Row: Chat Input + 4 Small Controls (Cam, Mic, Rotate, 4-Square Menu) */}
            <div className="flex items-center gap-1.5 w-full">
              <form onSubmit={handleSendComment} className="flex-1 min-w-0 flex items-center relative">
                {GEMINI_CHATBOT_ENABLED && (
                  <button
                    type="button"
                    onClick={() => setAskAiMode((v) => !v)}
                    className={`absolute left-1 h-6 px-2 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${
                      askAiMode
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white/10 text-zinc-300 hover:bg-white/20'
                    }`}
                    title="Toggle Ask Alpha AI mode (or type @ai)"
                  >
                    AI
                  </button>
                )}
                <input
                  ref={liveCommentInputRef}
                  {...NATIVE_CHAT_INPUT_PROPS}
                  placeholder={
                    GEMINI_CHATBOT_ENABLED
                      ? askAiMode
                        ? 'Ask Alpha AI...'
                        : 'Chat as Host...'
                      : 'Chat as Host...'
                  }
                  value={inputComment}
                  onChange={(e) => setInputComment(e.target.value)}
                  onKeyDown={preventSubmitWhileComposing}
                  className={`w-full h-9 ${GEMINI_CHATBOT_ENABLED ? 'pl-10' : 'pl-3'} pr-14 rounded-full bg-[#190F2E]/92 backdrop-blur-md border border-purple-400/40 text-white placeholder-zinc-300 text-[12px] font-medium caret-pink-400 focus:outline-none focus:border-[#EC4899]`}
                />
                <button
                  type="button"
                  onClick={() => setShowLiveEmojiPicker((prev) => !prev)}
                  className="absolute right-8 w-6 h-6 rounded-full flex items-center justify-center text-amber-300 hover:bg-white/10 transition-colors cursor-pointer"
                  title="Emoji"
                >
                  <Smile className="w-3.5 h-3.5" />
                </button>
                <button
                  type="submit"
                  className="absolute right-1 w-6.5 h-6.5 rounded-full bg-[#7928CA] flex items-center justify-center text-white hover:bg-[#A855F7] transition-colors cursor-pointer"
                >
                  <Send className="w-2.5 h-2.5" />
                </button>
              </form>

              {/* 1. Camera On/Off */}
              <button
                type="button"
                onClick={handleToggleHostVideo}
                className={`w-8.5 h-8.5 rounded-full border backdrop-blur-md flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer ${
                  isHostVideoOn
                    ? 'bg-black/65 border-white/15 text-emerald-400 hover:bg-black/80'
                    : 'bg-rose-950/90 border-rose-500/60 text-rose-400'
                }`}
                title={isHostVideoOn ? 'Turn Camera Off' : 'Turn Camera On'}
              >
                {isHostVideoOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
              </button>

              {/* 2. Mic On/Off */}
              <button
                type="button"
                onClick={handleToggleHostMic}
                className={`w-8.5 h-8.5 rounded-full border backdrop-blur-md flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer ${
                  isHostMicOn
                    ? 'bg-black/65 border-white/15 text-emerald-400 hover:bg-black/80'
                    : 'bg-rose-950/90 border-rose-500/60 text-rose-400'
                }`}
                title={isHostMicOn ? 'Mute Microphone' : 'Unmute Microphone'}
              >
                {isHostMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              </button>

              {/* 3. Rotate Camera */}
              <button
                type="button"
                onClick={handleFlipCamera}
                className="w-8.5 h-8.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#C084FC] hover:text-white shrink-0 active:scale-95 transition-all cursor-pointer"
                title="Rotate / Flip Camera"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              {/* 4. 4-Square Host Menu (Beauty / Settings) */}
              <button
                type="button"
                onClick={() => setShowHostToolsMenu((prev) => !prev)}
                className={`relative w-8.5 h-8.5 rounded-full border backdrop-blur-md flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer ${
                  showHostToolsMenu || isBeautyOrZoomActive
                    ? 'bg-gradient-to-tr from-[#7928CA] to-[#EC4899] border-pink-300/60 text-white shadow-md'
                    : 'bg-black/65 border-white/15 text-zinc-200 hover:text-white'
                }`}
                title="Beauty & Stream Settings"
              >
                <LayoutGrid className="w-4 h-4" />
                {isBeautyOrZoomActive && !showHostToolsMenu && (
                  <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-amber-400 ring-1 ring-black" />
                )}
              </button>
            </div>
          </div>
        )}
        </div>
      </div>

      {/* Ultra-Fast Isolated Virtual Gifts Drawer Modal (Always targets current broad's host; multi-guest only in Solo Multi-Guest) */}
      <FastGiftDrawer
        isOpen={showGiftDrawer}
        mode="live"
        gifts={publishedCatalogGifts}
        selectedGift={selectedGift}
        coins={coins}
        recipientLabel={
          giftRecipientUser
            ? `To: ${giftRecipientUser.displayName}`
            : `To: ${activeStream.host.displayName || 'Host'} 👑`
        }
        seatedRecipients={isMultiGuestStageActive ? liveStageRecipients : undefined}
        selectedRecipientIds={isMultiGuestStageActive ? selectedGiftRecipientIds : undefined}
        onToggleRecipient={isMultiGuestStageActive ? handleToggleGiftRecipient : undefined}
        onToggleSelectAll={isMultiGuestStageActive ? handleToggleSelectAllGiftRecipients : undefined}
        quantityMultiplier={giftQuantityMultiplier}
        playbackMode={giftPlaybackMode}
        onSelectGift={setSelectedGift}
        onSelectQuantity={setGiftQuantityMultiplier}
        onSend={() => {
          const sentOk = handleSendSelectedGift();
          if (sentOk) {
            setShowGiftDrawer(false);
            setGiftRecipientUser(null);
          }
        }}
        onClose={() => {
          setShowGiftDrawer(false);
          setGiftRecipientUser(null);
        }}
        onRecharge={() => setCurrentScreen('wallet')}
      />

      {/* TikTok-Style Floating Round COMBO Button (pops up after closing Gift Box; continuous combo up to x100) */}
      {!showGiftDrawer && (
        <FloatingGiftComboButton
          session={floatingLiveCombo}
          coins={coins}
          onComboTap={handleLiveFloatingComboTap}
          onExpire={() => setFloatingLiveCombo(null)}
          bottomOffsetClassName="bottom-[calc(var(--app-safe-bottom,0px)+84px)]"
        />
      )}

      {/* Synchronized Live Stream Music Gallery, Online Search, Queue & Volume Modal */}
      <PartyMusicPlayerModal
        roomLabel="Live"
        isOpen={showLiveMusicModal}
        onClose={() => setShowLiveMusicModal(false)}
        canControlRoomMusic={canModerate}
        isRoomMusicPlaying={isLiveMusicPlaying}
        currentTrack={activeLiveMusicTrack}
        musicQueue={liveMusicQueue}
        musicLoop={liveMusicLoop}
        musicUpdatedBy={liveMusicUpdatedBy}
        songRequests={liveSongRequests}
        isSpeakerOn={isLiveSpeakerOn}
        onPlayTrackForRoom={(track) => void handlePlayLiveTrack(track)}
        onToggleRoomPlayPause={handleToggleLiveMusic}
        onStopRoomMusic={handleStopLiveMusic}
        onSkipPrev={handleSkipPrevLiveMusic}
        onSkipNext={() => void handleSkipNextLiveMusic()}
        onToggleLoop={handleToggleLiveMusicLoop}
        onAddToQueue={handleAddToLiveMusicQueue}
        onRemoveFromQueue={handleRemoveFromLiveMusicQueue}
        onRequestTrack={handleRequestLiveMusicTrack}
        onDismissRequest={handleDismissLiveMusicRequest}
      />

      {/* Switch to Opponent Host's Broad Modal (Opened when Viewer taps Opponent Host's name in PK / 1v1) */}
      {switchBroadConfirmTarget && (
        <div
          className="fixed inset-0 z-[95] bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
          onClick={() => !isSwitchingBroad && setSwitchBroadConfirmTarget(null)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-[#160F2E] border border-[#A855F7]/35 p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-pink-300 uppercase tracking-wider">
                <ArrowRightLeft className="w-4 h-4" />
                <span>Switch Broadcast</span>
              </div>
              <button
                type="button"
                disabled={isSwitchingBroad}
                onClick={() => setSwitchBroadConfirmTarget(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3.5 bg-white/[0.05] border border-white/10 rounded-2xl p-3">
              <img
                src={
                  safeImageSrc(switchBroadConfirmTarget.host.avatar, DEFAULT_AVATAR_URL) ||
                  DEFAULT_AVATAR_URL
                }
                alt={switchBroadConfirmTarget.host.displayName}
                referrerPolicy="no-referrer"
                className="w-13 h-13 rounded-full object-cover border-2 border-pink-400/70 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-black text-white truncate">
                  {switchBroadConfirmTarget.host.displayName}
                </p>
                <p className="text-xs text-zinc-300 mt-0.5 leading-snug">
                  Leave {activeStream.host.displayName}&apos;s broad and enter{' '}
                  <span className="text-pink-300 font-semibold">
                    {switchBroadConfirmTarget.host.displayName}&apos;s broad
                  </span>{' '}
                  to gift, double-tap &amp; support them directly.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                disabled={isSwitchingBroad}
                onClick={() => void handleConfirmSwitchBroad()}
                className="w-full h-12 rounded-2xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] hover:brightness-110 active:scale-[0.98] transition-all text-white text-sm font-black flex items-center justify-center gap-2 shadow-lg cursor-pointer disabled:opacity-60"
              >
                <ArrowRightLeft className="w-4 h-4 shrink-0" />
                <span className="truncate px-2">
                  {isSwitchingBroad
                    ? 'Switching Broad...'
                    : `Switch to ${switchBroadConfirmTarget.host.displayName}'s Broad`}
                </span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={isSwitchingBroad}
                  onClick={() => {
                    const hostToView = switchBroadConfirmTarget.host;
                    setSwitchBroadConfirmTarget(null);
                    openPublicUserProfile(hostToView);
                  }}
                  className="h-10 rounded-xl bg-white/[0.07] hover:bg-white/12 border border-white/10 text-xs font-bold text-zinc-200 cursor-pointer"
                >
                  View Profile
                </button>
                <button
                  type="button"
                  disabled={isSwitchingBroad}
                  onClick={() => setSwitchBroadConfirmTarget(null)}
                  className="h-10 rounded-xl bg-white/[0.07] hover:bg-white/12 border border-white/10 text-xs font-bold text-zinc-300 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Share Broadcast Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl bg-[#171030] border border-[#A855F7]/30 p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Share2 className="w-4 h-4 text-amber-400" />
                <span>Share Broadcast</span>
              </h3>
              <button onClick={() => setShowShareModal(false)} className="text-zinc-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-zinc-300 mb-4">
              Invite friends to watch <span className="font-bold text-white">{activeStream.host.displayName}</span>'s live stream!
            </p>

            <div className="grid grid-cols-4 gap-3 mb-4">
              {[
                { name: 'Copy Link', icon: '🔗', action: () => { copyToClipboard(window.location.href); showToast('Link copied! 📋'); } },
                { name: 'WhatsApp', icon: '💬', action: () => { window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(`Watch ${activeStream.host.displayName} live on Alpha Mate!`)}`, '_blank'); } },
                { name: 'Telegram', icon: '✈️', action: () => { window.open(`https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent('Live on Alpha Mate!')}`, '_blank'); } },
                { name: 'Twitter/X', icon: '🐦', action: () => { window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent('Live on Alpha Mate!')}&url=${encodeURIComponent(window.location.href)}`, '_blank'); } },
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={item.action}
                  className="flex flex-col items-center justify-center p-3 rounded-2xl bg-[#120924] border border-white/5 hover:border-[#A855F7]/40 transition-all cursor-pointer"
                >
                  <span className="text-2xl mb-1">{item.icon}</span>
                  <span className="text-[10px] font-semibold text-zinc-300">{item.name}</span>
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowShareModal(false)}
              className="w-full h-10 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold hover:text-white cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Host Stream Settings Modal */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl bg-[#171030] border border-[#A855F7]/30 p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Settings className="w-4 h-4 text-[#A855F7]" />
                <span>Stream Settings</span>
              </h3>
              <button onClick={() => setShowSettingsModal(false)} className="text-zinc-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 mb-4">
              {/* Camera Direction */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#110A22]">
                <div className="flex items-center gap-2 text-xs text-white">
                  <FlipHorizontal className="w-4 h-4 text-[#A855F7]" />
                  <span>Camera Direction</span>
                </div>
                <button
                  onClick={handleFlipCamera}
                  className="px-3 py-1 rounded-lg bg-[#7928CA]/30 border border-[#A855F7]/40 text-xs font-bold text-[#C084FC]"
                >
                  {facingMode === 'user' ? 'Front' : 'Rear'}
                </button>
              </div>

              {/* Manual Camera Zoom & Framing Adjustment */}
              <div className="p-3 rounded-xl bg-[#110A22] space-y-2.5 border border-white/5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">Camera Framing</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setBeautyConfig((prev) => ({ ...prev, fitMode: 'fill' }))
                      }
                      className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition-all cursor-pointer border ${
                        beautyConfig.fitMode !== 'wide'
                          ? 'bg-cyan-500/25 border-cyan-400 text-white'
                          : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                      }`}
                    >
                      Full Screen
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setBeautyConfig((prev) => ({ ...prev, fitMode: 'wide' }))
                      }
                      className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition-all cursor-pointer border ${
                        beautyConfig.fitMode === 'wide'
                          ? 'bg-cyan-500/25 border-cyan-400 text-white'
                          : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                      }`}
                    >
                      Fit Frame
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Camera Zoom (Straight = 1.0x)</span>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-200 text-[11px] font-mono font-bold border border-cyan-400/30">
                      {beautyConfig.zoom.toFixed(2)}x
                    </span>
                    {(beautyConfig.zoom > 1.01 || beautyConfig.fitMode !== 'fill') && (
                      <button
                        type="button"
                        onClick={() =>
                          setBeautyConfig((prev) => ({
                            ...prev,
                            zoom: 1.0,
                            panX: 0,
                            panY: 0,
                            fitMode: 'fill',
                          }))
                        }
                        className="px-2 py-0.5 rounded-md bg-white/10 hover:bg-white/20 text-[10px] font-bold text-zinc-200 cursor-pointer"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={3.0}
                  step={0.05}
                  value={beautyConfig.zoom}
                  onChange={(e) => {
                    const nextZoom = Number(e.target.value);
                    setBeautyConfig((prev) => ({
                      ...prev,
                      zoom: nextZoom,
                      panX: nextZoom <= 1.01 ? 0 : prev.panX,
                      panY: nextZoom <= 1.01 ? 0 : prev.panY,
                    }));
                  }}
                  className="w-full h-2 bg-white/15 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                {beautyConfig.zoom > 1.01 && (
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <div>
                      <div className="flex justify-between text-[10px] text-zinc-400 mb-0.5">
                        <span>Left ↔ Right</span>
                        <span className="font-mono">{Math.round(beautyConfig.panX * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min={-1}
                        max={1}
                        step={0.05}
                        value={beautyConfig.panX}
                        onChange={(e) =>
                          setBeautyConfig((prev) => ({ ...prev, panX: Number(e.target.value) }))
                        }
                        className="w-full h-1.5 bg-white/15 rounded-lg appearance-none cursor-pointer accent-purple-400"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[10px] text-zinc-400 mb-0.5">
                        <span>Down ↕ Up</span>
                        <span className="font-mono">{Math.round(beautyConfig.panY * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min={-1}
                        max={1}
                        step={0.05}
                        value={beautyConfig.panY}
                        onChange={(e) =>
                          setBeautyConfig((prev) => ({ ...prev, panY: Number(e.target.value) }))
                        }
                        className="w-full h-1.5 bg-white/15 rounded-lg appearance-none cursor-pointer accent-purple-400"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Open Beauty Engine */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#110A22]">
                <span className="text-xs text-white">Beauty Engine</span>
                <button
                  type="button"
                  onClick={() => {
                    setShowSettingsModal(false);
                    setFilterDrawerInitialTab('beauty');
                    setShowFilterDrawer(true);
                  }}
                  className="px-3 py-1 rounded-lg bg-amber-400/20 border border-amber-400/40 text-xs font-bold text-amber-200 cursor-pointer"
                >
                  {beautyConfig.presetId === 'normal' ? 'Normal (Open)' : 'Customize'}
                </button>
              </div>

              {/* Video Resolution */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#110A22]">
                <span className="text-xs text-white">Stream Quality</span>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                  720p HD Portrait
                </span>
              </div>

              {/* Audio Noise Suppression */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#110A22]">
                <span className="text-xs text-white">AI Noise Cancellation</span>
                <span className="px-2.5 py-1 rounded-lg bg-purple-500/20 text-purple-300 text-xs font-bold border border-purple-500/30">
                  Active
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowSettingsModal(false)}
              className="w-full h-10 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold cursor-pointer"
            >
              Save & Return
            </button>
          </div>
        </div>
      )}

      {/* Real-Time GPU Beauty Engine & Camera Zoom Studio Drawer */}
      <CameraFilterOverlay
        config={beautyConfig}
        isOverlayOpen={showFilterDrawer}
        initialTab={filterDrawerInitialTab}
        isComparingOriginal={isComparingOriginal}
        onChangeConfig={(next) => setBeautyConfig(next)}
        onCompareOriginalChange={(comparing) => setIsComparingOriginal(comparing)}
        onOpenDrawer={() => {
          setFilterDrawerInitialTab('beauty');
          setShowFilterDrawer(true);
        }}
        onClose={() => {
          setIsComparingOriginal(false);
          setShowFilterDrawer(false);
        }}
      />

      {/* Master User Action Sheet Modal for Viewers & Comments */}
      {selectedUserForActionSheet && (
        <UserActionSheetModal
          isOpen={showUserActionSheet}
          onClose={() => {
            setShowUserActionSheet(false);
            setSelectedUserForActionSheet(null);
          }}
          user={selectedUserForActionSheet}
          isViewerHost={isHost}
          isViewerModerator={isModerator}
          hostUser={activeStream.host}
          moderatorIds={moderatorIds}
          onToggleModerator={handleToggleModerator}
          onKickUser={handleKickUser}
          onBlockUser={handleBlockUser}
          onSendGift={(target) => {
            openGiftDrawerForParticipant({
              id: target.id,
              displayName: target.displayName,
              avatar: target.avatar,
              uniqueId: target.uniqueId,
              level: target.level,
              vipTier: target.vipTier,
              isHost: target.id === activeStream.host.id,
            });
          }}
          onDirectMessage={(target) => {
            startDirectMessage(target);
          }}
          onVisitProfile={(target) => {
            if (target.id === currentUser.id || target.id === auth.currentUser?.uid) {
              setCurrentScreen('profile');
            } else {
              openPublicUserProfile(target);
            }
          }}
          isFollowing={followingUserIds.includes(selectedUserForActionSheet.id)}
          followsMe={followerUserIds.includes(selectedUserForActionSheet.id)}
          onToggleFollow={handleToggleFollowUser}
          currentUserId={currentUser.id}
          canInviteAsGuest={isHost && !isInCoHost1v1}
          isAlreadyLiveGuest={liveGuests.some((g) => g.userId === selectedUserForActionSheet.id)}
          hasPendingGuestInvite={hostGuestInvites.some(
            (inv) =>
              inv.inviteeId === selectedUserForActionSheet.id &&
              isInviteEffectivelyPending(inv)
          )}
          liveGuestSlotsFull={liveGuests.length >= MAX_LIVE_GUEST_SLOTS}
          liveGuestCount={liveGuests.length}
          onInviteAsGuest={(target) => void handleSendMultiGuestInvite(target)}
        />
      )}

      {/* Master Room Viewers List Modal */}
      <RoomViewersModal
        isOpen={showViewersModal}
        onClose={() => setShowViewersModal(false)}
        viewers={realViewersList}
        hostUser={activeStream.host}
        moderatorIds={moderatorIds}
        totalViewerCount={viewerCount}
        isPartyRoom={false}
        canInviteToSeat={false}
        onSelectUser={(viewer) => {
          setShowViewersModal(false);
          setSelectedUserForActionSheet(viewer);
          setShowUserActionSheet(true);
        }}
      />

      {/* Lucky Draw Mini-Game Modal */}
      <LuckyDrawModal
        isOpen={showLuckyDrawModal}
        onClose={() => setShowLuckyDrawModal(false)}
        userCoins={coins}
        hostName={activeStream.host.displayName}
        onWinCoins={(amount, rewardName) => {
          addCoins(amount, `Lucky Draw: Won ${rewardName} (${amount} Coins)`);
          showToast(`Won ${amount.toLocaleString()} Coins from Lucky Draw! 🪙✨`);
        }}
        onSendBonusGiftToHost={(coinsWon) => {
          const halfCoins = Math.floor(coinsWon / 2);
          if (halfCoins > 0) {
            // Send bonus gift
            const bonusGift: Gift = {
              id: `gift_lucky_${Date.now()}`,
              name: 'Lucky Share',
              icon: '🍀',
              coins: halfCoins,
              animationType: 'sparkle',
              description: `Lucky Draw Prize Shared with ${activeStream.host.displayName}!`,
            };
            const ok = sendLiveGift(bonusGift, activeStream.host.id, 1, activeStream.host.displayName, {
              context: 'live',
              streamId: activeStream.id,
            });
            if (ok) {
              showToast(`Sent ${halfCoins.toLocaleString()} Lucky Bonus Coins to ${activeStream.host.displayName}! 🎁`);
            }
          }
        }}
      />

      {/* Host Left / Broadcast Ended Overlay for Remote Viewers (5s auto-close) */}
      {isBroadcastEnded && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl bg-[#140827] border border-[#EC4899]/40 p-6 text-center shadow-2xl flex flex-col items-center animate-scale-up">
            <div className="w-16 h-16 rounded-full bg-rose-500/20 border-2 border-rose-500/80 flex items-center justify-center mb-3">
              <Radio className="w-8 h-8 text-rose-400 animate-pulse" />
            </div>
            <div className="px-3 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300 font-extrabold text-[10px] uppercase tracking-wider mb-2">
              Host Left
            </div>
            <h3 className="text-base font-bold text-white mb-1">
              Host has left this live broadcast
            </h3>
            <p className="text-xs text-zinc-400 mb-5">
              Room is auto-closing in <span className="text-[#EC4899] font-bold">{endCountdown}s</span>...
            </p>
            <div className="flex gap-2 w-full">
              <button
                onClick={closeLiveStream}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold shadow-lg shadow-[#7928CA]/30 cursor-pointer hover:brightness-110 active:scale-95 transition-all"
              >
                Leave Now ({endCountdown}s)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Co-Host 1v1, Guest Invite & PK Request Modals */}
      <CoHostInviteModal
        isOpen={showCoHostModal}
        freeSoloHosts={freeSoloHosts}
        pendingInviteHostIds={pendingCoHostInviteIds}
        isInCoHost={isInCoHost1v1}
        partnerHostName={coHostState?.partnerHost?.displayName}
        onInviteHost={handleInviteCoHost}
        onEndCoHost={handleEndCoHostSession}
        onClose={() => setShowCoHostModal(false)}
      />

      <GuestInviteModal
        isOpen={showGuestModal}
        viewers={realViewersList}
        hostId={activeStream.host.id}
        activeGuest={activeLiveGuest}
        pendingGuestIds={pendingGuestInviteIds}
        onInviteGuest={handleInviteLiveGuest}
        onRemoveGuest={handleRemoveLiveGuest}
        onClose={() => setShowGuestModal(false)}
      />

      <IncomingCoHostInvitePopup
        invite={incomingCoHostInvite}
        onAccept={handleAcceptCoHostInvite}
        onReject={handleRejectCoHostInvite}
      />

      <IncomingPkRequestPopup
        request={incomingPkRequest}
        onAccept={handleAcceptPkRequest}
        onReject={handleRejectPkRequest}
      />

      <IncomingGuestInvitePopup
        invite={incomingGuestInvite}
        onAccept={handleAcceptGuestInvite}
        onReject={handleRejectGuestInvite}
      />

      <PkContributorsModal
        isOpen={pkContributorsModalSide !== null}
        initialSide={pkContributorsModalSide || 'left'}
        leftHostName={leftCoHostMeta.user.displayName}
        leftHostAvatar={safeImageSrc(leftCoHostMeta.user.avatar, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL}
        rightHostName={rightCoHostMeta.user.displayName}
        rightHostAvatar={safeImageSrc(rightCoHostMeta.user.avatar, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL}
        leftContributors={pkLeftContributors}
        rightContributors={pkRightContributors}
        leftScore={pkLeftScoreVal}
        rightScore={pkRightScoreVal}
        onSelectUser={(c) => {
          setPkContributorsModalSide(null);
          setSelectedUserForActionSheet({
            id: c.id,
            uniqueId: c.id,
            username: c.displayName.toLowerCase().replace(/\s+/g, '') || 'viewer',
            displayName: c.displayName,
            avatar: c.avatar || DEFAULT_AVATAR_URL,
            bio: '',
            followersCount: 0,
            followingCount: 0,
            likesCount: 0,
            level: c.level,
            xp: 0,
            nextLevelXp: 1000,
            vipTier: c.vipTier,
            coins: 0,
            diamonds: 0,
            isVerified: false,
            isHost: false,
          });
          setShowUserActionSheet(true);
        }}
        onClose={() => setPkContributorsModalSide(null)}
      />

      <LiveHostExitModal
        mode={hostExitModalMode}
        partnerHostName={coHostState?.partnerHost?.displayName}
        onEndPkTo1v1={handleCancelPkTo1v1}
        onExitToSolo={handleEndCoHostSession}
        onConfirmCloseBroadcast={performCloseLiveStream}
        onCancel={() => setHostExitModalMode(null)}
      />

      {/* Solo Live Multi-Guest (Host + 8 Guests) Interactive Modals */}
      <ViewerIncomingGuestInvitePopup
        invite={!isHost && !myGuestSeat ? effectiveIncomingGuestInvite : null}
        accepting={acceptingGuestInvite}
        errorMessage={guestInviteAcceptError}
        onAccept={handleAcceptMultiGuestInvite}
        onReject={handleRejectMultiGuestInvite}
        onExpire={handleExpireMultiGuestInvite}
      />

      <GuestSpotlightRequestPopup
        isOpen={Boolean(!isHost && myGuestSeat && myGuestSeat.spotlightStatus === 'requested')}
        hostUser={activeStream.host}
        responding={respondingSpotlight}
        onAccept={() => void handleRespondToSpotlight(true)}
        onReject={() => void handleRespondToSpotlight(false)}
      />

      <HostGuestControlModal
        guest={selectedGuestForHostControl}
        isOpen={Boolean(isHost && selectedGuestForHostControl)}
        busyAction={guestControlBusyAction}
        onClose={() => setSelectedGuestForHostControl(null)}
        onGiveSpotlight={(g) => void handleHostGuestAction(g, 'spotlight')}
        onRemoveSpotlight={(g) => void handleHostGuestAction(g, 'remove_spotlight')}
        onToggleMicLock={(g) => void handleHostGuestAction(g, 'toggle_mic')}
        onToggleCameraLock={(g) => void handleHostGuestAction(g, 'toggle_cam')}
        onRemoveGuest={(g) => void handleHostGuestAction(g, 'remove')}
        onSendGift={(g) =>
          openGiftDrawerForParticipant({
            id: g.userId,
            displayName: g.displayName,
            avatar: g.avatar || DEFAULT_AVATAR_URL,
            uniqueId: g.uniqueId,
            level: g.level,
            vipTier: g.vipTier,
            isHost: false,
          })
        }
        onOpenUserProfile={(g) => {
          setSelectedUserForActionSheet({
            id: g.userId,
            uniqueId: g.uniqueId || g.userId,
            username: g.username || g.displayName.toLowerCase().replace(/\s+/g, '') || 'guest',
            displayName: g.displayName,
            avatar: g.avatar || DEFAULT_AVATAR_URL,
            bio: '',
            followersCount: 0,
            followingCount: 0,
            likesCount: 0,
            level: g.level ?? 1,
            xp: 0,
            nextLevelXp: 1000,
            vipTier: g.vipTier ?? 0,
            coins: 0,
            diamonds: 0,
            isVerified: Boolean(g.isVerified),
            isHost: false,
          });
          setShowUserActionSheet(true);
        }}
      />

      <HostMultiGuestPanelModal
        isOpen={Boolean(isHost && showMultiGuestPanel)}
        targetSlotIndex={targetInviteSlotIndex}
        guests={liveGuests}
        invites={hostGuestInvites}
        audienceViewers={realViewersList}
        hostId={activeStream.host.id}
        onClose={() => {
          setShowMultiGuestPanel(false);
          setTargetInviteSlotIndex(null);
        }}
        onInviteViewer={(viewer, slotIdx) => void handleSendMultiGuestInvite(viewer, slotIdx)}
        onCancelInvite={(inviteeId) =>
          void cancelSoloLiveGuestInvite(activeStream.id, inviteeId).then(() =>
            showToast('Guest invitation cancelled.')
          )
        }
        onManageGuest={(g) => {
          setShowMultiGuestPanel(false);
          setSelectedGuestForHostControl(g);
        }}
        onToggleMicLock={(g) => void handleHostGuestAction(g, 'toggle_mic')}
        onToggleCameraLock={(g) => void handleHostGuestAction(g, 'toggle_cam')}
        onRemoveGuest={(g) => void handleHostGuestAction(g, 'remove')}
      />
    </div>
  );
};
