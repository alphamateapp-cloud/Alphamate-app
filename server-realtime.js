import { WebSocketServer } from 'ws';

const LIVE_TTL_MS = 90_000;
const PARTY_TTL_MS = 90_000;
const HEARTBEAT_INTERVAL_MS = 5_000;
const DISCOVERY_PRUNE_INTERVAL_MS = 2_000;
const HOST_LEFT_AUTO_CLOSE_MS = 5_000;
const LIVE_HOST_DISCONNECT_GRACE_MS = 25_000;
const ROOM_BATCH_WINDOW_MS = 55;
const ROOM_BATCH_MAX_EVENTS = 24;
const MAX_INCOMING_BATCH_EVENTS = 50;
const MAX_HEART_BATCH_COUNT = 25;
const ROOM_REPLAY_BUFFER_SIZE = 120;
const ROOM_REPLAY_MAX_AGE_MS = 60_000;
const ROOM_RECONNECT_REPLAY_AGE_MS = 25_000;
const RECONNECT_GRACE_MS = 12_000;
const SEATED_RECONNECT_GRACE_MS = 18_000;
const BACKGROUND_RECONNECT_GRACE_MS = 45_000;
const BACKGROUND_HOST_TTL_MS = 120_000;
const MAX_FOREGROUND_MISSED_PONGS = 3;
const MAX_BACKGROUND_MISSED_PONGS = 6;
const MAX_SYNC_RESPONSE_EVENTS = 60;
const MAX_VIEWER_PROFILES_SNAPSHOT = 80;
const VIEWERS_THROTTLE_SMALL_MS = 250;
const VIEWERS_THROTTLE_LARGE_MS = 1_500;
const DISCOVERY_PRESENCE_THROTTLE_MS = 1_500;
const MAX_SOCKET_BUFFERED_BYTES = 1024 * 1024;
const KILL_SOCKET_BUFFERED_BYTES = 4 * 1024 * 1024;
const MAX_AVATAR_DATA_URI_LENGTH = 65_536;
const MAX_AVATAR_URL_LENGTH = 2_048;
const MAX_KNOWN_AVATAR_CACHE = 4_000;

function isValidId(value) {
  return typeof value === 'string' && /^[a-zA-Z0-9_-]{1,128}$/.test(value);
}

function isLegacyErrorId(value) {
  return typeof value === 'string' && (/^party_\d+$/.test(value) || /^live_my_\d+$/.test(value));
}

function safeRawSend(ws, raw, isCritical = false) {
  if (!ws || ws.readyState !== 1) return false;
  try {
    const buffered = Number(ws.bufferedAmount || 0);
    if (buffered > KILL_SOCKET_BUFFERED_BYTES) {
      try {
        ws.terminate();
      } catch {
        // ignore
      }
      return false;
    }
    if (!isCritical && buffered > MAX_SOCKET_BUFFERED_BYTES) {
      return false;
    }
    ws.send(raw);
    return true;
  } catch {
    return false;
  }
}

function safeJsonSend(ws, payload, isCritical = true) {
  if (!ws || ws.readyState !== 1) return false;
  return safeRawSend(ws, JSON.stringify(payload), isCritical);
}

function sanitizeAvatarValue(rawAvatar, fallbackAvatar = '') {
  if (typeof rawAvatar === 'string') {
    const trimmed = rawAvatar.trim();
    if (trimmed) {
      if (trimmed.startsWith('data:image/')) {
        const commaIdx = trimmed.indexOf(',');
        const bodyLen = commaIdx > 0 ? trimmed.length - commaIdx - 1 : 0;
        // Preserve full valid compressed base64 data URIs (NEVER truncate at 1024 chars!)
        const looksLegacyTruncated = trimmed.length === 1024 && trimmed.includes(';base64,');
        if (!looksLegacyTruncated && commaIdx >= 10 && bodyLen >= 32 && trimmed.length <= MAX_AVATAR_DATA_URI_LENGTH) {
          return trimmed;
        }
      } else if (
        trimmed.startsWith('https://') ||
        trimmed.startsWith('http://') ||
        trimmed.startsWith('/')
      ) {
        return trimmed.slice(0, MAX_AVATAR_URL_LENGTH);
      }
    }
  }
  return typeof fallbackAvatar === 'string' ? fallbackAvatar : '';
}

function isPlaceholderDisplayName(name) {
  const s = String(name || '').trim();
  if (!s) return true;
  const lower = s.toLowerCase();
  return lower === 'u' || lower === 'user' || lower === 'guest';
}

function sanitizeSeatItem(rawSeat, fallbackIdx, avatarCache = null, previousSeatsByUid = null) {
  if (!rawSeat || typeof rawSeat !== 'object') return null;
  const seatIndex = Number.isFinite(Number(rawSeat.seatIndex)) ? Math.floor(Number(rawSeat.seatIndex)) : fallbackIdx;
  if (seatIndex < 0 || seatIndex > 200) return null;
  let user = null;
  if (rawSeat.user && typeof rawSeat.user === 'object' && typeof rawSeat.user.id === 'string' && rawSeat.user.id.trim()) {
    const u = rawSeat.user;
    const cleanUid = String(u.id).slice(0, 128);
    const prevMeta = previousSeatsByUid && previousSeatsByUid.get(cleanUid);
    const fallbackAvatar =
      (prevMeta && prevMeta.avatar) ||
      (avatarCache && avatarCache.get(cleanUid)) ||
      '';
    const cleanAvatar = sanitizeAvatarValue(u.avatar, fallbackAvatar);
    if (cleanAvatar && avatarCache) {
      if (avatarCache.size >= MAX_KNOWN_AVATAR_CACHE && !avatarCache.has(cleanUid)) {
        const oldestKey = avatarCache.keys().next().value;
        if (oldestKey) avatarCache.delete(oldestKey);
      }
      avatarCache.set(cleanUid, cleanAvatar);
    }
    const rawName = String(u.displayName || '').trim();
    const rawUsername = String(u.username || '').trim();
    const prevName = prevMeta && prevMeta.displayName ? String(prevMeta.displayName).trim() : '';
    const resolvedName = !isPlaceholderDisplayName(rawName)
      ? rawName
      : !isPlaceholderDisplayName(prevName)
        ? prevName
        : !isPlaceholderDisplayName(rawUsername)
          ? rawUsername
          : rawName || rawUsername || 'Guest';
    user = {
      id: cleanUid,
      uniqueId: String(u.uniqueId || u.id).slice(0, 64),
      username: String(rawUsername || resolvedName).slice(0, 64),
      displayName: String(resolvedName).slice(0, 64),
      avatar: cleanAvatar,
      level: Number(u.level ?? 0) || 0,
      vipTier: Number(u.vipTier ?? 0) || 0,
      isVerified: Boolean(u.isVerified),
    };
  }
  return {
    seatIndex,
    user,
    isMuted: Boolean(rawSeat.isMuted),
    isHostMuted: Boolean(rawSeat.isHostMuted),
    isLocked: Boolean(rawSeat.isLocked),
    ...(rawSeat.isVipGuest || seatIndex === 100 ? { isVipGuest: true } : {}),
    isSpeaking: Boolean(rawSeat.isSpeaking && user && !rawSeat.isMuted && !rawSeat.isHostMuted),
    receivedCoins: Math.max(0, Number(rawSeat.receivedCoins) || 0),
  };
}

function sanitizeSeatsArray(rawSeats, avatarCache = null, previousSeats = null) {
  if (!Array.isArray(rawSeats)) return null;
  let previousSeatsByUid = null;
  if (Array.isArray(previousSeats) && previousSeats.length > 0) {
    previousSeatsByUid = new Map();
    for (const prevSeat of previousSeats) {
      if (prevSeat?.user?.id) {
        previousSeatsByUid.set(prevSeat.user.id, {
          avatar: typeof prevSeat.user.avatar === 'string' ? prevSeat.user.avatar.trim() : '',
          displayName: typeof prevSeat.user.displayName === 'string' ? prevSeat.user.displayName.trim() : '',
        });
      }
    }
  }
  const byIndex = new Map();
  const capped = rawSeats.slice(0, 24);
  for (let i = 0; i < capped.length; i += 1) {
    const clean = sanitizeSeatItem(capped[i], i, avatarCache, previousSeatsByUid);
    if (clean) {
      byIndex.set(clean.seatIndex, clean);
    }
  }
  return Array.from(byIndex.values()).sort((a, b) => a.seatIndex - b.seatIndex);
}

function sanitizeViewerProfile(uid, profile = {}, avatarCache = null) {
  const fallbackAvatar = (avatarCache && avatarCache.get(uid)) || '';
  const cleanAvatar = sanitizeAvatarValue(profile.avatar, fallbackAvatar);
  if (cleanAvatar && avatarCache) {
    if (avatarCache.size >= MAX_KNOWN_AVATAR_CACHE && !avatarCache.has(uid)) {
      const oldestKey = avatarCache.keys().next().value;
      if (oldestKey) avatarCache.delete(oldestKey);
    }
    avatarCache.set(uid, cleanAvatar);
  }
  return {
    id: uid,
    uniqueId: String(profile.uniqueId || uid).slice(0, 64),
    username: String(profile.username || profile.displayName || 'user')
      .replace(/\s+/g, '_')
      .slice(0, 64),
    displayName: String(profile.displayName || 'Alpha User').slice(0, 64),
    avatar: cleanAvatar,
    level: Number(profile.level) || 1,
    vipTier: Number(profile.vipTier) || 0,
    countryFlag: typeof profile.countryFlag === 'string' ? profile.countryFlag.slice(0, 16) : undefined,
    isVerified: Boolean(profile.isVerified),
    isHost: Boolean(profile.isHost),
    joinedAtMs: Number(profile.joinedAtMs) || Date.now(),
  };
}

export function attachRealtimeWebSocketServer(httpServer, { app, verifyFirebaseIdToken }) {
  // 2MB maxPayload accommodates 16 seated users with compressed base64 avatars safely
  const wss = new WebSocketServer({ noServer: true, maxPayload: 2 * 1024 * 1024 });

  // Server-authoritative state stores
  const activeLiveStreams = new Map(); // streamId -> { data, updatedAtMs }
  const activePartyRooms = new Map(); // roomId -> { data, updatedAtMs }
  // `${roomType}:${roomId}` -> { viewers, sockets, recentLeaves, heartCount, sessionId, seq, eventLog, seats, seatVersion, viewersThrottleTimer, lastViewersBroadcastMs }
  const rooms = new Map();
  const authenticatedClients = new Set();
  const knownUserAvatars = new Map(); // uid -> last valid avatar string
  const pendingLiveHostDisconnectTimers = new Map(); // streamId -> Timeout
  const pendingPartyHostLeftTimers = new Map(); // roomId -> Timeout
  const pendingDiscoveryPresenceTimers = new Map(); // roomId -> Timeout
  const pendingUserDisconnectTimers = new Map(); // `${roomKey}:${uid}` -> Timeout
  // Per-room broadcast batching queues: roomKey -> { timer: Timeout | null, items: Array<{ event, excludeWs }> }
  const roomBroadcastQueues = new Map();
  // Built-in WebRTC signaling channels: channelId -> Map<uid, { ws, uid, role, mode, joinedAtMs }>
  const webrtcChannels = new Map();

  function isValidWebRtcChannelId(value) {
    return typeof value === 'string' && /^[a-zA-Z0-9:_-]{2,160}$/.test(value);
  }

  function removeSocketFromWebRtcChannel(ws, channelId) {
    if (!channelId || !ws) return;
    if (ws.webrtcChannels) {
      ws.webrtcChannels.delete(channelId);
    }
    const channel = webrtcChannels.get(channelId);
    if (!channel || !ws.uid) return;
    const entry = channel.get(ws.uid);
    if (!entry || entry.ws !== ws) return;
    channel.delete(ws.uid);
    const leaveMsg = JSON.stringify({
      type: 'webrtc:peer_left',
      channelId,
      uid: ws.uid,
      ts: Date.now(),
    });
    for (const peer of channel.values()) {
      safeRawSend(peer.ws, leaveMsg, true);
    }
    if (channel.size === 0) {
      webrtcChannels.delete(channelId);
    }
  }

  function clearHostDisconnectTimer(streamId) {
    const t = pendingLiveHostDisconnectTimers.get(streamId);
    if (t) {
      clearTimeout(t);
      pendingLiveHostDisconnectTimers.delete(streamId);
    }
  }

  function clearPartyHostLeftTimer(roomId) {
    const t = pendingPartyHostLeftTimers.get(roomId);
    if (t) {
      clearTimeout(t);
      pendingPartyHostLeftTimers.delete(roomId);
    }
  }

  function clearRoomBroadcastQueue(roomKey) {
    const q = roomBroadcastQueues.get(roomKey);
    if (!q) return;
    if (q.timer) {
      clearTimeout(q.timer);
      q.timer = null;
    }
    roomBroadcastQueues.delete(roomKey);
  }

  function clearDiscoveryPresenceTimer(roomId) {
    const t = pendingDiscoveryPresenceTimers.get(roomId);
    if (t) {
      clearTimeout(t);
      pendingDiscoveryPresenceTimers.delete(roomId);
    }
  }

  function clearPendingUserDisconnectTimer(roomKey, uid) {
    const key = `${roomKey}:${uid}`;
    const t = pendingUserDisconnectTimers.get(key);
    if (t) {
      clearTimeout(t);
      pendingUserDisconnectTimers.delete(key);
    }
  }

  function clearAllRoomDisconnectTimers(roomKey) {
    const prefix = `${roomKey}:`;
    for (const [key, timer] of Array.from(pendingUserDisconnectTimers.entries())) {
      if (key.startsWith(prefix)) {
        clearTimeout(timer);
        pendingUserDisconnectTimers.delete(key);
      }
    }
  }

  function closePartyRoomImmediately(roomId) {
    clearPartyHostLeftTimer(roomId);
    clearDiscoveryPresenceTimer(roomId);
    const hadEntry = activePartyRooms.delete(roomId);
    const roomKey = `party:${roomId}`;
    clearAllRoomDisconnectTimers(roomKey);
    clearRoomBroadcastQueue(roomKey);
    const roomObj = rooms.get(roomKey);
    if (roomObj?.viewersThrottleTimer) {
      clearTimeout(roomObj.viewersThrottleTimer);
      roomObj.viewersThrottleTimer = null;
    }
    rooms.delete(roomKey);
    if (hadEntry) {
      broadcastAll({ type: 'party:remove', roomId });
    }
  }

  function buildSoloResetPatch(now) {
    return {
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
      coHostUpdatedAtMs: now,
      lastSeenAtMs: now,
    };
  }

  function closeLiveStreamImmediately(streamId) {
    clearHostDisconnectTimer(streamId);
    const existingData = activeLiveStreams.get(streamId)?.data;
    const hadEntry = activeLiveStreams.delete(streamId);
    const roomKey = `live:${streamId}`;
    clearAllRoomDisconnectTimers(roomKey);
    clearRoomBroadcastQueue(roomKey);
    rooms.delete(roomKey);
    if (hadEntry) {
      broadcastAll({ type: 'live:remove', streamId });
    }
    const partnerStreamId = existingData?.coHostStreamId;
    if (partnerStreamId && activeLiveStreams.has(partnerStreamId)) {
      const partnerEntry = activeLiveStreams.get(partnerStreamId);
      const partnerData = partnerEntry?.data;
      if (
        partnerData &&
        (partnerData.coHostStreamId === streamId ||
          (existingData?.coHostSessionId &&
            partnerData.coHostSessionId === existingData.coHostSessionId))
      ) {
        const now = Date.now();
        const cleanedPartner = {
          ...partnerData,
          ...buildSoloResetPatch(now),
        };
        activeLiveStreams.set(partnerStreamId, { data: cleanedPartner, updatedAtMs: now });
        broadcastAll({ type: 'live:upsert', stream: cleanedPartner });
      }
    }
  }

  function selectNextActingHost(roomId, roomData, excludeUid, preferredActingHostId = null, preferredActingHostName = null) {
    const hostId = roomData?.host?.id || '';
    const viewers = getRoomViewerList(`party:${roomId}`).filter(
      (v) => v?.id && v.id !== hostId && v.id !== excludeUid
    );
    const roomState = rooms.get(`party:${roomId}`);
    const seats = Array.isArray(roomState?.seats)
      ? roomState.seats
      : Array.isArray(roomData?.seats)
        ? roomData.seats
        : [];
    const seatedUsers = seats
      .map((s) => s?.user)
      .filter((u) => u?.id && u.id !== hostId && u.id !== excludeUid);

    const candidatesById = new Map();
    for (const v of viewers) {
      candidatesById.set(v.id, v);
    }
    for (const u of seatedUsers) {
      if (!candidatesById.has(u.id)) {
        candidatesById.set(u.id, u);
      }
    }

    if (candidatesById.size === 0) return null;

    if (preferredActingHostId && candidatesById.has(preferredActingHostId)) {
      const chosen = candidatesById.get(preferredActingHostId);
      return {
        id: chosen.id,
        displayName: String(preferredActingHostName || chosen.displayName || chosen.username || 'Co-Host').slice(0, 64),
      };
    }

    // Priority 1: Online Room Moderator / Co-Host
    const modIds = Array.isArray(roomData?.moderatorIds) ? roomData.moderatorIds : [];
    for (const modId of modIds) {
      if (candidatesById.has(modId)) {
        const modUser = candidatesById.get(modId);
        return {
          id: modUser.id,
          displayName: String(modUser.displayName || modUser.username || 'Co-Host').slice(0, 64),
        };
      }
    }

    // Priority 2: Seated guest (VIP 1 or normal seat)
    if (seatedUsers.length > 0) {
      const vipSeated = seats.find((s) => Number(s.seatIndex) === 100 && s?.user?.id && s.user.id !== hostId && s.user.id !== excludeUid)?.user;
      const picked = vipSeated || seatedUsers[0];
      return {
        id: picked.id,
        displayName: String(picked.displayName || picked.username || 'Guest').slice(0, 64),
      };
    }

    // Priority 3: Earliest active viewer
    const firstViewer = viewers[0];
    return firstViewer
      ? {
          id: firstViewer.id,
          displayName: String(firstViewer.displayName || firstViewer.username || 'Guest').slice(0, 64),
        }
      : null;
  }

  function schedulePartyHostAutoClose(
    roomId,
    hostUid,
    explicitHostLeftAtMs,
    preferredActingHostId = null,
    preferredActingHostName = null
  ) {
    const entry = activePartyRooms.get(roomId);
    if (!entry || !entry.data) return;

    const now = Date.now();
    const hostLeftAtMs =
      typeof explicitHostLeftAtMs === 'number' && explicitHostLeftAtMs > 0
        ? explicitHostLeftAtMs
        : typeof entry.data.hostLeftAtMs === 'number' && entry.data.hostLeftAtMs > 0
          ? entry.data.hostLeftAtMs
          : now;

    const effectiveHostId = hostUid || entry.data.host?.id || '';
    const remainingViewers = getRoomViewerList(`party:${roomId}`).filter(
      (v) => v?.id && v.id !== effectiveHostId
    );
    const actingHost = selectNextActingHost(
      roomId,
      entry.data,
      effectiveHostId,
      preferredActingHostId || entry.data.actingHostId || null,
      preferredActingHostName || entry.data.actingHostName || null
    );

    // PARTY ROOM CONTINUITY:
    // If other viewers or seated guests are present, DO NOT auto-close the Party Room!
    // Transfer temporary management authority to the Acting Owner and keep the room active
    // until all participants leave or the Original Owner permanently closes it.
    if (remainingViewers.length > 0 || actingHost) {
      clearPartyHostLeftTimer(roomId);
      const updated = {
        ...entry.data,
        isHostPresent: false,
        ownerAway: true,
        actingHostId: actingHost?.id || null,
        actingHostName: actingHost?.displayName || null,
        hostLeftAtMs,
        autoCloseAtMs: null,
        activeViewers: Math.max(remainingViewers.length, actingHost ? 1 : 0),
        lastSeenAtMs: now,
      };
      activePartyRooms.set(roomId, { data: updated, updatedAtMs: now });
      broadcastAll({ type: 'party:upsert', room: updated });
      enqueueRoomBroadcast(`party:${roomId}`, {
        type: 'room:signal',
        roomType: 'party',
        roomId,
        senderId: effectiveHostId || 'system',
        signal: {
          type: 'party_ownership_transferred',
          ownerAway: true,
          actingHostId: actingHost?.id || null,
          actingHostName: actingHost?.displayName || null,
          hostLeftAtMs,
        },
        ts: now,
      });
      flushRoomBroadcastQueue(`party:${roomId}`);
      return;
    }

    // Room is completely empty (0 other viewers & 0 seated guests): give a 45s grace period before cleanup
    const EMPTY_ROOM_CLOSE_MS = 45_000;
    const autoCloseAtMs = hostLeftAtMs + EMPTY_ROOM_CLOSE_MS;
    const remainingMs = Math.max(0, autoCloseAtMs - now);

    const updated = {
      ...entry.data,
      isHostPresent: false,
      ownerAway: true,
      actingHostId: null,
      actingHostName: null,
      hostLeftAtMs,
      autoCloseAtMs,
      activeViewers: 0,
      lastSeenAtMs: now,
    };
    activePartyRooms.set(roomId, { data: updated, updatedAtMs: now });
    broadcastAll({ type: 'party:upsert', room: updated });

    if (remainingMs <= 0) {
      closePartyRoomImmediately(roomId);
      return;
    }

    clearPartyHostLeftTimer(roomId);
    const timer = setTimeout(() => {
      pendingPartyHostLeftTimers.delete(roomId);
      const currentEntry = activePartyRooms.get(roomId);
      if (!currentEntry) return;
      const roomKey = `party:${roomId}`;
      const currentRoom = rooms.get(roomKey);
      const ownerId = effectiveHostId || currentEntry.data?.host?.id || '';
      const hostEntry = ownerId ? currentRoom?.viewers?.get(ownerId) : null;
      const hostRejoined = Boolean(
        ownerId &&
          ((hostEntry && hostEntry.sockets.size > 0) || currentEntry.data?.isHostPresent === true)
      );
      const hasOtherParticipants = Boolean(currentRoom && currentRoom.viewers.size > 0);
      if (!hostRejoined && !hasOtherParticipants) {
        closePartyRoomImmediately(roomId);
      }
    }, remainingMs);
    pendingPartyHostLeftTimers.set(roomId, timer);
  }

  function scheduleLiveHostAutoClose(streamId, hostUid, explicitHostLeftAtMs, isNetworkDisconnect = false) {
    const entry = activeLiveStreams.get(streamId);
    if (!entry || !entry.data) return;

    const now = Date.now();
    // On unexpected network disconnect (not explicit host end), give the host a generous
    // 25s silent reconnect grace window BEFORE marking isHostPresent: false or kicking viewers!
    if (isNetworkDisconnect) {
      clearHostDisconnectTimer(streamId);
      entry.updatedAtMs = now;
      const timer = setTimeout(() => {
        pendingLiveHostDisconnectTimers.delete(streamId);
        const currentEntry = activeLiveStreams.get(streamId);
        if (!currentEntry) return;
        const currentRoom = rooms.get(`live:${streamId}`);
        const effectiveHostId = hostUid || currentEntry.data?.host?.id || '';
        const hostEntry = effectiveHostId ? currentRoom?.viewers?.get(effectiveHostId) : null;
        const hostRejoined = Boolean(
          effectiveHostId &&
            ((hostEntry && hostEntry.sockets.size > 0) ||
              (Date.now() - (Number(currentEntry.data?.lastHeartbeatMs) || 0) < LIVE_HOST_DISCONNECT_GRACE_MS))
        );
        if (!hostRejoined) {
          scheduleLiveHostAutoClose(streamId, effectiveHostId, Date.now(), false);
        }
      }, LIVE_HOST_DISCONNECT_GRACE_MS);
      pendingLiveHostDisconnectTimers.set(streamId, timer);
      return;
    }

    const hostLeftAtMs =
      typeof explicitHostLeftAtMs === 'number' && explicitHostLeftAtMs > 0
        ? explicitHostLeftAtMs
        : typeof entry.data.hostLeftAtMs === 'number' && entry.data.hostLeftAtMs > 0
          ? entry.data.hostLeftAtMs
          : now;
    const autoCloseAtMs = hostLeftAtMs + HOST_LEFT_AUTO_CLOSE_MS;
    const remainingMs = Math.max(0, autoCloseAtMs - now);

    const viewers = getRoomViewerList(`live:${streamId}`);
    const updated = {
      ...entry.data,
      isHostPresent: false,
      hostLeftAtMs,
      autoCloseAtMs,
      viewerCount: viewers.length,
      lastSeenAtMs: now,
    };
    activeLiveStreams.set(streamId, { data: updated, updatedAtMs: now });
    broadcastAll({ type: 'live:upsert', stream: updated });
    enqueueRoomBroadcast(`live:${streamId}`, {
      type: 'room:signal',
      roomType: 'live',
      roomId: streamId,
      senderId: hostUid || updated.host?.id || 'system',
      signal: { type: 'host_left', hostLeftAtMs, autoCloseAtMs },
      ts: now,
    });
    flushRoomBroadcastQueue(`live:${streamId}`);

    if (remainingMs <= 0) {
      closeLiveStreamImmediately(streamId);
      return;
    }

    clearHostDisconnectTimer(streamId);
    const timer = setTimeout(() => {
      pendingLiveHostDisconnectTimers.delete(streamId);
      const currentEntry = activeLiveStreams.get(streamId);
      if (!currentEntry) return;
      const roomKey = `live:${streamId}`;
      const currentRoom = rooms.get(roomKey);
      const effectiveHostId = hostUid || currentEntry.data?.host?.id || '';
      const hostEntry = effectiveHostId ? currentRoom?.viewers?.get(effectiveHostId) : null;
      const hostRejoined = Boolean(
        effectiveHostId &&
          ((hostEntry && hostEntry.sockets.size > 0) || currentEntry.data?.isHostPresent === true)
      );
      if (!hostRejoined) {
        closeLiveStreamImmediately(streamId);
      }
    }, remainingMs);
    pendingLiveHostDisconnectTimers.set(streamId, timer);
  }

  function removeOtherLiveStreamsForHost(hostUid, keepStreamId) {
    if (!hostUid) return;
    for (const [existingId, entry] of Array.from(activeLiveStreams.entries())) {
      if (existingId !== keepStreamId && entry.data?.host?.id === hostUid) {
        closeLiveStreamImmediately(existingId);
      }
    }
  }

  function removeOtherPartyRoomsForHost(hostUid, keepRoomId) {
    if (!hostUid) return;
    for (const [existingId, entry] of Array.from(activePartyRooms.entries())) {
      if (existingId !== keepRoomId && entry.data?.host?.id === hostUid) {
        closePartyRoomImmediately(existingId);
      }
    }
  }

  function getOrCreateRoom(roomKey) {
    let room = rooms.get(roomKey);
    if (!room) {
      room = {
        viewers: new Map(), // uid -> { profile, sockets: Set<ws>, joinSessionId, joinedAtMs }
        sockets: new Set(), // O(room_size) socket lookup
        recentLeaves: new Map(), // uid -> { joinSessionId, leftAtMs } for reconnect grace window
        heartCount: 0,
        sessionId: undefined,
        seq: 0,
        eventLog: [], // Array<{ seq: number, event: object, excludeUid: string | null, recordedAtMs: number }>
        seats: null,
        seatVersion: 0,
        participantGiftCoins: new Map(), // uid -> total accumulated gift coins for this room session
        viewersThrottleTimer: null,
        lastViewersBroadcastMs: 0,
      };
      rooms.set(roomKey, room);
    }
    return room;
  }

  function getRoomParticipantGiftCoinsObject(room) {
    const out = {};
    if (!room?.participantGiftCoins) return out;
    for (const [k, v] of room.participantGiftCoins.entries()) {
      const n = Math.max(0, Math.floor(Number(v) || 0));
      if (k && n > 0) out[k] = n;
    }
    return out;
  }

  function mergeParticipantGiftCoinsMap(room, incomingObj) {
    if (!room?.participantGiftCoins || !incomingObj || typeof incomingObj !== 'object') return false;
    let changed = false;
    let count = room.participantGiftCoins.size;
    for (const [rawKey, rawVal] of Object.entries(incomingObj)) {
      if (count >= 500 && !room.participantGiftCoins.has(rawKey)) break;
      const uidKey = typeof rawKey === 'string' ? rawKey.trim().slice(0, 128) : '';
      const val = Math.max(0, Math.floor(Number(rawVal) || 0));
      if (!uidKey || val <= 0) continue;
      const prev = room.participantGiftCoins.get(uidKey) || 0;
      if (val > prev) {
        room.participantGiftCoins.set(uidKey, val);
        if (prev === 0) count += 1;
        changed = true;
      }
    }
    return changed;
  }

  function syncSeatsWithParticipantCoins(room, seats) {
    if (!Array.isArray(seats)) return seats;
    if (!room?.participantGiftCoins) return seats;
    return seats.map((s) => {
      if (!s || typeof s !== 'object') return s;
      const seatUid = s?.user?.id;
      if (!seatUid) {
        return { ...s, receivedCoins: 0 };
      }
      const seatCoins = Math.max(0, Math.floor(Number(s.receivedCoins) || 0));
      const storedCoins = room.participantGiftCoins.get(seatUid) || 0;
      const best = Math.max(seatCoins, storedCoins);
      if (best > storedCoins) {
        room.participantGiftCoins.set(seatUid, best);
      }
      return { ...s, receivedCoins: best };
    });
  }

  function isUserSeatedInPartyRoom(roomId, uid) {
    if (!roomId || !uid) return false;
    const room = rooms.get(`party:${roomId}`);
    const activeData = activePartyRooms.get(roomId)?.data;
    const seats =
      room && Array.isArray(room.seats) && room.seats.length > 0
        ? room.seats
        : Array.isArray(activeData?.seats)
          ? activeData.seats
          : null;
    if (!seats) return false;
    return seats.some((s) => s?.user?.id === uid);
  }

  function appendRoomEventLog(room, seq, event, excludeUid = null) {
    const now = Date.now();
    room.eventLog.push({
      seq,
      event,
      excludeUid: excludeUid || null,
      recordedAtMs: now,
    });
    if (room.eventLog.length > ROOM_REPLAY_BUFFER_SIZE) {
      room.eventLog.splice(0, room.eventLog.length - ROOM_REPLAY_BUFFER_SIZE);
    }
    while (room.eventLog.length > 0 && now - room.eventLog[0].recordedAtMs > ROOM_REPLAY_MAX_AGE_MS) {
      room.eventLog.shift();
    }
  }

  function getRoomViewerCount(roomKey) {
    const room = rooms.get(roomKey);
    return room ? room.viewers.size : 0;
  }

  function getRoomViewerList(roomKey, limit = MAX_VIEWER_PROFILES_SNAPSHOT) {
    const room = rooms.get(roomKey);
    if (!room || room.viewers.size === 0) return [];
    if (room.viewers.size <= limit) {
      return Array.from(room.viewers.values()).map((entry) => entry.profile);
    }
    // Prioritize host, seated users, and top VIP/level users when capping roster for 100-500+ rooms
    const seatedIds = new Set();
    if (Array.isArray(room.seats)) {
      for (const s of room.seats) {
        if (s?.user?.id) seatedIds.add(s.user.id);
      }
    }
    const prioritized = [];
    const regular = [];
    for (const entry of room.viewers.values()) {
      const p = entry.profile;
      if (p.isHost || seatedIds.has(p.id) || (Number(p.vipTier) || 0) >= 1) {
        prioritized.push(p);
      } else {
        regular.push(p);
      }
    }
    if (prioritized.length >= limit) {
      return prioritized.slice(0, limit);
    }
    return prioritized.concat(regular.slice(0, limit - prioritized.length));
  }

  function isCriticalRoomEvent(event) {
    if (!event || typeof event !== 'object') return false;
    return (
      event.type === 'room:seat_update' ||
      event.type === 'room:gift_coins' ||
      event.type === 'room:user_joined' ||
      event.type === 'room:user_left' ||
      event.type === 'room:state_init' ||
      event.type === 'room:signal'
    );
  }

  function broadcastAll(payload, isCritical = false) {
    const raw = JSON.stringify(payload);
    for (const client of authenticatedClients) {
      if (client.readyState === 1) {
        safeRawSend(client, raw, isCritical);
      }
    }
  }

  function broadcastToRoom(roomKey, payload, excludeWs = null) {
    const room = rooms.get(roomKey);
    if (!room || room.sockets.size === 0) return;
    const raw = JSON.stringify(payload);
    const critical = isCriticalRoomEvent(payload);
    for (const client of room.sockets) {
      if (client === excludeWs) continue;
      if (client.readyState === 1) {
        safeRawSend(client, raw, critical);
      } else {
        room.sockets.delete(client);
      }
    }
  }

  function flushRoomBroadcastQueue(roomKey) {
    const queue = roomBroadcastQueues.get(roomKey);
    if (!queue) return;
    if (queue.timer) {
      clearTimeout(queue.timer);
      queue.timer = null;
    }
    roomBroadcastQueues.delete(roomKey);
    if (!queue.items.length) return;

    const sepIdx = roomKey.indexOf(':');
    const roomType = sepIdx > 0 ? roomKey.slice(0, sepIdx) : 'party';
    const roomId = sepIdx > 0 ? roomKey.slice(sepIdx + 1) : roomKey;
    const room = getOrCreateRoom(roomKey);

    // Assign contiguous monotonic sequence numbers AFTER batch coalescing is finalized
    const sequencedItems = queue.items.map((item) => {
      room.seq += 1;
      const seq = room.seq;
      const sequencedEvent = {
        ...item.event,
        ...(room.sessionId && !item.event.roomSessionId ? { roomSessionId: room.sessionId } : {}),
        seq,
      };
      appendRoomEventLog(room, seq, sequencedEvent, item.excludeWs?.uid || null);
      return {
        event: sequencedEvent,
        excludeWs: item.excludeWs || null,
      };
    });

    // Fast-path when only 1 event is queued: avoid unnecessary room:batch wrapper overhead
    if (sequencedItems.length === 1) {
      const only = sequencedItems[0];
      broadcastToRoom(roomKey, only.event, only.excludeWs);
      // Send lightweight sequence ack to excluded sender so their sequence tracker stays contiguous
      if (
        only.excludeWs &&
        only.excludeWs.supportsSequencing &&
        only.excludeWs.readyState === 1 &&
        only.excludeWs.joinedRooms?.has(roomKey)
      ) {
        safeJsonSend(only.excludeWs, {
          type: 'room:ack',
          roomType,
          roomId,
          ...(room.sessionId ? { roomSessionId: room.sessionId } : {}),
          seq: only.event.seq,
        });
      }
      return;
    }

    // Pre-serialize common full-batch packet for clients with no excluded items
    let sharedBatchRaw = null;
    const batchIsCritical = sequencedItems.some((item) => isCriticalRoomEvent(item.event));
    const allExcludedSet = new Set();
    for (const item of sequencedItems) {
      if (item.excludeWs) allExcludedSet.add(item.excludeWs);
    }

    for (const client of room.sockets) {
      if (client.readyState !== 1) {
        room.sockets.delete(client);
        continue;
      }

      if (client.supportsBatching) {
        if (!allExcludedSet.has(client)) {
          if (!sharedBatchRaw) {
            sharedBatchRaw = JSON.stringify({
              type: 'room:batch',
              roomType,
              roomId,
              events: sequencedItems.map((item) => item.event),
            });
          }
          safeRawSend(client, sharedBatchRaw, batchIsCritical);
        } else {
          const filtered = [];
          for (const item of sequencedItems) {
            if (item.excludeWs !== client) {
              filtered.push(item.event);
            } else if (client.supportsSequencing) {
              // Lightweight sequence ack keeps the sender's sequence window contiguous without echoing full payload
              filtered.push({
                type: 'room:ack',
                roomType,
                roomId,
                ...(room.sessionId ? { roomSessionId: room.sessionId } : {}),
                seq: item.event.seq,
              });
            }
          }
          if (filtered.length === 1) {
            safeJsonSend(client, filtered[0], isCriticalRoomEvent(filtered[0]));
          } else if (filtered.length > 1) {
            safeJsonSend(
              client,
              {
                type: 'room:batch',
                roomType,
                roomId,
                events: filtered,
              },
              batchIsCritical
            );
          }
        }
      } else {
        // Legacy client fallback: send each event individually
        for (const item of sequencedItems) {
          if (item.excludeWs === client) continue;
          safeJsonSend(client, item.event, isCriticalRoomEvent(item.event));
        }
      }
    }
  }

  function enqueueRoomBroadcast(roomKey, event, excludeWs = null) {
    let queue = roomBroadcastQueues.get(roomKey);
    if (!queue) {
      queue = { timer: null, items: [] };
      roomBroadcastQueues.set(roomKey, queue);
    }

    // Coalesce redundant viewer snapshots within the same batch window
    if (event.type === 'room:viewers') {
      const existingViewerIdx = queue.items.findIndex(
        (item) => item.event.type === 'room:viewers' && item.excludeWs === excludeWs
      );
      if (existingViewerIdx !== -1) {
        queue.items[existingViewerIdx] = { event, excludeWs };
      } else {
        queue.items.push({ event, excludeWs });
      }
    } else if (event.type === 'room:heart') {
      // Coalesce consecutive heart taps from the same sender in the same batch window
      const existingHeartIdx = queue.items.findIndex(
        (item) =>
          item.event.type === 'room:heart' &&
          item.event.senderId === event.senderId &&
          item.event.roomSessionId === event.roomSessionId &&
          item.excludeWs === excludeWs
      );
      if (existingHeartIdx !== -1) {
        const prev = queue.items[existingHeartIdx].event;
        const prevCount = Math.max(1, Number(prev.count) || 1);
        const nextCount = Math.max(1, Number(event.count) || 1);
        queue.items[existingHeartIdx] = {
          event: {
            ...event,
            count: Math.min(MAX_HEART_BATCH_COUNT, prevCount + nextCount),
          },
          excludeWs,
        };
      } else {
        queue.items.push({ event, excludeWs });
      }
    } else {
      queue.items.push({ event, excludeWs });
    }

    if (queue.items.length >= ROOM_BATCH_MAX_EVENTS) {
      flushRoomBroadcastQueue(roomKey);
      return;
    }

    if (!queue.timer) {
      queue.timer = setTimeout(() => {
        flushRoomBroadcastQueue(roomKey);
      }, ROOM_BATCH_WINDOW_MS);
    }
  }

  function scheduleThrottledViewersBroadcast(roomKey) {
    const room = rooms.get(roomKey);
    if (!room || room.sockets.size === 0) return;
    const sepIdx = roomKey.indexOf(':');
    const roomType = sepIdx > 0 ? roomKey.slice(0, sepIdx) : 'party';
    const roomId = sepIdx > 0 ? roomKey.slice(sepIdx + 1) : roomKey;
    const throttleMs = room.viewers.size > 20 ? VIEWERS_THROTTLE_LARGE_MS : VIEWERS_THROTTLE_SMALL_MS;
    const now = Date.now();
    const elapsed = now - (room.lastViewersBroadcastMs || 0);

    const emitSnapshot = () => {
      const currentRoom = rooms.get(roomKey);
      if (!currentRoom || currentRoom.sockets.size === 0) return;
      currentRoom.lastViewersBroadcastMs = Date.now();
      currentRoom.viewersThrottleTimer = null;
      const cappedViewers = getRoomViewerList(roomKey, MAX_VIEWER_PROFILES_SNAPSHOT);
      enqueueRoomBroadcast(roomKey, {
        type: 'room:viewers',
        roomType,
        roomId,
        count: currentRoom.viewers.size,
        viewers: cappedViewers,
      });
    };

    if (elapsed >= throttleMs && !room.viewersThrottleTimer) {
      emitSnapshot();
      return;
    }
    if (!room.viewersThrottleTimer) {
      room.viewersThrottleTimer = setTimeout(emitSnapshot, Math.max(50, throttleMs - elapsed));
    }
  }

  function syncPartyDiscoveryPresence(roomId, immediate = false) {
    const entry = activePartyRooms.get(roomId);
    if (!entry || !entry.data) return;
    const roomKey = `party:${roomId}`;
    const roomState = rooms.get(roomKey);
    const now = Date.now();
    const hostId = entry.data.host?.id || '';
    const isHostPresent = Boolean(hostId && roomState?.viewers?.has(hostId));

    if (!isHostPresent) {
      clearDiscoveryPresenceTimer(roomId);
      schedulePartyHostAutoClose(roomId, hostId);
      return;
    }

    clearPartyHostLeftTimer(roomId);
    const authoritativeSeats =
      roomState && Array.isArray(roomState.seats) && roomState.seatVersion >= (Number(entry.data.seatVersion) || 0)
        ? roomState.seats
        : Array.isArray(entry.data.seats)
          ? entry.data.seats
          : [];
    const authoritativeSeatVersion = Math.max(
      Number(entry.data.seatVersion) || 0,
      Number(roomState?.seatVersion) || 0
    );
    const viewerCount = roomState ? roomState.viewers.size : 0;

    const updated = {
      ...entry.data,
      seats: authoritativeSeats,
      ...(authoritativeSeatVersion > 0 ? { seatVersion: authoritativeSeatVersion } : {}),
      activeViewers: viewerCount,
      isHostPresent: true,
      ownerAway: false,
      actingHostId: null,
      actingHostName: null,
      hostLeftAtMs: null,
      autoCloseAtMs: null,
      lastSeenAtMs: now,
    };
    activePartyRooms.set(roomId, { data: updated, updatedAtMs: now });

    // Coalesce global discovery party:upsert broadcasts so 500 concurrent joins never cause a broadcastAll storm
    if (immediate) {
      clearDiscoveryPresenceTimer(roomId);
      broadcastAll({ type: 'party:upsert', room: updated });
      return;
    }
    if (!pendingDiscoveryPresenceTimers.has(roomId)) {
      const timer = setTimeout(() => {
        pendingDiscoveryPresenceTimers.delete(roomId);
        const latest = activePartyRooms.get(roomId)?.data;
        if (latest) {
          broadcastAll({ type: 'party:upsert', room: latest });
        }
      }, DISCOVERY_PRESENCE_THROTTLE_MS);
      pendingDiscoveryPresenceTimers.set(roomId, timer);
    }
  }

  function syncLiveDiscoveryPresence(streamId) {
    const entry = activeLiveStreams.get(streamId);
    if (!entry || !entry.data) return;
    const roomKey = `live:${streamId}`;
    const roomState = rooms.get(roomKey);
    const now = Date.now();
    const hostId = entry.data.host?.id || '';
    const viewerCount = roomState ? roomState.viewers.size : 0;
    const isHostPresent = Boolean(hostId && roomState?.viewers?.has(hostId));
    if (isHostPresent) {
      clearHostDisconnectTimer(streamId);
      const updated = {
        ...entry.data,
        viewerCount: Math.max(1, viewerCount),
        isHostPresent: true,
        hostLeftAtMs: null,
        autoCloseAtMs: null,
        lastSeenAtMs: now,
      };
      activeLiveStreams.set(streamId, { data: updated, updatedAtMs: now });
      broadcastAll({ type: 'live:upsert', stream: updated });
    } else if (entry.data.isHostPresent === false) {
      const updated = {
        ...entry.data,
        viewerCount,
        lastSeenAtMs: now,
      };
      activeLiveStreams.set(streamId, { data: updated, updatedAtMs: now });
      broadcastAll({ type: 'live:upsert', stream: updated });
    }
  }

  function pruneExpiredDiscovery() {
    const now = Date.now();
    for (const [streamId, entry] of Array.from(activeLiveStreams.entries())) {
      const data = entry.data || {};
      const hostId = data.host?.id || '';
      const hostConnected = Boolean(hostId && rooms.get(`live:${streamId}`)?.viewers?.has(hostId));
      if (hostConnected && data.isHostPresent !== false) {
        entry.updatedAtMs = now;
        continue;
      }
      const autoCloseExpired =
        (typeof data.autoCloseAtMs === 'number' && data.autoCloseAtMs > 0 && now >= data.autoCloseAtMs) ||
        (data.isHostPresent === false &&
          typeof data.hostLeftAtMs === 'number' &&
          data.hostLeftAtMs > 0 &&
          now - data.hostLeftAtMs >= HOST_LEFT_AUTO_CLOSE_MS) ||
        (data.isHostPresent === false && !data.hostLeftAtMs && !data.autoCloseAtMs);
      if (isLegacyErrorId(streamId) || autoCloseExpired || now - entry.updatedAtMs > LIVE_TTL_MS) {
        closeLiveStreamImmediately(streamId);
      }
    }
    for (const [roomId, entry] of Array.from(activePartyRooms.entries())) {
      const data = entry.data || {};
      const hostId = data.host?.id || '';
      const partyRoomState = rooms.get(`party:${roomId}`);
      const hostViewerEntry = hostId ? partyRoomState?.viewers?.get(hostId) : null;
      const isHostSocketAlive = Boolean(hostViewerEntry && hostViewerEntry.sockets.size > 0);
      const isHostInBackgroundGrace = Boolean(
        hostId &&
          data.isHostPresent !== false &&
          (pendingUserDisconnectTimers.has(`party:${roomId}:${hostId}`) ||
            (typeof data.hostBackgroundGraceUntilMs === 'number' && now < data.hostBackgroundGraceUntilMs))
      );
      const hasActiveParticipants = Boolean(partyRoomState && partyRoomState.viewers.size > 0);
      // Never prune an active party room while the host is connected, in background grace,
      // OR while other participants/viewers remain active in the room (Room Continuity).
      if ((isHostSocketAlive || isHostInBackgroundGrace) && data.isHostPresent !== false) {
        entry.updatedAtMs = now;
        continue;
      }
      if (hasActiveParticipants) {
        entry.updatedAtMs = now;
        continue;
      }
      const autoCloseExpired =
        typeof data.autoCloseAtMs === 'number' && data.autoCloseAtMs > 0 && now >= data.autoCloseAtMs;
      if (isLegacyErrorId(roomId) || autoCloseExpired || now - entry.updatedAtMs > PARTY_TTL_MS) {
        closePartyRoomImmediately(roomId);
      }
    }
    // Sweep expired reconnect grace entries to keep memory bounded
    for (const room of rooms.values()) {
      if (room.recentLeaves && room.recentLeaves.size > 0) {
        for (const [uidKey, rec] of Array.from(room.recentLeaves.entries())) {
          const expireAt =
            typeof rec.expiresAtMs === 'number' && rec.expiresAtMs > 0
              ? rec.expiresAtMs + 10_000
              : rec.leftAtMs + RECONNECT_GRACE_MS * 2;
          if (now > expireAt) {
            room.recentLeaves.delete(uidKey);
          }
        }
      }
    }
  }

  function getSnapshot() {
    pruneExpiredDiscovery();
    return {
      liveStreams: Array.from(activeLiveStreams.values()).map((e) => e.data),
      partyRooms: Array.from(activePartyRooms.values()).map((e) => e.data),
    };
  }

  function releaseUserSeatInPartyRoom(roomId, uid) {
    if (!roomId || !uid) return false;
    const roomKey = `party:${roomId}`;
    const room = rooms.get(roomKey);
    const activeEntry = activePartyRooms.get(roomId);
    const sourceSeats =
      room && Array.isArray(room.seats) && room.seats.length > 0
        ? room.seats
        : Array.isArray(activeEntry?.data?.seats)
          ? activeEntry.data.seats
          : null;
    if (!sourceSeats) return false;

    let seatReleased = false;
    const updatedSeats = sourceSeats.map((s) => {
      if (s?.user?.id === uid) {
        seatReleased = true;
        // Preserve user's room session coins in room.participantGiftCoins before clearing seat slot
        const seatCoins = Math.max(0, Math.floor(Number(s.receivedCoins) || 0));
        if (room?.participantGiftCoins && seatCoins > (room.participantGiftCoins.get(uid) || 0)) {
          room.participantGiftCoins.set(uid, seatCoins);
        }
        return {
          ...s,
          user: null,
          isMuted: false,
          isHostMuted: false,
          isSpeaking: false,
          receivedCoins: 0,
        };
      }
      return s;
    });
    if (!seatReleased) return false;

    const now = Date.now();
    const currentVer = Math.max(Number(room?.seatVersion) || 0, Number(activeEntry?.data?.seatVersion) || 0);
    const nextVersion = currentVer + 1;
    if (room) {
      room.seats = updatedSeats;
      room.seatVersion = nextVersion;
    }
    if (activeEntry && activeEntry.data) {
      const updatedRoom = {
        ...activeEntry.data,
        seats: updatedSeats,
        seatVersion: nextVersion,
        lastSeenAtMs: now,
      };
      activePartyRooms.set(roomId, { data: updatedRoom, updatedAtMs: activeEntry.updatedAtMs });
    }
    if (app?.locals?.invalidatePartyRoomCache) {
      app.locals.invalidatePartyRoomCache(roomId);
    }
    if (room) {
      enqueueRoomBroadcast(roomKey, {
        type: 'room:seat_update',
        roomType: 'party',
        roomId,
        ...(room.sessionId ? { roomSessionId: room.sessionId } : {}),
        seats: updatedSeats,
        seatVersion: nextVersion,
        updatedBy: 'server',
        ts: now,
      });
      flushRoomBroadcastQueue(roomKey);
    }
    return true;
  }

  function finalizeUserDepartureFromRoom(roomKey, uid, departedProfile, departedJoinSessionId, isExplicitLeave) {
    clearPendingUserDisconnectTimer(roomKey, uid);
    const room = rooms.get(roomKey);
    if (!room) return;

    // If user reconnected before grace timer fired, abort departure cleanly
    const currentEntry = room.viewers.get(uid);
    if (!isExplicitLeave && currentEntry && currentEntry.sockets.size > 0) {
      return;
    }

    room.viewers.delete(uid);
    // Clear recentLeaves on confirmed departure (explicit leave OR grace-expired disconnect)
    // so if they rejoin later, they get a fresh joinSessionId and play VIP entry animation once again.
    room.recentLeaves.delete(uid);

    const sepIdx = roomKey.indexOf(':');
    const roomType = sepIdx > 0 ? roomKey.slice(0, sepIdx) : 'party';
    const roomId = sepIdx > 0 ? roomKey.slice(sepIdx + 1) : roomKey;

    const seatReleased = roomType === 'party' ? releaseUserSeatInPartyRoom(roomId, uid) : false;
    const count = room.viewers.size;
    const now = Date.now();

    enqueueRoomBroadcast(roomKey, {
      type: 'room:user_left',
      roomType,
      roomId,
      userId: uid,
      displayName: departedProfile?.displayName || 'Guest',
      avatar: departedProfile?.avatar || '',
      vipTier: Number(departedProfile?.vipTier || 0),
      level: Number(departedProfile?.level || 0),
      isHost: Boolean(departedProfile?.isHost),
      joinSessionId: departedJoinSessionId,
      explicit: Boolean(isExplicitLeave),
      confirmedLeave: true,
      reason: isExplicitLeave ? 'leave' : 'disconnect',
      seatReleased,
      count,
      ts: now,
    });
    flushRoomBroadcastQueue(roomKey);

    scheduleThrottledViewersBroadcast(roomKey);

    if (roomType === 'party') {
      syncPartyDiscoveryPresence(roomId, false);
    } else if (roomType === 'live') {
      const liveEntry = activeLiveStreams.get(roomId);
      if (liveEntry && liveEntry.data?.host?.id === uid) {
        if (isExplicitLeave) {
          closeLiveStreamImmediately(roomId);
        } else {
          scheduleLiveHostAutoClose(roomId, uid);
        }
      } else if (liveEntry) {
        syncLiveDiscoveryPresence(roomId);
      }
    }

    if (room.viewers.size === 0 && room.heartCount === 0 && room.recentLeaves.size === 0 && !room.seats) {
      clearRoomBroadcastQueue(roomKey);
      if (room.viewersThrottleTimer) {
        clearTimeout(room.viewersThrottleTimer);
        room.viewersThrottleTimer = null;
      }
      rooms.delete(roomKey);
    }
  }

  function removeSocketFromRoom(ws, roomKey, isExplicitLeave = false) {
    if (!ws.joinedRooms?.has(roomKey)) return;
    ws.joinedRooms.delete(roomKey);
    const room = rooms.get(roomKey);
    if (!room) return;
    room.sockets.delete(ws);

    const uid = ws.uid;
    const entry = room.viewers.get(uid);
    if (entry) {
      entry.sockets.delete(ws);
      if (entry.sockets.size === 0) {
        const departedJoinSessionId = entry.joinSessionId;
        const departedProfile = entry.profile;

        if (isExplicitLeave) {
          finalizeUserDepartureFromRoom(roomKey, uid, departedProfile, departedJoinSessionId, true);
        } else {
          // Crisp reconnection grace windows:
          // - Foreground viewer drop: 12s grace for brief WiFi/4G handoffs, then immediate removal.
          // - Seated guest drop: 18s grace so lost-internet/closed-app guests vacate seats promptly without ghosting.
          // - Backgrounded Android participant: 45s grace if OS kills WS (while active foreground service keeps pings alive).
          const now = Date.now();
          const isBackgrounded =
            entry.presenceState === 'background' || ws.presenceState === 'background';
          const sepIdx = roomKey.indexOf(':');
          const roomType = sepIdx > 0 ? roomKey.slice(0, sepIdx) : 'party';
          const roomId = sepIdx > 0 ? roomKey.slice(sepIdx + 1) : roomKey;
          const isSeatedInParty = roomType === 'party' && isUserSeatedInPartyRoom(roomId, uid);
          const graceMs =
            roomType === 'party' && isBackgrounded
              ? BACKGROUND_RECONNECT_GRACE_MS
              : isSeatedInParty
                ? SEATED_RECONNECT_GRACE_MS
                : RECONNECT_GRACE_MS;

          entry.disconnectedAtMs = now;
          room.recentLeaves.set(uid, {
            joinSessionId: departedJoinSessionId,
            leftAtMs: now,
            expiresAtMs: now + graceMs,
            isBackgrounded,
          });
          clearPendingUserDisconnectTimer(roomKey, uid);
          const timerKey = `${roomKey}:${uid}`;
          const graceTimer = setTimeout(() => {
            pendingUserDisconnectTimers.delete(timerKey);
            finalizeUserDepartureFromRoom(roomKey, uid, departedProfile, departedJoinSessionId, false);
          }, graceMs);
          pendingUserDisconnectTimers.set(timerKey, graceTimer);

          if (roomType === 'live') {
            const liveEntry = activeLiveStreams.get(roomId);
            if (liveEntry && liveEntry.data?.host?.id === uid) {
              scheduleLiveHostAutoClose(roomId, uid, undefined, true);
            }
          } else if (roomType === 'party') {
            const partyEntry = activePartyRooms.get(roomId);
            if (partyEntry && partyEntry.data?.host?.id === uid) {
              if (isBackgrounded) {
                // HOST BACKGROUND PROTECTION:
                // Never close the room or trigger 5s auto-close when Host minimizes the app!
                clearPartyHostLeftTimer(roomId);
                partyEntry.updatedAtMs = now;
                partyEntry.data = {
                  ...partyEntry.data,
                  isHostPresent: true,
                  hostLeftAtMs: null,
                  autoCloseAtMs: null,
                  hostPresenceState: 'background',
                  hostBackgroundGraceUntilMs: now + BACKGROUND_HOST_TTL_MS,
                  lastSeenAtMs: now,
                };
              } else {
                schedulePartyHostAutoClose(roomId, uid);
              }
            }
          }
        }
      }
    }
  }

  const registry = {
    getSnapshot,
    getMetrics() {
      let totalRoomViewers = 0;
      for (const room of rooms.values()) {
        totalRoomViewers += room.viewers.size;
      }
      return {
        connectedSockets: wss.clients.size,
        authenticatedSockets: authenticatedClients.size,
        activeRooms: rooms.size,
        activePartyRooms: activePartyRooms.size,
        activeLiveStreams: activeLiveStreams.size,
        totalRoomViewers,
      };
    },
    getLiveStream(streamId) {
      pruneExpiredDiscovery();
      return activeLiveStreams.get(streamId)?.data || null;
    },
    isUserSeatedInPartyRoom,
    getPartyRoom(roomId) {
      pruneExpiredDiscovery();
      const entry = activePartyRooms.get(roomId)?.data || null;
      if (!entry) return null;
      const roomState = rooms.get(`party:${roomId}`);
      if (
        roomState &&
        Array.isArray(roomState.seats) &&
        roomState.seatVersion >= (Number(entry.seatVersion) || 0)
      ) {
        return {
          ...entry,
          seats: roomState.seats,
          seatVersion: roomState.seatVersion,
          participantGiftCoins: getRoomParticipantGiftCoinsObject(roomState),
          activeViewers: roomState.viewers.size > 0 ? roomState.viewers.size : entry.activeViewers,
        };
      }
      return entry;
    },
    upsertPartyRoom(room) {
      if (!room || !isValidId(room.id) || isLegacyErrorId(room.id)) return;
      const now = Date.now();
      const hostId = room.host?.id || activePartyRooms.get(room.id)?.data?.host?.id;
      if (hostId) {
        removeOtherPartyRoomsForHost(hostId, room.id);
      }
      const existing = activePartyRooms.get(room.id)?.data;
      const roomState = rooms.get(`party:${room.id}`);
      const existingVer = Math.max(Number(existing?.seatVersion) || 0, Number(roomState?.seatVersion) || 0);
      const incomingVer = Number(room.seatVersion) || 0;
      const incomingSeats = sanitizeSeatsArray(
        room.seats,
        knownUserAvatars,
        roomState?.seats || existing?.seats || null
      );
      const useIncomingSeats =
        Boolean(incomingSeats) && (existingVer === 0 || incomingVer >= existingVer);
      const finalSeats = useIncomingSeats
        ? incomingSeats
        : roomState?.seats || existing?.seats || [];
      const finalSeatVersion = Math.max(existingVer, incomingVer);
      if (roomState && useIncomingSeats) {
        roomState.seats = finalSeats;
        roomState.seatVersion = finalSeatVersion;
      }
      const merged = existing
        ? {
            ...existing,
            ...room,
            seats: finalSeats,
            ...(finalSeatVersion > 0 ? { seatVersion: finalSeatVersion } : {}),
            lastSeenAtMs: now,
          }
        : {
            ...room,
            seats: finalSeats,
            ...(finalSeatVersion > 0 ? { seatVersion: finalSeatVersion } : {}),
            lastSeenAtMs: now,
          };
      activePartyRooms.set(room.id, { data: merged, updatedAtMs: now });
      broadcastAll({ type: 'party:upsert', room: merged });
    },
    removePartyRoom(roomId) {
      if (!isValidId(roomId)) return;
      closePartyRoomImmediately(roomId);
    },
  };

  if (app) {
    app.locals.realtimeRegistry = registry;
  }

  async function authenticateSocket(ws, token) {
    if (!token || typeof token !== 'string') return false;
    try {
      const user = await verifyFirebaseIdToken(token);
      if (!user?.uid) return false;
      ws.uid = user.uid;
      ws.isAuthed = true;
      authenticatedClients.add(ws);
      const snap = getSnapshot();
      safeJsonSend(ws, {
        type: 'auth:ok',
        uid: user.uid,
        capabilities: {
          batching: true,
          sequencing: true,
          maxBatchSize: MAX_INCOMING_BATCH_EVENTS,
          replayBufferSize: ROOM_REPLAY_BUFFER_SIZE,
        },
        liveStreams: snap.liveStreams,
        partyRooms: snap.partyRooms,
      });
      return true;
    } catch {
      return false;
    }
  }

  function handleAuthedMessage(ws, msg) {
    if (!msg || typeof msg.type !== 'string') return;
    const uid = ws.uid;

    switch (msg.type) {
      case 'discovery:get': {
        const snap = getSnapshot();
        safeJsonSend(ws, {
          type: 'discovery:snapshot',
          liveStreams: snap.liveStreams,
          partyRooms: snap.partyRooms,
        });
        break;
      }

      case 'live:upsert': {
        const stream = msg.stream;
        if (!stream || !isValidId(stream.id) || isLegacyErrorId(stream.id)) return;
        const existing = activeLiveStreams.get(stream.id)?.data;
        const hostId = stream.host?.id || existing?.host?.id;
        if (hostId !== uid) return;
        if ((!stream.sfuSessionId && !stream.agoraChannelName) || stream.isActive === false) return;
        const now = Date.now();
        const liveViewers = getRoomViewerList(`live:${stream.id}`);
        if (stream.isHostPresent === false) {
          scheduleLiveHostAutoClose(stream.id, uid, stream.hostLeftAtMs);
          break;
        }
        clearHostDisconnectTimer(stream.id);
        removeOtherLiveStreamsForHost(uid, stream.id);

        const prevCoHostTs = Number(existing?.coHostUpdatedAtMs || 0);
        const incomingCoHostTs = Number(stream.coHostUpdatedAtMs || 0);
        const incomingExplicitlySetsCoHost = typeof stream.isCoHostConnected === 'boolean';
        const preserveExistingCoHost =
          Boolean(existing?.isCoHostConnected) &&
          (!incomingExplicitlySetsCoHost ||
            (prevCoHostTs > 0 && incomingCoHostTs > 0 && incomingCoHostTs < prevCoHostTs));

        const normalized = {
          ...(existing || {}),
          ...stream,
          ...(preserveExistingCoHost
            ? {
                liveMode: existing.liveMode,
                isCoHostConnected: existing.isCoHostConnected,
                coHost: existing.coHost,
                coHostStreamId: existing.coHostStreamId,
                coHostSessionId: existing.coHostSessionId,
                coHostRole: existing.coHostRole,
                isPkMatchActive: existing.isPkMatchActive,
                isPK: existing.isPK,
                pkStatus: existing.pkStatus,
                pkMatchId: existing.pkMatchId,
                pkStartedAtMs: existing.pkStartedAtMs,
                pkEndsAtMs: existing.pkEndsAtMs,
                pkLeftScore: existing.pkLeftScore,
                pkRightScore: existing.pkRightScore,
                pkHostAId: existing.pkHostAId,
                pkHostBId: existing.pkHostBId,
                pkHostAStreamId: existing.pkHostAStreamId,
                pkHostBStreamId: existing.pkHostBStreamId,
                coHostUpdatedAtMs: existing.coHostUpdatedAtMs,
              }
            : {}),
          isActive: true,
          isHostPresent: true,
          hostLeftAtMs: null,
          autoCloseAtMs: null,
          viewerCount:
            liveViewers.length > 0
              ? liveViewers.length
              : Math.max(1, Number(stream.viewerCount) || 1),
          host: { ...(existing?.host || {}), ...(stream.host || {}), id: uid },
          lastHeartbeatMs: now,
          lastSeenAtMs: now,
        };

        // Shared PK / 1v1 Session Single-Source-of-Truth Reconciliation across BOTH connected hosts
        if (normalized.isCoHostConnected === true && normalized.coHostStreamId) {
          const partnerId = String(normalized.coHostStreamId);
          const partnerEntry = activeLiveStreams.get(partnerId);
          if (partnerEntry?.data && partnerEntry.data.isActive !== false) {
            const pData = partnerEntry.data;
            const sharedSessionId = String(
              normalized.coHostSessionId || pData.coHostSessionId || `cohost_${stream.id}_${partnerId}`
            );
            const pkStillRunning = (d) =>
              Boolean(d?.isPkMatchActive && d?.pkMatchId && (!d?.pkEndsAtMs || Number(d.pkEndsAtMs) > now));
            const selfPk = pkStillRunning(normalized);
            const partnerPk = pkStillRunning(pData);
            const sharedPkActive =
              incomingExplicitlySetsCoHost && normalized.isPkMatchActive === false && incomingCoHostTs >= Number(pData.coHostUpdatedAtMs || 0)
                ? false
                : selfPk || partnerPk;
            const pkSource = selfPk ? normalized : partnerPk ? pData : normalized;
            const sameMatch =
              Boolean(normalized.pkMatchId) && normalized.pkMatchId === pData.pkMatchId;
            const syncedLeftScore = sharedPkActive
              ? sameMatch
                ? Math.max(Number(normalized.pkLeftScore || 0), Number(pData.pkLeftScore || 0))
                : Number(pkSource.pkLeftScore || 0)
              : 0;
            const syncedRightScore = sharedPkActive
              ? sameMatch
                ? Math.max(Number(normalized.pkRightScore || 0), Number(pData.pkRightScore || 0))
                : Number(pkSource.pkRightScore || 0)
              : 0;
            const selfRole = normalized.coHostRole === 'hostB' ? 'hostB' : 'hostA';
            const partnerRole = selfRole === 'hostA' ? 'hostB' : 'hostA';
            const sharedPkFields = {
              liveMode: sharedPkActive ? 'pk' : '1v1',
              isCoHostConnected: true,
              coHostSessionId: sharedSessionId,
              isPkMatchActive: sharedPkActive,
              isPK: sharedPkActive,
              pkStatus: sharedPkActive ? 'active' : 'connected',
              pkMatchId: sharedPkActive ? pkSource.pkMatchId || null : null,
              pkStartedAtMs: sharedPkActive ? pkSource.pkStartedAtMs || null : null,
              pkEndsAtMs: sharedPkActive ? pkSource.pkEndsAtMs || null : null,
              pkLeftScore: syncedLeftScore,
              pkRightScore: syncedRightScore,
              pkHostAId: sharedPkActive ? pkSource.pkHostAId || null : null,
              pkHostBId: sharedPkActive ? pkSource.pkHostBId || null : null,
              pkHostAStreamId: sharedPkActive ? pkSource.pkHostAStreamId || null : null,
              pkHostBStreamId: sharedPkActive ? pkSource.pkHostBStreamId || null : null,
              coHostUpdatedAtMs: Math.max(now, prevCoHostTs, incomingCoHostTs, Number(pData.coHostUpdatedAtMs || 0)),
            };

            Object.assign(normalized, sharedPkFields, {
              coHostRole: selfRole,
              coHostStreamId: partnerId,
              coHost: normalized.coHost?.id ? normalized.coHost : pData.host,
            });

            const syncedPartner = {
              ...pData,
              ...sharedPkFields,
              coHostRole: partnerRole,
              coHostStreamId: stream.id,
              coHost: normalized.host,
              lastSeenAtMs: Math.max(Number(pData.lastSeenAtMs || 0), now),
            };
            activeLiveStreams.set(partnerId, { data: syncedPartner, updatedAtMs: now });
            broadcastAll({ type: 'live:upsert', stream: syncedPartner });
          }
        } else if (
          stream.isCoHostConnected === false &&
          existing?.isCoHostConnected === true &&
          existing?.coHostStreamId
        ) {
          const prevPartnerId = String(existing.coHostStreamId);
          const prevPartnerEntry = activeLiveStreams.get(prevPartnerId);
          if (
            prevPartnerEntry?.data &&
            (prevPartnerEntry.data.coHostStreamId === stream.id ||
              (existing.coHostSessionId &&
                prevPartnerEntry.data.coHostSessionId === existing.coHostSessionId))
          ) {
            const cleanedPartner = {
              ...prevPartnerEntry.data,
              ...buildSoloResetPatch(now),
            };
            activeLiveStreams.set(prevPartnerId, { data: cleanedPartner, updatedAtMs: now });
            broadcastAll({ type: 'live:upsert', stream: cleanedPartner });
          }
        }

        activeLiveStreams.set(stream.id, { data: normalized, updatedAtMs: now });
        broadcastAll({ type: 'live:upsert', stream: normalized });
        break;
      }

      case 'live:remove': {
        const streamId = msg.streamId;
        if (!isValidId(streamId)) return;
        const existing = activeLiveStreams.get(streamId)?.data;
        if (existing && existing.host?.id && existing.host.id !== uid) return;
        closeLiveStreamImmediately(streamId);
        break;
      }

      case 'party:upsert': {
        const rawRoom = msg.room;
        if (!rawRoom || !isValidId(rawRoom.id) || isLegacyErrorId(rawRoom.id) || rawRoom.isActive === false) return;
        const room = { ...rawRoom };
        delete room.password;
        delete room.roomPassword;
        delete room.passwordHash;
        delete room.passwordSalt;
        const existing = activePartyRooms.get(room.id)?.data;
        const now = Date.now();
        const roomKey = `party:${room.id}`;
        const roomState = rooms.get(roomKey);
        const liveViewerCount = roomState ? roomState.viewers.size : 0;
        const incomingSessionId = typeof room.sessionId === 'string' && isValidId(room.sessionId) ? room.sessionId : undefined;
        if (incomingSessionId) {
          const targetRoom = getOrCreateRoom(roomKey);
          if (targetRoom.sessionId && targetRoom.sessionId !== incomingSessionId) {
            targetRoom.heartCount = 0;
            targetRoom.seq = 0;
            targetRoom.eventLog = [];
            targetRoom.seats = null;
            targetRoom.seatVersion = 0;
            targetRoom.recentLeaves.clear();
          }
          targetRoom.sessionId = incomingSessionId;
        }
        const currentAuthSeatVersion = Math.max(
          Number(existing?.seatVersion) || 0,
          Number(roomState?.seatVersion) || 0
        );
        const currentAuthSeats =
          roomState?.seats && (Number(roomState.seatVersion) || 0) >= (Number(existing?.seatVersion) || 0)
            ? roomState.seats
            : existing?.seats || [];
        const incomingSeats = sanitizeSeatsArray(room.seats, knownUserAvatars, currentAuthSeats);
        const incomingSeatVersion = Math.max(0, Math.floor(Number(room.seatVersion) || 0));

        if (!existing) {
          if (room.host?.id !== uid) return;
          if (room.isHostPresent === false) return;
          clearPartyHostLeftTimer(room.id);
          removeOtherPartyRoomsForHost(uid, room.id);
          const initSeats = incomingSeats || [];
          const targetRoom = getOrCreateRoom(roomKey);
          if (initSeats.length > 0 && incomingSeatVersion >= targetRoom.seatVersion) {
            targetRoom.seats = initSeats;
            targetRoom.seatVersion = incomingSeatVersion;
          }
          const normalized = {
            ...room,
            seats: targetRoom.seats || initSeats,
            ...(Math.max(targetRoom.seatVersion, incomingSeatVersion) > 0
              ? { seatVersion: Math.max(targetRoom.seatVersion, incomingSeatVersion) }
              : {}),
            isActive: true,
            isHostPresent: true,
            hostLeftAtMs: null,
            autoCloseAtMs: null,
            activeViewers:
              liveViewerCount > 0
                ? liveViewerCount
                : typeof room.activeViewers === 'number'
                  ? Math.max(1, Math.floor(room.activeViewers))
                  : 1,
            lastSeenAtMs: now,
          };
          activePartyRooms.set(room.id, { data: normalized, updatedAtMs: now });
          broadcastAll({ type: 'party:upsert', room: normalized });
        } else if (existing.host?.id === uid) {
          if (room.isHostPresent === false) {
            schedulePartyHostAutoClose(
              room.id,
              uid,
              room.hostLeftAtMs,
              room.actingHostId || null,
              room.actingHostName || null
            );
            break;
          }
          const wasOwnerAway = existing.isHostPresent === false || existing.ownerAway === true;
          clearPartyHostLeftTimer(room.id);
          removeOtherPartyRoomsForHost(uid, room.id);
          if (wasOwnerAway) {
            enqueueRoomBroadcast(roomKey, {
              type: 'room:signal',
              roomType: 'party',
              roomId: room.id,
              senderId: uid,
              signal: {
                type: 'party_owner_returned',
                hostId: uid,
                hostName: existing.host?.displayName || room.host?.displayName || 'Host',
              },
              ts: now,
            });
            flushRoomBroadcastQueue(roomKey);
          }
          const isNewHostSession = Boolean(
            typeof room.sessionId === 'string' &&
              room.sessionId.trim() &&
              existing.sessionId &&
              room.sessionId !== existing.sessionId
          );
          if (isNewHostSession && roomState) {
            roomState.participantGiftCoins.clear();
            roomState.sessionId = room.sessionId;
            roomState.seatVersion = 0;
            roomState.seats = null;
          }
          // Strict monotonic seatVersion guard: never allow stale host heartbeats to wipe seated users!
          const allowSeatsOverwrite =
            Boolean(incomingSeats) &&
            (isNewHostSession || currentAuthSeatVersion === 0 || incomingSeatVersion >= currentAuthSeatVersion);
          const finalSeats = allowSeatsOverwrite ? incomingSeats : currentAuthSeats;
          const finalSeatVersion = isNewHostSession
            ? Math.max(0, incomingSeatVersion)
            : Math.max(currentAuthSeatVersion, incomingSeatVersion);
          if (roomState && allowSeatsOverwrite) {
            roomState.seats = finalSeats;
            roomState.seatVersion = finalSeatVersion;
          }
          const preservedCoins = isNewHostSession
            ? {}
            : roomState
              ? getRoomParticipantGiftCoinsObject(roomState)
              : existing.participantGiftCoins || {};
          // Monotonic background reconciliation so partial/older host heartbeats never wipe live custom backgrounds
          const existingBgTs = Number(existing.backgroundUpdatedAtMs || 0);
          const incomingBgTs = Number(room.backgroundUpdatedAtMs || 0);
          const hasIncomingBgField =
            room.backgroundTheme !== undefined || room.customBackgroundUrl !== undefined;
          const keepExistingBg =
            !isNewHostSession &&
            existingBgTs > 0 &&
            (!hasIncomingBgField || (incomingBgTs > 0 && incomingBgTs < existingBgTs) || (incomingBgTs === 0 && hasIncomingBgField));
          const resolvedBgTheme = keepExistingBg
            ? existing.backgroundTheme
            : room.backgroundTheme !== undefined
              ? room.backgroundTheme
              : existing.backgroundTheme;
          const resolvedCustomBg = keepExistingBg
            ? existing.customBackgroundUrl
            : room.customBackgroundUrl !== undefined
              ? room.customBackgroundUrl
              : existing.customBackgroundUrl;
          const resolvedBgTs = isNewHostSession
            ? Math.max(0, incomingBgTs)
            : Math.max(existingBgTs, incomingBgTs);

          const normalized = {
            ...existing,
            ...room,
            ...(resolvedBgTheme !== undefined ? { backgroundTheme: resolvedBgTheme } : {}),
            ...(resolvedCustomBg !== undefined ? { customBackgroundUrl: resolvedCustomBg } : {}),
            ...(resolvedBgTs > 0 ? { backgroundUpdatedAtMs: resolvedBgTs } : {}),
            seats: finalSeats,
            participantGiftCoins: preservedCoins,
            ...(finalSeatVersion > 0 ? { seatVersion: finalSeatVersion } : {}),
            isActive: true,
            isHostPresent: true,
            ownerAway: false,
            actingHostId: null,
            actingHostName: null,
            hostLeftAtMs: null,
            autoCloseAtMs: null,
            activeViewers:
              liveViewerCount > 0
                ? liveViewerCount
                : typeof room.activeViewers === 'number'
                  ? Math.max(1, Math.floor(room.activeViewers))
                  : 1,
            lastSeenAtMs: now,
          };
          activePartyRooms.set(room.id, { data: normalized, updatedAtMs: now });
          broadcastAll({ type: 'party:upsert', room: normalized });
        } else {
          // Allow Acting Owner and Room Moderators to manage room appearance/music/metadata,
          // and allow bounded monotonic seat/viewer sync from active participants.
          if (existing.autoCloseAtMs && now >= existing.autoCloseAtMs) {
            break;
          }
          const isActingOwner = Boolean(
            existing.isHostPresent === false &&
              existing.actingHostId &&
              existing.actingHostId === uid
          );
          const isRoomModerator = Boolean(
            Array.isArray(existing.moderatorIds) && existing.moderatorIds.includes(uid)
          );
          if (existing.isHostPresent === false && !isActingOwner && !isRoomModerator) {
            // Regular guests may still sync monotonic seats while room stays open under an Acting Owner
            if (!existing.ownerAway) {
              break;
            }
          }
          const partial = { ...existing };
          let changed = false;
          if (isActingOwner || isRoomModerator) {
            if (typeof room.title === 'string' && room.title.trim()) {
              const nextTitle = room.title.trim().slice(0, 60);
              if (nextTitle !== partial.title) {
                partial.title = nextTitle;
                changed = true;
              }
            }
            if (typeof room.announcement === 'string') {
              const nextAnn = room.announcement.slice(0, 240);
              if (nextAnn !== partial.announcement) {
                partial.announcement = nextAnn;
                changed = true;
              }
            }
            const managedKeys = [
              'isMusicPlaying',
              'musicTrack',
              'musicTrackIndex',
              'musicStartedAtMs',
              'musicPositionSec',
              'musicQueue',
              'musicLoop',
              'musicUpdatedBy',
              'nowPlaying',
              'backgroundTheme',
              'customBackgroundUrl',
              'backgroundUpdatedAtMs',
              'seatTheme',
              ...(isActingOwner ? ['allSeatsLocked'] : []),
            ];
            const existingBgTs = Number(partial.backgroundUpdatedAtMs || 0);
            const incomingBgTs = Number(room.backgroundUpdatedAtMs || 0);
            for (const key of managedKeys) {
              if (
                (key === 'backgroundTheme' || key === 'customBackgroundUrl' || key === 'backgroundUpdatedAtMs') &&
                existingBgTs > 0 &&
                incomingBgTs > 0 &&
                incomingBgTs < existingBgTs
              ) {
                continue;
              }
              if (room[key] !== undefined && room[key] !== partial[key]) {
                partial[key] = room[key];
                changed = true;
              }
            }
            if (isActingOwner) {
              // Refresh heartbeat so room stays alive while Acting Owner is managing it
              partial.lastSeenAtMs = now;
              changed = true;
            }
          }
          if (incomingSeats && incomingSeatVersion > currentAuthSeatVersion) {
            partial.seats = incomingSeats;
            partial.seatVersion = incomingSeatVersion;
            if (roomState) {
              roomState.seats = incomingSeats;
              roomState.seatVersion = incomingSeatVersion;
            }
            changed = true;
          }
          if (typeof room.activeViewers === 'number' && liveViewerCount === 0) {
            const nextCount = Math.max(0, Math.floor(room.activeViewers));
            if (nextCount !== partial.activeViewers) {
              partial.activeViewers = nextCount;
              changed = true;
            }
          }
          if (changed) {
            const nextUpdatedAtMs = isActingOwner
              ? now
              : activePartyRooms.get(room.id)?.updatedAtMs || now;
            activePartyRooms.set(room.id, { data: partial, updatedAtMs: nextUpdatedAtMs });
            broadcastAll({ type: 'party:upsert', room: partial });
          }
        }
        break;
      }

      case 'room:seat_update': {
        const roomType = msg.roomType === 'party' ? 'party' : null;
        const roomId = msg.roomId;
        if (!roomType || !isValidId(roomId)) return;
        const roomKey = `party:${roomId}`;
        const room = getOrCreateRoom(roomKey);
        const existingPartySeats = room.seats || activePartyRooms.get(roomId)?.data?.seats || null;
        const cleanSeats = sanitizeSeatsArray(msg.seats, knownUserAvatars, existingPartySeats);
        if (!cleanSeats) return;
        const incomingVersion = Math.max(0, Math.floor(Number(msg.seatVersion) || 0));

        // Enforce strict monotonic seatVersion to eliminate race overwrites & disappearing users.
        // Reject stale OR unversioned (0) snapshots when server already holds a newer version or active seats.
        const serverHasSeated = Array.isArray(room.seats) && room.seats.some((s) => Boolean(s?.user?.id));
        const incomingHasSeated = cleanSeats.some((s) => Boolean(s?.user?.id));
        if (
          (room.seatVersion > 0 && incomingVersion < room.seatVersion) ||
          (incomingVersion === 0 && serverHasSeated && !incomingHasSeated)
        ) {
          // Reply directly to the stale sender with the authoritative seats so they self-heal immediately
          safeJsonSend(ws, {
            type: 'room:seat_update',
            roomType: 'party',
            roomId,
            ...(room.sessionId ? { roomSessionId: room.sessionId } : {}),
            seats: room.seats || [],
            seatVersion: room.seatVersion,
            updatedBy: 'server',
            ts: Date.now(),
          });
          return;
        }

        const nextVersion = incomingVersion > 0 ? Math.max(room.seatVersion, incomingVersion) : room.seatVersion + 1;
        const syncedSeats = syncSeatsWithParticipantCoins(room, cleanSeats);
        room.seats = syncedSeats;
        room.seatVersion = nextVersion;

        // Keep discovery store & backend cache synchronized immediately
        const activeEntry = activePartyRooms.get(roomId);
        const now = Date.now();
        const coinsSnapshot = getRoomParticipantGiftCoinsObject(room);
        if (activeEntry && activeEntry.data) {
          const updatedRoom = {
            ...activeEntry.data,
            seats: syncedSeats,
            seatVersion: nextVersion,
            ...(Object.keys(coinsSnapshot).length > 0 ? { participantGiftCoins: coinsSnapshot } : {}),
            lastSeenAtMs: now,
          };
          activePartyRooms.set(roomId, { data: updatedRoom, updatedAtMs: activeEntry.updatedAtMs });
        }
        if (app?.locals?.invalidatePartyRoomCache) {
          app.locals.invalidatePartyRoomCache(roomId);
        }

        const seatEvent = {
          type: 'room:seat_update',
          roomType: 'party',
          roomId,
          ...(room.sessionId ? { roomSessionId: room.sessionId } : {}),
          seats: syncedSeats,
          seatVersion: nextVersion,
          ...(Object.keys(coinsSnapshot).length > 0 ? { participantGiftCoins: coinsSnapshot } : {}),
          updatedBy: uid,
          ts: now,
        };
        // Enqueue and flush immediately for sub-50ms real-time seat synchronization across all viewers
        enqueueRoomBroadcast(roomKey, seatEvent, ws);
        flushRoomBroadcastQueue(roomKey);
        break;
      }

      case 'room:gift_coins': {
        const roomType = msg.roomType === 'party' ? 'party' : null;
        const roomId = msg.roomId;
        if (!roomType || !isValidId(roomId)) return;
        const roomKey = `party:${roomId}`;
        const room = getOrCreateRoom(roomKey);
        const incomingSessionId =
          typeof msg.roomSessionId === 'string' && isValidId(msg.roomSessionId)
            ? msg.roomSessionId
            : undefined;
        if (incomingSessionId && room.sessionId && incomingSessionId !== room.sessionId) {
          return;
        }

        let updated = false;
        if (Array.isArray(msg.deltas)) {
          const maxItems = Math.min(msg.deltas.length, 25);
          for (let i = 0; i < maxItems; i += 1) {
            const item = msg.deltas[i];
            const targetUid = typeof item?.userId === 'string' ? item.userId.trim().slice(0, 128) : '';
            const delta = Math.floor(Number(item?.deltaCoins) || 0);
            if (!targetUid || delta <= 0 || delta > 50_000_000) continue;
            const prev = room.participantGiftCoins.get(targetUid) || 0;
            room.participantGiftCoins.set(targetUid, prev + delta);
            updated = true;
          }
        }
        if (msg.participantGiftCoins && typeof msg.participantGiftCoins === 'object') {
          if (mergeParticipantGiftCoinsMap(room, msg.participantGiftCoins)) {
            updated = true;
          }
        }
        if (!updated) return;

        const now = Date.now();
        const coinsSnapshot = getRoomParticipantGiftCoinsObject(room);
        if (Array.isArray(room.seats)) {
          room.seats = syncSeatsWithParticipantCoins(room, room.seats);
        }
        const activeEntry = activePartyRooms.get(roomId);
        if (activeEntry && activeEntry.data) {
          activePartyRooms.set(roomId, {
            data: {
              ...activeEntry.data,
              participantGiftCoins: coinsSnapshot,
              ...(Array.isArray(room.seats) ? { seats: room.seats } : {}),
              lastSeenAtMs: now,
            },
            updatedAtMs: activeEntry.updatedAtMs,
          });
        }

        enqueueRoomBroadcast(roomKey, {
          type: 'room:gift_coins',
          roomType: 'party',
          roomId,
          ...(room.sessionId ? { roomSessionId: room.sessionId } : {}),
          participantGiftCoins: coinsSnapshot,
          updatedBy: uid,
          ts: now,
        });
        flushRoomBroadcastQueue(roomKey);
        break;
      }

      case 'party:remove': {
        const roomId = msg.roomId;
        if (!isValidId(roomId)) return;
        const existing = activePartyRooms.get(roomId)?.data;
        if (existing && existing.host?.id && existing.host.id !== uid) return;
        closePartyRoomImmediately(roomId);
        break;
      }

      case 'room:join': {
        const roomType = msg.roomType === 'live' || msg.roomType === 'party' ? msg.roomType : null;
        const roomId = msg.roomId;
        if (!roomType || !isValidId(roomId)) return;
        if (roomType === 'party') {
          const partyMeta = activePartyRooms.get(roomId)?.data;
          const privacyStore = app?.locals?.partyPrivacyStore;
          const requiresPrivacyCheck =
            partyMeta?.isPrivate === true || Boolean(privacyStore?.getPrivacyStatus?.(roomId)?.isPrivate);
          if (requiresPrivacyCheck) {
            const accessToken = typeof msg.accessToken === 'string' ? msg.accessToken.trim() : undefined;
            const allowed = privacyStore
              ? privacyStore.hasAccess({
                  roomId,
                  uid,
                  accessToken,
                  hostIdHint: partyMeta?.host?.id,
                })
              : partyMeta?.host?.id === uid;
            if (!allowed) {
              safeJsonSend(ws, {
                type: 'room:access_denied',
                roomType,
                roomId,
                code: 'PRIVATE_ROOM_PASSWORD_REQUIRED',
                error: 'Room password verification required.',
              });
              return;
            }
          }
        }
        const roomKey = `${roomType}:${roomId}`;
        const room = getOrCreateRoom(roomKey);
        const incomingSessionId =
          roomType === 'party' && typeof msg.roomSessionId === 'string' && isValidId(msg.roomSessionId)
            ? msg.roomSessionId
            : undefined;
        let sessionWasReset = false;
        if (incomingSessionId && room.sessionId !== incomingSessionId) {
          room.heartCount = 0;
          room.seq = 0;
          room.eventLog = [];
          room.seats = null;
          room.seatVersion = 0;
          room.participantGiftCoins.clear();
          room.recentLeaves.clear();
          room.sessionId = incomingSessionId;
          sessionWasReset = true;
          const activePartyEntry = activePartyRooms.get(roomId);
          if (activePartyEntry?.data && activePartyEntry.data.sessionId !== incomingSessionId) {
            activePartyRooms.set(roomId, {
              data: {
                ...activePartyEntry.data,
                sessionId: incomingSessionId,
                participantGiftCoins: {},
              },
              updatedAtMs: activePartyEntry.updatedAtMs,
            });
          }
        }
        if (!sessionWasReset && typeof msg.initialHeartCount === 'number' && msg.initialHeartCount > room.heartCount) {
          room.heartCount = Math.floor(msg.initialHeartCount);
        }

        ws.joinedRooms.add(roomKey);
        room.sockets.add(ws);
        // Cancel any pending unintentional disconnect grace timer for this user in this room
        clearPendingUserDisconnectTimer(roomKey, uid);
        const now = Date.now();
        const incomingPresenceState = msg.presenceState === 'background' ? 'background' : 'foreground';
        ws.presenceState = incomingPresenceState;
        const profile = sanitizeViewerProfile(uid, msg.profile || {}, knownUserAvatars);
        let viewerEntry = room.viewers.get(uid);
        let isGenuineNewJoin = false;
        let joinSessionId = '';

        if (!viewerEntry) {
          const recentLeave = room.recentLeaves.get(uid);
          const recentExpireAt = recentLeave
            ? typeof recentLeave.expiresAtMs === 'number' && recentLeave.expiresAtMs > 0
              ? recentLeave.expiresAtMs
              : recentLeave.leftAtMs + RECONNECT_GRACE_MS
            : 0;
          if (recentLeave && now <= recentExpireAt) {
            // Reconnect inside grace window (foreground or background):
            // reuse exact joinSessionId so VIP entry animation NEVER replays!
            joinSessionId = recentLeave.joinSessionId;
            room.recentLeaves.delete(uid);
            isGenuineNewJoin = false;
          } else {
            room.recentLeaves.delete(uid);
            joinSessionId = `js_${now}_${Math.random().toString(36).slice(2, 8)}`;
            isGenuineNewJoin = true;
          }
          viewerEntry = {
            profile: { ...profile, joinSessionId },
            sockets: new Set([ws]),
            joinSessionId,
            joinedAtMs: now,
            disconnectedAtMs: null,
            presenceState: incomingPresenceState,
            backgroundedAtMs: incomingPresenceState === 'background' ? now : null,
          };
          room.viewers.set(uid, viewerEntry);
        } else {
          joinSessionId = viewerEntry.joinSessionId;
          room.recentLeaves.delete(uid);
          viewerEntry.profile = { ...viewerEntry.profile, ...profile, joinSessionId };
          viewerEntry.sockets.add(ws);
          viewerEntry.disconnectedAtMs = null;
          viewerEntry.presenceState = incomingPresenceState;
          viewerEntry.backgroundedAtMs = incomingPresenceState === 'background' ? now : null;
          isGenuineNewJoin = false;
        }

        if (roomType === 'live') {
          clearHostDisconnectTimer(roomId);
        } else if (roomType === 'party') {
          const activePartyEntry = activePartyRooms.get(roomId);
          if (activePartyEntry?.data && activePartyEntry.data.host?.id === uid) {
            clearPartyHostLeftTimer(roomId);
            activePartyEntry.updatedAtMs = now;
            activePartyEntry.data = {
              ...activePartyEntry.data,
              isHostPresent: true,
              hostLeftAtMs: null,
              autoCloseAtMs: null,
              hostPresenceState: incomingPresenceState,
              hostBackgroundGraceUntilMs: null,
              lastSeenAtMs: now,
            };
          }
        }

        const count = room.viewers.size;
        const viewers = getRoomViewerList(roomKey, MAX_VIEWER_PROFILES_SNAPSHOT);

        // Hydrate authoritative seats for room:state_init
        const activePartyMeta = roomType === 'party' ? activePartyRooms.get(roomId)?.data : null;
        const initSeats =
          roomType === 'party'
            ? room.seats && room.seatVersion >= (Number(activePartyMeta?.seatVersion) || 0)
              ? room.seats
              : Array.isArray(activePartyMeta?.seats)
                ? activePartyMeta.seats
                : undefined
            : undefined;
        const initSeatVersion =
          roomType === 'party'
            ? Math.max(Number(room.seatVersion) || 0, Number(activePartyMeta?.seatVersion) || 0)
            : 0;

        // If reconnecting with a known lastSeq in the same session, include recent missed events
        const clientLastSeq = Number(msg.lastSeq);
        let replayEvents;
        if (
          !sessionWasReset &&
          Number.isFinite(clientLastSeq) &&
          clientLastSeq >= 0 &&
          clientLastSeq < room.seq &&
          room.eventLog.length > 0
        ) {
          const missed = [];
          for (const entry of room.eventLog) {
            if (entry.seq <= clientLastSeq) continue;
            if (now - entry.recordedAtMs > ROOM_RECONNECT_REPLAY_AGE_MS) continue;
            if (entry.excludeUid && entry.excludeUid === uid) continue;
            // Skip redundant full viewer dumps & historical user_joined replays on reconnect
            if (entry.event.type === 'room:viewers' || entry.event.type === 'room:user_joined') continue;
            missed.push(entry.event);
            if (missed.length >= MAX_SYNC_RESPONSE_EVENTS) break;
          }
          if (missed.length > 0) {
            replayEvents = missed;
          }
        }

        if (
          roomType === 'party' &&
          !sessionWasReset &&
          activePartyMeta?.participantGiftCoins &&
          (!activePartyMeta.sessionId || !room.sessionId || activePartyMeta.sessionId === room.sessionId)
        ) {
          mergeParticipantGiftCoinsMap(room, activePartyMeta.participantGiftCoins);
        }
        const initCoins = roomType === 'party' ? getRoomParticipantGiftCoinsObject(room) : undefined;
        safeJsonSend(ws, {
          type: 'room:state_init',
          roomType,
          roomId,
          ...(room.sessionId ? { roomSessionId: room.sessionId } : {}),
          joinSessionId,
          isReconnect: !isGenuineNewJoin,
          seq: room.seq,
          heartCount: room.heartCount,
          viewers,
          count,
          ...(initSeats ? { seats: syncSeatsWithParticipantCoins(room, initSeats), seatVersion: initSeatVersion } : {}),
          ...(initCoins && Object.keys(initCoins).length > 0 ? { participantGiftCoins: initCoins } : {}),
          ...(replayEvents ? { replayEvents } : {}),
        });

        // Emit lightweight room:user_joined ONLY when user genuinely entered (never on reconnect/seat change/refresh)
        if (isGenuineNewJoin) {
          enqueueRoomBroadcast(
            roomKey,
            {
              type: 'room:user_joined',
              roomType,
              roomId,
              joinSessionId,
              user: viewerEntry.profile,
              count,
              ts: now,
            },
            ws
          );
        }

        // Throttled compatibility roster broadcast (never floods 500x150KB on high join bursts)
        scheduleThrottledViewersBroadcast(roomKey);

        if (roomType === 'party') {
          syncPartyDiscoveryPresence(roomId, false);
        } else if (roomType === 'live') {
          syncLiveDiscoveryPresence(roomId);
          // Immediately push cached active Guests' RTC metadata so late-joining Viewers/Host/Guests
          // subscribe to Guest audio & video in <50ms without waiting on Firestore or round-trip requests.
          if (room.guestRtcByUserId && room.guestRtcByUserId.size > 0) {
            const GUEST_RTC_TTL_MS = 120_000;
            for (const [guestUid, entry] of room.guestRtcByUserId.entries()) {
              if (!entry || now - entry.updatedAtMs > GUEST_RTC_TTL_MS) {
                room.guestRtcByUserId.delete(guestUid);
                continue;
              }
              if (guestUid === uid) continue;
              safeJsonSend(ws, {
                type: 'room:signal',
                roomType: 'live',
                roomId,
                senderId: guestUid,
                signal: entry.signal,
                ts: entry.updatedAtMs,
              });
            }
          }
        }
        break;
      }

      case 'room:sync_request': {
        const roomType = msg.roomType === 'live' || msg.roomType === 'party' ? msg.roomType : null;
        const roomId = msg.roomId;
        if (!roomType || !isValidId(roomId)) return;
        const roomKey = `${roomType}:${roomId}`;
        if (!ws.joinedRooms?.has(roomKey)) return;

        // Flush any currently buffered items so replay range reflects latest server state
        flushRoomBroadcastQueue(roomKey);

        const room = rooms.get(roomKey);
        if (!room) return;

        const incomingSessionId =
          roomType === 'party' && typeof msg.roomSessionId === 'string' && isValidId(msg.roomSessionId)
            ? msg.roomSessionId
            : undefined;
        const sessionMismatch = Boolean(incomingSessionId && room.sessionId && incomingSessionId !== room.sessionId);

        const fromSeq = Math.max(1, Math.floor(Number(msg.fromSeq) || 1));
        const rawToSeq = Number(msg.toSeq);
        const toSeq = Number.isFinite(rawToSeq) && rawToSeq >= fromSeq ? Math.min(room.seq, Math.floor(rawToSeq)) : room.seq;

        const now = Date.now();
        while (room.eventLog.length > 0 && now - room.eventLog[0].recordedAtMs > ROOM_REPLAY_MAX_AGE_MS) {
          room.eventLog.shift();
        }

        const earliestBufferedSeq = room.eventLog.length > 0 ? room.eventLog[0].seq : room.seq + 1;
        const snapshotRequired =
          sessionMismatch ||
          fromSeq > room.seq ||
          (toSeq >= fromSeq && fromSeq < earliestBufferedSeq) ||
          toSeq - fromSeq + 1 > MAX_SYNC_RESPONSE_EVENTS;

        const recoveredEvents = [];
        if (!sessionMismatch) {
          for (const entry of room.eventLog) {
            if (entry.seq < fromSeq || entry.seq > toSeq) continue;
            if (entry.excludeUid && entry.excludeUid === uid) {
              recoveredEvents.push({
                type: 'room:ack',
                roomType,
                roomId,
                ...(room.sessionId ? { roomSessionId: room.sessionId } : {}),
                seq: entry.seq,
              });
            } else {
              recoveredEvents.push(entry.event);
            }
            if (recoveredEvents.length >= MAX_SYNC_RESPONSE_EVENTS) break;
          }
        }

        const viewers = snapshotRequired ? getRoomViewerList(roomKey, MAX_VIEWER_PROFILES_SNAPSHOT) : undefined;
        const activePartyMeta = roomType === 'party' ? activePartyRooms.get(roomId)?.data : null;
        const syncSeats =
          snapshotRequired && roomType === 'party'
            ? room.seats && room.seatVersion >= (Number(activePartyMeta?.seatVersion) || 0)
              ? room.seats
              : Array.isArray(activePartyMeta?.seats)
                ? activePartyMeta.seats
                : undefined
            : undefined;
        const syncSeatVersion =
          roomType === 'party'
            ? Math.max(Number(room.seatVersion) || 0, Number(activePartyMeta?.seatVersion) || 0)
            : 0;
        const syncCoins = roomType === 'party' ? getRoomParticipantGiftCoinsObject(room) : undefined;
        safeJsonSend(ws, {
          type: 'room:sync_response',
          roomType,
          roomId,
          ...(room.sessionId ? { roomSessionId: room.sessionId } : {}),
          fromSeq,
          toSeq,
          currentSeq: room.seq,
          snapshotRequired,
          ...(snapshotRequired
            ? {
                heartCount: room.heartCount,
                viewers,
                count: room.viewers.size,
                ...(syncSeats ? { seats: syncSeatsWithParticipantCoins(room, syncSeats), seatVersion: syncSeatVersion } : {}),
                ...(syncCoins && Object.keys(syncCoins).length > 0 ? { participantGiftCoins: syncCoins } : {}),
              }
            : {}),
          events: recoveredEvents,
        });
        break;
      }

      case 'room:presence_state': {
        const roomType = msg.roomType === 'live' || msg.roomType === 'party' ? msg.roomType : null;
        const roomId = msg.roomId;
        const nextState = msg.state === 'background' ? 'background' : 'foreground';
        if (!roomType || !isValidId(roomId)) return;
        const roomKey = `${roomType}:${roomId}`;
        ws.presenceState = nextState;
        const room = rooms.get(roomKey);
        const now = Date.now();
        if (room) {
          const viewerEntry = room.viewers.get(uid);
          if (viewerEntry) {
            viewerEntry.presenceState = nextState;
            viewerEntry.backgroundedAtMs = nextState === 'background' ? now : null;
          }
        }
        if (roomType === 'party') {
          const partyEntry = activePartyRooms.get(roomId);
          if (partyEntry?.data && partyEntry.data.host?.id === uid) {
            clearPartyHostLeftTimer(roomId);
            partyEntry.updatedAtMs = now;
            partyEntry.data = {
              ...partyEntry.data,
              isHostPresent: true,
              hostLeftAtMs: null,
              autoCloseAtMs: null,
              hostPresenceState: nextState,
              hostBackgroundGraceUntilMs: nextState === 'background' ? now + BACKGROUND_HOST_TTL_MS : null,
              lastSeenAtMs: now,
            };
          }
        }
        break;
      }

      case 'room:leave': {
        const roomType = msg.roomType === 'live' || msg.roomType === 'party' ? msg.roomType : null;
        const roomId = msg.roomId;
        if (!roomType || !isValidId(roomId)) return;
        removeSocketFromRoom(ws, `${roomType}:${roomId}`, true);
        break;
      }

      case 'room:heart': {
        const roomType = msg.roomType === 'live' || msg.roomType === 'party' ? msg.roomType : null;
        const roomId = msg.roomId;
        if (!roomType || !isValidId(roomId)) return;
        const roomKey = `${roomType}:${roomId}`;
        const room = getOrCreateRoom(roomKey);
        const incomingSessionId =
          roomType === 'party' && typeof msg.roomSessionId === 'string' && isValidId(msg.roomSessionId)
            ? msg.roomSessionId
            : undefined;
        if (incomingSessionId && room.sessionId && incomingSessionId !== room.sessionId) {
          break;
        }
        const rawCount = Number(msg.count);
        const delta =
          Number.isFinite(rawCount) && rawCount > 1
            ? Math.min(MAX_HEART_BATCH_COUNT, Math.floor(rawCount))
            : 1;
        room.heartCount += delta;
        const eventPayload = {
          type: 'room:heart',
          roomType,
          roomId,
          ...(room.sessionId ? { roomSessionId: room.sessionId } : {}),
          senderId: uid,
          heartCount: room.heartCount,
          count: delta,
          eventId: `ws_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
          createdAtMs: Date.now(),
        };
        enqueueRoomBroadcast(roomKey, eventPayload);
        break;
      }

      case 'room:signal': {
        const roomType = msg.roomType === 'live' || msg.roomType === 'party' ? msg.roomType : null;
        const roomId = msg.roomId;
        if (!roomType || !isValidId(roomId) || !msg.signal || typeof msg.signal !== 'object') return;
        const roomKey = `${roomType}:${roomId}`;
        const now = Date.now();
        // Keep authoritative server Party Room metadata synced on live background changes
        // so both active viewers AND late joiners immediately receive the custom background!
        if (roomType === 'party' && msg.signal.type === 'party_background_sync') {
          const activeEntry = activePartyRooms.get(roomId);
          if (activeEntry && activeEntry.data) {
            const d = activeEntry.data;
            const isAuthorized =
              d.host?.id === uid ||
              (d.isHostPresent === false && d.actingHostId === uid) ||
              (Array.isArray(d.moderatorIds) && d.moderatorIds.includes(uid));
            if (isAuthorized) {
              const rawCustomUrl =
                typeof msg.signal.customBackgroundUrl === 'string'
                  ? msg.signal.customBackgroundUrl.trim()
                  : undefined;
              const safeCustomUrl =
                rawCustomUrl === undefined
                  ? d.customBackgroundUrl
                  : rawCustomUrl === '' ||
                      rawCustomUrl.startsWith('https://') ||
                      rawCustomUrl.startsWith('/uploads/party-backgrounds/')
                    ? rawCustomUrl.slice(0, 2048)
                    : d.customBackgroundUrl;
              const nextTheme =
                typeof msg.signal.backgroundTheme === 'string' && msg.signal.backgroundTheme.trim()
                  ? msg.signal.backgroundTheme.trim().slice(0, 64)
                  : d.backgroundTheme;
              const nextBgTs = Math.max(
                now,
                Number(msg.signal.updatedAtMs || 0),
                Number(d.backgroundUpdatedAtMs || 0)
              );
              const updatedData = {
                ...d,
                backgroundTheme: nextTheme,
                customBackgroundUrl: safeCustomUrl || '',
                backgroundUpdatedAtMs: nextBgTs,
                lastSeenAtMs: now,
              };
              activePartyRooms.set(roomId, { data: updatedData, updatedAtMs: activeEntry.updatedAtMs });
              if (app?.locals?.invalidatePartyRoomCache) {
                app.locals.invalidatePartyRoomCache(roomId);
              }
              broadcastAll({ type: 'party:upsert', room: updatedData });
            }
          }
        }
        const sigType = typeof msg.signal.type === 'string' ? msg.signal.type : '';
        if (roomType === 'live') {
          const liveRoom = rooms.get(roomKey);
          if (liveRoom) {
            if (!liveRoom.guestRtcByUserId) {
              liveRoom.guestRtcByUserId = new Map();
            }
            if (sigType === 'multi_guest_rtc_ready' && msg.signal.userId) {
              const targetGuestUid = String(msg.signal.userId);
              if (targetGuestUid === uid) {
                liveRoom.guestRtcByUserId.set(targetGuestUid, {
                  signal: { ...msg.signal, userId: targetGuestUid },
                  updatedAtMs: now,
                });
              }
            } else if (sigType === 'multi_guest_media_state' && msg.signal.userId) {
              const targetGuestUid = String(msg.signal.userId);
              const existing = liveRoom.guestRtcByUserId.get(targetGuestUid);
              if (existing && existing.signal) {
                existing.signal = {
                  ...existing.signal,
                  ...(typeof msg.signal.isMicOn === 'boolean' ? { isMicOn: msg.signal.isMicOn } : {}),
                  ...(typeof msg.signal.isVideoOn === 'boolean' ? { isVideoOn: msg.signal.isVideoOn } : {}),
                  sentAtMs: now,
                };
                existing.updatedAtMs = now;
              }
            } else if (sigType === 'multi_guest_left' && msg.signal.userId) {
              liveRoom.guestRtcByUserId.delete(String(msg.signal.userId));
            } else if (sigType === 'multi_guest_rtc_sync_request') {
              // Immediately serve cached active guest RTC entries directly to requester
              const GUEST_RTC_TTL_MS = 120_000;
              for (const [guestUid, entry] of liveRoom.guestRtcByUserId.entries()) {
                if (!entry || now - entry.updatedAtMs > GUEST_RTC_TTL_MS) {
                  liveRoom.guestRtcByUserId.delete(guestUid);
                  continue;
                }
                if (guestUid === uid) continue;
                safeJsonSend(ws, {
                  type: 'room:signal',
                  roomType: 'live',
                  roomId,
                  senderId: guestUid,
                  signal: entry.signal,
                  ts: entry.updatedAtMs,
                });
              }
            }
          }
        }
        enqueueRoomBroadcast(
          roomKey,
          {
            type: 'room:signal',
            roomType,
            roomId,
            senderId: uid,
            signal: msg.signal,
            ts: now,
          },
          ws
        );
        if (
          sigType === 'party_background_sync' ||
          sigType.startsWith('multi_guest_')
        ) {
          flushRoomBroadcastQueue(roomKey);
        }
        break;
      }

      case 'webrtc:join': {
        const channelId = msg.channelId;
        if (!isValidWebRtcChannelId(channelId)) return;
        const mode = msg.mode === 'party' ? 'party' : 'live';
        const role = msg.role === 'publisher' ? 'publisher' : 'subscriber';
        let channel = webrtcChannels.get(channelId);
        if (!channel) {
          channel = new Map();
          webrtcChannels.set(channelId, channel);
        }
        const joinedAtMs = Date.now();
        channel.set(uid, { ws, uid, role, mode, joinedAtMs });
        if (!ws.webrtcChannels) ws.webrtcChannels = new Set();
        ws.webrtcChannels.add(channelId);

        const peers = [];
        const peerJoinedRaw = JSON.stringify({
          type: 'webrtc:peer_joined',
          channelId,
          peer: { uid, role, mode, joinedAtMs },
          ts: joinedAtMs,
        });
        for (const [peerUid, peerEntry] of channel.entries()) {
          if (peerUid === uid) continue;
          if (!peerEntry.ws || peerEntry.ws.readyState !== 1) {
            channel.delete(peerUid);
            continue;
          }
          peers.push({
            uid: peerEntry.uid,
            role: peerEntry.role,
            mode: peerEntry.mode,
            joinedAtMs: peerEntry.joinedAtMs,
          });
          safeRawSend(peerEntry.ws, peerJoinedRaw, true);
        }
        safeJsonSend(ws, {
          type: 'webrtc:peers',
          channelId,
          mode,
          peers,
          ts: joinedAtMs,
        });
        break;
      }

      case 'webrtc:role_update': {
        const channelId = msg.channelId;
        if (!isValidWebRtcChannelId(channelId)) return;
        const role = msg.role === 'publisher' ? 'publisher' : 'subscriber';
        const channel = webrtcChannels.get(channelId);
        if (!channel) return;
        const selfEntry = channel.get(uid);
        if (!selfEntry) return;
        selfEntry.role = role;
        const updateRaw = JSON.stringify({
          type: 'webrtc:peer_role',
          channelId,
          uid,
          role,
          ts: Date.now(),
        });
        for (const [peerUid, peerEntry] of channel.entries()) {
          if (peerUid === uid) continue;
          safeRawSend(peerEntry.ws, updateRaw, true);
        }
        break;
      }

      case 'webrtc:signal': {
        const channelId = msg.channelId;
        const targetUserId = typeof msg.targetUserId === 'string' ? msg.targetUserId.trim() : '';
        const signalType = typeof msg.signalType === 'string' ? msg.signalType : '';
        if (!isValidWebRtcChannelId(channelId) || !isValidId(targetUserId) || !signalType) return;
        if (
          signalType !== 'offer' &&
          signalType !== 'answer' &&
          signalType !== 'ice' &&
          signalType !== 'media_state' &&
          signalType !== 'renegotiate'
        ) {
          return;
        }
        const channel = webrtcChannels.get(channelId);
        if (!channel) return;
        const targetPeer = channel.get(targetUserId);
        if (!targetPeer || !targetPeer.ws || targetPeer.ws.readyState !== 1) return;
        safeJsonSend(targetPeer.ws, {
          type: 'webrtc:signal',
          channelId,
          fromUserId: uid,
          signalType,
          ...(msg.sdp ? { sdp: msg.sdp } : {}),
          ...(msg.candidate ? { candidate: msg.candidate } : {}),
          ...(msg.meta && typeof msg.meta === 'object' ? { meta: msg.meta } : {}),
          ts: Date.now(),
        });
        break;
      }

      case 'webrtc:leave': {
        const channelId = msg.channelId;
        if (!isValidWebRtcChannelId(channelId)) return;
        removeSocketFromWebRtcChannel(ws, channelId);
        break;
      }

      default:
        break;
    }
  }

  function handleMessage(ws, raw) {
    let msg;
    try {
      msg = JSON.parse(String(raw));
    } catch {
      return;
    }
    if (!msg || typeof msg.type !== 'string') return;

    ws.isAlive = true;
    ws.missedPongs = 0;
    if (msg.type === 'ping') {
      safeJsonSend(ws, { type: 'pong', ts: Date.now() });
      return;
    }

    if (!ws.isAuthed) {
      if (msg.type === 'auth' && typeof msg.token === 'string') {
        authenticateSocket(ws, msg.token).then((ok) => {
          if (!ok) {
            try {
              ws.close(4001, 'Unauthorized');
            } catch {
              // ignore
            }
          }
        });
      }
      return;
    }

    if (msg.type === 'ws:batch' && Array.isArray(msg.events)) {
      const limit = Math.min(msg.events.length, MAX_INCOMING_BATCH_EVENTS);
      for (let i = 0; i < limit; i += 1) {
        const subEvent = msg.events[i];
        if (subEvent && typeof subEvent === 'object' && subEvent.type !== 'ws:batch') {
          handleAuthedMessage(ws, subEvent);
        }
      }
      return;
    }

    handleAuthedMessage(ws, msg);
  }

  wss.on('connection', (ws, _req, initialToken, supportsBatching = false, supportsSequencing = false) => {
    ws.isAlive = true;
    ws.missedPongs = 0;
    ws.presenceState = 'foreground';
    ws.isAuthed = false;
    ws.uid = null;
    ws.joinedRooms = new Set();
    ws.webrtcChannels = new Set();
    ws.supportsBatching = Boolean(supportsBatching);
    ws.supportsSequencing = Boolean(supportsSequencing);

    ws.on('pong', () => {
      ws.isAlive = true;
      ws.missedPongs = 0;
    });

    ws.on('message', (data) => handleMessage(ws, data));

    ws.on('close', () => {
      authenticatedClients.delete(ws);
      const disconnectedUid = ws.uid;
      const wasBackgrounded = ws.presenceState === 'background';
      const joinedWebRtc = Array.from(ws.webrtcChannels || []);
      for (const chId of joinedWebRtc) {
        removeSocketFromWebRtcChannel(ws, chId);
      }
      const joined = Array.from(ws.joinedRooms || []);
      for (const roomKey of joined) {
        removeSocketFromRoom(ws, roomKey, false);
      }
      // Also sweep any host-owned room/stream whose host socket dropped before/without room:join
      if (disconnectedUid) {
        const now = Date.now();
        for (const [roomId, entry] of Array.from(activePartyRooms.entries())) {
          if (entry.data?.host?.id === disconnectedUid) {
            const roomState = rooms.get(`party:${roomId}`);
            const hostEntry = roomState?.viewers?.get(disconnectedUid);
            const hasActiveGrace = pendingUserDisconnectTimers.has(`party:${roomId}:${disconnectedUid}`);
            const isHostBgProtected =
              wasBackgrounded ||
              hostEntry?.presenceState === 'background' ||
              entry.data?.hostPresenceState === 'background' ||
              (typeof entry.data?.hostBackgroundGraceUntilMs === 'number' &&
                now < entry.data.hostBackgroundGraceUntilMs);
            if ((!hostEntry || hostEntry.sockets.size === 0) && !isHostBgProtected && !hasActiveGrace) {
              schedulePartyHostAutoClose(roomId, disconnectedUid);
            }
          }
        }
        for (const [streamId, entry] of Array.from(activeLiveStreams.entries())) {
          if (entry.data?.host?.id === disconnectedUid) {
            const roomState = rooms.get(`live:${streamId}`);
            const hostEntry = roomState?.viewers?.get(disconnectedUid);
            const hasActiveGrace = pendingLiveHostDisconnectTimers.has(streamId);
            if ((!hostEntry || hostEntry.sockets.size === 0) && !hasActiveGrace) {
              scheduleLiveHostAutoClose(streamId, disconnectedUid, undefined, true);
            }
          }
        }
      }
    });

    if (initialToken) {
      authenticateSocket(ws, initialToken).then((ok) => {
        if (!ok) {
          try {
            ws.close(4001, 'Unauthorized');
          } catch {
            // ignore
          }
        }
      });
    } else {
      const authTimeout = setTimeout(() => {
        if (!ws.isAuthed) {
          try {
            ws.close(4001, 'Auth timeout');
          } catch {
            // ignore
          }
        }
      }, 10_000);
      ws.once('close', () => clearTimeout(authTimeout));
    }
  });

  httpServer.on('upgrade', (request, socket, head) => {
    try {
      const url = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);
      if (url.pathname !== '/ws') {
        return; // Let other handlers (if any) ignore or handle
      }
      const token = url.searchParams.get('token') || '';
      const supportsBatching = url.searchParams.get('batch') === '1';
      const supportsSequencing = url.searchParams.get('seq') === '1';
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request, token, supportsBatching, supportsSequencing);
      });
    } catch {
      socket.destroy();
    }
  });

  const discoveryPruneInterval = setInterval(() => {
    pruneExpiredDiscovery();
  }, DISCOVERY_PRUNE_INTERVAL_MS);

  const pingInterval = setInterval(() => {
    pruneExpiredDiscovery();
    for (const ws of wss.clients) {
      if (ws.isAlive === false) {
        ws.missedPongs = (ws.missedPongs || 0) + 1;
        const maxAllowedMisses =
          ws.presenceState === 'background'
            ? MAX_BACKGROUND_MISSED_PONGS
            : MAX_FOREGROUND_MISSED_PONGS;
        if (ws.missedPongs >= maxAllowedMisses) {
          try {
            ws.terminate();
          } catch {
            // ignore
          }
          continue;
        }
      }
      ws.isAlive = false;
      try {
        ws.ping();
      } catch {
        // ignore
      }
    }
  }, HEARTBEAT_INTERVAL_MS);

  wss.on('close', () => {
    clearInterval(discoveryPruneInterval);
    clearInterval(pingInterval);
    for (const timer of pendingLiveHostDisconnectTimers.values()) {
      clearTimeout(timer);
    }
    pendingLiveHostDisconnectTimers.clear();
    for (const timer of pendingPartyHostLeftTimers.values()) {
      clearTimeout(timer);
    }
    pendingPartyHostLeftTimers.clear();
    for (const timer of pendingDiscoveryPresenceTimers.values()) {
      clearTimeout(timer);
    }
    pendingDiscoveryPresenceTimers.clear();
    for (const timer of pendingUserDisconnectTimers.values()) {
      clearTimeout(timer);
    }
    pendingUserDisconnectTimers.clear();
    for (const roomObj of rooms.values()) {
      if (roomObj.viewersThrottleTimer) {
        clearTimeout(roomObj.viewersThrottleTimer);
        roomObj.viewersThrottleTimer = null;
      }
    }
    for (const roomKey of Array.from(roomBroadcastQueues.keys())) {
      clearRoomBroadcastQueue(roomKey);
    }
  });

  return { wss, registry };
}
