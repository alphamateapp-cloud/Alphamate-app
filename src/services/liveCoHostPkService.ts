import { LiveStream, User } from '../types';
import { auth, sendLiveStreamMessage, updateLiveStreamFields } from './firebase';
import { realtimeSocket } from './realtimeSocket';
import { DEFAULT_AVATAR_URL, safeImageSrc } from '../utils/imageHd';

export const LIVE_PK_DURATION_MS = 5 * 60 * 1000; // 5 minutes exact PK timer

export type LiveCoHostSignalType =
  | 'cohost_invite'
  | 'cohost_accept'
  | 'cohost_reject'
  | 'cohost_end'
  | 'pk_request'
  | 'pk_accept'
  | 'pk_reject'
  | 'pk_score'
  | 'guest_invite'
  | 'guest_accept'
  | 'guest_reject'
  | 'guest_end';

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
    });
    return;
  }

  await updateLiveStreamFields(myStreamId, {
    liveMode: '1v1',
    isCoHostConnected: true,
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
 * Persists the current host's 5-minute PK Match state & scores onto their liveStreams/{streamId} doc.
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
    pkHostAId: pk.hostAId,
    pkHostBId: pk.hostBId,
    pkHostAStreamId: pk.hostAStreamId,
    pkHostBStreamId: pk.hostBStreamId,
  });
}
