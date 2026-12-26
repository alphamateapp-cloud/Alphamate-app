import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { PullToRefresh, RefreshScopeButton } from '../components/common/PullToRefresh';
import { NetworkLatencyMonitor } from '../components/common/NetworkLatencyMonitor';
import { PartyRoom, PartySeat, User, Gift, PartyMusicTrack, PartyMusicRequest, PartyChatReplyTo } from '../types';
import { partyRtcRouter } from '../services/partyRtcRouter';
import type { PartyParticipantPresence } from '../services/webrtcService';
import {
  auth,
  db,
  updatePartyRoomFields,
  updatePartyRoomHeartbeat,
  togglePartySeatLockInFirestore,
  setAllPartySeatsLockInFirestore,
  mutatePartySeatsAtomic,
  updatePartySeatMuteAtomic,
  releaseDisconnectedPartyUserSeatAtomic,
  incrementPartyParticipantCoinsAtomic,
  saveHostPartySettingsToFirestore,
  getCanonicalPartyRoomId,
} from '../services/firebase';
import {
  configurePartyRoomPrivacy,
  getPartyRoomAccessToken,
  resolvePartyMediaUrl,
  uploadPartyBackgroundToBackend,
} from '../services/partyPrivacyService';
import { PartyPrivatePasswordModal } from '../components/party/PartyPrivatePasswordModal';
import {
  ActiveSeatEmoji,
  SeatEmojiFloater,
  SeatEmojiPickerModal,
} from '../components/party/PartySeatEmojiOverlay';
import { deleteDoc, doc, onSnapshot, updateDoc } from 'firebase/firestore';
import {
  PartyRoomAtmosphere,
  PartyBackgroundTheme,
  PARTY_BACKGROUND_CATALOG,
  DEFAULT_PARTY_BACKGROUND_THEME,
  isValidPartyBackgroundTheme,
} from '../components/party/PartyRoomAtmosphere';
import {
  AnimatedSeatThemeFrame,
  AnimatedEmptySeatSofa,
  PartySeatThemeId,
  PARTY_SEAT_THEMES,
  isValidPartySeatTheme,
} from '../components/party/AnimatedSeatThemeFrame';
import { PartyRemoteAudioPlayer } from '../components/party/PartyRemoteAudioPlayer';
import { PartyMusicVinylWidget } from '../components/party/PartyMusicVinylWidget';
import { PartyMusicPlayerModal } from '../components/party/PartyMusicPlayerModal';
import { PartyAudioVisualizer } from '../components/party/PartyAudioVisualizer';
import { SharePartyModal } from '../components/party/SharePartyModal';
import { VoiceModulationModal } from '../components/party/VoiceModulationModal';
import { buildPartyRoomDeepLink } from '../utils/partyDeepLink';
import { sendLiveHeart, subscribeToLiveHeartCount, subscribeToLiveHeartEvents } from '../services/liveHeartService';
import { VipAvatarFrame, resolveVipFrameTier } from '../components/brand/VipAvatarFrame';
import { LevelBadgeIcon } from '../components/brand/LevelBadgeIcon';
import { VIRTUAL_GIFTS } from '../data/mockData';
import { copyToClipboard } from '../utils/clipboard';
import { uploadPartyRoomCover } from '../services/chatService';
import { clearPartyRoomCommentHistory, sendPartyRoomMessage, subscribeToPartyRoomMessages } from '../services/partyChatService';
import { enterPartyPictureInPicture, setPartyPictureInPictureEnabled } from '../services/partyPictureInPicture';
import { realtimeSocket, RealtimeViewerProfile } from '../services/realtimeSocket';
import { partyRoomDataService } from '../services/partyRoomDataService';
import { LEADERBOARD_RESET_EPOCH_MS } from '../services/leaderboardService';
import { partyBackgroundLifecycle } from '../services/partyBackgroundLifecycle';
import { partyMusicPlayer } from '../services/partyMusicPlayer';
import {
  sanitizePartyMusicTrackForFirestore,
  uploadLocalPartyMusicTrack,
} from '../services/partyMusicService';
import { DEFAULT_AVATAR_URL, getHdImageUrl, isValidAvatarUrl, safeImageSrc } from '../utils/imageHd';
import { audioManager } from '../services/audioManager';
import {
  audioFilter,
  VoiceFilterPresetId,
} from '../services/audioFilter';
import { GiftAnimationOverlay, ActiveGiftEvent } from '../components/live/GiftAnimationOverlay';
import { FastGiftDrawer, FastGiftRecipient, FastGiftSendOptions } from '../components/live/FastGiftDrawer';
import {
  FloatingGiftComboButton,
  FloatingComboSession,
  FLOATING_COMBO_MAX,
  FLOATING_COMBO_WINDOW_MS,
} from '../components/live/FloatingGiftComboButton';
import {
  downloadGiftToLocalCache,
  hydrateGiftMediaCacheIndex,
  syncAdminGiftsCache,
} from '../services/giftMediaCache';
import { resolveGiftWithOfficialCatalog } from '../services/giftAnimationEngine';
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
import {
  Radio,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Users,
  Plus,
  Crown,
  Share2,
  X,
  Minimize2,
  Music,
  Heart,
  Send,
  Sparkles,
  Gift as GiftIcon,
  MoreHorizontal,
  Settings,
  Check,
  Disc3,
  Play,
  Pause,
  Flame,
  ShieldCheck,
  ChevronRight,
  Info,
  Lock,
  Unlock,
  LogOut,
  Zap,
  ArrowUpRight,
  Shield,
  ShieldAlert,
  Trash2,
  Eye,
  UserX,
  Ban,
  Palette,
  Trophy,
  Medal,
  TrendingUp,
  Swords,
  Wand2,
  Dices,
  Smile,
  Reply,
  Image as ImageIcon,
  Upload,
  SlidersHorizontal,
  RefreshCw,
  Star,
  LayoutGrid,
  Power,
  ChevronUp,
  ChevronDown,
  Gamepad2,
  Copy,
  KeyRound,
  EyeOff,
  Pencil,
} from 'lucide-react';
import { UserActionSheetModal } from '../components/live/UserActionSheetModal';
import { RoomViewersModal } from '../components/live/RoomViewersModal';
import { PartyLeaderboardModal, PartyLeaderboardEntry } from '../components/party/PartyLeaderboardModal';
import { PartyHostAnalyticsCard, PartySessionSample } from '../components/party/PartyHostAnalyticsCard';
import { PartyGiftBoxModal } from '../components/party/PartyGiftBoxModal';
import { PartyLudoGameModal } from '../components/party/PartyLudoGameModal';
import { PartyGiftBox, subscribeToPartyGiftBoxes } from '../services/giftBoxService';
import { EmojiPickerPopover } from '../components/common/EmojiPickerPopover';
import { applyChatAutoCorrect, splitTextWithMentions } from '../utils/chatTextHelper';
import { NATIVE_CHAT_INPUT_PROPS, preventSubmitWhileComposing } from '../utils/nativeKeyboardProps';
import { formatGiftNumber } from '../utils/numberFormat';
import {
  VipEntryBannerOverlay,
  VipEntryEvent,
  VIP_ENTRY_MIN_TIER,
} from '../components/party/VipEntryBannerOverlay';
import { RoomPKInviteModal, OpponentRoomCandidate } from '../components/party/RoomPKInviteModal';
import { RoomPKIncomingModal } from '../components/party/RoomPKIncomingModal';
import { RoomPKSplitStage } from '../components/party/RoomPKSplitStage';
import { RoomPKVictoryModal } from '../components/party/RoomPKVictoryModal';

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  color: string;
}

interface ChatItem {
  id: string;
  sender: {
    id?: string;
    displayName: string;
    avatar: string;
    vipTier?: number;
    level?: number;
    isHost?: boolean;
  };
  text: string;
  type: 'room' | 'host' | 'system' | 'gift';
  systemEvent?: 'join' | 'leave';
  giftName?: string;
  giftIcon?: string;
  giftCoins?: number;
  timestamp?: string;
  isAiBot?: boolean;
  createdAtMs?: number;
  replyTo?: PartyChatReplyTo;
}

export const VIP_GUEST_SEAT_INDEX = 100;

export function getNormalSeatCountForLevel(level: number): number {
  if (level === 1) return 4;
  if (level === 2) return 8;
  if (level === 3) return 12;
  return 16;
}

export interface PartyTierSetting {
  level: 1 | 2 | 3 | 4;
  name: string;
  subLabel: string;
  hostCount: number;
  guestCount: number;
  totalSeats: number;
  requiredLevel: number;
  badge: string;
  tagline: string;
  icon: string;
  accentColor: string;
}

export const PARTY_TIER_SETTINGS: PartyTierSetting[] = [
  {
    level: 1,
    name: 'Level 1 • 4 Seats',
    subLabel: 'Host + VIP 1 + 4 Seats',
    hostCount: 1,
    guestCount: 4,
    totalSeats: 6,
    requiredLevel: 0,
    badge: 'FREE (Lv. 0)',
    tagline: 'All Users Free • Acoustic & Casual Chill Lounge',
    icon: '🎙️',
    accentColor: '#A855F7',
  },
  {
    level: 2,
    name: 'Level 2 • 8 Seats',
    subLabel: 'Host + VIP 1 + 8 Seats',
    hostCount: 1,
    guestCount: 8,
    totalSeats: 10,
    requiredLevel: 10,
    badge: 'Unlocks at Lv. 10',
    tagline: 'Popular Audio Club • 8 Live Guest Seats',
    icon: '🔥',
    accentColor: '#EC4899',
  },
  {
    level: 3,
    name: 'Level 3 • 12 Seats',
    subLabel: 'Host + VIP 1 + 12 Seats',
    hostCount: 1,
    guestCount: 12,
    totalSeats: 14,
    requiredLevel: 20,
    badge: 'Unlocks at Lv. 20',
    tagline: 'Premium Party Stage • 12 Live Guest Seats',
    icon: '💎',
    accentColor: '#38BDF8',
  },
  {
    level: 4,
    name: 'Level 4 • 16 Seats',
    subLabel: 'Host + VIP 1 + 16 Seats',
    hostCount: 1,
    guestCount: 16,
    totalSeats: 18,
    requiredLevel: 25,
    badge: 'Unlocks at Lv. 25',
    tagline: 'Grand Royal Festival Stage • 16 Live Guest Seats',
    icon: '👑',
    accentColor: '#F59E0B',
  },
];

export const PartyRoomsScreen: React.FC<{ forceDiscoveryView?: boolean }> = ({
  forceDiscoveryView = false,
}) => {
  const {
    partyRooms,
    activePartyRoom,
    openPartyRoom,
    closePartyRoom,
    createPartyRoom,
    updateActivePartyRoomLevel,
    updateActivePartyRoomTitle,
    updateActivePartyRoomBackground,
    toggleSeat,
    applyAuthoritativePartySeats,
    userSeatIndex,
    setUserSeatIndex,
    isMicMuted,
    setIsMicMuted,
    isPartyMinimized,
    setIsPartyMinimized,
    broadAdminConfig,
    currentUser,
    firebaseUser,
    loginWithFirebaseGoogle,
    sendLiveGift,
    publishedCatalogGifts,
    coins,
    setCurrentScreen,
    setActiveTab,
    activeGiftBanner,
    clearActiveGiftBanner,
    startDirectMessage,
    openPublicUserProfile,
    sendNotificationToUser,
    refreshScope,
    partyRefreshTick,
    adminModerationState,
    setActiveFeatureRestrictionModal,
    realUsers,
    followingUserIds,
    followerUserIds,
    toggleFollowUser,
    firestoreLeaderboardEntries,
    localLeaderboardOverrides,
    giftTransactions,
    openLeaderboard,
  } = useApp();

  // Party Level: 1 = 4 normal seats, 2 = 8 normal seats, 3 = 12 normal seats, 4 = 16 normal seats
  const [partyLevel, setPartyLevel] = useState<1 | 2 | 3 | 4>(
    (activePartyRoom?.level as 1 | 2 | 3 | 4) || 2
  );

  // Active Chat Filter Tab: ALL | ROOM | HOST | SYSTEM
  const [chatTab, setChatTab] = useState<'ALL' | 'ROOM' | 'HOST' | 'SYSTEM'>('ALL');
  const [inputChat, setInputChat] = useState('');
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [isHostMicMuted, setIsHostMicMuted] = useState(false);
  const [isHostSpeaking, setIsHostSpeaking] = useState(false);
  const [isSelfSpeaking, setIsSelfSpeaking] = useState(false);
  const [partyAudioAutoplayBlocked, setPartyAudioAutoplayBlocked] = useState(false);
  const [partyVoiceError, setPartyVoiceError] = useState<string | null>(null);
  const [partyVoiceReconnecting, setPartyVoiceReconnecting] = useState<string | null>(null);
  const [partyVoiceRetryToken, setPartyVoiceRetryToken] = useState(0);
  const [isRefreshingPartyRoom, setIsRefreshingPartyRoom] = useState(false);
  const [remotePartyStreams, setRemotePartyStreams] = useState<Array<{ peerId: string; stream: MediaStream }>>([]);
  const [activeVoiceParticipants, setActiveVoiceParticipants] = useState<PartyParticipantPresence[]>([]);
  const [wsPartyViewers, setWsPartyViewers] = useState<RealtimeViewerProfile[]>([]);
  const [wsPartyViewerCount, setWsPartyViewerCount] = useState<number>(0);
  const [roomUserGiftCoins, setRoomUserGiftCoins] = useState<Record<string, number>>({});
  const roomGiftCoinsSessionKeyRef = useRef<string>('');
  const [remoteSpeakingPeerIds, setRemoteSpeakingPeerIds] = useState<Set<string>>(new Set());
  const [joinNotification, setJoinNotification] = useState<{ id: string; name: string } | null>(null);
  const partyAudioElsRef = useRef<Map<string, HTMLAudioElement>>(new Map());
  const roomSeenInListRef = useRef<boolean>(false);
  const isSpeakerOnRef = useRef<boolean>(isSpeakerOn);
  const isHostMicMutedRef = useRef<boolean>(isHostMicMuted);
  const isMicMutedRef = useRef<boolean>(isMicMuted);
  const userSeatIndexRef = useRef<number | null>(userSeatIndex);
  const wasHostMutedRef = useRef<boolean>(false);
  const wasSeatedRef = useRef<boolean>(false);
  const voiceHasConnectedRef = useRef<boolean>(false);
  const voiceParticipantsLoadedRef = useRef<boolean>(false);
  const startupAutoRetryKeyRef = useRef<string>('');
  const startupAutoRetryCountRef = useRef<number>(0);
  const startupRetryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const voiceReconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const voiceReconnectAttemptRef = useRef<number>(0);
  const initialParticipantsSeededRef = useRef<boolean>(false);
  const notifiedJoinTimestampsRef = useRef<Map<string, number>>(new Map());
  const joinNotificationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastSyncedViewerCountRef = useRef<number>(-1);
  const lastSelfSpeakingSyncedRef = useRef<boolean>(false);
  const partyRoomRootRef = useRef<HTMLDivElement>(null);
  const partyStageRef = useRef<HTMLDivElement | null>(null);
  const lastHandledPartyRefreshTickRef = useRef<number>(partyRefreshTick);
  const lastVoiceRoomIdRef = useRef<string | null>(null);
  const activePartyRoomRef = useRef(activePartyRoom);
  activePartyRoomRef.current = activePartyRoom;
  const wsPartyViewersRef = useRef<RealtimeViewerProfile[]>(wsPartyViewers);
  wsPartyViewersRef.current = wsPartyViewers;
  const activeVoiceParticipantsRef = useRef<PartyParticipantPresence[]>(activeVoiceParticipants);
  activeVoiceParticipantsRef.current = activeVoiceParticipants;
  const seatFirstMissingAtRef = useRef<Map<string, number>>(new Map());
  const appendRoomPresenceCommentRef = useRef<
    | ((
        kind: 'join' | 'leave',
        userInfo: { id: string; displayName: string; avatar?: string; vipTier?: number; level?: number; isHost?: boolean },
        dedupKey: string
      ) => void)
    | null
  >(null);

  // Synchronized Room Background Music State (Host/Mod DJ + All Listeners)
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [activeMusicTrack, setActiveMusicTrack] = useState<PartyMusicTrack | null>(null);
  const [musicStartedAtMs, setMusicStartedAtMs] = useState<number>(0);
  const [musicPositionSec, setMusicPositionSec] = useState<number>(0);
  const [musicQueue, setMusicQueue] = useState<PartyMusicTrack[]>([]);
  const [musicLoop, setMusicLoop] = useState<boolean>(false);
  const [musicUpdatedBy, setMusicUpdatedBy] = useState<string>('');
  const [songRequests, setSongRequests] = useState<PartyMusicRequest[]>([]);
  const [showMusicModal, setShowMusicModal] = useState(false);
  const [musicAutoplayBlocked, setMusicAutoplayBlocked] = useState(false);
  const lastMusicSignalAtRef = useRef<number>(0);

  // Modals & Drawers
  const [showGiftDrawer, setShowGiftDrawer] = useState(false);
  const [floatingPartyCombo, setFloatingPartyCombo] = useState<
    (FloatingComboSession & {
      targets: Array<{ id: string; displayName: string }>;
    }) | null
  >(null);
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
  const [giftRecipientUser, setGiftRecipientUser] = useState<User | null>(null);
  const [selectedGiftRecipientIds, setSelectedGiftRecipientIds] = useState<string[]>([]);
  const [showMoreModal, setShowMoreModal] = useState(false);
  const [showSeatActionModal, setShowSeatActionModal] = useState<number | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showExitConfirmModal, setShowExitConfirmModal] = useState(false);
  const [showGuestExitModal, setShowGuestExitModal] = useState(false);
  const [showEditRoomTitleModal, setShowEditRoomTitleModal] = useState(false);
  const [editRoomTitleInput, setEditRoomTitleInput] = useState('');
  const [isSavingRoomTitle, setIsSavingRoomTitle] = useState(false);
  const [liveRoomTitleOverride, setLiveRoomTitleOverride] = useState<string | null>(null);
  const [selectedActingHostId, setSelectedActingHostId] = useState<string>('auto');
  const [incomingSeatInvite, setIncomingSeatInvite] = useState<{
    inviteId: string;
    seatIndex: number;
    isVipSeat: boolean;
    inviterId: string;
    inviterName: string;
    inviterAvatar: string;
    expiresAtMs: number;
  } | null>(null);
  const [incomingSeatInviteSec, setIncomingSeatInviteSec] = useState<number>(0);
  const [isRespondingSeatInvite, setIsRespondingSeatInvite] = useState<boolean>(false);
  const [roomBackground, setRoomBackground] = useState<PartyBackgroundTheme>(() => {
    try {
      const saved = window.localStorage.getItem('alphamate_party_bg_theme');
      if (isValidPartyBackgroundTheme(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access failures in restricted environments
    }
    return DEFAULT_PARTY_BACKGROUND_THEME;
  });
  const [seatTheme, setSeatTheme] = useState<PartySeatThemeId>(() => {
    try {
      const saved = window.localStorage.getItem('alphamate_party_seat_theme');
      if (isValidPartySeatTheme(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access failures in restricted environments
    }
    return 'diamond_ice_blue';
  });
  const [showBackgroundModal, setShowBackgroundModal] = useState(false);
  const [showGiftBoxModal, setShowGiftBoxModal] = useState(false);
  const [partyGiftBoxes, setPartyGiftBoxes] = useState<PartyGiftBox[]>([]);
  const [showLudoModal, setShowLudoModal] = useState(false);
  const [showChatEmojiPicker, setShowChatEmojiPicker] = useState(false);
  const [replyTarget, setReplyTarget] = useState<PartyChatReplyTo | null>(null);
  const [highlightedMsgId, setHighlightedMsgId] = useState<string | null>(null);
  const [swipingMsgId, setSwipingMsgId] = useState<string | null>(null);
  const [swipeOffsetPx, setSwipeOffsetPx] = useState<number>(0);
  const swipeTouchStartRef = useRef<{ id: string; x: number; y: number } | null>(null);
  const chatInputRef = useRef<HTMLInputElement | null>(null);

  // Party Seat Emoji Reactions (Real-time synced per seat)
  const [activeSeatEmojis, setActiveSeatEmojis] = useState<ActiveSeatEmoji[]>([]);
  const [seatEmojiPickerTarget, setSeatEmojiPickerTarget] = useState<{ seatKey: string; label: string } | null>(null);
  const seenSeatEmojiIdsRef = useRef<Set<string>>(new Set());

  // Bulk Seat Lock (ALL LOCK / ALL OPEN) state
  const [isBulkSeatLockBusy, setIsBulkSeatLockBusy] = useState(false);

  // Private Party Room (Create & Host Settings & Password Join Gate)
  const [createIsPrivate, setCreateIsPrivate] = useState(false);
  const [createRoomPassword, setCreateRoomPassword] = useState('');
  const [showCreateRoomPassword, setShowCreateRoomPassword] = useState(false);
  const [pendingPrivateRoom, setPendingPrivateRoom] = useState<PartyRoom | null>(null);
  const [hostPrivacyPasswordInput, setHostPrivacyPasswordInput] = useState('');
  const [showHostPrivacyPassword, setShowHostPrivacyPassword] = useState(false);
  const [hostLastSavedRoomPassword, setHostLastSavedRoomPassword] = useState<string>('');
  const [isUpdatingRoomPrivacy, setIsUpdatingRoomPrivacy] = useState(false);

  const [customPartyBg, setCustomPartyBg] = useState<string | null>(null);
  const [isUploadingCustomBg, setIsUploadingCustomBg] = useState(false);
  const [isUpdatingLiveCover, setIsUpdatingLiveCover] = useState(false);
  const customPartyBgInputRef = useRef<HTMLInputElement>(null);
  const createCustomBgInputRef = useRef<HTMLInputElement>(null);
  const hostLiveCoverInputRef = useRef<HTMLInputElement>(null);
  const customBgUploadSeqRef = useRef<number>(0);
  const pendingCustomBgUploadRef = useRef<Promise<string | null> | null>(null);
  const lastBgSignalAtRef = useRef<number>(0);
  const activePartySessionIdRef = useRef<string | undefined>(activePartyRoom?.sessionId);
  activePartySessionIdRef.current = activePartyRoom?.sessionId;

  // Subscribe to real-time Gift Boxes inside the active Party Room
  useEffect(() => {
    if (!activePartyRoom?.id) {
      setPartyGiftBoxes([]);
      return;
    }
    return subscribeToPartyGiftBoxes(activePartyRoom.id, setPartyGiftBoxes);
  }, [activePartyRoom?.id]);

  // Intercept Android Hardware Back & Browser Back inside Party Rooms so pressing Back
  // NEVER closes the app — it closes open drawers first or opens the Leave Room prompt.
  useEffect(() => {
    if (!activePartyRoom) return;
    const handlePartyBackRequest = () => {
      if (showGiftDrawer) {
        setShowGiftDrawer(false);
        return;
      }
      if (showMusicModal) {
        setShowMusicModal(false);
        return;
      }
      if (showGiftBoxModal) {
        setShowGiftBoxModal(false);
        return;
      }
      if (showLudoModal) {
        setShowLudoModal(false);
        return;
      }
      if (showBackgroundModal) {
        setShowBackgroundModal(false);
        return;
      }
      if (showEditRoomTitleModal) {
        setShowEditRoomTitleModal(false);
        return;
      }
      if (showMoreModal) {
        setShowMoreModal(false);
        return;
      }
      if (showShareModal) {
        setShowShareModal(false);
        return;
      }
      if (showChatEmojiPicker) {
        setShowChatEmojiPicker(false);
        return;
      }
      const isRoomHost = activePartyRoom.host?.id === currentUser.id;
      if (isRoomHost) {
        setShowExitConfirmModal(true);
      } else {
        setShowGuestExitModal(true);
      }
    };
    window.addEventListener('alphamate:party-back-request', handlePartyBackRequest);
    return () => {
      window.removeEventListener('alphamate:party-back-request', handlePartyBackRequest);
    };
  }, [
    activePartyRoom,
    currentUser.id,
    showGiftDrawer,
    showMusicModal,
    showGiftBoxModal,
    showLudoModal,
    showBackgroundModal,
    showEditRoomTitleModal,
    showMoreModal,
    showShareModal,
    showChatEmojiPicker,
  ]);

  const handleClearCustomPartyBg = () => {
    customBgUploadSeqRef.current += 1;
    pendingCustomBgUploadRef.current = null;
    setIsUploadingCustomBg(false);
    setCustomPartyBg(null);
    try {
      window.localStorage.removeItem('alphamate_custom_party_bg');
    } catch {}
    const myEffectiveUid = auth.currentUser?.uid || currentUser.id;
    const isRoomMod =
      !!activePartyRoom &&
      (activePartyRoom.host?.id === myEffectiveUid ||
        (activePartyRoom.isHostPresent === false && activePartyRoom.actingHostId === myEffectiveUid) ||
        (activePartyRoom.moderatorIds || []).includes(myEffectiveUid));
    if (activePartyRoom?.id && isRoomMod) {
      const nowMs = Date.now();
      lastBgSignalAtRef.current = nowMs;
      updateActivePartyRoomBackground(activePartyRoom.id, {
        backgroundTheme: roomBackground,
        customBackgroundUrl: '',
        backgroundUpdatedAtMs: nowMs,
      });
      updatePartyRoomFields(activePartyRoom.id, {
        customBackgroundUrl: '',
        backgroundTheme: roomBackground,
        backgroundUpdatedAtMs: nowMs,
      }).catch(() => {});
      realtimeSocket.sendRoomSignal('party', activePartyRoom.id, {
        type: 'party_background_sync',
        customBackgroundUrl: '',
        backgroundTheme: roomBackground,
        updatedAtMs: nowMs,
      });
      realtimeSocket.announcePartyRoom({
        id: activePartyRoom.id,
        ...(activePartyRoom.sessionId ? { sessionId: activePartyRoom.sessionId } : {}),
        backgroundTheme: roomBackground,
        customBackgroundUrl: '',
        backgroundUpdatedAtMs: nowMs,
        lastSeenAtMs: nowMs,
      });
      if (activePartyRoom.host?.id === myEffectiveUid) {
        saveHostPartySettingsToFirestore(activePartyRoom.host.id, {
          customBackgroundUrl: '',
          backgroundTheme: roomBackground,
        }).catch(() => {});
      }
    }
    showToast('Custom room background cleared for everyone.');
  };

  const handleSelectCustomPartyBg = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please choose an image from your gallery.');
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      showToast('Background image must be 12 MB or smaller.');
      return;
    }

    const uploadSeq = ++customBgUploadSeqRef.current;
    let cloudResolved = false;
    const activeRoomId = activePartyRoom?.id || null;
    const activeRoomSessionId = activePartyRoom?.sessionId;
    const activeHostId = activePartyRoom?.host?.id || '';
    const myEffectiveUid = auth.currentUser?.uid || currentUser.id;
    const isRoomMod =
      !!activePartyRoom &&
      (activeHostId === myEffectiveUid ||
        (activePartyRoom.isHostPresent === false && activePartyRoom.actingHostId === myEffectiveUid) ||
        (activePartyRoom.moderatorIds || []).includes(myEffectiveUid));

    // 1. Instant local preview (guarded by uploadSeq & cloudResolved so it NEVER overwrites the cloud URL)
    const reader = new FileReader();
    reader.onload = () => {
      if (uploadSeq !== customBgUploadSeqRef.current || cloudResolved) return;
      const img = new Image();
      img.onload = () => {
        if (uploadSeq !== customBgUploadSeqRef.current || cloudResolved) return;
        try {
          const maxDim = 1280;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext('2d');
          if (!ctx) return;
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          if (uploadSeq === customBgUploadSeqRef.current && !cloudResolved) {
            setCustomPartyBg(dataUrl);
          }
        } catch {
          // Ignore canvas preview fallback errors; cloud upload still runs
        }
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);

    // 2. Upload FIRST to persistent global Firebase Storage CDN (visible across all Web & Android clients),
    //    falling back to Alpha Mate backend upload if Storage is unavailable.
    setIsUploadingCustomBg(true);
    const uploadPromise: Promise<string | null> = uploadPartyRoomCover(file)
      .catch(() => uploadPartyBackgroundToBackend(file, activeRoomId || undefined))
      .then((uploadedUrl) => {
        const resolvedUrl = resolvePartyMediaUrl(uploadedUrl);
        if (!resolvedUrl) {
          throw new Error('Could not generate a reachable background URL.');
        }
        cloudResolved = true;
        if (uploadSeq !== customBgUploadSeqRef.current) {
          return null;
        }
        setCustomPartyBg(resolvedUrl);
        try {
          window.localStorage.setItem('alphamate_custom_party_bg', resolvedUrl);
        } catch {}
        if (activeRoomId && isRoomMod) {
          const nowMs = Date.now();
          lastBgSignalAtRef.current = nowMs;
          updateActivePartyRoomBackground(activeRoomId, {
            backgroundTheme: roomBackground,
            customBackgroundUrl: resolvedUrl,
            backgroundUpdatedAtMs: nowMs,
          });
          updatePartyRoomFields(activeRoomId, {
            customBackgroundUrl: resolvedUrl,
            backgroundTheme: roomBackground,
            backgroundUpdatedAtMs: nowMs,
          }).catch(() => {});
          realtimeSocket.sendRoomSignal('party', activeRoomId, {
            type: 'party_background_sync',
            customBackgroundUrl: resolvedUrl,
            backgroundTheme: roomBackground,
            updatedAtMs: nowMs,
          });
          realtimeSocket.announcePartyRoom({
            id: activeRoomId,
            ...(activeRoomSessionId ? { sessionId: activeRoomSessionId } : {}),
            backgroundTheme: roomBackground,
            customBackgroundUrl: resolvedUrl,
            backgroundUpdatedAtMs: nowMs,
            lastSeenAtMs: nowMs,
          });
          if (activeHostId === myEffectiveUid) {
            saveHostPartySettingsToFirestore(activeHostId, {
              customBackgroundUrl: resolvedUrl,
              backgroundTheme: roomBackground,
            }).catch(() => {});
          }
          setShowBackgroundModal(false);
          showToast('Gallery background synced live for everyone! 🖼️');
        } else {
          showToast('Gallery background ready for everyone! 🖼️');
        }
        return resolvedUrl;
      })
      .catch((err) => {
        if (uploadSeq === customBgUploadSeqRef.current) {
          showToast(err instanceof Error ? err.message : 'Could not upload gallery background. Please retry.');
        }
        return null;
      })
      .finally(() => {
        if (uploadSeq === customBgUploadSeqRef.current) {
          setIsUploadingCustomBg(false);
        }
        if (pendingCustomBgUploadRef.current === uploadPromise) {
          pendingCustomBgUploadRef.current = null;
        }
      });

    pendingCustomBgUploadRef.current = uploadPromise;
  };

  const handleChangeLiveRoomCover = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please select an image from your gallery.');
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      showToast('Room cover image must be 6 MB or smaller.');
      return;
    }
    const targetRoomId = activePartyRoom?.id;
    if (!targetRoomId) return;
    setIsUpdatingLiveCover(true);
    uploadPartyRoomCover(file)
      .then((uploadedUrl) => {
        updatePartyRoomFields(targetRoomId, { coverImageUrl: uploadedUrl }).catch(() => {});
        showToast('Room cover photo updated! 🖼️');
      })
      .catch((err) => {
        showToast(err instanceof Error ? err.message : 'Could not update room cover.');
      })
      .finally(() => {
        setIsUpdatingLiveCover(false);
      });
  };
  const [showLeaderboardModal, setShowLeaderboardModal] = useState(false);
  const [showHostAnalyticsCard, setShowHostAnalyticsCard] = useState(false);
  const [sessionPeakViewers, setSessionPeakViewers] = useState(0);
  const [sessionAnalyticsSamples, setSessionAnalyticsSamples] = useState<PartySessionSample[]>([]);
  const sessionMetricsRef = useRef({
    viewers: 0,
    peakViewers: 0,
    giftCoins: 0,
    hearts: 0,
  });
  const lastSampleRecordedAtRef = useRef<number>(0);
  const [showVoiceFilterModal, setShowVoiceFilterModal] = useState(false);
  const [activeVoiceFilter, setActiveVoiceFilter] = useState<VoiceFilterPresetId>(() =>
    audioFilter.getPreset()
  );
  const [partyGivers, setPartyGivers] = useState<PartyLeaderboardEntry[]>([]);
  const getMaxConcurrentPartyGifts = useCallback(() => 1, []);
  const [activePartyGiftAnimations, setActivePartyGiftAnimations] = useState<ActiveGiftEvent[]>([]);
  const partyGiftQueueRef = useRef<ActiveGiftEvent[]>([]);
  const seenPartyGiftEventIdsRef = useRef<Set<string>>(new Set());
  const partyMessagesHydratedRef = useRef<boolean>(false);
  const partyGiftStartedAtRef = useRef<Map<string, number>>(new Map());
  const partyGiftHeartbeatsRef = useRef<Map<string, number>>(new Map());
  const partyGiftDurationMapRef = useRef<Map<string, number>>(new Map());
  const lastPartyResetKeyRef = useRef<{ roomId: string; sessionId: string }>({ roomId: '', sessionId: '' });
  const [activeVipEntry, setActiveVipEntry] = useState<VipEntryEvent | null>(null);
  const vipEntryQueueRef = useRef<VipEntryEvent[]>([]);
  // Permanent session-level entry deduplication (NEVER time-based TTL!)
  const seenJoinSessionIdsRef = useRef<Set<string>>(new Set());
  const activePresentUserIdsRef = useRef<Set<string>>(new Set());
  const seenPresenceCommentKeysRef = useRef<Set<string>>(new Set());
  const selfEntryPlayedRoomRef = useRef<string>('');
  const wsViewersSeededRef = useRef<boolean>(false);
  const lastHostViewerPersistAtRef = useRef<number>(0);
  const partyJoinedAtRef = useRef<number>(Date.now());
  const seenPartyBannerIdsRef = useRef<Set<string>>(new Set());

  // Persistent per-user avatar & profile cache so guest DPs NEVER disappear or break after 10+ minutes,
  // seat switches, reconnects, or real-time updates
  const knownAvatarByUserIdRef = useRef<Map<string, string>>(new Map());
  const knownProfileByUserIdRef = useRef<
    Map<string, { displayName: string; avatar: string; vipTier?: number; level?: number; isHost?: boolean }>
  >(new Map());

  const isPlaceholderProfileName = (name?: string | null): boolean => {
    if (typeof name !== 'string') return true;
    const trimmed = name.trim();
    if (!trimmed) return true;
    const lower = trimmed.toLowerCase();
    return lower === 'u' || lower === 'user' || lower === 'guest' || lower === 'unknown';
  };

  const cacheKnownUserProfile = useCallback(
    (u?: { id?: string; displayName?: string; avatar?: string; vipTier?: number; level?: number; isHost?: boolean } | null) => {
      if (!u?.id) return;
      const validAv = isValidAvatarUrl(u.avatar) ? String(u.avatar).trim() : '';
      if (validAv) {
        knownAvatarByUserIdRef.current.set(u.id, validAv);
      }
      const prev = knownProfileByUserIdRef.current.get(u.id);
      const nextDisplayName = !isPlaceholderProfileName(u.displayName)
        ? String(u.displayName).trim()
        : !isPlaceholderProfileName(prev?.displayName)
          ? String(prev?.displayName).trim()
          : prev?.displayName || 'Guest';
      knownProfileByUserIdRef.current.set(u.id, {
        displayName: nextDisplayName,
        avatar: validAv || prev?.avatar || knownAvatarByUserIdRef.current.get(u.id) || '',
        vipTier: typeof u.vipTier === 'number' ? u.vipTier : prev?.vipTier,
        level: typeof u.level === 'number' ? u.level : prev?.level,
        isHost: typeof u.isHost === 'boolean' ? u.isHost : prev?.isHost,
      });
    },
    []
  );

  const resolveSeatDisplayName = useCallback(
    (
      user?: { id?: string | null; displayName?: string | null; username?: string | null } | null,
      fallback = 'Guest'
    ): string => {
      if (!user) return fallback;
      if (!isPlaceholderProfileName(user.displayName)) {
        return String(user.displayName).trim();
      }
      const uid = user.id || '';
      if (uid) {
        const fromDirectory = realUsers.find((u) => u.id === uid);
        if (!isPlaceholderProfileName(fromDirectory?.displayName)) {
          return String(fromDirectory!.displayName).trim();
        }
        const fromViewers = wsPartyViewers.find((v) => v.id === uid);
        if (!isPlaceholderProfileName(fromViewers?.displayName)) {
          return String(fromViewers!.displayName).trim();
        }
        const fromVoice = activeVoiceParticipants.find((p) => p.userId === uid);
        if (!isPlaceholderProfileName(fromVoice?.displayName)) {
          return String(fromVoice!.displayName).trim();
        }
        const fromCache = knownProfileByUserIdRef.current.get(uid);
        if (!isPlaceholderProfileName(fromCache?.displayName)) {
          return String(fromCache!.displayName).trim();
        }
      }
      if (typeof user.username === 'string') {
        const cleanHandle = user.username.trim().replace(/^@+/, '');
        if (!isPlaceholderProfileName(cleanHandle)) {
          return cleanHandle;
        }
      }
      return fallback;
    },
    [realUsers, wsPartyViewers, activeVoiceParticipants]
  );

  const resolveStableUserAvatar = useCallback(
    (userId?: string | null, rawAvatar?: string | null): string => {
      if (isValidAvatarUrl(rawAvatar)) {
        const clean = String(rawAvatar).trim();
        if (userId) knownAvatarByUserIdRef.current.set(userId, clean);
        return clean;
      }
      if (userId) {
        const cached = knownAvatarByUserIdRef.current.get(userId);
        if (isValidAvatarUrl(cached)) return cached!;
        const fromDirectory = realUsers.find((u) => u.id === userId)?.avatar;
        if (isValidAvatarUrl(fromDirectory)) {
          const clean = String(fromDirectory).trim();
          knownAvatarByUserIdRef.current.set(userId, clean);
          return clean;
        }
        const fromViewers = wsPartyViewers.find((v) => v.id === userId)?.avatar;
        if (isValidAvatarUrl(fromViewers)) {
          const clean = String(fromViewers).trim();
          knownAvatarByUserIdRef.current.set(userId, clean);
          return clean;
        }
      }
      return DEFAULT_AVATAR_URL;
    },
    [realUsers, wsPartyViewers]
  );

  const resolveSeatVipTier = useCallback(
    (
      user?: {
        id?: string;
        vipTier?: number;
        vipFrame?: string;
      } | null
    ): number => {
      if (!user) return 0;
      const uid = typeof user.id === 'string' ? user.id.trim() : '';
      const selfUid = auth.currentUser?.uid || currentUser.id;
      if (uid && (uid === selfUid || uid === currentUser.id)) {
        return resolveVipFrameTier(currentUser.vipTier, currentUser.vipFrame);
      }
      if (uid) {
        const fromDirectory = realUsers.find((u) => u.id === uid);
        if (fromDirectory) {
          const dirTier = resolveVipFrameTier(fromDirectory.vipTier, fromDirectory.vipFrame);
          if (dirTier > 0) return dirTier;
        }
      }
      const directTier = resolveVipFrameTier(user.vipTier, user.vipFrame);
      if (directTier > 0) return directTier;
      if (uid) {
        const fromViewers = wsPartyViewers.find((v) => v.id === uid);
        const viewerTier = resolveVipFrameTier(fromViewers?.vipTier);
        if (viewerTier > 0) return viewerTier;
        const fromVoice = activeVoiceParticipants.find((p) => p.userId === uid);
        const voiceTier = resolveVipFrameTier(fromVoice?.vipTier);
        if (voiceTier > 0) return voiceTier;
        const fromCache = knownProfileByUserIdRef.current.get(uid);
        const cacheTier = resolveVipFrameTier(fromCache?.vipTier);
        if (cacheTier > 0) return cacheTier;
      }
      return 0;
    },
    [
      currentUser.id,
      currentUser.vipTier,
      currentUser.vipFrame,
      realUsers,
      wsPartyViewers,
      activeVoiceParticipants,
    ]
  );

  const handleAvatarImgError = useCallback(
    (userId?: string | null) => (e: React.SyntheticEvent<HTMLImageElement>) => {
      const img = e.currentTarget;
      const attempt = Number(img.dataset.avatarRetry || '0');
      if (attempt === 0 && userId) {
        const fallbackCandidate =
          knownAvatarByUserIdRef.current.get(userId) ||
          realUsers.find((u) => u.id === userId)?.avatar ||
          wsPartyViewers.find((v) => v.id === userId)?.avatar ||
          '';
        if (isValidAvatarUrl(fallbackCandidate) && fallbackCandidate !== img.src) {
          img.dataset.avatarRetry = '1';
          img.src = fallbackCandidate;
          return;
        }
      }
      if (img.dataset.avatarFallback === '1') return;
      img.dataset.avatarFallback = '1';
      img.src = DEFAULT_AVATAR_URL;
    },
    [realUsers, wsPartyViewers]
  );

  // Passively keep avatar/profile cache hydrated from room host, seats, viewers, comments, and realUsers
  useEffect(() => {
    if (activePartyRoom?.host?.id) {
      cacheKnownUserProfile({ ...activePartyRoom.host, isHost: true });
    }
    if (Array.isArray(activePartyRoom?.seats)) {
      activePartyRoom.seats.forEach((s) => {
        if (s?.user?.id) cacheKnownUserProfile(s.user);
      });
    }
    wsPartyViewers.forEach((v) => {
      if (v?.id) cacheKnownUserProfile(v);
    });
    realUsers.forEach((u) => {
      if (u?.id && isValidAvatarUrl(u.avatar)) {
        knownAvatarByUserIdRef.current.set(u.id, String(u.avatar).trim());
      }
    });
  }, [activePartyRoom?.host, activePartyRoom?.seats, wsPartyViewers, realUsers, cacheKnownUserProfile]);

  const enqueueVipEntry = useCallback(
    (incoming: VipEntryEvent, options?: { bypassCooldown?: boolean; joinSessionId?: string }) => {
      if (Number(incoming.vipTier || 0) < VIP_ENTRY_MIN_TIER) return;
      if (!options?.bypassCooldown) {
        const dedupeKey = options?.joinSessionId
          ? `js:${options.joinSessionId}`
          : `uid:${incoming.roomId}:${incoming.userId}`;
        if (seenJoinSessionIdsRef.current.has(dedupeKey)) {
          return;
        }
        seenJoinSessionIdsRef.current.add(dedupeKey);
        if (seenJoinSessionIdsRef.current.size > 1000) {
          const oldest = seenJoinSessionIdsRef.current.values().next().value;
          if (oldest) seenJoinSessionIdsRef.current.delete(oldest);
        }
      }

      setActiveVipEntry((current) => {
        if (!current) return incoming;
        if (current.userId === incoming.userId && !options?.bypassCooldown) {
          return current;
        }
        const alreadyQueued =
          !options?.bypassCooldown &&
          vipEntryQueueRef.current.some((item) => item.userId === incoming.userId);
        if (alreadyQueued) return current;

        const nextQueue = [...vipEntryQueueRef.current, incoming].sort(
          (a, b) => b.vipTier - a.vipTier || a.timestamp - b.timestamp
        );
        vipEntryQueueRef.current = nextQueue.slice(0, 10);
        return current;
      });
    },
    []
  );

  const handleVipEntryComplete = useCallback((completedId: string) => {
    setActiveVipEntry((current) => {
      if (current && current.id !== completedId) return current;
      return vipEntryQueueRef.current.shift() || null;
    });
  }, []);

  const enqueuePartyGiftAnimation = useCallback((incoming: ActiveGiftEvent) => {
    // Proactively pre-download into local Blob cache so queued gifts play with 0ms buffering on their turn
    void downloadGiftToLocalCache(incoming.gift);

    setActivePartyGiftAnimations((current) => {
      if (current.some((item) => item.id === incoming.id)) return current;
      const maxConcurrent = getMaxConcurrentPartyGifts();
      if (current.length < maxConcurrent) {
        const now = Date.now();
        partyGiftStartedAtRef.current.set(incoming.id, now);
        partyGiftHeartbeatsRef.current.set(incoming.id, now);
        return [...current, incoming];
      }
      if (!partyGiftQueueRef.current.some((item) => item.id === incoming.id)) {
        partyGiftQueueRef.current = [...partyGiftQueueRef.current, incoming].slice(0, 200);
      }
      return current;
    });
  }, [getMaxConcurrentPartyGifts]);

  const handlePartyGiftOverlayComplete = useCallback((completedEventId?: string) => {
    setActivePartyGiftAnimations((current) => {
      const targetId = completedEventId || current[0]?.id;
      if (!targetId) return current;
      partyGiftStartedAtRef.current.delete(targetId);
      partyGiftHeartbeatsRef.current.delete(targetId);
      partyGiftDurationMapRef.current.delete(targetId);
      const remaining = current.filter((item) => item.id !== targetId);
      const maxConcurrent = getMaxConcurrentPartyGifts();
      while (remaining.length < maxConcurrent && partyGiftQueueRef.current.length > 0) {
        const nextQueued = partyGiftQueueRef.current.shift();
        if (nextQueued && !remaining.some((item) => item.id === nextQueued.id)) {
          const now = Date.now();
          partyGiftStartedAtRef.current.set(nextQueued.id, now);
          partyGiftHeartbeatsRef.current.set(nextQueued.id, now);
          remaining.push(nextQueued);
        }
      }
      // Pre-warm the next waiting gift while the newly active one plays
      const upcoming = partyGiftQueueRef.current[0];
      if (upcoming) {
        void downloadGiftToLocalCache(upcoming.gift);
      }
      return remaining;
    });
  }, [getMaxConcurrentPartyGifts]);

  const handlePartyGiftDurationDetected = useCallback((eventId: string, durationMs: number) => {
    if (Number.isFinite(durationMs) && durationMs > 0) {
      partyGiftDurationMapRef.current.set(eventId, durationMs);
    }
    partyGiftHeartbeatsRef.current.set(eventId, Date.now());
  }, []);

  const handlePartyGiftPlaybackProgress = useCallback(
    (eventId: string, _currentTimeMs: number, durationMs: number) => {
      if (Number.isFinite(durationMs) && durationMs > 0) {
        partyGiftDurationMapRef.current.set(eventId, durationMs);
      }
      partyGiftHeartbeatsRef.current.set(eventId, Date.now());
    },
    []
  );

  // Automatically hydrate & download ALL gifts into device cache as soon as a Party Room opens
  useEffect(() => {
    if (!activePartyRoom?.id) return;
    let cancelled = false;
    void hydrateGiftMediaCacheIndex().then(() => {
      if (cancelled) return;
      const list = publishedCatalogGiftsRef.current;
      if (list && list.length > 0) {
        void syncAdminGiftsCache(list);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activePartyRoom?.id, publishedCatalogGifts]);

  useEffect(() => {
    return audioFilter.subscribe(setActiveVoiceFilter);
  }, []);

  // Tight duration-aware fail-safe for the active sequential party gift (never gets stuck)
  useEffect(() => {
    if (activePartyGiftAnimations.length === 0) return;

    const pruneExpired = () => {
      const now = Date.now();
      const expiredIds: string[] = [];
      for (const item of activePartyGiftAnimations) {
        const startedAt = partyGiftStartedAtRef.current.get(item.id) || item.timestamp || now;
        const lastActiveAt = partyGiftHeartbeatsRef.current.get(item.id) || startedAt;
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
            partyGiftDurationMapRef.current.get(item.id) ||
            Number(item.gift?.advancedConfig?.durationMs || 10_000);
          const hardCeiling = Math.min(45_000, Math.max(14_000, detectedMs + 10_000));
          const inactivityLimit = 14_000;
          if (now - startedAt >= hardCeiling || now - lastActiveAt >= inactivityLimit) {
            expiredIds.push(item.id);
          }
        }
      }
      if (expiredIds.length > 0) {
        expiredIds.forEach((id) => handlePartyGiftOverlayComplete(id));
      }
    };

    const failSafePoll = setInterval(pruneExpired, 1200);
    window.addEventListener('focus', pruneExpired);
    window.addEventListener('pageshow', pruneExpired);
    document.addEventListener('visibilitychange', pruneExpired);

    return () => {
      clearInterval(failSafePoll);
      window.removeEventListener('focus', pruneExpired);
      window.removeEventListener('pageshow', pruneExpired);
      document.removeEventListener('visibilitychange', pruneExpired);
    };
  }, [activePartyGiftAnimations, handlePartyGiftOverlayComplete]);

  // Reset party gift overlay, chat, hearts, PK & givers whenever entering, switching sessions, or leaving a Party Room
  // (Ignores non-breaking sessionId hydration from '' -> 'ps_...' on slow networks so active gifts are never wiped mid-play!)
  useEffect(() => {
    const nextRoomId = activePartyRoom?.id || '';
    const nextSessionId = activePartyRoom?.sessionId || '';
    const prev = lastPartyResetKeyRef.current;
    const isSameRoomHydratingSession =
      nextRoomId !== '' &&
      prev.roomId === nextRoomId &&
      prev.sessionId === '' &&
      nextSessionId !== '';

    lastPartyResetKeyRef.current = { roomId: nextRoomId, sessionId: nextSessionId };
    if (isSameRoomHydratingSession) {
      return;
    }

    partyJoinedAtRef.current = Date.now();
    seenPartyBannerIdsRef.current.clear();
    seenPartyGiftEventIdsRef.current.clear();
    partyMessagesHydratedRef.current = false;
    partyGiftStartedAtRef.current.clear();
    partyGiftHeartbeatsRef.current.clear();
    partyGiftQueueRef.current = [];
    lastSyncedViewerCountRef.current = -1;
    setActivePartyGiftAnimations([]);
    setActiveVipEntry(null);
    vipEntryQueueRef.current = [];
    seenJoinSessionIdsRef.current.clear();
    activePresentUserIdsRef.current.clear();
    seenPresenceCommentKeysRef.current.clear();
    setSelectedGiftRecipientIds([]);
    setGiftRecipientUser(null);
    if (!nextRoomId) {
      selfEntryPlayedRoomRef.current = '';
      setWsPartyViewerCount(0);
    }
    wsViewersSeededRef.current = false;
    lastHostViewerPersistAtRef.current = 0;
    clearActiveGiftBanner();
    setChatItems([]);
    setPartyGivers([]);
    setShowHostAnalyticsCard(false);
    setSessionPeakViewers(0);
    setSessionAnalyticsSamples([]);
    sessionMetricsRef.current = { viewers: 0, peakViewers: 0, giftCoins: 0, hearts: 0 };
    lastSampleRecordedAtRef.current = 0;
    setTotalHeartCount(0);
    setHearts([]);
    setIsRoomPKActive(false);
    setShowRoomPKVictoryModal(false);
    setShowRoomPKInviteModal(false);
    setShowRoomPKIncomingModal(false);
    setActivePKChallenger(null);
    setRoomPKTimeLeft(300);
    setLeftRoomPKScore(0);
    setRightRoomPKScore(0);
    audioManager.stopAll();
    return () => {
      if (!activePartyRoom?.id) {
        setActivePartyGiftAnimations([]);
        clearActiveGiftBanner();
        audioManager.stopAll();
      }
    };
  }, [activePartyRoom?.id, activePartyRoom?.sessionId, clearActiveGiftBanner]);

  // Consume external party gift banners ONLY if strictly scoped to this activePartyRoom.id
  useEffect(() => {
    if (!activeGiftBanner) return;
    const now = Date.now();
    const isCurrentRoomBanner =
      activeGiftBanner.context === 'party' &&
      Boolean(activePartyRoom?.id) &&
      activeGiftBanner.roomId === activePartyRoom?.id &&
      activeGiftBanner.createdAtMs >= partyJoinedAtRef.current - 500 &&
      now - activeGiftBanner.createdAtMs < 3500 &&
      !seenPartyBannerIdsRef.current.has(activeGiftBanner.id);

    if (isCurrentRoomBanner && activePartyRoom?.id) {
      seenPartyBannerIdsRef.current.add(activeGiftBanner.id);
      enqueuePartyGiftAnimation({
        id: `party_ext_gift_${activeGiftBanner.id}`,
        gift: activeGiftBanner.gift,
        senderName: activeGiftBanner.sender,
        senderAvatar: activeGiftBanner.senderAvatar,
        senderVipTier: activeGiftBanner.senderVipTier || 1,
        recipientName: activeGiftBanner.recipient,
        comboCount: 1,
        quantity: activeGiftBanner.quantity || 1,
        timestamp: activeGiftBanner.createdAtMs,
        roomId: activePartyRoom.id,
      });
    }
    clearActiveGiftBanner();
  }, [activeGiftBanner, activePartyRoom?.id, clearActiveGiftBanner]);

  // Full Real-User Ranking Directory (Zero Mock Data): merges realUsers, Firestore leaderboard,
  // active party rooms, gift transactions, and live session givers.
  const { topOverallRankings, dailyTopGivers, topPartyHosts } = useMemo(() => {
    const userById = new Map<string, User>();
    const addCandidateUser = (u: User | null | undefined) => {
      if (!u || !u.id || u.id.startsWith('lb_member_')) return;
      const existing = userById.get(u.id);
      if (!existing) {
        userById.set(u.id, u);
      } else {
        userById.set(u.id, {
          ...existing,
          ...u,
          level: Math.max(existing.level || 0, u.level || 0),
          vipTier: Math.max(existing.vipTier || 0, u.vipTier || 0),
          diamonds: Math.max(existing.diamonds || 0, u.diamonds || 0),
          totalCoinsSpent: Math.max(existing.totalCoinsSpent || 0, u.totalCoinsSpent || 0),
          avatar: u.avatar || existing.avatar,
        });
      }
    };

    addCandidateUser(currentUser);
    (realUsers || []).forEach(addCandidateUser);
    (partyRooms || []).forEach((room) => {
      addCandidateUser(room.host);
      (room.seats || []).forEach((seat) => addCandidateUser(seat.user));
    });
    if (activePartyRoom) {
      addCandidateUser(activePartyRoom.host);
      (activePartyRoom.seats || []).forEach((seat) => addCandidateUser(seat.user));
    }
    partyGivers.forEach((g) => addCandidateUser(g.user));

    const lbById = new Map<
      string,
      {
        receivedCoins: number;
        sentCoins: number;
        giftsCount: number;
        sentGiftsCount: number;
      }
    >();

    const mergeLb = (
      uid: string,
      rec: { received?: number; sent?: number; gifts?: number; sentGifts?: number },
      fallbackUser?: Partial<User>
    ) => {
      if (!uid || uid.startsWith('lb_member_')) return;
      if (!userById.has(uid) && fallbackUser?.displayName) {
        addCandidateUser({
          id: uid,
          uniqueId: fallbackUser.uniqueId || `AM_${uid.slice(0, 6).toUpperCase()}`,
          username: fallbackUser.username || 'alpha',
          displayName: fallbackUser.displayName,
          avatar: fallbackUser.avatar || '',
          bio: '',
          followersCount: 0,
          followingCount: 0,
          likesCount: 0,
          level: Number(fallbackUser.level || 0),
          xp: 0,
          nextLevelXp: 100,
          vipTier: Number(fallbackUser.vipTier || 0),
          coins: 0,
          diamonds: Number(fallbackUser.diamonds || 0),
          isVerified: false,
        });
      }
      const prev = lbById.get(uid) || { receivedCoins: 0, sentCoins: 0, giftsCount: 0, sentGiftsCount: 0 };
      lbById.set(uid, {
        receivedCoins: Math.max(prev.receivedCoins, Number(rec.received || 0)),
        sentCoins: Math.max(prev.sentCoins, Number(rec.sent || 0)),
        giftsCount: Math.max(prev.giftsCount, Number(rec.gifts || 0)),
        sentGiftsCount: Math.max(prev.sentGiftsCount, Number(rec.sentGifts || 0)),
      });
    };

    (firestoreLeaderboardEntries || []).forEach((e) => {
      if (Number(e.updatedAtMs || 0) > 0 && Number(e.updatedAtMs || 0) < LEADERBOARD_RESET_EPOCH_MS) {
        return;
      }
      mergeLb(
        e.uid,
        {
          received: e.receivedGiftCoins || e.receivedDiamonds || 0,
          sent: e.sentGiftCoins || 0,
          gifts: e.giftsCount || 0,
          sentGifts: e.sentGiftsCount || 0,
        },
        {
          uniqueId: e.uniqueId,
          username: e.username,
          displayName: e.displayName,
          avatar: e.avatar,
          level: e.level,
          vipTier: e.vipTier,
          diamonds: e.receivedDiamonds,
        }
      );
    });

    Object.values(localLeaderboardOverrides || {}).forEach((e) => {
      if (Number(e.updatedAtMs || 0) > 0 && Number(e.updatedAtMs || 0) < LEADERBOARD_RESET_EPOCH_MS) {
        return;
      }
      mergeLb(
        e.uid,
        {
          received: e.receivedGiftCoins || e.receivedDiamonds || 0,
          sent: e.sentGiftCoins || 0,
          gifts: e.giftsCount || 0,
          sentGifts: e.sentGiftsCount || 0,
        },
        {
          uniqueId: e.uniqueId,
          username: e.username,
          displayName: e.displayName,
          avatar: e.avatar,
          level: e.level,
          vipTier: e.vipTier,
          diamonds: e.receivedDiamonds,
        }
      );
    });

    // Include ONLY post-reset giftTransactions so historical pre-reset gifts stay at 0
    const txSentMap = new Map<string, { coins: number; count: number }>();
    const txReceivedMap = new Map<string, { coins: number; count: number }>();
    (giftTransactions || []).forEach((tx) => {
      const txMs = Number(tx.createdAtMs || 0);
      if (txMs < LEADERBOARD_RESET_EPOCH_MS) return;
      const coinsAmt = Number(tx.totalCoins || 0);
      if (coinsAmt <= 0) return;
      if (tx.senderId) {
        const prev = txSentMap.get(tx.senderId) || { coins: 0, count: 0 };
        txSentMap.set(tx.senderId, { coins: prev.coins + coinsAmt, count: prev.count + (tx.quantity || 1) });
      }
      if (tx.recipientId) {
        const prev = txReceivedMap.get(tx.recipientId) || { coins: 0, count: 0 };
        txReceivedMap.set(tx.recipientId, {
          coins: prev.coins + coinsAmt,
          count: prev.count + (tx.quantity || 1),
        });
      }
    });

    const sessionGiverMap = new Map<string, PartyLeaderboardEntry>();
    partyGivers.forEach((g) => sessionGiverMap.set(g.user.id, g));

    const hostRoomMap = new Map<string, { roomTitle: string; roomId: string; roomCoins: number }>();
    (partyRooms || []).forEach((room) => {
      if (!room.host?.id) return;
      const prev = hostRoomMap.get(room.host.id);
      const updatedMs = Number((room as any).updatedAtMs || Date.parse(String((room as any).updatedAt || '')) || 0);
      const roomCoins = updatedMs >= LEADERBOARD_RESET_EPOCH_MS ? Number(room.totalGiftCoins || 0) : 0;
      if (!prev || roomCoins >= prev.roomCoins) {
        hostRoomMap.set(room.host.id, {
          roomTitle: room.title || 'Live Party Room',
          roomId: room.id,
          roomCoins,
        });
      }
    });
    if (activePartyRoom?.host?.id) {
      const activeUpdatedMs = Number(
        (activePartyRoom as any).updatedAtMs || Date.parse(String((activePartyRoom as any).updatedAt || '')) || 0
      );
      const activeRoomCoins =
        activeUpdatedMs >= LEADERBOARD_RESET_EPOCH_MS ? Number(activePartyRoom.totalGiftCoins || 0) : 0;
      hostRoomMap.set(activePartyRoom.host.id, {
        roomTitle: activePartyRoom.title || 'Live Party Room',
        roomId: activePartyRoom.id,
        roomCoins: Math.max(
          activeRoomCoins,
          hostRoomMap.get(activePartyRoom.host.id)?.roomCoins || 0
        ),
      });
    }

    const allUsers = Array.from(userById.values());

    // 1. Top Ranking — real users with post-reset gifting activity ONLY (starts cleanly at 0)
    const overall: PartyLeaderboardEntry[] = allUsers
      .map((u) => {
        const lb = lbById.get(u.id);
        const sess = sessionGiverMap.get(u.id);
        const txS = txSentMap.get(u.id);
        const txR = txReceivedMap.get(u.id);
        const roomMeta = hostRoomMap.get(u.id);
        const received = Math.max(
          lb?.receivedCoins || 0,
          txR?.coins || 0,
          roomMeta?.roomCoins || 0
        );
        const gifted = Math.max(
          lb?.sentCoins || 0,
          sess?.totalCoins || 0,
          txS?.coins || 0
        );
        const totalScore = received + gifted;
        return {
          user: u,
          totalCoins: totalScore,
          giftCount: Math.max(sess?.giftCount || 0, lb?.sentGiftsCount || 0, txS?.count || 0),
          roomTitle: roomMeta?.roomTitle,
          roomId: roomMeta?.roomId,
          badge: roomMeta
            ? `🎙️ Live Host • ${roomMeta.roomTitle}`
            : `Lv.${u.level || 0} • @${u.username || 'alpha'}`,
        };
      })
      .filter((entry) => entry.totalCoins > 0)
      .sort(
        (a, b) =>
          b.totalCoins - a.totalCoins ||
          (b.user.level || 0) - (a.user.level || 0) ||
          (b.user.followersCount || 0) - (a.user.followersCount || 0)
      );

    // 2. Host Ranking — real hosts with post-reset received gifts ONLY (starts cleanly at 0)
    const hosts: PartyLeaderboardEntry[] = allUsers
      .map((u) => {
        const lb = lbById.get(u.id);
        const txR = txReceivedMap.get(u.id);
        const roomMeta = hostRoomMap.get(u.id);
        const earned = Math.max(
          roomMeta?.roomCoins || 0,
          lb?.receivedCoins || 0,
          txR?.coins || 0
        );
        return {
          user: u,
          totalCoins: earned,
          roomTitle: roomMeta?.roomTitle || `Lv.${u.level || 0} Host`,
          roomId: roomMeta?.roomId,
          badge: roomMeta
            ? `🔴 LIVE • ${roomMeta.roomTitle}`
            : `${earned.toLocaleString()} Host Earnings`,
          _isLiveHost: Boolean(roomMeta),
        };
      })
      .filter((entry) => entry.totalCoins > 0)
      .sort(
        (a, b) =>
          b.totalCoins - a.totalCoins ||
          Number(b._isLiveHost) - Number(a._isLiveHost) ||
          (b.user.level || 0) - (a.user.level || 0)
      )
      .map(({ _isLiveHost: _ignored, ...entry }) => entry);

    // 3. Gifter Ranking — real gifters with post-reset sent gifts ONLY (starts cleanly at 0)
    const gifters: PartyLeaderboardEntry[] = allUsers
      .map((u) => {
        const lb = lbById.get(u.id);
        const sess = sessionGiverMap.get(u.id);
        const txS = txSentMap.get(u.id);
        const gifted = Math.max(
          sess?.totalCoins || 0,
          lb?.sentCoins || 0,
          txS?.coins || 0
        );
        const giftCount = Math.max(sess?.giftCount || 0, lb?.sentGiftsCount || 0, txS?.count || 0);
        return {
          user: u,
          totalCoins: gifted,
          giftCount,
          badge:
            sess && sess.totalCoins > 0
              ? `Room Gifter • ${sess.totalCoins.toLocaleString()} coins`
              : `${giftCount} gifts sent`,
        };
      })
      .filter((entry) => entry.totalCoins > 0)
      .sort(
        (a, b) =>
          b.totalCoins - a.totalCoins ||
          (b.giftCount || 0) - (a.giftCount || 0) ||
          (b.user.level || 0) - (a.user.level || 0)
      );

    return {
      topOverallRankings: overall,
      dailyTopGivers: gifters,
      topPartyHosts: hosts,
    };
  }, [
    currentUser,
    realUsers,
    partyRooms,
    activePartyRoom,
    partyGivers,
    firestoreLeaderboardEntries,
    localLeaderboardOverrides,
    giftTransactions,
  ]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [chatFilter, setChatFilter] = useState<'all' | 'chat'>('all');
  const [chatCollapsed, setChatCollapsed] = useState<boolean>(false);

  // Room vs Room PK Battle States
  const [isRoomPKActive, setIsRoomPKActive] = useState<boolean>(false);
  const [showRoomPKInviteModal, setShowRoomPKInviteModal] = useState<boolean>(false);
  const [showRoomPKIncomingModal, setShowRoomPKIncomingModal] = useState<boolean>(false);
  const [showRoomPKVictoryModal, setShowRoomPKVictoryModal] = useState<boolean>(false);
  const [activePKChallenger, setActivePKChallenger] = useState<OpponentRoomCandidate | null>(null);
  const [roomPKTimeLeft, setRoomPKTimeLeft] = useState<number>(300); // 5 mins (300 secs)
  const [leftRoomPKScore, setLeftRoomPKScore] = useState<number>(0);
  const [rightRoomPKScore, setRightRoomPKScore] = useState<number>(0);

  // Moderation & Audience state (Moderator limit: 10)
  const [moderatorIds, setModeratorIds] = useState<string[]>(
    activePartyRoom?.moderatorIds || []
  );
  const [kickedUserIds, setKickedUserIds] = useState<string[]>(
    activePartyRoom?.kickedUserIds || []
  );
  const [blockedUserIds, setBlockedUserIds] = useState<string[]>(
    activePartyRoom?.blockedUserIds || []
  );
  const [selectedUserForActionSheet, setSelectedUserForActionSheet] = useState<User | null>(null);
  const [selectedUserSeatIndex, setSelectedUserSeatIndex] = useState<number | null>(null);
  const [showUserActionSheet, setShowUserActionSheet] = useState(false);
  const [showViewersModal, setShowViewersModal] = useState(false);

  // Floating hearts & live audience
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [totalHeartCount, setTotalHeartCount] = useState(0);
  const [activeViewers, setActiveViewers] = useState(activePartyRoom?.activeViewers || 0);
  const [speakingGuestIndex, setSpeakingGuestIndex] = useState<number>(0);

  // Discovery / Hub state (when not in a room)
  const [activeCategory, setActiveCategory] = useState<'All' | 'Trending' | 'Global' | 'Pakistan' | 'UAE' | 'Saudi Arabia'>('Trending');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newRoomTitle, setNewRoomTitle] = useState('Chill & Acoustic Lounge 💜');
  const [newRoomCover, setNewRoomCover] = useState<string>('');
  const [isUploadingRoomCover, setIsUploadingRoomCover] = useState(false);
  const roomCoverInputRef = useRef<HTMLInputElement>(null);
  const [createRoomLevel, setCreateRoomLevel] = useState<1 | 2 | 3 | 4>(
    currentUser.level >= 25 ? 4 : currentUser.level >= 20 ? 3 : currentUser.level >= 10 ? 2 : 1
  );
  const [createCategory, setCreateCategory] = useState<'Music' | 'Chat' | 'Singing' | 'Gaming' | 'Dating'>('Music');
  const [createRoomError, setCreateRoomError] = useState<string | null>(null);
  const [isLaunchingRoom, setIsLaunchingRoom] = useState<boolean>(false);
  const [isSigningInToHost, setIsSigningInToHost] = useState<boolean>(false);
  const lastVoiceModeRef = useRef<{ key: string; canSpeak: boolean; muted: boolean } | null>(null);

  // Keep partyLevel synchronized with activePartyRoom and auto-reset launch modal when room opens
  useEffect(() => {
    if (activePartyRoom?.level) {
      setPartyLevel(activePartyRoom.level as 1 | 2 | 3 | 4);
    }
    if (activePartyRoom?.id) {
      setIsLaunchingRoom(false);
      setShowCreateModal(false);
      setCreateRoomError(null);
    }
  }, [activePartyRoom?.id, activePartyRoom?.level]);

  // Room vs Room PK 5-minute countdown timer & live battle scoring
  useEffect(() => {
    if (!isRoomPKActive) return;

    const timer = setInterval(() => {
      setRoomPKTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsRoomPKActive(false);
          setShowRoomPKVictoryModal(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [isRoomPKActive]);

  const commentsEndRef = useRef<HTMLDivElement>(null);
  const lastTapRef = useRef<number>(0);
  const lastHeartSentAtRef = useRef<number>(0);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleOpenRoomPK = () => {
    if (!canModerate) {
      showToast('Only Host & Moderators can start Room PK 🔒');
      return;
    }
    if (partyLevel >= 3) {
      showToast('Room PK is only allowed in 4-Seat and 8-Seat rooms! (12/16-Seat not supported) ⚠️');
      return;
    }
    if (isRoomPKActive) {
      showToast('Room PK is already in progress! ⚔️');
      return;
    }
    setShowRoomPKInviteModal(true);
  };

  const effectiveUserId = auth.currentUser?.uid || currentUser.id;
  const isHost = activePartyRoom ? activePartyRoom.host.id === effectiveUserId : false;
  const isOwnerAway = Boolean(
    activePartyRoom && (activePartyRoom.isHostPresent === false || activePartyRoom.ownerAway === true)
  );
  const actingHostId = isOwnerAway ? activePartyRoom?.actingHostId || null : null;
  const actingHostName = isOwnerAway
    ? activePartyRoom?.actingHostName ||
      (actingHostId ? resolveSeatDisplayName({ id: actingHostId }, 'Acting Host') : null)
    : null;
  const isActingHost = Boolean(isOwnerAway && actingHostId && actingHostId === effectiveUserId);
  const hasRoomManagementPower = isHost || isActingHost;
  const isModerator = moderatorIds.includes(effectiveUserId);
  const canModerate = isHost || isActingHost || isModerator;
  const canModerateRef = useRef<boolean>(canModerate);
  canModerateRef.current = canModerate;
  const isFollowingHost = Boolean(
    activePartyRoom?.host?.id && followingUserIds.includes(activePartyRoom.host.id)
  );
  const isHostFollowingMe = Boolean(
    activePartyRoom?.host?.id && followerUserIds.includes(activePartyRoom.host.id)
  );
  const canUseSpeakerMic = isHost || userSeatIndex !== null;
  const hostLevel = activePartyRoom?.host.level ?? currentUser.level;

  useEffect(() => {
    setLiveRoomTitleOverride(null);
  }, [activePartyRoom?.id, activePartyRoom?.title]);

  // Reset monotonic background guard when entering a different room
  useEffect(() => {
    lastBgSignalAtRef.current = 0;
  }, [activePartyRoom?.id]);

  // Hydrate room-wide synced Seat Theme, Background Theme, and Music state from Firestore/WS
  // so viewers & guests always see the Host/Moderator's live selections without stale rollbacks.
  useEffect(() => {
    if (!activePartyRoom?.id) return;
    if (isValidPartySeatTheme(activePartyRoom.seatTheme)) {
      setSeatTheme(activePartyRoom.seatTheme);
    } else {
      setSeatTheme('royal_gold_diya');
    }
    const incomingBgTs = Number(activePartyRoom.backgroundUpdatedAtMs || 0);
    const isStaleBgSnapshot =
      lastBgSignalAtRef.current > 0 &&
      ((incomingBgTs > 0 && incomingBgTs < lastBgSignalAtRef.current) ||
        (incomingBgTs === 0 && Date.now() - lastBgSignalAtRef.current < 15_000));
    if (!isStaleBgSnapshot && !isUploadingCustomBg) {
      if (isValidPartyBackgroundTheme(activePartyRoom.backgroundTheme)) {
        setRoomBackground(activePartyRoom.backgroundTheme);
      } else {
        setRoomBackground(DEFAULT_PARTY_BACKGROUND_THEME);
      }
      const syncedBg = typeof activePartyRoom.customBackgroundUrl === 'string'
        ? activePartyRoom.customBackgroundUrl.trim()
        : '';
      if (
        syncedBg &&
        (syncedBg.startsWith('https://') ||
          syncedBg.startsWith('http://') ||
          syncedBg.startsWith('/uploads/party-backgrounds/'))
      ) {
        setCustomPartyBg(resolvePartyMediaUrl(syncedBg));
      } else {
        setCustomPartyBg(null);
      }
    }
    const incomingTrack =
      activePartyRoom.musicTrack && activePartyRoom.musicTrack.id
        ? activePartyRoom.musicTrack
        : null;
    const incomingStartedAt = Number(activePartyRoom.musicStartedAtMs || 0);
    // Avoid older Firestore snapshot briefly reverting a fresher <150ms WebSocket music signal
    // AND preserve device-local blob: streamUrl when DJ is playing an imported gallery track
    if (incomingStartedAt >= lastMusicSignalAtRef.current - 1500 || !incomingStartedAt) {
      setActiveMusicTrack((prev) => {
        if (!incomingTrack) return null;
        if (incomingTrack.source === 'local') {
          const cachedBlobUrl =
            localMusicBlobUrlsRef.current.get(incomingTrack.id) ||
            (prev && prev.id === incomingTrack.id ? prev.streamUrl : '');
          if (cachedBlobUrl) {
            return { ...incomingTrack, streamUrl: cachedBlobUrl };
          }
        }
        return incomingTrack;
      });
      setIsMusicPlaying(Boolean(activePartyRoom.isMusicPlaying && incomingTrack));
      setMusicStartedAtMs(incomingStartedAt);
      setMusicPositionSec(Math.max(0, Number(activePartyRoom.musicPositionSec) || 0));
      setMusicQueue(Array.isArray(activePartyRoom.musicQueue) ? activePartyRoom.musicQueue.slice(0, 15) : []);
      setMusicLoop(Boolean(activePartyRoom.musicLoop));
      setMusicUpdatedBy(String(activePartyRoom.musicUpdatedBy || ''));
    }
  }, [
    activePartyRoom?.id,
    activePartyRoom?.seatTheme,
    activePartyRoom?.backgroundTheme,
    activePartyRoom?.customBackgroundUrl,
    activePartyRoom?.backgroundUpdatedAtMs,
    isUploadingCustomBg,
    activePartyRoom?.isMusicPlaying,
    activePartyRoom?.musicTrack,
    activePartyRoom?.musicStartedAtMs,
    activePartyRoom?.musicPositionSec,
    activePartyRoom?.musicQueue,
    activePartyRoom?.musicLoop,
    activePartyRoom?.musicUpdatedBy,
  ]);

  // Keep synchronized voice-safe background music engine aligned for Host, Seated Guests, and Viewers
  useEffect(() => {
    if (!activePartyRoom?.id) {
      partyMusicPlayer.stopAll();
      setSongRequests([]);
      lastMusicSignalAtRef.current = 0;
      return;
    }
    partyMusicPlayer.syncToRoomState({
      roomId: activePartyRoom.id,
      isPlaying: Boolean(isMusicPlaying && activeMusicTrack),
      track: activeMusicTrack,
      startedAtMs: musicStartedAtMs,
      positionSec: musicPositionSec,
      loop: musicLoop,
      speakerOn: isSpeakerOn,
    });
  }, [
    activePartyRoom?.id,
    isMusicPlaying,
    activeMusicTrack,
    musicStartedAtMs,
    musicPositionSec,
    musicLoop,
    isSpeakerOn,
  ]);

  // Stop background music cleanly if PartyRoomsScreen unmounts & subscribe to autoplay lock status
  useEffect(() => {
    const unsub = partyMusicPlayer.subscribe((snap) => {
      setMusicAutoplayBlocked(Boolean(snap.isAutoplayBlocked));
    });
    return () => {
      unsub();
      partyMusicPlayer.stopAll();
    };
  }, []);

  // Smart Auto Voice-Ducking: gently softens background music whenever Host or any Guest is speaking
  useEffect(() => {
    if (!activePartyRoom?.id) return;
    const anyRemotePresenceSpeaking = activeVoiceParticipants.some((p) => p.isSpeaking && !p.isMuted);
    const isAnyParticipantSpeaking = Boolean(
      isHostSpeaking ||
        isSelfSpeaking ||
        remoteSpeakingPeerIds.size > 0 ||
        anyRemotePresenceSpeaking
    );
    partyMusicPlayer.setVoiceDuckingActive(isAnyParticipantSpeaking);
  }, [
    activePartyRoom?.id,
    isHostSpeaking,
    isSelfSpeaking,
    remoteSpeakingPeerIds,
    activeVoiceParticipants,
  ]);

  // Immediately close privileged modals if user is demoted or steps off a seat
  // (Music Hub remains accessible to everyone for personal music volume, search preview, and song requests)
  useEffect(() => {
    if (!canModerate) {
      setShowBackgroundModal(false);
      setShowMoreModal(false);
      setShowHostAnalyticsCard(false);
    }
  }, [canModerate]);

  useEffect(() => {
    if (!canUseSpeakerMic) {
      setShowVoiceFilterModal(false);
    }
  }, [canUseSpeakerMic]);

  const handleSelectSeatTheme = useCallback(
    (nextTheme: PartySeatThemeId) => {
      if (!canModerate || !activePartyRoom?.id) {
        showToast('Only Host & Moderators can change seat themes 🔒');
        return;
      }
      setSeatTheme(nextTheme);
      try {
        window.localStorage.setItem('alphamate_party_seat_theme', nextTheme);
      } catch {
        // Ignore storage access failures
      }
      updatePartyRoomFields(activePartyRoom.id, { seatTheme: nextTheme }).catch(() => {});
      const meta = PARTY_SEAT_THEMES.find((t) => t.id === nextTheme);
      if (meta) {
        showToast(`Seat Theme: ${meta.name} ⭐`);
      }
    },
    [canModerate, activePartyRoom?.id]
  );

  const handleSelectBackgroundTheme = useCallback(
    (bgId: PartyBackgroundTheme, bgName: string) => {
      if (!canModerate || !activePartyRoom?.id) {
        showToast('Only Host & Moderators can change room themes 🔒');
        return;
      }
      customBgUploadSeqRef.current += 1;
      pendingCustomBgUploadRef.current = null;
      setIsUploadingCustomBg(false);
      const nowMs = Date.now();
      lastBgSignalAtRef.current = nowMs;
      setRoomBackground(bgId);
      setCustomPartyBg(null);
      try {
        window.localStorage.setItem('alphamate_party_bg_theme', bgId);
        window.localStorage.removeItem('alphamate_custom_party_bg');
      } catch {
        // Ignore storage errors
      }
      updateActivePartyRoomBackground(activePartyRoom.id, {
        backgroundTheme: bgId,
        customBackgroundUrl: '',
        backgroundUpdatedAtMs: nowMs,
      });
      updatePartyRoomFields(activePartyRoom.id, {
        backgroundTheme: bgId,
        customBackgroundUrl: '',
        backgroundUpdatedAtMs: nowMs,
      }).catch(() => {});
      realtimeSocket.sendRoomSignal('party', activePartyRoom.id, {
        type: 'party_background_sync',
        customBackgroundUrl: '',
        backgroundTheme: bgId,
        updatedAtMs: nowMs,
      });
      realtimeSocket.announcePartyRoom({
        id: activePartyRoom.id,
        ...(activePartyRoom.sessionId ? { sessionId: activePartyRoom.sessionId } : {}),
        backgroundTheme: bgId,
        customBackgroundUrl: '',
        backgroundUpdatedAtMs: nowMs,
        lastSeenAtMs: nowMs,
      });
      if (activePartyRoom.host?.id === (auth.currentUser?.uid || currentUser.id)) {
        saveHostPartySettingsToFirestore(activePartyRoom.host.id, {
          backgroundTheme: bgId,
          customBackgroundUrl: '',
        }).catch(() => {});
      }
      showToast(`Background applied for everyone: ${bgName}`);
      setShowBackgroundModal(false);
    },
    [canModerate, activePartyRoom?.id, activePartyRoom?.sessionId, activePartyRoom?.host?.id, currentUser.id, updateActivePartyRoomBackground]
  );

  const localMusicBlobUrlsRef = useRef<Map<string, string>>(new Map());
  const musicHistoryRef = useRef<PartyMusicTrack[]>([]);

  const broadcastRoomMusicState = useCallback(
    (next: {
      isPlaying: boolean;
      track: PartyMusicTrack | null;
      startedAtMs: number;
      positionSec: number;
      queue: PartyMusicTrack[];
      loop: boolean;
      updatedBy?: string;
    }) => {
      if (!activePartyRoom?.id) return;
      if (next.track?.source === 'local' && next.track.streamUrl?.startsWith('blob:')) {
        localMusicBlobUrlsRef.current.set(next.track.id, next.track.streamUrl);
      }
      const cleanTrack = sanitizePartyMusicTrackForFirestore(next.track);
      const localPlayableTrack: PartyMusicTrack | null =
        cleanTrack && next.track?.source === 'local'
          ? {
              ...cleanTrack,
              streamUrl:
                next.track.streamUrl ||
                localMusicBlobUrlsRef.current.get(cleanTrack.id) ||
                '',
            }
          : cleanTrack;
      const cleanQueue = next.queue
        .slice(0, 15)
        .map((t) => {
          if (t.source === 'local' && t.streamUrl?.startsWith('blob:')) {
            localMusicBlobUrlsRef.current.set(t.id, t.streamUrl);
          }
          return sanitizePartyMusicTrackForFirestore(t);
        })
        .filter((t): t is PartyMusicTrack => Boolean(t));
      const djName = (next.updatedBy || currentUser.displayName || 'Host').slice(0, 64);

      lastMusicSignalAtRef.current = Date.now();
      setActiveMusicTrack(localPlayableTrack);
      setIsMusicPlaying(Boolean(next.isPlaying && localPlayableTrack));
      setMusicStartedAtMs(next.startedAtMs);
      setMusicPositionSec(next.positionSec);
      setMusicQueue(cleanQueue);
      setMusicLoop(next.loop);
      setMusicUpdatedBy(djName);

      // 1. Instant <150ms WebSocket room broadcast to all currently connected listeners
      realtimeSocket.sendRoomSignal('party', activePartyRoom.id, {
        type: 'party_music_sync',
        isPlaying: Boolean(next.isPlaying && cleanTrack),
        track: cleanTrack,
        startedAtMs: next.startedAtMs,
        positionSec: next.positionSec,
        queue: cleanQueue,
        loop: next.loop,
        updatedBy: djName,
        sentAtMs: Date.now(),
      });

      // 2. Durable Firestore sync so late joiners and reconnecting viewers hear the exact same beat
      updatePartyRoomFields(activePartyRoom.id, {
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
    [activePartyRoom?.id, currentUser.displayName]
  );

  const handlePlayTrackForRoom = useCallback(
    async (track: PartyMusicTrack) => {
      if (!canModerate || !activePartyRoom?.id) {
        showToast('Only Host & Moderators can play room music directly — tap Request! 🎵');
        return;
      }
      if (activeMusicTrack && activeMusicTrack.id !== track.id) {
        musicHistoryRef.current = [...musicHistoryRef.current.slice(-19), activeMusicTrack];
      }
      partyMusicPlayer.unlock();
      let playableTrack = track;
      if (
        track.source === 'local' &&
        (!track.streamUrl || track.streamUrl.startsWith('blob:'))
      ) {
        showToast(`⏳ Sharing "${track.title}" to room viewers…`);
        playableTrack = await uploadLocalPartyMusicTrack(track);
      }
      const now = Date.now();
      broadcastRoomMusicState({
        isPlaying: true,
        track: playableTrack,
        startedAtMs: now,
        positionSec: 0,
        queue: musicQueue,
        loop: musicLoop,
        updatedBy: playableTrack.requestedBy
          ? `${currentUser.displayName} (for ${playableTrack.requestedBy})`
          : currentUser.displayName,
      });
      showToast(`🎶 Playing for everyone: ${playableTrack.title}`);
    },
    [
      canModerate,
      activePartyRoom?.id,
      activeMusicTrack,
      broadcastRoomMusicState,
      musicQueue,
      musicLoop,
      currentUser.displayName,
    ]
  );

  const handleToggleRoomMusic = useCallback(() => {
    if (!canModerate || !activePartyRoom?.id) {
      setShowMusicModal(true);
      return;
    }
    if (!activeMusicTrack) {
      setShowMusicModal(true);
      return;
    }
    partyMusicPlayer.unlock();
    const nextPlaying = !isMusicPlaying;
    const currentPos = nextPlaying
      ? musicPositionSec
      : Math.max(0, partyMusicPlayer.getCurrentPositionSec());
    broadcastRoomMusicState({
      isPlaying: nextPlaying,
      track: activeMusicTrack,
      startedAtMs: Date.now(),
      positionSec: currentPos,
      queue: musicQueue,
      loop: musicLoop,
      updatedBy: currentUser.displayName,
    });
  }, [
    canModerate,
    activePartyRoom?.id,
    activeMusicTrack,
    isMusicPlaying,
    musicPositionSec,
    musicQueue,
    musicLoop,
    currentUser.displayName,
    broadcastRoomMusicState,
  ]);

  const handleStopRoomMusic = useCallback(() => {
    if (!canModerate || !activePartyRoom?.id) return;
    broadcastRoomMusicState({
      isPlaying: false,
      track: null,
      startedAtMs: Date.now(),
      positionSec: 0,
      queue: musicQueue,
      loop: musicLoop,
      updatedBy: currentUser.displayName,
    });
    showToast('Room music stopped ⏹️');
  }, [canModerate, activePartyRoom?.id, broadcastRoomMusicState, musicQueue, musicLoop, currentUser.displayName]);

  const handleSkipPrevMusic = useCallback(() => {
    if (!canModerate || !activePartyRoom?.id) return;
    const prevTrack = musicHistoryRef.current.pop();
    if (!prevTrack) {
      if (activeMusicTrack) {
        partyMusicPlayer.unlock();
        broadcastRoomMusicState({
          isPlaying: true,
          track: activeMusicTrack,
          startedAtMs: Date.now(),
          positionSec: 0,
          queue: musicQueue,
          loop: musicLoop,
          updatedBy: currentUser.displayName,
        });
        showToast(`⏮️ Restarted: ${activeMusicTrack.title}`);
      } else {
        showToast('No previous track in history.');
      }
      return;
    }
    const nextQueue = activeMusicTrack ? [activeMusicTrack, ...musicQueue].slice(0, 15) : musicQueue;
    partyMusicPlayer.unlock();
    broadcastRoomMusicState({
      isPlaying: true,
      track: prevTrack,
      startedAtMs: Date.now(),
      positionSec: 0,
      queue: nextQueue,
      loop: musicLoop,
      updatedBy: currentUser.displayName,
    });
    showToast(`⏮️ Previous: ${prevTrack.title}`);
  }, [
    canModerate,
    activePartyRoom?.id,
    activeMusicTrack,
    musicQueue,
    musicLoop,
    currentUser.displayName,
    broadcastRoomMusicState,
  ]);

  const handleSkipNextMusic = useCallback(async () => {
    if (!canModerate || !activePartyRoom?.id) return;
    if (musicQueue.length === 0) {
      showToast('No songs in Up Next queue.');
      return;
    }
    if (activeMusicTrack) {
      musicHistoryRef.current = [...musicHistoryRef.current.slice(-19), activeMusicTrack];
    }
    const [nextTrack, ...restQueue] = musicQueue;
    let playableNext: PartyMusicTrack =
      nextTrack.source === 'local'
        ? {
            ...nextTrack,
            streamUrl:
              nextTrack.streamUrl || localMusicBlobUrlsRef.current.get(nextTrack.id) || '',
          }
        : nextTrack;
    if (
      playableNext.source === 'local' &&
      (!playableNext.streamUrl || playableNext.streamUrl.startsWith('blob:'))
    ) {
      playableNext = await uploadLocalPartyMusicTrack(playableNext);
    }
    partyMusicPlayer.unlock();
    broadcastRoomMusicState({
      isPlaying: true,
      track: playableNext,
      startedAtMs: Date.now(),
      positionSec: 0,
      queue: restQueue,
      loop: musicLoop,
      updatedBy: playableNext.requestedBy
        ? `${currentUser.displayName} (for ${playableNext.requestedBy})`
        : currentUser.displayName,
    });
    showToast(`⏭️ Up Next: ${playableNext.title}`);
  }, [
    canModerate,
    activePartyRoom?.id,
    activeMusicTrack,
    musicQueue,
    musicLoop,
    currentUser.displayName,
    broadcastRoomMusicState,
  ]);

  const handleToggleMusicLoop = useCallback(() => {
    if (!canModerate || !activePartyRoom?.id) return;
    const nextLoop = !musicLoop;
    broadcastRoomMusicState({
      isPlaying: isMusicPlaying,
      track: activeMusicTrack,
      startedAtMs: musicStartedAtMs || Date.now(),
      positionSec: isMusicPlaying ? partyMusicPlayer.getCurrentPositionSec() : musicPositionSec,
      queue: musicQueue,
      loop: nextLoop,
      updatedBy: currentUser.displayName,
    });
    showToast(nextLoop ? '🔁 Track Repeat ON' : '🔁 Track Repeat OFF');
  }, [
    canModerate,
    activePartyRoom?.id,
    musicLoop,
    isMusicPlaying,
    activeMusicTrack,
    musicStartedAtMs,
    musicPositionSec,
    musicQueue,
    currentUser.displayName,
    broadcastRoomMusicState,
  ]);

  const handleAddToMusicQueue = useCallback(
    (track: PartyMusicTrack) => {
      if (!canModerate || !activePartyRoom?.id) return;
      if (musicQueue.length >= 15) {
        showToast('Queue is full (max 15 songs).');
        return;
      }
      const nextQueue = [...musicQueue, track];
      broadcastRoomMusicState({
        isPlaying: isMusicPlaying,
        track: activeMusicTrack,
        startedAtMs: musicStartedAtMs || Date.now(),
        positionSec: isMusicPlaying ? partyMusicPlayer.getCurrentPositionSec() : musicPositionSec,
        queue: nextQueue,
        loop: musicLoop,
        updatedBy: currentUser.displayName,
      });
      showToast(`➕ Queued: ${track.title}`);
    },
    [
      canModerate,
      activePartyRoom?.id,
      musicQueue,
      isMusicPlaying,
      activeMusicTrack,
      musicStartedAtMs,
      musicPositionSec,
      musicLoop,
      currentUser.displayName,
      broadcastRoomMusicState,
    ]
  );

  const handleRemoveFromMusicQueue = useCallback(
    (_trackId: string, index: number) => {
      if (!canModerate || !activePartyRoom?.id) return;
      const nextQueue = musicQueue.filter((_, i) => i !== index);
      broadcastRoomMusicState({
        isPlaying: isMusicPlaying,
        track: activeMusicTrack,
        startedAtMs: musicStartedAtMs || Date.now(),
        positionSec: isMusicPlaying ? partyMusicPlayer.getCurrentPositionSec() : musicPositionSec,
        queue: nextQueue,
        loop: musicLoop,
        updatedBy: currentUser.displayName,
      });
    },
    [
      canModerate,
      activePartyRoom?.id,
      musicQueue,
      isMusicPlaying,
      activeMusicTrack,
      musicStartedAtMs,
      musicPositionSec,
      musicLoop,
      currentUser.displayName,
      broadcastRoomMusicState,
    ]
  );

  const handleRequestMusicTrack = useCallback(
    (track: PartyMusicTrack) => {
      if (!activePartyRoom?.id) return;
      const cleanTrack = sanitizePartyMusicTrackForFirestore(track, currentUser.displayName);
      if (!cleanTrack) return;
      const reqId = `mreq_${effectiveUserId}_${Date.now()}`;

      realtimeSocket.sendRoomSignal('party', activePartyRoom.id, {
        type: 'party_music_request',
        requestId: reqId,
        track: cleanTrack,
        requesterId: effectiveUserId,
        requesterName: currentUser.displayName,
        requestedAtMs: Date.now(),
      });

      setSongRequests((prev) => {
        if (prev.some((r) => r.track.id === cleanTrack.id && r.requesterId === effectiveUserId)) return prev;
        return [
          {
            id: reqId,
            track: cleanTrack,
            requesterId: effectiveUserId,
            requesterName: currentUser.displayName,
            requestedAtMs: Date.now(),
          },
          ...prev,
        ].slice(0, 12);
      });

      sendPartyRoomMessage(
        activePartyRoom.id,
        {
          sender: {
            id: effectiveUserId,
            displayName: currentUser.displayName,
            avatar: currentUser.avatar,
            vipTier: currentUser.vipTier,
            level: currentUser.level,
            isHost: false,
          },
          text: `🎵 Requested song: "${cleanTrack.title}" — ${cleanTrack.artist}`,
          type: 'room',
        },
        activePartyRoom.sessionId
      ).catch(() => {});

      showToast(`🎵 Requested "${cleanTrack.title}" for the party!`);
    },
    [
      activePartyRoom?.id,
      activePartyRoom?.sessionId,
      currentUser.avatar,
      currentUser.displayName,
      currentUser.level,
      currentUser.vipTier,
      effectiveUserId,
    ]
  );

  const handleDismissMusicRequest = useCallback((requestId: string) => {
    setSongRequests((prev) => prev.filter((r) => r.id !== requestId));
  }, []);

  // Host automatically advances the room's Up Next queue when the current song finishes
  useEffect(() => {
    if (!activePartyRoom?.id || !isHost) return;
    return partyMusicPlayer.onTrackEnded(() => {
      if (musicLoop) return;
      if (musicQueue.length > 0) {
        const [nextTrack, ...restQueue] = musicQueue;
        broadcastRoomMusicState({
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
        broadcastRoomMusicState({
          isPlaying: false,
          track: activeMusicTrack,
          startedAtMs: Date.now(),
          positionSec: 0,
          queue: [],
          loop: false,
          updatedBy: currentUser.displayName,
        });
      }
    });
  }, [
    activePartyRoom?.id,
    isHost,
    musicLoop,
    musicQueue,
    activeMusicTrack,
    currentUser.displayName,
    broadcastRoomMusicState,
  ]);

  useEffect(() => {
    isSpeakerOnRef.current = isSpeakerOn;
  }, [isSpeakerOn]);

  useEffect(() => {
    isHostMicMutedRef.current = isHostMicMuted;
  }, [isHostMicMuted]);

  useEffect(() => {
    isMicMutedRef.current = isMicMuted;
  }, [isMicMuted]);

  useEffect(() => {
    userSeatIndexRef.current = userSeatIndex;
  }, [userSeatIndex]);

  // Track live session peak viewers and record calm analytics samples on meaningful metric changes
  useEffect(() => {
    if (!activePartyRoom?.id) return;
    const viewers = Math.max(0, Number(activeViewers) || 0);
    const giftCoins = Math.max(0, Number(activePartyRoom.totalGiftCoins) || 0);
    const heartsCount = Math.max(0, Number(totalHeartCount) || 0);
    const nextPeak = Math.max(sessionMetricsRef.current.peakViewers, viewers);

    const viewersChanged = viewers !== sessionMetricsRef.current.viewers;
    const giftsChanged = giftCoins !== sessionMetricsRef.current.giftCoins;

    sessionMetricsRef.current = {
      viewers,
      peakViewers: nextPeak,
      giftCoins,
      hearts: heartsCount,
    };

    setSessionPeakViewers((prev) => (nextPeak > prev ? nextPeak : prev));

    const now = Date.now();
    const retentionPct =
      nextPeak > 0 ? Math.min(100, Math.round((viewers / nextPeak) * 100)) : viewers > 0 ? 100 : 0;

    if (
      lastSampleRecordedAtRef.current === 0 ||
      ((viewersChanged || giftsChanged) && now - lastSampleRecordedAtRef.current >= 3000)
    ) {
      lastSampleRecordedAtRef.current = now;
      setSessionAnalyticsSamples((prev) => {
        const next: PartySessionSample[] = [
          ...prev,
          {
            timestampMs: now,
            viewers,
            retentionPct,
            giftCoins,
            hearts: heartsCount,
          },
        ];
        return next.length > 24 ? next.slice(next.length - 24) : next;
      });
    }
  }, [activePartyRoom?.id, activePartyRoom?.sessionId, activePartyRoom?.totalGiftCoins, activeViewers, totalHeartCount]);

  // Periodic 15-second trend sampler for Host Session Insights (calm updates, no 1s flicker)
  useEffect(() => {
    if (!activePartyRoom?.id || !isHost) return;
    const interval = window.setInterval(() => {
      const now = Date.now();
      const { viewers, peakViewers, giftCoins, hearts: heartsCount } = sessionMetricsRef.current;
      const safePeak = Math.max(peakViewers, viewers);
      const retentionPct =
        safePeak > 0 ? Math.min(100, Math.round((viewers / safePeak) * 100)) : viewers > 0 ? 100 : 0;
      lastSampleRecordedAtRef.current = now;
      setSessionAnalyticsSamples((prev) => {
        const next: PartySessionSample[] = [
          ...prev,
          {
            timestampMs: now,
            viewers,
            retentionPct,
            giftCoins,
            hearts: heartsCount,
          },
        ];
        return next.length > 24 ? next.slice(next.length - 24) : next;
      });
    }, 15000);
    return () => window.clearInterval(interval);
  }, [activePartyRoom?.id, activePartyRoom?.sessionId, isHost]);

  // Keep moderation lists synchronized from Firestore snapshot in real time
  useEffect(() => {
    if (!activePartyRoom) {
      setModeratorIds([]);
      setKickedUserIds([]);
      setBlockedUserIds([]);
      return;
    }
    setModeratorIds(Array.isArray(activePartyRoom.moderatorIds) ? activePartyRoom.moderatorIds : []);
    setKickedUserIds(Array.isArray(activePartyRoom.kickedUserIds) ? activePartyRoom.kickedUserIds : []);
    setBlockedUserIds(Array.isArray(activePartyRoom.blockedUserIds) ? activePartyRoom.blockedUserIds : []);
  }, [
    activePartyRoom?.id,
    activePartyRoom?.moderatorIds,
    activePartyRoom?.kickedUserIds,
    activePartyRoom?.blockedUserIds,
  ]);

  // Check if current user is blocked or kicked
  useEffect(() => {
    if (!activePartyRoom) return;
    if (blockedUserIds.includes(effectiveUserId)) {
      showToast('You are blocked from this room by the host! ⛔');
      closePartyRoom(false);
    } else if (kickedUserIds.includes(effectiveUserId)) {
      showToast('You have been kicked from this session! 🚫');
      closePartyRoom(false);
    }
  }, [activePartyRoom?.id, blockedUserIds, kickedUserIds, effectiveUserId]);

  // Auto-exit remote guests ONLY when the Party Room is genuinely closed in Firestore
  // or confirmed removed via WebSocket (NEVER on transient discovery list flickers or network hiccups!)
  useEffect(() => {
    const roomId = activePartyRoom?.id;
    const hostId = activePartyRoom?.host?.id;
    if (!roomId || hostId === effectiveUserId) {
      roomSeenInListRef.current = false;
      return;
    }

    let closedAlready = false;
    let firestoreDocSeen = false;
    let pendingCloseTimer: ReturnType<typeof setTimeout> | null = null;

    const cancelPendingClose = () => {
      if (pendingCloseTimer) {
        clearTimeout(pendingCloseTimer);
        pendingCloseTimer = null;
      }
    };

    const scheduleConfirmedRoomClose = (delayMs: number) => {
      if (closedAlready || pendingCloseTimer) return;
      pendingCloseTimer = setTimeout(() => {
        pendingCloseTimer = null;
        if (closedAlready) return;
        closedAlready = true;
        showToast('Host closed the Party Room 🚪');
        closePartyRoom(false);
      }, delayMs);
    };

    const unsubRoomDoc = onSnapshot(
      doc(db, 'partyRooms', roomId),
      (snap) => {
        if (snap.exists()) {
          firestoreDocSeen = true;
          roomSeenInListRef.current = true;
          const data = snap.data() as any;
          // Keep live background synced directly from authoritative Firestore room document
          if (data?.isActive !== false && data?.roomStatus !== 'ended') {
            cancelPendingClose();
            const docBgTs = Number(data?.backgroundUpdatedAtMs || 0);
            const docCustomBg =
              typeof data?.customBackgroundUrl === 'string' ? data.customBackgroundUrl.trim() : undefined;
            const docTheme = isValidPartyBackgroundTheme(data?.backgroundTheme)
              ? data.backgroundTheme
              : undefined;
            if (docCustomBg !== undefined || docTheme !== undefined) {
              if (docBgTs === 0 || docBgTs >= lastBgSignalAtRef.current) {
                if (docBgTs > lastBgSignalAtRef.current) {
                  lastBgSignalAtRef.current = docBgTs;
                }
                updateActivePartyRoomBackground(roomId, {
                  ...(docTheme ? { backgroundTheme: docTheme } : {}),
                  ...(docCustomBg !== undefined
                    ? { customBackgroundUrl: docCustomBg ? resolvePartyMediaUrl(docCustomBg) : '' }
                    : {}),
                  ...(docBgTs > 0 ? { backgroundUpdatedAtMs: docBgTs } : {}),
                });
              }
            }
          } else {
            scheduleConfirmedRoomClose(600);
          }
        } else if (firestoreDocSeen && !snap.metadata.fromCache) {
          // Document existed and was confirmed deleted on server (permanent room close)
          scheduleConfirmedRoomClose(1500);
        }
      },
      () => {
        // Ignore transient Firestore listener network errors — NEVER kick users on offline blips!
      }
    );

    const unsubWsDiscovery = realtimeSocket.onDiscoveryUpdate((ev) => {
      if (ev.type === 'party:remove' && ev.roomId === roomId) {
        scheduleConfirmedRoomClose(3000);
      } else if (ev.type === 'party:upsert' && ev.room?.id === roomId && ev.room.isActive !== false) {
        cancelPendingClose();
      }
    });

    return () => {
      closedAlready = true;
      cancelPendingClose();
      unsubRoomDoc();
      unsubWsDiscovery();
    };
  }, [activePartyRoom?.id, activePartyRoom?.host?.id, effectiveUserId]);

  // Continuous Host Heartbeat (6s WS + 15s foreground / 30s background Firestore) so active rooms stay fresh
  const activeViewersRef = useRef(0);
  useEffect(() => {
    activeViewersRef.current = activeViewers;
  }, [activeViewers]);

  useEffect(() => {
    const roomId = activePartyRoom?.id;
    if (!roomId || (!isHost && !isActingHost)) return;

    const lastHostFsHeartbeatAtRef = { current: Date.now() };
    if (isHost) {
      updatePartyRoomHeartbeat(roomId, Math.max(1, activeViewersRef.current)).catch(() => {});
    } else {
      updatePartyRoomFields(roomId, {
        activeViewers: Math.max(1, activeViewersRef.current),
        lastSeenAtMs: Date.now(),
      }).catch(() => {});
    }

    const wsHeartbeat = setInterval(() => {
      const currentSessionId = activePartySessionIdRef.current;
      if (isHost) {
        realtimeSocket.announcePartyRoom({
          id: roomId,
          ...(currentSessionId ? { sessionId: currentSessionId } : {}),
          isActive: true,
          isHostPresent: true,
          ownerAway: false,
          actingHostId: null,
          actingHostName: null,
          hostLeftAtMs: null,
          autoCloseAtMs: null,
          activeViewers: Math.max(1, activeViewersRef.current),
          lastSeenAtMs: Date.now(),
        });
      } else if (isActingHost) {
        realtimeSocket.announcePartyRoom({
          id: roomId,
          ...(currentSessionId ? { sessionId: currentSessionId } : {}),
          isActive: true,
          isHostPresent: false,
          ownerAway: true,
          actingHostId: effectiveUserId,
          actingHostName: currentUser.displayName || 'Acting Host',
          autoCloseAtMs: null,
          activeViewers: Math.max(1, activeViewersRef.current),
          lastSeenAtMs: Date.now(),
        });
      }
    }, 6_000);

    const fsHeartbeat = setInterval(() => {
      const now = Date.now();
      const minGapMs = partyBackgroundLifecycle.isCurrentlyBackgrounded() ? 28_000 : 14_000;
      if (now - lastHostFsHeartbeatAtRef.current < minGapMs) return;
      lastHostFsHeartbeatAtRef.current = now;
      if (isHost) {
        updatePartyRoomHeartbeat(roomId, Math.max(1, activeViewersRef.current)).catch(() => {});
      } else if (isActingHost) {
        updatePartyRoomFields(roomId, {
          activeViewers: Math.max(1, activeViewersRef.current),
          lastSeenAtMs: Date.now(),
        }).catch(() => {});
      }
    }, 15_000);

    return () => {
      clearInterval(wsHeartbeat);
      clearInterval(fsHeartbeat);
    };
  }, [activePartyRoom?.id, isHost, isActingHost, effectiveUserId, currentUser.displayName]);

  // Countdown timer for incoming Seat Invitation approval prompt (auto-expires after 30 seconds)
  useEffect(() => {
    if (!incomingSeatInvite) {
      setIncomingSeatInviteSec(0);
      return;
    }
    const tick = () => {
      const remainingMs = incomingSeatInvite.expiresAtMs - Date.now();
      if (remainingMs <= 0) {
        setIncomingSeatInvite(null);
        setIncomingSeatInviteSec(0);
        return;
      }
      setIncomingSeatInviteSec(Math.max(1, Math.ceil(remainingMs / 1000)));
    };
    tick();
    const timer = setInterval(tick, 500);
    return () => clearInterval(timer);
  }, [incomingSeatInvite]);

  const handleTryCreatePartyRoom = () => {
    if (adminModerationState.isPartyRestricted && adminModerationState.partyRestriction) {
      setActiveFeatureRestrictionModal({
        scope: 'party',
        detail: adminModerationState.partyRestriction,
      });
      return;
    }
    const uid = auth.currentUser?.uid || currentUser.id;
    const existingMyRoom = partyRooms.find(
      (r) => r.isActive !== false && r.host?.id === uid
    );
    if (existingMyRoom) {
      showToast('آپ کا پارٹی روم پہلے سے چل رہا ہے! آپ کو اسی روم میں لے جایا جا رہا ہے 🎙️');
      openPartyRoom(existingMyRoom);
      return;
    }
    try {
      const savedBgUrl = window.localStorage.getItem('alphamate_custom_party_bg')?.trim() || '';
      if (
        savedBgUrl &&
        (savedBgUrl.startsWith('https://') || savedBgUrl.startsWith('/uploads/party-backgrounds/'))
      ) {
        setCustomPartyBg(resolvePartyMediaUrl(savedBgUrl));
      } else {
        setCustomPartyBg(null);
      }
      const savedTheme = window.localStorage.getItem('alphamate_party_bg_theme')?.trim() || '';
      if (isValidPartyBackgroundTheme(savedTheme)) {
        setRoomBackground(savedTheme);
      }
    } catch {
      // ignore storage read errors
    }
    setCreateRoomError(null);
    setShowCreateModal(true);
  };

  const handleExitClick = async () => {
    const isRoomHost = activePartyRoom?.host?.id === effectiveUserId;
    if (isRoomHost) {
      setShowExitConfirmModal(true);
    } else if (userSeatIndex !== null) {
      setShowGuestExitModal(true);
    } else {
      const remainingCount = Math.max(
        0,
        realViewersList.filter((u) => u.id !== effectiveUserId).length
      );
      closePartyRoom(false, { remainingViewers: remainingCount });
    }
  };

  // Moderation Action Handlers (persisted to Firestore for real-time enforcement across devices)
  const handleToggleModerator = async (targetUserId: string) => {
    if (!isHost || !activePartyRoom) {
      showToast('Only the room Host can assign moderators! 👑');
      return;
    }
    let nextMods: string[];
    const removing = moderatorIds.includes(targetUserId);
    if (removing) {
      nextMods = moderatorIds.filter((id) => id !== targetUserId);
    } else {
      if (moderatorIds.length >= 10) {
        showToast('Maximum 10 moderators limit reached! ⚠️');
        return;
      }
      nextMods = [...moderatorIds, targetUserId];
    }
    setModeratorIds(nextMods);
    await Promise.all([
      updatePartyRoomFields(activePartyRoom.id, { moderatorIds: nextMods }).catch(() => {}),
      saveHostPartySettingsToFirestore(activePartyRoom.host.id, { permanentModeratorIds: nextMods }).catch(() => {}),
    ]);
    realtimeSocket.sendRoomSignal('party', activePartyRoom.id, {
      type: 'party_moderators_sync',
      moderatorIds: nextMods,
      updatedAtMs: Date.now(),
    });
    showToast(removing ? 'Removed as Moderator 🛡️' : 'Assigned as Permanent Moderator! 🛡️');
  };

  // Host-only bulk ALL LOCK / ALL OPEN guest seats
  const handleBulkSeatsLock = async (shouldLock: boolean) => {
    if (!isHost || !activePartyRoom?.id || isBulkSeatLockBusy) {
      if (!isHost) showToast('Only the Host can lock or open all seats! 👑');
      return;
    }
    setIsBulkSeatLockBusy(true);
    try {
      const res = await setAllPartySeatsLockInFirestore(activePartyRoom.id, shouldLock);
      if (!res.success) {
        showToast(res.reason === 'HOST_ONLY' ? 'Only the Host can change all seat locks.' : 'Could not update seats. Please try again.');
        return;
      }
      if (res.seats) {
        realtimeSocket.announcePartyRoom({
          id: activePartyRoom.id,
          allSeatsLocked: shouldLock,
          lastSeenAtMs: Date.now(),
        });
      }
      realtimeSocket.sendRoomSignal('party', activePartyRoom.id, {
        type: 'party_seats_lock_sync',
        allSeatsLocked: shouldLock,
        updatedAtMs: Date.now(),
      });
      showToast(shouldLock ? 'All guest seats locked 🔒' : 'All guest seats opened 🔓');
    } finally {
      setIsBulkSeatLockBusy(false);
    }
  };

  // Trigger a floating emoji reaction on a specific occupied seat (real-time synced)
  const triggerSeatEmoji = useCallback(
    (seatKey: string, emoji: string) => {
      if (!activePartyRoom?.id || !emoji) return;
      if (broadAdminConfig.allowSeatEmojis === false) {
        showToast('Seat emoji animations are disabled by Admin.');
        return;
      }
      const eventId = `se_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const item: ActiveSeatEmoji = {
        eventId,
        seatKey,
        emoji,
        senderName: currentUser.displayName,
        createdAtMs: Date.now(),
      };
      seenSeatEmojiIdsRef.current.add(eventId);
      setActiveSeatEmojis((prev) => [...prev.slice(-17), item]);
      window.setTimeout(() => {
        setActiveSeatEmojis((prev) => prev.filter((e) => e.eventId !== eventId));
      }, 2200);
      realtimeSocket.sendRoomSignal('party', activePartyRoom.id, {
        type: 'party_seat_emoji',
        eventId,
        seatKey,
        emoji,
        senderName: currentUser.displayName,
        createdAtMs: item.createdAtMs,
      });
    },
    [activePartyRoom?.id, broadAdminConfig.allowSeatEmojis, currentUser.displayName]
  );

  // Jump to & flash-highlight an original chat message when a quoted reply is tapped
  const handleJumpToQuotedMessage = useCallback((messageId: string) => {
    if (!messageId) return;
    const escapedId = messageId.replace(/"/g, '\\"');
    const el = document.querySelector(`[data-party-msg-id="${escapedId}"]`) as HTMLElement | null;
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setHighlightedMsgId(messageId);
      window.setTimeout(() => {
        setHighlightedMsgId((curr) => (curr === messageId ? null : curr));
      }, 1700);
    } else {
      showToast('Original message is older than the visible chat window.');
    }
  }, []);

  // Gate joining Private Rooms behind backend password verification
  const handleAttemptJoinPartyRoom = useCallback(
    (room: PartyRoom) => {
      const uid = auth.currentUser?.uid || currentUser.id;
      const isRoomOwner = Boolean(uid && room.host?.id === uid);
      if (room.isPrivate && !isRoomOwner) {
        const existingToken = getPartyRoomAccessToken(room.id, room.passwordVersion);
        if (!existingToken) {
          setPendingPrivateRoom(room);
          return;
        }
      }
      openPartyRoom(room);
    },
    [currentUser.id, openPartyRoom]
  );

  const handleKickUser = async (targetUserId: string, targetDisplayName: string) => {
    if (!canModerate || !activePartyRoom) return;
    if (targetUserId === activePartyRoom.host.id || targetDisplayName === activePartyRoom.host.displayName) {
      showToast('Cannot kick the room Host! 👑');
      return;
    }
    const nextKicked = Array.from(new Set([...kickedUserIds, targetUserId]));
    setKickedUserIds(nextKicked);

    await mutatePartySeatsAtomic(activePartyRoom.id, (seats, roomData) => {
      const mergedKicked = Array.from(
        new Set([...(Array.isArray(roomData.kickedUserIds) ? roomData.kickedUserIds : []), targetUserId])
      );
      const nextSeats = seats.map((s) =>
        s.user?.id === targetUserId || s.user?.displayName === targetDisplayName
          ? { ...s, user: null, isSpeaking: false, isMuted: false, isHostMuted: false }
          : s
      );
      return { seats: nextSeats, extraFields: { kickedUserIds: mergedKicked } };
    }).catch(() => {});
    await deleteDoc(doc(db, 'partyRooms', activePartyRoom.id, 'voiceParticipants', targetUserId)).catch(() => {});

    showToast(`Kicked ${targetDisplayName} from this live session! 🚫`);
    setChatItems((prev) => [
      ...prev,
      {
        id: `sys_kick_${Date.now()}`,
        sender: { displayName: 'System', avatar: '', isHost: false },
        text: `🛡️ ${targetDisplayName} was kicked from the room by ${isHost ? 'Host' : 'Moderator'}.`,
        type: 'system',
      },
    ]);
  };

  const handleBlockUser = async (targetUserId: string, targetDisplayName: string) => {
    if (!canModerate || !activePartyRoom) return;
    if (targetUserId === activePartyRoom.host.id || targetDisplayName === activePartyRoom.host.displayName) {
      showToast('Cannot block the room Host! 👑');
      return;
    }
    const nextBlocked = Array.from(new Set([...blockedUserIds, targetUserId]));
    const nextKicked = Array.from(new Set([...kickedUserIds, targetUserId]));
    setBlockedUserIds(nextBlocked);
    setKickedUserIds(nextKicked);

    await mutatePartySeatsAtomic(activePartyRoom.id, (seats, roomData) => {
      const mergedBlocked = Array.from(
        new Set([...(Array.isArray(roomData.blockedUserIds) ? roomData.blockedUserIds : []), targetUserId])
      );
      const mergedKicked = Array.from(
        new Set([...(Array.isArray(roomData.kickedUserIds) ? roomData.kickedUserIds : []), targetUserId])
      );
      const nextSeats = seats.map((s) =>
        s.user?.id === targetUserId || s.user?.displayName === targetDisplayName
          ? { ...s, user: null, isSpeaking: false, isMuted: false, isHostMuted: false }
          : s
      );
      return {
        seats: nextSeats,
        extraFields: { blockedUserIds: mergedBlocked, kickedUserIds: mergedKicked },
      };
    }).catch(() => {});
    await deleteDoc(doc(db, 'partyRooms', activePartyRoom.id, 'voiceParticipants', targetUserId)).catch(() => {});

    showToast(`Permanently blocked ${targetDisplayName}! ⛔`);
    setChatItems((prev) => [
      ...prev,
      {
        id: `sys_block_${Date.now()}`,
        sender: { displayName: 'System', avatar: '', isHost: false },
        text: `⛔ ${targetDisplayName} was permanently blocked from future streams.`,
        type: 'system',
      },
    ]);
  };

  const handleToggleSeatMicByHostOrMod = async (seatIndex: number) => {
    if (!canModerate || !activePartyRoom) return;
    const targetIdx = activePartyRoom.seats.findIndex((s) => Number(s.seatIndex) === seatIndex);
    if (targetIdx === -1) return;
    const seat = activePartyRoom.seats[targetIdx];
    if (!seat || !seat.user) return;
    if (seat.user.id === activePartyRoom.host.id) {
      showToast('Cannot mute the room Host! 👑');
      return;
    }
    const nextMuted = !seat.isMuted;
    await updatePartySeatMuteAtomic(
      activePartyRoom.id,
      seatIndex,
      seat.user.id,
      nextMuted,
      nextMuted
    ).catch(() => {});
    await updateDoc(doc(db, 'partyRooms', activePartyRoom.id, 'voiceParticipants', seat.user.id), {
      isMuted: nextMuted,
    }).catch(() => {});

    showToast(
      nextMuted
        ? `Muted & locked ${seat.user.displayName}'s mic! 🔒🔇`
        : `Unmuted ${seat.user.displayName}'s mic! 🎙️`
    );
  };

  const handleRemoveGuestFromSeat = async (seatIndex: number, targetUser: User) => {
    if (!canModerate || !activePartyRoom) return;
    if (
      targetUser.id === activePartyRoom.host.id ||
      targetUser.displayName === activePartyRoom.host.displayName
    ) {
      showToast('Cannot remove the room Host! 👑');
      return;
    }
    await mutatePartySeatsAtomic(activePartyRoom.id, (seats) => ({
      seats: seats.map((s) =>
        s.user?.id === targetUser.id || (Number(s.seatIndex) === seatIndex && s.user?.id === targetUser.id)
          ? { ...s, user: null, isSpeaking: false, isMuted: false, isHostMuted: false }
          : s
      ),
    })).catch(() => {});
    await deleteDoc(
      doc(db, 'partyRooms', activePartyRoom.id, 'voiceParticipants', targetUser.id)
    ).catch(() => {});

    const seatLabel = seatIndex === VIP_GUEST_SEAT_INDEX ? 'VIP 1' : `Seat #${seatIndex + 1}`;
    showToast(`Removed ${targetUser.displayName} from ${seatLabel}!`);
    setChatItems((prev) => [
      ...prev,
      {
        id: `sys_remseat_${Date.now()}`,
        sender: { displayName: 'System', avatar: '', isHost: false },
        text: `🪑 ${targetUser.displayName} was removed from ${seatLabel} by ${isHost ? 'Host' : 'Moderator'}.`,
        type: 'system',
      },
    ]);
  };

  const handleMuteAllGuests = async () => {
    if (!canModerate || !activePartyRoom) return;
    const guestIdsToMute = activePartyRoom.seats
      .filter((s) => s.user && s.user.id !== activePartyRoom.host.id)
      .map((s) => s.user!.id);
    await mutatePartySeatsAtomic(activePartyRoom.id, (seats) => ({
      seats: seats.map((s) =>
        s.user && s.user.id !== activePartyRoom.host.id
          ? { ...s, isMuted: true, isHostMuted: true, isSpeaking: false }
          : s
      ),
    })).catch(() => {});
    await Promise.all(
      guestIdsToMute.map((uid) =>
        updateDoc(doc(db, 'partyRooms', activePartyRoom.id, 'voiceParticipants', uid), {
          isMuted: true,
          isSpeaking: false,
        }).catch(() => {})
      )
    );
    showToast('All guest microphones muted & locked! 🔇🔒');
    setChatItems((prev) => [
      ...prev,
      {
        id: `sys_muteall_${Date.now()}`,
        sender: { displayName: 'System', avatar: '', isHost: false },
        text: `🔇 All guest microphones were muted by ${isHost ? 'Host' : 'Moderator'}.`,
        type: 'system',
      },
    ]);
  };

  const handleUnmuteAllGuests = async () => {
    if (!canModerate || !activePartyRoom) return;
    const guestIdsToUnmute = activePartyRoom.seats
      .filter((s) => s.user && s.user.id !== activePartyRoom.host.id)
      .map((s) => s.user!.id);
    await mutatePartySeatsAtomic(activePartyRoom.id, (seats) => ({
      seats: seats.map((s) =>
        s.user && s.user.id !== activePartyRoom.host.id
          ? { ...s, isMuted: false, isHostMuted: false }
          : s
      ),
    })).catch(() => {});
    await Promise.all(
      guestIdsToUnmute.map((uid) =>
        updateDoc(doc(db, 'partyRooms', activePartyRoom.id, 'voiceParticipants', uid), {
          isMuted: false,
        }).catch(() => {})
      )
    );
    showToast('All guest microphones unmuted! 🎙️');
  };

  const handleToggleSeatLock = async (seatIndex: number, shouldLock: boolean) => {
    if (!activePartyRoom) return;
    if (seatIndex === VIP_GUEST_SEAT_INDEX) {
      if (!isHost) {
        showToast('Only the Host can unlock or lock the VIP 1 seat! 👑');
        return;
      }
    } else if (!canModerate) {
      return;
    }
    const res = await togglePartySeatLockInFirestore(activePartyRoom.id, seatIndex, shouldLock);
    if (res.success) {
      const seatLabel = seatIndex === VIP_GUEST_SEAT_INDEX ? 'VIP 1 seat' : `Seat ${seatIndex + 1}`;
      showToast(shouldLock ? `${seatLabel} locked 🔒` : `${seatLabel} unlocked 🔓`);
    } else {
      showToast('Unable to update seat lock state.');
    }
  };

  // Host / Acting Owner VIP 1 Guest invitation handler (requires viewer Accept / Reject approval)
  const handleAssignGuestToVipSeat = async (viewer: User) => {
    if (!activePartyRoom || !hasRoomManagementPower) {
      showToast('Only the Host or Acting Owner can invite a VIP Guest to VIP 1 👑');
      return;
    }
    if (viewer.id === activePartyRoom.host.id) {
      showToast('Host already occupies the Host throne! 👑');
      return;
    }
    const viewerName = resolveSeatDisplayName(viewer, 'Guest');
    const inviteId = `inv_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const expiresAtMs = Date.now() + 30_000;
    realtimeSocket.sendRoomSignal('party', activePartyRoom.id, {
      type: 'seat_invite',
      inviteId,
      targetUserId: viewer.id,
      targetName: viewerName,
      inviterId: effectiveUserId,
      inviterName: currentUser.displayName || 'Host',
      inviterAvatar: currentUser.avatar || DEFAULT_AVATAR_URL,
      seatIndex: VIP_GUEST_SEAT_INDEX,
      isVipSeat: true,
      expiresAtMs,
    });
    if (viewer.id && viewer.id !== effectiveUserId) {
      sendNotificationToUser({
        recipientId: viewer.id,
        type: 'party_invite',
        category: 'partyInvites',
        title: `👑 Invitation to VIP 1 Seat!`,
        message: `${currentUser.displayName} invited you to take the VIP 1 Guest Seat in "${activePartyRoom.title || 'Party Room'}".`,
        screen: 'party_room',
        roomId: activePartyRoom.id,
      }).catch(() => {});
    }
    setShowSeatActionModal(null);
    showToast(`VIP 1 invitation sent to ${viewerName}! Waiting for acceptance… 👑`);
  };

  const handleClearChat = async () => {
    if (!activePartyRoom?.id) return;
    if (!canModerate) {
      showToast('Only Host and Moderators can clear chat history! 🛡️');
      return;
    }
    try {
      await clearPartyRoomCommentHistory(activePartyRoom.id, activePartyRoom.sessionId);
      setChatItems((prev) => prev.filter((item) => item.type === 'gift' || item.type === 'system' || item.isAiBot));
      showToast('Comment history cleared for everyone in this room! 🧹');
    } catch (error: any) {
      showToast(error?.message || 'Unable to clear comment history. Please try again.');
    }
  };

  const handleToggleFollowUser = async (targetUser: User) => {
    if (!targetUser?.id || targetUser.id === effectiveUserId) return;
    const targetName = resolveSeatDisplayName(targetUser, 'User');
    const isNowFollowing = await toggleFollowUser(targetUser);
    const isMutualFriend = isNowFollowing && followerUserIds.includes(targetUser.id);
    showToast(
      isMutualFriend
        ? `You and ${targetName} are now Friends! 🤝💜`
        : isNowFollowing
          ? `Following ${targetName}! 💜`
          : `Unfollowed ${targetName}`
    );
  };

  const handleInviteViewerToSeat = async (viewer: User, preferredSeatIndex?: number) => {
    if (!activePartyRoom || !canModerate) return;
    const levelCap =
      activePartyRoom.level === 4
        ? 16
        : activePartyRoom.level === 3
          ? 12
          : activePartyRoom.level === 1
            ? 4
            : 8;
    let targetSeatIndex = -1;
    if (typeof preferredSeatIndex === 'number' && preferredSeatIndex >= 0 && preferredSeatIndex < levelCap) {
      const existingSeat = activePartyRoom.seats.find((s) => Number(s.seatIndex) === preferredSeatIndex);
      if (!existingSeat?.user && !existingSeat?.isLocked) {
        targetSeatIndex = preferredSeatIndex;
      }
    }
    if (targetSeatIndex < 0) {
      for (let idx = 0; idx < levelCap; idx++) {
        const s = activePartyRoom.seats.find((seat) => Number(seat.seatIndex) === idx);
        if (!s || (!s.user && !s.isLocked)) {
          targetSeatIndex = idx;
          break;
        }
      }
    }
    if (targetSeatIndex < 0) {
      showToast('No open unlocked seats available!');
      return;
    }
    const viewerName = resolveSeatDisplayName(viewer, 'Guest');
    const inviteId = `inv_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const expiresAtMs = Date.now() + 30_000;
    realtimeSocket.sendRoomSignal('party', activePartyRoom.id, {
      type: 'seat_invite',
      inviteId,
      targetUserId: viewer.id,
      targetName: viewerName,
      inviterId: effectiveUserId,
      inviterName: currentUser.displayName || 'Host',
      inviterAvatar: currentUser.avatar || DEFAULT_AVATAR_URL,
      seatIndex: targetSeatIndex,
      isVipSeat: false,
      expiresAtMs,
    });
    if (viewer.id && viewer.id !== effectiveUserId) {
      sendNotificationToUser({
        recipientId: viewer.id,
        type: 'party_invite',
        category: 'partyInvites',
        title: `🎙️ Seat #${targetSeatIndex + 1} Invitation`,
        message: `${currentUser.displayName} invited you to Seat #${targetSeatIndex + 1} in "${activePartyRoom.title || 'Party Room'}".`,
        screen: 'party_room',
        roomId: activePartyRoom.id,
      }).catch(() => {});
    }
    setShowViewersModal(false);
    setShowSeatActionModal(null);
    showToast(`Seat #${targetSeatIndex + 1} invitation sent to ${viewerName}! Waiting for acceptance… 🎙️`);
  };

  const handleRespondToSeatInvite = async (accepted: boolean) => {
    const invite = incomingSeatInvite;
    if (!invite || !activePartyRoom?.id || isRespondingSeatInvite) return;
    setIsRespondingSeatInvite(true);
    try {
      if (!accepted) {
        setIncomingSeatInvite(null);
        realtimeSocket.sendRoomSignal('party', activePartyRoom.id, {
          type: 'seat_invite_response',
          inviteId: invite.inviteId,
          inviterId: invite.inviterId,
          targetUserId: effectiveUserId,
          targetName: currentUser.displayName || 'Guest',
          seatIndex: invite.seatIndex,
          isVipSeat: invite.isVipSeat,
          status: 'rejected',
        });
        showToast('Seat invitation declined');
        return;
      }

      void audioManager.unlock();
      const res = await toggleSeat(invite.seatIndex, { allowVipInvite: invite.isVipSeat });
      setIncomingSeatInvite(null);
      if (res.success) {
        triggerSeatPopInEffect(invite.seatIndex, effectiveUserId, 0.78);
        realtimeSocket.sendRoomSignal('party', activePartyRoom.id, {
          type: 'seat_invite_response',
          inviteId: invite.inviteId,
          inviterId: invite.inviterId,
          targetUserId: effectiveUserId,
          targetName: currentUser.displayName || 'Guest',
          seatIndex: invite.seatIndex,
          isVipSeat: invite.isVipSeat,
          status: 'accepted',
        });
        showToast(
          invite.isVipSeat
            ? 'Accepted! Seated on VIP 1 (Mic Muted 🔇)'
            : `Accepted! Joined Seat #${invite.seatIndex + 1} (Mic Muted 🔇)`
        );
      } else {
        showToast(
          res.reason === 'SEAT_OCCUPIED'
            ? 'That seat was just taken by another user.'
            : res.reason === 'SEAT_LOCKED'
              ? 'Seat is currently locked.'
              : 'Unable to take seat right now.'
        );
      }
    } finally {
      setIsRespondingSeatInvite(false);
    }
  };

  const handleSaveRoomTitle = async () => {
    if (!activePartyRoom?.id || !hasRoomManagementPower || isSavingRoomTitle) return;
    const trimmed = editRoomTitleInput.trim().slice(0, 60);
    if (!trimmed) {
      showToast('Please enter a room name');
      return;
    }
    setIsSavingRoomTitle(true);
    try {
      setLiveRoomTitleOverride(trimmed);
      const ok = await updateActivePartyRoomTitle(trimmed);
      setShowEditRoomTitleModal(false);
      showToast(ok ? `Room name updated to "${trimmed}" ✨` : 'Room name updated live ✨');
    } finally {
      setIsSavingRoomTitle(false);
    }
  };

  const handleCommentUserClick = (sender: ChatItem['sender']) => {
    if (sender.id === GEMINI_ASSISTANT_USER_ID) return;
    const isTargetHost =
      sender.isHost ||
      (activePartyRoom &&
        ((sender.id && sender.id === activePartyRoom.host.id) ||
          sender.displayName === activePartyRoom.host.displayName));
    const matchedSeatUser = activePartyRoom?.seats.find(
      (s) => s.user && ((sender.id && s.user.id === sender.id) || s.user.displayName === sender.displayName)
    )?.user;
    const matchedViewer = realViewersList.find(
      (v) => (sender.id && v.id === sender.id) || v.displayName === sender.displayName
    );
    const resolvedBase = matchedSeatUser || matchedViewer;

    const targetUser: User =
      isTargetHost && activePartyRoom
        ? activePartyRoom.host
        : resolvedBase
        ? {
            ...resolvedBase,
            avatar: resolvedBase.avatar || sender.avatar,
            level: Number(sender.level ?? resolvedBase.level ?? 0),
            vipTier: Number(sender.vipTier ?? resolvedBase.vipTier ?? 0),
          }
        : {
            id: sender.id || `user_${sender.displayName.replace(/[^a-zA-Z0-9]/g, '_')}`,
            uniqueId: sender.id || `user_${sender.displayName.replace(/[^a-zA-Z0-9]/g, '_')}`,
            username: sender.displayName.replace(/[^a-zA-Z0-9]/g, '').toLowerCase() || 'user',
            displayName: sender.displayName,
            avatar:
              sender.avatar ||
              'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
            bio: 'Alpha Mate Member',
            followersCount: 0,
            followingCount: 0,
            likesCount: 0,
            level: Number(sender.level ?? 0),
            xp: 0,
            nextLevelXp: 50000,
            vipTier: Number(sender.vipTier ?? 0),
            coins: 0,
            diamonds: 0,
            isVerified: false,
            isHost: false,
          };

    const seatIdx =
      activePartyRoom?.seats.findIndex(
        (s) => s.user && (s.user.id === targetUser.id || s.user.displayName === sender.displayName)
      ) ?? -1;
    setSelectedUserForActionSheet(targetUser);
    setSelectedUserSeatIndex(seatIdx !== -1 ? seatIdx : null);
    setShowUserActionSheet(true);
  };

  // Convert or Upgrade Party Room Seat Capacity (Level 1: 4, Level 2: 8, Level 3: 12, Level 4: 16 normal seats)
  const handleConvertRoomLevel = (targetLvl: 1 | 2 | 3 | 4) => {
    if (!canModerate) {
      showToast('Only Host & Moderators can change seat capacity! 👑');
      return;
    }

    const tierConfig = PARTY_TIER_SETTINGS.find((t) => t.level === targetLvl);
    if (!tierConfig) return;

    const effectiveHostLevel = isHost ? currentUser.level : (activePartyRoom?.host.level ?? 0);
    if (effectiveHostLevel < tierConfig.requiredLevel) {
      showToast(`🔒 Level ${tierConfig.requiredLevel} required for ${tierConfig.name}! (Host Level: Lv.${effectiveHostLevel})`);
      return;
    }

    if (partyLevel === targetLvl) {
      showToast(`Room is already set to ${tierConfig.name}!`);
      return;
    }

    if (targetLvl >= 3 && isRoomPKActive) {
      setIsRoomPKActive(false);
      showToast('Room PK concluded (12/16-Seat rooms do not support Room PK) ⚔️');
    }

    setPartyLevel(targetLvl);
    updateActivePartyRoomLevel(targetLvl);

    // Announce upgrade to live room chat
    const upgradeMsg: ChatItem = {
      id: `sys_upgrade_${Date.now()}`,
      sender: {
        displayName: 'Alpha System',
        avatar: '/alpha-mate-logo-emblem.png',
        vipTier: 8,
      },
      text: `🚀 ${isHost ? 'Host' : 'Moderator'} ${currentUser.displayName} converted Party Room to ${tierConfig.name} (${tierConfig.subLabel})!`,
      type: 'system',
      timestamp: 'Just now',
    };
    setChatItems((prev) => [...prev, upgradeMsg]);
    showToast(`🎉 Room converted to ${tierConfig.name}! 🚀`);
  };

  // Chat Feed with system, host, room and gift messages
  const [chatItems, setChatItems] = useState<ChatItem[]>([]);
  const [askAiMode, setAskAiMode] = useState(false);
  const [aiBotReplying, setAiBotReplying] = useState(false);
  const seenPartyWelcomeIdsRef = useRef<Set<string>>(new Set());
  const lastPartyRemoteWelcomeAtRef = useRef<number>(0);

  // 16-Seat Normal Guest Roster ready for real users
  const defaultGuestSeats: PartySeat[] = useMemo(() => {
    return Array.from({ length: 16 }, (_, i) => ({
      seatIndex: i,
      user: null,
      isMuted: false,
      isSpeaking: false,
      receivedCoins: 0,
    }));
  }, []);

  const voiceParticipantsById = useMemo(() => {
    const map = new Map<string, PartyParticipantPresence>();
    activeVoiceParticipants.forEach((p) => {
      map.set(p.userId, p);
    });
    return map;
  }, [activeVoiceParticipants]);

  // Compute Active Normal Seats array based on current Party Level (4 / 8 / 12 / 16) and real-time Firestore seats + audio presence
  const activeGuestSeats = useMemo(() => {
    const targetSeatCount = getNormalSeatCountForLevel(partyLevel);
    const roomSeats = activePartyRoom?.seats || [];
    const seats: PartySeat[] = [];

    for (let i = 0; i < targetSeatCount; i++) {
      const serverSeat = roomSeats.find((s: any) => Number(s.seatIndex) === i);
      if (userSeatIndex === i) {
        seats.push({
          seatIndex: i,
          user: { ...currentUser, id: effectiveUserId },
          isMuted: isMicMuted,
          isHostMuted: !!serverSeat?.isHostMuted,
          isLocked: !!serverSeat?.isLocked,
          isSpeaking: !isMicMuted && isSelfSpeaking,
          receivedCoins: Number(serverSeat?.receivedCoins) || 0,
        });
      } else if (serverSeat && serverSeat.user) {
        const peerPresence = voiceParticipantsById.get(serverSeat.user.id);
        const peerMuted = Boolean(serverSeat.isMuted || serverSeat.isHostMuted || peerPresence?.isMuted);
        const peerSpeaking =
          !peerMuted &&
          Boolean(
            peerPresence?.isSpeaking ||
              remoteSpeakingPeerIds.has(serverSeat.user.id)
          );
        seats.push({
          seatIndex: i,
          user: serverSeat.user,
          isMuted: peerMuted,
          isHostMuted: !!serverSeat.isHostMuted,
          isLocked: !!serverSeat.isLocked,
          isSpeaking: peerSpeaking,
          receivedCoins: Number(serverSeat.receivedCoins) || 0,
        });
      } else {
        seats.push({
          seatIndex: i,
          user: null,
          isMuted: false,
          isHostMuted: false,
          isLocked: !!serverSeat?.isLocked,
          isSpeaking: false,
          receivedCoins: 0,
        });
      }
    }

    return seats;
  }, [
    partyLevel,
    userSeatIndex,
    isMicMuted,
    isSelfSpeaking,
    currentUser,
    effectiveUserId,
    activePartyRoom?.seats,
    voiceParticipantsById,
    remoteSpeakingPeerIds,
  ]);

  // Dedicated VIP 1 (VIP Guest) seat beside Host — LOCKED by default, Host-only unlock & guest assignment
  const vipGuestSeat: PartySeat = useMemo(() => {
    const roomSeats = activePartyRoom?.seats || [];
    const serverVip = roomSeats.find((s: any) => Number(s.seatIndex) === VIP_GUEST_SEAT_INDEX);
    const isVipLocked = serverVip ? serverVip.isLocked !== false : true;

    if (userSeatIndex === VIP_GUEST_SEAT_INDEX) {
      return {
        seatIndex: VIP_GUEST_SEAT_INDEX,
        user: { ...currentUser, id: effectiveUserId },
        isMuted: isMicMuted,
        isHostMuted: !!serverVip?.isHostMuted,
        isLocked: false,
        isVipGuest: true,
        isSpeaking: !isMicMuted && isSelfSpeaking,
        receivedCoins: Number(serverVip?.receivedCoins) || 0,
      };
    }

    if (serverVip && serverVip.user) {
      const peerPresence = voiceParticipantsById.get(serverVip.user.id);
      const peerMuted = Boolean(serverVip.isMuted || serverVip.isHostMuted || peerPresence?.isMuted);
      const peerSpeaking =
        !peerMuted &&
        Boolean(
          peerPresence?.isSpeaking ||
            remoteSpeakingPeerIds.has(serverVip.user.id)
        );
      return {
        seatIndex: VIP_GUEST_SEAT_INDEX,
        user: serverVip.user,
        isMuted: peerMuted,
        isHostMuted: !!serverVip.isHostMuted,
        isLocked: false,
        isVipGuest: true,
        isSpeaking: peerSpeaking,
        receivedCoins: Number(serverVip.receivedCoins) || 0,
      };
    }

    return {
      seatIndex: VIP_GUEST_SEAT_INDEX,
      user: null,
      isMuted: false,
      isHostMuted: false,
      isLocked: isVipLocked,
      isVipGuest: true,
      isSpeaking: false,
      receivedCoins: Number(serverVip?.receivedCoins) || 0,
    };
  }, [
    activePartyRoom?.seats,
    userSeatIndex,
    currentUser,
    effectiveUserId,
    isMicMuted,
    isSelfSpeaking,
    voiceParticipantsById,
    remoteSpeakingPeerIds,
  ]);

  // Real-time list of all currently seated users in the Party Room for the Gift Drawer multi-recipient selector
  const seatedGiftRecipients: FastGiftRecipient[] = useMemo(() => {
    if (!activePartyRoom?.id) return [];
    const seenIds = new Set<string>();
    const allSeated: FastGiftRecipient[] = [];

    // 1. Host (when present on Host throne)
    if (activePartyRoom.isHostPresent !== false && activePartyRoom.host?.id) {
      const host = activePartyRoom.host;
      seenIds.add(host.id);
      allSeated.push({
        id: host.id,
        displayName: host.displayName || 'Host',
        avatar: resolveStableUserAvatar(host.id, host.avatar),
        seatLabel: 'Host',
        isHost: true,
        vipTier: host.vipTier,
      });
    }

    // 2. VIP 1 Seat occupant
    if (vipGuestSeat.user?.id && !seenIds.has(vipGuestSeat.user.id)) {
      const vipUser = vipGuestSeat.user;
      seenIds.add(vipUser.id);
      allSeated.push({
        id: vipUser.id,
        displayName: vipUser.displayName || 'VIP Guest',
        avatar: resolveStableUserAvatar(vipUser.id, vipUser.avatar),
        seatLabel: 'VIP 1',
        vipTier: vipUser.vipTier,
      });
    }

    // 3. All occupied normal guest seats
    for (const seat of activeGuestSeats) {
      if (seat.user?.id && !seenIds.has(seat.user.id)) {
        seenIds.add(seat.user.id);
        allSeated.push({
          id: seat.user.id,
          displayName: seat.user.displayName || `Guest ${seat.seatIndex + 1}`,
          avatar: resolveStableUserAvatar(seat.user.id, seat.user.avatar),
          seatLabel: `Seat ${seat.seatIndex + 1}`,
          vipTier: seat.user.vipTier,
        });
      }
    }

    // Exclude self whenever there is at least one other seated participant so "Select All" never charges self
    const otherSeated = allSeated.filter((r) => r.id !== effectiveUserId);
    return otherSeated.length > 0 ? otherSeated : allSeated;
  }, [
    activePartyRoom?.id,
    activePartyRoom?.isHostPresent,
    activePartyRoom?.host,
    vipGuestSeat.user,
    activeGuestSeats,
    effectiveUserId,
    resolveStableUserAvatar,
  ]);

  // Automatically prune any user who leaves their seat or disconnects from selected gift recipients in real time
  useEffect(() => {
    const validIds = new Set(seatedGiftRecipients.map((r) => r.id));
    setSelectedGiftRecipientIds((prev) => {
      const next = prev.filter((id) => validIds.has(id));
      return next.length === prev.length ? prev : next;
    });
  }, [seatedGiftRecipients]);

  const handleToggleGiftRecipient = useCallback((userId: string) => {
    if (!userId) return;
    setGiftRecipientUser(null);
    setSelectedGiftRecipientIds((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  }, []);

  const handleToggleSelectAllGiftRecipients = useCallback(() => {
    setGiftRecipientUser(null);
    setSelectedGiftRecipientIds((prev) => {
      const allIds = seatedGiftRecipients.map((r) => r.id);
      if (allIds.length === 0) return [];
      const allSelected = allIds.every((id) => prev.includes(id));
      return allSelected ? [] : allIds;
    });
  }, [seatedGiftRecipients]);

  // Track previous seat occupancy per room so we trigger a subtle Web Audio 'pop-in'
  // whenever any empty seat becomes occupied (without bursting on initial room load or double-playing)
  const prevSeatOccupantsRef = useRef<{ roomId: string | null; occupants: Map<number, string | null> }>({
    roomId: null,
    occupants: new Map(),
  });
  const recentPoppedSeatsRef = useRef<Map<string, number>>(new Map());

  const triggerSeatPopInEffect = useCallback((seatIndex: number, occupantId: string, volume = 0.74) => {
    if (!isSpeakerOnRef.current) return;
    const now = Date.now();
    const dedupeKey = `${seatIndex}:${occupantId}`;
    const lastPlayedAt = recentPoppedSeatsRef.current.get(dedupeKey) || 0;
    if (now - lastPlayedAt < 1800) return;

    recentPoppedSeatsRef.current.set(dedupeKey, now);
    if (recentPoppedSeatsRef.current.size > 32) {
      for (const [k, ts] of recentPoppedSeatsRef.current.entries()) {
        if (now - ts > 3000) recentPoppedSeatsRef.current.delete(k);
      }
    }
    void audioManager.playSeatPopIn({ volume });
  }, []);

  // Keep userSeatIndex and host-locked mute/unmute state in sync with Firestore snapshot
  useEffect(() => {
    const currentRoomId = activePartyRoom?.id || null;
    if (!currentRoomId || !activePartyRoom?.seats) {
      setUserSeatIndex(null);
      wasHostMutedRef.current = false;
      wasSeatedRef.current = false;
      prevSeatOccupantsRef.current = { roomId: null, occupants: new Map() };
      return;
    }

    // Detect empty -> occupied transitions across normal + VIP seats for subtle pop-in SFX
    const nextOccupants = new Map<number, string | null>();
    for (const s of activePartyRoom.seats) {
      nextOccupants.set(Number(s.seatIndex), s.user?.id || null);
    }
    if (prevSeatOccupantsRef.current.roomId === currentRoomId) {
      let poppedInBatch = false;
      for (const [seatIdx, nextUid] of nextOccupants.entries()) {
        const prevUid = prevSeatOccupantsRef.current.occupants.get(seatIdx) ?? null;
        if (!prevUid && nextUid) {
          if (!poppedInBatch) {
            triggerSeatPopInEffect(
              seatIdx,
              nextUid,
              nextUid === effectiveUserId ? 0.76 : 0.52
            );
            poppedInBatch = true;
          } else {
            // Mark concurrent snapshot joins as seen so they don't re-trigger
            recentPoppedSeatsRef.current.set(`${seatIdx}:${nextUid}`, Date.now());
          }
        }
      }
    }
    prevSeatOccupantsRef.current = { roomId: currentRoomId, occupants: nextOccupants };

    const mySeat = activePartyRoom.seats.find((s: any) => s.user?.id === effectiveUserId);
    const isNowSeated = Boolean(mySeat);
    const justEnteredSeat = !wasSeatedRef.current && isNowSeated;
    setUserSeatIndex(mySeat ? Number(mySeat.seatIndex) : null);

    const isRoomHost = activePartyRoom.host?.id === effectiveUserId;
    const nowHostMuted = Boolean(mySeat?.isHostMuted);
    if (!isRoomHost) {
      if (!mySeat) {
        // Unseated viewers always stay primed muted so any seat tap/invite starts muted immediately
        if (!isMicMutedRef.current) {
          setIsMicMuted(true);
        }
        if (wasSeatedRef.current) {
          partyRtcRouter.toggleMicrophone(false);
        }
      } else if (justEnteredSeat) {
        // Newly seated user (tap or host invite) MUST start muted until they manually tap Unmute
        const initialSeatMuted = Boolean(mySeat.isMuted || mySeat.isHostMuted);
        setIsMicMuted(initialSeatMuted);
        partyRtcRouter.toggleMicrophone(!initialSeatMuted);
      } else if (nowHostMuted && !isMicMutedRef.current) {
        setIsMicMuted(true);
        partyRtcRouter.toggleMicrophone(false);
      } else if (wasHostMutedRef.current && !nowHostMuted) {
        const nextMuted = Boolean(mySeat.isMuted);
        setIsMicMuted(nextMuted);
        partyRtcRouter.toggleMicrophone(!nextMuted);
      }
    }
    wasHostMutedRef.current = nowHostMuted;
    wasSeatedRef.current = isNowSeated;
  }, [activePartyRoom?.id, activePartyRoom?.seats, effectiveUserId, triggerSeatPopInEffect]);

  // Guest seats occupancy and dynamic upgrade eligibility
  const occupiedGuestSeatsCount = useMemo(() => {
    return activeGuestSeats.filter((s) => s.user !== null).length;
  }, [activeGuestSeats]);

  const maxGuestSeats = getNormalSeatCountForLevel(partyLevel);
  const isRoomFull = occupiedGuestSeatsCount >= maxGuestSeats;
  const nextTargetTier = PARTY_TIER_SETTINGS.find((t) => t.level === partyLevel + 1) || null;
  const canHostUpgrade = Boolean(
    canModerate && nextTargetTier && (isHost ? currentUser.level : hostLevel) >= nextTargetTier.requiredLevel
  );

  const registerPartyAudioEl = useCallback((peerId: string, el: HTMLAudioElement | null) => {
    if (!el) {
      partyAudioElsRef.current.delete(peerId);
    } else {
      partyAudioElsRef.current.set(peerId, el);
    }
  }, []);

  const handleAutoplayStateChange = useCallback((blocked: boolean) => {
    setPartyAudioAutoplayBlocked(blocked);
  }, []);

  const unlockAllRemoteAudioPlayback = useCallback(async () => {
    partyRtcRouter.resumeAudioPlayback();
    void audioManager.unlock();
    const targets: HTMLAudioElement[] = [];
    partyAudioElsRef.current.forEach((audioEl) => {
      if (!audioEl || !audioEl.srcObject) return;
      audioEl.muted = !isSpeakerOnRef.current;
      audioEl.volume = isSpeakerOnRef.current ? 1 : 0;
      targets.push(audioEl);
    });
    if (targets.length === 0) {
      setPartyAudioAutoplayBlocked(false);
      return;
    }
    const results = await Promise.allSettled(targets.map((el) => el.play()));
    const anyRejected = results.some((r) => r.status === 'rejected');
    setPartyAudioAutoplayBlocked(anyRejected);
  }, []);

  // Helper to monotonically merge session-scoped per-user gift coin totals (never resets on seat moves/reconnects)
  const mergeRoomUserGiftCoins = useCallback((incoming?: Record<string, number> | null) => {
    if (!incoming || typeof incoming !== 'object') return;
    setRoomUserGiftCoins((prev) => {
      let changed = false;
      const next = { ...prev };
      for (const [uidKey, rawVal] of Object.entries(incoming)) {
        const cleanUid = String(uidKey || '').trim();
        const val = Math.max(0, Math.floor(Number(rawVal) || 0));
        if (!cleanUid || val <= 0) continue;
        if (val > (next[cleanUid] || 0)) {
          next[cleanUid] = val;
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, []);

  // Reset per-user gift coins ONLY when a completely new room or brand-new room sessionId begins,
  // and continuously hydrate from Firestore participantGiftCoins + seats snapshot within the session.
  useEffect(() => {
    const roomId = activePartyRoom?.id || '';
    const sessionKey = roomId ? `${roomId}:${activePartyRoom?.sessionId || 'default'}` : '';
    if (roomGiftCoinsSessionKeyRef.current !== sessionKey) {
      roomGiftCoinsSessionKeyRef.current = sessionKey;
      const seed: Record<string, number> = {};
      if (activePartyRoom?.participantGiftCoins && typeof activePartyRoom.participantGiftCoins === 'object') {
        for (const [k, v] of Object.entries(activePartyRoom.participantGiftCoins)) {
          const n = Math.max(0, Math.floor(Number(v) || 0));
          if (k && n > 0) seed[k] = n;
        }
      }
      for (const s of activePartyRoom?.seats || []) {
        const seatUid = s?.user?.id;
        const seatCoins = Math.max(0, Math.floor(Number(s?.receivedCoins) || 0));
        if (seatUid && seatCoins > (seed[seatUid] || 0)) {
          seed[seatUid] = seatCoins;
        }
      }
      setRoomUserGiftCoins(seed);
      return;
    }

    if (!roomId) return;
    const incoming: Record<string, number> = {};
    if (activePartyRoom?.participantGiftCoins && typeof activePartyRoom.participantGiftCoins === 'object') {
      for (const [k, v] of Object.entries(activePartyRoom.participantGiftCoins)) {
        const n = Math.max(0, Math.floor(Number(v) || 0));
        if (k && n > 0) incoming[k] = n;
      }
    }
    for (const s of activePartyRoom?.seats || []) {
      const seatUid = s?.user?.id;
      const seatCoins = Math.max(0, Math.floor(Number(s?.receivedCoins) || 0));
      if (seatUid && seatCoins > (incoming[seatUid] || 0)) {
        incoming[seatUid] = seatCoins;
      }
    }
    if (Object.keys(incoming).length > 0) {
      mergeRoomUserGiftCoins(incoming);
    }
  }, [
    activePartyRoom?.id,
    activePartyRoom?.sessionId,
    activePartyRoom?.participantGiftCoins,
    activePartyRoom?.seats,
    mergeRoomUserGiftCoins,
  ]);

  // Fallback reconciliation from current session's gift history messages (restores totals even on legacy sessions)
  const historyGiftCoinsByUserId = useMemo(() => {
    const totals: Record<string, number> = {};
    for (const item of chatItems) {
      if (item.type !== 'gift') continue;
      const recId = typeof (item as any).recipientId === 'string' ? String((item as any).recipientId).trim() : '';
      const rawCoins = Math.max(0, Math.floor(Number(item.giftCoins) || 0));
      const qty = Math.max(1, Math.floor(Number((item as any).quantity) || 1));
      if (!recId || rawCoins <= 0) continue;
      // Single-recipient gifts credit exact total; multi-recipient gifts credit per-recipient share to primary id
      const perTarget = qty > 1 ? Math.floor(rawCoins / qty) : rawCoins;
      if (perTarget > 0) {
        totals[recId] = (totals[recId] || 0) + perTarget;
      }
    }
    return totals;
  }, [chatItems]);

  const getUserSessionGiftCoins = useCallback(
    (userId?: string | null): number => {
      const uid = String(userId || '').trim();
      if (!uid) return 0;
      const fromState = Number(roomUserGiftCoins[uid]) || 0;
      const fromDoc = Number(activePartyRoom?.participantGiftCoins?.[uid]) || 0;
      const fromHistory = Number(historyGiftCoinsByUserId[uid]) || 0;
      return Math.max(0, fromState, fromDoc, fromHistory);
    },
    [roomUserGiftCoins, activePartyRoom?.participantGiftCoins, historyGiftCoinsByUserId]
  );

  const formatSeatGiftCoins = useCallback((coins: number): string => {
    const n = Math.max(0, Math.floor(Number(coins) || 0));
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 10_000) return `${(n / 1_000).toFixed(1)}k`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
    return String(n);
  }, []);

  // 1A. Dedicated Agora Voice Session Lifecycle (decoupled from WebSocket room membership so
  //     temporary voice reconnects NEVER call leavePartyRoom, NEVER release seats, and NEVER spam join/leave!)
  useEffect(() => {
    const roomId = activePartyRoom?.id;
    if (startupRetryTimerRef.current) {
      clearTimeout(startupRetryTimerRef.current);
      startupRetryTimerRef.current = null;
    }
    if (voiceReconnectTimerRef.current) {
      clearTimeout(voiceReconnectTimerRef.current);
      voiceReconnectTimerRef.current = null;
    }

    if (!roomId) {
      lastVoiceModeRef.current = null;
      startupAutoRetryKeyRef.current = '';
      startupAutoRetryCountRef.current = 0;
      voiceReconnectAttemptRef.current = 0;
      voiceHasConnectedRef.current = false;
      voiceParticipantsLoadedRef.current = false;
      setPartyVoiceError(null);
      setPartyVoiceReconnecting(null);
      setPartyAudioAutoplayBlocked(false);
      setIsHostMicMuted(false);
      setIsHostSpeaking(false);
      setIsSelfSpeaking(false);
      setRemotePartyStreams([]);
      setActiveVoiceParticipants([]);
      setRemoteSpeakingPeerIds(new Set());
      initialParticipantsSeededRef.current = false;
      lastSelfSpeakingSyncedRef.current = false;
      wasHostMutedRef.current = false;
      wasSeatedRef.current = false;
      return;
    }

    const sessionIdentityKey = `${roomId}:${effectiveUserId}`;
    if (startupAutoRetryKeyRef.current !== sessionIdentityKey) {
      startupAutoRetryKeyRef.current = sessionIdentityKey;
      startupAutoRetryCountRef.current = 0;
    }

    const isNewRoom = lastVoiceRoomIdRef.current !== roomId;
    lastVoiceRoomIdRef.current = roomId;
    const isUserHost = activePartyRoom.host?.id === effectiveUserId;
    const myInitialSeat = activePartyRoom.seats?.find((s: any) => s.user?.id === effectiveUserId);
    const isSeatedNow = Boolean(myInitialSeat) || userSeatIndexRef.current !== null;
    const initialCanSpeak = isUserHost || isSeatedNow;
    const initialMuted = isUserHost
      ? (isNewRoom ? false : isHostMicMuted)
      : myInitialSeat
        ? Boolean(myInitialSeat.isMuted || myInitialSeat.isHostMuted)
        : true;

    let cancelled = false;
    if (voiceReconnectTimerRef.current) {
      clearTimeout(voiceReconnectTimerRef.current);
      voiceReconnectTimerRef.current = null;
    }
    if (isNewRoom) {
      setIsHostMicMuted(false);
    }
    voiceHasConnectedRef.current = false;
    voiceParticipantsLoadedRef.current = false;
    initialParticipantsSeededRef.current = false;
    notifiedJoinTimestampsRef.current.clear();
    lastSyncedViewerCountRef.current = -1;
    lastSelfSpeakingSyncedRef.current = false;
    setJoinNotification(null);

    // Record initial voice state so Effect #2 does not redundantly re-trigger startup
    lastVoiceModeRef.current = {
      key: sessionIdentityKey,
      canSpeak: initialCanSpeak,
      muted: initialMuted,
    };

    setPartyVoiceError(null);
    setPartyVoiceReconnecting('Connecting Party Voice…');
    partyRtcRouter
      .startPartyVoice(roomId, effectiveUserId, initialMuted, !initialCanSpeak, {
        preferredEngine: activePartyRoom.rtcEngine,
        profile: {
          userId: effectiveUserId,
          uniqueId: currentUser.uniqueId || effectiveUserId,
          displayName: currentUser.displayName,
          avatar: currentUser.avatar,
          level: currentUser.level,
          vipTier: currentUser.vipTier,
          countryFlag: currentUser.countryFlag,
          isHost: isUserHost,
        },
        roomParticipants: [
          ...(activePartyRoom.host?.id ? [{ userId: activePartyRoom.host.id, uniqueId: activePartyRoom.host.uniqueId || activePartyRoom.host.id, displayName: activePartyRoom.host.displayName, avatar: activePartyRoom.host.avatar, level: activePartyRoom.host.level, vipTier: activePartyRoom.host.vipTier, isHost: true }] : []),
          ...((activePartyRoom.seats || []).filter((seat: any) => seat?.user?.id).map((seat: any) => ({ userId: seat.user.id, uniqueId: seat.user.uniqueId || seat.user.id, displayName: seat.user.displayName, avatar: seat.user.avatar, level: seat.user.level, vipTier: seat.user.vipTier, isHost: false }))),
        ],
        onError: (err) => {
          if (cancelled) return;
          if (err?.code === 'USER_RESTRICTED') {
            setPartyVoiceReconnecting(null);
            showToast(err?.message || 'Unable to access this Party Room.');
            closePartyRoom(false);
            return;
          }
          if (err?.code === 'AGORA_NOT_CONFIGURED') {
            setPartyVoiceReconnecting(null);
            setPartyVoiceError(err?.message || 'Party voice server is not configured.');
            return;
          }
          console.warn('[Party Voice] Agora event notice:', err);
        },
        onConnectionStateChange: (connState) => {
          if (cancelled) return;
          if (connState === 'connected') {
            voiceHasConnectedRef.current = true;
            voiceReconnectAttemptRef.current = 0;
            if (voiceReconnectTimerRef.current) {
              clearTimeout(voiceReconnectTimerRef.current);
              voiceReconnectTimerRef.current = null;
            }
            setPartyVoiceReconnecting(null);
            setPartyVoiceError(null);
          } else if (connState === 'connecting') {
            // Only show status pill before initial connection; never spam once connected
            if (!voiceHasConnectedRef.current) {
              setPartyVoiceReconnecting('Connecting…');
            }
            setPartyVoiceError(null);
          } else if (connState === 'reconnecting') {
            setPartyVoiceReconnecting('Reconnecting…');
            setPartyVoiceError(null);
          } else if (connState === 'failed' || connState === 'disconnected') {
            // Keep clean auto-reconnecting silently instead of spamming red error banners at top of room
            setPartyVoiceError(null);
            setPartyVoiceReconnecting('Reconnecting…');
            if (!voiceReconnectTimerRef.current) {
              voiceReconnectTimerRef.current = setTimeout(() => {
                voiceReconnectTimerRef.current = null;
                if (!cancelled && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
                  setPartyVoiceRetryToken((prev) => prev + 1);
                }
              }, 3500);
            }
          }
        },
        onSpeakingChange: (localSpeakingNow, remoteSpeakingSet) => {
          if (cancelled) return;
          if (isUserHost) {
            setIsHostSpeaking(!isHostMicMutedRef.current && localSpeakingNow);
            setIsSelfSpeaking(false);
          } else {
            setIsSelfSpeaking(userSeatIndexRef.current !== null && !isMicMutedRef.current && localSpeakingNow);
            setIsHostSpeaking(false);
          }
          setRemoteSpeakingPeerIds((prev) => {
            if (prev.size === remoteSpeakingSet.size && Array.from(remoteSpeakingSet).every((id) => prev.has(id))) {
              return prev;
            }
            return new Set(remoteSpeakingSet);
          });
        },
        onParticipantsChange: (participants) => {
          if (cancelled) return;
          voiceParticipantsLoadedRef.current = true;
          setActiveVoiceParticipants(participants);
          // Audio participant callbacks update voice/speaking presence ONLY —
          // NEVER trigger entry animations from Agora participant refreshes or seat switches.
          if (!initialParticipantsSeededRef.current) {
            initialParticipantsSeededRef.current = true;
          }
        },
      })
      .then(() => {
        if (cancelled) return;
        setPartyVoiceReconnecting(null);
        setPartyVoiceError(null);
      })
      .catch((error: any) => {
        if (cancelled) return;
        setPartyVoiceReconnecting(null);
        if (error?.code === 'MIC_PERMISSION_REQUIRED' || error?.name === 'NotAllowedError') {
          if (isUserHost) {
            setIsHostMicMuted(true);
          } else if (isSeatedNow) {
            setIsMicMuted(true);
          }
          showToast('Microphone permission denied — listening safely with mic muted 🔇');
          setPartyVoiceError('Microphone permission is disabled. Enable Microphone in Settings to speak.');
          return;
        }
        if (error?.code === 'USER_RESTRICTED') {
          showToast(error?.message || 'Unable to access this Party Room.');
          closePartyRoom(false);
          return;
        }
        if (error?.code === 'AGORA_NOT_CONFIGURED' || error?.status === 503) {
          console.warn('[Party Voice] Agora backend unavailable:', error?.message || error);
          setPartyVoiceError(error?.message || 'Party Voice service is temporarily unavailable.');
          return;
        }

        const isRetryableStartup =
          (!error?.nonRetryable || error?.code === 'ROOM_NOT_FOUND') &&
          (error?.code === 'ROOM_NOT_FOUND' ||
            error?.code === 'AGORA_BACKEND_UNREACHABLE' ||
            error?.code === 'SFU_BACKEND_UNREACHABLE' ||
            error?.code === 'AGORA_TOKEN_FAILED' ||
            (typeof error?.status === 'number' && error.status >= 500));

        if (isRetryableStartup && startupAutoRetryCountRef.current < 4) {
          startupAutoRetryCountRef.current += 1;
          setPartyVoiceReconnecting('Reconnecting…');
          startupRetryTimerRef.current = setTimeout(() => {
            startupRetryTimerRef.current = null;
            if (!cancelled) {
              setPartyVoiceRetryToken((prev) => prev + 1);
            }
          }, Math.min(8000, 1800 * startupAutoRetryCountRef.current));
          return;
        }

        console.warn('[Party Voice] Unable to start Agora session:', error?.message || error);
        setPartyVoiceReconnecting('Reconnecting…');
        startupRetryTimerRef.current = setTimeout(() => {
          startupRetryTimerRef.current = null;
          if (!cancelled && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
            setPartyVoiceRetryToken((prev) => prev + 1);
          }
        }, 5000);
      });

    return () => {
      cancelled = true;
      if (startupRetryTimerRef.current) {
        clearTimeout(startupRetryTimerRef.current);
        startupRetryTimerRef.current = null;
      }
      if (voiceReconnectTimerRef.current) {
        clearTimeout(voiceReconnectTimerRef.current);
        voiceReconnectTimerRef.current = null;
      }
    };
  }, [activePartyRoom?.id, activePartyRoom?.sessionId, effectiveUserId, partyVoiceRetryToken]);

  // 1B. WebSocket Room Presence, Seat Sync & Background Lifecycle (STRICTLY scoped to room join/exit —
  //     NEVER re-runs or leaves the room when Agora voice retries!)
  useEffect(() => {
    const roomId = activePartyRoom?.id;
    if (!roomId) {
      setWsPartyViewers([]);
      setWsPartyViewerCount(0);
      setJoinNotification(null);
      notifiedJoinTimestampsRef.current.clear();
      seenJoinSessionIdsRef.current.clear();
      activePresentUserIdsRef.current.clear();
      seenPresenceCommentKeysRef.current.clear();
      selfEntryPlayedRoomRef.current = '';
      lastSyncedViewerCountRef.current = -1;
      return;
    }

    let cancelled = false;
    const isUserHost = activePartyRoom.host?.id === effectiveUserId;
    const roomSessionId = activePartyRoom?.sessionId || undefined;
    const wsJoinProfile: RealtimeViewerProfile = {
      id: effectiveUserId,
      uniqueId: currentUser.uniqueId || effectiveUserId,
      username: currentUser.username || currentUser.displayName,
      displayName: currentUser.displayName,
      avatar: currentUser.avatar,
      level: currentUser.level,
      vipTier: currentUser.vipTier,
      countryFlag: currentUser.countryFlag,
      isVerified: currentUser.isVerified,
      isHost: isUserHost,
      joinedAtMs: Date.now(),
    };
    partyRoomDataService.joinPartyRoom(roomId, wsJoinProfile, 0, roomSessionId);
    wsViewersSeededRef.current = false;
    seenPartyWelcomeIdsRef.current = new Set([effectiveUserId]);

    const postPartyAiWelcome = (targetName: string, targetUid: string, isSelf: boolean, vipTier = 0) => {
      if (!GEMINI_CHATBOT_ENABLED) return;
      const welcomeKey = `party:${roomId}:${roomSessionId || 'live'}:${targetUid}`;
      if (hasWelcomedInSession(welcomeKey)) return;
      if (!isSelf) {
        const now = Date.now();
        if (now - lastPartyRemoteWelcomeAtRef.current < 8000) return;
        lastPartyRemoteWelcomeAtRef.current = now;
      }
      markWelcomedInSession(welcomeKey);
      requestGeminiWelcome({
        userName: targetName || 'Guest',
        roomType: 'party',
        roomTitle: activePartyRoom.title || '',
        hostName: activePartyRoom.host?.displayName || '',
        isSelf,
        vipTier,
      })
        .then(({ text }) => {
          if (cancelled || !text) return;
          const nowMs = Date.now();
          setChatItems((prev) => [
            ...prev.slice(-149),
            {
              id: `ai_party_welcome_${roomId}_${targetUid}_${nowMs}`,
              sender: {
                id: GEMINI_ASSISTANT_USER_ID,
                displayName: GEMINI_ASSISTANT_NAME,
                avatar: GEMINI_ASSISTANT_AVATAR,
                vipTier: 0,
                level: 0,
                isHost: false,
              },
              text,
              type: 'system',
              timestamp: new Date(nowMs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              isAiBot: true,
              createdAtMs: nowMs,
            },
          ]);
        })
        .catch((err) => {
          console.warn('[Gemini Party Welcome]', err?.message || err);
        });
    };

    // Welcome the current user automatically on entering the Party Room
    postPartyAiWelcome(currentUser.displayName || 'Guest', effectiveUserId, true, currentUser.vipTier ?? 0);

    // Announce high-tier self arrival ONCE per room entry (never replay on voice retries, reconnects, or seat switches)
    const selfVipTier = Number(currentUser.vipTier || 0);
    const selfEntryKey = `${roomId}:${effectiveUserId}`;
    if (selfVipTier >= VIP_ENTRY_MIN_TIER && selfEntryPlayedRoomRef.current !== selfEntryKey) {
      selfEntryPlayedRoomRef.current = selfEntryKey;
      const joinTs = Date.now();
      const localSelfJoinId = `self_${roomId}_${effectiveUserId}_${joinTs}`;
      activePresentUserIdsRef.current.add(effectiveUserId);
      enqueueVipEntry(
        {
          id: localSelfJoinId,
          roomId,
          userId: effectiveUserId,
          displayName: currentUser.displayName || 'VIP Member',
          avatar: safeImageSrc(currentUser.avatar, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL,
          vipTier: selfVipTier,
          level: Number(currentUser.level || 0),
          isHost: isUserHost,
          timestamp: joinTs,
        },
        { joinSessionId: localSelfJoinId }
      );
      // Note: Remote peers receive authoritative `room:user_joined` from the WebSocket server
      // with a unique `joinSessionId`, so we do NOT emit redundant unversioned `vip_entry` signals
      // that could replay on retries or reconnects.
    }

    const resolveCachedAvatarLive = (uid?: string | null, rawAvatar?: string | null): string => {
      if (isValidAvatarUrl(rawAvatar)) {
        const clean = String(rawAvatar).trim();
        if (uid) knownAvatarByUserIdRef.current.set(uid, clean);
        return clean;
      }
      if (uid) {
        const cached = knownAvatarByUserIdRef.current.get(uid);
        if (isValidAvatarUrl(cached)) return cached!;
      }
      return DEFAULT_AVATAR_URL;
    };

    const appendRoomPresenceComment = (
      kind: 'join' | 'leave',
      userInfo: { id: string; displayName: string; avatar?: string; vipTier?: number; level?: number; isHost?: boolean },
      dedupKey: string
    ) => {
      if (!userInfo?.id || !dedupKey) return;
      if (seenPresenceCommentKeysRef.current.has(dedupKey)) return;
      seenPresenceCommentKeysRef.current.add(dedupKey);
      if (seenPresenceCommentKeysRef.current.size > 600) {
        const oldestKey = seenPresenceCommentKeysRef.current.values().next().value;
        if (oldestKey) seenPresenceCommentKeysRef.current.delete(oldestKey);
      }
      const nowMs = Date.now();
      const resolvedAvatar = resolveCachedAvatarLive(userInfo.id, userInfo.avatar);
      setChatItems((prev) => [
        ...prev.slice(-149),
        {
          id: `presence_${kind}_${userInfo.id}_${nowMs}_${Math.random().toString(36).slice(2, 6)}`,
          sender: {
            id: userInfo.id,
            displayName: userInfo.displayName || 'Guest',
            avatar: resolvedAvatar,
            vipTier: Number(userInfo.vipTier || 0),
            level: Number(userInfo.level || 0),
            isHost: Boolean(userInfo.isHost),
          },
          text: kind === 'join' ? 'joined the room.' : 'left the room.',
          type: 'system',
          systemEvent: kind,
          timestamp: new Date(nowMs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          createdAtMs: nowMs,
        },
      ]);
    };
    appendRoomPresenceCommentRef.current = appendRoomPresenceComment;

    const unsubWsPartyRoom = partyRoomDataService.subscribeRoomBatch(roomId, (events) => {
      if (cancelled) return;
      let latestViewers: RealtimeViewerProfile[] | null = null;
      let latestViewerCount: number | null = null;
      let sawStateInit = false;

      for (const ev of events) {
        if (roomSessionId && ev.roomSessionId && ev.roomSessionId !== roomSessionId) continue;

        if (ev.type === 'room:state_init') {
          latestViewers = Array.isArray(ev.viewers) ? ev.viewers : [];
          latestViewerCount = typeof ev.count === 'number' ? ev.count : latestViewers.length;
          sawStateInit = true;
          if (ev.joinSessionId) {
            seenJoinSessionIdsRef.current.add(`js:${ev.joinSessionId}`);
          }
          // Immediately hydrate authoritative seats & session gift coins on initial join & reconnect
          if (ev.participantGiftCoins && typeof ev.participantGiftCoins === 'object') {
            mergeRoomUserGiftCoins(ev.participantGiftCoins);
          }
          if (Array.isArray(ev.seats) && ev.seats.length > 0) {
            applyAuthoritativePartySeats(
              roomId,
              ev.seats,
              Number(ev.seatVersion || 0),
              ev.participantGiftCoins
            );
          }
        } else if (ev.type === 'room:seat_update' && ev.roomId === roomId) {
          // Real-time sub-100ms seat update broadcast from WebSocket server
          if (ev.participantGiftCoins && typeof ev.participantGiftCoins === 'object') {
            mergeRoomUserGiftCoins(ev.participantGiftCoins);
          }
          if (Array.isArray(ev.seats)) {
            applyAuthoritativePartySeats(
              roomId,
              ev.seats,
              Number(ev.seatVersion || 0),
              ev.participantGiftCoins
            );
          }
        } else if (ev.type === 'room:gift_coins' && ev.roomId === roomId) {
          // Real-time per-user session gift coins update for Host, VIP 1, and seated guests
          if (ev.participantGiftCoins && typeof ev.participantGiftCoins === 'object') {
            mergeRoomUserGiftCoins(ev.participantGiftCoins);
          }
        } else if (ev.type === 'room:viewers') {
          // Viewer roster snapshot updates ONLY list & count — NEVER replays entry animations!
          latestViewers = Array.isArray(ev.viewers) ? ev.viewers : [];
          latestViewerCount = typeof ev.count === 'number' ? ev.count : latestViewers.length;
        } else if (ev.type === 'room:user_joined' && ev.roomId === roomId) {
          const joinedUser = ev.user;
          const joinSessionId = String(ev.joinSessionId || '').trim();
          if (typeof ev.count === 'number') {
            latestViewerCount = ev.count;
          }
          if (joinedUser?.id) {
            cacheKnownUserProfile(joinedUser);
            setWsPartyViewers((prev) => {
              const filtered = prev.filter((v) => v.id !== joinedUser.id);
              return [joinedUser, ...filtered].slice(0, 80);
            });
            const alreadyPresent = activePresentUserIdsRef.current.has(joinedUser.id);
            const alreadySeenSession = joinSessionId
              ? seenJoinSessionIdsRef.current.has(`js:${joinSessionId}`)
              : false;
            activePresentUserIdsRef.current.add(joinedUser.id);

            if (joinedUser.id !== effectiveUserId && !alreadyPresent && !alreadySeenSession) {
              const nowMs = Date.now();
              if (joinSessionId) {
                seenJoinSessionIdsRef.current.add(`js:${joinSessionId}`);
              }
              const joinedVipTier = Number(joinedUser.vipTier || 0);
              if (!seenPartyWelcomeIdsRef.current.has(joinedUser.id)) {
                seenPartyWelcomeIdsRef.current.add(joinedUser.id);
                postPartyAiWelcome(joinedUser.displayName || 'Guest', joinedUser.id, false, joinedVipTier);
              }
              // Post matching "<Username> joined the room." notice in comment stream
              appendRoomPresenceComment(
                'join',
                {
                  id: joinedUser.id,
                  displayName: joinedUser.displayName || 'Guest',
                  avatar: joinedUser.avatar,
                  vipTier: joinedVipTier,
                  level: Number(joinedUser.level || 0),
                  isHost: Boolean(joinedUser.isHost),
                },
                `join:${joinSessionId || `${joinedUser.id}:${nowMs}`}`
              );
              if (joinedVipTier >= VIP_ENTRY_MIN_TIER) {
                enqueueVipEntry(
                  {
                    id: joinSessionId ? `vip_join_${joinSessionId}` : `vip_join_${roomId}_${joinedUser.id}_${nowMs}`,
                    roomId,
                    userId: joinedUser.id,
                    displayName: joinedUser.displayName || 'VIP Guest',
                    avatar: resolveCachedAvatarLive(joinedUser.id, joinedUser.avatar),
                    vipTier: joinedVipTier,
                    level: Number(joinedUser.level || 0),
                    isHost: Boolean(joinedUser.isHost),
                    timestamp: nowMs,
                  },
                  { joinSessionId: joinSessionId || undefined }
                );
              } else {
                if (joinNotificationTimerRef.current) {
                  clearTimeout(joinNotificationTimerRef.current);
                }
                setJoinNotification({
                  id: joinSessionId || `${joinedUser.id}_${nowMs}`,
                  name: joinedUser.displayName || 'New Guest',
                });
                joinNotificationTimerRef.current = setTimeout(() => {
                  setJoinNotification(null);
                  joinNotificationTimerRef.current = null;
                }, 3500);
              }
            }
          }
        } else if (ev.type === 'room:user_left' && ev.roomId === roomId) {
          if (typeof ev.count === 'number') {
            latestViewerCount = ev.count;
          }
          if (ev.userId) {
            const isConfirmedDeparture = Boolean(ev.explicit || ev.confirmedLeave);
            setWsPartyViewers((prev) => prev.filter((v) => v.id !== ev.userId));
            // Immediately drop departed user from live voice participants so viewer list & count stay real-time
            setActiveVoiceParticipants((prev) => prev.filter((p) => p.userId !== ev.userId));
            seatFirstMissingAtRef.current.delete(ev.userId);
            // Only clear presence & emit leave notification on confirmed departure (explicit leave
            // OR grace-expired disconnect) so brief network hiccups NEVER spam leave notices or replay VIP entry,
            // while a genuine leave/disconnect + rejoin plays VIP entry once again!
            if (isConfirmedDeparture) {
              activePresentUserIdsRef.current.delete(ev.userId);
              seenPartyWelcomeIdsRef.current.delete(ev.userId);
              if (ev.userId !== effectiveUserId) {
                const cachedProfile = knownProfileByUserIdRef.current.get(ev.userId);
                const seatedEntry = (activePartyRoomRef.current?.seats || []).find(
                  (s: any) => s?.user?.id === ev.userId
                );
                const resolvedName =
                  (typeof ev.displayName === 'string' && ev.displayName.trim()) ||
                  seatedEntry?.user?.displayName ||
                  cachedProfile?.displayName ||
                  'Guest';
                const leaveKey = ev.joinSessionId
                  ? `leave:${ev.userId}:${ev.joinSessionId}`
                  : `leave:${ev.userId}:${Math.floor((ev.ts || Date.now()) / 2000)}`;
                appendRoomPresenceComment(
                  'leave',
                  {
                    id: ev.userId,
                    displayName: resolvedName,
                    avatar: ev.avatar || seatedEntry?.user?.avatar || cachedProfile?.avatar || '',
                    vipTier: typeof ev.vipTier === 'number' ? ev.vipTier : cachedProfile?.vipTier,
                    level: typeof ev.level === 'number' ? ev.level : cachedProfile?.level,
                    isHost: typeof ev.isHost === 'boolean' ? ev.isHost : cachedProfile?.isHost,
                  },
                  leaveKey
                );
                // Always clear any Firestore seat held by the departed user (even if WS cache restarted)
                const hasFirestoreSeat = Boolean(seatedEntry);
                const canCleanSeat =
                  isUserHost ||
                  canModerateRef.current ||
                  activePartyRoomRef.current?.actingHostId === effectiveUserId;
                if ((ev.seatReleased || hasFirestoreSeat) && canCleanSeat) {
                  deleteDoc(doc(db, 'partyRooms', roomId, 'voiceParticipants', ev.userId)).catch(() => {});
                  releaseDisconnectedPartyUserSeatAtomic(roomId, ev.userId)
                    .then((res) => {
                      if (res?.success && Array.isArray(res.seats) && typeof res.seatVersion === 'number') {
                        realtimeSocket.syncPartySeats(roomId, res.seats, res.seatVersion);
                      }
                    })
                    .catch(() => {});
                }
              }
            }
          }
        } else if (
          ev.type === 'room:signal' &&
          ev.roomId === roomId &&
          ev.signal?.type === 'vip_entry' &&
          ev.senderId !== effectiveUserId
        ) {
          // Legacy client fallback ONLY: ignore if user is already present in room or already seen
          const sig = ev.signal;
          const sigVipTier = Number(sig.vipTier || 0);
          const sigUserId = String(sig.userId || ev.senderId || '');
          const sigJoinId = typeof sig.joinSessionId === 'string' ? sig.joinSessionId : '';
          if (
            sigUserId &&
            sigVipTier >= VIP_ENTRY_MIN_TIER &&
            !activePresentUserIdsRef.current.has(sigUserId)
          ) {
            const localNow = Date.now();
            activePresentUserIdsRef.current.add(sigUserId);
            enqueueVipEntry(
              {
                id: sigJoinId ? `vip_sig_${sigJoinId}` : `vip_sig_${roomId}_${sigUserId}_${localNow}`,
                roomId,
                userId: sigUserId,
                displayName: String(sig.displayName || 'VIP Guest'),
                avatar: safeImageSrc(sig.avatar, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL,
                vipTier: sigVipTier,
                level: Number(sig.level || 0),
                isHost: Boolean(sig.isHost),
                timestamp: localNow,
              },
              { joinSessionId: sigJoinId || `legacy_${roomId}_${sigUserId}` }
            );
          }
        } else if (
          ev.type === 'room:signal' &&
          ev.roomId === roomId &&
          ev.signal?.type === 'gift_combo' &&
          ev.senderId !== effectiveUserId
        ) {
          const sig = ev.signal;
          const localNow = Date.now();
          const wsEventId =
            String(sig.eventId || '').trim() || `party_ws_gift_${roomId}_${ev.senderId}_${localNow}`;
          if (Array.isArray(sig.mergedEventIds)) {
            sig.mergedEventIds.forEach((mid: unknown) => {
              const cleanMid = String(mid || '').trim();
              if (cleanMid) seenPartyGiftEventIdsRef.current.add(cleanMid);
            });
          }
          // Live WebSocket room signals are never replayed from history — never drop due to device clock skew!
          if (sig.gift && !seenPartyGiftEventIdsRef.current.has(wsEventId)) {
            seenPartyGiftEventIdsRef.current.add(wsEventId);
            const incomingGift = sig.gift as Gift;
            const resolvedGift = resolveGiftWithOfficialCatalog(
              { gift: incomingGift },
              publishedCatalogGiftsRef.current
            );
            enqueuePartyGiftAnimation({
              id: wsEventId,
              gift: resolvedGift,
              senderName: String(sig.senderName || 'Guest'),
              senderAvatar: sig.senderAvatar ? String(sig.senderAvatar) : undefined,
              senderVipTier: Number(sig.senderVipTier || 1),
              recipientName: String(sig.recipientName || activePartyRoom.host.displayName || 'Host'),
              comboCount: Number(sig.comboCount || 1),
              quantity: Number(sig.quantity || 1),
              timestamp: localNow,
              roomId,
            });
          }
        } else if (
          ev.type === 'room:signal' &&
          ev.roomId === roomId &&
          ev.signal?.type === 'party_music_sync' &&
          ev.senderId !== effectiveUserId
        ) {
          const sig = ev.signal;
          const sigTrack =
            sig.track && typeof sig.track === 'object' && sig.track.id
              ? (sig.track as PartyMusicTrack)
              : null;
          lastMusicSignalAtRef.current = Number(sig.sentAtMs || Date.now());
          setActiveMusicTrack(sigTrack);
          setIsMusicPlaying(Boolean(sig.isPlaying && sigTrack));
          setMusicStartedAtMs(Number(sig.startedAtMs || Date.now()));
          setMusicPositionSec(Math.max(0, Number(sig.positionSec) || 0));
          if (Array.isArray(sig.queue)) {
            setMusicQueue((sig.queue as PartyMusicTrack[]).slice(0, 15));
          }
          if (typeof sig.loop === 'boolean') {
            setMusicLoop(sig.loop);
          }
          if (typeof sig.updatedBy === 'string') {
            setMusicUpdatedBy(sig.updatedBy);
          }
        } else if (
          ev.type === 'room:signal' &&
          ev.roomId === roomId &&
          ev.signal?.type === 'party_music_request' &&
          ev.senderId !== effectiveUserId
        ) {
          const sig = ev.signal;
          const reqTrack =
            sig.track && typeof sig.track === 'object' && sig.track.id
              ? (sig.track as PartyMusicTrack)
              : null;
          if (reqTrack) {
            const reqId = String(sig.requestId || `mreq_${ev.senderId}_${Date.now()}`);
            const reqName = String(sig.requesterName || 'Guest');
            setSongRequests((prev) => {
              if (prev.some((r) => r.id === reqId)) return prev;
              return [
                {
                  id: reqId,
                  track: reqTrack,
                  requesterId: String(sig.requesterId || ev.senderId || ''),
                  requesterName: reqName,
                  requestedAtMs: Number(sig.requestedAtMs || Date.now()),
                },
                ...prev,
              ].slice(0, 12);
            });
            if (canModerateRef.current) {
              showToast(`🎵 ${reqName} requested: ${reqTrack.title}`);
            }
          }
        } else if (
          ev.type === 'room:signal' &&
          ev.roomId === roomId &&
          ev.signal?.type === 'party_title_updated'
        ) {
          const nextTitle = typeof ev.signal.title === 'string' ? ev.signal.title.trim().slice(0, 60) : '';
          if (nextTitle) {
            setLiveRoomTitleOverride(nextTitle);
          }
        } else if (
          ev.type === 'room:signal' &&
          ev.roomId === roomId &&
          ev.signal?.type === 'party_ownership_transferred'
        ) {
          const actingName =
            typeof ev.signal.actingHostName === 'string' && ev.signal.actingHostName.trim()
              ? ev.signal.actingHostName.trim()
              : 'Acting Host';
          const isMeActing = ev.signal.actingHostId === effectiveUserId;
          showToast(
            isMeActing
              ? '👑 You are now temporarily managing this room while Host is away!'
              : `👑 Host is away — ${actingName} is now managing the room`
          );
          setChatItems((prev) => [
            ...prev,
            {
              id: `sys_own_xfer_${Date.now()}`,
              sender: { displayName: 'System', avatar: '', isHost: false },
              text: isMeActing
                ? '👑 Room Owner stepped out. You now have temporary room management controls until they return!'
                : `👑 Room Owner stepped out. ${actingName} is temporarily managing the room — party stays live!`,
              type: 'system',
            },
          ]);
        } else if (
          ev.type === 'room:signal' &&
          ev.roomId === roomId &&
          ev.signal?.type === 'party_owner_returned'
        ) {
          const hostName =
            typeof ev.signal.hostName === 'string' && ev.signal.hostName.trim()
              ? ev.signal.hostName.trim()
              : activePartyRoom.host.displayName || 'Host';
          if (ev.senderId !== effectiveUserId) {
            showToast(`👑 ${hostName} returned and resumed room ownership!`);
          }
          setChatItems((prev) => [
            ...prev,
            {
              id: `sys_own_ret_${Date.now()}`,
              sender: { displayName: 'System', avatar: '', isHost: false },
              text: `👑 Room Owner ${hostName} returned and resumed full room control!`,
              type: 'system',
            },
          ]);
        } else if (
          ev.type === 'room:signal' &&
          ev.roomId === roomId &&
          ev.signal?.type === 'seat_invite' &&
          ev.signal?.targetUserId === effectiveUserId
        ) {
          const sig = ev.signal;
          const seatIdx = Number(sig.seatIndex);
          if (Number.isFinite(seatIdx)) {
            setIncomingSeatInvite({
              inviteId: String(sig.inviteId || `inv_${Date.now()}`),
              seatIndex: seatIdx,
              isVipSeat: Boolean(sig.isVipSeat || seatIdx === VIP_GUEST_SEAT_INDEX),
              inviterId: String(sig.inviterId || ev.senderId || ''),
              inviterName: String(sig.inviterName || activePartyRoom.host.displayName || 'Host'),
              inviterAvatar: String(sig.inviterAvatar || activePartyRoom.host.avatar || DEFAULT_AVATAR_URL),
              expiresAtMs:
                typeof sig.expiresAtMs === 'number' && sig.expiresAtMs > Date.now()
                  ? sig.expiresAtMs
                  : Date.now() + 30_000,
            });
          }
        } else if (
          ev.type === 'room:signal' &&
          ev.roomId === roomId &&
          ev.signal?.type === 'seat_invite_response'
        ) {
          const sig = ev.signal;
          const targetName = String(sig.targetName || 'Guest');
          const seatLabel = sig.isVipSeat ? 'VIP 1' : `Seat #${Number(sig.seatIndex) + 1}`;
          if (sig.status === 'accepted') {
            if (sig.inviterId === effectiveUserId) {
              showToast(`✅ ${targetName} accepted your ${seatLabel} invitation!`);
            }
            setChatItems((prev) => [
              ...prev,
              {
                id: `sys_inv_acc_${Date.now()}`,
                sender: { displayName: 'System', avatar: '', isHost: false },
                text: `🎙️ ${targetName} accepted the invitation and joined ${seatLabel}!`,
                type: 'system',
              },
            ]);
          } else if (sig.status === 'rejected' && sig.inviterId === effectiveUserId) {
            showToast(`❌ ${targetName} declined your ${seatLabel} invitation`);
          }
        } else if (
          ev.type === 'room:signal' &&
          ev.roomId === roomId &&
          ev.signal?.type === 'party_seat_emoji' &&
          ev.senderId !== effectiveUserId
        ) {
          const sig = ev.signal;
          const eventId = String(sig.eventId || `se_ws_${ev.senderId}_${Date.now()}`);
          const seatKey = String(sig.seatKey || '');
          const emoji = String(sig.emoji || '').slice(0, 8);
          if (seatKey && emoji && !seenSeatEmojiIdsRef.current.has(eventId)) {
            seenSeatEmojiIdsRef.current.add(eventId);
            const item: ActiveSeatEmoji = {
              eventId,
              seatKey,
              emoji,
              senderName: typeof sig.senderName === 'string' ? sig.senderName : undefined,
              createdAtMs: Number(sig.createdAtMs || Date.now()),
            };
            setActiveSeatEmojis((prev) => [...prev.slice(-17), item]);
            window.setTimeout(() => {
              setActiveSeatEmojis((prev) => prev.filter((e) => e.eventId !== eventId));
            }, 2200);
          }
        } else if (
          ev.type === 'room:signal' &&
          ev.roomId === roomId &&
          ev.signal?.type === 'party_background_sync' &&
          ev.senderId !== effectiveUserId
        ) {
          const sig = ev.signal;
          const sigUpdatedAtMs = Math.max(Date.now(), Number(sig.updatedAtMs || 0));
          lastBgSignalAtRef.current = sigUpdatedAtMs;
          let resolvedCustomBg: string | undefined;
          if (typeof sig.customBackgroundUrl === 'string') {
            const url = sig.customBackgroundUrl.trim();
            resolvedCustomBg = url ? resolvePartyMediaUrl(url) : '';
            setCustomPartyBg(resolvedCustomBg || null);
          }
          let resolvedTheme: PartyBackgroundTheme | undefined;
          if (isValidPartyBackgroundTheme(sig.backgroundTheme)) {
            resolvedTheme = sig.backgroundTheme;
            setRoomBackground(resolvedTheme);
          }
          updateActivePartyRoomBackground(roomId, {
            ...(resolvedTheme ? { backgroundTheme: resolvedTheme } : {}),
            ...(resolvedCustomBg !== undefined ? { customBackgroundUrl: resolvedCustomBg } : {}),
            backgroundUpdatedAtMs: sigUpdatedAtMs,
          });
        } else if (
          ev.type === 'room:signal' &&
          ev.roomId === roomId &&
          ev.signal?.type === 'party_moderators_sync' &&
          ev.senderId !== effectiveUserId
        ) {
          if (Array.isArray(ev.signal.moderatorIds)) {
            setModeratorIds(ev.signal.moderatorIds.filter((id: any) => typeof id === 'string').slice(0, 10));
          }
        } else if (ev.type === 'room:access_denied' && ev.roomId === roomId) {
          if (activePartyRoom.host?.id !== effectiveUserId) {
            showToast('Password verification required to join this Private Room 🔒');
            const roomSnapshot = activePartyRoom;
            closePartyRoom(false);
            setPendingPrivateRoom(roomSnapshot);
          }
        }
      }

      if (latestViewerCount !== null) {
        setWsPartyViewerCount(latestViewerCount);
      }

      if (latestViewers !== null) {
        setWsPartyViewers(latestViewers);
        if (sawStateInit || !wsViewersSeededRef.current) {
          wsViewersSeededRef.current = true;
          // Seed all already-present viewers so existing room members NEVER trigger entry animations
          latestViewers.forEach((v) => {
            if (v?.id) {
              activePresentUserIdsRef.current.add(v.id);
              if (v.joinSessionId) {
                seenJoinSessionIdsRef.current.add(`js:${v.joinSessionId}`);
              }
              seenPartyWelcomeIdsRef.current.add(v.id);
            }
          });
        }
        // NOTE: room:viewers roster snapshots NEVER trigger entry animations!
        // Entry animations are strictly event-driven via server-deduplicated `room:user_joined`.
      }
    });

    // Register Party Room with the centralized Background Lifecycle Manager:
    // Minimizing the app, switching apps, or locking the screen NEVER leaves the room,
    // NEVER stops Agora voice, NEVER releases seats, and NEVER triggers host auto-close!
    partyBackgroundLifecycle.activatePartyRoom({
      roomId,
      roomSessionId,
      roomTitle: activePartyRoom.title || 'Alpha Mate Party Room',
      isHost: isUserHost,
      isSeated: isUserHost || userSeatIndexRef.current !== null,
      isMuted: isUserHost ? isHostMicMutedRef.current : isMicMutedRef.current,
      onForegroundResume: () => {
        if (cancelled) return;
        unlockAllRemoteAudioPlayback().catch(() => {});
        if (isSpeakerOnRef.current) {
          partyRtcRouter.setSpeaker(true).catch(() => {});
        }
        if (isUserHost) {
          realtimeSocket.announcePartyRoom({
            id: roomId,
            ...(roomSessionId ? { sessionId: roomSessionId } : {}),
            ...(activePartyRoom.rtcEngine ? { rtcEngine: activePartyRoom.rtcEngine } : {}),
            isActive: true,
            isHostPresent: true,
            hostLeftAtMs: null,
            autoCloseAtMs: null,
            activeViewers: Math.max(1, activeViewersRef.current),
            lastSeenAtMs: Date.now(),
          });
          updatePartyRoomHeartbeat(roomId, Math.max(1, activeViewersRef.current)).catch(() => {});
        }
      },
    });

    const handleNetworkOnline = () => {
      if (cancelled) return;
      void partyRtcRouter.handleForegroundResume(roomId, 'Network restored');
      unlockAllRemoteAudioPlayback().catch(() => {});
    };
    const handleTabUnload = () => {
      // On browser tab close / page unload, immediately send explicit leave for non-host guests
      // so seats vacate and "<Name> left the room." appears right away without waiting for timeout.
      if (!isUserHost) {
        partyRoomDataService.leavePartyRoom(roomId);
      }
    };
    window.addEventListener('online', handleNetworkOnline);
    window.addEventListener('beforeunload', handleTabUnload);

    return () => {
      cancelled = true;
      appendRoomPresenceCommentRef.current = null;
      seatFirstMissingAtRef.current.clear();
      partyBackgroundLifecycle.deactivatePartyRoom(roomId);
      unsubWsPartyRoom();
      partyRoomDataService.leavePartyRoom(roomId);
      if (joinNotificationTimerRef.current) {
        clearTimeout(joinNotificationTimerRef.current);
        joinNotificationTimerRef.current = null;
      }
      window.removeEventListener('online', handleNetworkOnline);
      window.removeEventListener('beforeunload', handleTabUnload);
      partyRtcRouter.stopPartyVoice(roomId).catch(() => {});
    };
    // CRITICAL: Depend ONLY on activePartyRoom?.id & effectiveUserId (NOT sessionId) so async sessionId hydration
    // NEVER triggers effect cleanup -> leavePartyRoom() -> accidental explicit room:leave & seat release!
  }, [activePartyRoom?.id, effectiveUserId]);

  // Keep Android foreground notification metadata synced whenever seat/mute/title changes
  useEffect(() => {
    const roomId = activePartyRoom?.id;
    if (!roomId) return;
    partyBackgroundLifecycle.updatePartyRoomMeta(roomId, {
      roomTitle: activePartyRoom.title || 'Alpha Mate Party Room',
      isHost,
      isSeated: isHost || userSeatIndex !== null,
      isMuted: isHost ? isHostMicMuted : isMicMuted,
    });
  }, [activePartyRoom?.id, activePartyRoom?.title, isHost, userSeatIndex, isHostMicMuted, isMicMuted]);

  // 1b. Auto-resume room audio whenever returning from Keep mode / Profile / Settings / Wallet
  const prevMinimizedRef = useRef<boolean>(isPartyMinimized);
  useEffect(() => {
    const roomId = activePartyRoom?.id;
    const wasMinimized = prevMinimizedRef.current;
    prevMinimizedRef.current = isPartyMinimized;
    if (!roomId) return;
    if (wasMinimized && !isPartyMinimized) {
      partyRtcRouter.recoverConnectionIfNeeded(roomId, 'Returned from Keep mode');
      partyRtcRouter.resumeAudioPlayback();
      unlockAllRemoteAudioPlayback().catch(() => {});
      if (isSpeakerOnRef.current) {
        partyRtcRouter.setSpeaker(true).catch(() => {});
      }
    }
  }, [isPartyMinimized, activePartyRoom?.id, unlockAllRemoteAudioPlayback]);

  // 2. Sync speaking / mic publish state inside the SAME Agora session when sitting, leaving seat, or muting.
  //    CRITICAL OPTIMIZATION: When only mute/unmute changes (canSpeak unchanged), toggle the mic track
  //    locally with zero HTTP token fetch or role-switch audio hiccup.
  useEffect(() => {
    const roomId = activePartyRoom?.id;
    if (!roomId) {
      setIsHostSpeaking(false);
      setIsSelfSpeaking(false);
      return;
    }

    const isUserHost = activePartyRoom.host?.id === effectiveUserId;
    const canSpeak = isUserHost || userSeatIndex !== null;
    const muted = isUserHost ? isHostMicMuted : isMicMuted;
    const modeKey = `${roomId}:${effectiveUserId}`;
    const prevMode = lastVoiceModeRef.current;

    const didRoleChange =
      prevMode !== null &&
      prevMode.key === modeKey &&
      prevMode.canSpeak !== canSpeak;
    const didMuteChangeOnly =
      prevMode !== null &&
      prevMode.key === modeKey &&
      prevMode.canSpeak === canSpeak &&
      prevMode.muted !== muted;

    if (didMuteChangeOnly) {
      lastVoiceModeRef.current = { key: modeKey, canSpeak, muted };
      partyRtcRouter.toggleMicrophone(canSpeak && !muted);
    } else if (didRoleChange) {
      lastVoiceModeRef.current = { key: modeKey, canSpeak, muted };
      partyRtcRouter
        .setPartySpeakingMode(roomId, effectiveUserId, canSpeak, muted, {
          userId: effectiveUserId,
          uniqueId: currentUser.uniqueId || effectiveUserId,
          displayName: currentUser.displayName,
          avatar: currentUser.avatar,
          level: currentUser.level,
          vipTier: currentUser.vipTier,
          countryFlag: currentUser.countryFlag,
          isHost: isUserHost,
        })
        .then(() => {
          partyRtcRouter.setSpeaker(isSpeakerOnRef.current).catch(() => {});
          if (canSpeak) {
            partyRtcRouter.resumeAudioPlayback();
            unlockAllRemoteAudioPlayback().catch(() => {});
          }
        })
        .catch((err: any) => {
          const isMicHardwareError =
            err?.code === 'MIC_PERMISSION_REQUIRED' ||
            err?.name === 'NotAllowedError' ||
            err?.name === 'NotFoundError' ||
            err?.name === 'NotReadableError' ||
            /microphone|permission|device/i.test(String(err?.message || ''));

          if (isMicHardwareError) {
            if (!isUserHost && userSeatIndex !== null) {
              setIsMicMuted(true);
              updatePartySeatMuteAtomic(roomId, userSeatIndex, effectiveUserId, true).catch(() => {});
              showToast('Microphone permission required — seated with mic muted 🔇');
            } else {
              setIsHostMicMuted(true);
              showToast('Please enable Microphone permission in Android Settings to speak 🔇');
            }
            return;
          }

          if (err?.code === 'AGORA_NOT_CONFIGURED' || err?.status === 503) {
            console.warn('[Party Voice] Mic publish/mode switch unavailable:', err?.message || err);
          } else {
            console.error('[Party Voice] Mic publish/mode switch failed:', err);
          }
          const msg = err?.message || 'Unable to switch Party microphone mode. Tap Retry.';
          setPartyVoiceError(msg);
          showToast(msg);
        });
    }

    if (!canSpeak || muted) {
      setIsHostSpeaking(false);
      setIsSelfSpeaking(false);
      if (lastSelfSpeakingSyncedRef.current) {
        lastSelfSpeakingSyncedRef.current = false;
        partyRtcRouter.updatePartySpeakingIndicator(roomId, false);
      }
    }
  }, [activePartyRoom?.id, effectiveUserId, isHost, userSeatIndex, isMicMuted, isHostMicMuted]);

  // 2a. Keep Agora numeric UID -> Firebase userId profile mapping fresh for late joiners & seat takers
  useEffect(() => {
    const roomId = activePartyRoom?.id;
    if (!roomId) return;
    partyRtcRouter.syncRoomParticipants(roomId, [
      ...(activePartyRoom.host?.id
        ? [{
            userId: activePartyRoom.host.id,
            uniqueId: activePartyRoom.host.uniqueId || activePartyRoom.host.id,
            displayName: activePartyRoom.host.displayName,
            avatar: activePartyRoom.host.avatar,
            level: activePartyRoom.host.level,
            vipTier: activePartyRoom.host.vipTier,
            countryFlag: activePartyRoom.host.countryFlag,
            isHost: true,
          }]
        : []),
      ...((activePartyRoom.seats || [])
        .filter((seat: any) => seat?.user?.id)
        .map((seat: any) => ({
          userId: seat.user.id,
          uniqueId: seat.user.uniqueId || seat.user.id,
          displayName: seat.user.displayName,
          avatar: seat.user.avatar,
          level: seat.user.level,
          vipTier: seat.user.vipTier,
          countryFlag: seat.user.countryFlag,
          isHost: false,
        }))),
      ...(wsPartyViewers || []).map((v) => ({
        userId: v.id,
        uniqueId: v.uniqueId || v.id,
        displayName: v.displayName,
        avatar: v.avatar,
        level: v.level,
        vipTier: v.vipTier,
        countryFlag: v.countryFlag,
        isHost: Boolean(v.isHost),
      })),
    ]);
  }, [activePartyRoom?.id, activePartyRoom?.host, activePartyRoom?.seats, wsPartyViewers]);

  // Reset remote speaking indicator cleanly when exiting a room (live updates are pushed via onSpeakingChange)
  useEffect(() => {
    if (!activePartyRoom?.id) {
      setRemoteSpeakingPeerIds((prev) => (prev.size === 0 ? prev : new Set()));
    }
  }, [activePartyRoom?.id]);

  // 3. Subscribe to real SFU party remote microphone streams and bind to mounted DOM <audio> elements
  useEffect(() => {
    const roomId = activePartyRoom?.id;
    if (!roomId) {
      setRemotePartyStreams([]);
      return;
    }

    // Hydrate any streams already received before effect mount
    setRemotePartyStreams(partyRtcRouter.getActivePartyRemoteStreams(roomId));

    const handleRemotePartyStream = (event: Event) => {
      const detail = (event as CustomEvent).detail;
      if (!detail || detail.roomId !== roomId || !detail.stream || !detail.peerId) return;
      setRemotePartyStreams((prev) => {
        const existing = prev.find((item) => item.peerId === detail.peerId);
        if (existing && existing.stream === detail.stream) {
          return prev;
        }
        const filtered = prev.filter((item) => item.peerId !== detail.peerId);
        return [...filtered, { peerId: detail.peerId, stream: detail.stream }];
      });
    };

    const handleRemotePartyStreamRemoved = (event: Event) => {
      const detail = (event as CustomEvent).detail;
      if (!detail || detail.roomId !== roomId || !detail.peerId) return;
      setRemotePartyStreams((prev) => prev.filter((item) => item.peerId !== detail.peerId));
      partyAudioElsRef.current.delete(detail.peerId);
    };

    window.addEventListener('alphamate-party-remote-stream', handleRemotePartyStream);
    window.addEventListener('alphamate-party-remote-stream-removed', handleRemotePartyStreamRemoved);
    return () => {
      window.removeEventListener('alphamate-party-remote-stream', handleRemotePartyStream);
      window.removeEventListener('alphamate-party-remote-stream-removed', handleRemotePartyStreamRemoved);
      partyAudioElsRef.current.clear();
    };
  }, [activePartyRoom?.id]);

  useEffect(() => {
    if (!activePartyRoom?.id || !partyAudioAutoplayBlocked) return;
    const handleGestureUnlock = () => {
      unlockAllRemoteAudioPlayback().catch(() => {});
    };
    window.addEventListener('pointerdown', handleGestureUnlock, { passive: true });
    window.addEventListener('touchstart', handleGestureUnlock, { passive: true });
    window.addEventListener('click', handleGestureUnlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleGestureUnlock);
      window.removeEventListener('touchstart', handleGestureUnlock);
      window.removeEventListener('click', handleGestureUnlock);
    };
  }, [activePartyRoom?.id, partyAudioAutoplayBlocked, unlockAllRemoteAudioPlayback]);

  // Real-time Ghost Seat Reconciler: removes any seated user whose internet dropped or who closed the app
  // without leaving cleanly. Runs automatically every 10s (18s grace) and INSTANTLY when Host refreshes.
  const reconcileGhostPartySeats = useCallback(
    async (forceImmediate = false): Promise<number> => {
      const room = activePartyRoomRef.current;
      const roomId = room?.id;
      if (!roomId || !effectiveUserId) return 0;
      const canManageSeats =
        room.host?.id === effectiveUserId ||
        canModerateRef.current ||
        room.actingHostId === effectiveUserId;
      if (!canManageSeats) return 0;
      // Never prune seats when our own WebSocket presence is offline or not yet hydrated
      if (!wsViewersSeededRef.current || !realtimeSocket.isConnected()) return 0;

      const onlineIds = new Set<string>([effectiveUserId]);
      wsPartyViewersRef.current.forEach((v) => {
        if (v?.id) onlineIds.add(v.id);
      });
      activeVoiceParticipantsRef.current.forEach((p) => {
        if (p?.userId) onlineIds.add(p.userId);
      });

      const seats = Array.isArray(room.seats) ? room.seats : [];
      const now = Date.now();
      const GHOST_SEAT_GRACE_MS = 18_000;
      const ghostsToEvict: Array<{ id: string; displayName: string; avatar?: string; vipTier?: number; level?: number }> = [];

      for (const seat of seats) {
        const seatUser = seat?.user;
        const uid = seatUser?.id;
        if (!uid || uid === effectiveUserId) continue;

        if (onlineIds.has(uid)) {
          seatFirstMissingAtRef.current.delete(uid);
          continue;
        }

        const firstMissingAt = seatFirstMissingAtRef.current.get(uid) ?? now;
        if (!seatFirstMissingAtRef.current.has(uid)) {
          seatFirstMissingAtRef.current.set(uid, firstMissingAt);
        }

        if (forceImmediate || now - firstMissingAt >= GHOST_SEAT_GRACE_MS) {
          ghostsToEvict.push({
            id: uid,
            displayName: seatUser.displayName || 'Guest',
            avatar: seatUser.avatar,
            vipTier: seatUser.vipTier,
            level: seatUser.level,
          });
        }
      }

      if (ghostsToEvict.length === 0) return 0;

      let evictedCount = 0;
      for (const ghost of ghostsToEvict) {
        seatFirstMissingAtRef.current.delete(ghost.id);
        activePresentUserIdsRef.current.delete(ghost.id);
        seenPartyWelcomeIdsRef.current.delete(ghost.id);
        deleteDoc(doc(db, 'partyRooms', roomId, 'voiceParticipants', ghost.id)).catch(() => {});
        const res = await releaseDisconnectedPartyUserSeatAtomic(roomId, ghost.id).catch(() => null);
        if (res?.success && Array.isArray(res.seats) && typeof res.seatVersion === 'number') {
          realtimeSocket.syncPartySeats(roomId, res.seats, res.seatVersion);
          evictedCount += 1;
          appendRoomPresenceCommentRef.current?.(
            'leave',
            {
              id: ghost.id,
              displayName: ghost.displayName,
              avatar: ghost.avatar || '',
              vipTier: ghost.vipTier,
              level: ghost.level,
              isHost: false,
            },
            `leave_ghost:${ghost.id}:${Math.floor(now / 15_000)}`
          );
        }
      }
      return evictedCount;
    },
    [effectiveUserId]
  );

  useEffect(() => {
    if (!activePartyRoom?.id) return;
    const canManageSeats = isHost || isActingHost || canModerate;
    if (!canManageSeats) return;
    const timer = setInterval(() => {
      void reconcileGhostPartySeats(false);
    }, 10_000);
    return () => clearInterval(timer);
  }, [activePartyRoom?.id, isHost, isActingHost, canModerate, reconcileGhostPartySeats]);

  // Scoped recovery when user pulls down or taps Refresh inside the active Party Room
  useEffect(() => {
    if (partyRefreshTick <= 0 || partyRefreshTick === lastHandledPartyRefreshTickRef.current) return;
    lastHandledPartyRefreshTickRef.current = partyRefreshTick;
    if (!activePartyRoom?.id) return;

    setPartyVoiceError(null);
    setPartyVoiceRetryToken((prev) => prev + 1);
    unlockAllRemoteAudioPlayback().catch(() => {});

    // When Host/Mod refreshes the broad, immediately prune any offline ghost seats & stale viewers
    if (wsViewersSeededRef.current && realtimeSocket.isConnected()) {
      const liveWsIds = new Set(wsPartyViewersRef.current.map((v) => v.id));
      if (effectiveUserId) liveWsIds.add(effectiveUserId);
      setActiveVoiceParticipants((prev) => prev.filter((p) => liveWsIds.has(p.userId)));
    }
    void reconcileGhostPartySeats(true).then((pruned) => {
      showToast(
        pruned > 0
          ? `Refreshed — cleared ${pruned} offline seat${pruned > 1 ? 's' : ''}`
          : 'Party Room & audio refreshed'
      );
    });
  }, [partyRefreshTick, activePartyRoom?.id, effectiveUserId, unlockAllRemoteAudioPlayback, reconcileGhostPartySeats]);

  const handleManualPartyRefresh = useCallback(async () => {
    const roomId = activePartyRoom?.id;
    if (!roomId || isRefreshingPartyRoom) return;
    setIsRefreshingPartyRoom(true);
    setPartyVoiceError(null);
    try {
      await partyRtcRouter.stopPartyVoice(roomId).catch(() => {});
      setPartyVoiceRetryToken((prev) => prev + 1);
      partyRtcRouter.setSpeaker(isSpeakerOnRef.current).catch(() => {});
      partyMusicPlayer.setSpeakerOn(isSpeakerOnRef.current);
      if (isSpeakerOnRef.current) {
        partyMusicPlayer.unlock();
        void unlockAllRemoteAudioPlayback().catch(() => {});
      }
      if (wsViewersSeededRef.current && realtimeSocket.isConnected()) {
        const liveWsIds = new Set(wsPartyViewersRef.current.map((v) => v.id));
        if (effectiveUserId) liveWsIds.add(effectiveUserId);
        setActiveVoiceParticipants((prev) => prev.filter((p) => liveWsIds.has(p.userId)));
      }
      const pruned = await reconcileGhostPartySeats(true).catch(() => 0);
      showToast(
        pruned > 0
          ? `Party Refreshed — cleared ${pruned} offline seat${pruned > 1 ? 's' : ''}`
          : 'Party Room & Voice Refreshed 🔄'
      );
    } finally {
      setTimeout(() => {
        setIsRefreshingPartyRoom(false);
      }, 750);
    }
  }, [
    activePartyRoom?.id,
    isRefreshingPartyRoom,
    effectiveUserId,
    unlockAllRemoteAudioPlayback,
    reconcileGhostPartySeats,
  ]);

  // Build deduplicated active audience list strictly from real-time online viewers + active voice peers
  const realViewersList: User[] = useMemo(() => {
    if (!activePartyRoom) return [];
    const byId = new Map<string, User>();
    const seenUniqueIds = new Set<string>();

    const addUniqueViewer = (u: User) => {
      if (!u.id || byId.has(u.id)) return;
      const normUnique = u.uniqueId && u.uniqueId !== u.id ? String(u.uniqueId).trim() : '';
      if (normUnique && seenUniqueIds.has(normUnique)) return;
      if (normUnique) seenUniqueIds.add(normUnique);
      byId.set(u.id, u);
    };

    const wsAuthoritative = wsViewersSeededRef.current && realtimeSocket.isConnected();

    // 1. Primary authoritative real-time presence: WebSocket live room roster
    wsPartyViewers.forEach((v) => {
      const isHostPeer = v.isHost || v.id === activePartyRoom.host?.id;
      const baseHost = isHostPeer ? activePartyRoom.host : undefined;
      addUniqueViewer({
        id: v.id,
        uniqueId: v.uniqueId || baseHost?.uniqueId || v.id,
        username: (v.displayName || baseHost?.username || 'user').replace(/\s+/g, ''),
        displayName: v.displayName || baseHost?.displayName || 'Alpha User',
        avatar: safeImageSrc(v.avatar || baseHost?.avatar, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL,
        bio: baseHost?.bio || 'Alpha Mate live party member',
        followersCount: baseHost?.followersCount || 0,
        followingCount: baseHost?.followingCount || 0,
        likesCount: baseHost?.likesCount || 0,
        level: Number(v.level ?? baseHost?.level ?? 0),
        xp: baseHost?.xp || 0,
        nextLevelXp: baseHost?.nextLevelXp || 50000,
        vipTier: v.vipTier ?? baseHost?.vipTier ?? 0,
        countryFlag: v.countryFlag || baseHost?.countryFlag,
        coins: baseHost?.coins || 0,
        diamonds: baseHost?.diamonds || 0,
        isVerified: baseHost?.isVerified || false,
        isHost: isHostPeer,
      });
    });

    // 2. Merge live Agora speakers (only when WS roster is not yet hydrated, OR when peer is actively publishing)
    if (voiceParticipantsLoadedRef.current) {
      activeVoiceParticipants.forEach((p) => {
        if (wsAuthoritative && !p.isPublishing) return;
        const isHostPeer = p.isHost || p.userId === activePartyRoom.host?.id;
        const baseHost = isHostPeer ? activePartyRoom.host : undefined;
        addUniqueViewer({
          id: p.userId,
          uniqueId: p.uniqueId || baseHost?.uniqueId || p.userId,
          username: (p.displayName || baseHost?.username || 'user').replace(/\s+/g, ''),
          displayName: p.displayName || baseHost?.displayName || 'Alpha User',
          avatar: safeImageSrc(p.avatar || baseHost?.avatar, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL,
          bio: baseHost?.bio || 'Alpha Mate live party member',
          followersCount: baseHost?.followersCount || 0,
          followingCount: baseHost?.followingCount || 0,
          likesCount: baseHost?.likesCount || 0,
          level: Number(p.level ?? baseHost?.level ?? 0),
          xp: baseHost?.xp || 0,
          nextLevelXp: baseHost?.nextLevelXp || 50000,
          vipTier: p.vipTier ?? baseHost?.vipTier ?? 0,
          countryFlag: p.countryFlag || baseHost?.countryFlag,
          coins: baseHost?.coins || 0,
          diamonds: baseHost?.diamonds || 0,
          isVerified: baseHost?.isVerified || false,
          isHost: isHostPeer,
        });
      });
    }

    if (effectiveUserId) {
      addUniqueViewer({
        ...currentUser,
        id: effectiveUserId,
        isHost: effectiveUserId === activePartyRoom.host?.id,
      });
    }

    return Array.from(byId.values());
  }, [activePartyRoom, activeVoiceParticipants, wsPartyViewers, effectiveUserId, currentUser]);

  // Synchronize live activeViewers count strictly from real-time online roster.
  // Only the Host persists throttled viewer counts to Firestore to avoid multi-viewer write contention.
  useEffect(() => {
    if (!activePartyRoom?.id) {
      setActiveViewers(0);
      return;
    }
    const wsAuthoritative = wsViewersSeededRef.current && realtimeSocket.isConnected();
    const realCount = wsAuthoritative
      ? Math.max(1, wsPartyViewerCount || realViewersList.length)
      : Math.max(1, realViewersList.length, wsPartyViewerCount);
    setActiveViewers(realCount);

    // Only the Host persists viewer count updates to Firestore (WS server already tracks live counts authoritatively)
    if (!isHost) {
      return;
    }

    const now = Date.now();
    const shouldPersist =
      lastSyncedViewerCountRef.current !== realCount &&
      now - lastHostViewerPersistAtRef.current >= 4_000;

    if (shouldPersist) {
      lastSyncedViewerCountRef.current = realCount;
      lastHostViewerPersistAtRef.current = now;
      updatePartyRoomFields(activePartyRoom.id, {
        activeViewers: realCount,
        isHostPresent: true,
        hostLeftAtMs: null,
        autoCloseAtMs: null,
        lastSeenAtMs: now,
      }).catch(() => {});
      partyRoomDataService.enqueueRoomAnnounce({
        id: activePartyRoom.id,
        activeViewers: realCount,
        isHostPresent: true,
        hostLeftAtMs: null,
        autoCloseAtMs: null,
        lastSeenAtMs: now,
      });
    }
  }, [activePartyRoom?.id, realViewersList.length, wsPartyViewerCount, isHost]);

  // Keep Android PiP armed only while the user is inside an active party room.
  useEffect(() => {
    void setPartyPictureInPictureEnabled(Boolean(activePartyRoom?.id));
    return () => {
      void setPartyPictureInPictureEnabled(false);
    };
  }, [activePartyRoom?.id]);

  // Subscribe to real Firestore party-room comments & gift events, hydrate Top Givers,
  // and guarantee room-wide gift animations for EVERY Host, Seated Guest & Viewer in THIS room.
  useEffect(() => {
    if (!activePartyRoom?.id) return;
    const currentRoomId = activePartyRoom.id;
    const roomSessionId = activePartyRoom.sessionId;
    partyMessagesHydratedRef.current = false;
    let unsubscribed = false;
    const unsubscribe = subscribeToPartyRoomMessages(
      currentRoomId,
      (messages) => {
        if (unsubscribed) return;
        const mapped: ChatItem[] = messages
          .filter((message: any) => message.type !== 'gift')
          .map((message: any, idx: number) => ({
            id: message.id,
            sender: {
              ...message.sender,
              id: message.sender?.id || message.senderId,
            },
            text: message.text,
            type: message.type,
            giftName: message.giftName,
            giftIcon: message.giftIcon,
            giftCoins: message.giftCoins,
            timestamp: message.createdAt?.toDate
              ? message.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              : 'Just now',
            createdAtMs: message.createdAt?.toMillis
              ? message.createdAt.toMillis()
              : partyJoinedAtRef.current + idx,
            replyTo: message.replyTo && message.replyTo.messageId ? message.replyTo : undefined,
          }));
        setChatItems((prev) => {
          const localAi = prev.filter((item) => item.isAiBot);
          if (localAi.length === 0) return mapped;
          return [...mapped, ...localAi]
            .sort((a, b) => (a.createdAtMs ?? 0) - (b.createdAtMs ?? 0))
            .slice(-150);
        });

        // Reliable room-wide gift animation sync via Firestore (deduplicated against WebSocket & local sender):
        // Initial snapshot marks historical gifts as seen so joining mid-session never replays old gifts.
        if (!partyMessagesHydratedRef.current) {
          partyMessagesHydratedRef.current = true;
          messages.forEach((message: any) => {
            if (message.type === 'gift' && message.id) {
              seenPartyGiftEventIdsRef.current.add(String(message.id));
            }
          });
        } else {
          messages.forEach((message: any) => {
            if (message.type !== 'gift') return;
            const msgEventId = String(message.id || '').trim();
            if (!msgEventId || seenPartyGiftEventIdsRef.current.has(msgEventId)) return;
            const createdMs = message.createdAt?.toMillis
              ? message.createdAt.toMillis()
              : Date.now();
            // Generous 2-minute tolerance for device clock skew (initial snapshot already marked history seen)
            if (createdMs < partyJoinedAtRef.current - 120_000) {
              seenPartyGiftEventIdsRef.current.add(msgEventId);
              return;
            }
            seenPartyGiftEventIdsRef.current.add(msgEventId);
            const resolvedGift: Gift = resolveGiftWithOfficialCatalog(
              {
                id: message.giftId ? String(message.giftId) : undefined,
                name: message.giftName ? String(message.giftName) : undefined,
                icon: message.giftIcon ? String(message.giftIcon) : undefined,
                coins: Math.max(1, Number(message.giftCoins) || 100),
              },
              publishedCatalogGiftsRef.current
            );
            enqueuePartyGiftAnimation({
              id: msgEventId,
              gift: resolvedGift,
              senderName: String(message.sender?.displayName || 'Guest'),
              senderAvatar: message.sender?.avatar ? String(message.sender.avatar) : undefined,
              senderVipTier: Number(message.sender?.vipTier || 0),
              recipientName: String(message.recipientName || activePartyRoom.host?.displayName || 'Host'),
              comboCount: 1,
              quantity: Math.max(1, Number(message.quantity || 1)),
              timestamp: createdMs,
              roomId: currentRoomId,
            });
          });
        }

        // Reconstruct accurate session leaderboard from post-reset persisted session gift messages
        const giverMap = new Map<string, PartyLeaderboardEntry>();
        messages.forEach((message: any) => {
          if (message.type !== 'gift') return;
          const msgMs = Number(message.createdAtMs || 0);
          if (msgMs > 0 && msgMs < LEADERBOARD_RESET_EPOCH_MS) return;
          const giftCoins = Math.max(0, Number(message.giftCoins) || 0);
          if (giftCoins <= 0) return;
          const sid = String(message.sender?.id || message.senderId || message.sender?.displayName || '').trim();
          if (!sid) return;
          const qty = Math.max(1, Number(message.quantity) || 1);
          const existing = giverMap.get(sid);
          if (existing) {
            existing.totalCoins += giftCoins;
            existing.giftCount = (existing.giftCount || 0) + qty;
            if (message.giftName) existing.lastGiftName = message.giftName;
            if (message.giftIcon) existing.lastGiftIcon = message.giftIcon;
          } else {
            const matchedSeatUser = activePartyRoom.seats?.find((s) => s.user?.id === sid)?.user;
            const resolvedUser: User =
              sid === currentUser.id || sid === auth.currentUser?.uid
                ? { ...currentUser, id: sid }
                : sid === activePartyRoom.host?.id
                ? activePartyRoom.host
                : matchedSeatUser || {
                    id: sid,
                    uniqueId: sid,
                    username: String(message.sender?.displayName || 'user').replace(/\s+/g, '').toLowerCase() || 'user',
                    displayName: String(message.sender?.displayName || 'Supporter'),
                    avatar: safeImageSrc(message.sender?.avatar, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL,
                    bio: 'Alpha Mate Member',
                    followersCount: 0,
                    followingCount: 0,
                    likesCount: 0,
                    level: Number(message.sender?.level ?? 0),
                    xp: 0,
                    nextLevelXp: 50000,
                    vipTier: Number(message.sender?.vipTier ?? 0),
                    coins: 0,
                    diamonds: 0,
                    isVerified: false,
                    isHost: Boolean(message.sender?.isHost),
                  };
            giverMap.set(sid, {
              user: resolvedUser,
              totalCoins: giftCoins,
              giftCount: qty,
              lastGiftName: message.giftName,
              lastGiftIcon: message.giftIcon,
            });
          }
        });
        setPartyGivers(Array.from(giverMap.values()).sort((a, b) => b.totalCoins - a.totalCoins));
      },
      (error) => {
        if (!unsubscribed) {
          showToast(`Room chat connection error: ${error.message}`);
        }
      },
      roomSessionId
    );
    return () => {
      unsubscribed = true;
      unsubscribe();
    };
  }, [activePartyRoom?.id, activePartyRoom?.sessionId, partyRefreshTick]);

  // Shared real-time room heart count and incoming double-tap events scoped to session.
  useEffect(() => {
    const roomId = activePartyRoom?.id;
    const roomSessionId = activePartyRoom?.sessionId;
    if (!roomId) { setTotalHeartCount(0); return; }
    const offCount = subscribeToLiveHeartCount('party', roomId, setTotalHeartCount, (e) => console.warn('[Party hearts]', e), roomSessionId);
    const offEvents = subscribeToLiveHeartEvents('party', roomId, (event) => {
      if (event.senderId !== auth.currentUser?.uid) { spawnHeart(); spawnHeart(); }
    }, (e) => console.warn('[Party heart events]', e), roomSessionId);
    return () => { offCount(); offEvents(); };
  }, [activePartyRoom?.id, activePartyRoom?.sessionId, partyRefreshTick]);

  // Auto-scroll chat feed
  useEffect(() => {
    commentsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatItems, chatTab]);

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

  // Screen Double Tap handler
  const handleScreenTouchOrClick = (e: React.MouseEvent | React.TouchEvent) => {
    // A real user gesture is required by mobile browsers to unlock remote audio & background music playback.
    unlockAllRemoteAudioPlayback().catch(() => {});
    partyMusicPlayer.unlock();
    const now = Date.now();
    const timeDiff = now - lastTapRef.current;
    if (timeDiff < 320) {
      const clientX = 'touches' in e && e.touches[0] ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
      const clientY = 'touches' in e && e.touches[0] ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
      spawnHeart(clientX, clientY);
      spawnHeart(clientX ? clientX + 15 : undefined, clientY ? clientY - 15 : undefined);
      lastHeartSentAtRef.current = Date.now();
      if (activePartyRoom?.id) sendLiveHeart('party', activePartyRoom.id, activePartyRoom.sessionId).catch((err) => console.warn('[Party heart send]', err));
      lastTapRef.current = 0;
    } else {
      lastTapRef.current = now;
    }
  };

  // Send Chat Comment (with swipe-to-reply quoted context & auto-correct)
  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const corrected = applyChatAutoCorrect(inputChat, true);
    const rawText = corrected.trim();
    if (!activePartyRoom || !rawText) return;

    const currentReply = replyTarget
      ? {
          messageId: replyTarget.messageId,
          senderId: replyTarget.senderId,
          senderName: replyTarget.senderName,
          text: replyTarget.text.slice(0, 240),
          type: replyTarget.type || 'room',
        }
      : undefined;

    const shouldAskAi = GEMINI_CHATBOT_ENABLED && (askAiMode || isBotMentionMessage(rawText));
    const isHost = activePartyRoom.host?.id === currentUser.id;
    const nowMs = Date.now();
    const msgId = `chat_${nowMs}_${Math.random().toString(36).slice(2, 7)}`;

    const newMsg: ChatItem = {
      id: msgId,
      sender: {
        id: auth.currentUser?.uid || currentUser.id,
        displayName: currentUser.displayName,
        avatar: currentUser.avatar,
        vipTier: currentUser.vipTier ?? 0,
        level: currentUser.level ?? 0,
        isHost,
      },
      text: rawText,
      type: isHost ? 'host' : 'room',
      timestamp: 'Just now',
      createdAtMs: nowMs,
      replyTo: currentReply,
    };

    const recentHistory = chatItems.slice(-10).map((item) => ({
      role: (item.isAiBot ? 'model' : 'user') as 'user' | 'model',
      text: item.isAiBot ? item.text : `${item.sender.displayName}: ${item.text}`,
    }));

    setChatItems((prev) => [...prev.slice(-149), newMsg]);
    setInputChat('');
    setReplyTarget(null);
    setShowChatEmojiPicker(false);
    sendPartyRoomMessage(
      activePartyRoom.id,
      {
        id: msgId,
        sender: { id: currentUser.id, displayName: currentUser.displayName, avatar: currentUser.avatar, vipTier: currentUser.vipTier, level: currentUser.level, isHost },
        text: newMsg.text,
        type: isHost ? 'host' : 'room',
        ...(currentReply ? { replyTo: currentReply } : {}),
      },
      activePartyRoom.sessionId
    ).catch((error) => showToast(error instanceof Error ? error.message : 'Message could not be sent.'));

    if (shouldAskAi && !aiBotReplying) {
      const cleanPrompt = stripBotMention(rawText);
      const targetRoomId = activePartyRoom.id;
      setAiBotReplying(true);
      requestGeminiChat({
        message: cleanPrompt,
        history: recentHistory,
        mode: 'party',
        context: {
          userName: currentUser.displayName || 'Guest',
          roomTitle: activePartyRoom.title || '',
          hostName: activePartyRoom.host?.displayName || '',
        },
      })
        .then(({ reply }) => {
          const replyMs = Date.now();
          setChatItems((prev) => [
            ...prev.slice(-149),
            {
              id: `ai_party_reply_${targetRoomId}_${replyMs}`,
              sender: {
                id: GEMINI_ASSISTANT_USER_ID,
                displayName: GEMINI_ASSISTANT_NAME,
                avatar: GEMINI_ASSISTANT_AVATAR,
                vipTier: 0,
                level: 0,
                isHost: false,
              },
              text: reply,
              type: 'system',
              timestamp: new Date(replyMs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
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

  // Clear floating combo whenever leaving/switching party rooms or reopening the Gift Drawer
  useEffect(() => {
    setFloatingPartyCombo(null);
  }, [activePartyRoom?.id]);

  useEffect(() => {
    if (showGiftDrawer) {
      setFloatingPartyCombo(null);
    }
  }, [showGiftDrawer]);

  // Send Virtual Gift to 1, multiple, or ALL selected seated users (validated upfront, accurate per-recipient settlement)
  const handleSendSelectedGift = (
    options?: FastGiftSendOptions & {
      overrideGift?: Gift;
      lockedTargets?: Array<{ id: string; displayName: string }>;
      fromFloatingCombo?: boolean;
    }
  ) => {
    if (!activePartyRoom?.id) return;
    const giftToSend = options?.overrideGift || selectedGift;
    if (!giftToSend) {
      showToast('No gifts are available right now.');
      return;
    }
    const giftCost = giftToSend.costInCoins ?? giftToSend.coins;

    // Resolve target recipients from locked combo targets, multi-select seated bar, or direct Action Sheet target
    const validSelectedTargets = seatedGiftRecipients.filter((r) =>
      selectedGiftRecipientIds.includes(r.id)
    );
    const targets: Array<{ id: string; displayName: string }> =
      options?.lockedTargets && options.lockedTargets.length > 0
        ? options.lockedTargets
        : validSelectedTargets.length > 0
        ? validSelectedTargets.map((r) => ({ id: r.id, displayName: r.displayName }))
        : giftRecipientUser
          ? [{ id: giftRecipientUser.id, displayName: giftRecipientUser.displayName }]
          : seatedGiftRecipients.length === 1
            ? [{ id: seatedGiftRecipients[0].id, displayName: seatedGiftRecipients[0].displayName }]
            : [];

    if (targets.length === 0) {
      showToast('Select at least one seated user to send a gift 🎁');
      return;
    }

    const totalRequiredCoins = giftCost * targets.length;
    if (coins < totalRequiredCoins) {
      showToast(
        targets.length > 1
          ? `Insufficient coins! You need ${totalRequiredCoins.toLocaleString()} coins (${targets.length} × ${giftCost.toLocaleString()}) for ${giftToSend.name}. Recharge in Wallet 💰`
          : `Insufficient coins! You need ${totalRequiredCoins.toLocaleString()} coins for ${giftToSend.name}. Recharge in Wallet 💰`
      );
      return;
    }

    const comboNum = Math.min(FLOATING_COMBO_MAX, Math.max(1, Number(options?.comboCount || 1)));
    const keepDrawerOpen = Boolean(options?.keepDrawerOpen);

    // Execute accurate coin deduction & recipient credit for each selected recipient (zero double-charging)
    const succeededTargets: Array<{ id: string; displayName: string }> = [];
    for (const target of targets) {
      const sentOk = sendLiveGift(giftToSend, target.id, 1, target.displayName, {
        context: 'party',
        roomId: activePartyRoom.id,
      });
      if (!sentOk) break;
      succeededTargets.push(target);
    }

    if (succeededTargets.length === 0) return;
    clearActiveGiftBanner();

    const totalChargedCoins = giftCost * succeededTargets.length;
    const recipientSummary =
      succeededTargets.length === 1
        ? succeededTargets[0].displayName
        : succeededTargets.length === 2
          ? `${succeededTargets[0].displayName} & ${succeededTargets[1].displayName}`
          : seatedGiftRecipients.length > 2 && succeededTargets.length === seatedGiftRecipients.length
            ? `All Seated (${succeededTargets.length})`
            : `${succeededTargets[0].displayName}, ${succeededTargets[1].displayName} +${succeededTargets.length - 2}`;

    const now = Date.now();
    const giftEventId = `gift_${now}_${Math.random().toString(36).slice(2, 7)}`;
    seenPartyGiftEventIdsRef.current.add(giftEventId);
    spawnHeart();

    const hydratedGiftToSend = resolveGiftWithOfficialCatalog(
      { gift: giftToSend },
      publishedCatalogGiftsRef.current
    );

    // Broadcast gift animation signal ONLY to participants inside this Party Room (batched & compacted)
    partyRoomDataService.enqueueGiftSignal(activePartyRoom.id, {
      eventId: giftEventId,
      gift: hydratedGiftToSend,
      senderName: currentUser.displayName,
      senderAvatar: currentUser.avatar,
      senderVipTier: currentUser.vipTier ?? 0,
      recipientName: recipientSummary,
      comboCount: comboNum,
      quantity: succeededTargets.length,
      timestamp: now,
    });

    // Trigger scoped banner / animation via priority queue immediately for sender
    enqueuePartyGiftAnimation({
      id: giftEventId,
      gift: hydratedGiftToSend,
      senderName: currentUser.displayName,
      senderAvatar: currentUser.avatar,
      senderVipTier: currentUser.vipTier ?? 0,
      recipientName: recipientSummary,
      comboCount: comboNum,
      quantity: succeededTargets.length,
      timestamp: now,
      roomId: activePartyRoom.id,
    });

    const giftMsgId = giftEventId;
    const comboSuffix = comboNum > 1 ? ` (Combo x${comboNum})` : '';
    const multiPrefix = succeededTargets.length > 1 ? `${succeededTargets.length}× ` : '';
    const giftSyncText = `sent ${multiPrefix}${giftToSend.name} to ${recipientSummary}${comboSuffix}`;

    // Persist gift event to Firestore for cross-device gift animation sync & session leaderboard ONLY
    // (never displayed inside the bottom comment feed — shown exclusively via the top sliding gift banner)
    sendPartyRoomMessage(
      activePartyRoom.id,
      {
        id: giftMsgId,
        sender: {
          id: auth.currentUser?.uid || currentUser.id,
          displayName: currentUser.displayName,
          avatar: currentUser.avatar,
          vipTier: currentUser.vipTier ?? 0,
          level: currentUser.level ?? 0,
        },
        text: giftSyncText,
        type: 'gift',
        giftId: giftToSend.id,
        giftName: giftToSend.name,
        giftIcon: giftToSend.icon,
        giftCoins: totalChargedCoins,
        quantity: succeededTargets.length,
        recipientId: succeededTargets[0].id,
        recipientName: recipientSummary,
      },
      activePartyRoom.sessionId
    ).catch(() => {});

    // Atomically increment session-scoped gift coins for EVERY targeted recipient (Host, VIP 1, and seated guests)
    // keyed by userId so totals persist across seat changes, reconnects, and leave/rejoin within this session.
    const recipientCoinDeltas = succeededTargets
      .filter((target) => Boolean(target?.id))
      .map((target) => ({ userId: target.id, deltaCoins: giftCost }));

    if (recipientCoinDeltas.length > 0) {
      const optimisticTotals: Record<string, number> = { ...roomUserGiftCoins };
      for (const item of recipientCoinDeltas) {
        const base = Math.max(
          Number(optimisticTotals[item.userId]) || 0,
          Number(activePartyRoom.participantGiftCoins?.[item.userId]) || 0
        );
        optimisticTotals[item.userId] = base + item.deltaCoins;
      }
      mergeRoomUserGiftCoins(optimisticTotals);
      realtimeSocket.syncPartyGiftCoins(
        activePartyRoom.id,
        recipientCoinDeltas,
        optimisticTotals,
        activePartyRoom.sessionId
      );
      incrementPartyParticipantCoinsAtomic(activePartyRoom.id, recipientCoinDeltas)
        .then((res) => {
          if (res?.success && res.participantGiftCoins) {
            mergeRoomUserGiftCoins(res.participantGiftCoins);
          }
        })
        .catch(() => {});
    }

    // Dynamically update Party Room Leaderboard with exact total gift coins & count
    setPartyGivers((prev) => {
      const mySenderId = auth.currentUser?.uid || currentUser.id;
      const existingIdx = prev.findIndex((g) => g.user.id === mySenderId || g.user.id === currentUser.id);
      let updated: PartyLeaderboardEntry[];
      if (existingIdx !== -1) {
        updated = prev.map((g, idx) =>
          idx === existingIdx
            ? {
                ...g,
                totalCoins: g.totalCoins + totalChargedCoins,
                giftCount: (g.giftCount || 0) + succeededTargets.length,
                lastGiftName: giftToSend.name,
                lastGiftIcon: giftToSend.icon,
              }
            : g
        );
      } else {
        updated = [
          ...prev,
          {
            user: { ...currentUser, id: mySenderId },
            totalCoins: totalChargedCoins,
            giftCount: succeededTargets.length,
            lastGiftName: giftToSend.name,
            lastGiftIcon: giftToSend.icon,
          },
        ];
      }
      return updated.sort((a, b) => b.totalCoins - a.totalCoins);
    });

    if (isRoomPKActive) {
      setLeftRoomPKScore((prev) => prev + totalChargedCoins);
    }

    // Activate / refresh TikTok-style floating round COMBO button (drawer closes, user taps COMBO up to x100)
    const comboSessionKey = `${giftToSend.id}_${succeededTargets.map((t) => t.id).join(',')}`;
    setFloatingPartyCombo({
      sessionKey: comboSessionKey,
      gift: hydratedGiftToSend,
      comboCount: comboNum,
      unitTapCost: totalChargedCoins,
      recipientLabel: recipientSummary,
      lastTapAtMs: now,
      durationMs: FLOATING_COMBO_WINDOW_MS,
      targets: succeededTargets,
    });

    if (!keepDrawerOpen && !options?.fromFloatingCombo) {
      setShowGiftDrawer(false);
      setGiftRecipientUser(null);
      showToast(
        succeededTargets.length > 1
          ? `Sent ${giftToSend.name} to ${recipientSummary} (${totalChargedCoins.toLocaleString()} 💰)! 🎁`
          : `Sent ${giftToSend.name} to ${recipientSummary}! 🎁`
      );
    }
  };

  const handlePartyFloatingComboTap = () => {
    if (!floatingPartyCombo) return;
    if (floatingPartyCombo.comboCount >= FLOATING_COMBO_MAX) return;
    const nextCount = Math.min(FLOATING_COMBO_MAX, floatingPartyCombo.comboCount + 1);
    handleSendSelectedGift({
      keepDrawerOpen: false,
      comboCount: nextCount,
      overrideGift: floatingPartyCombo.gift,
      lockedTargets: floatingPartyCombo.targets,
      fromFloatingCombo: true,
    });
  };

  // Seat Click handler (take empty seat / step down / lock / interact with occupied seat / VIP 1 Host-only controls)
  const handleSeatClick = async (seat: PartySeat) => {
    if (!activePartyRoom) return;

    const isVipSeat = seat.seatIndex === VIP_GUEST_SEAT_INDEX;

    if (seat.user === null) {
      // VIP 1 Guest Seat permission rule: locked by default; ONLY the Host can unlock and assign a guest.
      if (isVipSeat) {
        if (isHost) {
          setShowSeatActionModal(VIP_GUEST_SEAT_INDEX);
        } else {
          showToast(
            seat.isLocked
              ? 'VIP 1 is locked — only the Host can unlock & assign a VIP Guest 👑'
              : 'Only the Host can assign a VIP Guest to VIP 1 👑'
          );
        }
        return;
      }

      if (seat.isLocked) {
        if (canModerate) {
          setShowSeatActionModal(seat.seatIndex);
        } else {
          showToast('This seat is locked by the Host 🔒');
        }
        return;
      }

      if (kickedUserIds.includes(effectiveUserId) || blockedUserIds.includes(effectiveUserId)) {
        showToast('You cannot take a seat in this room! 🚫');
        return;
      }

      if (canModerate) {
        setShowSeatActionModal(seat.seatIndex);
        return;
      }

      void audioManager.unlock();
      const res = await toggleSeat(seat.seatIndex);
      if (res.success) {
        triggerSeatPopInEffect(seat.seatIndex, effectiveUserId, 0.78);
        showToast(`Joined Seat ${seat.seatIndex + 1} (Mic Muted 🔇)`);
      } else if (res.reason === 'IN_PROGRESS') {
        return;
      } else if (res.reason === 'SEAT_LOCKED') {
        showToast('This seat is locked by the Host 🔒');
      } else if (res.reason === 'SEAT_OCCUPIED') {
        showToast('That seat was just taken by someone else.');
      } else if (res.reason === 'USER_RESTRICTED') {
        showToast('You are restricted from taking a seat here. 🚫');
      } else if (res.reason === 'ROOM_CLOSED' || res.reason === 'ROOM_NOT_FOUND') {
        showToast('This Party Room is no longer active.');
      } else if (res.reason === 'SEAT_BUSY_RETRY') {
        showToast('Room is busy — please tap the seat again.');
      } else if (res.reason === 'AUTH_REQUIRED') {
        showToast('Please sign in to take a seat.');
      } else {
        showToast('Unable to join seat right now. Please tap again.');
      }
      return;
    }

    if (seat.user.id === effectiveUserId || seat.user.id === currentUser.id) {
      setShowSeatActionModal(seat.seatIndex);
      return;
    }

    setSelectedUserForActionSheet(seat.user);
    setSelectedUserSeatIndex(seat.seatIndex);
    setShowUserActionSheet(true);
  };

  const handleCopyHostId = async (id: string) => {
    const copied = await copyToClipboard(id);
    if (copied) {
      showToast(`Host ID ${id} copied! 📋`);
    }
  };

  // Filter chat feed by tab (gift events are shown only via top sliding gift banner, never in comment feed)
  const filteredChatItems = useMemo(() => {
    const nonGiftItems = chatItems.filter((c) => c.type !== 'gift');
    if (chatTab === 'ALL') return nonGiftItems;
    if (chatTab === 'ROOM') return nonGiftItems.filter((c) => c.type === 'room');
    if (chatTab === 'HOST') return nonGiftItems.filter((c) => c.type === 'host');
    if (chatTab === 'SYSTEM') return nonGiftItems.filter((c) => c.type === 'system');
    return nonGiftItems;
  }, [chatItems, chatTab]);

  // =========================================================================
  // Keep all React hooks above the conditional room/lobby returns.
  // Calling this memo below the activePartyRoom early-return changes hook order
  // when a user enters a room and causes React to crash into a blank screen.
  const filteredRooms = useMemo(() => {
    let list = [...partyRooms];

    if (activeCategory === 'Global') {
      return list.filter((r) => r.country === 'Global' || !r.country);
    }
    if (activeCategory === 'Pakistan') {
      return list.filter((r) => r.country === 'Pakistan');
    }
    if (activeCategory === 'UAE') {
      return list.filter((r) => r.country === 'UAE');
    }
    if (activeCategory === 'Saudi Arabia') {
      return list.filter((r) => r.country === 'Saudi Arabia');
    }

    // Trending & All: Sorted by dynamic ranking algorithm (Gifting & Viewers)
    // Formula: totalGiftCoins * 1.5 + activeViewers * 50
    return list.sort((a, b) => {
      const scoreA = (a.totalGiftCoins || 0) * 1.5 + (a.activeViewers || 0) * 50;
      const scoreB = (b.totalGiftCoins || 0) * 1.5 + (b.activeViewers || 0) * 50;
      return scoreB - scoreA;
    });
  }, [partyRooms, activeCategory]);

  // IF INSIDE AN ACTIVE PARTY ROOM (AND NOT SHOWING DISCOVERY UNDER KEEP) -> RENDER MASTER PARTY ROOM UI
  // =========================================================================
  if (activePartyRoom && !forceDiscoveryView) {
    const effectiveRoomMusicPlaying = Boolean(isMusicPlaying && activeMusicTrack);
    const currentMusicTitle = activeMusicTrack?.title || activePartyRoom.nowPlaying || 'Party Music';
    const remoteHostPresence = voiceParticipantsById.get(activePartyRoom.host.id);
    const isHostSeatedOnThrone =
      isHost ||
      (activePartyRoom.isHostPresent !== false &&
        (wsPartyViewers.some((v) => v.id === activePartyRoom.host.id) ||
          activePartyRoom.isHostPresent === true));
    const effectiveHostMicMuted = isHost
      ? isHostMicMuted
      : Boolean(remoteHostPresence ? remoteHostPresence.isMuted : false);
    const effectiveHostSpeaking =
      isHostSeatedOnThrone &&
      !effectiveHostMicMuted &&
      (isHost
        ? isHostSpeaking
        : Boolean(
            remoteHostPresence?.isSpeaking || remoteSpeakingPeerIds.has(activePartyRoom.host.id)
          ));

    return (
      <div
        ref={partyRoomRootRef}
        onDoubleClick={(e) => {
          spawnHeart(e.clientX, e.clientY);
          spawnHeart(e.clientX + 10, e.clientY - 20);
          if (Date.now() - lastHeartSentAtRef.current > 180) {
            lastHeartSentAtRef.current = Date.now();
            if (activePartyRoom?.id) sendLiveHeart('party', activePartyRoom.id, activePartyRoom.sessionId).catch((err) => console.warn('[Party heart send]', err));
          }
        }}
        onTouchStart={handleScreenTouchOrClick}
        className="relative w-full h-full bg-[#080313] text-white flex flex-col overflow-hidden select-none z-40"
      >
        <PullToRefresh
          scrollContainerRef={partyRoomRootRef}
          label="Refreshing Party Room..."
          onRefresh={() => refreshScope('party_room')}
        />
        {/* Mounted DOM Audio Outputs for Two-Way Cloudflare SFU Party Voice (strict self-echo filter) */}
        <div className="fixed left-0 bottom-0 w-2 h-2 opacity-0 pointer-events-none overflow-hidden">
          {remotePartyStreams
            .filter(({ peerId }) => peerId !== effectiveUserId && peerId !== auth.currentUser?.uid)
            .map(({ peerId, stream }) => (
              <PartyRemoteAudioPlayer
                key={peerId}
                peerId={peerId}
                stream={stream}
                isSpeakerOn={isSpeakerOn}
                onRegisterAudioEl={registerPartyAudioEl}
                onAutoplayStateChange={handleAutoplayStateChange}
              />
            ))}
        </div>

        {/* =====================================================================
            1. PARTY ROOM BACKGROUND (14 HD PNG Backdrops + Custom Gallery Photo)
           ===================================================================== */}
        <PartyRoomAtmosphere
          isMusicPlaying={effectiveRoomMusicPlaying}
          theme={roomBackground}
          customBackgroundUrl={customPartyBg}
          hostAvatar={getHdImageUrl(activePartyRoom.coverImageUrl || activePartyRoom.host.avatar)}
        />

        {/* LAYER 2 (z-[5]): Background Gift Animation Layers (up to 3 concurrent multi-user gifts, voice-safe) */}
        {activePartyGiftAnimations
          .filter((ev) => ev.roomId === activePartyRoom.id)
          .map((giftEv, idx) => (
            <GiftAnimationOverlay
              key={`party_bg_${giftEv.id}`}
              layer="background"
              slotIndex={idx}
              preserveVoiceAudio={true}
              roomSpeakerMuted={!isSpeakerOn}
              currentEvent={giftEv}
              onComplete={handlePartyGiftOverlayComplete}
              onDurationDetected={handlePartyGiftDurationDetected}
              onProgress={handlePartyGiftPlaybackProgress}
            />
          ))}

        {/* Toast Alert Feedback */}
        {toastMessage && (
          <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#180E2C]/95 border border-[#A855F7]/40 text-white text-xs font-bold shadow-2xl backdrop-blur-md flex items-center gap-2 animate-bounce pointer-events-none max-w-[calc(100%-2rem)]">
            <Sparkles className="w-3.5 h-3.5 text-[#EC4899]" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Floating Animated Hearts Area (positioned cleanly above corner vinyl turntable) */}
        <div className="absolute right-5 bottom-44 z-20 pointer-events-none w-20 h-48 flex flex-col items-center justify-end">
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

        {/* LAYER 5 (z-[35]): Foreground Gift Animation Layers (up to 3 concurrent multi-user gifts, voice-safe) */}
        {activePartyGiftAnimations
          .filter((ev) => ev.roomId === activePartyRoom.id)
          .map((giftEv, idx) => (
            <GiftAnimationOverlay
              key={`party_fg_${giftEv.id}`}
              layer="foreground"
              slotIndex={idx}
              preserveVoiceAudio={true}
              roomSpeakerMuted={!isSpeakerOn}
              currentEvent={giftEv}
              onComplete={handlePartyGiftOverlayComplete}
              onDurationDetected={handlePartyGiftDurationDetected}
              onProgress={handlePartyGiftPlaybackProgress}
            />
          ))}

        {/* =====================================================================
            2. COMPACT TRANSPARENT TOP ROOM HEADER (Matches Reference UI)
           ===================================================================== */}
        {(() => {
          const liveBoxesCount = partyGiftBoxes.filter(
            (b) => b.status === 'active' && b.remainingCoins > 0 && b.expiresAtMs > Date.now()
          ).length;
          const roomDisplayId =
            activePartyRoom.host.uniqueId ||
            activePartyRoom.id.replace(/^party_host_/, '').slice(0, 8).toUpperCase();

          return (
            <div className="relative z-[45] pt-2 px-3 pb-1 flex flex-col gap-1.5 bg-transparent shrink-0">
              {/* Row 1: Room Name + ID Glass Pill on Left | Viewers, Share, Minimize & Exit on Right */}
              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-2xl bg-black/40 backdrop-blur-md border border-white/15 min-w-0 max-w-[60%] shadow-md">
                  <img
                    src={getHdImageUrl(
                      activePartyRoom.coverImageUrl || activePartyRoom.host.avatar,
                      DEFAULT_AVATAR_URL
                    )}
                    alt="Room cover"
                    referrerPolicy="no-referrer"
                    onClick={() => {
                      setSelectedUserForActionSheet(activePartyRoom.host);
                      setSelectedUserSeatIndex(null);
                      setShowUserActionSheet(true);
                    }}
                    className="w-9 h-9 rounded-xl object-cover border border-white/25 shrink-0 cursor-pointer"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <h2 className="text-[12.5px] font-black text-white truncate leading-tight tracking-wide">
                        {liveRoomTitleOverride ||
                          activePartyRoom.title ||
                          resolveSeatDisplayName(activePartyRoom.host, 'Party Room')}
                      </h2>
                      {hasRoomManagementPower && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditRoomTitleInput(
                              liveRoomTitleOverride || activePartyRoom.title || ''
                            );
                            setShowEditRoomTitleModal(true);
                          }}
                          className="w-5 h-5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white/90 shrink-0 cursor-pointer transition-colors"
                          title="Edit Room Name"
                          aria-label="Edit Room Name"
                        >
                          <Pencil className="w-2.5 h-2.5" />
                        </button>
                      )}
                      {!isHost && (
                        <button
                          type="button"
                          onClick={async () => {
                            const nextFollow = await toggleFollowUser(activePartyRoom.host);
                            const isFriendNow = nextFollow && isHostFollowingMe;
                            showToast(
                              isFriendNow
                                ? 'You & Host are now Friends! 🤝💜'
                                : nextFollow
                                  ? 'Following Host! 💜'
                                  : 'Unfollowed Host'
                            );
                          }}
                          className={`px-1.5 py-0.5 rounded-full text-[8.5px] font-bold transition-all cursor-pointer shrink-0 ${
                            isFollowingHost
                              ? isHostFollowingMe
                                ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/40'
                                : 'bg-white/15 text-white/90 border border-white/20'
                              : 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white'
                          }`}
                        >
                          {isFollowingHost ? (isHostFollowingMe ? 'Friends' : '✓') : '+'}
                        </button>
                      )}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1 text-[10px] text-zinc-300/90 tabular-nums min-w-0">
                      <span className="truncate">ID:{roomDisplayId}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Active Audience Pill + Share + Minimize + Power Exit */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowViewersModal(true)}
                    className="h-8 pl-1 pr-2.5 rounded-full bg-black/40 backdrop-blur-md border border-white/15 hover:bg-black/60 flex items-center gap-1.5 text-white cursor-pointer transition-colors"
                    title="View Live Audience"
                  >
                    <img
                      src={safeImageSrc(activePartyRoom.host.avatar, DEFAULT_AVATAR_URL)}
                      alt={activePartyRoom.host.displayName}
                      referrerPolicy="no-referrer"
                      className="w-6 h-6 rounded-full object-cover border border-amber-300/60"
                    />
                    <span className="text-[11px] font-extrabold tabular-nums">
                      {activeViewers.toLocaleString()}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleManualPartyRefresh()}
                    disabled={isRefreshingPartyRoom}
                    className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/15 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer active:scale-90 transition-all disabled:opacity-70"
                    title="Refresh Party Room & Voice"
                    aria-label="Refresh Party Room"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingPartyRoom ? 'animate-spin text-emerald-300' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowShareModal(true)}
                    className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/15 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer active:scale-90 transition-all"
                    title="Share Party Room"
                    aria-label="Share Party Room"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPartyMinimized(true);
                      setActiveTab('party');
                      setCurrentScreen('party');
                      showToast('Party Room kept live in mini mode • BROAD section open 🎙️');
                    }}
                    className="h-8 px-2.5 rounded-full bg-purple-600/55 backdrop-blur-md border border-purple-300/40 hover:bg-purple-500/70 flex items-center gap-1 text-white cursor-pointer active:scale-95 transition-all shadow-md"
                    title="Keep Party Room running in background & open BROAD section"
                    aria-label="Keep Party Room"
                  >
                    <Minimize2 className="w-3 h-3" />
                    <span className="text-[10px] font-black tracking-wide uppercase">KEEP</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExitClick}
                    className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/15 hover:bg-rose-500/35 flex items-center justify-center text-white cursor-pointer active:scale-90 transition-all"
                    title="Exit Party Room"
                    aria-label="Exit Party Room"
                  >
                    <Power className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Row 2: Room Coins Counter on Left | Top 100+ Leaderboard Pill on Right */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openLeaderboard('hourly')}
                    className="h-6 px-2.5 rounded-full bg-black/38 backdrop-blur-md border border-white/12 hover:bg-black/55 flex items-center gap-1.5 text-white cursor-pointer transition-colors"
                    title="Global Ranking"
                  >
                    <span className="text-[11px] leading-none">🪙</span>
                    <span className="text-[11px] font-extrabold text-amber-200 tabular-nums">
                      {(activePartyRoom.totalGiftCoins || 0).toLocaleString()}
                    </span>
                  </button>
                  {liveBoxesCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowGiftBoxModal(true)}
                      className="h-6 px-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-black text-[9.5px] font-black animate-pulse cursor-pointer flex items-center gap-1"
                    >
                      <GiftIcon className="w-2.5 h-2.5" />
                      <span>BOX ({liveBoxesCount})</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => openLeaderboard('hourly')}
                  className="h-6 px-2.5 rounded-full bg-black/38 backdrop-blur-md border border-white/12 hover:bg-black/55 flex items-center gap-1 text-[11px] font-bold text-white cursor-pointer transition-colors"
                  title="Global Top 100 Ranking"
                >
                  <Trophy className="w-3 h-3 text-amber-300" />
                  <span>Top 100</span>
                </button>
              </div>
            </div>
          );
        })()}

        {/* Dedicated non-blocking VIP Entry Animation lane (directly below header) */}
        <div className="relative z-[42] h-0 overflow-visible pointer-events-none">
          <VipEntryBannerOverlay
            currentEvent={
              activeVipEntry && activeVipEntry.roomId === activePartyRoom.id
                ? activeVipEntry
                : null
            }
            onComplete={handleVipEntryComplete}
          />
        </div>

        {/* Non-blocking Room Continuity Banner when Original Owner is Temporarily Away */}
        {isOwnerAway && (
          <div className="relative z-30 px-3 pt-1 flex justify-center pointer-events-none">
            <div
              className={`px-3 py-1 rounded-full backdrop-blur-md border text-[10px] font-bold flex items-center gap-1.5 shadow-md ${
                isActingHost
                  ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                  : 'bg-black/55 border-purple-400/35 text-purple-200'
              }`}
            >
              <Crown className="w-3 h-3 text-amber-300 shrink-0" />
              <span className="truncate max-w-[260px]">
                {isActingHost
                  ? 'You are Acting Owner • Managing room while Host is away'
                  : actingHostName
                    ? `Host away • ${actingHostName} managing room`
                    : 'Host temporarily away • Room remains live'}
              </span>
            </div>
          </div>
        )}

        {/* Autoplay Recovery Banner for Remote Party Voice & Synced Room Music */}
        {(partyAudioAutoplayBlocked || (musicAutoplayBlocked && effectiveRoomMusicPlaying)) && (
          <div className="relative z-30 px-3 py-1.5 flex justify-center">
            <button
              onClick={() => {
                setIsSpeakerOn(true);
                isSpeakerOnRef.current = true;
                partyMusicPlayer.setSpeakerOn(true);
                partyMusicPlayer.unlock();
                unlockAllRemoteAudioPlayback();
              }}
              className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-[11px] font-black shadow-lg border border-white/25 cursor-pointer flex items-center gap-1.5 animate-pulse"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>
                {partyAudioAutoplayBlocked
                  ? 'Tap to Unmute Room Audio'
                  : 'Tap to Hear Room Music 🎵'}
              </span>
            </button>
          </div>
        )}

        {/* Subtle Non-Blocking Reconnecting Pill (only shown when actually offline/reconnecting) */}
        {partyVoiceReconnecting && !partyVoiceError && (
          <div className="relative z-30 mt-0.5 flex justify-center pointer-events-none">
            <div className="px-3 py-0.5 rounded-full bg-amber-950/85 border border-amber-500/35 text-amber-200 text-[10px] font-semibold flex items-center gap-1.5 shadow">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span>{partyVoiceReconnecting}</span>
            </div>
          </div>
        )}

        {/* Permanent Non-Retryable Notice (e.g., Microphone Permission Disabled) */}
        {partyVoiceError && (
          <div className="relative z-30 mx-3 mt-1 px-3 py-1.5 rounded-xl bg-rose-950/90 border border-rose-500/40 text-rose-200 text-[10px] flex items-center justify-between gap-2">
            <span className="leading-snug break-words">{partyVoiceError}</span>
            <button
              onClick={() => setPartyVoiceError(null)}
              className="text-rose-300 hover:text-white font-bold cursor-pointer shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* =====================================================================
            AVAILABLE PARTY ROOM CONTENT AREA (Below Header)
            Dynamic Split:
            - Up to 12 seats (Levels 1, 2, 3): Seats <= 50% height, Lower Area >= 50%
            - 16 seats (Level 4): Seats <= 60% height, Lower Area >= 40%
           ===================================================================== */}
        <div className="relative z-10 flex-1 min-h-0 flex flex-col w-full overflow-hidden">
        {isRoomPKActive && activePKChallenger ? (
          <div className="shrink-0 w-full">
            <RoomPKSplitStage
              myRoom={activePartyRoom}
              opponentRoom={activePKChallenger}
              mySeats={activeGuestSeats}
              myPartyLevel={partyLevel}
              myRoomScore={leftRoomPKScore}
              opponentRoomScore={rightRoomPKScore}
              timeLeft={roomPKTimeLeft}
              isHost={isHost}
              isHostSpeaking={effectiveHostSpeaking}
              onEndPK={() => {
                setIsRoomPKActive(false);
                setShowRoomPKVictoryModal(true);
              }}
              onHostMicToggle={() => {
                if (isHost) {
                  const nextState = !isHostMicMuted;
                  setIsHostMicMuted(nextState);
                  partyRtcRouter.toggleMicrophone(!nextState);
                  showToast(nextState ? 'Host Mic Muted 🔇' : 'Host Mic Live 🎙️');
                }
              }}
              isHostMicMuted={effectiveHostMicMuted}
              onSeatClick={handleSeatClick}
            />
          </div>
        ) : (
          <div
            ref={partyStageRef}
            className={`relative z-10 w-full shrink-0 flex flex-col items-center px-2.5 pt-2.5 pb-0.5 overflow-y-auto scrollbar-none transition-[max-height] duration-300 ${
              partyLevel === 4 ? 'max-h-[58%]' : partyLevel === 3 ? 'max-h-[54%]' : 'max-h-[48%]'
            }`}
          >
            {/* UPPER ROW: Compact Circular HOST Seat + VIP 1 Seat */}
            <div className="flex items-start justify-center gap-7 sm:gap-10 w-full max-w-sm mx-auto shrink-0 pt-0.5">
              {/* 1. HOST SEAT */}
              <div className="flex flex-col items-center shrink-0">
                <div className="relative">
                  {isHostSeatedOnThrone ? (
                    <div
                      className="relative cursor-pointer group"
                      onClick={() => {
                        if (isHost) {
                          const nextState = !isHostMicMuted;
                          setIsHostMicMuted(nextState);
                          partyRtcRouter.toggleMicrophone(!nextState);
                          showToast(nextState ? 'Host Mic Muted 🔇' : 'Host Mic Live 🎙️');
                        } else {
                          setSelectedUserForActionSheet(activePartyRoom.host);
                          setSelectedUserSeatIndex(null);
                          setShowUserActionSheet(true);
                        }
                      }}
                    >
                      {effectiveHostSpeaking && (
                        <>
                          <div className="absolute -inset-2 rounded-full border-2 border-[#EC4899]/75 animate-ping opacity-75 pointer-events-none" />
                          <div className="absolute -inset-3 rounded-full border border-[#A855F7]/45 animate-pulse pointer-events-none" />
                        </>
                      )}

                      <AnimatedSeatThemeFrame
                        theme={seatTheme}
                        role="host"
                        compact={partyLevel === 4}
                        vipTier={resolveSeatVipTier(activePartyRoom.host)}
                        sizeClass={
                          partyLevel === 4
                            ? 'w-[50px] h-[50px] sm:w-[56px] sm:h-[56px]'
                            : 'w-[58px] h-[58px] sm:w-[64px] sm:h-[64px]'
                        }
                      >
                        <div className="w-full h-full rounded-full overflow-hidden bg-[#120826] transition-transform group-hover:scale-[1.03]">
                          <img
                            src={resolveStableUserAvatar(activePartyRoom.host.id, activePartyRoom.host.avatar)}
                            alt={activePartyRoom.host.displayName}
                            referrerPolicy="no-referrer"
                            loading="eager"
                            decoding="async"
                            onError={handleAvatarImgError(activePartyRoom.host.id)}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </AnimatedSeatThemeFrame>
                    </div>
                  ) : (
                    <AnimatedSeatThemeFrame
                      theme={seatTheme}
                      role="host"
                      compact={partyLevel === 4}
                      sizeClass={
                        partyLevel === 4
                          ? 'w-[50px] h-[50px] sm:w-[56px] sm:h-[56px]'
                          : 'w-[58px] h-[58px] sm:w-[64px] sm:h-[64px]'
                      }
                    >
                      <div
                        className="relative w-full h-full rounded-full overflow-hidden"
                        title="Host Seat Empty — Host is currently away"
                      >
                        <AnimatedEmptySeatSofa
                          theme={seatTheme}
                          isVip
                          compact={partyLevel === 4}
                        />
                      </div>
                    </AnimatedSeatThemeFrame>
                  )}

                  {/* Host Mic Badge */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isHost) {
                        const nextState = !isHostMicMuted;
                        setIsHostMicMuted(nextState);
                        partyRtcRouter.toggleMicrophone(!nextState);
                        showToast(nextState ? 'Host Mic Muted 🔇' : 'Host Mic Live 🎙️');
                      }
                    }}
                    className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center border border-white/40 shadow-md z-30 ${
                      isHost ? 'cursor-pointer' : 'cursor-default'
                    } ${
                      effectiveHostMicMuted
                        ? 'bg-rose-600 text-white'
                        : 'bg-emerald-500 text-black'
                    }`}
                    title={effectiveHostMicMuted ? 'Host Mic Muted' : 'Host Mic On'}
                    aria-label={effectiveHostMicMuted ? 'Host Mic Muted' : 'Host Mic On'}
                  >
                    {effectiveHostMicMuted ? (
                      <MicOff className="w-2.5 h-2.5" />
                    ) : (
                      <Mic className="w-2.5 h-2.5" />
                    )}
                  </button>

                  {/* Host Seat Emoji Reaction Trigger & Floating Overlay */}
                  <SeatEmojiFloater emojis={activeSeatEmojis.filter((e) => e.seatKey === 'host')} />
                  {isHost && isHostSeatedOnThrone && broadAdminConfig.allowSeatEmojis !== false && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSeatEmojiPickerTarget({ seatKey: 'host', label: 'Host Seat' });
                      }}
                      className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-500/90 hover:bg-amber-400 text-black border border-white/60 shadow-md flex items-center justify-center z-30 active:scale-90 transition-transform"
                      title="Send Seat Emoji"
                      aria-label="Send Host Seat Emoji"
                    >
                      <Smile className="w-3 h-3" />
                    </button>
                  )}
                </div>

                <span
                  className={`${
                    isHostSeatedOnThrone && resolveSeatVipTier(activePartyRoom.host) > 0 ? 'mt-2' : 'mt-1'
                  } text-[10px] font-bold text-white/95 truncate max-w-[76px] drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]`}
                >
                  {isHostSeatedOnThrone
                    ? resolveSeatDisplayName(activePartyRoom.host, 'Host')
                    : 'Host'}
                </span>
                {isHostSeatedOnThrone && (
                  <div
                    className="mt-0.5 flex items-center gap-0.5 px-1.5 py-0 rounded-full bg-black/50 border border-amber-400/25 text-amber-300 text-[8px] font-bold leading-tight tabular-nums"
                    title="Host session gift coins"
                  >
                    <span>🎁</span>
                    <span>{formatSeatGiftCoins(getUserSessionGiftCoins(activePartyRoom.host.id))}</span>
                  </div>
                )}
              </div>

              {/* 2. VIP 1 SEAT */}
              <div
                onClick={() => handleSeatClick(vipGuestSeat)}
                className="flex flex-col items-center shrink-0 cursor-pointer group transition-transform active:scale-95"
                title={
                  vipGuestSeat.user
                    ? `VIP 1 • ${vipGuestSeat.user.displayName}`
                    : vipGuestSeat.isLocked
                    ? 'VIP 1 (Locked — Host only can unlock & assign)'
                    : 'VIP 1 (Unlocked — Host can assign a VIP Guest)'
                }
              >
                <div className="relative">
                  {vipGuestSeat.user && vipGuestSeat.isSpeaking && !vipGuestSeat.isMuted && (
                    <>
                      <div className="absolute -inset-2 rounded-full border-2 border-amber-400/80 animate-ping opacity-75 pointer-events-none" />
                      <div className="absolute -inset-3 rounded-full border border-[#A855F7]/50 animate-pulse pointer-events-none" />
                    </>
                  )}

                  <AnimatedSeatThemeFrame
                    theme={seatTheme}
                    role="vip"
                    compact={partyLevel === 4}
                    vipTier={vipGuestSeat.user ? resolveSeatVipTier(vipGuestSeat.user) : 0}
                    sizeClass={
                      partyLevel === 4
                        ? 'w-[50px] h-[50px] sm:w-[56px] sm:h-[56px]'
                        : 'w-[58px] h-[58px] sm:w-[64px] sm:h-[64px]'
                    }
                  >
                    {vipGuestSeat.user ? (
                      <div className="w-full h-full rounded-full overflow-hidden bg-[#120826] transition-transform group-hover:scale-[1.03]">
                        <img
                          src={resolveStableUserAvatar(vipGuestSeat.user.id, vipGuestSeat.user.avatar)}
                          alt={vipGuestSeat.user.displayName}
                          referrerPolicy="no-referrer"
                          loading="eager"
                          decoding="async"
                          onError={handleAvatarImgError(vipGuestSeat.user.id)}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <AnimatedEmptySeatSofa
                        theme={seatTheme}
                        isLocked={vipGuestSeat.isLocked}
                        isVip
                        compact={partyLevel === 4}
                      />
                    )}
                  </AnimatedSeatThemeFrame>

                  {/* VIP 1 Seat Emoji Overlay & Trigger */}
                  <SeatEmojiFloater emojis={activeSeatEmojis.filter((e) => e.seatKey === 'vip')} />
                  {vipGuestSeat.user &&
                    vipGuestSeat.user.id === effectiveUserId &&
                    broadAdminConfig.allowSeatEmojis !== false && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSeatEmojiPickerTarget({ seatKey: 'vip', label: 'VIP 1 Seat' });
                        }}
                        className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-500/90 hover:bg-amber-400 text-black border border-white/60 shadow-md flex items-center justify-center z-30 active:scale-90 transition-transform"
                        title="Send Seat Emoji"
                        aria-label="Send VIP Seat Emoji"
                      >
                        <Smile className="w-3 h-3" />
                      </button>
                    )}

                  {vipGuestSeat.user && (
                    <div
                      className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center border border-white/30 shadow-md z-30 ${
                        vipGuestSeat.isMuted
                          ? vipGuestSeat.isHostMuted
                            ? 'bg-rose-700 text-white ring-1 ring-amber-400'
                            : 'bg-rose-600 text-white'
                          : 'bg-emerald-500 text-black'
                      }`}
                    >
                      {vipGuestSeat.isHostMuted ? (
                        <Lock className="w-2.5 h-2.5 text-amber-300" />
                      ) : vipGuestSeat.isMuted ? (
                        <MicOff className="w-2.5 h-2.5" />
                      ) : (
                        <Mic className="w-2.5 h-2.5" />
                      )}
                    </div>
                  )}
                </div>

                <span
                  className={`${
                    vipGuestSeat.user && resolveSeatVipTier(vipGuestSeat.user) > 0 ? 'mt-2' : 'mt-1'
                  } text-[10px] font-bold text-amber-200/95 tracking-wide truncate max-w-[76px] drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]`}
                >
                  {vipGuestSeat.user
                    ? resolveSeatDisplayName(vipGuestSeat.user, 'VIP 1')
                    : 'VIP 1'}
                </span>
                {vipGuestSeat.user && (
                  <div
                    className="mt-0.5 flex items-center gap-0.5 px-1.5 py-0 rounded-full bg-black/50 border border-amber-400/25 text-amber-300 text-[8px] font-bold leading-tight tabular-nums"
                    title="VIP session gift coins"
                  >
                    <span>🎁</span>
                    <span>{formatSeatGiftCoins(getUserSessionGiftCoins(vipGuestSeat.user.id))}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Real-Time Frequency-Based Audio Visualizer */}
            <PartyAudioVisualizer
              roomId={activePartyRoom.id}
              theme={seatTheme}
              isSpeakerOn={isSpeakerOn}
              isMusicPlaying={effectiveRoomMusicPlaying}
              remoteStreams={remotePartyStreams}
              stageContainerRef={partyStageRef}
              compact={true}
            />

            {/* ===================================================================
                GLASS-ORB GUEST SEATS GRID (4 / 8 / 12 / 16 — Strictly <= 60% Stage)
               =================================================================== */}
            <div className="w-full mt-1.5 shrink-0">
              {partyLevel === 1 && (
                <div className="grid grid-cols-4 gap-x-2.5 gap-y-2 max-w-sm mx-auto w-full px-1">
                  {activeGuestSeats.map((seat) => renderGuestSeat(seat, 'lg'))}
                </div>
              )}

              {partyLevel === 2 && (
                <div className="grid grid-cols-4 gap-x-2.5 gap-y-2 max-w-sm mx-auto w-full px-1">
                  {activeGuestSeats.map((seat) => renderGuestSeat(seat, 'md'))}
                </div>
              )}

              {partyLevel === 3 && (
                <div className="grid grid-cols-4 gap-x-2 gap-y-1.5 max-w-sm mx-auto w-full px-1">
                  {activeGuestSeats.map((seat) => renderGuestSeat(seat, 'sm'))}
                </div>
              )}

              {partyLevel === 4 && (
                <div className="grid grid-cols-4 gap-x-2 gap-y-1 max-w-sm mx-auto w-full px-1">
                  {activeGuestSeats.map((seat) => renderGuestSeat(seat, 'xs'))}
                </div>
              )}
            </div>

            {/* Dynamic Seat Expansion prompt if room is full — Host & Moderator */}
            {isRoomFull && nextTargetTier && canModerate && (
              <div className="mt-1.5 px-2.5 py-1 rounded-xl bg-black/55 border border-white/20 backdrop-blur-md flex items-center justify-between gap-2 max-w-xs mx-auto w-full shrink-0">
                <div className="min-w-0">
                  <p className="text-[10px] font-black text-white truncate">
                    All {maxGuestSeats} Seats Full
                  </p>
                  <p className="text-[8.5px] text-zinc-300 truncate">
                    {canHostUpgrade ? `Expand to ${nextTargetTier.name}` : `Req Lv.${nextTargetTier.requiredLevel}`}
                  </p>
                </div>
                {canHostUpgrade && (
                  <button
                    type="button"
                    onClick={() => handleConvertRoomLevel(nextTargetTier.level)}
                    className="px-2.5 py-1 rounded-lg bg-white text-black text-[9.5px] font-black hover:bg-zinc-200 active:scale-95 transition-all shrink-0 cursor-pointer flex items-center gap-1"
                  >
                    <Zap className="w-2.5 h-2.5 text-amber-500 fill-amber-500" />
                    <span>Expand</span>
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* =====================================================================
            4. LOWER 40% AREA: TRANSPARENT FILTERED CHAT + FLOATING DOCK BAR
           ===================================================================== */}
        {(() => {
          const occupiedStageSpeakers =
            (isHostSeatedOnThrone ? 1 : 0) +
            activeGuestSeats.filter((s) => Boolean(s.user)).length +
            (vipGuestSeat?.user ? 1 : 0);
          const isMicLive = canUseSpeakerMic && (isHost ? !isHostMicMuted : !isMicMuted);
          const filteredChatItems = chatItems.filter((item) => {
            if (item.type === 'gift') return false;
            if (chatFilter === 'chat') return item.type === 'room' || item.type === 'host' || item.isAiBot;
            return true;
          });

          return (
            <div className="relative z-40 flex-1 min-h-0 flex flex-col justify-end w-full">
              {/* Right-Side Compact Floating Widgets (Vinyl Music + Ludo Game + Level) */}
              <div className="absolute right-2.5 bottom-[72px] z-30 flex flex-col items-center gap-2">
                <PartyMusicVinylWidget
                  isPlaying={effectiveRoomMusicPlaying}
                  trackTitle={currentMusicTitle}
                  canModerate={canModerate}
                  onOpenMusicModal={() => {
                    partyMusicPlayer.unlock();
                    setShowMusicModal(true);
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowLudoModal(true)}
                  className="w-10 h-10 rounded-2xl bg-black/40 backdrop-blur-md border border-white/15 hover:bg-white/15 flex items-center justify-center text-white shadow-lg active:scale-90 transition-all cursor-pointer"
                  title="Play Party Ludo"
                  aria-label="Play Party Ludo"
                >
                  <Gamepad2 className="w-5 h-5 text-emerald-300" />
                </button>
                <button
                  type="button"
                  onClick={() => openLeaderboard('hourly')}
                  className="px-2 py-0.5 rounded-full bg-black/45 backdrop-blur-md border border-amber-300/35 text-[9.5px] font-black text-amber-200 tabular-nums cursor-pointer"
                  title="Global Top 100 Ranking"
                >
                  Lv.{currentUser.level ?? 0}
                </button>
              </div>

              {/* Transparent Comment Filter Bar + Floating Comments Stream */}
              <div className="flex-1 min-h-0 flex flex-col justify-end px-3 pt-1 pb-1.5">
                {/* Filter Tabs Row (All | Chat | Gift + Clear Trash for Host/Mods + Collapse Toggle) */}
                <div className="flex items-center gap-1.5 mb-1.5 pr-[60px] shrink-0">
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'chat', label: 'Chat' },
                    ] as const
                  ).map((tab) => {
                    const active = chatFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setChatFilter(tab.id);
                          if (chatCollapsed) setChatCollapsed(false);
                        }}
                        className={`h-7 px-3 rounded-xl text-[11px] font-bold backdrop-blur-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-black/45 border-emerald-400/80 text-emerald-200'
                            : 'bg-black/35 border-white/12 text-zinc-200 hover:bg-black/50'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}

                  {canModerate && (
                    <button
                      type="button"
                      onClick={handleClearChat}
                      className="w-7 h-7 rounded-xl bg-black/38 backdrop-blur-md border border-white/12 hover:bg-rose-500/30 hover:border-rose-400/50 flex items-center justify-center text-zinc-200 hover:text-white transition-colors cursor-pointer shrink-0"
                      title="Clear Comment History for Everyone"
                      aria-label="Clear Comment History"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setChatCollapsed((v) => !v)}
                    className="w-7 h-7 rounded-xl bg-black/38 backdrop-blur-md border border-white/12 hover:bg-black/55 flex items-center justify-center text-zinc-200 transition-colors cursor-pointer shrink-0"
                    title={chatCollapsed ? 'Show Comments' : 'Minimize Comments'}
                    aria-label={chatCollapsed ? 'Show Comments' : 'Minimize Comments'}
                  >
                    {chatCollapsed ? (
                      <ChevronDown className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronUp className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Real-Time User Join Pill */}
                {joinNotification && (
                  <div
                    key={joinNotification.id}
                    className="mb-1 inline-flex items-center gap-1.5 w-fit max-w-[78%] px-2.5 py-1 rounded-xl bg-black/45 border border-emerald-400/35 text-emerald-100 text-[10.5px] font-semibold backdrop-blur-md animate-fadeIn pointer-events-none shrink-0"
                  >
                    <span className="truncate">👋 {joinNotification.name} entered the room</span>
                  </div>
                )}

                {/* Transparent Floating Comment Stream */}
                {!chatCollapsed && (
                  <div className="flex-1 min-h-[60px] overflow-y-auto space-y-1.5 scrollbar-none pr-[60px] mb-1 [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_100%)]">
                    {chatFilter === 'all' && (
                      <div className="px-3 py-2 rounded-2xl bg-black/38 backdrop-blur-[2px] border border-white/10 text-[11px] leading-snug text-emerald-300/95 max-w-full">
                        Welcome to Alpha Mate Party. Please be respectful, polite, and create a great live voice community.
                      </div>
                    )}

                    {filteredChatItems.map((item) => {
                      const canSwipeReply = !item.isAiBot && item.type !== 'system';
                      const isSwipingThis = swipingMsgId === item.id;
                      const isHighlighted = highlightedMsgId === item.id;

                      return (
                        <div
                          key={item.id}
                          data-party-msg-id={item.id}
                          onTouchStart={(e) => {
                            if (!canSwipeReply || e.touches.length !== 1) return;
                            swipeTouchStartRef.current = {
                              id: item.id,
                              x: e.touches[0].clientX,
                              y: e.touches[0].clientY,
                            };
                          }}
                          onTouchMove={(e) => {
                            const start = swipeTouchStartRef.current;
                            if (!start || start.id !== item.id || e.touches.length !== 1) return;
                            const dx = e.touches[0].clientX - start.x;
                            const dy = Math.abs(e.touches[0].clientY - start.y);
                            if (dx > 8 && dx > dy * 1.2) {
                              setSwipingMsgId(item.id);
                              setSwipeOffsetPx(Math.min(58, dx));
                            }
                          }}
                          onTouchEnd={() => {
                            const start = swipeTouchStartRef.current;
                            if (start && start.id === item.id && swipeOffsetPx >= 40) {
                              setReplyTarget({
                                messageId: item.id,
                                senderId: item.sender.id,
                                senderName: item.sender.displayName,
                                text: item.text,
                                type: item.type,
                              });
                              window.setTimeout(() => chatInputRef.current?.focus(), 40);
                            }
                            swipeTouchStartRef.current = null;
                            setSwipingMsgId(null);
                            setSwipeOffsetPx(0);
                          }}
                          onTouchCancel={() => {
                            swipeTouchStartRef.current = null;
                            setSwipingMsgId(null);
                            setSwipeOffsetPx(0);
                          }}
                          style={
                            isSwipingThis && swipeOffsetPx > 0
                              ? { transform: `translate3d(${swipeOffsetPx}px, 0, 0)`, transition: 'none' }
                              : undefined
                          }
                          onClick={() => handleCommentUserClick(item.sender)}
                          className={`flex items-start gap-1.5 text-xs leading-snug animate-fadeIn px-2.5 py-1.5 rounded-2xl backdrop-blur-[2px] border transition-all w-fit max-w-full ${
                            item.isAiBot
                              ? 'bg-indigo-950/60 border-indigo-400/35 text-indigo-50 cursor-default'
                              : item.systemEvent === 'leave'
                              ? 'bg-black/38 border-rose-400/25 text-rose-100/90 cursor-pointer hover:bg-black/55'
                              : item.systemEvent === 'join'
                              ? 'bg-black/38 border-emerald-400/25 text-emerald-100/95 cursor-pointer hover:bg-black/55'
                              : 'text-zinc-100 cursor-pointer hover:bg-black/55 bg-black/38 border-white/10'
                          } ${isHighlighted ? 'animate-msg-jump-highlight border-amber-400/70' : ''}`}
                          title={item.isAiBot ? 'Alpha AI Party Assistant' : 'Swipe right to reply • Tap for profile'}
                        >
                          <img
                            src={
                              item.isAiBot
                                ? GEMINI_ASSISTANT_AVATAR
                                : resolveStableUserAvatar(item.sender.id, item.sender.avatar)
                            }
                            alt={item.sender.displayName}
                            referrerPolicy="no-referrer"
                            onError={handleAvatarImgError(item.sender.id)}
                            className="w-5 h-5 rounded-full object-cover shrink-0 mt-0.5 border border-white/20"
                          />

                          <div className="min-w-0 flex-1">
                            {/* Connected Quoted Reply Block (click to scroll & highlight original message) */}
                            {item.replyTo && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleJumpToQuotedMessage(item.replyTo!.messageId);
                                }}
                                className="mb-1 flex flex-col items-start w-full max-w-[230px] pl-2 pr-2 py-1 rounded-lg bg-white/10 hover:bg-white/15 border-l-2 border-emerald-400 text-left transition-colors"
                                title="Tap to jump to original message"
                              >
                                <span className="text-[10.5px] font-extrabold text-emerald-300 truncate max-w-full">
                                  ↩ {item.replyTo.senderName}
                                </span>
                                <span className="text-[11px] text-white/80 truncate max-w-full">
                                  {item.replyTo.text}
                                </span>
                              </button>
                            )}

                            <div className="inline-flex items-center gap-1 flex-wrap leading-[1.35]">
                              {item.sender.isHost && (
                                <span className="px-1 rounded bg-amber-500/25 text-amber-300 text-[8.5px] font-black border border-amber-400/35">
                                  HOST
                                </span>
                              )}
                              {item.sender.vipTier && item.sender.vipTier > 0 && (
                                <span className="px-1 rounded bg-[#7928CA]/35 text-[#E9D5FF] text-[8.5px] font-black border border-[#A855F7]/35">
                                  VIP{item.sender.vipTier}
                                </span>
                              )}
                              {!item.isAiBot && <LevelBadgeIcon level={item.sender.level ?? 0} size="xs" />}
                              <span
                                className={`font-bold text-[13px] shrink-0 ${
                                  item.isAiBot
                                    ? 'text-indigo-200'
                                    : item.systemEvent === 'leave'
                                    ? 'text-rose-200'
                                    : item.systemEvent === 'join'
                                    ? 'text-emerald-200'
                                    : 'text-amber-200'
                                }`}
                              >
                                {item.systemEvent ? item.sender.displayName : `${item.sender.displayName}:`}
                              </span>

                              {item.isAiBot ? (
                                <span className="text-white text-[13px] break-words">{item.text}</span>
                              ) : item.type === 'gift' ? (
                                <span className="inline-flex items-center gap-1 text-amber-300 font-bold text-[12.5px]">
                                  <span>{item.giftIcon}</span>
                                  <span>{item.text}</span>
                                  <span className="text-white/90 text-[10.5px] tabular-nums">
                                    ({formatGiftNumber(item.giftCoins || 0)} 🪙)
                                  </span>
                                </span>
                              ) : item.type === 'system' ? (
                                <span
                                  className={`font-medium text-[12.5px] ${
                                    item.systemEvent === 'leave' ? 'text-rose-200/90' : 'text-emerald-200'
                                  }`}
                                >
                                  {item.text}
                                </span>
                              ) : item.type === 'host' ? (
                                <span className="text-amber-100 font-semibold text-[13px] break-words">
                                  {splitTextWithMentions(item.text).map((seg, i) =>
                                    seg.isMention ? (
                                      <span key={i} className="text-cyan-300 font-black">
                                        {seg.text}
                                      </span>
                                    ) : (
                                      <React.Fragment key={i}>{seg.text}</React.Fragment>
                                    )
                                  )}
                                </span>
                              ) : (
                                <span className="text-white text-[13px] break-words">
                                  {splitTextWithMentions(item.text).map((seg, i) =>
                                    seg.isMention ? (
                                      <span key={i} className="text-pink-300 font-black">
                                        {seg.text}
                                      </span>
                                    ) : (
                                      <React.Fragment key={i}>{seg.text}</React.Fragment>
                                    )
                                  )}
                                </span>
                              )}
                            </div>
                          </div>

                          {canSwipeReply && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setReplyTarget({
                                  messageId: item.id,
                                  senderId: item.sender.id,
                                  senderName: item.sender.displayName,
                                  text: item.text,
                                  type: item.type,
                                });
                                window.setTimeout(() => chatInputRef.current?.focus(), 40);
                              }}
                              className="p-1 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 shrink-0 cursor-pointer"
                              title={`Reply to ${item.sender.displayName}`}
                            >
                              <Reply className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                    <div ref={commentsEndRef} />
                  </div>
                )}

                {/* Active Quoted Reply Preview Bar */}
                {replyTarget && (
                  <div className="mb-1 flex items-center justify-between gap-2 px-3 py-1.5 rounded-2xl bg-black/70 border border-emerald-400/45 border-l-4 border-l-emerald-400 text-[10.5px] text-white w-fit max-w-[88%] backdrop-blur-md">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1 text-emerald-300 font-extrabold text-[10px]">
                        <Reply className="w-3 h-3 shrink-0" />
                        <span className="truncate">Replying to {replyTarget.senderName}</span>
                      </div>
                      <p className="text-white/75 text-[10px] truncate max-w-[220px]">
                        {replyTarget.text}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setReplyTarget(null)}
                      className="w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-200 cursor-pointer shrink-0"
                      aria-label="Cancel reply"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>

              {/* TRANSPARENT SINGLE-ROW BOTTOM DOCK BAR (Keyboard-aware: floats cleanly above IME without shifting seats/host UI) */}
              <div
                className="relative z-40 w-full bg-gradient-to-t from-black/80 via-black/45 to-transparent px-3 pt-1.5 pb-[max(0.7rem,var(--app-safe-bottom,0px))] shrink-0 transition-transform duration-150 will-change-transform"
                style={{ transform: 'translateY(calc(-1 * var(--app-keyboard-inset, 0px)))' }}
              >
                {showChatEmojiPicker && (
                  <div className="absolute bottom-full left-3 right-3 mb-2 z-50">
                    <EmojiPickerPopover
                      onSelect={(emoji) => setInputChat((prev) => prev + emoji)}
                      onClose={() => setShowChatEmojiPicker(false)}
                    />
                  </div>
                )}

                <div className="flex items-center gap-2 w-full">
                  {/* Left: Translucent "Say..." Comment Input Pill */}
                  <form onSubmit={handleSendChat} className="relative flex-1 min-w-0 flex items-center">
                    <input
                      ref={chatInputRef}
                      {...NATIVE_CHAT_INPUT_PROPS}
                      placeholder={
                        replyTarget
                          ? `Reply to ${replyTarget.senderName}...`
                          : 'Say...'
                      }
                      value={inputChat}
                      onChange={(e) => setInputChat(e.target.value)}
                      onKeyDown={preventSubmitWhileComposing}
                      className="w-full h-10 pl-3.5 pr-16 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-white placeholder-zinc-300/80 text-[13px] focus:outline-none focus:border-emerald-400/60 focus:bg-black/60 transition-colors"
                    />
                    <div className="absolute right-1.5 flex items-center gap-0.5">
                      <button
                        type="button"
                        onClick={() => setShowChatEmojiPicker((v) => !v)}
                        className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                          showChatEmojiPicker
                            ? 'bg-pink-500/30 text-amber-300'
                            : 'text-zinc-300 hover:text-white'
                        }`}
                        title="Emoji Picker"
                        aria-label="Emoji Picker"
                      >
                        <Smile className="w-4 h-4" />
                      </button>
                      <button
                        type="submit"
                        aria-label="Send comment"
                        title="Send comment"
                        className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                          inputChat.trim()
                            ? 'bg-emerald-500 text-black active:scale-90'
                            : 'bg-white/10 text-zinc-300 hover:text-white'
                        }`}
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </form>

                  {/* 1. Speaker Volume Toggle Circle */}
                  <button
                    type="button"
                    onClick={() => {
                      const nextSpeakerOn = !isSpeakerOn;
                      isSpeakerOnRef.current = nextSpeakerOn;
                      setIsSpeakerOn(nextSpeakerOn);
                      partyRtcRouter.setSpeaker(nextSpeakerOn).catch(() => {});
                      partyMusicPlayer.setSpeakerOn(nextSpeakerOn);
                      partyAudioElsRef.current.forEach((audioEl) => {
                        if (!audioEl) return;
                        audioEl.muted = !nextSpeakerOn;
                        audioEl.volume = nextSpeakerOn ? 1 : 0;
                      });
                      if (nextSpeakerOn) {
                        partyMusicPlayer.unlock();
                        unlockAllRemoteAudioPlayback().catch(() => {});
                      } else {
                        audioManager.stopAll();
                      }
                      showToast(nextSpeakerOn ? 'Room Audio On 🔊' : 'Room Audio Muted 🔇');
                    }}
                    className={`relative w-10 h-10 rounded-full backdrop-blur-md border flex items-center justify-center cursor-pointer active:scale-90 transition-all shrink-0 ${
                      isSpeakerOn
                        ? 'bg-black/45 border-white/15 text-white hover:bg-black/60'
                        : 'bg-rose-950/75 border-rose-400/50 text-rose-300'
                    }`}
                    title={isSpeakerOn ? `Mute Room Audio (${occupiedStageSpeakers} Live)` : 'Unmute Room Audio'}
                    aria-label="Toggle Room Audio"
                  >
                    {isSpeakerOn ? <Volume2 className="w-4.5 h-4.5" /> : <VolumeX className="w-4.5 h-4.5" />}
                  </button>

                  {/* 2. Mic Toggle (Seated/Host) OR Take Seat Circle */}
                  <button
                    type="button"
                    onClick={() => {
                      if (userSeatIndex !== null) {
                        const mySeat = activePartyRoom.seats.find(
                          (s) => Number(s.seatIndex) === userSeatIndex
                        );
                        if (mySeat?.isHostMuted && isMicMuted) {
                          showToast('Your mic was locked by Host/Moderator! 🔒');
                          return;
                        }
                        const nextMuted = !isMicMuted;
                        setIsMicMuted(nextMuted);
                        partyRtcRouter.toggleMicrophone(!nextMuted);
                        updatePartySeatMuteAtomic(
                          activePartyRoom.id,
                          userSeatIndex,
                          effectiveUserId,
                          nextMuted
                        ).catch(() => {});
                        showToast(nextMuted ? 'Mic Muted 🔇' : 'Mic Live 🎙️');
                      } else if (isHost) {
                        const nextMuted = !isHostMicMuted;
                        setIsHostMicMuted(nextMuted);
                        partyRtcRouter.toggleMicrophone(!nextMuted);
                        showToast(nextMuted ? 'Host Mic Muted 🔇' : 'Host Mic Live 🎙️');
                      } else {
                        const firstOpen = activeGuestSeats.find((s) => !s.user && !s.isLocked);
                        if (firstOpen) {
                          handleSeatClick(firstOpen);
                        } else {
                          showToast('All seats are currently full or locked.');
                        }
                      }
                    }}
                    className={`relative w-10 h-10 rounded-full backdrop-blur-md border flex items-center justify-center cursor-pointer active:scale-90 transition-all shrink-0 ${
                      canUseSpeakerMic
                        ? isMicLive
                          ? 'bg-emerald-500/85 border-emerald-300/60 text-white shadow-md shadow-emerald-500/25'
                          : 'bg-rose-600/80 border-rose-300/40 text-white'
                        : 'bg-black/45 border-white/15 text-white hover:bg-black/60'
                    }`}
                    title={canUseSpeakerMic ? (isMicLive ? 'Mute Mic' : 'Unmute Mic') : 'Take an Open Seat'}
                    aria-label={canUseSpeakerMic ? (isMicLive ? 'Mute Mic' : 'Unmute Mic') : 'Take Seat'}
                  >
                    {canUseSpeakerMic ? (
                      isMicLive ? <Mic className="w-4.5 h-4.5" /> : <MicOff className="w-4.5 h-4.5" />
                    ) : (
                      <Mic className="w-4.5 h-4.5" />
                    )}
                  </button>

                  {/* 3. 4-Square Grid Menu Button (All Room, Themes, Backgrounds, Seats & Host Controls) */}
                  <button
                    type="button"
                    onClick={() => setShowMoreModal(true)}
                    className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-md border border-white/15 hover:bg-black/65 flex items-center justify-center text-white cursor-pointer active:scale-90 transition-all shrink-0"
                    title={canModerate ? 'Host Controls & Room Options' : 'Room Options'}
                    aria-label={canModerate ? 'Host Controls & Room Options' : 'Room Options'}
                  >
                    <LayoutGrid className="w-4.5 h-4.5" />
                  </button>

                  {/* 4. Gift Box Button */}
                  <button
                    type="button"
                    onClick={() => {
                      setGiftRecipientUser(null);
                      setSelectedGiftRecipientIds((prev) => {
                        const valid = prev.filter((id) => seatedGiftRecipients.some((r) => r.id === id));
                        if (valid.length > 0) return valid;
                        return seatedGiftRecipients.length > 0 ? [seatedGiftRecipients[0].id] : [];
                      });
                      setShowGiftDrawer(true);
                    }}
                    className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#9333EA] via-[#EC4899] to-[#FBBF24] flex items-center justify-center text-white shadow-lg shadow-pink-500/35 cursor-pointer active:scale-90 transition-all shrink-0"
                    title="Send Virtual Gift"
                    aria-label="Send Virtual Gift"
                  >
                    <GiftIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
        </div>

        {/* =====================================================================
            MODALS: Music Player, Virtual Gifts Drawer, Seat Actions, More
           ===================================================================== */}

        {/* Synchronized Free-Tier Party Music Search & Background DJ Modal — All Room Participants */}
        <PartyMusicPlayerModal
          isOpen={showMusicModal}
          onClose={() => setShowMusicModal(false)}
          canControlRoomMusic={canModerate}
          isRoomMusicPlaying={effectiveRoomMusicPlaying}
          currentTrack={activeMusicTrack}
          musicQueue={musicQueue}
          musicLoop={musicLoop}
          musicUpdatedBy={musicUpdatedBy}
          songRequests={songRequests}
          isSpeakerOn={isSpeakerOn}
          onPlayTrackForRoom={handlePlayTrackForRoom}
          onToggleRoomPlayPause={handleToggleRoomMusic}
          onStopRoomMusic={handleStopRoomMusic}
          onSkipPrev={handleSkipPrevMusic}
          onSkipNext={handleSkipNextMusic}
          onToggleLoop={handleToggleMusicLoop}
          onAddToQueue={handleAddToMusicQueue}
          onRemoveFromQueue={handleRemoveFromMusicQueue}
          onRequestTrack={handleRequestMusicTrack}
          onDismissRequest={handleDismissMusicRequest}
        />

        {/* Lucky Gift Box Modal — Drop Coin Boxes & Claim Random Coin Rewards */}
        <PartyGiftBoxModal
          isOpen={showGiftBoxModal}
          onClose={() => setShowGiftBoxModal(false)}
          roomId={activePartyRoom.id}
          currentUserId={auth.currentUser?.uid || currentUser.id}
          currentUserName={currentUser.displayName}
          currentUserAvatar={currentUser.avatar}
          currentCoins={coins}
          activeBoxes={partyGiftBoxes}
          onBoxDropped={(res) => {
            showToast(
              `🎁 Dropped ${formatGiftNumber(res.box.totalCoins)} Coins Gift Box! Level ${res.senderNextLevel}`
            );
            setChatItems((prev) => [
              ...prev.slice(-149),
              {
                id: `gbox_msg_${Date.now()}`,
                sender: {
                  id: currentUser.id,
                  displayName: currentUser.displayName,
                  avatar: currentUser.avatar,
                  vipTier: res.senderNextVipTier,
                  level: res.senderNextLevel,
                  isHost: activePartyRoom.host?.id === currentUser.id,
                },
                text: `dropped a ${formatGiftNumber(res.box.totalCoins)} Coins Lucky Gift Box! Tap BOX above to claim! 🎁`,
                type: 'system',
                timestamp: 'Just now',
                createdAtMs: Date.now(),
              },
            ]);
          }}
          onBoxClaimed={(res) => {
            showToast(`🎉 Won +${formatGiftNumber(res.wonCoins)} Coins from Gift Box!`);
          }}
        />

        {/* Interactive 2-4 Player Party Ludo Game Modal */}
        <PartyLudoGameModal
          isOpen={showLudoModal}
          onClose={() => setShowLudoModal(false)}
          playerName={currentUser.displayName}
          roomTitle={activePartyRoom.title}
        />

        {/* Ultra-Fast Isolated Virtual Gifts Drawer Modal (Multi-Recipient Seated DP Selector + Continuous Combo) */}
        <FastGiftDrawer
          isOpen={showGiftDrawer}
          mode="party"
          gifts={publishedCatalogGifts}
          selectedGift={selectedGift}
          coins={coins}
          recipientLabel={
            giftRecipientUser ? `To ${giftRecipientUser.displayName}` : undefined
          }
          seatedRecipients={seatedGiftRecipients}
          selectedRecipientIds={selectedGiftRecipientIds}
          onToggleRecipient={handleToggleGiftRecipient}
          onToggleSelectAll={handleToggleSelectAllGiftRecipients}
          onSelectGift={setSelectedGift}
          onSend={handleSendSelectedGift}
          onClose={() => setShowGiftDrawer(false)}
          onRecharge={() => {
            setShowGiftDrawer(false);
            setIsPartyMinimized(true);
            setCurrentScreen('wallet');
          }}
        />

        {/* TikTok-Style Floating Round COMBO Button (pops up after closing Gift Box; continuous combo up to x100) */}
        {!showGiftDrawer && (
          <FloatingGiftComboButton
            session={floatingPartyCombo}
            coins={coins}
            onComboTap={handlePartyFloatingComboTap}
            onExpire={() => setFloatingPartyCombo(null)}
            bottomOffsetClassName="bottom-[calc(var(--app-safe-bottom,0px)+84px)]"
          />
        )}

        {/* User Action Sheet Modal for Guest Seats, Host, Viewers & Comments */}
        {selectedUserForActionSheet && (
          <UserActionSheetModal
            isOpen={showUserActionSheet}
            onClose={() => {
              setShowUserActionSheet(false);
              setSelectedUserForActionSheet(null);
              setSelectedUserSeatIndex(null);
            }}
            user={selectedUserForActionSheet}
            isViewerHost={isHost}
            isViewerModerator={isModerator}
            hostUser={activePartyRoom.host}
            moderatorIds={moderatorIds}
            onToggleModerator={handleToggleModerator}
            onKickUser={handleKickUser}
            onBlockUser={handleBlockUser}
            isSeated={selectedUserSeatIndex !== null}
            seatIndex={selectedUserSeatIndex}
            isSeatMuted={
              selectedUserSeatIndex !== null
                ? activePartyRoom.seats.find((s) => Number(s.seatIndex) === selectedUserSeatIndex)?.isMuted ?? false
                : false
            }
            isSeatHostMuted={
              selectedUserSeatIndex !== null
                ? activePartyRoom.seats.find((s) => Number(s.seatIndex) === selectedUserSeatIndex)?.isHostMuted ?? false
                : false
            }
            onToggleSeatMic={handleToggleSeatMicByHostOrMod}
            onRemoveFromSeat={handleRemoveGuestFromSeat}
            onSendGift={(target) => {
              setGiftRecipientUser(target);
              if (seatedGiftRecipients.some((r) => r.id === target.id)) {
                setSelectedGiftRecipientIds([target.id]);
              } else {
                setSelectedGiftRecipientIds([]);
              }
              setShowGiftDrawer(true);
            }}
            onDirectMessage={(target) => {
              setShowUserActionSheet(false);
              setSelectedUserForActionSheet(null);
              startDirectMessage(target);
            }}
            onVisitProfile={(target) => {
              setShowUserActionSheet(false);
              setSelectedUserForActionSheet(null);
              if (target.id === currentUser.id || target.id === effectiveUserId) {
                setIsPartyMinimized(true);
                setCurrentScreen('profile');
              } else {
                openPublicUserProfile(target);
              }
            }}
            isFollowing={followingUserIds.includes(selectedUserForActionSheet.id)}
            followsMe={followerUserIds.includes(selectedUserForActionSheet.id)}
            onToggleFollow={handleToggleFollowUser}
            currentUserId={effectiveUserId}
          />
        )}

        {/* Seat Action Modal (Step Down / Mic Mute for own seat; Lock / Unlock / Invite Guest for Host/Acting Owner/Mod) */}
        {showSeatActionModal !== null && (() => {
          const isVipModal = showSeatActionModal === VIP_GUEST_SEAT_INDEX;
          const targetSeat = isVipModal
            ? vipGuestSeat
            : activeGuestSeats.find((s) => s.seatIndex === showSeatActionModal);
          if (!targetSeat) return null;
          const isMyOwnSeat = targetSeat.user?.id === effectiveUserId;
          const assignableGuests = realViewersList.filter(
            (v) =>
              v.id !== activePartyRoom.host.id &&
              v.id !== effectiveUserId &&
              !blockedUserIds.includes(v.id) &&
              !kickedUserIds.includes(v.id)
          );

          return (
            <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="w-full max-w-xs rounded-3xl bg-[#171030] border border-[#A855F7]/30 p-5 shadow-2xl">
                <div className="flex items-center justify-between pb-3 border-b border-[#A855F7]/20">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                      {isVipModal && <Crown className="w-4 h-4 text-amber-300" />}
                      <span>{isVipModal ? 'VIP 1 — VIP Guest Seat' : `Seat #${targetSeat.seatIndex + 1}`}</span>
                    </h3>
                    {isVipModal && (
                      <p className="text-[10px] text-amber-200/80 mt-0.5">
                        Host-only reserved circular VIP seat
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => setShowSeatActionModal(null)}
                    className="text-zinc-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-4 space-y-2.5">
                  {isMyOwnSeat && (
                    <>
                      <button
                        onClick={() => {
                          if (targetSeat.isHostMuted && isMicMuted) {
                            showToast('Your mic was locked by Host/Moderator! 🔒');
                            return;
                          }
                          const nextMuted = !isMicMuted;
                          setIsMicMuted(nextMuted);
                          partyRtcRouter.toggleMicrophone(!nextMuted);
                          updatePartySeatMuteAtomic(
                            activePartyRoom.id,
                            targetSeat.seatIndex,
                            effectiveUserId,
                            nextMuted
                          ).catch(() => {});
                          setShowSeatActionModal(null);
                          showToast(nextMuted ? 'Mic Muted 🔇' : 'Mic Live 🎙️');
                        }}
                        className="w-full h-10 rounded-xl bg-[#1F153B] border border-white/10 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer hover:border-[#A855F7]"
                      >
                        {isMicMuted ? <Mic className="w-4 h-4 text-emerald-400" /> : <MicOff className="w-4 h-4 text-rose-400" />}
                        <span>{isMicMuted ? 'Unmute My Mic' : 'Mute My Mic'}</span>
                      </button>

                      <button
                        onClick={() => {
                          setShowSeatActionModal(null);
                          setSelectedUserForActionSheet(currentUser);
                          setSelectedUserSeatIndex(targetSeat.seatIndex);
                          setShowUserActionSheet(true);
                        }}
                        className="w-full h-10 rounded-xl bg-[#1F153B] border border-white/10 text-zinc-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer hover:border-[#A855F7]"
                      >
                        <Users className="w-4 h-4 text-[#C084FC]" />
                        <span>View My Profile</span>
                      </button>

                      <p className="text-[10px] text-center text-zinc-400 pt-1">
                        Use the top-right <span className="font-bold text-white">✕</span> button when you want to Leave Seat or Leave Broad.
                      </p>
                    </>
                  )}

                  {/* Host / Acting Owner VIP 1 Unlock / Lock & Invite Guest Controls */}
                  {isVipModal && !isMyOwnSeat && targetSeat.user === null && hasRoomManagementPower && (
                    <>
                      <button
                        onClick={async () => {
                          const nextLocked = !targetSeat.isLocked;
                          await handleToggleSeatLock(VIP_GUEST_SEAT_INDEX, nextLocked);
                          if (nextLocked) {
                            setShowSeatActionModal(null);
                          }
                        }}
                        className={`w-full h-10 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                          targetSeat.isLocked
                            ? 'bg-gradient-to-r from-amber-500 to-amber-400 border-amber-200 text-black'
                            : 'bg-[#1F153B] border-amber-400/35 text-amber-200 hover:border-amber-400'
                        }`}
                      >
                        {targetSeat.isLocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                        <span>{targetSeat.isLocked ? 'Unlock VIP 1 Seat' : 'Lock VIP 1 Seat'}</span>
                      </button>

                      {!targetSeat.isLocked && (
                        <div className="pt-1">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
                            Invite a Guest to VIP 1 (Requires Accept)
                          </p>
                          {assignableGuests.length === 0 ? (
                            <p className="text-[11px] text-zinc-400 text-center py-3 rounded-xl bg-black/30 border border-white/5">
                              No guests in room yet. Once listeners join, invite one here to VIP 1.
                            </p>
                          ) : (
                            <div className="max-h-44 overflow-y-auto space-y-1.5 pr-0.5">
                              {assignableGuests.map((guest) => (
                                <button
                                  key={guest.id}
                                  type="button"
                                  onClick={() => handleAssignGuestToVipSeat(guest)}
                                  className="w-full p-2 rounded-xl bg-[#1F153B] hover:bg-[#2A1B52] border border-white/10 hover:border-amber-400/50 flex items-center justify-between gap-2 cursor-pointer transition-colors"
                                >
                                  <span className="flex items-center gap-2 min-w-0">
                                    <img
                                      src={safeImageSrc(guest.avatar, DEFAULT_AVATAR_URL)}
                                      alt={resolveSeatDisplayName(guest, 'Guest')}
                                      className="w-7 h-7 rounded-full object-cover border border-amber-400/40 shrink-0"
                                    />
                                    <span className="text-xs font-bold text-white truncate">
                                      {resolveSeatDisplayName(guest, 'Guest')}
                                    </span>
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-200 text-[10px] font-bold shrink-0">
                                    Invite
                                  </span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}

                  {!isVipModal && !isMyOwnSeat && targetSeat.user === null && canModerate && (
                    <>
                      {!isHost && !targetSeat.isLocked && (
                        <button
                          onClick={async () => {
                            const seatIdx = targetSeat.seatIndex;
                            setShowSeatActionModal(null);
                            void audioManager.unlock();
                            const res = await toggleSeat(seatIdx);
                            if (res.success) {
                              triggerSeatPopInEffect(seatIdx, effectiveUserId, 0.78);
                              showToast(`Joined Seat ${seatIdx + 1} (Mic Muted 🔇)`);
                            } else {
                              showToast('Seat is unavailable right now.');
                            }
                          }}
                          className="w-full h-10 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Mic className="w-4 h-4" />
                          <span>Take Seat #{targetSeat.seatIndex + 1}</span>
                        </button>
                      )}

                      <button
                        onClick={async () => {
                          const seatIdx = targetSeat.seatIndex;
                          const nextLocked = !targetSeat.isLocked;
                          setShowSeatActionModal(null);
                          await handleToggleSeatLock(seatIdx, nextLocked);
                        }}
                        className="w-full h-10 rounded-xl bg-[#1F153B] border border-amber-400/30 text-amber-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer hover:border-amber-400"
                      >
                        {targetSeat.isLocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                        <span>{targetSeat.isLocked ? 'Unlock Seat' : 'Lock Seat'}</span>
                      </button>

                      {!targetSeat.isLocked && assignableGuests.length > 0 && (
                        <div className="pt-1">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
                            Invite Viewer to Seat #{targetSeat.seatIndex + 1}
                          </p>
                          <div className="max-h-36 overflow-y-auto space-y-1.5 pr-0.5">
                            {assignableGuests.map((guest) => (
                              <button
                                key={guest.id}
                                type="button"
                                onClick={() => handleInviteViewerToSeat(guest, targetSeat.seatIndex)}
                                className="w-full p-2 rounded-xl bg-[#1F153B] hover:bg-[#2A1B52] border border-white/10 hover:border-[#A855F7]/60 flex items-center justify-between gap-2 cursor-pointer transition-colors"
                              >
                                <span className="flex items-center gap-2 min-w-0">
                                  <img
                                    src={safeImageSrc(guest.avatar, DEFAULT_AVATAR_URL)}
                                    alt={resolveSeatDisplayName(guest, 'Guest')}
                                    className="w-7 h-7 rounded-full object-cover border border-purple-400/40 shrink-0"
                                  />
                                  <span className="text-xs font-bold text-white truncate">
                                    {resolveSeatDisplayName(guest, 'Guest')}
                                  </span>
                                </span>
                                <span className="px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-200 text-[10px] font-bold shrink-0">
                                  Invite
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })()}

        {/* Room Viewers & Audience List Modal */}
        <RoomViewersModal
          isOpen={showViewersModal}
          onClose={() => setShowViewersModal(false)}
          viewers={realViewersList}
          hostUser={activePartyRoom.host}
          moderatorIds={moderatorIds}
          totalViewerCount={activeViewers}
          isPartyRoom={true}
          canInviteToSeat={canModerate}
          onInviteToSeat={handleInviteViewerToSeat}
          onSelectUser={(viewer) => {
            setShowViewersModal(false);
            const seatIdx = activePartyRoom.seats.findIndex((s) => s.user?.id === viewer.id);
            setSelectedUserForActionSheet(viewer);
            setSelectedUserSeatIndex(seatIdx !== -1 ? seatIdx : null);
            setShowUserActionSheet(true);
          }}
        />

        {/* Room PK Invite Modal */}
        <RoomPKInviteModal
          isOpen={showRoomPKInviteModal}
          onClose={() => setShowRoomPKInviteModal(false)}
          currentRoom={activePartyRoom}
          activePartyRooms={partyRooms}
          onSendChallenge={(opp) => {
            setActivePKChallenger(opp);
            setIsRoomPKActive(true);
            setRoomPKTimeLeft(300);
            setLeftRoomPKScore(0);
            setRightRoomPKScore(0);
            if (opp.host?.id && opp.host.id !== currentUser.id) {
              sendNotificationToUser({
                recipientId: opp.host.id,
                type: 'pk_invite',
                category: 'pkBattles',
                title: `⚔️ PK Challenge from ${activePartyRoom.host.displayName}!`,
                message: `5-Minute Room PK Battle started against "${activePartyRoom.title}"!`,
                screen: 'party_room',
                roomId: opp.id,
              }).catch(() => {});
            }
            showToast(`⚔️ Room PK Battle Started vs ${opp.title}! (5 Mins)`);
            setChatItems((prev) => [
              ...prev,
              {
                id: `sys_pk_${Date.now()}`,
                sender: {
                  displayName: 'Alpha System',
                  avatar: '/alpha-mate-logo-emblem.png',
                  vipTier: 8,
                },
                text: `⚔️ 5-Minute Room vs Room PK Battle has begun against "${opp.title}"! Drop gifts to help our room win!`,
                type: 'system',
                timestamp: 'Just now',
              },
            ]);
          }}
          onSimulateIncoming={() => {
            const candidate: OpponentRoomCandidate = {
              id: 'opp_simulated_01',
              title: 'Neon Night Lounge ⚡',
              level: partyLevel === 1 ? 1 : 2,
              activeViewers: 72,
              totalGiftCoins: 12500,
              host: {
                id: 'opp_host_cyberwolf',
                uniqueId: 'AM_339182',
                username: 'CyberWolf',
                displayName: 'CyberWolf 🐺',
                avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=400&q=80',
                bio: 'Night Owl EDM host',
                followersCount: 34000,
                followingCount: 210,
                likesCount: 280000,
                level: 48,
                xp: 52000,
                nextLevelXp: 65000,
                vipTier: 6,
                coins: 24000,
                diamonds: 9800,
                isVerified: false,
              },
              seats: [
                { seatIndex: 0, user: null, isMuted: false, isSpeaking: true, receivedCoins: 500 },
                { seatIndex: 1, user: null, isMuted: false, isSpeaking: false, receivedCoins: 300 },
                { seatIndex: 2, user: null, isMuted: false, isSpeaking: false, receivedCoins: 0 },
                { seatIndex: 3, user: null, isMuted: false, isSpeaking: false, receivedCoins: 0 },
              ],
            };
            setActivePKChallenger(candidate);
            setShowRoomPKIncomingModal(true);
          }}
        />

        {/* Room PK Incoming Challenge Proposal Modal */}
        {activePKChallenger && (
          <RoomPKIncomingModal
            isOpen={showRoomPKIncomingModal}
            challengerRoom={activePKChallenger}
            onAccept={() => {
              setShowRoomPKIncomingModal(false);
              setIsRoomPKActive(true);
              setRoomPKTimeLeft(300);
              setLeftRoomPKScore(0);
              setRightRoomPKScore(0);
              showToast(`⚔️ Accepted PK Challenge! Battle Started! (5 Mins)`);
              setChatItems((prev) => [
                ...prev,
                {
                  id: `sys_pk_acc_${Date.now()}`,
                  sender: {
                    displayName: 'Alpha System',
                    avatar: '/alpha-mate-logo-emblem.png',
                    vipTier: 8,
                  },
                  text: `⚔️ Room vs Room PK Battle with "${activePKChallenger.title}" is NOW LIVE! Every gift counts!`,
                  type: 'system',
                  timestamp: 'Just now',
                },
              ]);
            }}
            onDecline={() => {
              setShowRoomPKIncomingModal(false);
              showToast('Declined PK Challenge.');
            }}
          />
        )}

        {/* Room PK Match End / Victory Celebration Modal */}
        {activePKChallenger && (
          <RoomPKVictoryModal
            isOpen={showRoomPKVictoryModal}
            myRoomTitle={activePartyRoom.title || `${activePartyRoom.host.displayName}'s Room`}
            opponentRoomTitle={activePKChallenger.title}
            myScore={leftRoomPKScore}
            opponentScore={rightRoomPKScore}
            onRematch={() => {
              setShowRoomPKVictoryModal(false);
              setIsRoomPKActive(true);
              setRoomPKTimeLeft(300);
              setLeftRoomPKScore(0);
              setRightRoomPKScore(0);
              showToast(`⚔️ Rematch started! 5-Minute battle!`);
            }}
            onClose={() => {
              setShowRoomPKVictoryModal(false);
              setActivePKChallenger(null);
              setIsRoomPKActive(false);
            }}
          />
        )}

        {/* Real-Time Voice Modulation Studio Modal — Seated Users & Host only */}
        <VoiceModulationModal
          isOpen={showVoiceFilterModal && canUseSpeakerMic}
          activeFilter={activeVoiceFilter}
          isOnMic={canUseSpeakerMic}
          isMicMuted={isHost ? isHostMicMuted : isMicMuted}
          onSelectFilter={async (presetId) => {
            if (!activePartyRoom?.id || !canUseSpeakerMic) return;
            const applied = await partyRtcRouter.setPartyVoiceFilter(
              activePartyRoom.id,
              presetId
            );
            setActiveVoiceFilter(applied);
            const meta = audioFilter.getPresetMeta(applied);
            showToast(
              applied === 'normal'
                ? 'Voice Filter Off (Original Voice)'
                : `Voice FX Active: ${meta.label}`
            );
          }}
          onClose={() => setShowVoiceFilterModal(false)}
          onToast={showToast}
        />

        {/* Unified 4-Square Grid Room & Host Controls Sheet — Backgrounds, Seat Themes, Seats, Music, Games, Audio & Moderation */}
        {showMoreModal && (
          <div
            onClick={() => setShowMoreModal(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-t-3xl bg-[#100C1E]/95 backdrop-blur-xl border-t border-white/15 px-4 pt-3 pb-[max(1rem,var(--app-safe-bottom,0px))] shadow-2xl max-h-[84vh] flex flex-col"
            >
              {/* Grab handle */}
              <div className="w-10 h-1 rounded-full bg-white/20 mx-auto mb-3 shrink-0" />

              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-white">
                    <LayoutGrid className="w-4 h-4 text-emerald-300" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-white leading-tight">
                      {canModerate ? 'Room & Host Controls' : 'Party Room Tools'}
                    </h3>
                    <p className="text-[11px] text-zinc-400">
                      {canModerate
                        ? 'Backgrounds, seat themes, capacity, music & tools'
                        : 'Music, games, voice FX, share & quick actions'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowMoreModal(false)}
                  aria-label="Close Room Controls"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/15 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Controls Body */}
              <div className="overflow-y-auto pt-4 pb-2 space-y-5 flex-1 pr-0.5">
                {/* Hidden gallery input for updating live Room Cover */}
                {canModerate && (
                  <input
                    ref={hostLiveCoverInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleChangeLiveRoomCover}
                    className="hidden"
                  />
                )}

                {/* 1. Room Appearance: Backgrounds (14 PNGs + Custom Gallery) & Room Cover (Host/Mod) */}
                {canModerate && (
                  <div>
                    <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2">
                      Room Background & Cover
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setShowMoreModal(false);
                          setShowBackgroundModal(true);
                        }}
                        className="p-3 rounded-2xl bg-white/[0.05] hover:bg-white/[0.09] border border-pink-400/30 flex items-center gap-2.5 text-left cursor-pointer transition-colors"
                      >
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center shrink-0">
                          <Palette className="w-4 h-4 text-white" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white truncate">Backgrounds</div>
                          <div className="text-[10px] text-zinc-400 truncate">14 PNGs + Gallery</div>
                        </div>
                      </button>

                      <button
                        type="button"
                        disabled={isUpdatingLiveCover}
                        onClick={() => hostLiveCoverInputRef.current?.click()}
                        className="p-3 rounded-2xl bg-white/[0.05] hover:bg-white/[0.09] border border-sky-400/30 flex items-center gap-2.5 text-left cursor-pointer transition-colors disabled:opacity-60"
                      >
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center shrink-0">
                          <ImageIcon className="w-4 h-4 text-white" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white truncate">
                            {isUpdatingLiveCover ? 'Uploading…' : 'Room Cover'}
                          </div>
                          <div className="text-[10px] text-zinc-400 truncate">Pick from gallery</div>
                        </div>
                      </button>
                    </div>
                  </div>
                )}

                {/* 1a. Edit Room Name (Host & Acting Owner) */}
                {hasRoomManagementPower && (
                  <div>
                    <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2">
                      Room Details
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setShowMoreModal(false);
                        setEditRoomTitleInput(liveRoomTitleOverride || activePartyRoom.title || '');
                        setShowEditRoomTitleModal(true);
                      }}
                      className="w-full p-3 rounded-2xl bg-white/[0.05] hover:bg-white/[0.09] border border-purple-400/35 flex items-center justify-between gap-2.5 text-left cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center shrink-0">
                          <Pencil className="w-4 h-4 text-white" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white truncate">Edit Room Name</div>
                          <div className="text-[10px] text-zinc-400 truncate">
                            {liveRoomTitleOverride || activePartyRoom.title || 'Set custom room title'}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-zinc-400 shrink-0" />
                    </button>
                  </div>
                )}

                {/* 1b. Host / Acting Owner Bulk Seat Controls (ALL LOCK / ALL OPEN) */}
                {hasRoomManagementPower && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                        Seat Lock Controls
                      </span>
                      <span className="text-[10px] text-amber-300 font-semibold">Instant sync</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        disabled={isBulkSeatLockBusy}
                        onClick={() => handleBulkSeatsLock(true)}
                        className="p-3 rounded-2xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 flex items-center justify-center gap-2 text-rose-200 font-extrabold text-xs cursor-pointer transition-colors disabled:opacity-50"
                      >
                        <Lock className="w-4 h-4" />
                        <span>ALL LOCK</span>
                      </button>
                      <button
                        type="button"
                        disabled={isBulkSeatLockBusy}
                        onClick={() => handleBulkSeatsLock(false)}
                        className="p-3 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 flex items-center justify-center gap-2 text-emerald-200 font-extrabold text-xs cursor-pointer transition-colors disabled:opacity-50"
                      >
                        <Unlock className="w-4 h-4" />
                        <span>ALL OPEN</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* 1c. Host-Only Private Room Password Settings */}
                {isHost && broadAdminConfig.allowPrivateRooms !== false && (
                  <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-purple-400/25 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <KeyRound className="w-4 h-4 text-amber-300" />
                        <div>
                          <div className="text-xs font-extrabold text-white">Room Privacy & Password</div>
                          <div className="text-[10px] text-zinc-400">
                            {activePartyRoom.isPrivate
                              ? 'Private Room • Password required for guests'
                              : 'Public Room • Anyone can join'}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                          activePartyRoom.isPrivate
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                        }`}
                      >
                        {activePartyRoom.isPrivate ? '🔒 Private' : '🌐 Public'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="relative flex-1">
                        <input
                          type={showHostPrivacyPassword ? 'text' : 'password'}
                          value={hostPrivacyPasswordInput}
                          onChange={(e) => setHostPrivacyPasswordInput(e.target.value)}
                          placeholder={
                            activePartyRoom.isPrivate
                              ? 'Enter new password (4–32 chars)'
                              : 'Set password to make Private (4–32 chars)'
                          }
                          maxLength={32}
                          className="w-full h-9 pl-3 pr-9 rounded-xl bg-black/40 border border-white/15 text-xs text-white placeholder-white/40 focus:outline-none focus:border-amber-400/60"
                        />
                        <button
                          type="button"
                          onClick={() => setShowHostPrivacyPassword((v) => !v)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-white/55 hover:text-white"
                          aria-label="Toggle password visibility"
                        >
                          {showHostPrivacyPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                      <button
                        type="button"
                        disabled={isUpdatingRoomPrivacy || hostPrivacyPasswordInput.trim().length < 4}
                        onClick={async () => {
                          const pwd = hostPrivacyPasswordInput.trim();
                          if (pwd.length < 4) {
                            showToast('Password must be at least 4 characters.');
                            return;
                          }
                          setIsUpdatingRoomPrivacy(true);
                          try {
                            const res = await configurePartyRoomPrivacy({
                              roomId: activePartyRoom.id,
                              isPrivate: true,
                              password: pwd,
                            });
                            if (!res.success) {
                              showToast(res.error || 'Could not update room password.');
                              return;
                            }
                            await updatePartyRoomFields(activePartyRoom.id, {
                              isPrivate: true,
                              passwordVersion: res.passwordVersion,
                            });
                            realtimeSocket.announcePartyRoom({
                              id: activePartyRoom.id,
                              isPrivate: true,
                              passwordVersion: res.passwordVersion,
                            });
                            setHostLastSavedRoomPassword(pwd);
                            setHostPrivacyPasswordInput('');
                            showToast('Private Room password saved securely! 🔒');
                          } finally {
                            setIsUpdatingRoomPrivacy(false);
                          }
                        }}
                        className="h-9 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-fuchsia-600 text-white text-[11px] font-black disabled:opacity-45 shrink-0 cursor-pointer"
                      >
                        {activePartyRoom.isPrivate ? 'Update' : 'Lock'}
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      {activePartyRoom.isPrivate && (
                        <button
                          type="button"
                          disabled={isUpdatingRoomPrivacy}
                          onClick={async () => {
                            setIsUpdatingRoomPrivacy(true);
                            try {
                              const res = await configurePartyRoomPrivacy({
                                roomId: activePartyRoom.id,
                                isPrivate: false,
                              });
                              if (!res.success) {
                                showToast(res.error || 'Could not make room public.');
                                return;
                              }
                              await updatePartyRoomFields(activePartyRoom.id, {
                                isPrivate: false,
                                passwordVersion: 0,
                              });
                              realtimeSocket.announcePartyRoom({
                                id: activePartyRoom.id,
                                isPrivate: false,
                                passwordVersion: 0,
                              });
                              setHostLastSavedRoomPassword('');
                              showToast('Room is now Public 🌐');
                            } finally {
                              setIsUpdatingRoomPrivacy(false);
                            }
                          }}
                          className="flex-1 h-8 rounded-xl bg-white/10 hover:bg-white/15 text-emerald-300 text-[11px] font-bold cursor-pointer"
                        >
                          Switch to Public
                        </button>
                      )}
                      {hostLastSavedRoomPassword && activePartyRoom.isPrivate && (
                        <button
                          type="button"
                          onClick={async () => {
                            await copyToClipboard(hostLastSavedRoomPassword);
                            showToast('Room password copied to clipboard! 📋');
                          }}
                          className="flex-1 h-8 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 text-amber-200 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Copy className="w-3 h-3" />
                          <span>Copy Password</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* 2. Seat Themes (Host/Mod) */}
                {canModerate && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                        Seat Themes
                      </span>
                      <span className="text-[10px] text-zinc-400">Synced live to seats</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {PARTY_SEAT_THEMES.map((themeItem) => {
                        const isSelected = seatTheme === themeItem.id;
                        return (
                          <button
                            key={themeItem.id}
                            type="button"
                            onClick={() => handleSelectSeatTheme(themeItem.id)}
                            className={`p-2.5 rounded-2xl border flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all ${
                              isSelected
                                ? 'bg-white/[0.12] border-emerald-400/80 text-white'
                                : 'bg-white/[0.04] border-white/10 text-zinc-300 hover:border-white/25'
                            }`}
                          >
                            <div
                              className="w-8 h-8 rounded-full flex items-center justify-center shadow-md"
                              style={{
                                background: `linear-gradient(135deg, ${themeItem.starFillFrom}, ${themeItem.starFillTo})`,
                                boxShadow: isSelected ? themeItem.activeGlow : undefined,
                              }}
                            >
                              <Star className="w-4 h-4 text-white fill-white" />
                            </div>
                            <span className="text-[10px] font-bold truncate max-w-full">
                              {themeItem.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 3. Room Tools, Music, Games & Audio */}
                <div>
                  <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2">
                    Room Tools & Actions
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowMoreModal(false);
                        partyMusicPlayer.unlock();
                        setShowMusicModal(true);
                      }}
                      className="p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-pink-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors"
                    >
                      <Music className="w-4 h-4 text-pink-400" />
                      <span className="text-[10px] font-bold truncate max-w-full">Music</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowMoreModal(false);
                        setShowGiftBoxModal(true);
                      }}
                      className="p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-amber-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors"
                    >
                      <GiftIcon className="w-4 h-4 text-amber-400" />
                      <span className="text-[10px] font-bold truncate max-w-full">Gift Box</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowMoreModal(false);
                        setShowLudoModal(true);
                      }}
                      className="p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-emerald-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors"
                    >
                      <Dices className="w-4 h-4 text-emerald-400" />
                      <span className="text-[10px] font-bold truncate max-w-full">Ludo</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowMoreModal(false);
                        setShowShareModal(true);
                      }}
                      className="p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-sky-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors"
                    >
                      <Share2 className="w-4 h-4 text-sky-400" />
                      <span className="text-[10px] font-bold truncate max-w-full">Share</span>
                    </button>

                    {canModerate && (
                      <button
                        type="button"
                        onClick={() => {
                          setShowMoreModal(false);
                          handleOpenRoomPK();
                        }}
                        className={`p-2.5 rounded-2xl border flex flex-col items-center gap-1.5 cursor-pointer transition-colors ${
                          isRoomPKActive
                            ? 'bg-pink-500/25 border-pink-400 text-white'
                            : 'bg-white/[0.05] border-white/10 text-zinc-200 hover:border-pink-400/50'
                        }`}
                      >
                        <Swords className="w-4 h-4 text-pink-400" />
                        <span className="text-[10px] font-bold truncate max-w-full">
                          {isRoomPKActive ? 'PK Live' : 'Room PK'}
                        </span>
                      </button>
                    )}

                    {canUseSpeakerMic && (
                      <button
                        type="button"
                        onClick={() => {
                          setShowMoreModal(false);
                          setShowVoiceFilterModal(true);
                        }}
                        className="p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-purple-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors"
                      >
                        <Wand2 className="w-4 h-4 text-purple-300" />
                        <span className="text-[10px] font-bold truncate max-w-full">Voice FX</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        spawnHeart();
                        if (activePartyRoom?.id) {
                          sendLiveHeart('party', activePartyRoom.id, activePartyRoom.sessionId).catch(
                            (err) => console.warn('[Party hearts]', err)
                          );
                        }
                        setShowMoreModal(false);
                      }}
                      className="p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-rose-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors"
                    >
                      <Heart className="w-4 h-4 text-pink-400" />
                      <span className="text-[10px] font-bold truncate max-w-full">Heart</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowMoreModal(false);
                        openLeaderboard('hourly');
                      }}
                      className="p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-amber-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors"
                    >
                      <Trophy className="w-4 h-4 text-amber-300" />
                      <span className="text-[10px] font-bold truncate max-w-full">Top 100</span>
                    </button>

                    {canModerate && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            handleMuteAllGuests();
                            setShowMoreModal(false);
                          }}
                          className="p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-rose-400/50 flex flex-col items-center gap-1.5 text-rose-200 cursor-pointer transition-colors"
                        >
                          <MicOff className="w-4 h-4 text-rose-400" />
                          <span className="text-[10px] font-bold truncate max-w-full">Mute All</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            handleUnmuteAllGuests();
                            setShowMoreModal(false);
                          }}
                          className="p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-emerald-400/50 flex flex-col items-center gap-1.5 text-emerald-200 cursor-pointer transition-colors"
                        >
                          <Mic className="w-4 h-4 text-emerald-400" />
                          <span className="text-[10px] font-bold truncate max-w-full">Unmute</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setShowMoreModal(false);
                            void handleClearChat();
                          }}
                          className="p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-rose-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-rose-300" />
                          <span className="text-[10px] font-bold truncate max-w-full">Clear Chat</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setShowMoreModal(false);
                            setShowHostAnalyticsCard(true);
                          }}
                          className="p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-sky-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors"
                        >
                          <TrendingUp className="w-4 h-4 text-sky-300" />
                          <span className="text-[10px] font-bold truncate max-w-full">Insights</span>
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={async () => {
                        setShowMoreModal(false);
                        const entered = await enterPartyPictureInPicture();
                        if (!entered) showToast('Picture-in-Picture is not available. Enable it in Android app settings.');
                      }}
                      className="p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-cyan-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors"
                    >
                      <Minimize2 className="w-4 h-4 text-cyan-300" />
                      <span className="text-[10px] font-bold truncate max-w-full">Minimize</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowMoreModal(false);
                        void refreshScope('party_room');
                        showToast('Refreshing Party Room & Audio…');
                      }}
                      className="p-2.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-cyan-400/50 flex flex-col items-center gap-1.5 text-zinc-200 cursor-pointer transition-colors"
                    >
                      <RefreshCw className="w-4 h-4 text-cyan-300" />
                      <span className="text-[10px] font-bold truncate max-w-full">Refresh</span>
                    </button>
                  </div>
                </div>

                {/* 4. Party Room Size Switcher (4 / 8 / 12 / 16 Seats — Host/Mod) */}
                {canModerate && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                        Seat Layout (Max 16 Seats)
                      </span>
                      <span className="text-[10px] text-zinc-400 tabular-nums">
                        Host Lv.{isHost ? currentUser.level : (activePartyRoom?.host.level ?? 0)}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {PARTY_TIER_SETTINGS.map((item) => {
                        const isUnlocked = isHost
                          ? currentUser.level >= item.requiredLevel
                          : (activePartyRoom?.host.level ?? 0) >= item.requiredLevel;
                        const isCurrent = partyLevel === item.level;

                        return (
                          <button
                            key={item.level}
                            type="button"
                            onClick={() => {
                              handleConvertRoomLevel(item.level);
                              if (canModerate && isUnlocked) {
                                setShowMoreModal(false);
                              }
                            }}
                            className={`p-2.5 rounded-2xl border text-center cursor-pointer transition-all relative ${
                              isCurrent
                                ? 'bg-gradient-to-tr from-[#7928CA]/50 to-[#EC4899]/40 border-[#EC4899] text-white shadow-md'
                                : isUnlocked
                                ? 'bg-white/[0.05] border-white/10 text-zinc-300 hover:border-white/30'
                                : 'bg-black/40 border-white/5 text-zinc-500 opacity-60'
                            }`}
                          >
                            {!isUnlocked && (
                              <div className="absolute top-1.5 right-1.5">
                                <Lock className="w-2.5 h-2.5 text-zinc-400" />
                              </div>
                            )}
                            <div className="text-base mb-0.5">{item.icon}</div>
                            <div className="text-[11px] font-black truncate">{item.name}</div>
                            <div className="text-[9px] text-[#C084FC] mt-0.5 font-bold">
                              {item.requiredLevel === 0 ? 'FREE (Lv.0)' : `Req Lv.${item.requiredLevel}`}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 5. Extra Links (VIP Entry Preview & Copy Link) */}
                <div className="space-y-2">
                  {canModerate && (
                    <button
                      type="button"
                      onClick={() => {
                        const previewTier =
                          Number(currentUser.vipTier || 0) >= VIP_ENTRY_MIN_TIER
                            ? Number(currentUser.vipTier)
                            : 10;
                        const now = Date.now();
                        setShowMoreModal(false);
                        enqueueVipEntry(
                          {
                            id: `vip_preview_${activePartyRoom.id}_${now}`,
                            roomId: activePartyRoom.id,
                            userId: effectiveUserId || currentUser.id,
                            displayName: currentUser.displayName || 'VIP Member',
                            avatar:
                              safeImageSrc(currentUser.avatar, DEFAULT_AVATAR_URL) ||
                              DEFAULT_AVATAR_URL,
                            vipTier: previewTier,
                            level: Number(currentUser.level || 0),
                            isHost,
                            timestamp: now,
                            isPreview: true,
                          },
                          { bypassCooldown: true }
                        );
                      }}
                      className="w-full p-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white flex items-center justify-between hover:border-amber-300/60 cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <Crown className="w-4 h-4 text-amber-300" />
                        <span className="font-bold text-amber-100">Preview VIP Entry Effect</span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-zinc-500" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      const deepLink = buildPartyRoomDeepLink(activePartyRoom, {
                        displayName: currentUser.displayName,
                        username: currentUser.username,
                      });
                      copyToClipboard(deepLink.webUrl);
                      showToast('Party deep link copied!');
                      setShowMoreModal(false);
                    }}
                    className="w-full p-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white flex items-center justify-between hover:border-emerald-400/50 cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Share2 className="w-4 h-4 text-emerald-300" />
                      <span>Copy Room Invitation Link</span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-zinc-500" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Host & Moderator Session Insights Dashboard Card */}
        <PartyHostAnalyticsCard
          isOpen={canModerate && showHostAnalyticsCard}
          roomTitle={activePartyRoom.title || `${activePartyRoom.host.displayName}'s Party Room`}
          sessionStartMs={partyJoinedAtRef.current}
          activeViewers={activeViewers}
          peakViewers={Math.max(sessionPeakViewers, activeViewers)}
          totalGiftCoins={activePartyRoom.totalGiftCoins || 0}
          totalHeartCount={totalHeartCount}
          sessionGivers={partyGivers}
          samples={sessionAnalyticsSamples}
          onClose={() => setShowHostAnalyticsCard(false)}
        />

        {/* Share Party Deep-Link & Social Invite Modal */}
        <SharePartyModal
          isOpen={showShareModal}
          room={activePartyRoom}
          activeViewers={activeViewers}
          onClose={() => setShowShareModal(false)}
          onToast={showToast}
        />

        {/* Background Theme Selector Modal — Host & Moderator only */}
        {showBackgroundModal && canModerate && (
          <div
            data-keep-dark="true"
            onClick={() => setShowBackgroundModal(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#120A24]/95 border-t sm:border border-white/15 p-5 shadow-2xl animate-scale-up flex flex-col max-h-[84vh]"
            >
              {/* Drag indicator on mobile */}
              <div className="w-10 h-1 rounded-full bg-white/20 mx-auto mb-3 sm:hidden" />

              <div className="flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center shrink-0 shadow-md">
                    <Palette className="w-4 h-4 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-white leading-tight">Party Room Themes</h3>
                    <p className="text-[11px] text-zinc-400 truncate">
                      Instant backdrop behind live seats
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowBackgroundModal(false)}
                  aria-label="Close room themes"
                  className="w-11 h-11 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer shrink-0 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto pr-0.5 pt-4 pb-2 space-y-4 flex-1">
                {/* Custom Photo from Mobile Gallery */}
                <div className="p-3 rounded-2xl bg-[#1A1035] border border-[#A855F7]/40 flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {customPartyBg ? (
                      <div className="w-11 h-11 rounded-xl overflow-hidden border border-[#EC4899]/70 shrink-0 relative">
                        <img
                          src={customPartyBg}
                          alt="Custom room background"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-[#EC4899] flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 text-white" />
                        </div>
                      </div>
                    ) : (
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center shrink-0 shadow-md shadow-[#EC4899]/20">
                        <Upload className="w-5 h-5 text-white" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white truncate">
                        Upload Custom Background
                      </div>
                      <div className="text-[10px] text-zinc-400 truncate">
                        {isUploadingCustomBg
                          ? 'Uploading to room for everyone…'
                          : customPartyBg
                          ? 'Custom gallery photo active behind seats'
                          : 'Choose any picture from your phone gallery'}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {customPartyBg && (
                      <button
                        type="button"
                        disabled={isUploadingCustomBg}
                        onClick={handleClearCustomPartyBg}
                        className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-[10px] font-bold text-zinc-200 cursor-pointer disabled:opacity-50"
                      >
                        Reset
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={isUploadingCustomBg}
                      onClick={() => customPartyBgInputRef.current?.click()}
                      className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-[10px] font-black text-white cursor-pointer flex items-center gap-1 disabled:opacity-60"
                    >
                      <ImageIcon className="w-3 h-3" />
                      <span>{isUploadingCustomBg ? 'Uploading…' : customPartyBg ? 'Change' : 'Gallery'}</span>
                    </button>
                    <input
                      ref={customPartyBgInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleSelectCustomPartyBg}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* All 14 New PNG Party Room Backgrounds */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-300">
                      Party Room Backgrounds
                    </span>
                    <span className="text-[11px] font-medium text-zinc-400">
                      {PARTY_BACKGROUND_CATALOG.length} PNG Scenes
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {PARTY_BACKGROUND_CATALOG.map((bg) => {
                      const isSelected = !customPartyBg && roomBackground === bg.id;
                      return (
                        <button
                          key={bg.id}
                          type="button"
                          onClick={() => handleSelectBackgroundTheme(bg.id, bg.name)}
                          className={`group relative h-36 rounded-2xl overflow-hidden text-left border transition-all active:scale-[0.98] cursor-pointer ${
                            isSelected
                              ? 'border-[#EC4899] ring-2 ring-[#EC4899]/50 shadow-lg shadow-[#EC4899]/25'
                              : 'border-white/10 hover:border-white/30'
                          }`}
                        >
                          {/* Fallback gradient + crisp PNG artwork */}
                          <div className={`absolute inset-0 bg-gradient-to-b ${bg.fallbackGradient}`} />
                          <img
                            src={bg.imageUrl}
                            alt={bg.name}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          />

                          {/* Bottom readability scrim */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />

                          {/* Selection indicator */}
                          {isSelected && (
                            <div className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] flex items-center justify-center shadow-md border border-white/30">
                              <Check className="w-3.5 h-3.5 text-white" />
                            </div>
                          )}

                          {/* Theme label */}
                          <div className="absolute inset-x-0 bottom-0 p-2.5">
                            <p className="text-xs font-bold text-white leading-snug truncate">
                              {bg.name}
                            </p>
                            <p className="text-[10px] text-zinc-300 leading-tight truncate mt-0.5">
                              {bg.subtitle}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowBackgroundModal(false)}
                className="mt-3 w-full min-h-[44px] rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 text-zinc-200 text-xs font-bold hover:text-white cursor-pointer transition-colors shrink-0"
              >
                Done
              </button>
            </div>
          </div>
        )}

        {/* Host Exit Options Confirmation Modal: Leave Room (Keep Active + Acting Owner) vs Close Room Permanently */}
        {showExitConfirmModal && (() => {
          const presentCandidates = realViewersList.filter(
            (u) =>
              u.id !== effectiveUserId &&
              !blockedUserIds.includes(u.id) &&
              !kickedUserIds.includes(u.id)
          );
          const resolvedActingCandidate =
            selectedActingHostId !== 'auto'
              ? presentCandidates.find((u) => u.id === selectedActingHostId) || null
              : presentCandidates.find((u) => moderatorIds.includes(u.id)) ||
                activePartyRoom.seats.find((s) => s.user && s.user.id !== effectiveUserId)?.user ||
                presentCandidates[0] ||
                null;
          return (
            <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
              <div className="w-full max-w-sm rounded-3xl bg-[#140826] border border-[#A855F7]/30 p-6 shadow-2xl animate-scale-up text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center shadow-md">
                      <Crown className="w-5 h-5 text-amber-300" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">Exit Party Lounge</h3>
                      <p className="text-[10px] text-zinc-400">You are the Owner of this lounge</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowExitConfirmModal(false)}
                    className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-zinc-300 mb-3 leading-relaxed">
                  You can step out while keeping the Party Room live for seated guests &amp; viewers, or close the room permanently:
                </p>

                {presentCandidates.length > 0 && (
                  <div className="mb-3 p-2.5 rounded-2xl bg-white/[0.04] border border-white/10">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                      Temporary Acting Owner while away
                    </label>
                    <select
                      value={selectedActingHostId}
                      onChange={(e) => setSelectedActingHostId(e.target.value)}
                      className="w-full h-9 px-2.5 rounded-xl bg-[#1C1033] border border-[#A855F7]/35 text-xs font-semibold text-white outline-none"
                    >
                      <option value="auto">
                        Auto-Select ({resolvedActingCandidate ? resolveSeatDisplayName(resolvedActingCandidate, 'Guest') : 'Next Moderator/Guest'})
                      </option>
                      {presentCandidates.map((cand) => (
                        <option key={cand.id} value={cand.id}>
                          {resolveSeatDisplayName(cand, 'Guest')}
                          {moderatorIds.includes(cand.id) ? ' (Moderator)' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="space-y-3 mb-5">
                  {/* 1. Leave Room (Keep Room Active + Temporary Acting Owner) */}
                  <button
                    onClick={() => {
                      setShowExitConfirmModal(false);
                      const remainingCount = presentCandidates.length;
                      closePartyRoom(false, {
                        remainingViewers: remainingCount,
                        actingHostId: resolvedActingCandidate?.id || null,
                        actingHostName: resolvedActingCandidate
                          ? resolveSeatDisplayName(resolvedActingCandidate, 'Acting Host')
                          : null,
                      });
                      showToast(
                        remainingCount > 0 && resolvedActingCandidate
                          ? `Room stays live! ${resolveSeatDisplayName(resolvedActingCandidate, 'Guest')} is managing until you return 👑`
                          : 'You left the room. Re-enter anytime to resume hosting 🎙️'
                      );
                    }}
                    className="w-full p-3.5 rounded-2xl bg-[#1C1033] border border-[#A855F7]/30 hover:border-[#A855F7] flex items-start gap-3 text-left transition-all cursor-pointer group hover:bg-[#231540]"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                      <Users className="w-5 h-5 text-emerald-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">Leave Room</span>
                        <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold uppercase tracking-wider">Keep Active</span>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-1 leading-normal">
                        Room continues running for active viewers &amp; seated guests. Full ownership automatically returns when you rejoin.
                      </p>
                    </div>
                  </button>

                  {/* 2. Close Room (Permanently destroys room) */}
                  <button
                    onClick={() => {
                      setShowExitConfirmModal(false);
                      closePartyRoom(true);
                      showToast('Party lounge closed permanently 🚪');
                    }}
                    className="w-full p-3.5 rounded-2xl bg-rose-950/25 border border-rose-500/30 hover:border-rose-500 flex items-start gap-3 text-left transition-all cursor-pointer group hover:bg-rose-950/40"
                  >
                    <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                      <Trash2 className="w-5 h-5 text-rose-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-rose-200">Close Room</span>
                        <span className="text-[9px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-bold uppercase tracking-wider">End Session</span>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-1 leading-normal">
                        Permanently terminates this party lounge and removes its card from the discovery feed.
                      </p>
                    </div>
                  </button>
                </div>

                <button
                  onClick={() => setShowExitConfirmModal(false)}
                  className="w-full h-11 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold hover:bg-zinc-700 cursor-pointer transition-colors"
                >
                  Cancel (Stay in Room)
                </button>
              </div>
            </div>
          );
        })()}

        {/* Guest Exit Options Modal when seated user taps top X: Leave Seat vs Leave Broad */}
        {showGuestExitModal && userSeatIndex !== null && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
            <div className="w-full max-w-sm rounded-3xl bg-[#140826] border border-[#A855F7]/30 p-6 shadow-2xl animate-scale-up text-white">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center shadow-md">
                    <Mic className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Seat #{userSeatIndex + 1}</h3>
                    <p className="text-[10px] text-zinc-400">Choose how you want to exit</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowGuestExitModal(false)}
                  className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 mb-5">
                {/* 1. Leave Seat (Stay in broadcast as viewer) */}
                <button
                  onClick={async () => {
                    const seatToLeave = userSeatIndex;
                    setShowGuestExitModal(false);
                    if (seatToLeave !== null) {
                      await toggleSeat(seatToLeave).catch(() => {});
                      showToast(`Left Seat #${seatToLeave + 1} — staying in broadcast 🎧`);
                    }
                  }}
                  className="w-full p-3.5 rounded-2xl bg-[#1C1033] border border-[#A855F7]/30 hover:border-[#A855F7] flex items-start gap-3 text-left transition-all cursor-pointer group hover:bg-[#231540]"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                    <UserX className="w-5 h-5 text-amber-300" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">Leave Seat</span>
                      <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold uppercase tracking-wider">Stay in Broad</span>
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-1 leading-normal">
                      Step down from Seat #{userSeatIndex + 1} and remain inside this Party Room as a viewer.
                    </p>
                  </div>
                </button>

                {/* 2. Leave Broad (Exit party room completely) */}
                <button
                  onClick={async () => {
                    const seatToLeave = userSeatIndex;
                    setShowGuestExitModal(false);
                    if (seatToLeave !== null) {
                      await toggleSeat(seatToLeave).catch(() => {});
                    }
                    const remainingCount = Math.max(
                      0,
                      realViewersList.filter((u) => u.id !== effectiveUserId).length
                    );
                    closePartyRoom(false, { remainingViewers: remainingCount });
                  }}
                  className="w-full p-3.5 rounded-2xl bg-rose-950/25 border border-rose-500/30 hover:border-rose-500 flex items-start gap-3 text-left transition-all cursor-pointer group hover:bg-rose-950/40"
                >
                  <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                    <LogOut className="w-5 h-5 text-rose-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-rose-200">Leave Broad</span>
                      <span className="text-[9px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-bold uppercase tracking-wider">Exit Party</span>
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-1 leading-normal">
                      Step off your seat and leave this Party Room broadcast completely.
                    </p>
                  </div>
                </button>
              </div>

              <button
                onClick={() => setShowGuestExitModal(false)}
                className="w-full h-11 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold hover:bg-zinc-700 cursor-pointer transition-colors"
              >
                Cancel (Stay Seated)
              </button>
            </div>
          </div>
        )}

        {/* Party Leaderboard Modal (Active Room) */}
        <PartyLeaderboardModal
          isOpen={showLeaderboardModal}
          onClose={() => setShowLeaderboardModal(false)}
          currentUser={currentUser}
          sessionGivers={partyGivers}
          topOverall={topOverallRankings}
          dailyTopGivers={dailyTopGivers}
          topHosts={topPartyHosts}
          activeRoomTitle={activePartyRoom.title || 'Party Room'}
          onSelectUser={(targetUser) => {
            setShowLeaderboardModal(false);
            const seatIdx = activePartyRoom.seats.findIndex((s) => s.user?.id === targetUser.id);
            setSelectedUserForActionSheet(targetUser);
            setSelectedUserSeatIndex(seatIdx !== -1 ? seatIdx : null);
            setShowUserActionSheet(true);
          }}
          onOpenGiftDrawer={() => {
            setShowLeaderboardModal(false);
            setShowGiftDrawer(true);
          }}
        />

        {/* Seat Emoji Reaction Picker Modal */}
        {seatEmojiPickerTarget && (
          <SeatEmojiPickerModal
            seatLabel={seatEmojiPickerTarget.label}
            onSelect={(emoji) => triggerSeatEmoji(seatEmojiPickerTarget.seatKey, emoji)}
            onClose={() => setSeatEmojiPickerTarget(null)}
          />
        )}

        {/* Edit Party Room Name Modal (Host & Acting Owner) */}
        {showEditRoomTitleModal && (
          <div
            onClick={() => setShowEditRoomTitleModal(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-3xl bg-[#140826] border border-[#A855F7]/35 p-5 shadow-2xl text-white"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center">
                    <Pencil className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-white">Edit Room Name</h3>
                    <p className="text-[10px] text-zinc-400">Updates immediately for all viewers</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowEditRoomTitleModal(false)}
                  className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <input
                type="text"
                value={editRoomTitleInput}
                onChange={(e) => setEditRoomTitleInput(e.target.value.slice(0, 60))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    void handleSaveRoomTitle();
                  }
                }}
                placeholder="Enter Party Room name..."
                autoFocus
                className="w-full h-11 px-3.5 rounded-xl bg-[#1D1036] border border-white/15 focus:border-[#EC4899] text-sm font-semibold text-white placeholder-zinc-500 outline-none"
              />
              <div className="mt-1.5 flex items-center justify-between text-[10px] text-zinc-400">
                <span>Max 60 characters</span>
                <span>{editRoomTitleInput.trim().length}/60</span>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowEditRoomTitleModal(false)}
                  className="flex-1 h-10 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isSavingRoomTitle || !editRoomTitleInput.trim()}
                  onClick={() => void handleSaveRoomTitle()}
                  className="flex-1 h-10 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
                >
                  {isSavingRoomTitle ? 'Saving…' : 'Save Name'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Incoming Seat Invitation Approval Modal (Accept / Reject) */}
        {incomingSeatInvite && (
          <div className="fixed inset-0 z-[55] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="w-full max-w-xs rounded-3xl bg-[#16092B] border border-[#A855F7]/45 p-5 text-center shadow-2xl animate-scale-up text-white">
              <div className="relative w-16 h-16 mx-auto mb-3">
                <img
                  src={safeImageSrc(incomingSeatInvite.inviterAvatar, DEFAULT_AVATAR_URL)}
                  alt={incomingSeatInvite.inviterName}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-full object-cover border-2 border-amber-400 shadow-lg"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-tr from-[#7928CA] to-[#EC4899] border border-white flex items-center justify-center">
                  {incomingSeatInvite.isVipSeat ? (
                    <Crown className="w-3.5 h-3.5 text-amber-300" />
                  ) : (
                    <Mic className="w-3.5 h-3.5 text-white" />
                  )}
                </div>
              </div>

              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/35 text-purple-200 text-[10px] font-bold uppercase tracking-wider mb-2">
                <span>Seat Invitation</span>
                {incomingSeatInviteSec > 0 && <span>• {incomingSeatInviteSec}s</span>}
              </div>

              <h3 className="text-base font-extrabold text-white mb-1">
                {incomingSeatInvite.isVipSeat
                  ? 'VIP 1 Seat Invitation 👑'
                  : `Join Seat #${incomingSeatInvite.seatIndex + 1}? 🎙️`}
              </h3>
              <p className="text-xs text-zinc-300 mb-5 leading-relaxed">
                <span className="font-bold text-white">{incomingSeatInvite.inviterName}</span> invited you to sit on{' '}
                <span className="font-bold text-amber-300">
                  {incomingSeatInvite.isVipSeat ? 'VIP 1 Guest Seat' : `Seat #${incomingSeatInvite.seatIndex + 1}`}
                </span>
                .
              </p>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={isRespondingSeatInvite}
                  onClick={() => void handleRespondToSeatInvite(false)}
                  className="flex-1 h-11 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-zinc-200 text-xs font-bold cursor-pointer disabled:opacity-50"
                >
                  Reject
                </button>
                <button
                  type="button"
                  disabled={isRespondingSeatInvite}
                  onClick={() => void handleRespondToSeatInvite(true)}
                  className="flex-1 h-11 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-extrabold shadow-lg shadow-[#7928CA]/35 cursor-pointer disabled:opacity-50"
                >
                  {isRespondingSeatInvite ? 'Joining…' : 'Accept Seat'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // CIRCULAR NORMAL GUEST SEAT RENDER FUNCTION (Responsive for Levels 1, 2, 3, and 4)
  // =========================================================================
  function renderGuestSeat(seat: PartySeat, sizeVariant: 'lg' | 'md' | 'sm' | 'xs') {
    const isOccupied = seat.user !== null;
    const isMe = userSeatIndex === seat.seatIndex;
    const isSpeaking = Boolean(seat.isSpeaking);

    const circleSize = {
      lg: 'w-[56px] h-[56px] sm:w-[62px] sm:h-[62px]',
      md: 'w-[52px] h-[52px] sm:w-[58px] sm:h-[58px]',
      sm: 'w-[46px] h-[46px] sm:w-[52px] sm:h-[52px]',
      xs: 'w-[42px] h-[42px] sm:w-[46px] sm:h-[46px]',
    }[sizeVariant];

    const labelMaxWidth = {
      lg: 'max-w-[74px]',
      md: 'max-w-[68px]',
      sm: 'max-w-[62px]',
      xs: 'max-w-[58px]',
    }[sizeVariant];

    const isCompact = sizeVariant === 'xs';
    const seatVipTier = isOccupied ? resolveSeatVipTier(seat.user) : 0;

    return (
      <div
        key={seat.seatIndex}
        onClick={() => handleSeatClick(seat)}
        className="flex flex-col items-center gap-1 cursor-pointer group"
      >
        <div className="relative">
          {/* Stationary Speaking Indicator Ring ONLY (never scales or shakes the seat frame) */}
          {isOccupied && isSpeaking && !seat.isMuted && (
            <>
              <div className="absolute -inset-1 rounded-full ring-2 ring-emerald-400/95 shadow-[0_0_12px_rgba(52,211,153,0.75)] pointer-events-none" />
              <div className="absolute -inset-2 rounded-full border border-emerald-400/55 animate-pulse pointer-events-none" />
            </>
          )}

          {/* Translucent Glass-Orb Circular Seat Button (or User's Equipped Profile VIP Frame) */}
          <AnimatedSeatThemeFrame
            theme={seatTheme}
            sizeClass={circleSize}
            role="guest"
            compact={isCompact}
            vipTier={seatVipTier}
          >
            {isOccupied ? (
              <div className="w-full h-full rounded-full overflow-hidden bg-[#120826]">
                <img
                  src={resolveStableUserAvatar(seat.user!.id, seat.user!.avatar)}
                  alt={seat.user!.displayName}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  onError={handleAvatarImgError(seat.user!.id)}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <AnimatedEmptySeatSofa
                theme={seatTheme}
                isLocked={seat.isLocked}
                compact={isCompact}
              />
            )}
          </AnimatedSeatThemeFrame>

          {/* Moderator Badge on Seat */}
          {isOccupied && seat.user && moderatorIds.includes(seat.user.id) && (
            <div className="absolute -top-0.5 -left-0.5 w-4 h-4 rounded-full bg-cyan-600 border border-white flex items-center justify-center shadow-sm z-30" title="Room Moderator">
              <ShieldCheck className="w-2.5 h-2.5 text-white" />
            </div>
          )}

          {/* Seat Emoji Floating Overlay & Trigger for Seated Occupant */}
          <SeatEmojiFloater emojis={activeSeatEmojis.filter((e) => e.seatKey === `seat_${seat.seatIndex}`)} />
          {isOccupied && isMe && broadAdminConfig.allowSeatEmojis !== false && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSeatEmojiPickerTarget({
                  seatKey: `seat_${seat.seatIndex}`,
                  label: `Seat ${seat.seatIndex + 1}`,
                });
              }}
              className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-500/90 hover:bg-amber-400 text-black border border-white/60 shadow-md flex items-center justify-center z-30 active:scale-90 transition-transform"
              title="Send Seat Emoji"
              aria-label={`Send emoji on Seat ${seat.seatIndex + 1}`}
            >
              <Smile className="w-3 h-3" />
            </button>
          )}

          {/* Microphone Status Indicator on Seat */}
          {isOccupied && (
            <div
              className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center border border-white/30 shadow-md z-30 ${
                seat.isMuted
                  ? seat.isHostMuted
                    ? 'bg-rose-700 text-white ring-1 ring-amber-400'
                    : 'bg-rose-600 text-white'
                  : 'bg-emerald-500 text-black'
              }`}
              title={seat.isHostMuted ? 'Muted & Locked by Host/Mod' : (seat.isMuted ? 'Mic Muted' : 'Mic Live')}
            >
              {seat.isHostMuted ? (
                <Lock className="w-2 h-2 text-amber-300" />
              ) : seat.isMuted ? (
                <MicOff className="w-2.5 h-2.5" />
              ) : (
                <Mic className="w-2.5 h-2.5" />
              )}
            </div>
          )}
        </div>

        {/* Clean Unboxed Seat Number (matches reference) or Occupied Full Profile Name */}
        <span
          className={`${seatVipTier > 0 ? 'mt-1 ' : ''}${
            isCompact ? 'text-[10.5px]' : 'text-[11.5px] sm:text-[12px]'
          } font-semibold text-white/90 truncate text-center leading-tight tabular-nums drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] ${labelMaxWidth}`}
          title={isOccupied ? resolveSeatDisplayName(seat.user, 'Guest') : `Seat ${seat.seatIndex + 1}`}
        >
          {isOccupied
            ? isMe
              ? 'You'
              : resolveSeatDisplayName(seat.user, 'Guest')
            : `${seat.seatIndex + 1}`}
        </span>

        {/* Persistent Session Gift Coin Counter (keyed by userId — follows user across seat switches & rejoins) */}
        {isOccupied && seat.user && (
          <div
            className="flex items-center gap-0.5 px-1.5 py-0 rounded-full bg-black/45 border border-white/10 text-amber-300 text-[7.5px] font-bold leading-tight tabular-nums"
            title="Session gift coins received"
          >
            <span>🎁</span>
            <span>{formatSeatGiftCoins(getUserSessionGiftCoins(seat.user.id))}</span>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // IF NO ACTIVE PARTY ROOM -> RENDER AUDIO PARTY DISCOVERY HUB
  // =========================================================================


  return (
    <div className="relative w-full h-full pb-24 bg-[#09070F] text-white overflow-y-auto overscroll-contain">
      {/* Global Lobby Toast Alert Feedback (rendered above modals at z-[70]) */}
      {toastMessage && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-[70] px-4 py-2 rounded-full bg-[#180E2C]/95 border border-[#A855F7]/40 text-white text-xs font-bold shadow-2xl backdrop-blur-md flex items-center gap-2 pointer-events-none">
          <Sparkles className="w-3.5 h-3.5 text-[#EC4899]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Active Minimized BROAD Banner + Admin Panel BROAD Announcement */}
      {forceDiscoveryView && activePartyRoom && (
        <div className="px-4 pt-3">
          <button
            type="button"
            onClick={() => {
              setIsPartyMinimized(false);
              setCurrentScreen('party_room');
            }}
            className="w-full px-3.5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600/30 via-purple-600/30 to-fuchsia-600/30 border border-emerald-400/40 flex items-center justify-between gap-2 text-left"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-black text-white truncate">
                  Active BROAD: {activePartyRoom.title || 'Party Room'}
                </div>
                <div className="text-[10px] text-emerald-200/90">
                  Voice is live in background • Tap to expand room
                </div>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500 text-black text-[10px] font-black shrink-0">
              Return
            </span>
          </button>
        </div>
      )}

      {broadAdminConfig.announcementBanner && (
        <div className="px-4 pt-2.5">
          <div className="px-3.5 py-2 rounded-2xl bg-amber-500/12 border border-amber-400/30 text-amber-200 text-xs font-semibold flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span className="truncate">{broadAdminConfig.announcementBanner}</span>
          </div>
        </div>
      )}

      {/* Hero Party Discovery Animated Musical Banner */}
      <div className="px-4 pt-3 pb-2">
        <div className="relative rounded-3xl p-4.5 overflow-hidden bg-gradient-to-r from-[#200A45] via-[#35105E] to-[#160B2A] border border-[#EC4899]/30 shadow-2xl shadow-purple-950/60">
          {/* Animated Background Glow & Disc Rotation */}
          <div className="absolute -right-8 -top-8 w-44 h-44 rounded-full bg-gradient-to-br from-[#EC4899]/30 via-[#A855F7]/25 to-transparent blur-2xl pointer-events-none animate-pulse" />
          <div className="absolute -left-10 -bottom-10 w-36 h-36 rounded-full bg-[#3B82F6]/20 blur-2xl pointer-events-none" />

          {/* Floating animated musical notes */}
          <div className="absolute top-2 right-24 text-lg animate-bounce duration-1000 opacity-60 pointer-events-none">🎵</div>
          <div className="absolute bottom-12 right-28 text-sm animate-bounce duration-700 opacity-70 pointer-events-none">🎶</div>
          <div className="absolute top-8 right-12 text-xs text-amber-300 animate-pulse pointer-events-none">✨</div>

          {/* Right Disc & DJ Party Singer Avatar Card */}
          <div className="absolute right-3 bottom-3 flex items-center pointer-events-none">
            <div className="relative w-20 h-20 sm:w-22 sm:h-22">
              {/* Spinning Vinyl Record behind */}
              <div className="absolute inset-0 rounded-full border-4 border-dashed border-[#EC4899]/50 animate-spin-slow opacity-80 flex items-center justify-center">
                <Disc3 className="w-full h-full text-zinc-900/40" />
              </div>
              {/* Party Singer Image Avatar */}
              <div className="absolute inset-2 rounded-full p-[2px] bg-gradient-to-tr from-[#EC4899] via-amber-400 to-[#7928CA] shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=400&q=80"
                  alt="Party Singer"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              {/* Singing Mic / Wave badge */}
              <div className="absolute -bottom-1 -left-1 w-6 h-6 rounded-full bg-gradient-to-r from-[#EC4899] to-[#7928CA] border-2 border-[#160B2A] flex items-center justify-center shadow-lg">
                <Mic className="w-3.5 h-3.5 text-white animate-pulse" />
              </div>
            </div>
          </div>

          <div className="relative z-10 max-w-[210px]">
            <div className="flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#7928CA] text-[9px] font-black uppercase tracking-wider text-white shadow-xs flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 text-yellow-300" />
                <span>VOICE & SINGING LOUNGE</span>
              </span>
            </div>

            <h1 className="text-base sm:text-lg font-black text-white mt-1.5 leading-snug tracking-tight">
              Drop into Live Voice Parties 🎤
            </h1>
            <p className="text-[10.5px] text-zinc-300 mt-1 leading-relaxed">
              Live singing, DJ beats & fun banter across 4, 8 & 15-seat lounges!
            </p>

            {/* Create Party & Leaderboard Action */}
            <div className="mt-3 flex items-center gap-2">
              <button
                onClick={handleTryCreatePartyRoom}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white text-[11px] font-black shadow-lg shadow-[#7928CA]/40 hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 stroke-[3]" />
                <span>Create</span>
              </button>

              <button
                onClick={() => openLeaderboard('hourly')}
                className="px-3.5 py-1.5 rounded-xl bg-[#1C0D36]/80 hover:bg-[#2A144E] text-amber-300 border border-amber-400/40 text-[11px] font-black shadow-md hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Trophy className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span>Top 100</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Trending, All, and Countries (Global, Pakistan, UAE, Saudi Arabia) */}
      <div className="px-4 py-2 flex items-center gap-2 overflow-x-auto scrollbar-none">
        {([
          { id: 'Trending', label: '🔥 Trending', isSpecial: true },
          { id: 'All', label: '🌟 All Parties', isSpecial: true },
          { id: 'Global', label: '🌐 Global', isCountry: true },
          { id: 'Pakistan', label: '🇵🇰 Pakistan', isCountry: true },
          { id: 'UAE', label: '🇦🇪 UAE', isCountry: true },
          { id: 'Saudi Arabia', label: '🇸🇦 Saudi', isCountry: true },
        ] as const).map((tab) => {
          const isSelected = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as any)}
              className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-all flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-gradient-to-r from-[#7928CA] to-[#A855F7] text-white shadow-md shadow-[#7928CA]/40 scale-102'
                  : 'bg-[#160E2A] text-zinc-400 hover:text-white border border-[#A855F7]/15'
              }`}
            >
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Party Rooms List */}
      <div className="px-4 py-2 space-y-4">
        {/* Top Trending Section if on Trending or All tab */}
        {(activeCategory === 'Trending' || activeCategory === 'All') && filteredRooms.length > 0 && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black tracking-wider uppercase text-amber-300 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span>TOP TRENDING PARTIES</span>
              </span>
              <span className="text-[10px] text-zinc-400 font-semibold">
                By Gifts & Viewers
              </span>
            </div>

            {/* Top 2 Trending Highlight Cards */}
            <div className="space-y-2.5">
              {filteredRooms.slice(0, 2).map((room, rankIdx) => {
                const roomSeats = Array.isArray(room.seats) ? room.seats : [];
                const filledSeats = roomSeats.filter((s) => s.user !== null).length;
                const displayViewers = Math.max(0, Number(room.activeViewers) || 0);
                const isTop1 = rankIdx === 0;

                return (
                  <div
                    key={room.id}
                    onClick={() => handleAttemptJoinPartyRoom(room)}
                    className={`relative p-3.5 sm:p-4 rounded-2xl cursor-pointer transform hover:-translate-y-0.5 transition-all shadow-xl overflow-hidden ${
                      isTop1
                        ? 'bg-gradient-to-r from-[#2B104A] via-[#1F0C3B] to-[#140A28] border-2 border-amber-400/60 shadow-amber-500/10'
                        : 'bg-gradient-to-r from-[#20103A] to-[#120824] border border-[#EC4899]/50 shadow-pink-500/10'
                    }`}
                  >
                    {/* Top Rank Trophy Ribbon */}
                    <div className="absolute top-0 right-0">
                      <div
                        className={`px-3 py-1 rounded-bl-2xl text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-md ${
                          isTop1
                            ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-amber-950 font-black'
                            : 'bg-gradient-to-r from-[#EC4899] to-[#7928CA] text-white font-bold'
                        }`}
                      >
                        <span>{isTop1 ? '👑 TOP 1' : '🥈 TOP 2'}</span>
                      </div>
                    </div>

                    <div className="flex items-start justify-between mb-2.5 pr-20">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <img
                            src={getHdImageUrl(room.coverImageUrl || room.host.avatar, DEFAULT_AVATAR_URL)}
                            alt={room.host.displayName}
                            className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl object-cover shadow-md ${
                              isTop1 ? 'border-2 border-amber-400 shadow-amber-400/20' : 'border-2 border-[#EC4899] shadow-pink-500/20'
                            }`}
                          />
                          <span className="absolute -top-1 -left-1 px-1 py-0.2 rounded bg-black/80 border border-white/20 text-[7.5px] font-black text-amber-300">
                            HD
                          </span>
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#EC4899] flex items-center justify-center shadow-sm">
                            <Mic className="w-2.5 h-2.5 text-white" />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center gap-1.5">
                            <h3 className="text-sm font-bold text-white max-w-[150px] truncate">{room.title}</h3>
                            {room.isPrivate && (
                              <span className="px-1.5 py-0.5 rounded-full bg-amber-500/25 border border-amber-400/45 text-amber-200 text-[9px] font-black inline-flex items-center gap-0.5 shrink-0">
                                <Lock className="w-2.5 h-2.5" />
                                Private
                              </span>
                            )}
                            {room.countryFlag && <span className="text-xs">{room.countryFlag}</span>}
                          </div>
                          <p className="text-[11px] text-zinc-300 mt-0.5 flex items-center gap-1.5 flex-wrap">
                            <span>Host: {room.host.displayName}</span>
                            {room.isHostPresent === false && (
                              <span className="px-1.5 py-0.2 rounded-full bg-rose-600/90 text-white text-[9px] font-extrabold animate-pulse">
                                Host Left • Closing
                              </span>
                            )}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Stats bar: Gifts & Viewers */}
                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                      <div className="flex items-center gap-2">
                        {/* Live Total Gifts Badge */}
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[10px] font-bold">
                          <span>🎁</span>
                          <span>{((room.totalGiftCoins || 0) > 999 ? `${((room.totalGiftCoins || 0) / 1000).toFixed(1)}k` : room.totalGiftCoins || 0)} Coins</span>
                        </div>

                        {/* Viewers */}
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-zinc-300 text-[10px] font-semibold">
                          <Users className="w-3 h-3 text-[#A855F7]" />
                          <span>{displayViewers}</span>
                        </div>
                      </div>

                      {/* Guest avatars preview */}
                      <div className="flex items-center -space-x-1.5">
                        {roomSeats
                          .filter((s) => s.user !== null)
                          .slice(0, 4)
                          .map((seat, i) => (
                            <img
                              key={i}
                              src={safeImageSrc(seat.user!.avatar, DEFAULT_AVATAR_URL)}
                              alt="Guest"
                              className="w-5 h-5 rounded-full object-cover border border-[#140C26]"
                            />
                          ))}
                        <span className="text-[9.5px] text-[#C084FC] font-semibold ml-2">
                          {Math.max(0, (room.level === 1 ? 4 : room.level === 3 ? 15 : 8) - filledSeats)} seats left
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* All Parties / Regional List Divider */}
        <div>
          <div className="flex items-center justify-between mb-2 pt-1">
            <span className="text-[11px] font-bold tracking-wider uppercase text-zinc-400">
              {activeCategory === 'Trending'
                ? 'More Live Parties'
                : activeCategory === 'All'
                ? 'All Party Rooms'
                : `${activeCategory} Voice Parties`}
            </span>
            <span className="text-[10px] text-[#C084FC] font-semibold">
              {(activeCategory === 'Trending' ? filteredRooms.slice(2) : filteredRooms).length} active
            </span>
          </div>

          <div className="space-y-2.5">
            {(activeCategory === 'Trending' ? filteredRooms.slice(2) : filteredRooms).map((room) => {
              const roomSeats = Array.isArray(room.seats) ? room.seats : [];
              const filledSeats = roomSeats.filter((s) => s.user !== null).length;
              const displayViewers = Math.max(0, Number(room.activeViewers) || 0);

              return (
                <div
                  key={room.id}
                  onClick={() => handleAttemptJoinPartyRoom(room)}
                  className="p-3.5 rounded-2xl bg-[#140C26] border border-[#A855F7]/20 hover:border-[#A855F7]/50 shadow-lg cursor-pointer transform hover:-translate-y-0.5 transition-all"
                >
                  <div className="flex items-start justify-between mb-2.5">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={getHdImageUrl(room.coverImageUrl || room.host.avatar, DEFAULT_AVATAR_URL)}
                          alt={room.host.displayName}
                          className="w-11 h-11 rounded-2xl object-cover border border-[#A855F7]"
                        />
                        <span className="absolute -top-1 -left-1 px-1 py-0.2 rounded bg-black/80 border border-white/20 text-[7.5px] font-black text-amber-300">
                          HD
                        </span>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#EC4899] flex items-center justify-center">
                          <Mic className="w-2.5 h-2.5 text-white" />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-sm font-bold text-white max-w-[150px] truncate">{room.title}</h3>
                          {room.isPrivate && (
                            <span className="px-1.5 py-0.5 rounded-full bg-amber-500/25 border border-amber-400/45 text-amber-200 text-[9px] font-black inline-flex items-center gap-0.5 shrink-0">
                              <Lock className="w-2.5 h-2.5" />
                              Private
                            </span>
                          )}
                          {room.countryFlag && <span className="text-xs">{room.countryFlag}</span>}
                        </div>
                        <p className="text-[11px] text-zinc-400 mt-0.5 flex items-center gap-1.5 flex-wrap">
                          <span>Host: {room.host.displayName}</span>
                          {room.isHostPresent === false && (
                            <span className="px-1.5 py-0.2 rounded-full bg-rose-600/90 text-white text-[9px] font-extrabold animate-pulse">
                              Host Left • Closing
                            </span>
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1F1238] border border-white/5 text-[10px] text-zinc-300 font-semibold">
                      <Users className="w-3 h-3 text-[#A855F7]" />
                      <span>{displayViewers}</span>
                    </div>
                  </div>

                  {/* Seats preview bar & Level Badge */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[9px] font-black ${
                          room.level === 4
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : room.level === 3
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : room.level === 2
                            ? 'bg-pink-500/20 text-pink-300 border border-pink-500/30'
                            : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                        }`}
                      >
                        {room.level === 4
                          ? '16 Seats'
                          : room.level === 3
                          ? '12 Seats'
                          : room.level === 2
                          ? '8 Seats'
                          : '4 Seats'}
                      </span>

                      {/* Gift Coin stats pill */}
                      {room.totalGiftCoins ? (
                        <div className="flex items-center gap-1 px-1.5 py-0.2 rounded-full bg-amber-400/10 text-amber-300 text-[8.5px] font-bold">
                          <span>🎁</span>
                          <span>{room.totalGiftCoins > 999 ? `${(room.totalGiftCoins / 1000).toFixed(1)}k` : room.totalGiftCoins}</span>
                        </div>
                      ) : null}

                      <div className="flex items-center -space-x-2">
                        {roomSeats
                          .filter((s) => s.user !== null)
                          .slice(0, 4)
                          .map((seat, i) => (
                            <img
                              key={i}
                              src={safeImageSrc(seat.user!.avatar, DEFAULT_AVATAR_URL)}
                              alt="Guest"
                              className="w-5 h-5 rounded-full object-cover border-2 border-[#140C26]"
                            />
                          ))}
                        {filledSeats > 4 && (
                          <div className="w-5 h-5 rounded-full bg-zinc-800 text-[8.5px] font-bold text-white flex items-center justify-center border-2 border-[#140C26]">
                            +{filledSeats - 4}
                          </div>
                        )}
                      </div>
                    </div>

                    <span className="text-[10px] text-[#C084FC] font-semibold">
                      {Math.max(0, (room.level === 1 ? 4 : room.level === 3 ? 15 : 8) - filledSeats)} open seats left →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredRooms.length === 0 && (
            <div className="mt-3 p-6 rounded-2xl bg-[#140C26]/80 border border-[#A855F7]/20 text-center space-y-2.5">
              <div className="w-11 h-11 rounded-2xl bg-[#7928CA]/20 border border-[#A855F7]/30 flex items-center justify-center mx-auto">
                <Mic className="w-5 h-5 text-[#EC4899]" />
              </div>
              <p className="text-sm font-bold text-white">No Party</p>
              <p className="text-[11px] text-zinc-400">
                No active party rooms right now. Start your own 4, 8, or 15-seat voice lounge and invite friends!
              </p>
              <button
                type="button"
                onClick={handleTryCreatePartyRoom}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold shadow-md cursor-pointer"
              >
                + Create Party Room
              </button>
            </div>
          )}
        </div>
      </div>

      {/* =========================================================================
          CREATE PARTY MODAL (3 Tiers: 1+4 Free, 1+8 Lv.10, 1+15 Lv.25)
         ========================================================================= */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="w-full max-w-md rounded-3xl bg-[#150D2B] border border-[#A855F7]/40 p-5 sm:p-6 shadow-2xl my-auto animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-3 border-b border-white/10 mb-4">
              <div>
                <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                  <Radio className="w-5 h-5 text-[#EC4899]" />
                  <span>Create Party Room</span>
                </h3>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  Host an audio & music lounge for friends
                </p>
              </div>

              {/* User Current Level Pill */}
              <div className="flex flex-col items-end">
                <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider">Your Level</span>
                <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-[11px] font-black shadow-sm">
                  Lv.{currentUser.level}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {/* Room Title */}
              <div>
                <label className="text-xs text-zinc-300 font-bold block mb-1">Room Title</label>
                <input
                  type="text"
                  value={newRoomTitle}
                  onChange={(e) => setNewRoomTitle(e.target.value)}
                  placeholder="e.g. Acoustic & Late Night Jam 💜"
                  className="w-full h-10 px-3.5 rounded-xl bg-[#0C061A] border border-[#A855F7]/30 text-white text-xs sm:text-sm focus:border-[#EC4899] focus:outline-none"
                />
              </div>

              {/* Room Privacy: Public vs Private (Password Protected) */}
              {broadAdminConfig.allowPrivateRooms !== false && (
                <div className="space-y-2">
                  <label className="text-xs text-zinc-300 font-bold block">Room Access Mode</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCreateIsPrivate(false);
                        setCreateRoomPassword('');
                      }}
                      className={`h-10 rounded-xl border text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                        !createIsPrivate
                          ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200'
                          : 'bg-[#0C061A] border-white/10 text-zinc-400 hover:text-white'
                      }`}
                    >
                      <Unlock className="w-3.5 h-3.5" />
                      <span>Public Room</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCreateIsPrivate(true)}
                      className={`h-10 rounded-xl border text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                        createIsPrivate
                          ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                          : 'bg-[#0C061A] border-white/10 text-zinc-400 hover:text-white'
                      }`}
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Private Room</span>
                    </button>
                  </div>
                  {createIsPrivate && (
                    <div className="relative">
                      <input
                        type={showCreateRoomPassword ? 'text' : 'password'}
                        value={createRoomPassword}
                        onChange={(e) => setCreateRoomPassword(e.target.value)}
                        placeholder="Set room password (min 4 characters)..."
                        maxLength={32}
                        className="w-full h-10 pl-3.5 pr-10 rounded-xl bg-[#0C061A] border border-amber-400/40 text-white text-xs sm:text-sm focus:border-amber-300 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCreateRoomPassword((v) => !v)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                        aria-label="Toggle room password visibility"
                      >
                        {showCreateRoomPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Permanent room cover image (defaults to host DP when omitted) */}
              <div>
                <label className="text-xs text-zinc-300 font-bold block mb-1.5">Room Cover Photo</label>
                <input ref={roomCoverInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  if (!file.type.startsWith('image/')) { showToast('Please select an image file.'); return; }
                  if (file.size > 5 * 1024 * 1024) { showToast('Cover image must be 5 MB or smaller.'); return; }
                  setIsUploadingRoomCover(true);
                  uploadPartyRoomCover(file)
                    .then((url) => { setNewRoomCover(url); showToast('Room cover uploaded successfully.'); })
                    .catch((error) => showToast(error instanceof Error ? error.message : 'Cover upload failed.'))
                    .finally(() => setIsUploadingRoomCover(false));
                }} />
                <button type="button" onClick={() => roomCoverInputRef.current?.click()} disabled={isUploadingRoomCover} className="w-full h-20 rounded-xl overflow-hidden border border-[#A855F7]/35 bg-[#0C061A] flex items-center gap-3 text-left">
                  <img src={safeImageSrc(newRoomCover || currentUser.avatar, DEFAULT_AVATAR_URL)} alt="Selected room cover" className="w-28 h-20 object-cover" />
                  <span className="min-w-0"><span className="block text-xs font-bold text-white">{isUploadingRoomCover ? 'Uploading cover…' : newRoomCover ? 'Cover selected' : 'Use a room cover'}</span><span className="block text-[10px] text-zinc-400 mt-1">{newRoomCover ? 'Tap to change image' : 'Optional • Defaults to your profile photo'}</span></span>
                </button>
              </div>

              {/* Room Background behind Seats (14 PNG Themes + Custom Gallery Upload) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs text-zinc-300 font-bold">Room Background (Behind Seats)</label>
                  <span className="text-[10px] text-[#C084FC]">
                    {customPartyBg ? 'Custom Gallery' : `${PARTY_BACKGROUND_CATALOG.length} PNGs + Gallery`}
                  </span>
                </div>
                <input
                  ref={createCustomBgInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleSelectCustomPartyBg}
                  className="hidden"
                />
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
                  {/* Custom Gallery Upload Tile */}
                  <button
                    type="button"
                    disabled={isUploadingCustomBg}
                    onClick={() => createCustomBgInputRef.current?.click()}
                    className={`relative w-16 h-24 rounded-xl overflow-hidden shrink-0 border flex flex-col items-center justify-center gap-1 text-center transition-all cursor-pointer ${
                      customPartyBg
                        ? 'border-[#EC4899] ring-2 ring-[#EC4899]/50 bg-[#1A1035]'
                        : 'border-dashed border-[#A855F7]/60 bg-[#140B29] hover:border-[#EC4899]'
                    }`}
                  >
                    {customPartyBg ? (
                      <>
                        <img
                          src={customPartyBg}
                          alt="Custom gallery background"
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                        <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#EC4899] flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 text-white" />
                        </div>
                        <span className="relative mt-auto pb-1 px-1 text-[9px] font-bold text-white truncate w-full">
                          {isUploadingCustomBg ? 'Saving…' : 'Gallery'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 text-[#EC4899]" />
                        <span className="text-[9px] font-bold text-zinc-200 leading-tight px-1">
                          {isUploadingCustomBg ? 'Saving…' : 'Gallery Upload'}
                        </span>
                      </>
                    )}
                  </button>

                  {PARTY_BACKGROUND_CATALOG.map((bg) => {
                    const isSelected = !customPartyBg && roomBackground === bg.id;
                    return (
                      <button
                        key={bg.id}
                        type="button"
                        onClick={() => {
                          customBgUploadSeqRef.current += 1;
                          pendingCustomBgUploadRef.current = null;
                          setIsUploadingCustomBg(false);
                          setRoomBackground(bg.id);
                          setCustomPartyBg(null);
                          try {
                            window.localStorage.setItem('alphamate_party_bg_theme', bg.id);
                            window.localStorage.removeItem('alphamate_custom_party_bg');
                          } catch {}
                        }}
                        className={`relative w-16 h-24 rounded-xl overflow-hidden shrink-0 border transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#EC4899] ring-2 ring-[#EC4899]/50'
                            : 'border-white/10 hover:border-white/30'
                        }`}
                      >
                        <img
                          src={bg.imageUrl}
                          alt={bg.name}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                        {isSelected && (
                          <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] flex items-center justify-center">
                            <Check className="w-2.5 h-2.5 text-white" />
                          </div>
                        )}
                        <span className="absolute inset-x-0 bottom-0 p-1 text-[8.5px] font-bold text-white truncate">
                          {bg.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Room Category */}
              <div>
                <label className="text-xs text-zinc-300 font-bold block mb-1.5">Category</label>
                <div className="grid grid-cols-5 gap-1.5">
                  {(['Music', 'Chat', 'Singing', 'Gaming', 'Dating'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCreateCategory(cat)}
                      className={`py-1.5 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${
                        createCategory === cat
                          ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md'
                          : 'bg-[#0E071F] text-zinc-400 border border-white/5 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Room Capacity Tier Options (4, 8, 12, 16 Normal Seats + Host + VIP 1) */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs text-zinc-300 font-bold">Select Room Size & Capacity</label>
                  <span className="text-[10px] text-[#C084FC]">4 Capacity Levels</span>
                </div>

                <div className="space-y-2.5">
                  {PARTY_TIER_SETTINGS.map((tier) => {
                    const isUnlocked = currentUser.level >= tier.requiredLevel;
                    const isSelected = createRoomLevel === tier.level;

                    return (
                      <div
                        key={tier.level}
                        onClick={() => {
                          if (!isUnlocked) {
                            showToast(
                              `🔒 ${tier.name} requires Level ${tier.requiredLevel}! Your current level is Lv.${currentUser.level}.`
                            );
                            return;
                          }
                          setCreateRoomLevel(tier.level);
                        }}
                        className={`relative p-3 rounded-2xl border transition-all cursor-pointer ${
                          isSelected && isUnlocked
                            ? 'bg-gradient-to-r from-[#2A124D] to-[#1E0E38] border-[#EC4899] shadow-lg shadow-[#EC4899]/20 ring-1 ring-[#EC4899]'
                            : isUnlocked
                            ? 'bg-[#0F0721] border-white/10 hover:border-white/30'
                            : 'bg-black/40 border-white/5 opacity-65 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          {/* Left: Icon & Title */}
                          <div className="flex items-center gap-2.5">
                            <span className="text-xl sm:text-2xl">{tier.icon}</span>
                            <div>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <h4 className="text-xs sm:text-sm font-black text-white">
                                  {tier.name}
                                </h4>
                                {tier.subLabel && (
                                  <span className="text-[10px] text-zinc-400 font-medium">
                                    ({tier.subLabel})
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-zinc-400 mt-0.5">
                                {tier.tagline}
                              </p>
                            </div>
                          </div>

                          {/* Right: Status Badge & Radio */}
                          <div className="flex flex-col items-end gap-1 shrink-0 ml-2">
                            {isUnlocked ? (
                              <span
                                className={`px-2 py-0.5 rounded-full text-[9px] font-black ${
                                  tier.level === 1
                                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                    : 'bg-[#7928CA]/30 text-[#C084FC] border border-[#A855F7]/30'
                                }`}
                              >
                                {tier.level === 1 ? 'FREE (Lv. 0)' : `UNLOCKED (Lv.${tier.requiredLevel}+)`}
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 text-[9px] font-bold border border-zinc-700 flex items-center gap-1">
                                <Lock className="w-2.5 h-2.5 text-amber-400" />
                                <span>Req Lv.{tier.requiredLevel}</span>
                              </span>
                            )}

                            {/* Selection Radio / Lock Icon */}
                            <div className="mt-0.5">
                              {isUnlocked ? (
                                <div
                                  className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                                    isSelected
                                      ? 'border-[#EC4899] bg-[#EC4899]'
                                      : 'border-zinc-500 bg-transparent'
                                  }`}
                                >
                                  {isSelected && <Check className="w-2.5 h-2.5 text-white" />}
                                </div>
                              ) : (
                                <span className="text-[9.5px] text-amber-300/80 font-semibold">
                                  Lv.{currentUser.level}/{tier.requiredLevel}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Lock Explanation bar if locked */}
                        {!isUnlocked && (
                          <div className="mt-2 pt-1.5 border-t border-white/5 flex items-center justify-between text-[9.5px] text-zinc-400">
                            <span className="flex items-center gap-1 text-amber-300/90 font-medium">
                              <Lock className="w-2.5 h-2.5" />
                              <span>Locked for your current level</span>
                            </span>
                            <span>Need +{tier.requiredLevel - currentUser.level} Levels to Unlock</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Auth Warning if not signed in to Firebase */}
              {!(firebaseUser || auth.currentUser) && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/35 space-y-2">
                  <p className="text-[11px] text-amber-200 font-semibold leading-snug">
                    {createRoomError || 'Sign in with Google or Email first to host a live Party Room.'}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isSigningInToHost}
                      onClick={async () => {
                        setIsSigningInToHost(true);
                        setCreateRoomError(null);
                        const res = await loginWithFirebaseGoogle({ skipRedirect: true });
                        setIsSigningInToHost(false);
                        if (!res.success) {
                          setCreateRoomError(
                            res.error || 'Google sign-in did not complete. Please allow popups or sign in with Email.'
                          );
                        } else {
                          showToast('Signed in! Tap Launch Room to go live.');
                        }
                      }}
                      className="flex-1 h-8 rounded-lg bg-white text-zinc-900 text-[11px] font-bold hover:bg-zinc-100 disabled:opacity-60 cursor-pointer"
                    >
                      {isSigningInToHost ? 'Signing in...' : 'Continue with Google'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowCreateModal(false);
                        setCreateRoomError(null);
                        setCurrentScreen('signin');
                      }}
                      className="h-8 px-3 rounded-lg bg-purple-600/30 border border-purple-400/40 text-purple-100 text-[11px] font-bold hover:bg-purple-600/50 cursor-pointer"
                    >
                      Email Sign In
                    </button>
                  </div>
                </div>
              )}

              {createRoomError && (firebaseUser || auth.currentUser) && (
                <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-[11px] font-semibold">
                  {createRoomError}
                </div>
              )}

              {/* Modal Buttons */}
              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setCreateRoomError(null);
                    setShowCreateModal(false);
                  }}
                  className="flex-1 h-11 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-semibold cursor-pointer hover:bg-zinc-700 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isLaunchingRoom}
                  onClick={async () => {
                    const fbUser = auth.currentUser;
                    if (!fbUser) {
                      const msg = 'Please sign in first to host a Party Room.';
                      setCreateRoomError(msg);
                      showToast(msg);
                      return;
                    }
                    if (isUploadingRoomCover) {
                      showToast('Please wait for the room cover upload to finish.');
                      return;
                    }

                    const selectedTier =
                      PARTY_TIER_SETTINGS.find((t) => t.level === createRoomLevel) || PARTY_TIER_SETTINGS[0];
                    if (currentUser.level < selectedTier.requiredLevel) {
                      showToast(`🔒 ${selectedTier.name} is locked! Launching with 1 Host + 4 Seats.`);
                      setCreateRoomLevel(1);
                    }

                    const finalLevel = currentUser.level >= selectedTier.requiredLevel ? createRoomLevel : 1;
                    const finalTier = PARTY_TIER_SETTINGS.find((t) => t.level === finalLevel)!;

                    const initialSeats: PartySeat[] = [
                      ...Array.from({ length: finalTier.guestCount }, (_, i) => ({
                        seatIndex: i,
                        user: null,
                        isMuted: false,
                        isHostMuted: false,
                        isLocked: false,
                        isSpeaking: false,
                        receivedCoins: 0,
                      })),
                      {
                        seatIndex: VIP_GUEST_SEAT_INDEX,
                        user: null,
                        isMuted: false,
                        isHostMuted: false,
                        isLocked: true,
                        isVipGuest: true,
                        isSpeaking: false,
                        receivedCoins: 0,
                      },
                    ];

                    if (createIsPrivate && createRoomPassword.trim().length < 4) {
                      const msg = 'Private Room password must be at least 4 characters.';
                      setCreateRoomError(msg);
                      showToast(msg);
                      return;
                    }

                    const normalizedHost = { ...currentUser, id: fbUser.uid };
                    const canonicalRoomId = getCanonicalPartyRoomId(fbUser.uid);

                    setIsLaunchingRoom(true);
                    setCreateRoomError(null);
                    try {
                      let finalIsPrivate = false;
                      let finalPasswordVersion = 0;

                      if (createIsPrivate) {
                        const privacyRes = await configurePartyRoomPrivacy({
                          roomId: canonicalRoomId,
                          isPrivate: true,
                          password: createRoomPassword.trim(),
                        });
                        if (!privacyRes.success) {
                          const errMsg = privacyRes.error || 'Could not configure Private Room password.';
                          setCreateRoomError(errMsg);
                          showToast(errMsg);
                          return;
                        }
                        finalIsPrivate = true;
                        finalPasswordVersion = privacyRes.passwordVersion;
                        setHostLastSavedRoomPassword(createRoomPassword.trim());
                      } else {
                        configurePartyRoomPrivacy({ roomId: canonicalRoomId, isPrivate: false }).catch(() => {});
                        setHostLastSavedRoomPassword('');
                      }

                      // Wait for any in-flight gallery background upload so custom backgrounds at launch
                      // ALWAYS get their permanent cloud URL and NEVER get silently stripped to ''!
                      let resolvedCustomBgForLaunch =
                        customPartyBg &&
                        (customPartyBg.startsWith('https://') ||
                          customPartyBg.startsWith('/uploads/party-backgrounds/'))
                          ? resolvePartyMediaUrl(customPartyBg)
                          : '';
                      if (pendingCustomBgUploadRef.current) {
                        showToast('Uploading custom background…');
                        const awaitedUrl = await pendingCustomBgUploadRef.current.catch(() => null);
                        if (
                          awaitedUrl &&
                          (awaitedUrl.startsWith('https://') ||
                            awaitedUrl.startsWith('/uploads/party-backgrounds/'))
                        ) {
                          resolvedCustomBgForLaunch = resolvePartyMediaUrl(awaitedUrl);
                        }
                      }

                      const selectedBgTheme = isValidPartyBackgroundTheme(roomBackground)
                        ? roomBackground
                        : DEFAULT_PARTY_BACKGROUND_THEME;

                      const newParty: PartyRoom = {
                        id: canonicalRoomId,
                        title: newRoomTitle || `${normalizedHost.displayName}'s Lounge 💜`,
                        host: normalizedHost,
                        announcement: `Welcome to our ${finalTier.name} Audio Lounge! Tap an open seat to talk.`,
                        category: createCategory,
                        activeViewers: 1,
                        isHostPresent: true,
                        backgroundTheme: selectedBgTheme,
                        customBackgroundUrl: resolvedCustomBgForLaunch,
                        backgroundUpdatedAtMs: Date.now(),
                        seatTheme: isValidPartySeatTheme(seatTheme) ? seatTheme : 'diamond_ice_blue',
                        isMusicPlaying: false,
                        musicTrackIndex: 0,
                        level: finalLevel,
                        isActive: true,
                        isPrivate: finalIsPrivate,
                        passwordVersion: finalPasswordVersion,
                        totalGiftCoins: 0,
                        coverImageUrl: newRoomCover || normalizedHost.avatar,
                        seats: initialSeats,
                      };

                      const res = await createPartyRoom(newParty);
                      if (res.success) {
                        saveHostPartySettingsToFirestore(fbUser.uid, {
                          backgroundTheme: selectedBgTheme,
                          customBackgroundUrl: resolvedCustomBgForLaunch,
                        }).catch(() => {});
                      }
                      if (!res.success) {
                        const errMsg = res.error || 'Could not launch Party Room.';
                        setCreateRoomError(errMsg);
                        showToast(errMsg);
                        return;
                      }

                      setShowCreateModal(false);
                      setCreateIsPrivate(false);
                      setCreateRoomPassword('');
                      if (res.alreadyExists) {
                        showToast('آپ کا پارٹی روم پہلے سے چل رہا ہے! آپ کو اسی روم میں لے جایا جا رہا ہے 🎙️');
                      } else {
                        showToast(
                          finalIsPrivate
                            ? `🔒 Private ${finalTier.name} Created Successfully!`
                            : `🎉 ${finalTier.name} Created Successfully! 🚀`
                        );
                      }
                    } catch (launchErr: any) {
                      const errMsg = launchErr?.message || 'Could not launch Party Room. Please try again.';
                      setCreateRoomError(errMsg);
                      showToast(errMsg);
                    } finally {
                      setIsLaunchingRoom(false);
                    }
                  }}
                  className="flex-1 h-11 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold shadow-lg shadow-[#7928CA]/30 hover:brightness-110 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-60"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>{isLaunchingRoom ? 'Launching...' : 'Launch Room'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Party Leaderboard Modal (Discovery Hub) */}
      <PartyLeaderboardModal
        isOpen={showLeaderboardModal}
        onClose={() => setShowLeaderboardModal(false)}
        currentUser={currentUser}
        sessionGivers={partyGivers}
        topOverall={topOverallRankings}
        dailyTopGivers={dailyTopGivers}
        topHosts={topPartyHosts}
        activeRoomTitle="Global Voice Parties"
        onSelectUser={(targetUser) => {
          setShowLeaderboardModal(false);
          setSelectedUserForActionSheet(targetUser);
          setShowUserActionSheet(true);
        }}
        onOpenGiftDrawer={() => {
          setShowLeaderboardModal(false);
          if (filteredRooms[0]) {
            handleAttemptJoinPartyRoom(filteredRooms[0]);
            setShowGiftDrawer(true);
          }
        }}
      />

      {/* Private Party Room Password Prompt Modal (Discovery Hub) */}
      {pendingPrivateRoom && (
        <PartyPrivatePasswordModal
          room={pendingPrivateRoom}
          onVerified={(verifiedRoom) => {
            setPendingPrivateRoom(null);
            openPartyRoom(verifiedRoom);
          }}
          onClose={() => setPendingPrivateRoom(null)}
        />
      )}
    </div>
  );
};
