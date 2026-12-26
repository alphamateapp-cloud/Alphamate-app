export type ScreenType =
  | 'splash'
  | 'welcome'
  | 'register'
  | 'signin'
  | 'forgot_password'
  | 'home'
  | 'party'
  | 'moments'
  | 'upload'
  | 'chat'
  | 'profile'
  | 'live_stream'
  | 'pk_battle'
  | 'party_room'
  | 'chat_conversation'
  | 'wallet'
  | 'levels'
  | 'notifications'
  | 'search'
  | 'settings'
  | 'store'
  | 'admin_dashboard'
  | 'super_admin'
  | 'agency_management'
  | 'privacy_policy'
  | 'terms_conditions'
  | 'delete_account'
  | 'account_recovery'
  | 'kyc_verification'
  | 'withdrawal';

export type MainTabType = 'home' | 'party' | 'moments' | 'store' | 'chat' | 'me';

export interface User {
  id: string;
  uniqueId: string; // e.g. "AM_884920"
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  email?: string;
  dob?: string;
  password?: string;
  authProvider?: 'google' | 'email' | 'apple';
  lastNameChangeDate?: string;
  lastUsernameChangeDate?: string;
  followersCount: number;
  followingCount: number;
  likesCount: number;
  level: number;
  xp: number;
  totalCoinsSpent?: number;
  nextLevelXp: number;
  vipTier: number; // 0 = None, 1 to 12 = VIP 1 to VIP 12
  vipFrame?: string;
  entranceAnimation?: string;
  chatBubble?: string;
  coins: number;
  diamonds: number;
  /** Official Blue Tick (Respect Badge granted exclusively by Admin to Hosts & Gifters) */
  isVerified: boolean;
  /** Automatic Green Tick (granted automatically upon account/email verification) */
  isAccountVerified?: boolean;
  greenTick?: boolean;
  emailVerified?: boolean;
  profileCompleted?: boolean;
  hasPassword?: boolean;
  emailOtpVerified?: boolean;
  emailOtpVerifiedAt?: string;
  familyCrew?: string;
  isHost?: boolean;
  coverImage?: string;
  friendsCount?: number;
  visitorsCount?: number;
  gender?: 'male' | 'female' | 'other';
  age?: number;
  country?: string;
  countryFlag?: string;
  agencyId?: string;
  agencyName?: string;
  agencyCode?: string;
  agencyTag?: string;
  hostAgencyStatus?: string;
  agencyOwnerId?: string;
  agencyOwnerName?: string;
  agencyJoinedAt?: string;
  isAgencyHost?: boolean;
  heldDiamonds?: number;
  activeFrame?: string;
  activeHonorTitle?: string;
  accountStatus?:
    | 'active'
    | 'blocked'
    | 'banned'
    | 'suspended'
    | 'deactivated'
    | 'pending_deletion'
    | 'permanently_deleted';
  deactivatedAt?: string | null;
  deletionRequestedAt?: string | null;
  scheduledPermanentDeletionAt?: string | null;
  deletionOtpVerifiedAt?: string | null;
  deletionReason?: string | null;
  reactivatedAt?: string | null;
  pushNotificationToken?: string;
  pushPlatform?: 'android' | 'ios' | 'web';
  notificationPreferences?: NotificationPreferences;
  equippedBadgeIds?: UserBadgeId[];
  // Admin Moderation & Verification fields (read-only on user side; managed by Admin Panel)
  isBlocked?: boolean;
  blocked?: boolean;
  isBanned?: boolean;
  banned?: boolean;
  blockReason?: string | null;
  blockedAt?: any;
  blockedBy?: string | null;
  isSuspended?: boolean;
  suspended?: boolean;
  suspensionReason?: string | null;
  suspensionDuration?: string | number | null;
  suspendedAt?: any;
  suspendedUntil?: any;
  suspensionExpiresAt?: any;
  isPermanentSuspension?: boolean;
  liveDisabled?: boolean;
  liveSuspended?: boolean;
  liveRestricted?: boolean;
  liveAccess?: string;
  canGoLive?: boolean;
  liveRestrictionReason?: string | null;
  liveSuspendedUntil?: any;
  partyDisabled?: boolean;
  partySuspended?: boolean;
  partyRestricted?: boolean;
  partyAccess?: string;
  canJoinParty?: boolean;
  canCreateParty?: boolean;
  partyRestrictionReason?: string | null;
  partySuspendedUntil?: any;
  blueTick?: boolean;
  hasBlueTick?: boolean;
  verificationStatus?: string;
  verificationUpdatedAt?: any;
  verificationReason?: string | null;
  moderation?: Record<string, any> | null;
  restrictions?: Record<string, any> | null;
  latestWarning?: Record<string, any> | null;
  warnings?: Array<Record<string, any>>;
  lastAdminAction?: Record<string, any> | null;
  // Official KYC Verification & Withdrawal fields (server/Super-Admin controlled)
  kycStatus?: KycStatus;
  kycVerified?: boolean;
  kycBadgeActive?: boolean;
  kycRequestId?: string | null;
  kycSubmittedAt?: string | null;
  kycApprovedAt?: string | null;
  kycApprovedBy?: string | null;
  kycRejectionReason?: string | null;
  totalWithdrawnDiamonds?: number;
  totalWithdrawnPkr?: number;
  savedPaymentMethods?: SavedPaymentMethod[];
  blockedUserIds?: string[];
  privacySettings?: UserPrivacySettings;
  streamQualityPreference?: 'auto' | 'low' | 'medium' | 'high';
  appLanguage?: string;
}

export type AdminActionKind =
  | 'account_blocked'
  | 'account_unblocked'
  | 'account_suspended'
  | 'account_restored'
  | 'live_suspended'
  | 'live_restored'
  | 'party_restricted'
  | 'party_restored'
  | 'admin_warning'
  | 'verification_granted'
  | 'verification_removed'
  | 'verification_updated'
  | 'admin_action';

export type AdminRestrictionScope = 'account' | 'live' | 'party' | 'warning' | 'verification' | 'general';

export interface AdminRestrictionDetail {
  isActive: boolean;
  hasExpired?: boolean;
  scope: AdminRestrictionScope;
  actionKind: AdminActionKind;
  title: string;
  actionTaken: string;
  reason: string;
  adminName: string;
  adminLabel: string;
  adminEmail?: string;
  adminMessage?: string;
  duration?: string;
  startedAtMs?: number | null;
  expiresAtMs?: number | null;
  isPermanent: boolean;
  currentStatus: string;
  actionId?: string;
}

export interface AdminWarningRecord {
  id: string;
  title: string;
  message: string;
  reason: string;
  adminName: string;
  adminLabel: string;
  adminEmail?: string;
  createdAtMs: number;
  isRead?: boolean;
}

export interface AdminModerationState {
  isAccountBlocked: boolean;
  isAccountSuspended: boolean;
  isLiveRestricted: boolean;
  isPartyRestricted: boolean;
  accountBlock: AdminRestrictionDetail | null;
  accountSuspension: AdminRestrictionDetail | null;
  liveRestriction: AdminRestrictionDetail | null;
  partyRestriction: AdminRestrictionDetail | null;
  latestWarning: AdminWarningRecord | null;
  isVerified: boolean;
  verificationStatus: string;
  verificationReason?: string;
  verificationAdminName?: string;
  verificationUpdatedAtMs?: number | null;
  nextExpiryMs: number | null;
  currentAccountStatusLabel: string;
}

export interface SavedDeviceAccount {
  uid: string;
  uniqueId: string;
  email: string;
  displayName: string;
  username: string;
  avatar: string;
  level: number;
  vipTier: number;
  authProvider: 'google' | 'email' | 'apple';
  profileCompleted?: boolean;
  hasPassword?: boolean;
  lastActiveAt: string;
  lastActiveAtMs: number;
  firebaseUserBlob?: Record<string, any> | null;
  switchSessionId?: string;
  switchTicket?: string;
  switchToken?: string;
}

export interface AccountDeletionRequest {
  id: string;
  uid: string;
  uniqueId?: string;
  username?: string;
  displayName: string;
  email: string;
  avatar?: string;
  type: 'deactivation' | 'permanent_delete';
  status: 'deactivated' | 'pending_official_deletion' | 'recovered' | 'permanently_deleted';
  otpVerified: boolean;
  otpVerifiedAt?: string | null;
  requestedAt: string;
  scheduledPermanentDeletionAt?: string | null;
  reason?: string;
  recoveredAt?: string | null;
  permanentlyDeletedAt?: string | null;
  processedBy?: string | null;
  updatedAt: string;
}

export interface SfuPublishedTrack {
  trackName: string;
  mid?: string;
  kind: 'audio' | 'video';
}

export interface LiveStream {
  id: string;
  title: string;
  host: User;
  viewerCount: number;
  thumbnail: string;
  category: 'Live' | 'Gaming' | 'Music' | 'Chat' | 'Dancing' | 'PK Battle';
  tag: string;
  isPK: boolean;
  durationMinutes: number;
  isActive?: boolean;
  isHostPresent?: boolean;
  hostLeftAtMs?: number | null;
  autoCloseAtMs?: number | null;
  sfuSessionId?: string;
  rtcEngine?: RtcEngineId;
  agoraChannelName?: string;
  publishedTracks?: SfuPublishedTrack[];
  isVideoOn?: boolean;
  isMicOn?: boolean;
  lastHeartbeat?: any;
  lastHeartbeatMs?: number;
  lastSeenAtMs?: number;
  lastSeenAt?: any;
  _serverHeartbeatMs?: number | null;
  broadcastSessionId?: string;
  broadcastStartedAtMs?: number;
  heartCountBaseline?: number;
  hostGiftCoinsReceived?: number;
  createdAt?: string;
  updatedAt?: string;
  videoUrl?: string;
  pkOpponent?: User;
  /** Real-time streaming mode for discovery cards ('solo' | '1v1' | 'pk') */
  liveMode?: 'solo' | '1v1' | 'pk';
  /** Second host connected in 1 VS 1 or PK session */
  coHost?: User | null;
  /** True when two hosts are connected together (1 VS 1 or PK) */
  isCoHostConnected?: boolean;
  /** True ONLY when an active PK match timer/battle has officially started */
  isPkMatchActive?: boolean;
  /** Real-time PK lifecycle state */
  pkStatus?: 'idle' | 'waiting' | 'connected' | 'active' | 'ended';
  pkLeftScore?: number;
  pkRightScore?: number;
  coHostStreamId?: string | null;
  coHostSessionId?: string | null;
  coHostRole?: 'hostA' | 'hostB' | null;
  pkMatchId?: string | null;
  pkStartedAtMs?: number | null;
  pkEndsAtMs?: number | null;
  pkHostAId?: string | null;
  pkHostBId?: string | null;
  pkHostAStreamId?: string | null;
  pkHostBStreamId?: string | null;
  liveGuest?: User | null;
  moderatorIds?: string[];
  kickedUserIds?: string[];
  blockedUserIds?: string[];
  viewers?: User[];
  totalGiftCoins?: number;
  coverImageUrl?: string;
  country?: string;
  countryFlag?: string;
  /** Synchronized Live Stream background music state */
  isMusicPlaying?: boolean;
  musicTrack?: PartyMusicTrack | null;
  musicStartedAtMs?: number;
  musicPositionSec?: number;
  musicQueue?: PartyMusicTrack[];
  musicLoop?: boolean;
  musicUpdatedBy?: string;
  nowPlaying?: string;
}

export interface PartySeat {
  seatIndex: number;
  user: User | null;
  isMuted: boolean;
  isHostMuted?: boolean;
  isLocked?: boolean;
  isSpeaking: boolean;
  isHost?: boolean;
  isCoHost?: boolean;
  isVipGuest?: boolean;
  receivedCoins?: number;
}

export type PartyMusicSource = 'audius' | 'deezer' | 'itunes' | 'jamendo' | 'local';

export interface PartyMusicTrack {
  id: string;
  sourceTrackId?: string;
  title: string;
  artist: string;
  album?: string;
  artworkUrl?: string;
  /** Playable stream duration in seconds (full length for Audius/Jamendo, ~30s for Deezer/iTunes preview). */
  durationSec: number;
  fullDurationSec?: number;
  /** Backend proxy stream URL (e.g. /api/music/audius/:id) for CORS-clean synced playback & visualizer. */
  streamUrl: string;
  /** Direct HTTPS fallback stream URL if backend proxy is unavailable. */
  directStreamUrl?: string;
  source: PartyMusicSource;
  isFullTrack: boolean;
  requestedBy?: string;
}

export interface PartyMusicRequest {
  id: string;
  track: PartyMusicTrack;
  requesterId: string;
  requesterName: string;
  requestedAtMs: number;
}

export interface PartyRoom {
  id: string;
  sessionId?: string;
  title: string;
  host: User;
  announcement: string;
  category: 'Chat' | 'Music' | 'Singing' | 'Gaming' | 'Dating';
  activeViewers: number;
  seats: PartySeat[];
  backgroundTheme: string;
  customBackgroundUrl?: string;
  backgroundUpdatedAtMs?: number;
  seatTheme?: 'royal_gold_diya' | 'royal_purple_lotus' | 'diamond_ice_blue';
  nowPlaying?: string;
  isMusicPlaying?: boolean;
  musicTrackIndex?: number;
  musicTrack?: PartyMusicTrack | null;
  musicStartedAtMs?: number;
  musicPositionSec?: number;
  musicQueue?: PartyMusicTrack[];
  musicLoop?: boolean;
  musicUpdatedBy?: string;
  level?: 1 | 2 | 3 | 4;
  isActive?: boolean;
  isHostPresent?: boolean;
  ownerAway?: boolean;
  actingHostId?: string | null;
  actingHostName?: string | null;
  hostLeftAtMs?: number | null;
  autoCloseAtMs?: number | null;
  lastHeartbeat?: any;
  lastHeartbeatMs?: number;
  lastSeenAt?: any;
  lastSeenAtMs?: number;
  _serverHeartbeatMs?: number | null;
  createdAt?: string;
  updatedAt?: string;
  totalGiftCoins?: number;
  seatVersion?: number;
  participantGiftCoins?: Record<string, number>;
  coverImageUrl?: string;
  country?: string;
  countryFlag?: string;
  moderatorIds?: string[];
  kickedUserIds?: string[];
  blockedUserIds?: string[];
  viewers?: User[];
  isPrivate?: boolean;
  passwordVersion?: number;
  allSeatsLocked?: boolean;
  rtcEngine?: RtcEngineId;
}

export interface PartyChatReplyTo {
  messageId: string;
  senderId?: string;
  senderName: string;
  text: string;
  type?: 'room' | 'host' | 'gift' | 'system';
}

export interface BroadAdminConfig {
  enabled?: boolean;
  allowPrivateRooms?: boolean;
  allowSeatEmojis?: boolean;
  allowGalleryBackgrounds?: boolean;
  allowMusicPlayer?: boolean;
  announcementBanner?: string;
  updatedAt?: string;
  updatedBy?: string;
}

export interface RoomPKSession {
  id: string;
  opponentRoom: {
    id: string;
    title: string;
    host: User;
    seats: PartySeat[];
    level: 1 | 2;
  };
  durationSeconds: number; // 300 seconds (5 mins)
  leftScore: number;
  rightScore: number;
  isActive: boolean;
  status: 'pending' | 'active' | 'ended';
  winner?: 'left' | 'right' | 'draw';
}

export type GiftAnimationType =
  | 'sparkle'
  | 'heart'
  | 'car'
  | 'rocket'
  | 'crown'
  | 'dragon'
  | 'yacht'
  | 'ring';

export type GiftCssAnimationClass =
  | 'animate-supercar'
  | 'animate-rocket-launch'
  | 'animate-dragon-fly'
  | 'animate-yacht'
  | 'animate-crown-drop'
  | 'animate-ring-levitate'
  | 'animate-shockwave'
  | 'animate-petal'
  | 'animate-float-heart'
  | 'animate-combo-pop'
  | 'animate-gift-shake';

export type GiftRarityTier = 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';

export type AdvancedGiftFormat = 'png' | 'webm' | 'svga' | 'mov' | 'mp4' | 'svg' | 'gif';

export type GiftDisplayMode = 'transparent' | 'semi_transparent' | 'overlay_background';

export type GiftEdgeBlendMode = 'normal' | 'screen' | 'lighten';

export type GiftTransparencyStatus =
  | 'alpha_verified'
  | 'alpha_limited_gif'
  | 'opaque_no_alpha'
  | 'unknown';

export type GiftPlaybackPosition = 'center' | 'top' | 'bottom' | 'fullscreen';

export type AdvancedGiftStatus = 'draft' | 'processing' | 'published' | 'disabled';

export type GiftConversionStatus =
  | 'not_needed'
  | 'pending'
  | 'converting'
  | 'completed'
  | 'failed'
  | 'unsupported';

export interface GiftMediaAnalysis {
  format: AdvancedGiftFormat;
  container?: string;
  codec?: string;
  pixFmt?: string;
  width?: number;
  height?: number;
  fps?: number;
  durationSec?: number;
  fileSizeBytes?: number;
  hasAlpha: boolean;
  hasAudio?: boolean;
  audioCodec?: string | null;
  transparencyStatus: GiftTransparencyStatus;
  recommendedMode: GiftDisplayMode;
  androidWebViewCompatible?: boolean;
  warnings: string[];
  svgFeatures?: {
    hasSmil: boolean;
    hasCssKeyframes: boolean;
    unsupportedFeatures: string[];
  };
}

export type UnifiedGiftKind = 'static' | 'animated';
export type UnifiedGiftFormat = 'static' | 'png' | AdvancedGiftFormat;

export interface UnifiedGiftCatalogSyncStats {
  total: number;
  animatedCount: number;
  staticCount: number;
  publishedCount: number;
  draftOrPausedCount: number;
  legacyCount: number;
  unindexedCount: number;
}

export interface AdvancedGiftConfig {
  id: string;
  schemaVersion?: number;
  giftKind?: UnifiedGiftKind;
  name: string;
  description: string;
  category: string;
  coins: number;
  tier?: GiftRarityTier;
  icon?: string;
  thumbnailUrl?: string;
  previewImageUrl?: string;
  thumbnailAssetId?: string;
  originalFileUrl: string;
  optimizedFileUrl?: string;
  animationUrl: string;
  animationAssetId?: string;
  format: AdvancedGiftFormat;
  animationType?: GiftAnimationType;
  displayMode: GiftDisplayMode;
  transparencyStatus: GiftTransparencyStatus;
  opacity: number; // 0..100
  volume?: number; // 0..100
  durationMs: number;
  loop: boolean;
  playbackSpeed: number; // 0.5..2.0
  position: GiftPlaybackPosition;
  scale: number; // 0.4..1.5
  priority: number; // 1..100
  displayOrder?: number; // 0..10000
  enableParticles?: boolean;
  enableSound?: boolean;
  soundUrl?: string;
  soundAssetId?: string;
  edgeFeather?: boolean;
  blendMode?: GiftEdgeBlendMode;
  /** Real-time green-screen / chroma-key transparent alpha removal for WebM/MP4/MOV videos */
  chromaKeyEnabled?: boolean;
  /** Automatically detect green-screen backgrounds on first decoded frame when enabled */
  chromaKeyAutoDetect?: boolean;
  /** Hex key color to remove (default '#14ed13' studio chroma green) */
  chromaKeyColor?: string;
  /** Chroma distance threshold 0.05..0.65 (default 0.30) */
  chromaKeySimilarity?: number;
  /** Edge alpha feather smoothness 0.01..0.35 (default 0.10) */
  chromaKeySmoothness?: number;
  /** Green/blue edge spill suppression strength 0..1 (default 0.78) */
  chromaKeySpill?: number;
  status: AdvancedGiftStatus;
  isActive?: boolean;
  show?: boolean;
  conversionStatus: GiftConversionStatus;
  conversionMessage?: string;
  analysis?: GiftMediaAnalysis;
  isTestGift?: boolean;
  createdAt: string;
  createdAtMs: number;
  updatedAt: string;
  updatedAtMs?: number;
  createdBy?: string;
  /** Monotonic catalog reset epoch (>= 2 required after v1.5.5 zero-gift reset) */
  catalogResetVersion?: number;
  /** Client-only telemetry: where this record was hydrated from before v2 unification */
  sourceCollection?: 'gifts' | 'advancedGifts' | 'giftCatalog' | 'default';
  /** Client-only flag: true if record lacks v2 unified schema or required index fields */
  needsSchemaSync?: boolean;
}

export type UnifiedGiftConfig = AdvancedGiftConfig;

export interface Gift {
  id: string;
  name: string;
  icon: string;
  coins: number;
  costInCoins?: number;
  animationType: GiftAnimationType;
  animationClassName?: GiftCssAnimationClass;
  secondaryAnimationClassNames?: GiftCssAnimationClass[];
  thumbnailUrl?: string;
  audioAssetPath?: string;
  soundUrl?: string;
  tier?: GiftRarityTier;
  durationMs?: number;
  opacity?: number; // 0..100
  volume?: number; // 0..100
  displayOrder?: number;
  triggersScreenShake?: boolean;
  description: string;
  priority?: number;
  isTestGift?: boolean;
  advancedConfig?: AdvancedGiftConfig;
  /** True when this record originated in Admin Gift Management. */
  adminCatalog?: boolean;
  /** Admin visibility/status flag; false gifts stay hidden from all send-gift galleries. */
  catalogVisible?: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text?: string;
  imageUrl?: string;
  audioDuration?: number;
  gift?: Gift;
  timestamp: string;
  isRead: boolean;
  isMe: boolean;
}

export interface Conversation {
  id: string;
  user: User;
  lastMessage: string;
  lastTimestamp: string;
  unreadCount: number;
  isGroup: boolean;
  groupName?: string;
  groupMembers?: User[];
  inviteStatus?: string;
  requestStatus?: 'connected' | 'new_request' | 'outgoing_pending' | 'incoming_pending' | 'rejected' | 'blocked';
  requestId?: string;
  messages: ChatMessage[];
}

export interface VideoPost {
  id: string;
  user: User;
  videoUrl: string;
  thumbnail: string;
  title: string;
  description: string;
  tags: string[];
  likes: number;
  commentsCount: number;
  sharesCount: number;
  viewsCount?: number;
  isLiked?: boolean;
  isFollowing?: boolean;
  feedCategory?: 'Trending' | 'For You' | 'Following';
  timestamp: string;
  postType?: 'video' | 'photo' | 'text' | 'post';
  savedCount?: number;
  textContent?: string;
  attachedPhotoUrl?: string;
  photoUrls?: string[];
  isTextOnPhoto?: boolean;
  backgroundColor?: string;
  musicTitle?: string;
  musicArtist?: string;
  musicUrl?: string;
  fontStyle?: string;
  videoKey?: string;
  visibility?: 'public' | 'private' | 'friends';
}

export interface WalletTransaction {
  id: string;
  type:
    | 'recharge'
    | 'reward'
    | 'gift_sent'
    | 'gift_received'
    | 'vip_upgrade'
    | 'withdrawal'
    | 'withdrawal_refund'
    | 'agency_transfer'
    | 'diamond_exchange';
  amount: number;
  currency: 'coins' | 'diamonds' | 'PKR' | 'USD';
  walletType?: 'gifting' | 'earnings';
  direction?: 'credit' | 'debit';
  balanceBefore?: number;
  balanceAfter?: number;
  referenceId?: string;
  title: string;
  date: string;
  createdAtMs?: number;
  status: 'completed' | 'pending' | 'approved' | 'processing' | 'paid' | 'rejected' | 'failed' | 'cancelled';
  heldDiamonds?: number;
  pkrAmount?: number;
  accountDetails?: {
    method: string;
    title: string;
    number: string;
    bankName?: string;
  };
}

export type NotificationCategoryKey =
  | 'liveOn'
  | 'partyInvites'
  | 'friendRequests'
  | 'gifts'
  | 'comments'
  | 'messages'
  | 'likes'
  | 'pkBattles'
  | 'walletAndSystem';

export interface NotificationPreferences {
  enabled: boolean;
  categories: Record<NotificationCategoryKey, boolean>;
  updatedAt?: string;
}

export type NotificationEventType =
  | 'live_on'
  | 'live_invite'
  | 'party_invite'
  | 'friend_request'
  | 'follow'
  | 'gift'
  | 'comment'
  | 'message'
  | 'like'
  | 'pk_invite'
  | 'wallet'
  | 'agency'
  | 'system'
  | 'admin_action'
  | 'admin_warning'
  | 'moderation'
  | 'verification'
  | 'account_blocked'
  | 'account_suspended'
  | 'live_restricted'
  | 'party_restricted'
  | 'access_restored';

export interface NotificationItem {
  id: string;
  type: NotificationEventType;
  category?: NotificationCategoryKey;
  title: string;
  message: string;
  user?: User;
  senderId?: string;
  senderName?: string;
  senderAvatar?: string;
  recipientId?: string;
  screen?: string;
  tab?: string;
  roomId?: string;
  streamId?: string;
  reelId?: string;
  chatId?: string;
  timestamp: string;
  createdAtMs?: number;
  isRead: boolean;
  actionUrl?: string;
  // Admin Action & Moderation detail metadata
  isAdminAction?: boolean;
  actionKind?: AdminActionKind;
  actionType?: string;
  actionTitle?: string;
  actionTaken?: string;
  reason?: string;
  adminName?: string;
  adminLabel?: string;
  adminEmail?: string;
  adminMessage?: string;
  duration?: string;
  startedAt?: string;
  startedAtMs?: number | null;
  expiresAt?: string;
  expiresAtMs?: number | null;
  isPermanent?: boolean;
  currentStatus?: string;
  restrictionScope?: AdminRestrictionScope;
  verificationStatus?: string;
  actionDate?: string;
  actionDateMs?: number;
  sourceCollection?: 'notifications' | 'adminActions' | 'warnings' | 'profile_transition';
  dedupKey?: string;
}

export interface GiftTransactionRecord {
  id: string;
  senderId: string;
  senderName: string;
  recipientId: string;
  recipientName: string;
  giftId: string;
  giftName: string;
  giftIcon: string;
  quantity: number;
  totalCoins: number;
  hostDiamonds: number; // 60% host share
  appShareCoins: number; // 40% app revenue share
  context: 'live' | 'party' | 'moments' | 'pk' | 'demo';
  roomId?: string;
  streamId?: string;
  reelId?: string;
  status: 'completed';
  createdAt: string;
  createdAtMs: number;
}

export interface StoryItem {
  id: string;
  mediaUrl: string;
  mediaType?: 'image' | 'video';
  caption?: string;
  createdAt: string;
  likes: number;
  isLiked?: boolean;
  viewsCount?: number;
  musicTitle?: string;
  musicArtist?: string;
  musicUrl?: string;
  backgroundColor?: string;
  stickers?: string[];
}

export interface FriendStory {
  id: string;
  user: User;
  isLive?: boolean;
  liveStreamId?: string;
  hasStory: boolean;
  isSeen?: boolean;
  stories: StoryItem[];
}

export interface AgencyOrder {
  id: string;
  orderNo: string;
  buyerId: string;
  buyerUniqueId: string;
  buyerName: string;
  buyerAvatar: string;
  coins: number;
  bonusCoins: number;
  price: string;
  paymentMethod: string;
  receiptUrl: string;
  status: 'pending' | 'delivered' | 'rejected';
  createdAt: string;
  deliveredAt?: string;
  note?: string;
}

export interface AgencyTransaction {
  id: string;
  type: 'direct_send' | 'order_delivery';
  agencyId?: string;
  agencyName?: string;
  agencyCode?: string;
  senderUid?: string;
  recipientId: string;
  recipientUniqueId: string;
  recipientName: string;
  recipientAvatar: string;
  coins: number;
  previousAgencyBalance?: number;
  remainingBalance: number;
  previousRecipientCoins?: number;
  nextRecipientCoins?: number;
  timestamp: string;
  createdAtMs?: number;
  referenceId?: string;
}

export interface CoinSellerAgencyProfile {
  agencyId: string;
  agencyName: string;
  agencyCode: string;
  logo?: string;
  badge: string;
  ownerUserId: string;
  ownerName?: string;
  ownerUniqueId?: string;
  ownerAvatar?: string;
  agencyBalance: number;
  pin: string;
  isPinSet: boolean;
  whatsappNumber: string;
  whatsappDisplay: string;
  hasValidWhatsApp?: boolean;
  isOfficial: boolean;
  slogan: string;
  status?: 'active' | 'suspended' | 'hold' | 'inactive';
  paymentMethods?: string[];
  rates?: Array<{ amount: number; bonus: number; price: string }>;
}

export interface HostAgencyProfile {
  agencyId: string;
  agencyName: string;
  agencyCode: string;
  agencyTag: string; // e.g. "ROYAL"
  logo?: string;
  tagColor?: string;
  badge: string;
  ownerUserId: string;
  ownerName?: string;
  ownerUniqueId?: string;
  ownerAvatar?: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  hasValidWhatsApp?: boolean;
  defaultCommissionRate: number; // percentage, e.g. 15
  minWeeklyHours: number;
  slogan: string;
  isOfficial: boolean;
  activeHostsCount?: number;
  totalHosts?: number;
  status?: 'active' | 'suspended' | 'hold' | 'inactive';
}

export interface HostMember {
  id: string;
  userId: string;
  uniqueId: string;
  displayName: string;
  username: string;
  avatar: string;
  level: number;
  agencyId: string;
  agencyName: string;
  agencyTag: string;
  weeklyTargetDiamonds: number;
  currentProgressDiamonds: number;
  targetStatus: 'achieved' | 'pending' | 'expired';
  weeklyHoursStreamed: number;
  weeklyTargetHours: number;
  weeklyEarnings: number;
  commissionRate: number;
  isLive: boolean;
  joinedDate: string;
  resignationRequested?: boolean;
  resignationReason?: string;
}

export interface HostJoinRequest {
  id: string;
  applicantUid?: string;
  userId: string;
  userDocId?: string;
  uniqueId: string;
  displayName: string;
  username: string;
  avatar: string;
  level: number;
  agencyId: string;
  agencyName?: string;
  agencyCode?: string;
  agencyTag?: string;
  agencyOwnerId?: string;
  agencyType?: string;
  whatsapp: string;
  experience: string;
  expectedHours: number;
  appliedDate: string;
  createdAt?: string;
  createdAtMs?: number;
  reviewedAt?: string;
  reviewedBy?: string;
  rejectionReason?: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface AgencyApplication {
  id: string;
  type: 'coin_seller' | 'host_agency';
  applicantUserId: string;
  applicantName: string;
  applicantUniqueId: string;
  agencyName: string;
  agencyTag?: string;
  whatsapp: string;
  phoneNumber: string;
  idCardNumber?: string;
  experience: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  createdAtMs?: number;
  reviewedAt?: string;
  reviewedBy?: string;
}

export type LeaderboardScope = 'hourly' | 'daily' | 'weekly' | 'global';
export type LeaderboardRole = 'hosts' | 'gifters';
export type LeaderboardMetric = 'overall' | 'gifts' | 'time';
export type LeaderboardMonthView = 'current' | 'previous';

export interface LeaderboardEntry {
  uid: string;
  uniqueId: string;
  displayName: string;
  username: string;
  avatar: string;
  countryFlag?: string;
  level: number;
  vipTier: number;
  monthKey: string; // e.g. "2026-11"
  weekKey: string; // e.g. "2026-W46"
  dayKey?: string; // e.g. "2026-11-28"
  hourKey?: string; // e.g. "2026-11-28-H14"
  receivedGiftCoins: number;
  receivedDiamonds: number;
  giftsCount: number;
  timeSpentMinutes: number;
  score: number;
  weeklyGiftCoins: number;
  weeklyDiamonds: number;
  weeklyGiftsCount: number;
  weeklyTimeSpentMinutes: number;
  weeklyScore: number;
  dailyGiftCoins?: number;
  dailyDiamonds?: number;
  dailyGiftsCount?: number;
  hourlyGiftCoins?: number;
  hourlyDiamonds?: number;
  hourlyGiftsCount?: number;
  sentGiftCoins?: number;
  sentGiftsCount?: number;
  weeklySentGiftCoins?: number;
  weeklySentGiftsCount?: number;
  dailySentGiftCoins?: number;
  dailySentGiftsCount?: number;
  hourlySentGiftCoins?: number;
  hourlySentGiftsCount?: number;
  isLive?: boolean;
  isRealUser?: boolean;
  equippedBadgeIds?: UserBadgeId[];
  updatedAt: string;
  updatedAtMs: number;
}

export type UserBadgeId =
  | 'top_contributor'
  | 'gift_king'
  | 'longest_party_attendee'
  | 'diamond_patron'
  | 'live_marathoner'
  | 'streak_champion'
  | 'social_creator'
  | 'royal_vip';

export type UserBadgeTier = 'bronze' | 'silver' | 'gold' | 'mythic';

export interface EarnedBadgeRecord {
  badgeId: UserBadgeId;
  tier: UserBadgeTier;
  unlockedAt: string;
  unlockedAtMs: number;
  metricValue: number;
}

export interface UserHistoricalStats {
  uid: string;
  totalGiftCoinsSent: number;
  totalGiftsSentCount: number;
  totalGiftCoinsReceived: number;
  totalDiamondsEarned: number;
  totalActiveMinutes: number;
  partyRoomMinutes: number;
  liveStreamMinutes: number;
  longestPartySessionMinutes: number;
  bestLeaderboardRank: number | null;
  checkInDaysCount: number;
  maxDailyStreak: number;
  postsCreatedCount: number;
  equippedBadgeIds: UserBadgeId[];
  earnedBadges: Record<string, EarnedBadgeRecord>;
  updatedAt: string;
  updatedAtMs: number;
}

export type RtcEngineId = 'agora' | 'cloudflare_sfu' | 'builtin_webrtc';

export type RtcGlobalMode = 'independent' | 'agora' | 'cloudflare_sfu' | 'builtin_webrtc';

export interface RtcSwitchHistoryEntry {
  id: string;
  timestamp: string;
  switchedBy: string;
  reason: string;
  from: {
    globalMode: RtcGlobalMode;
    partyEngine: RtcEngineId;
    liveEngine: RtcEngineId;
  };
  to: {
    globalMode: RtcGlobalMode;
    partyEngine: RtcEngineId;
    liveEngine: RtcEngineId;
  };
  validated: boolean;
}

export interface RtcEngineConfig {
  globalMode: RtcGlobalMode;
  partyEngine: RtcEngineId;
  liveEngine: RtcEngineId;
  autoFailoverEnabled: boolean;
  backupPartyEngine: RtcEngineId;
  backupLiveEngine: RtcEngineId;
  version: number;
  lastSwitchedAt: string | null;
  lastSwitchedBy: string;
  lastSwitchReason: string;
  switchHistory?: RtcSwitchHistoryEntry[];
}

export interface RtcErrorLogEntry {
  id: string;
  timestamp: string;
  engine: RtcEngineId | 'unknown';
  sessionType: 'party' | 'live';
  code: string;
  message: string;
  roomId?: string;
  userId?: string;
}

export interface RtcEngineAvailabilityItem {
  configured: boolean;
  healthy: boolean;
  status: 'healthy' | 'degraded' | 'unconfigured';
  reason?: string | null;
}

export interface RtcEngineMetricsBucket {
  successes: number;
  failures: number;
  failovers: number;
  avgLatencyMs: number | null;
  avgPacketLossPct: number | null;
  avgJitterMs: number | null;
}

export interface RtcHealthReport {
  checkedAt: string;
  config: RtcEngineConfig;
  engines: {
    agora: RtcEngineAvailabilityItem;
    cloudflare_sfu: RtcEngineAvailabilityItem;
    builtin_webrtc: RtcEngineAvailabilityItem;
    cloudflare_turn: RtcEngineAvailabilityItem;
  };
  liveCounts: {
    connectedUsers: number;
    activePartyRooms: number;
    activeLiveStreams: number;
  };
  telemetry: {
    connectAttempts: number;
    connectSuccesses: number;
    connectFailures: number;
    successRatePct: number;
    reconnectSuccesses: number;
    reconnectFailures: number;
    failoverCount: number;
    audioInterrupts: number;
    avgLatencyMs: number | null;
    avgPacketLossPct: number | null;
    avgJitterMs: number | null;
    byEngine: {
      agora: RtcEngineMetricsBucket;
      cloudflare_sfu: RtcEngineMetricsBucket;
      builtin_webrtc: RtcEngineMetricsBucket;
    };
  };
  switchHistory: RtcSwitchHistoryEntry[];
  errorLogs: RtcErrorLogEntry[];
}

export interface RtcEngineTestResult {
  engine: RtcEngineId;
  ok: boolean;
  configured: boolean;
  latencyMs: number;
  tokenVerified?: boolean;
  channelTested?: string;
  sessionVerified?: boolean;
  signalingVerified?: boolean;
  turnVerified?: boolean;
  code?: string;
  error?: string;
}

export type KycStatus =
  | 'not_verified'
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'resubmission_required';

export type KycDocumentType = 'cnic_front' | 'cnic_back' | 'selfie';

export interface UserKycRecord {
  userId: string;
  requestId: string;
  username?: string;
  uniqueId?: string;
  displayName?: string;
  avatar?: string;
  email?: string;
  fullLegalName: string;
  cnicNumber: string;
  maskedCnic: string;
  dateOfBirth?: string;
  city?: string;
  address?: string;
  phoneNumber?: string;
  frontDocKey: string;
  backDocKey: string;
  selfieDocKey: string;
  status: KycStatus;
  submissionCount: number;
  submittedAt: string;
  submittedAtMs: number;
  targetReviewHours?: number;
  reviewedBy?: string | null;
  reviewedByEmail?: string | null;
  reviewedAt?: string | null;
  reviewedAtMs?: number | null;
  rejectionReason?: string | null;
  adminNotes?: string | null;
  updatedAt: string;
  updatedAtMs: number;
}

export interface KycDocumentRecord {
  id: string;
  userId: string;
  requestId: string;
  docType: KycDocumentType;
  docKey: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  imageDataUrl?: string;
  uploadedAt: string;
  uploadedAtMs: number;
}

export interface KycReviewRecord {
  id: string;
  userId: string;
  requestId: string;
  action: 'submitted' | 'approved' | 'rejected' | 'resubmission_required' | 'revoked';
  previousStatus: KycStatus;
  newStatus: KycStatus;
  reason?: string;
  actorUid: string;
  actorEmail?: string;
  actorRole: 'user' | 'super_admin';
  createdAt: string;
  createdAtMs: number;
}

export type WithdrawalMethod = 'jazzcash' | 'easypaisa' | 'bank_transfer';

export type WithdrawalStatus =
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'processing'
  | 'paid'
  | 'failed'
  | 'cancelled';

export interface SavedPaymentMethod {
  id: string;
  method: WithdrawalMethod;
  label: string;
  accountTitle: string;
  accountNumber: string;
  maskedAccountNumber: string;
  bankName?: string;
  isDefault?: boolean;
  createdAt: string;
}

export interface UserPrivacySettings {
  whoCanMessage: 'everyone' | 'followers' | 'none';
  showOnlineStatus: boolean;
  showProfileVisitors: boolean;
  allowLiveInvites: boolean;
  allowGiftNotifications: boolean;
}

export interface WithdrawalRequestRecord {
  id: string;
  userId: string;
  username?: string;
  uniqueId?: string;
  displayName?: string;
  avatar?: string;
  email?: string;
  kycStatusAtRequest: KycStatus;
  amountDiamonds: number;
  amountPkr: number;
  ratePkrPerDiamond: number;
  paymentMethod: WithdrawalMethod;
  accountTitle: string;
  accountNumber: string;
  maskedAccountNumber: string;
  bankName?: string;
  status: WithdrawalStatus;
  rejectionReason?: string | null;
  failureReason?: string | null;
  paymentReference?: string | null;
  adminNotes?: string | null;
  reviewedBy?: string | null;
  reviewedByEmail?: string | null;
  reviewedAt?: string | null;
  reviewedAtMs?: number | null;
  paidAt?: string | null;
  paidAtMs?: number | null;
  cancelledAt?: string | null;
  cancelledAtMs?: number | null;
  createdAt: string;
  createdAtMs: number;
  updatedAt: string;
  updatedAtMs: number;
}

export interface WithdrawalPaymentRecord {
  id: string;
  requestId: string;
  userId: string;
  username?: string;
  displayName?: string;
  amountDiamonds: number;
  amountPkr: number;
  paymentMethod: WithdrawalMethod;
  accountTitle: string;
  maskedAccountNumber: string;
  bankName?: string;
  paymentReference: string;
  paidByUid: string;
  paidByEmail: string;
  notes?: string;
  paidAt: string;
  paidAtMs: number;
}

export interface WithdrawalAuditLogRecord {
  id: string;
  requestId: string;
  userId: string;
  action: 'submitted' | 'approved' | 'rejected' | 'processing' | 'paid' | 'failed' | 'cancelled';
  previousStatus: string;
  newStatus: WithdrawalStatus;
  amountDiamonds: number;
  amountPkr: number;
  actorUid: string;
  actorEmail?: string;
  actorRole: 'user' | 'super_admin';
  reason?: string;
  paymentReference?: string;
  createdAt: string;
  createdAtMs: number;
}

export interface AdminActivityLogRecord {
  id: string;
  module: 'kyc' | 'withdrawal' | 'settings' | 'moderation';
  action: string;
  targetUid?: string;
  targetRequestId?: string;
  adminUid: string;
  adminEmail: string;
  summary: string;
  reason?: string;
  metadata?: Record<string, any>;
  createdAt: string;
  createdAtMs: number;
}



