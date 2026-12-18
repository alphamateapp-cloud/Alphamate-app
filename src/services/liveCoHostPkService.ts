import { LiveStream, User } from '../types';
import { auth, sendLiveStreamMessage, updateLiveStreamFields } from './firebase';
import { realtimeSocket } from './realtimeSocket';
import { DEFAULT_AVATAR_URL, safeImageSrc } from '../utils/imageHd';

export const LIVE_PK_DURATION_MS = 5 * 60 * 1000; // 5 minutes exact PK timer
export const LIVE_PK_QUALIFY_WINDOW_MS = 2 * 60 * 1000; // First 2 minutes (05:00 -> 03:00) qualify for 2x / 3x
export const LIVE_PK_MULTIPLIER_WINDOW_END_MS = 3 * 60 * 1000; // Entire 3rd minute (03:00 -> 02:00) runs 2x / 3x
export const LIVE_PK_DOUBLE_THRESHOLD_COINS = 300; // 300..499 coins in first 2 min => 2x in 3rd min
export const LIVE_PK_TRIPLE_THRESHOLD_COINS = 500; // 500+ coins in first 2 min => 3x in 3rd min

export type LiveCoHostSignalType =
  | 'cohost_invite'
  | 'cohost_accept'
  | 'cohost_reject'
  | 'cohost_end'
  | 'cohost_partner_mute'
  | 'live_media_state'
  | 'pk_request'
  | 'pk_accept'
  | 'pk_reject'
  | 'pk_score'
  | 'pk_result'
  | 'pk_end'
  | 'guest_invite'
  | 'guest_accept'
  | 'guest_reject'
  | 'guest_end';

export interface PkOpponentGiftNotice {
  id: string;
  side: 'hostA' | 'hostB';
  senderName: string;
  senderAvatar?: string;
  recipientName: string;
  giftName: string;
  giftIcon: string;
  giftThumbnailUrl?: string;
  actualCoins: number;
  pointsAwarded: number;
  multiplier: 1 | 2 | 3;
  quantity: number;
  comboCount: number;
  createdAtMs: number;
}

export interface PkMatchContributor {
  id: string;
  displayName: string;
  avatar: string;
  level: number;
  vipTier: number;
  /** Actual real coins gifted by this user during THIS PK match */
  coins: number;
  /** PK match points contributed (including 2x/3x bonus during 3rd minute) */
  points: number;
  giftCount: number;
  lastGiftIcon?: string;
}

export interface IncomingCoHostInvite {
  inviteId: string;
  fromStreamId: string;
  fromHost: User;
  createdAtMs: number;
}

export interface IncomingPkRequest {
  requestId: string;
  sessionId: string;
  fromStreamId: string;
  fromHostId: string;
  fromHostName: string;
  fromHostAvatar: string;
  durationMs: number;
  createdAtMs: number;
}

export interface IncomingGuestInvite {
  inviteId: string;
  streamId: string;
  hostId: string;
  hostName: string;
  hostAvatar: string;
  targetUserId: string;
  createdAtMs: number;
}

export interface ActiveCoHostState {
  sessionId: string;
  partnerStreamId: string;
  partnerHost: User;
  role: 'hostA' | 'hostB';
  startedAtMs: number;
}

export interface ActiveLivePkState {
  matchId: string;
  sessionId: string;
  status: 'active' | 'ended';
  startedAtMs: number;
  endsAtMs: number;
  hostAId: string;
  hostBId: string;
  hostAStreamId: string;
  hostBStreamId: string;
  hostAScore: number;
  hostBScore: number;
  /** Actual gifted coins received during the first 2 minutes (05:00 -> 03:00) */
  hostAFirst2MinCoins: number;
  hostBFirst2MinCoins: number;
  /** Per-match contributors for Host A (separate from stream Top Givers) */
  hostAContributors: PkMatchContributor[];
  /** Per-match contributors for Host B (separate from stream Top Givers) */
  hostBContributors: PkMatchContributor[];
}

export type PkMultiplierLevel = 1 | 2 | 3;

export interface PkPhaseSnapshot {
  phase: 'qualifying' | 'bonus' | 'final' | 'ended';
  elapsedMs: number;
  remainingSec: number;
  /** Seconds left in the qualifying window (during qualifying) or in the 2x/3x bonus minute (during bonus) */
  phaseRemainingSec: number;
  qualifiedA: PkMultiplierLevel;
  qualifiedB: PkMultiplierLevel;
  activeMultiplierA: PkMultiplierLevel;
  activeMultiplierB: PkMultiplierLevel;
}

export function getQualifiedPkMultiplier(first2MinCoins: number): PkMultiplierLevel {
  const safeCoins = Math.max(0, Number(first2MinCoins) || 0);
  if (safeCoins >= LIVE_PK_TRIPLE_THRESHOLD_COINS) return 3;
  if (safeCoins >= LIVE_PK_DOUBLE_THRESHOLD_COINS) return 2;
  return 1;
}

export function getPkPhaseState(
  startedAtMs: number,
  endsAtMs: number,
  nowMs: number,
  first2MinCoinsA: number,
  first2MinCoinsB: number
): PkPhaseSnapshot {
  const qualifiedA = getQualifiedPkMultiplier(first2MinCoinsA);
  const qualifiedB = getQualifiedPkMultiplier(first2MinCoinsB);
  const elapsedMs = Math.max(0, nowMs - startedAtMs);
  const remainingMs = Math.max(0, endsAtMs - nowMs);
  const remainingSec = Math.ceil(remainingMs / 1000);

  if (remainingMs <= 0) {
    return {
      phase: 'ended',
      elapsedMs,
      remainingSec: 0,
      phaseRemainingSec: 0,
      qualifiedA,
      qualifiedB,
      activeMultiplierA: 1,
      activeMultiplierB: 1,
    };
  }

  if (elapsedMs < LIVE_PK_QUALIFY_WINDOW_MS) {
    return {
      phase: 'qualifying',
      elapsedMs,
      remainingSec,
      phaseRemainingSec: Math.max(0, Math.ceil((LIVE_PK_QUALIFY_WINDOW_MS - elapsedMs) / 1000)),
      qualifiedA,
      qualifiedB,
      activeMultiplierA: 1,
      activeMultiplierB: 1,
    };
  }

  if (elapsedMs < LIVE_PK_MULTIPLIER_WINDOW_END_MS) {
    return {
      phase: 'bonus',
      elapsedMs,
      remainingSec,
      phaseRemainingSec: Math.max(0, Math.ceil((LIVE_PK_MULTIPLIER_WINDOW_END_MS - elapsedMs) / 1000)),
      qualifiedA,
      qualifiedB,
      activeMultiplierA: qualifiedA,
      activeMultiplierB: qualifiedB,
    };
  }

  return {
    phase: 'final',
    elapsedMs,
    remainingSec,
    phaseRemainingSec: 0,
    qualifiedA,
    qualifiedB,
    activeMultiplierA: 1,
    activeMultiplierB: 1,
  };
}

export function sanitizePkContributors(raw: any): PkMatchContributor[] {
  if (!Array.isArray(raw)) return [];
  const dedup = new Map<string, PkMatchContributor>();
  for (const item of raw) {
    const id = String(item?.id || '').trim();
    if (!id) continue;
    const coins = Math.max(0, Math.floor(Number(item?.coins) || 0));
    const points = Math.max(coins, Math.floor(Number(item?.points) || coins));
    const existing = dedup.get(id);
    if (!existing || points > existing.points || coins > existing.coins) {
      dedup.set(id, {
        id,
        displayName: String(item?.displayName || 'Viewer').trim().slice(0, 60) || 'Viewer',
        avatar: safeImageSrc(item?.avatar, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL,
        level: Math.max(0, Number(item?.level) || 0),
        vipTier: Math.max(0, Number(item?.vipTier) || 0),
        coins,
        points,
        giftCount: Math.max(1, Math.floor(Number(item?.giftCount) || 1)),
        ...(typeof item?.lastGiftIcon === 'string' && item.lastGiftIcon
          ? { lastGiftIcon: item.lastGiftIcon.slice(0, 12) }
          : {}),
      });
    }
  }
  return Array.from(dedup.values())
    .sort((a, b) => b.points - a.points || b.coins - a.coins)
    .slice(0, 20);
}

export function upsertPkContributor(
  list: PkMatchContributor[],
  incoming: {
    id: string;
    displayName: string;
    avatar?: string;
    level?: number;
    vipTier?: number;
    coinsDelta: number;
    pointsDelta: number;
    giftCountDelta?: number;
    lastGiftIcon?: string;
  }
): PkMatchContributor[] {
  const id = String(incoming.id || '').trim();
  if (!id || incoming.coinsDelta <= 0) return list;
  const safeCoins = Math.max(0, Math.floor(incoming.coinsDelta));
  const safePoints = Math.max(safeCoins, Math.floor(incoming.pointsDelta));
  const safeGifts = Math.max(1, Math.floor(incoming.giftCountDelta || 1));
  const next = list.map((c) => ({ ...c }));
  const idx = next.findIndex((c) => c.id === id);
  if (idx !== -1) {
    next[idx] = {
      ...next[idx],
      displayName: incoming.displayName || next[idx].displayName,
      avatar: safeImageSrc(incoming.avatar, next[idx].avatar) || next[idx].avatar,
      level: typeof incoming.level === 'number' ? incoming.level : next[idx].level,
      vipTier: typeof incoming.vipTier === 'number' ? incoming.vipTier : next[idx].vipTier,
      coins: next[idx].coins + safeCoins,
      points: next[idx].points + safePoints,
      giftCount: next[idx].giftCount + safeGifts,
      lastGiftIcon: incoming.lastGiftIcon || next[idx].lastGiftIcon,
    };
  } else {
    next.push({
      id,
      displayName: String(incoming.displayName || 'Viewer').trim().slice(0, 60) || 'Viewer',
      avatar: safeImageSrc(incoming.avatar, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL,
      level: Math.max(0, Number(incoming.level) || 0),
      vipTier: Math.max(0, Number(incoming.vipTier) || 0),
      coins: safeCoins,
      points: safePoints,
      giftCount: safeGifts,
      ...(incoming.lastGiftIcon ? { lastGiftIcon: incoming.lastGiftIcon.slice(0, 12) } : {}),
    });
  }
  return next.sort((a, b) => b.points - a.points || b.coins - a.coins).slice(0, 20);
}

export function sanitizeCompactUser(u: any): User {
  const id = String(u?.id || '').trim();
  const displayName = String(u?.displayName || u?.username || 'Host').trim() || 'Host';
  return {
    id,
    uniqueId: String(u?.uniqueId || id),
    username: String(u?.username || displayName.replace(/\s+/g, '_')),
    displayName,
    avatar: safeImageSrc(u?.avatar, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL,
    bio: '',
    followersCount: Number(u?.followersCount || 0),
    followingCount: Number(u?.followingCount || 0),
    likesCount: Number(u?.likesCount || 0),
    level: Number(u?.level ?? 0),
    xp: 0,
    nextLevelXp: 50000,
    vipTier: Number(u?.vipTier ?? 0),
    coins: 0,
    diamonds: 0,
    isVerified: Boolean(u?.isVerified),
    countryFlag: u?.countryFlag,
    vipFrame: u?.vipFrame,
  };
}

/**
 * Returns ONLY currently active FREE Solo Live Hosts (excluding self, excluding any host
 * already in a 1v1 Co-Host session or active PK Battle).
 */
export function getFreeSoloLiveHosts(
  allLiveStreams: LiveStream[],
  myStreamId: string,
  myHostId: string
): LiveStream[] {
  if (!Array.isArray(allLiveStreams)) return [];
  const now = Date.now();
  const seenHostIds = new Set<string>();
  const results: LiveStream[] = [];

  for (const s of allLiveStreams) {
    if (!s?.id || !s?.host?.id) continue;
    if (s.isActive === false) continue;
    if (s.id === myStreamId || s.host.id === myHostId) continue;
    if (seenHostIds.has(s.host.id)) continue;

    // Exclude hosts already in 1v1 Co-Host or PK Match
    const isBusyInCoHost = Boolean(
      s.isCoHostConnected ||
        s.coHost?.id ||
        s.coHostStreamId ||
        s.liveMode === '1v1'
    );
    const isBusyInPk = Boolean(
      s.isPkMatchActive ||
        s.isPK ||
        s.liveMode === 'pk' ||
        s.pkStatus === 'active' ||
        s.pkStatus === 'connected' ||
        (typeof s.pkEndsAtMs === 'number' && s.pkEndsAtMs > now)
    );
    if (isBusyInCoHost || isBusyInPk) continue;

    // Exclude stale zombie streams (> 3 minutes since last heartbeat)
    const hbMs = Number(s.lastHeartbeatMs || s.lastSeenAtMs || 0);
    if (hbMs > 0 && now - hbMs > 3 * 60 * 1000) continue;

    seenHostIds.add(s.host.id);
    results.push(s);
  }

  return results.sort((a, b) => (b.viewerCount || 0) - (a.viewerCount || 0));
}

/**
 * Sends a real-time Co-Host / PK / Guest signal to any live stream using BOTH:
 * 1. Instant WebSocket room signal (<30ms), AND
 * 2. Durable Firestore system-signal message (guaranteed cross-device & Android delivery).
 */
export async function sendLiveSignalToStream(
  targetStreamId: string,
  signalType: LiveCoHostSignalType,
  payload: Record<string, any>
): Promise<void> {
  if (!targetStreamId) return;
  const senderId = auth.currentUser?.uid || String(payload.senderId || '');
  const signalId = String(
    payload.eventId ||
      payload.inviteId ||
      payload.requestId ||
      `sig_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
  );

  // 1. Instant WebSocket dispatch
  realtimeSocket.sendRoomSignal('live', targetStreamId, {
    type: signalType,
    signalId,
    ...payload,
  });

  // 2. Durable Firestore signal (filtered out of chat feed via isSystemSignal: true)
  if (senderId) {
    await sendLiveStreamMessage(targetStreamId, {
      user: 'System',
      text: '__LIVE_SIGNAL__',
      senderId,
      isSystemSignal: true,
      signalId,
      signalType,
      signalPayload: payload,
      sentAtMs: Date.now(),
    }).catch(() => {});
  }
}

/**
 * Persists the current host's own 1v1 Co-Host state onto their liveStreams/{streamId} document
 * so BOTH hosts' viewers instantly render the 1v1 split-screen and hear both hosts.
 */
export async function persistOwnLiveCoHostState(
  myStreamId: string,
  coHost: ActiveCoHostState | null
): Promise<void> {
  if (!myStreamId) return;
  if (!coHost) {
    await updateLiveStreamFields(myStreamId, {
      liveMode: 'solo',
      isCoHostConnected: false,
      coHost: null,
      coHostStreamId: null,
      coHostSessionId: null,
      coHostRole: null,
      coHostPartnerMuted: false,
      isPkMatchActive: false,
      isPK: false,
      pkStatus: 'idle',
      pkMatchId: null,
      pkStartedAtMs: null,
      pkEndsAtMs: null,
      pkLeftScore: 0,
      pkRightScore: 0,
      pkFirst2MinCoinsA: 0,
      pkFirst2MinCoinsB: 0,
      pkContributorsA: [],
      pkContributorsB: [],
      pkHostAId: null,
      pkHostBId: null,
      pkHostAStreamId: null,
      pkHostBStreamId: null,
    });
    return;
  }

  await updateLiveStreamFields(myStreamId, {
    liveMode: '1v1',
    isCoHostConnected: true,
    coHostPartnerMuted: false,
    coHost: {
      id: coHost.partnerHost.id,
      uniqueId: coHost.partnerHost.uniqueId || coHost.partnerHost.id,
      displayName: coHost.partnerHost.displayName,
      username: coHost.partnerHost.username,
      avatar: coHost.partnerHost.avatar,
      level: Number(coHost.partnerHost.level ?? 0),
      vipTier: Number(coHost.partnerHost.vipTier ?? 0),
      isVerified: Boolean(coHost.partnerHost.isVerified),
    },
    coHostStreamId: coHost.partnerStreamId,
    coHostSessionId: coHost.sessionId,
    coHostRole: coHost.role,
  });
}

/**
 * Persists the current host's 5-minute PK Match state, 2x/3x qualification coins,
 * scores, and top per-match contributors onto their liveStreams/{streamId} doc.
 */
export async function persistOwnLivePkState(
  myStreamId: string,
  pk: ActiveLivePkState | null,
  stillInCoHost = true
): Promise<void> {
  if (!myStreamId) return;
  if (!pk) {
    await updateLiveStreamFields(myStreamId, {
      liveMode: stillInCoHost ? '1v1' : 'solo',
      isPkMatchActive: false,
      isPK: false,
      pkStatus: stillInCoHost ? 'connected' : 'idle',
      pkMatchId: null,
      pkStartedAtMs: null,
      pkEndsAtMs: null,
      pkLeftScore: 0,
      pkRightScore: 0,
      pkFirst2MinCoinsA: 0,
      pkFirst2MinCoinsB: 0,
      pkContributorsA: [],
      pkContributorsB: [],
    });
    return;
  }

  await updateLiveStreamFields(myStreamId, {
    liveMode: pk.status === 'active' ? 'pk' : stillInCoHost ? '1v1' : 'solo',
    isPkMatchActive: pk.status === 'active',
    isPK: pk.status === 'active',
    pkStatus: pk.status === 'active' ? 'active' : 'ended',
    pkMatchId: pk.matchId,
    pkStartedAtMs: pk.startedAtMs,
    pkEndsAtMs: pk.endsAtMs,
    pkLeftScore: Math.max(0, Math.floor(pk.hostAScore)),
    pkRightScore: Math.max(0, Math.floor(pk.hostBScore)),
    pkFirst2MinCoinsA: Math.max(0, Math.floor(pk.hostAFirst2MinCoins || 0)),
    pkFirst2MinCoinsB: Math.max(0, Math.floor(pk.hostBFirst2MinCoins || 0)),
    pkContributorsA: sanitizePkContributors(pk.hostAContributors).slice(0, 15),
    pkContributorsB: sanitizePkContributors(pk.hostBContributors).slice(0, 15),
    pkHostAId: pk.hostAId,
    pkHostBId: pk.hostBId,
    pkHostAStreamId: pk.hostAStreamId,
    pkHostBStreamId: pk.hostBStreamId,
  });
}
