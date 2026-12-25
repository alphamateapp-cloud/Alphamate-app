import { auth, registerPartySeatSyncPublisher } from './firebase';

const PRODUCTION_API_URL = 'https://api.alphamate.app';
const RECONNECT_BASE_MS = 700;
const RECONNECT_MAX_MS = 9000;
const HEARTBEAT_MS = 8000;
const ZOMBIE_SOCKET_TIMEOUT_MS = 38000;
const BACKGROUND_ZOMBIE_SOCKET_TIMEOUT_MS = 70000;
const CONNECT_HANDSHAKE_TIMEOUT_MS = 18000;
const OUTBOX_TTL_MS = 60000;

export interface RealtimeViewerProfile {
  id: string;
  uniqueId?: string;
  username?: string;
  displayName: string;
  avatar: string;
  level?: number;
  vipTier?: number;
  countryFlag?: string;
  isVerified?: boolean;
  isHost?: boolean;
  joinedAtMs?: number;
  joinSessionId?: string;
}

export type DiscoveryEvent =
  | { type: 'discovery:snapshot'; liveStreams: any[]; partyRooms: any[] }
  | { type: 'live:upsert'; stream: any }
  | { type: 'live:remove'; streamId: string }
  | { type: 'party:upsert'; room: any }
  | { type: 'party:remove'; roomId: string };

export type RoomSocketEvent =
  | {
      type: 'room:state_init';
      roomType: 'live' | 'party';
      roomId: string;
      roomSessionId?: string;
      joinSessionId?: string;
      isReconnect?: boolean;
      seq?: number;
      heartCount: number;
      viewers: RealtimeViewerProfile[];
      count: number;
      seats?: any[];
      seatVersion?: number;
      participantGiftCoins?: Record<string, number>;
      replayEvents?: RoomSocketEvent[];
    }
  | {
      type: 'room:viewers';
      roomType: 'live' | 'party';
      roomId: string;
      roomSessionId?: string;
      seq?: number;
      viewers: RealtimeViewerProfile[];
      count: number;
    }
  | {
      type: 'room:user_joined';
      roomType: 'live' | 'party';
      roomId: string;
      roomSessionId?: string;
      seq?: number;
      joinSessionId: string;
      user: RealtimeViewerProfile;
      count: number;
      ts: number;
    }
  | {
      type: 'room:user_left';
      roomType: 'live' | 'party';
      roomId: string;
      roomSessionId?: string;
      seq?: number;
      userId: string;
      displayName?: string;
      avatar?: string;
      vipTier?: number;
      level?: number;
      isHost?: boolean;
      joinSessionId?: string;
      explicit?: boolean;
      confirmedLeave?: boolean;
      reason?: 'leave' | 'disconnect';
      seatReleased?: boolean;
      count: number;
      ts: number;
    }
  | {
      type: 'room:seat_update';
      roomType: 'party';
      roomId: string;
      roomSessionId?: string;
      seq?: number;
      seats: any[];
      seatVersion: number;
      participantGiftCoins?: Record<string, number>;
      updatedBy: string;
      ts: number;
    }
  | {
      type: 'room:gift_coins';
      roomType: 'party';
      roomId: string;
      roomSessionId?: string;
      seq?: number;
      participantGiftCoins: Record<string, number>;
      updatedBy: string;
      ts: number;
    }
  | {
      type: 'room:heart';
      roomType: 'live' | 'party';
      roomId: string;
      roomSessionId?: string;
      seq?: number;
      senderId: string;
      heartCount: number;
      count?: number;
      eventId: string;
      createdAtMs: number;
    }
  | {
      type: 'room:signal';
      roomType: 'live' | 'party';
      roomId: string;
      roomSessionId?: string;
      seq?: number;
      senderId: string;
      signal: Record<string, any>;
      ts: number;
    }
  | {
      type: 'room:ack';
      roomType: 'live' | 'party';
      roomId: string;
      roomSessionId?: string;
      seq: number;
    }
  | {
      type: 'room:sync_response';
      roomType: 'live' | 'party';
      roomId: string;
      roomSessionId?: string;
      fromSeq: number;
      toSeq: number;
      currentSeq: number;
      snapshotRequired: boolean;
      heartCount?: number;
      viewers?: RealtimeViewerProfile[];
      count?: number;
      seats?: any[];
      seatVersion?: number;
      participantGiftCoins?: Record<string, number>;
      events: RoomSocketEvent[];
    }
  | {
      type: 'room:access_denied';
      roomType: 'live' | 'party';
      roomId: string;
      roomSessionId?: string;
      code?: string;
      error?: string;
    };

export interface RoomBatchSocketEvent {
  type: 'room:batch';
  roomType: 'live' | 'party';
  roomId: string;
  events: RoomSocketEvent[];
}

export interface WebRtcPeerInfo {
  uid: string;
  role: 'publisher' | 'subscriber';
  mode: 'live' | 'party';
  joinedAtMs?: number;
}

export type WebRtcSocketEvent =
  | {
      type: 'webrtc:peers';
      channelId: string;
      mode: 'live' | 'party';
      peers: WebRtcPeerInfo[];
      ts: number;
    }
  | {
      type: 'webrtc:peer_joined';
      channelId: string;
      peer: WebRtcPeerInfo;
      ts: number;
    }
  | {
      type: 'webrtc:peer_role';
      channelId: string;
      uid: string;
      role: 'publisher' | 'subscriber';
      ts: number;
    }
  | {
      type: 'webrtc:peer_left';
      channelId: string;
      uid: string;
      ts: number;
    }
  | {
      type: 'webrtc:signal';
      channelId: string;
      fromUserId: string;
      signalType: 'offer' | 'answer' | 'ice' | 'media_state' | 'renegotiate';
      sdp?: RTCSessionDescriptionInit;
      candidate?: RTCIceCandidateInit;
      meta?: Record<string, any>;
      ts: number;
    };

function resolveBackendHttpBase(): string {
  const envUrl = ((import.meta as any).env?.VITE_RAILWAY_API_URL || '').trim();
  if (envUrl && !envUrl.includes('YOUR-RAILWAY-DOMAIN') && /^https?:\/\//i.test(envUrl)) {
    try {
      const parsed = new URL(envUrl);
      const host = parsed.hostname.toLowerCase();
      if (host !== 'localhost' && host !== '127.0.0.1' && host !== 'alphamate.app' && host !== 'www.alphamate.app') {
        return envUrl.replace(/\/$/, '');
      }
    } catch {
      // fall through
    }
  }
  return PRODUCTION_API_URL;
}

function buildWebSocketUrl(idToken: string): string {
  const httpBase = resolveBackendHttpBase();
  const wsBase = httpBase.replace(/^https:\/\//i, 'wss://').replace(/^http:\/\//i, 'ws://');
  return `${wsBase}/ws?token=${encodeURIComponent(idToken)}&batch=1&seq=1`;
}

class RealtimeSocketService {
  private ws: WebSocket | null = null;
  private isAuthed = false;
  private supportsServerBatching = false;
  private supportsServerSequencing = false;
  private maxServerBatchSize = 40;
  private isConnecting = false;
  private manuallyDisconnected = false;
  private reconnectAttempts = 0;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private pingTimer: ReturnType<typeof setInterval> | null = null;
  private connectTimeoutTimer: ReturnType<typeof setTimeout> | null = null;
  private lastServerActivityAt = 0;
  private networkListenersBound = false;
  private connectionListeners = new Set<(status: 'connected' | 'disconnected') => void>();

  private emitConnectionChange(status: 'connected' | 'disconnected'): void {
    this.connectionListeners.forEach((cb) => {
      try {
        cb(status);
      } catch {
        // ignore listener errors
      }
    });
  }

  public onConnectionChange(cb: (status: 'connected' | 'disconnected') => void): () => void {
    this.connectionListeners.add(cb);
    return () => {
      this.connectionListeners.delete(cb);
    };
  }

  private activeJoinedRoom: {
    roomType: 'live' | 'party';
    roomId: string;
    profile: RealtimeViewerProfile;
    initialHeartCount?: number;
    roomSessionId?: string;
    accessToken?: string;
  } | null = null;
  private activeRoomPresenceState: 'foreground' | 'background' = 'foreground';

  private lastRoomSeqByKey = new Map<string, number>();
  private pendingOutbox: Array<{ payload: Record<string, any>; queuedAtMs: number }> = [];
  private discoveryListeners = new Set<(event: DiscoveryEvent) => void>();
  private rtcConfigListeners = new Set<(config: any) => void>();
  private roomListeners = new Map<string, Set<(event: RoomSocketEvent) => void>>();
  private roomBatchListeners = new Map<string, Set<(events: RoomSocketEvent[]) => void>>();
  private webrtcListeners = new Map<string, Set<(event: WebRtcSocketEvent) => void>>();
  private activeWebRtcChannels = new Map<string, { mode: 'live' | 'party'; role: 'publisher' | 'subscriber' }>();

  constructor() {
    this.bindNetworkRecoveryListeners();
  }

  public isServerBatchingSupported(): boolean {
    return this.supportsServerBatching;
  }

  public isServerSequencingSupported(): boolean {
    return this.supportsServerSequencing;
  }

  public updateRoomLastSeq(roomType: 'live' | 'party', roomId: string, seq: number): void {
    if (!roomId || !Number.isFinite(seq) || seq < 0) return;
    this.lastRoomSeqByKey.set(`${roomType}:${roomId}`, Math.floor(seq));
  }

  private bindNetworkRecoveryListeners(): void {
    if (this.networkListenersBound || typeof window === 'undefined') return;
    this.networkListenersBound = true;

    const recoverNow = () => {
      if (this.manuallyDisconnected || !auth.currentUser) return;
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
      const zombieLimitMs =
        this.activeRoomPresenceState === 'background'
          ? BACKGROUND_ZOMBIE_SOCKET_TIMEOUT_MS
          : ZOMBIE_SOCKET_TIMEOUT_MS;
      const isZombie =
        this.ws &&
        this.ws.readyState === WebSocket.OPEN &&
        this.lastServerActivityAt > 0 &&
        Date.now() - this.lastServerActivityAt > zombieLimitMs;
      if (!this.ws || this.ws.readyState !== WebSocket.OPEN || !this.isAuthed || isZombie) {
        void this.forceReconnect();
      } else {
        this.sendRaw({ type: 'ping' });
        // Re-sync room sequence/seats after foreground return if inside an active Party Room
        if (this.activeJoinedRoom?.roomType === 'party') {
          const roomKey = `party:${this.activeJoinedRoom.roomId}`;
          const lastSeq = this.lastRoomSeqByKey.get(roomKey) ?? 0;
          this.requestRoomSync(
            'party',
            this.activeJoinedRoom.roomId,
            Math.max(1, lastSeq + 1),
            Math.max(1, lastSeq + 60),
            lastSeq,
            this.activeJoinedRoom.roomSessionId
          );
        }
      }
    };

    const notifyGracefulPageExit = () => {
      if (!this.activeJoinedRoom) return;
      if (this.ws && this.ws.readyState === WebSocket.OPEN && this.isAuthed) {
        try {
          // CRITICAL: For Party Rooms, pagehide/beforeunload occurs on Android app-switch/minimize!
          // NEVER send explicit room:leave on backgrounding — instead signal presenceState='background'
          // so seats, audio, and host ownership stay 100% protected while minimized.
          if (this.activeJoinedRoom.roomType === 'party') {
            this.activeRoomPresenceState = 'background';
            this.ws.send(
              JSON.stringify({
                type: 'room:presence_state',
                roomType: 'party',
                roomId: this.activeJoinedRoom.roomId,
                state: 'background',
                isHost: Boolean(this.activeJoinedRoom.profile?.isHost),
              })
            );
            return;
          }
          // Preserve existing Solo Live behavior
          this.ws.send(
            JSON.stringify({
              type: 'room:leave',
              roomType: this.activeJoinedRoom.roomType,
              roomId: this.activeJoinedRoom.roomId,
            })
          );
        } catch {
          // ignore
        }
      }
    };

    window.addEventListener('online', recoverNow);
    window.addEventListener('pageshow', recoverNow);
    window.addEventListener('beforeunload', notifyGracefulPageExit);
    window.addEventListener('pagehide', (e) => {
      if (!e.persisted) {
        notifyGracefulPageExit();
      }
    });
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          if (this.activeJoinedRoom?.roomType === 'party') {
            this.setRoomPresenceState('party', this.activeJoinedRoom.roomId, 'foreground', {
              isHost: Boolean(this.activeJoinedRoom.profile?.isHost),
            });
          }
          recoverNow();
        } else if (document.visibilityState === 'hidden' && this.activeJoinedRoom?.roomType === 'party') {
          this.setRoomPresenceState('party', this.activeJoinedRoom.roomId, 'background', {
            isHost: Boolean(this.activeJoinedRoom.profile?.isHost),
          });
        }
      });
    }
  }

  public setRoomPresenceState(
    roomType: 'live' | 'party',
    roomId: string,
    state: 'foreground' | 'background',
    meta?: { isHost?: boolean; isSeated?: boolean }
  ): void {
    if (!roomId) return;
    this.activeRoomPresenceState = state;
    if (this.ws && this.ws.readyState === WebSocket.OPEN && this.isAuthed) {
      this.sendRaw({
        type: 'room:presence_state',
        roomType,
        roomId,
        state,
        ...(typeof meta?.isHost === 'boolean' ? { isHost: meta.isHost } : {}),
        ...(typeof meta?.isSeated === 'boolean' ? { isSeated: meta.isSeated } : {}),
      });
    }
  }

  public verifyAndRecoverConnection(): void {
    if (this.manuallyDisconnected || !auth.currentUser) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN || !this.isAuthed) {
      void this.forceReconnect();
      return;
    }
    this.sendRaw({ type: 'ping' });
    if (this.activeJoinedRoom?.roomType === 'party') {
      const roomKey = `party:${this.activeJoinedRoom.roomId}`;
      const lastSeq = this.lastRoomSeqByKey.get(roomKey) ?? 0;
      this.requestRoomSync(
        'party',
        this.activeJoinedRoom.roomId,
        Math.max(1, lastSeq + 1),
        Math.max(1, lastSeq + 60),
        lastSeq,
        this.activeJoinedRoom.roomSessionId
      );
    }
  }

  public ensureConnected(): void {
    if (typeof window === 'undefined' || typeof WebSocket === 'undefined') return;
    if (!auth.currentUser) return;
    this.bindNetworkRecoveryListeners();
    this.manuallyDisconnected = false;
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      return;
    }
    this.connectInternal().catch(() => {});
  }

  public disconnect(): void {
    this.manuallyDisconnected = true;
    this.activeJoinedRoom = null;
    this.activeWebRtcChannels.clear();
    this.lastRoomSeqByKey.clear();
    this.pendingOutbox = [];
    this.clearTimers();
    if (this.ws) {
      try {
        this.ws.onopen = null;
        this.ws.onmessage = null;
        this.ws.onerror = null;
        this.ws.onclose = null;
        this.ws.close();
      } catch {
        // ignore
      }
      this.ws = null;
    }
    this.isAuthed = false;
    this.supportsServerBatching = false;
    this.supportsServerSequencing = false;
    this.isConnecting = false;
  }

  public async forceReconnect(): Promise<void> {
    if (typeof window === 'undefined' || typeof WebSocket === 'undefined') return;
    if (!auth.currentUser) return;
    this.manuallyDisconnected = false;
    this.reconnectAttempts = 0;
    this.clearTimers();
    if (this.ws) {
      try {
        this.ws.onopen = null;
        this.ws.onmessage = null;
        this.ws.onerror = null;
        this.ws.onclose = null;
        this.ws.close();
      } catch {
        // ignore
      }
      this.ws = null;
    }
    this.isAuthed = false;
    this.supportsServerBatching = false;
    this.supportsServerSequencing = false;
    this.isConnecting = false;
    await this.connectInternal().catch(() => {});
  }

  private clearTimers(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    if (this.connectTimeoutTimer) {
      clearTimeout(this.connectTimeoutTimer);
      this.connectTimeoutTimer = null;
    }
  }

  private async connectInternal(): Promise<void> {
    if (this.isConnecting || this.manuallyDisconnected) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      this.scheduleReconnect();
      return;
    }
    const user = auth.currentUser;
    if (!user) return;

    this.isConnecting = true;
    try {
      const idToken = await user.getIdToken();
      if (this.manuallyDisconnected || !auth.currentUser) {
        this.isConnecting = false;
        return;
      }

      const url = buildWebSocketUrl(idToken);
      const socket = new WebSocket(url);
      this.ws = socket;
      this.isAuthed = false;
      this.supportsServerBatching = false;
      this.supportsServerSequencing = false;

      if (this.connectTimeoutTimer) clearTimeout(this.connectTimeoutTimer);
      this.connectTimeoutTimer = setTimeout(() => {
        this.connectTimeoutTimer = null;
        if (this.ws === socket && socket.readyState === WebSocket.CONNECTING) {
          this.isConnecting = false;
          try {
            socket.close();
          } catch {
            // ignore
          }
          if (!this.manuallyDisconnected && auth.currentUser) {
            this.scheduleReconnect();
          }
        }
      }, CONNECT_HANDSHAKE_TIMEOUT_MS);

      socket.onopen = () => {
        if (this.connectTimeoutTimer) {
          clearTimeout(this.connectTimeoutTimer);
          this.connectTimeoutTimer = null;
        }
        this.isConnecting = false;
        this.reconnectAttempts = 0;
        this.lastServerActivityAt = Date.now();
        this.startPingLoop();
      };

      socket.onmessage = (event) => {
        this.lastServerActivityAt = Date.now();
        this.handleIncomingMessage(event.data);
      };

      socket.onerror = () => {
        // Handled cleanly by onclose reconnect backoff
      };

      socket.onclose = () => {
        if (this.connectTimeoutTimer) {
          clearTimeout(this.connectTimeoutTimer);
          this.connectTimeoutTimer = null;
        }
        const wasAuthed = this.isAuthed;
        this.isConnecting = false;
        this.isAuthed = false;
        this.supportsServerBatching = false;
        this.supportsServerSequencing = false;
        if (this.ws === socket) {
          this.ws = null;
        }
        if (this.pingTimer) {
          clearInterval(this.pingTimer);
          this.pingTimer = null;
        }
        if (wasAuthed) {
          this.emitConnectionChange('disconnected');
        }
        if (!this.manuallyDisconnected && auth.currentUser) {
          this.scheduleReconnect();
        }
      };
    } catch {
      this.isConnecting = false;
      if (!this.manuallyDisconnected && auth.currentUser) {
        this.scheduleReconnect();
      }
    }
  }

  private scheduleReconnect(): void {
    if (this.reconnectTimer || this.manuallyDisconnected) return;
    const baseDelay = Math.min(
      RECONNECT_MAX_MS,
      RECONNECT_BASE_MS * Math.pow(1.6, Math.min(this.reconnectAttempts, 6))
    );
    const delay = Math.round(baseDelay + Math.random() * 450);
    this.reconnectAttempts += 1;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      if (!this.manuallyDisconnected && auth.currentUser) {
        this.connectInternal().catch(() => {});
      }
    }, delay);
  }

  private startPingLoop(): void {
    if (this.pingTimer) clearInterval(this.pingTimer);
    this.pingTimer = setInterval(() => {
      if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
      // Detect zombie half-open cellular TCP sockets while tolerating Android background timer jitter
      const zombieLimitMs =
        this.activeRoomPresenceState === 'background'
          ? BACKGROUND_ZOMBIE_SOCKET_TIMEOUT_MS
          : ZOMBIE_SOCKET_TIMEOUT_MS;
      if (
        this.lastServerActivityAt > 0 &&
        Date.now() - this.lastServerActivityAt > zombieLimitMs
      ) {
        void this.forceReconnect();
        return;
      }
      this.sendRaw({ type: 'ping' });
    }, HEARTBEAT_MS);
  }

  private sendRaw(payload: Record<string, any>): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    try {
      this.ws.send(JSON.stringify(payload));
    } catch {
      // ignore
    }
  }

  private sendAuthed(payload: Record<string, any>): void {
    if (!auth.currentUser) return;
    this.ensureConnected();
    if (this.ws && this.ws.readyState === WebSocket.OPEN && this.isAuthed) {
      this.sendRaw(payload);
      return;
    }
    const now = Date.now();
    this.pendingOutbox = this.pendingOutbox.filter((item) => now - item.queuedAtMs < OUTBOX_TTL_MS);
    if (this.pendingOutbox.length < 80) {
      this.pendingOutbox.push({ payload, queuedAtMs: now });
    }
  }

  /**
   * Sends multiple real-time socket events grouped into a single `ws:batch` WebSocket packet
   * when supported by the server, falling back transparently to individual frames on older servers.
   */
  public sendBatch(events: Array<Record<string, any>>): { packetCount: number; eventCount: number; batched: boolean } {
    if (!auth.currentUser || !Array.isArray(events) || events.length === 0) {
      return { packetCount: 0, eventCount: 0, batched: false };
    }
    const validEvents = events.filter((ev) => ev && typeof ev.type === 'string');
    if (validEvents.length === 0) {
      return { packetCount: 0, eventCount: 0, batched: false };
    }
    if (validEvents.length === 1) {
      this.sendAuthed(validEvents[0]);
      return { packetCount: 1, eventCount: 1, batched: false };
    }

    this.ensureConnected();
    if (this.ws && this.ws.readyState === WebSocket.OPEN && this.isAuthed) {
      if (this.supportsServerBatching) {
        const chunkSize = Math.max(10, Math.min(50, this.maxServerBatchSize));
        let packets = 0;
        for (let i = 0; i < validEvents.length; i += chunkSize) {
          const slice = validEvents.slice(i, i + chunkSize);
          if (slice.length === 1) {
            this.sendRaw(slice[0]);
          } else {
            this.sendRaw({ type: 'ws:batch', events: slice });
          }
          packets += 1;
        }
        return { packetCount: packets, eventCount: validEvents.length, batched: true };
      }
      // Graceful fallback when connected to an older server without ws:batch support
      for (const ev of validEvents) {
        this.sendRaw(ev);
      }
      return { packetCount: validEvents.length, eventCount: validEvents.length, batched: false };
    }

    // Queue while reconnecting — will flush as a single ws:batch packet once auth:ok completes
    const now = Date.now();
    this.pendingOutbox = this.pendingOutbox.filter((item) => now - item.queuedAtMs < OUTBOX_TTL_MS);
    for (const ev of validEvents) {
      if (this.pendingOutbox.length < 80) {
        this.pendingOutbox.push({ payload: ev, queuedAtMs: now });
      }
    }
    return { packetCount: 0, eventCount: validEvents.length, batched: false };
  }

  /**
   * Requests missing sequenced packets `[fromSeq..toSeq]` from the server's room replay buffer.
   */
  public requestRoomSync(
    roomType: 'live' | 'party',
    roomId: string,
    fromSeq: number,
    toSeq: number,
    lastSeq?: number,
    roomSessionId?: string
  ): boolean {
    if (!roomId || !this.ws || this.ws.readyState !== WebSocket.OPEN || !this.isAuthed) {
      return false;
    }
    this.sendRaw({
      type: 'room:sync_request',
      roomType,
      roomId,
      fromSeq: Math.max(1, Math.floor(fromSeq)),
      toSeq: Math.max(1, Math.floor(toSeq)),
      ...(typeof lastSeq === 'number' && Number.isFinite(lastSeq) ? { lastSeq: Math.floor(lastSeq) } : {}),
      ...(roomSessionId ? { roomSessionId } : {}),
    });
    return true;
  }

  private flushOutbox(): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN || !this.isAuthed) return;
    const outbound: Array<Record<string, any>> = [];
    if (this.activeJoinedRoom) {
      const roomKey = `${this.activeJoinedRoom.roomType}:${this.activeJoinedRoom.roomId}`;
      const knownSeq = this.lastRoomSeqByKey.get(roomKey);
      outbound.push({
        type: 'room:join',
        roomType: this.activeJoinedRoom.roomType,
        roomId: this.activeJoinedRoom.roomId,
        profile: this.activeJoinedRoom.profile,
        presenceState: this.activeRoomPresenceState,
        ...(typeof this.activeJoinedRoom.initialHeartCount === 'number'
          ? { initialHeartCount: this.activeJoinedRoom.initialHeartCount }
          : {}),
        ...(this.activeJoinedRoom.roomSessionId
          ? { roomSessionId: this.activeJoinedRoom.roomSessionId }
          : {}),
        ...(this.activeJoinedRoom.accessToken
          ? { accessToken: this.activeJoinedRoom.accessToken }
          : {}),
        ...(typeof knownSeq === 'number' && knownSeq >= 0 ? { lastSeq: knownSeq } : {}),
      });
    }
    const now = Date.now();
    const queue = this.pendingOutbox.splice(0, this.pendingOutbox.length);
    for (const item of queue) {
      if (now - item.queuedAtMs < OUTBOX_TTL_MS) {
        outbound.push(item.payload);
      }
    }
    if (outbound.length === 0) return;
    if (outbound.length === 1 || !this.supportsServerBatching) {
      for (const payload of outbound) {
        this.sendRaw(payload);
      }
      return;
    }
    const chunkSize = Math.max(10, Math.min(50, this.maxServerBatchSize));
    for (let i = 0; i < outbound.length; i += chunkSize) {
      const slice = outbound.slice(i, i + chunkSize);
      if (slice.length === 1) {
        this.sendRaw(slice[0]);
      } else {
        this.sendRaw({ type: 'ws:batch', events: slice });
      }
    }
  }

  private dispatchRoomEvents(roomType: 'live' | 'party', roomId: string, events: RoomSocketEvent[]): void {
    if (!roomId || events.length === 0) return;
    const key = `${roomType}:${roomId}`;

    const batchListeners = this.roomBatchListeners.get(key);
    if (batchListeners && batchListeners.size > 0) {
      batchListeners.forEach((cb) => {
        try {
          cb(events);
        } catch {
          // ignore
        }
      });
    }

    const singleListeners = this.roomListeners.get(key);
    if (singleListeners && singleListeners.size > 0) {
      for (const ev of events) {
        if (ev.type === 'room:ack') continue;
        if (ev.type === 'room:sync_response') {
          // Fan out recovered state & heart events to single-event listeners (e.g. liveHeartService)
          if (ev.snapshotRequired && typeof ev.heartCount === 'number') {
            const synthInit: RoomSocketEvent = {
              type: 'room:state_init',
              roomType,
              roomId,
              roomSessionId: ev.roomSessionId,
              seq: ev.currentSeq,
              heartCount: ev.heartCount,
              viewers: Array.isArray(ev.viewers) ? ev.viewers : [],
              count: Number(ev.count) || (Array.isArray(ev.viewers) ? ev.viewers.length : 0),
              ...(Array.isArray(ev.seats) ? { seats: ev.seats, seatVersion: ev.seatVersion } : {}),
            };
            singleListeners.forEach((cb) => {
              try {
                cb(synthInit);
              } catch {
                // ignore
              }
            });
          }
          if (Array.isArray(ev.events)) {
            for (const recovered of ev.events) {
              if (!recovered || recovered.type === 'room:ack' || recovered.type === 'room:sync_response') continue;
              singleListeners.forEach((cb) => {
                try {
                  cb(recovered);
                } catch {
                  // ignore
                }
              });
            }
          }
          continue;
        }
        singleListeners.forEach((cb) => {
          try {
            cb(ev);
          } catch {
            // ignore
          }
        });
      }
    }
  }

  private isDispatchableRoomEvent(item: any): boolean {
    return Boolean(
      item &&
        (item.type === 'room:state_init' ||
          item.type === 'room:viewers' ||
          item.type === 'room:user_joined' ||
          item.type === 'room:user_left' ||
          item.type === 'room:seat_update' ||
          item.type === 'room:heart' ||
          item.type === 'room:signal' ||
          item.type === 'room:ack' ||
          item.type === 'room:sync_response' ||
          item.type === 'room:access_denied')
    );
  }

  private processParsedMessage(msg: any): void {
    if (!msg || typeof msg.type !== 'string') return;
    if (msg.type === 'pong') return;

    if (msg.type === 'auth:ok') {
      this.isAuthed = true;
      this.supportsServerBatching = Boolean(msg.capabilities?.batching);
      this.supportsServerSequencing = Boolean(msg.capabilities?.sequencing);
      const serverMax = Number(msg.capabilities?.maxBatchSize);
      if (Number.isFinite(serverMax) && serverMax >= 10) {
        this.maxServerBatchSize = Math.min(50, Math.floor(serverMax));
      }
      this.emitDiscovery({
        type: 'discovery:snapshot',
        liveStreams: Array.isArray(msg.liveStreams) ? msg.liveStreams : [],
        partyRooms: Array.isArray(msg.partyRooms) ? msg.partyRooms : [],
      });
      this.flushOutbox();
      // Automatically re-register any active Built-in WebRTC signaling channels after socket reconnect
      if (this.activeWebRtcChannels.size > 0) {
        this.activeWebRtcChannels.forEach((meta, channelId) => {
          this.sendRaw({
            type: 'webrtc:join',
            channelId,
            mode: meta.mode,
            role: meta.role,
          });
        });
      }
      this.emitConnectionChange('connected');
      return;
    }

    if (msg.type === 'ws:batch' && Array.isArray(msg.events)) {
      for (const sub of msg.events) {
        if (sub && typeof sub === 'object' && sub.type !== 'ws:batch') {
          this.processParsedMessage(sub);
        }
      }
      return;
    }

    if (msg.type === 'room:batch' && Array.isArray(msg.events)) {
      const roomType = msg.roomType === 'live' || msg.roomType === 'party' ? msg.roomType : null;
      const roomId = typeof msg.roomId === 'string' ? msg.roomId : '';
      if (!roomType || !roomId) return;
      const normalizedEvents: RoomSocketEvent[] = [];
      for (const item of msg.events) {
        if (this.isDispatchableRoomEvent(item)) {
          normalizedEvents.push(item as RoomSocketEvent);
        }
      }
      if (normalizedEvents.length > 0) {
        this.dispatchRoomEvents(roomType, roomId, normalizedEvents);
      }
      return;
    }

    if (msg.type === 'rtc:config_updated' && msg.config && typeof msg.config === 'object') {
      this.rtcConfigListeners.forEach((cb) => {
        try {
          cb(msg.config);
        } catch {
          // ignore
        }
      });
      return;
    }

    if (
      msg.type === 'webrtc:peers' ||
      msg.type === 'webrtc:peer_joined' ||
      msg.type === 'webrtc:peer_role' ||
      msg.type === 'webrtc:peer_left' ||
      msg.type === 'webrtc:signal'
    ) {
      const channelId = typeof msg.channelId === 'string' ? msg.channelId : '';
      if (!channelId) return;
      const listeners = this.webrtcListeners.get(channelId);
      if (listeners && listeners.size > 0) {
        listeners.forEach((cb) => {
          try {
            cb(msg as WebRtcSocketEvent);
          } catch {
            // ignore listener error
          }
        });
      }
      return;
    }

    if (
      msg.type === 'discovery:snapshot' ||
      msg.type === 'live:upsert' ||
      msg.type === 'live:remove' ||
      msg.type === 'party:upsert' ||
      msg.type === 'party:remove'
    ) {
      this.emitDiscovery(msg as DiscoveryEvent);
      return;
    }

    if (this.isDispatchableRoomEvent(msg)) {
      const roomType = msg.roomType === 'live' || msg.roomType === 'party' ? msg.roomType : null;
      const roomId = typeof msg.roomId === 'string' ? msg.roomId : '';
      if (!roomType || !roomId) return;
      this.dispatchRoomEvents(roomType, roomId, [msg as RoomSocketEvent]);
    }
  }

  private handleIncomingMessage(rawData: any): void {
    let msg: any;
    try {
      msg = JSON.parse(String(rawData));
    } catch {
      return;
    }
    this.processParsedMessage(msg);
  }

  private emitDiscovery(event: DiscoveryEvent): void {
    this.discoveryListeners.forEach((cb) => {
      try {
        cb(event);
      } catch {
        // ignore
      }
    });
  }

  public onDiscoveryUpdate(cb: (event: DiscoveryEvent) => void): () => void {
    this.discoveryListeners.add(cb);
    this.ensureConnected();
    if (this.ws && this.ws.readyState === WebSocket.OPEN && this.isAuthed) {
      this.sendRaw({ type: 'discovery:get' });
    }
    return () => {
      this.discoveryListeners.delete(cb);
    };
  }

  public onRtcConfigUpdate(cb: (config: any) => void): () => void {
    this.rtcConfigListeners.add(cb);
    return () => {
      this.rtcConfigListeners.delete(cb);
    };
  }

  public announceLiveStream(stream: any): void {
    if (!stream?.id) return;
    this.sendAuthed({ type: 'live:upsert', stream });
  }

  public removeLiveStream(streamId: string): void {
    if (!streamId) return;
    this.sendAuthed({ type: 'live:remove', streamId });
  }

  public announcePartyRoom(room: any): void {
    if (!room?.id) return;
    this.sendAuthed({ type: 'party:upsert', room });
  }

  public removePartyRoom(roomId: string): void {
    if (!roomId) return;
    this.sendAuthed({ type: 'party:remove', roomId });
  }

  public joinRoom(
    roomType: 'live' | 'party',
    roomId: string,
    profile: RealtimeViewerProfile,
    initialHeartCount?: number,
    roomSessionId?: string,
    accessToken?: string
  ): void {
    if (!roomId) return;
    this.activeJoinedRoom = { roomType, roomId, profile, initialHeartCount, roomSessionId, accessToken };
    this.activeRoomPresenceState =
      typeof document !== 'undefined' && document.visibilityState === 'hidden' ? 'background' : 'foreground';
    this.lastRoomSeqByKey.delete(`${roomType}:${roomId}`);
    this.sendAuthed({
      type: 'room:join',
      roomType,
      roomId,
      profile,
      presenceState: this.activeRoomPresenceState,
      ...(typeof initialHeartCount === 'number' ? { initialHeartCount } : {}),
      ...(roomSessionId ? { roomSessionId } : {}),
      ...(accessToken ? { accessToken } : {}),
    });
  }

  public leaveRoom(roomType: 'live' | 'party', roomId: string): void {
    if (!roomId) return;
    this.lastRoomSeqByKey.delete(`${roomType}:${roomId}`);
    if (this.activeJoinedRoom?.roomType === roomType && this.activeJoinedRoom?.roomId === roomId) {
      this.activeJoinedRoom = null;
      this.activeRoomPresenceState = 'foreground';
    }
    if (this.ws && this.ws.readyState === WebSocket.OPEN && this.isAuthed) {
      this.sendRaw({ type: 'room:leave', roomType, roomId });
    }
  }

  public sendHeartTap(roomType: 'live' | 'party', roomId: string, roomSessionId?: string, count = 1): void {
    if (!roomId) return;
    const safeCount = Number.isFinite(count) && count > 1 ? Math.min(25, Math.floor(count)) : 1;
    this.sendAuthed({
      type: 'room:heart',
      roomType,
      roomId,
      ...(roomSessionId ? { roomSessionId } : {}),
      ...(safeCount > 1 ? { count: safeCount } : {}),
    });
  }

  public sendRoomSignal(roomType: 'live' | 'party', roomId: string, signal: Record<string, any>): void {
    if (!roomId) return;
    this.sendAuthed({ type: 'room:signal', roomType, roomId, signal });
  }

  public isConnected(): boolean {
    return Boolean(this.ws && this.ws.readyState === WebSocket.OPEN && this.isAuthed);
  }

  /**
   * Immediately broadcasts committed authoritative party seat state to all room viewers
   * with strict monotonic seatVersion so seat joins/leaves/switches/mutes sync in <100ms.
   */
  public syncPartySeats(roomId: string, seats: any[], seatVersion: number): void {
    if (!roomId || !Array.isArray(seats)) return;
    this.sendAuthed({
      type: 'room:seat_update',
      roomType: 'party',
      roomId,
      seats,
      seatVersion: Math.max(1, Math.floor(Number(seatVersion) || 1)),
    });
  }

  /**
   * Immediately broadcasts session-scoped participant gift coin increments/totals across the Party Room
   * so Host, VIP 1, and every seated guest counter updates in real time.
   */
  public syncPartyGiftCoins(
    roomId: string,
    deltas: Array<{ userId: string; deltaCoins: number }>,
    participantGiftCoins?: Record<string, number>,
    roomSessionId?: string
  ): void {
    if (!roomId) return;
    this.sendAuthed({
      type: 'room:gift_coins',
      roomType: 'party',
      roomId,
      ...(roomSessionId ? { roomSessionId } : {}),
      ...(Array.isArray(deltas) && deltas.length > 0 ? { deltas } : {}),
      ...(participantGiftCoins && Object.keys(participantGiftCoins).length > 0
        ? { participantGiftCoins }
        : {}),
    });
  }

  public onRoomEvent(
    roomType: 'live' | 'party',
    roomId: string,
    cb: (event: RoomSocketEvent) => void
  ): () => void {
    const key = `${roomType}:${roomId}`;
    let set = this.roomListeners.get(key);
    if (!set) {
      set = new Set();
      this.roomListeners.set(key, set);
    }
    set.add(cb);
    return () => {
      const current = this.roomListeners.get(key);
      if (current) {
        current.delete(cb);
        if (current.size === 0) {
          this.roomListeners.delete(key);
        }
      }
    };
  }

  public onRoomBatch(
    roomType: 'live' | 'party',
    roomId: string,
    cb: (events: RoomSocketEvent[]) => void
  ): () => void {
    const key = `${roomType}:${roomId}`;
    let set = this.roomBatchListeners.get(key);
    if (!set) {
      set = new Set();
      this.roomBatchListeners.set(key, set);
    }
    set.add(cb);
    return () => {
      const current = this.roomBatchListeners.get(key);
      if (current) {
        current.delete(cb);
        if (current.size === 0) {
          this.roomBatchListeners.delete(key);
        }
      }
    };
  }

  // ============================================================================
  // BUILT-IN WEBRTC SIGNALING CHANNEL API (Zero-Cost Native P2P & Star Mesh)
  // ============================================================================

  public joinWebRtcChannel(
    channelId: string,
    mode: 'live' | 'party',
    role: 'publisher' | 'subscriber'
  ): void {
    if (!channelId) return;
    this.activeWebRtcChannels.set(channelId, { mode, role });
    this.sendAuthed({
      type: 'webrtc:join',
      channelId,
      mode,
      role,
    });
  }

  public updateWebRtcRole(channelId: string, role: 'publisher' | 'subscriber'): void {
    if (!channelId) return;
    const existing = this.activeWebRtcChannels.get(channelId);
    if (existing) {
      this.activeWebRtcChannels.set(channelId, { ...existing, role });
    }
    this.sendAuthed({
      type: 'webrtc:role_update',
      channelId,
      role,
    });
  }

  public leaveWebRtcChannel(channelId: string): void {
    if (!channelId) return;
    this.activeWebRtcChannels.delete(channelId);
    if (this.ws && this.ws.readyState === WebSocket.OPEN && this.isAuthed) {
      this.sendRaw({ type: 'webrtc:leave', channelId });
    }
  }

  public sendWebRtcSignal(
    channelId: string,
    targetUserId: string,
    signalType: 'offer' | 'answer' | 'ice' | 'media_state' | 'renegotiate',
    payload?: {
      sdp?: RTCSessionDescriptionInit;
      candidate?: RTCIceCandidateInit;
      meta?: Record<string, any>;
    }
  ): void {
    if (!channelId || !targetUserId) return;
    this.sendAuthed({
      type: 'webrtc:signal',
      channelId,
      targetUserId,
      signalType,
      ...(payload?.sdp ? { sdp: payload.sdp } : {}),
      ...(payload?.candidate ? { candidate: payload.candidate } : {}),
      ...(payload?.meta ? { meta: payload.meta } : {}),
    });
  }

  public onWebRtcEvent(channelId: string, cb: (event: WebRtcSocketEvent) => void): () => void {
    let set = this.webrtcListeners.get(channelId);
    if (!set) {
      set = new Set();
      this.webrtcListeners.set(channelId, set);
    }
    set.add(cb);
    return () => {
      const current = this.webrtcListeners.get(channelId);
      if (current) {
        current.delete(cb);
        if (current.size === 0) {
          this.webrtcListeners.delete(channelId);
        }
      }
    };
  }
}

export const realtimeSocket = new RealtimeSocketService();

// Automatically broadcast every committed atomic Firestore party seat mutation over WebSocket
registerPartySeatSyncPublisher((roomId, seats, seatVersion) => {
  realtimeSocket.syncPartySeats(roomId, seats, seatVersion);
});
