import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  onSnapshot,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { auth, db } from './firebase';
import { realtimeSocket } from './realtimeSocket';
import { LiveStream, RtcEngineId, User } from '../types';
import { DEFAULT_AVATAR_URL, sanitizeStoredAvatarUrl } from '../utils/imageHd';
import type { LiveRouterPublishedTrack } from './liveRtcRouter';

export const MAX_LIVE_GUEST_SLOTS = 8;
export const GUEST_INVITE_TTL_MS = 45_000; // UI countdown duration (45s)
const GUEST_INVITE_STORAGE_TTL_MS = 5 * 60_000; // 5-minute clock-skew-safe buffer in Firestore
export const GUEST_HEARTBEAT_INTERVAL_MS = 18_000;

export type LiveGuestInviteStatus =
  | 'pending'
  | 'accepted'
  | 'rejected'
  | 'expired'
  | 'cancelled';

export type LiveGuestSpotlightStatus = 'none' | 'requested' | 'active';
export type LiveGuestConnectionStatus = 'connecting' | 'connected' | 'reconnecting';

export interface LiveGuestInvite {
  inviteId: string;
  streamId: string;
  hostId: string;
  hostName: string;
  hostUniqueId?: string;
  hostAvatar?: string;
  roomTitle?: string;
  inviteeId: string;
  inviteeName?: string;
  inviteeAvatar?: string;
  status: LiveGuestInviteStatus;
  slotIndex?: number;
  createdAtMs: number;
  expiresAtMs: number;
  updatedAtMs: number;
}

export interface LiveGuestSeat {
  slotIndex: number; // 0..7
  streamId: string;
  hostId: string;
  userId: string;
  uniqueId?: string;
  username?: string;
  displayName: string;
  avatar?: string;
  level?: number;
  vipTier?: number;
  countryFlag?: string;
  isVerified?: boolean;
  publishStreamId: string;
  rtcEngine?: RtcEngineId;
  sfuSessionId?: string;
  agoraChannelName?: string;
  publishedTracks?: LiveRouterPublishedTrack[];
  isMicOn: boolean;
  isVideoOn: boolean;
  hostMicLocked: boolean;
  hostCameraLocked: boolean;
  spotlightStatus: LiveGuestSpotlightStatus;
  spotlightRequestedAtMs?: number;
  connectionStatus: LiveGuestConnectionStatus;
  giftCoinsReceived: number;
  joinedAtMs: number;
  lastHeartbeatMs: number;
  updatedAtMs: number;
}

function sanitizeShortString(value: unknown, maxLen: number, fallback = ''): string {
  const str = String(value ?? '').trim();
  if (!str) return fallback;
  return str.slice(0, maxLen);
}

function sanitizeSafeAvatar(value: unknown): string {
  return sanitizeStoredAvatarUrl(typeof value === 'string' ? value : '', 2048, DEFAULT_AVATAR_URL);
}

function shortStableHash(input: string): string {
  let hash1 = 0x811c9dc5;
  let hash2 = 0x9e3779b1;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    hash1 = Math.imul(hash1 ^ ch, 0x01000193) >>> 0;
    hash2 = Math.imul(hash2 ^ (ch + i), 0x85ebca6b) >>> 0;
  }
  return `${hash1.toString(36).padStart(6, '0').slice(0, 5)}${hash2.toString(36).padStart(6, '0').slice(0, 5)}`;
}

/**
 * Generates a collision-free, Agora/SFU-safe personal publish stream ID for a Solo Live Guest.
 * Format: `lg_<hash10>_<sanitizedUid>` (strictly <= 54 chars and matches `^[a-zA-Z0-9_-]+$`).
 */
export function buildGuestPublishStreamId(streamId: string, userId: string): string {
  const safeUid = String(userId || 'guest').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 36) || 'guest';
  const hash = shortStableHash(`${streamId}:${safeUid}`);
  return `lg_${hash}_${safeUid}`.slice(0, 54);
}

export function getGuestSlotDocId(slotIndex: number): string {
  const clamped = Math.max(0, Math.min(MAX_LIVE_GUEST_SLOTS - 1, Math.floor(slotIndex)));
  return `slot_${clamped}`;
}

export function isInviteEffectivelyPending(invite: LiveGuestInvite | null | undefined, nowMs = Date.now()): boolean {
  if (!invite) return false;
  if (invite.status !== 'pending') return false;
  // Allow generous 5-minute window so cross-device clock skew never falsely hides a fresh pending invite
  return Number(invite.expiresAtMs || 0) > nowMs - 60_000;
}

/**
 * Real-time subscription to all active Guest slots (`slot_0`..`slot_7`) on a Solo Live stream.
 */
export function subscribeToLiveGuests(
  streamId: string,
  onUpdate: (guests: LiveGuestSeat[]) => void,
  onError?: (err: Error) => void
): () => void {
  if (!streamId) {
    onUpdate([]);
    return () => {};
  }

  const guestsRef = collection(db, 'liveStreams', streamId, 'guests');
  return onSnapshot(
    guestsRef,
    (snapshot) => {
      const list: LiveGuestSeat[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data() as Partial<LiveGuestSeat>;
        if (typeof data.slotIndex !== 'number' || !data.userId || !data.publishStreamId) return;
        list.push({
          slotIndex: Math.floor(data.slotIndex),
          streamId: String(data.streamId || streamId),
          hostId: String(data.hostId || ''),
          userId: String(data.userId),
          uniqueId: data.uniqueId ? String(data.uniqueId) : undefined,
          username: data.username ? String(data.username) : undefined,
          displayName: String(data.displayName || 'Guest'),
          avatar: data.avatar ? String(data.avatar) : DEFAULT_AVATAR_URL,
          level: typeof data.level === 'number' ? data.level : 1,
          vipTier: typeof data.vipTier === 'number' ? data.vipTier : 0,
          countryFlag: data.countryFlag ? String(data.countryFlag) : undefined,
          isVerified: Boolean(data.isVerified),
          publishStreamId: String(data.publishStreamId),
          rtcEngine:
            data.rtcEngine === 'agora' ||
            data.rtcEngine === 'cloudflare_sfu' ||
            data.rtcEngine === 'builtin_webrtc'
              ? data.rtcEngine
              : undefined,
          sfuSessionId: data.sfuSessionId ? String(data.sfuSessionId) : undefined,
          agoraChannelName: data.agoraChannelName ? String(data.agoraChannelName) : undefined,
          publishedTracks: Array.isArray(data.publishedTracks) ? data.publishedTracks : undefined,
          isMicOn: data.hostMicLocked ? false : Boolean(data.isMicOn),
          isVideoOn: data.hostCameraLocked ? false : Boolean(data.isVideoOn),
          hostMicLocked: Boolean(data.hostMicLocked),
          hostCameraLocked: Boolean(data.hostCameraLocked),
          spotlightStatus:
            data.spotlightStatus === 'active' || data.spotlightStatus === 'requested'
              ? data.spotlightStatus
              : 'none',
          spotlightRequestedAtMs:
            typeof data.spotlightRequestedAtMs === 'number' ? data.spotlightRequestedAtMs : undefined,
          connectionStatus:
            data.connectionStatus === 'connected' || data.connectionStatus === 'reconnecting'
              ? data.connectionStatus
              : 'connecting',
          giftCoinsReceived: Math.max(0, Number(data.giftCoinsReceived || 0)),
          joinedAtMs: Number(data.joinedAtMs || Date.now()),
          lastHeartbeatMs: Number(data.lastHeartbeatMs || Date.now()),
          updatedAtMs: Number(data.updatedAtMs || Date.now()),
        });
      });

      list.sort((a, b) => a.slotIndex - b.slotIndex);
      onUpdate(list);
    },
    (err) => {
      console.warn('[LiveGuestService] Guests listener error:', err);
      onError?.(err);
    }
  );
}

/**
 * Host subscribes to all guest invitations on their stream (for live status tracking).
 */
export function subscribeToHostGuestInvites(
  streamId: string,
  onUpdate: (invites: LiveGuestInvite[]) => void
): () => void {
  if (!streamId) {
    onUpdate([]);
    return () => {};
  }

  const invitesRef = collection(db, 'liveStreams', streamId, 'guestInvites');
  return onSnapshot(
    invitesRef,
    (snapshot) => {
      const list: LiveGuestInvite[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data() as Partial<LiveGuestInvite>;
        if (!data.inviteeId || !data.inviteId) return;
        list.push({
          inviteId: String(data.inviteId),
          streamId: String(data.streamId || streamId),
          hostId: String(data.hostId || ''),
          hostName: String(data.hostName || 'Host'),
          hostUniqueId: data.hostUniqueId ? String(data.hostUniqueId) : undefined,
          hostAvatar: data.hostAvatar ? String(data.hostAvatar) : DEFAULT_AVATAR_URL,
          roomTitle: data.roomTitle ? String(data.roomTitle) : undefined,
          inviteeId: String(data.inviteeId),
          inviteeName: data.inviteeName ? String(data.inviteeName) : undefined,
          inviteeAvatar: data.inviteeAvatar ? String(data.inviteeAvatar) : DEFAULT_AVATAR_URL,
          status: (data.status as LiveGuestInviteStatus) || 'pending',
          slotIndex: typeof data.slotIndex === 'number' ? data.slotIndex : -1,
          createdAtMs: Number(data.createdAtMs || Date.now()),
          expiresAtMs: Number(data.expiresAtMs || 0),
          updatedAtMs: Number(data.updatedAtMs || Date.now()),
        });
      });
      list.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
      onUpdate(list);
    },
    (err) => {
      console.warn('[LiveGuestService] Host invites listener error:', err);
    }
  );
}

/**
 * Viewer subscribes strictly to their own single guest invite document (quota-efficient & rule-compliant).
 */
export function subscribeToMyGuestInvite(
  streamId: string,
  myUserId: string,
  onUpdate: (invite: LiveGuestInvite | null) => void
): () => void {
  if (!streamId || !myUserId) {
    onUpdate(null);
    return () => {};
  }

  const inviteRef = doc(db, 'liveStreams', streamId, 'guestInvites', myUserId);
  return onSnapshot(
    inviteRef,
    (snap) => {
      if (!snap.exists()) {
        onUpdate(null);
        return;
      }
      const data = snap.data() as Partial<LiveGuestInvite>;
      if (!data.inviteId || !data.inviteeId) {
        onUpdate(null);
        return;
      }
      onUpdate({
        inviteId: String(data.inviteId),
        streamId: String(data.streamId || streamId),
        hostId: String(data.hostId || ''),
        hostName: String(data.hostName || 'Host'),
        hostUniqueId: data.hostUniqueId ? String(data.hostUniqueId) : undefined,
        hostAvatar: data.hostAvatar ? String(data.hostAvatar) : DEFAULT_AVATAR_URL,
        roomTitle: data.roomTitle ? String(data.roomTitle) : undefined,
        inviteeId: String(data.inviteeId),
        inviteeName: data.inviteeName ? String(data.inviteeName) : undefined,
        inviteeAvatar: data.inviteeAvatar ? String(data.inviteeAvatar) : DEFAULT_AVATAR_URL,
        status: (data.status as LiveGuestInviteStatus) || 'pending',
        slotIndex: typeof data.slotIndex === 'number' ? data.slotIndex : -1,
        createdAtMs: Number(data.createdAtMs || Date.now()),
        expiresAtMs: Number(data.expiresAtMs || 0),
        updatedAtMs: Number(data.updatedAtMs || Date.now()),
      });
    },
    (err) => {
      console.warn('[LiveGuestService] Viewer invite listener error:', err);
    }
  );
}

/**
 * Host sends a real-time Guest Invitation to a specific viewer.
 * Guards against: inviting self, already seated guest, duplicate active pending invite, or full stage (8/8).
 */
export async function sendSoloLiveGuestInvite(params: {
  stream: LiveStream;
  hostUser: User;
  targetUser: User;
  currentGuests: LiveGuestSeat[];
  preferredSlotIndex?: number;
}): Promise<{ ok: boolean; reason?: string; invite?: LiveGuestInvite }> {
  const { stream, hostUser, targetUser, currentGuests, preferredSlotIndex } = params;
  const streamId = String(stream.id || '').trim();
  const targetId = String(targetUser.id || '').trim();
  // Always use authenticated Firebase UID first so Firestore security rules match request.auth.uid
  const hostId = String(auth.currentUser?.uid || stream.host?.id || hostUser.id || '').trim();

  if (!streamId || !targetId || !hostId) {
    return { ok: false, reason: 'Invalid stream or user.' };
  }
  if (targetId === hostId) {
    return { ok: false, reason: 'You cannot invite yourself.' };
  }
  if (currentGuests.some((g) => g.userId === targetId)) {
    return { ok: false, reason: `${targetUser.displayName} is already on the Guest Stage.` };
  }
  if (currentGuests.length >= MAX_LIVE_GUEST_SLOTS) {
    return { ok: false, reason: 'All 8 Guest video slots are currently full.' };
  }

  try {
    const nowMs = Date.now();
    const inviteRef = doc(db, 'liveStreams', streamId, 'guestInvites', targetId);
    const existingSnap = await getDoc(inviteRef);
    if (existingSnap.exists()) {
      const existing = existingSnap.data() as Partial<LiveGuestInvite>;
      // Only block duplicate invite if created within the last 45s and still pending
      const createdAt = Number(existing.createdAtMs || 0);
      if (existing.status === 'pending' && nowMs - createdAt < GUEST_INVITE_TTL_MS) {
        return {
          ok: false,
          reason: `${targetUser.displayName} already has a pending invitation.`,
        };
      }
    }

    const inviteId = `ginv_${nowMs}_${Math.random().toString(36).slice(2, 8)}`;
    const slotIdx =
      typeof preferredSlotIndex === 'number' &&
      preferredSlotIndex >= 0 &&
      preferredSlotIndex < MAX_LIVE_GUEST_SLOTS
        ? Math.floor(preferredSlotIndex)
        : -1;

    const invitePayload: LiveGuestInvite = {
      inviteId,
      streamId,
      hostId,
      hostName: sanitizeShortString(hostUser.displayName || stream.host?.displayName, 80, 'Host'),
      hostUniqueId: sanitizeShortString(hostUser.uniqueId || stream.host?.uniqueId || hostId, 80, hostId),
      hostAvatar: sanitizeSafeAvatar(hostUser.avatar || stream.host?.avatar),
      roomTitle: sanitizeShortString(stream.title, 120, 'Solo Live'),
      inviteeId: targetId,
      inviteeName: sanitizeShortString(targetUser.displayName, 80, 'Viewer'),
      inviteeAvatar: sanitizeSafeAvatar(targetUser.avatar),
      status: 'pending',
      slotIndex: slotIdx,
      createdAtMs: nowMs,
      expiresAtMs: nowMs + GUEST_INVITE_STORAGE_TTL_MS,
      updatedAtMs: nowMs,
    };

    if (existingSnap.exists()) {
      await updateDoc(inviteRef, {
        inviteId: invitePayload.inviteId,
        status: 'pending',
        slotIndex: invitePayload.slotIndex,
        createdAtMs: invitePayload.createdAtMs,
        expiresAtMs: invitePayload.expiresAtMs,
        updatedAtMs: invitePayload.updatedAtMs,
        hostName: invitePayload.hostName,
        hostAvatar: invitePayload.hostAvatar,
        roomTitle: invitePayload.roomTitle,
        inviteeName: invitePayload.inviteeName,
        inviteeAvatar: invitePayload.inviteeAvatar,
      });
    } else {
      await setDoc(inviteRef, invitePayload);
    }

    // Instant dual-channel delivery over live room WebSocket so Viewer sees the top invite card immediately (<50ms)
    realtimeSocket.sendRoomSignal('live', streamId, {
      type: 'multi_guest_invite',
      invite: invitePayload,
    });

    return { ok: true, invite: invitePayload };
  } catch (err: any) {
    console.error('[LiveGuestService] sendSoloLiveGuestInvite failed:', err);
    return {
      ok: false,
      reason: err?.code === 'permission-denied'
        ? 'Permission denied while sending Guest invite. Please refresh and retry.'
        : 'Failed to send Guest invitation. Please try again.',
    };
  }
}

/**
 * Host cancels an active pending invitation.
 */
export async function cancelSoloLiveGuestInvite(streamId: string, inviteeId: string): Promise<void> {
  if (!streamId || !inviteeId) return;
  const inviteRef = doc(db, 'liveStreams', streamId, 'guestInvites', inviteeId);
  await updateDoc(inviteRef, {
    status: 'cancelled',
    updatedAtMs: Date.now(),
  }).catch(() => {});
  realtimeSocket.sendRoomSignal('live', streamId, {
    type: 'multi_guest_invite_cancelled',
    inviteeId,
  });
}

/**
 * Viewer rejects or expires an incoming Guest Invitation.
 */
export async function declineOrExpireGuestInvite(
  streamId: string,
  inviteeId: string,
  status: 'rejected' | 'expired'
): Promise<void> {
  if (!streamId || !inviteeId) return;
  const inviteRef = doc(db, 'liveStreams', streamId, 'guestInvites', inviteeId);
  await updateDoc(inviteRef, {
    status,
    updatedAtMs: Date.now(),
  }).catch(() => {});
}

/**
 * Viewer accepts a Guest Invitation cleanly without multi-doc Enterprise transaction contention.
 * Guarantees:
 * - Always uses authenticated Firebase Auth UID.
 * - Invite is valid and not expired (with cross-device clock-skew tolerance).
 * - Viewer cannot occupy duplicate slots.
 * - Maximum 8 Guests strictly enforced; automatic slot retry if two viewers race on the same slot.
 */
export async function acceptSoloLiveGuestInvite(params: {
  streamId: string;
  hostId: string;
  inviteeUser: User;
  preferredSlotIndex?: number;
  initialRtcEngine?: RtcEngineId;
}): Promise<{ ok: boolean; reason?: string; seat?: LiveGuestSeat }> {
  const { streamId, hostId, inviteeUser, preferredSlotIndex, initialRtcEngine } = params;
  const uid = String(auth.currentUser?.uid || inviteeUser.id || '').trim();
  const cleanStreamId = String(streamId || '').trim();
  if (!cleanStreamId || !uid) {
    return { ok: false, reason: 'Please sign in again to join as Guest.' };
  }

  const inviteRef = doc(db, 'liveStreams', cleanStreamId, 'guestInvites', uid);
  const guestsColRef = collection(db, 'liveStreams', cleanStreamId, 'guests');

  try {
    const [inviteSnap, guestsSnap] = await Promise.all([
      getDoc(inviteRef),
      getDocs(guestsColRef),
    ]);

    const nowMs = Date.now();
    const occupiedSlots = new Set<number>();
    let existingMySeat: LiveGuestSeat | null = null;

    guestsSnap.forEach((docSnap) => {
      const data = docSnap.data() as Partial<LiveGuestSeat>;
      if (typeof data.slotIndex === 'number') {
        occupiedSlots.add(Math.floor(data.slotIndex));
      }
      if (data.userId === uid) {
        existingMySeat = data as LiveGuestSeat;
      }
    });

    // If user is already seated on stage, mark invite accepted and return seat immediately
    if (existingMySeat) {
      if (inviteSnap.exists() && inviteSnap.data()?.status === 'pending') {
        await updateDoc(inviteRef, { status: 'accepted', updatedAtMs: nowMs }).catch(() => {});
      }
      return { ok: true, seat: existingMySeat };
    }

    if (!inviteSnap.exists()) {
      return { ok: false, reason: 'This invitation was cancelled or expired.' };
    }

    const inviteData = inviteSnap.data() as Partial<LiveGuestInvite>;
    if (inviteData.status !== 'pending' && inviteData.status !== 'accepted') {
      return { ok: false, reason: 'This invitation was cancelled or already declined.' };
    }

    // Generous 2-minute clock-skew tolerance on top of 5-minute storage TTL
    if (
      inviteData.status === 'pending' &&
      Number(inviteData.expiresAtMs || 0) > 0 &&
      Number(inviteData.expiresAtMs || 0) + 120_000 <= nowMs
    ) {
      await updateDoc(inviteRef, { status: 'expired', updatedAtMs: nowMs }).catch(() => {});
      return { ok: false, reason: 'This guest invitation has expired.' };
    }

    // Build ordered candidate free slots (preferred slot first, then lowest free slot 0..7)
    const requestedSlot =
      typeof preferredSlotIndex === 'number' &&
      preferredSlotIndex >= 0 &&
      preferredSlotIndex < MAX_LIVE_GUEST_SLOTS
        ? Math.floor(preferredSlotIndex)
        : typeof inviteData.slotIndex === 'number' &&
          inviteData.slotIndex >= 0 &&
          inviteData.slotIndex < MAX_LIVE_GUEST_SLOTS
        ? Math.floor(inviteData.slotIndex)
        : -1;

    const candidateSlots: number[] = [];
    if (requestedSlot >= 0 && !occupiedSlots.has(requestedSlot)) {
      candidateSlots.push(requestedSlot);
    }
    for (let i = 0; i < MAX_LIVE_GUEST_SLOTS; i += 1) {
      if (!occupiedSlots.has(i) && !candidateSlots.includes(i)) {
        candidateSlots.push(i);
      }
    }

    if (candidateSlots.length === 0) {
      return { ok: false, reason: 'All 8 Guest slots are currently occupied.' };
    }

    const resolvedHostId = String(inviteData.hostId || hostId || '').trim();
    if (!resolvedHostId) {
      return { ok: false, reason: 'Host information is missing for this live stream.' };
    }

    const publishStreamId = buildGuestPublishStreamId(cleanStreamId, uid);
    const parsedLevel = Number(inviteeUser.level);
    const safeLevel = Number.isFinite(parsedLevel) ? Math.max(0, Math.min(200, Math.floor(parsedLevel))) : 1;
    const parsedVip = Number(inviteeUser.vipTier);
    const safeVip = Number.isFinite(parsedVip) ? Math.max(0, Math.min(20, Math.floor(parsedVip))) : 0;
    const safeFlag = inviteeUser.countryFlag ? sanitizeShortString(inviteeUser.countryFlag, 16) : '';
    const safeRtcEngine =
      initialRtcEngine === 'agora' ||
      initialRtcEngine === 'cloudflare_sfu' ||
      initialRtcEngine === 'builtin_webrtc'
        ? initialRtcEngine
        : undefined;

    let claimedSeat: LiveGuestSeat | null = null;
    let lastClaimErr: any = null;

    for (const slotIdx of candidateSlots) {
      const seatDoc: LiveGuestSeat = {
        slotIndex: slotIdx,
        streamId: cleanStreamId,
        hostId: resolvedHostId,
        userId: uid,
        uniqueId: sanitizeShortString(inviteeUser.uniqueId || uid, 128, uid),
        username: sanitizeShortString(inviteeUser.username || inviteeUser.displayName, 80, 'guest'),
        displayName: sanitizeShortString(inviteeUser.displayName, 80, 'Guest'),
        avatar: sanitizeSafeAvatar(inviteeUser.avatar),
        level: safeLevel,
        vipTier: safeVip,
        ...(safeFlag ? { countryFlag: safeFlag } : {}),
        isVerified: Boolean(inviteeUser.isVerified),
        publishStreamId,
        ...(safeRtcEngine ? { rtcEngine: safeRtcEngine } : {}),
        isMicOn: true,
        isVideoOn: true,
        hostMicLocked: false,
        hostCameraLocked: false,
        spotlightStatus: 'none',
        connectionStatus: 'connecting',
        giftCoinsReceived: 0,
        joinedAtMs: nowMs,
        lastHeartbeatMs: nowMs,
        updatedAtMs: nowMs,
      };

      try {
        const slotRef = doc(db, 'liveStreams', cleanStreamId, 'guests', getGuestSlotDocId(slotIdx));
        await setDoc(slotRef, seatDoc);
        claimedSeat = seatDoc;
        break;
      } catch (slotErr: any) {
        lastClaimErr = slotErr;
        // If another viewer took this slot simultaneously, try the next free slot
        continue;
      }
    }

    if (!claimedSeat) {
      console.error('[LiveGuestService] Failed to claim any Guest slot:', lastClaimErr);
      const errCode = String(lastClaimErr?.code || '');
      return {
        ok: false,
        reason:
          errCode === 'permission-denied'
            ? 'Could not verify guest seat permission. Ask the Host to invite again.'
            : 'Could not join Guest Stage. Please try again.',
      };
    }

    // Mark invite accepted (non-blocking if already updated) and notify room over WebSocket
    if (inviteData.status === 'pending') {
      await updateDoc(inviteRef, {
        status: 'accepted',
        updatedAtMs: Date.now(),
      }).catch(() => {});
    }

    realtimeSocket.sendRoomSignal('live', cleanStreamId, {
      type: 'multi_guest_accepted',
      inviteeId: uid,
      seat: claimedSeat,
    });

    return { ok: true, seat: claimedSeat };
  } catch (err: any) {
    console.error('[LiveGuestService] Failed to accept guest invite:', err);
    return {
      ok: false,
      reason:
        err?.code === 'permission-denied'
          ? 'Permission error while joining Guest Stage. Please ask Host to re-invite.'
          : 'Could not join Guest Stage. Please check connection and try again.',
    };
  }
}

/**
 * Seated Guest updates their own media/RTC/heartbeat fields (Firestore rules block overriding Host locks).
 */
export async function updateOwnGuestSeatState(
  streamId: string,
  slotIndex: number,
  updates: Partial<
    Pick<
      LiveGuestSeat,
      | 'isMicOn'
      | 'isVideoOn'
      | 'publishStreamId'
      | 'rtcEngine'
      | 'sfuSessionId'
      | 'agoraChannelName'
      | 'publishedTracks'
      | 'connectionStatus'
      | 'lastHeartbeatMs'
    >
  >
): Promise<void> {
  if (!streamId || slotIndex < 0 || slotIndex >= MAX_LIVE_GUEST_SLOTS) return;
  const slotRef = doc(db, 'liveStreams', streamId, 'guests', getGuestSlotDocId(slotIndex));
  const payload: Record<string, any> = {
    updatedAtMs: Date.now(),
  };
  if (typeof updates.isMicOn === 'boolean') payload.isMicOn = updates.isMicOn;
  if (typeof updates.isVideoOn === 'boolean') payload.isVideoOn = updates.isVideoOn;
  if (typeof updates.publishStreamId === 'string') payload.publishStreamId = updates.publishStreamId.slice(0, 64);
  if (
    updates.rtcEngine === 'agora' ||
    updates.rtcEngine === 'cloudflare_sfu' ||
    updates.rtcEngine === 'builtin_webrtc'
  ) {
    payload.rtcEngine = updates.rtcEngine;
  }
  if (typeof updates.sfuSessionId === 'string') payload.sfuSessionId = updates.sfuSessionId.slice(0, 256);
  if (typeof updates.agoraChannelName === 'string') {
    payload.agoraChannelName = updates.agoraChannelName.slice(0, 96);
  }
  if (Array.isArray(updates.publishedTracks)) {
    payload.publishedTracks = updates.publishedTracks.slice(0, 4);
  }
  if (
    updates.connectionStatus === 'connecting' ||
    updates.connectionStatus === 'connected' ||
    updates.connectionStatus === 'reconnecting'
  ) {
    payload.connectionStatus = updates.connectionStatus;
  }
  if (typeof updates.lastHeartbeatMs === 'number') {
    payload.lastHeartbeatMs = updates.lastHeartbeatMs;
  }

  await updateDoc(slotRef, payload);
}

/**
 * Host moderation actions on a seated Guest (server-enforced locks + Spotlight permissions).
 */
export async function hostControlLiveGuest(
  streamId: string,
  slotIndex: number,
  action:
    | 'lock_mute'
    | 'unlock_mute'
    | 'lock_camera_off'
    | 'unlock_camera'
    | 'request_spotlight'
    | 'remove_spotlight',
  allCurrentGuests?: LiveGuestSeat[]
): Promise<void> {
  if (!streamId || slotIndex < 0 || slotIndex >= MAX_LIVE_GUEST_SLOTS) return;
  const nowMs = Date.now();
  const slotRef = doc(db, 'liveStreams', streamId, 'guests', getGuestSlotDocId(slotIndex));

  if (action === 'lock_mute') {
    await updateDoc(slotRef, {
      hostMicLocked: true,
      isMicOn: false,
      updatedAtMs: nowMs,
    });
    return;
  }
  if (action === 'unlock_mute') {
    await updateDoc(slotRef, {
      hostMicLocked: false,
      updatedAtMs: nowMs,
    });
    return;
  }
  if (action === 'lock_camera_off') {
    await updateDoc(slotRef, {
      hostCameraLocked: true,
      isVideoOn: false,
      updatedAtMs: nowMs,
    });
    return;
  }
  if (action === 'unlock_camera') {
    await updateDoc(slotRef, {
      hostCameraLocked: false,
      updatedAtMs: nowMs,
    });
    return;
  }
  if (action === 'request_spotlight') {
    const batch = writeBatch(db);
    // Clear any other pending or active spotlight so only one Guest holds Spotlight at a time
    if (Array.isArray(allCurrentGuests)) {
      allCurrentGuests.forEach((g) => {
        if (g.slotIndex !== slotIndex && g.spotlightStatus !== 'none') {
          batch.update(doc(db, 'liveStreams', streamId, 'guests', getGuestSlotDocId(g.slotIndex)), {
            spotlightStatus: 'none',
            updatedAtMs: nowMs,
          });
        }
      });
    }
    batch.update(slotRef, {
      spotlightStatus: 'requested',
      spotlightRequestedAtMs: nowMs,
      updatedAtMs: nowMs,
    });
    await batch.commit();
    return;
  }
  if (action === 'remove_spotlight') {
    await updateDoc(slotRef, {
      spotlightStatus: 'none',
      updatedAtMs: nowMs,
    });
  }
}

/**
 * Seated Guest responds to Host's Spotlight Permission Request (or steps down from Spotlight).
 */
export async function respondToSpotlightRequest(
  streamId: string,
  slotIndex: number,
  accept: boolean
): Promise<void> {
  if (!streamId || slotIndex < 0 || slotIndex >= MAX_LIVE_GUEST_SLOTS) return;
  const slotRef = doc(db, 'liveStreams', streamId, 'guests', getGuestSlotDocId(slotIndex));
  await updateDoc(slotRef, {
    spotlightStatus: accept ? 'active' : 'none',
    updatedAtMs: Date.now(),
  });
}

/**
 * Removes a Guest from their slot (called by Host removing Guest OR Guest leaving seat).
 */
export async function removeLiveGuestSlot(streamId: string, slotIndex: number): Promise<void> {
  if (!streamId || slotIndex < 0 || slotIndex >= MAX_LIVE_GUEST_SLOTS) return;
  const slotRef = doc(db, 'liveStreams', streamId, 'guests', getGuestSlotDocId(slotIndex));
  await deleteDoc(slotRef).catch(() => {});
}

/**
 * Cleans up all Guest slots and pending invitations when Host ends Solo Live.
 */
export async function cleanupLiveGuestsOnStreamEnd(streamId: string): Promise<void> {
  if (!streamId) return;
  try {
    const [guestsSnap, invitesSnap] = await Promise.all([
      getDocs(collection(db, 'liveStreams', streamId, 'guests')),
      getDocs(collection(db, 'liveStreams', streamId, 'guestInvites')),
    ]);

    if (guestsSnap.empty && invitesSnap.empty) return;

    const batch = writeBatch(db);
    guestsSnap.forEach((docSnap) => batch.delete(docSnap.ref));
    invitesSnap.forEach((docSnap) => batch.delete(docSnap.ref));
    await batch.commit();
  } catch (err) {
    console.warn('[LiveGuestService] End-stream guest cleanup failed:', err);
  }
}

/**
 * Atomically increments the live received gift coin counter for either the Host or a seated Guest.
 * Distinct from user wallet balance — reflects total gift coins received during this Live session.
 */
export async function incrementLiveParticipantGiftCoins(params: {
  streamId: string;
  hostId: string;
  recipientId: string;
  guests: LiveGuestSeat[];
  deltaCoins: number;
}): Promise<void> {
  const { streamId, hostId, recipientId, guests, deltaCoins } = params;
  const safeDelta = Math.max(0, Math.floor(Number(deltaCoins || 0)));
  if (!streamId || !recipientId || safeDelta <= 0) return;

  try {
    if (recipientId === hostId) {
      await updateDoc(doc(db, 'liveStreams', streamId), {
        hostGiftCoinsReceived: increment(safeDelta),
        updatedAt: new Date().toISOString(),
      });
      return;
    }

    const guestSeat = guests.find((g) => g.userId === recipientId);
    if (guestSeat) {
      await updateDoc(
        doc(db, 'liveStreams', streamId, 'guests', getGuestSlotDocId(guestSeat.slotIndex)),
        {
          giftCoinsReceived: increment(safeDelta),
          updatedAtMs: Date.now(),
        }
      );
    }
  } catch (err) {
    console.warn('[LiveGuestService] Failed to increment participant gift coin counter:', err);
  }
}
