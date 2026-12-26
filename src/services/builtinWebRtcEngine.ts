/**
 * Built-in Native WebRTC Streaming & Party Voice Engine for Alpha Mate.
 *
 * Runs directly on browser/Android WebView native RTCPeerConnection using our own
 * WebSocket signaling server (`server-realtime.js`) + public STUN + optional TURN relay.
 *
 * Key benefits:
 * - Zero Agora per-minute cost and zero Cloudflare SFU cost for normal viewership.
 * - Supports Solo Live Streaming (Host + Viewers), 1v1 Co-Host / PK, Multi-Guest Live,
 *   and Multi-Seat Party Voice Rooms (Host + Seated Speakers + Audience Listeners).
 * - Smart Party topology: Audience listeners NEVER connect to other audience listeners;
 *   connections only exist when at least one side is an active speaker!
 * - Adaptive Live bitrate: automatically scales per-viewer uplink bitrate smoothly as
 *   viewer count grows, keeping mobile Host streams smooth and crystal clear.
 * - Deterministic offerer rule (Zero SDP glare) + trickle ICE queueing + auto ICE recovery.
 */

import { auth } from './firebase';
import { realtimeSocket, type WebRtcPeerInfo, type WebRtcSocketEvent } from './realtimeSocket';
import { rtcEngineManager } from './rtcEngineManager';
import { audioFilter, type VoiceFilterPresetId } from './audioFilter';
import { resetCameraTrackToWidestFov } from './liveBeautyEngine';
import type { BroadcastState, ConnectionState, PartyParticipantPresence } from './webrtcService';
import type { PartyCallbacks, PartyProfile } from './agoraPartyEngine';
import type { SfuPublishedTrack } from '../types';

const DEFAULT_STUN_SERVERS: RTCIceServer[] = [
  { urls: 'stun:stun.cloudflare.com:3478' },
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun2.l.google.com:19302' },
];

const ICE_CACHE_TTL_MS = 18 * 60 * 1000; // 18 minutes

interface PeerLink {
  peerId: string;
  pc: RTCPeerConnection;
  pendingIce: RTCIceCandidateInit[];
  makingOffer: boolean;
  isPolite: boolean;
  remoteStream: MediaStream;
  renegotiateTimer: ReturnType<typeof setTimeout> | null;
  disconnectRecoveryTimer: ReturnType<typeof setTimeout> | null;
}

interface BuiltinLiveHostSession {
  streamId: string;
  channelId: string;
  hostId: string;
  stream: MediaStream;
  activeVideoTrack: MediaStreamTrack | null;
  activeAudioTrack: MediaStreamTrack | null;
  customVideoTrack: MediaStreamTrack | null;
  facing: 'user' | 'environment';
  isVideoOn: boolean;
  isMicOn: boolean;
  isGuestPublisher: boolean;
  isClosed: boolean;
  peers: Map<string, PeerLink>;
  unsubSignal: (() => void) | null;
  onConnectionStateChange?: (state: ConnectionState) => void;
  onReconnected?: (result: { stream: MediaStream; sfuSessionId: string; publishedTracks: SfuPublishedTrack[] }) => void;
}

interface BuiltinLiveViewerSession {
  streamId: string;
  channelId: string;
  userId: string;
  remoteStream: MediaStream;
  publisherUid: string | null;
  link: PeerLink | null;
  isVideoOn: boolean;
  isMicOn: boolean;
  audioMuted: boolean;
  isClosed: boolean;
  offerRetryTimer: ReturnType<typeof setTimeout> | null;
  unsubSignal: (() => void) | null;
  onConnectionStateChange?: (state: ConnectionState) => void;
  onStreamReconnected?: (stream: MediaStream) => void;
  onTrackAdded?: (track: MediaStreamTrack, stream: MediaStream) => void;
  onStateChange?: (state: BroadcastState) => void;
}

interface BuiltinPartySession {
  roomId: string;
  channelId: string;
  userId: string;
  canSpeak: boolean;
  isMuted: boolean;
  isSpeaking: boolean;
  isClosed: boolean;
  rawMicStream: MediaStream | null;
  processedMicStream: MediaStream | null;
  voiceFilterPreset: VoiceFilterPresetId;
  analyserCtx: AudioContext | null;
  analyserNode: AnalyserNode | null;
  analyserData: Uint8Array<ArrayBuffer> | null;
  peerRoles: Map<string, 'publisher' | 'subscriber'>;
  peers: Map<string, PeerLink>;
  activeRemoteStreams: Map<string, MediaStream>;
  unsubSignal: (() => void) | null;
  callbacks: PartyCallbacks;
  profile?: PartyProfile;
}

function normalizeGetUserMediaError(err: any): Error {
  const name = String(err?.name || '');
  const msg = String(err?.message || '');
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || /permission denied/i.test(msg)) {
    const e: any = new Error('Camera/Microphone permission denied. Please allow access in device settings.');
    e.code = 'MEDIA_PERMISSION_DENIED';
    e.name = 'NotAllowedError';
    return e;
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    const e: any = new Error('Camera or microphone device not found.');
    e.code = 'MEDIA_DEVICE_NOT_FOUND';
    e.name = 'NotFoundError';
    return e;
  }
  return err instanceof Error ? err : new Error(msg || 'Unable to access camera/microphone.');
}

class BuiltinWebRtcEngine {
  private liveHostSessions = new Map<string, BuiltinLiveHostSession>();
  private liveViewerSessions = new Map<string, BuiltinLiveViewerSession>();
  private partySessions = new Map<string, BuiltinPartySession>();
  private cachedIceServers: { servers: RTCIceServer[]; fetchedAtMs: number } | null = null;
  private iceFetchInFlight: Promise<RTCIceServer[]> | null = null;
  private audioTrackListeners = new Set<() => void>();

  public subscribeAudioTracks(listener: () => void): () => void {
    this.audioTrackListeners.add(listener);
    return () => {
      this.audioTrackListeners.delete(listener);
    };
  }

  private notifyAudioTrackListeners(): void {
    this.audioTrackListeners.forEach((cb) => {
      try {
        cb();
      } catch {
        // ignore
      }
    });
  }

  private async getIceServers(): Promise<RTCIceServer[]> {
    const now = Date.now();
    if (this.cachedIceServers && now - this.cachedIceServers.fetchedAtMs < ICE_CACHE_TTL_MS) {
      return this.cachedIceServers.servers;
    }
    if (this.iceFetchInFlight) {
      return this.iceFetchInFlight;
    }

    this.iceFetchInFlight = (async () => {
      const merged: RTCIceServer[] = [...DEFAULT_STUN_SERVERS];
      try {
        const user = auth.currentUser;
        if (user) {
          const idToken = await user.getIdToken().catch(() => '');
          const bases = rtcEngineManager.getApiCandidates();
          for (const base of bases) {
            try {
              const controller = new AbortController();
              const timer = setTimeout(() => controller.abort(), 3200);
              const res = await fetch(`${base}/api/sfu/turn`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
                },
                body: JSON.stringify({ ttl: 1800 }),
                signal: controller.signal,
              });
              clearTimeout(timer);
              if (!res.ok) continue;
              const data = await res.json().catch(() => null);
              if (Array.isArray(data?.iceServers) && data.iceServers.length > 0) {
                merged.push(...data.iceServers);
                break;
              }
            } catch {
              // Optional TURN fallback — public STUN still works cleanly!
            }
          }
        }
      } catch {
        // ignore
      }
      this.cachedIceServers = { servers: merged, fetchedAtMs: Date.now() };
      return merged;
    })().finally(() => {
      this.iceFetchInFlight = null;
    });

    return this.iceFetchInFlight;
  }

  private createPeerConnection(iceServers: RTCIceServer[]): RTCPeerConnection {
    return new RTCPeerConnection({
      iceServers,
      iceCandidatePoolSize: 4,
      bundlePolicy: 'max-bundle',
      rtcpMuxPolicy: 'require',
    });
  }

  private closePeerLink(link: PeerLink | null | undefined): void {
    if (!link) return;
    if (link.renegotiateTimer) {
      clearTimeout(link.renegotiateTimer);
      link.renegotiateTimer = null;
    }
    if (link.disconnectRecoveryTimer) {
      clearTimeout(link.disconnectRecoveryTimer);
      link.disconnectRecoveryTimer = null;
    }
    try {
      link.pc.onicecandidate = null;
      link.pc.ontrack = null;
      link.pc.oniceconnectionstatechange = null;
      link.pc.onconnectionstatechange = null;
      link.pc.onnegotiationneeded = null;
      link.pc.close();
    } catch {
      // ignore
    }
  }

  private async flushPendingIce(link: PeerLink): Promise<void> {
    if (!link.pc.remoteDescription || link.pendingIce.length === 0) return;
    const queue = link.pendingIce.splice(0, link.pendingIce.length);
    for (const cand of queue) {
      try {
        await link.pc.addIceCandidate(new RTCIceCandidate(cand));
      } catch {
        // Ignore stale candidates after renegotiation
      }
    }
  }

  // ============================================================================
  // LIVE STREAMING (HOST & MULTI-GUEST PUBLISHER + VIEWER SUBSCRIBER)
  // ============================================================================

  private computeLiveMaxBitrateBps(viewerCount: number, isGuestPublisher: boolean): number {
    if (isGuestPublisher) {
      if (viewerCount <= 6) return 650_000;
      if (viewerCount <= 14) return 420_000;
      return 280_000;
    }
    if (viewerCount <= 5) return 1_300_000;
    if (viewerCount <= 12) return 800_000;
    if (viewerCount <= 22) return 520_000;
    return 320_000;
  }

  private async applyAdaptiveLiveBitrate(session: BuiltinLiveHostSession): Promise<void> {
    const maxBitrate = this.computeLiveMaxBitrateBps(session.peers.size, session.isGuestPublisher);
    for (const link of session.peers.values()) {
      try {
        const videoSender = link.pc.getSenders().find((s) => s.track?.kind === 'video');
        if (!videoSender || typeof videoSender.getParameters !== 'function') continue;
        const params = videoSender.getParameters();
        if (!params.encodings || params.encodings.length === 0) {
          params.encodings = [{}];
        }
        params.encodings[0].maxBitrate = maxBitrate;
        await videoSender.setParameters(params).catch(() => {});
      } catch {
        // Ignore browsers that restrict sender parameter mutation
      }
    }
  }

  private async acquireLiveCameraStream(
    facing: 'user' | 'environment',
    isVideoOn: boolean,
    isMicOn: boolean,
    isGuestPublisher: boolean
  ): Promise<MediaStream> {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      const e: any = new Error('Camera & microphone API is unavailable in this browser.');
      e.code = 'MEDIA_UNAVAILABLE';
      throw e;
    }

    const videoConstraints: MediaTrackConstraints | boolean = isVideoOn
      ? {
          facingMode: { ideal: facing },
          width: { ideal: isGuestPublisher ? 480 : 720, max: 1280 },
          height: { ideal: isGuestPublisher ? 640 : 1280, max: 1280 },
          frameRate: { ideal: isGuestPublisher ? 24 : 30, max: 30 },
        }
      : false;

    const audioConstraints: MediaTrackConstraints = {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
    };

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: videoConstraints,
        audio: audioConstraints,
      });
      const vTrack = stream.getVideoTracks()[0];
      if (vTrack) {
        void resetCameraTrackToWidestFov(vTrack).catch(() => {});
        vTrack.enabled = isVideoOn;
      }
      const aTrack = stream.getAudioTracks()[0];
      if (aTrack) {
        aTrack.enabled = isMicOn;
      }
      return stream;
    } catch (err: any) {
      // Fallback to lower resolution if HD constraint fails on older Android WebView
      if (isVideoOn && err?.name !== 'NotAllowedError' && err?.name !== 'PermissionDeniedError') {
        try {
          const fallbackStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: facing },
            audio: audioConstraints,
          });
          fallbackStream.getVideoTracks().forEach((t) => {
            t.enabled = isVideoOn;
          });
          fallbackStream.getAudioTracks().forEach((t) => {
            t.enabled = isMicOn;
          });
          return fallbackStream;
        } catch (fallbackErr) {
          throw normalizeGetUserMediaError(fallbackErr);
        }
      }
      throw normalizeGetUserMediaError(err);
    }
  }

  private async connectLiveHostToViewer(
    session: BuiltinLiveHostSession,
    viewerUid: string,
    iceServers: RTCIceServer[],
    forceRecreate = false
  ): Promise<void> {
    if (session.isClosed || !viewerUid || viewerUid === session.hostId) return;

    const existing = session.peers.get(viewerUid);
    if (existing && !forceRecreate && existing.pc.connectionState !== 'failed' && existing.pc.connectionState !== 'closed') {
      return;
    }
    if (existing) {
      this.closePeerLink(existing);
      session.peers.delete(viewerUid);
    }

    const pc = this.createPeerConnection(iceServers);
    const link: PeerLink = {
      peerId: viewerUid,
      pc,
      pendingIce: [],
      makingOffer: false,
      isPolite: false, // Host is always offerer in 1-to-N Live
      remoteStream: new MediaStream(),
      renegotiateTimer: null,
      disconnectRecoveryTimer: null,
    };
    session.peers.set(viewerUid, link);

    const videoTrack = session.customVideoTrack || session.activeVideoTrack;
    const audioTrack = session.activeAudioTrack;
    if (videoTrack && videoTrack.readyState === 'live') {
      pc.addTrack(videoTrack, session.stream);
    }
    if (audioTrack && audioTrack.readyState === 'live') {
      pc.addTrack(audioTrack, session.stream);
    }

    pc.onicecandidate = (ev) => {
      if (session.isClosed || !ev.candidate) return;
      realtimeSocket.sendWebRtcSignal(session.channelId, viewerUid, 'ice', {
        candidate: ev.candidate.toJSON(),
      });
    };

    pc.oniceconnectionstatechange = () => {
      if (session.isClosed) return;
      const st = pc.iceConnectionState;
      if (st === 'connected' || st === 'completed') {
        if (link.disconnectRecoveryTimer) {
          clearTimeout(link.disconnectRecoveryTimer);
          link.disconnectRecoveryTimer = null;
        }
        void this.applyAdaptiveLiveBitrate(session);
      } else if (st === 'failed') {
        try {
          pc.restartIce();
        } catch {
          // ignore
        }
        void this.sendLiveHostOffer(session, link, true);
      } else if (st === 'closed') {
        if (session.peers.get(viewerUid) === link) {
          session.peers.delete(viewerUid);
        }
      }
    };

    await this.sendLiveHostOffer(session, link, false);
    void this.applyAdaptiveLiveBitrate(session);
  }

  private async sendLiveHostOffer(
    session: BuiltinLiveHostSession,
    link: PeerLink,
    iceRestart: boolean
  ): Promise<void> {
    if (session.isClosed || link.makingOffer || link.pc.connectionState === 'closed' || (link.pc.signalingState as string) === 'closed') return;
    link.makingOffer = true;
    try {
      const offer = await link.pc.createOffer({
        offerToReceiveAudio: false,
        offerToReceiveVideo: false,
        iceRestart,
      });
      if (session.isClosed || (link.pc.connectionState as string) === 'closed' || (link.pc.signalingState as string) === 'closed') return;
      await link.pc.setLocalDescription(offer);
      realtimeSocket.sendWebRtcSignal(session.channelId, link.peerId, 'offer', {
        sdp: link.pc.localDescription ? { type: link.pc.localDescription.type, sdp: link.pc.localDescription.sdp } : offer,
        meta: {
          isVideoOn: session.isVideoOn,
          isMicOn: session.isMicOn,
        },
      });
    } catch {
      // transient signaling collision ignored
    } finally {
      link.makingOffer = false;
    }
  }

  public async startSoloLiveHost(params: {
    streamId: string;
    hostId: string;
    facing?: 'user' | 'environment';
    isVideoOn?: boolean;
    isMicOn?: boolean;
    isGuestPublisher?: boolean;
    onLocalStreamReady?: (stream: MediaStream) => void;
    onPublishedEarly?: (early: {
      sfuSessionId: string;
      publishedTracks: SfuPublishedTrack[];
      stream: MediaStream;
    }) => void;
    onConnectionStateChange?: (state: ConnectionState) => void;
    onReconnected?: (result: {
      stream: MediaStream;
      sfuSessionId: string;
      publishedTracks: SfuPublishedTrack[];
    }) => void;
  }): Promise<{
    stream: MediaStream;
    sfuSessionId: string;
    publishedTracks: SfuPublishedTrack[];
    isVideoOn: boolean;
    isMicOn: boolean;
  }> {
    const { streamId, hostId } = params;
    await this.stopHostBroadcast(streamId).catch(() => {});

    const facing = params.facing || 'user';
    const wantVideo = params.isVideoOn !== false;
    const wantMic = params.isMicOn !== false;
    const isGuestPublisher = Boolean(params.isGuestPublisher);

    params.onConnectionStateChange?.('connecting');
    const stream = await this.acquireLiveCameraStream(facing, wantVideo, wantMic, isGuestPublisher);
    params.onLocalStreamReady?.(stream);

    const channelId = `live:${streamId}`;
    const syntheticSessionId = `builtin_webrtc:${streamId}`;
    const activeVideoTrack = stream.getVideoTracks()[0] || null;
    const activeAudioTrack = stream.getAudioTracks()[0] || null;

    const publishedTracks: SfuPublishedTrack[] = [];
    if (activeVideoTrack) {
      publishedTracks.push({ trackName: 'builtin-webrtc-video', mid: '0', kind: 'video' });
    }
    if (activeAudioTrack) {
      publishedTracks.push({ trackName: 'builtin-webrtc-audio', mid: '1', kind: 'audio' });
    }
    if (publishedTracks.length === 0) {
      publishedTracks.push({ trackName: 'builtin-webrtc-video', mid: '0', kind: 'video' });
    }

    const session: BuiltinLiveHostSession = {
      streamId,
      channelId,
      hostId,
      stream,
      activeVideoTrack,
      activeAudioTrack,
      customVideoTrack: null,
      facing,
      isVideoOn: wantVideo && Boolean(activeVideoTrack),
      isMicOn: wantMic && Boolean(activeAudioTrack),
      isGuestPublisher,
      isClosed: false,
      peers: new Map(),
      unsubSignal: null,
      onConnectionStateChange: params.onConnectionStateChange,
      onReconnected: params.onReconnected,
    };
    this.liveHostSessions.set(streamId, session);

    const iceServers = await this.getIceServers();
    if (session.isClosed) {
      return {
        stream,
        sfuSessionId: syntheticSessionId,
        publishedTracks,
        isVideoOn: session.isVideoOn,
        isMicOn: session.isMicOn,
      };
    }

    session.unsubSignal = realtimeSocket.onWebRtcEvent(channelId, (ev: WebRtcSocketEvent) => {
      if (session.isClosed) return;
      if (ev.type === 'webrtc:peers') {
        for (const peer of ev.peers) {
          if (peer.uid && peer.uid !== hostId && peer.role === 'subscriber') {
            void this.connectLiveHostToViewer(session, peer.uid, iceServers);
          }
        }
      } else if (ev.type === 'webrtc:peer_joined') {
        if (ev.peer?.uid && ev.peer.uid !== hostId && ev.peer.role === 'subscriber') {
          void this.connectLiveHostToViewer(session, ev.peer.uid, iceServers, true);
        }
      } else if (ev.type === 'webrtc:peer_left') {
        const link = session.peers.get(ev.uid);
        if (link) {
          this.closePeerLink(link);
          session.peers.delete(ev.uid);
          void this.applyAdaptiveLiveBitrate(session);
        }
      } else if (ev.type === 'webrtc:signal') {
        const viewerUid = ev.fromUserId;
        if (!viewerUid || viewerUid === hostId) return;
        if (ev.signalType === 'renegotiate') {
          void this.connectLiveHostToViewer(session, viewerUid, iceServers, true);
          return;
        }
        const link = session.peers.get(viewerUid);
        if (!link || link.pc.signalingState === 'closed') return;
        if (ev.signalType === 'answer' && ev.sdp) {
          if (link.pc.signalingState === 'have-local-offer') {
            link.pc
              .setRemoteDescription(new RTCSessionDescription(ev.sdp))
              .then(() => this.flushPendingIce(link))
              .catch(() => {});
          }
        } else if (ev.signalType === 'ice' && ev.candidate) {
          if (link.pc.remoteDescription) {
            link.pc.addIceCandidate(new RTCIceCandidate(ev.candidate)).catch(() => {});
          } else if (link.pendingIce.length < 60) {
            link.pendingIce.push(ev.candidate);
          }
        }
      }
    });

    realtimeSocket.ensureConnected();
    realtimeSocket.joinWebRtcChannel(channelId, 'live', 'publisher');

    params.onPublishedEarly?.({
      sfuSessionId: syntheticSessionId,
      publishedTracks,
      stream,
    });
    params.onConnectionStateChange?.('connected');

    return {
      stream,
      sfuSessionId: syntheticSessionId,
      publishedTracks,
      isVideoOn: session.isVideoOn,
      isMicOn: session.isMicOn,
    };
  }

  public async subscribeToRemoteBroadcast(
    streamId: string,
    options: {
      isVideoOn?: boolean;
      isMicOn?: boolean;
      onConnectionStateChange?: (state: ConnectionState) => void;
      onStreamReconnected?: (stream: MediaStream) => void;
      onTrackAdded?: (track: MediaStreamTrack, stream: MediaStream) => void;
    },
    onStateChange?: (state: BroadcastState) => void
  ): Promise<{ stream: MediaStream; isVideoOn: boolean; isMicOn: boolean }> {
    await this.unsubscribeFromRemoteBroadcast(streamId).catch(() => {});

    const uid = auth.currentUser?.uid || `viewer_${Date.now()}`;
    const channelId = `live:${streamId}`;
    const remoteStream = new MediaStream();

    const session: BuiltinLiveViewerSession = {
      streamId,
      channelId,
      userId: uid,
      remoteStream,
      publisherUid: null,
      link: null,
      isVideoOn: options.isVideoOn !== false,
      isMicOn: options.isMicOn !== false,
      audioMuted: false,
      isClosed: false,
      offerRetryTimer: null,
      unsubSignal: null,
      onConnectionStateChange: options.onConnectionStateChange,
      onStreamReconnected: options.onStreamReconnected,
      onTrackAdded: options.onTrackAdded,
      onStateChange,
    };
    this.liveViewerSessions.set(streamId, session);

    options.onConnectionStateChange?.('connecting');
    const iceServers = await this.getIceServers();
    if (session.isClosed) {
      return { stream: remoteStream, isVideoOn: session.isVideoOn, isMicOn: session.isMicOn };
    }

    const requestOfferFromPublisher = (pubUid: string) => {
      if (session.isClosed || !pubUid) return;
      realtimeSocket.sendWebRtcSignal(channelId, pubUid, 'renegotiate');
    };

    const ensureViewerPeer = (pubUid: string): PeerLink => {
      if (session.link && session.link.peerId === pubUid && session.link.pc.signalingState !== 'closed') {
        return session.link;
      }
      if (session.link) {
        this.closePeerLink(session.link);
        session.link = null;
      }

      const pc = this.createPeerConnection(iceServers);
      const link: PeerLink = {
        peerId: pubUid,
        pc,
        pendingIce: [],
        makingOffer: false,
        isPolite: true,
        remoteStream: session.remoteStream,
        renegotiateTimer: null,
        disconnectRecoveryTimer: null,
      };
      session.publisherUid = pubUid;
      session.link = link;

      pc.onicecandidate = (ev) => {
        if (session.isClosed || !ev.candidate) return;
        realtimeSocket.sendWebRtcSignal(channelId, pubUid, 'ice', {
          candidate: ev.candidate.toJSON(),
        });
      };

      pc.ontrack = (ev) => {
        if (session.isClosed || !ev.track) return;
        const incoming = ev.track;
        // Replace any stale ended track of the same kind so video/audio elements update cleanly
        for (const existingTrack of session.remoteStream.getTracks()) {
          if (existingTrack.kind === incoming.kind && existingTrack.id !== incoming.id) {
            try {
              session.remoteStream.removeTrack(existingTrack);
            } catch {
              // ignore
            }
          }
        }
        if (!session.remoteStream.getTracks().some((t) => t.id === incoming.id)) {
          session.remoteStream.addTrack(incoming);
        }
        if (incoming.kind === 'audio') {
          incoming.enabled = !session.audioMuted;
        }
        session.onTrackAdded?.(incoming, session.remoteStream);
      };

      pc.oniceconnectionstatechange = () => {
        if (session.isClosed) return;
        const st = pc.iceConnectionState;
        if (st === 'connected' || st === 'completed') {
          if (link.disconnectRecoveryTimer) {
            clearTimeout(link.disconnectRecoveryTimer);
            link.disconnectRecoveryTimer = null;
          }
          session.onConnectionStateChange?.('connected');
          session.onStreamReconnected?.(session.remoteStream);
        } else if (st === 'checking' || st === 'new') {
          session.onConnectionStateChange?.('connecting');
        } else if (st === 'disconnected') {
          session.onConnectionStateChange?.('reconnecting');
          if (!link.disconnectRecoveryTimer) {
            link.disconnectRecoveryTimer = setTimeout(() => {
              link.disconnectRecoveryTimer = null;
              if (!session.isClosed && session.publisherUid && pc.iceConnectionState !== 'connected' && pc.iceConnectionState !== 'completed') {
                requestOfferFromPublisher(session.publisherUid);
              }
            }, 4200);
          }
        } else if (st === 'failed') {
          session.onConnectionStateChange?.('reconnecting');
          requestOfferFromPublisher(pubUid);
        }
      };

      return link;
    };

    session.unsubSignal = realtimeSocket.onWebRtcEvent(channelId, (ev: WebRtcSocketEvent) => {
      if (session.isClosed) return;
      if (ev.type === 'webrtc:peers') {
        const pub = ev.peers.find((p) => p.role === 'publisher' && p.uid !== uid);
        if (pub) {
          session.publisherUid = pub.uid;
          // If publisher didn't already initiate offer within 1.8s, request one
          if (session.offerRetryTimer) clearTimeout(session.offerRetryTimer);
          session.offerRetryTimer = setTimeout(() => {
            session.offerRetryTimer = null;
            if (!session.isClosed && (!session.link || !session.link.pc.remoteDescription)) {
              requestOfferFromPublisher(pub.uid);
            }
          }, 1800);
        }
      } else if (ev.type === 'webrtc:peer_joined') {
        if (ev.peer?.role === 'publisher' && ev.peer.uid !== uid) {
          session.publisherUid = ev.peer.uid;
          if (session.offerRetryTimer) clearTimeout(session.offerRetryTimer);
          session.offerRetryTimer = setTimeout(() => {
            session.offerRetryTimer = null;
            if (!session.isClosed && (!session.link || !session.link.pc.remoteDescription)) {
              requestOfferFromPublisher(ev.peer.uid);
            }
          }, 1800);
        }
      } else if (ev.type === 'webrtc:peer_left') {
        if (ev.uid === session.publisherUid) {
          session.onConnectionStateChange?.('reconnecting');
        }
      } else if (ev.type === 'webrtc:signal') {
        const pubUid = ev.fromUserId;
        if (!pubUid || pubUid === uid) return;
        if (ev.signalType === 'media_state' && ev.meta) {
          if (typeof ev.meta.isVideoOn === 'boolean') session.isVideoOn = ev.meta.isVideoOn;
          if (typeof ev.meta.isMicOn === 'boolean') session.isMicOn = ev.meta.isMicOn;
          session.onStateChange?.({ isVideoOn: session.isVideoOn, isMicOn: session.isMicOn });
          return;
        }
        if (ev.signalType === 'offer' && ev.sdp) {
          if (session.offerRetryTimer) {
            clearTimeout(session.offerRetryTimer);
            session.offerRetryTimer = null;
          }
          if (ev.meta) {
            if (typeof ev.meta.isVideoOn === 'boolean') session.isVideoOn = ev.meta.isVideoOn;
            if (typeof ev.meta.isMicOn === 'boolean') session.isMicOn = ev.meta.isMicOn;
            session.onStateChange?.({ isVideoOn: session.isVideoOn, isMicOn: session.isMicOn });
          }
          const link = ensureViewerPeer(pubUid);
          link.pc
            .setRemoteDescription(new RTCSessionDescription(ev.sdp))
            .then(async () => {
              await this.flushPendingIce(link);
              const answer = await link.pc.createAnswer();
              if (session.isClosed || link.pc.signalingState === 'closed') return;
              await link.pc.setLocalDescription(answer);
              realtimeSocket.sendWebRtcSignal(channelId, pubUid, 'answer', {
                sdp: link.pc.localDescription
                  ? { type: link.pc.localDescription.type, sdp: link.pc.localDescription.sdp }
                  : answer,
              });
            })
            .catch(() => {
              // If peer entered bad signaling state, cleanly rebuild on next offer
              if (session.link === link) {
                this.closePeerLink(link);
                session.link = null;
                requestOfferFromPublisher(pubUid);
              }
            });
        } else if (ev.signalType === 'ice' && ev.candidate) {
          const link = ensureViewerPeer(pubUid);
          if (link.pc.remoteDescription) {
            link.pc.addIceCandidate(new RTCIceCandidate(ev.candidate)).catch(() => {});
          } else if (link.pendingIce.length < 60) {
            link.pendingIce.push(ev.candidate);
          }
        }
      }
    });

    realtimeSocket.ensureConnected();
    realtimeSocket.joinWebRtcChannel(channelId, 'live', 'subscriber');

    // Return stream handle right away so video element binds immediately as tracks arrive
    return {
      stream: remoteStream,
      isVideoOn: session.isVideoOn,
      isMicOn: session.isMicOn,
    };
  }

  public async flipCamera(streamId: string): Promise<MediaStream | null> {
    const session = this.liveHostSessions.get(streamId);
    if (!session || session.isClosed) return null;
    const nextFacing: 'user' | 'environment' = session.facing === 'user' ? 'environment' : 'user';
    try {
      const nextCam = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: nextFacing },
          width: { ideal: session.isGuestPublisher ? 480 : 720, max: 1280 },
          height: { ideal: session.isGuestPublisher ? 640 : 1280, max: 1280 },
          frameRate: { ideal: 24, max: 30 },
        },
        audio: false,
      });
      const newVideoTrack = nextCam.getVideoTracks()[0];
      if (!newVideoTrack) return session.stream;
      void resetCameraTrackToWidestFov(newVideoTrack).catch(() => {});
      newVideoTrack.enabled = session.isVideoOn;

      const oldVideoTrack = session.activeVideoTrack;
      session.facing = nextFacing;
      session.activeVideoTrack = newVideoTrack;

      if (oldVideoTrack) {
        try {
          session.stream.removeTrack(oldVideoTrack);
          oldVideoTrack.stop();
        } catch {
          // ignore
        }
      }
      session.stream.addTrack(newVideoTrack);

      // If no beauty-filter custom track is overriding, swap track directly on all viewer senders
      if (!session.customVideoTrack) {
        for (const link of session.peers.values()) {
          const sender = link.pc.getSenders().find((s) => s.track?.kind === 'video');
          if (sender) {
            await sender.replaceTrack(newVideoTrack).catch(() => {});
          }
        }
      }
      return session.stream;
    } catch {
      return session.stream;
    }
  }

  public setHostMicState(streamId: string, isMicOn: boolean): void {
    const session = this.liveHostSessions.get(streamId);
    if (!session || session.isClosed) return;
    session.isMicOn = isMicOn;
    session.stream.getAudioTracks().forEach((t) => {
      t.enabled = isMicOn;
    });
    for (const viewerUid of session.peers.keys()) {
      realtimeSocket.sendWebRtcSignal(session.channelId, viewerUid, 'media_state', {
        meta: { isVideoOn: session.isVideoOn, isMicOn: session.isMicOn },
      });
    }
  }

  public setHostCameraState(streamId: string, isVideoOn: boolean): void {
    const session = this.liveHostSessions.get(streamId);
    if (!session || session.isClosed) return;
    session.isVideoOn = isVideoOn;
    session.stream.getVideoTracks().forEach((t) => {
      t.enabled = isVideoOn;
    });
    if (session.customVideoTrack) {
      session.customVideoTrack.enabled = isVideoOn;
    }
    for (const viewerUid of session.peers.keys()) {
      realtimeSocket.sendWebRtcSignal(session.channelId, viewerUid, 'media_state', {
        meta: { isVideoOn: session.isVideoOn, isMicOn: session.isMicOn },
      });
    }
  }

  public async replaceHostVideoTrack(
    streamId: string,
    customVideoTrack: MediaStreamTrack | null
  ): Promise<boolean> {
    const session = this.liveHostSessions.get(streamId);
    if (!session || session.isClosed) return false;
    session.customVideoTrack = customVideoTrack;
    const effectiveTrack = customVideoTrack || session.activeVideoTrack;
    if (!effectiveTrack) return false;
    effectiveTrack.enabled = session.isVideoOn;
    for (const link of session.peers.values()) {
      const sender = link.pc.getSenders().find((s) => s.track?.kind === 'video');
      if (sender) {
        await sender.replaceTrack(effectiveTrack).catch(() => {});
      }
    }
    return true;
  }

  public setViewerAudioMuted(streamId: string, muted: boolean): void {
    const session = this.liveViewerSessions.get(streamId);
    if (!session) return;
    session.audioMuted = muted;
    session.remoteStream.getAudioTracks().forEach((t) => {
      t.enabled = !muted;
    });
  }

  public async getHostNetworkLatencyStats(streamId: string): Promise<{
    rttMs: number | null;
    packetLossPct: number | null;
    jitterMs: number | null;
    connectionState: string;
  }> {
    const session = this.liveHostSessions.get(streamId);
    if (!session || session.isClosed || session.peers.size === 0) {
      return { rttMs: null, packetLossPct: null, jitterMs: null, connectionState: session ? 'connected' : 'disconnected' };
    }
    return this.aggregatePeerStats(Array.from(session.peers.values()));
  }

  public async stopHostBroadcast(streamId: string): Promise<void> {
    const session = this.liveHostSessions.get(streamId);
    if (!session) return;
    session.isClosed = true;
    this.liveHostSessions.delete(streamId);
    if (session.unsubSignal) {
      session.unsubSignal();
      session.unsubSignal = null;
    }
    for (const link of session.peers.values()) {
      this.closePeerLink(link);
    }
    session.peers.clear();
    realtimeSocket.leaveWebRtcChannel(session.channelId);
    session.stream.getTracks().forEach((t) => {
      try {
        t.stop();
      } catch {
        // ignore
      }
    });
  }

  public async unsubscribeFromRemoteBroadcast(streamId: string): Promise<void> {
    const session = this.liveViewerSessions.get(streamId);
    if (!session) return;
    session.isClosed = true;
    this.liveViewerSessions.delete(streamId);
    if (session.offerRetryTimer) {
      clearTimeout(session.offerRetryTimer);
      session.offerRetryTimer = null;
    }
    if (session.unsubSignal) {
      session.unsubSignal();
      session.unsubSignal = null;
    }
    this.closePeerLink(session.link);
    session.link = null;
    realtimeSocket.leaveWebRtcChannel(session.channelId);
    session.remoteStream.getTracks().forEach((t) => {
      try {
        session.remoteStream.removeTrack(t);
      } catch {
        // ignore
      }
    });
  }

  // ============================================================================
  // PARTY ROOM VOICE ENGINE (SPEAKER-ONLY MESH OVER BUILT-IN WEBRTC)
  // ============================================================================

  private setupPartyLocalMeter(session: BuiltinPartySession, stream: MediaStream | null): void {
    this.teardownPartyLocalMeter(session);
    if (!stream || typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      session.analyserCtx = ctx;
      session.analyserNode = analyser;
      session.analyserData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
    } catch {
      // non-fatal
    }
  }

  private teardownPartyLocalMeter(session: BuiltinPartySession): void {
    if (session.analyserCtx && session.analyserCtx.state !== 'closed') {
      session.analyserCtx.close().catch(() => {});
    }
    session.analyserCtx = null;
    session.analyserNode = null;
    session.analyserData = null;
  }

  private async openPartyMic(session: BuiltinPartySession): Promise<MediaStream | null> {
    if (session.processedMicStream && session.processedMicStream.getAudioTracks().some((t) => t.readyState === 'live')) {
      session.processedMicStream.getAudioTracks().forEach((t) => {
        t.enabled = !session.isMuted;
      });
      return session.processedMicStream;
    }

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      const e: any = new Error('Microphone API is unavailable on this device.');
      e.code = 'MIC_PERMISSION_REQUIRED';
      throw e;
    }

    let rawStream: MediaStream;
    try {
      rawStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          channelCount: 1,
        },
        video: false,
      });
    } catch (err: any) {
      const e: any = new Error('Microphone permission is required to speak on a Party seat.');
      e.code = 'MIC_PERMISSION_REQUIRED';
      e.name = err?.name || 'NotAllowedError';
      throw e;
    }

    session.rawMicStream = rawStream;
    let effectiveStream = rawStream;
    try {
      const filtered = await audioFilter.attachInputStream(rawStream, {
        preset: session.voiceFilterPreset || 'normal',
        isMuted: session.isMuted,
      });
      if (filtered && filtered.getAudioTracks().length > 0) {
        effectiveStream = filtered;
      }
    } catch {
      effectiveStream = rawStream;
    }
    effectiveStream.getAudioTracks().forEach((t) => {
      t.enabled = !session.isMuted;
    });
    session.processedMicStream = effectiveStream;
    this.setupPartyLocalMeter(session, effectiveStream);
    this.notifyAudioTrackListeners();
    return effectiveStream;
  }

  private releasePartyMic(session: BuiltinPartySession): void {
    this.teardownPartyLocalMeter(session);
    if (session.rawMicStream) {
      session.rawMicStream.getTracks().forEach((t) => {
        try {
          t.stop();
        } catch {
          // ignore
        }
      });
      session.rawMicStream = null;
    }
    if (session.processedMicStream) {
      session.processedMicStream.getTracks().forEach((t) => {
        try {
          t.stop();
        } catch {
          // ignore
        }
      });
      session.processedMicStream = null;
    }
    this.notifyAudioTrackListeners();
  }

  private shouldInitiatePartyOffer(myUid: string, myRole: 'publisher' | 'subscriber', remoteUid: string, remoteRole: 'publisher' | 'subscriber'): boolean {
    if (myRole === 'publisher' && remoteRole === 'subscriber') return true;
    if (myRole === 'subscriber' && remoteRole === 'publisher') return false;
    if (myRole === 'publisher' && remoteRole === 'publisher') {
      return myUid < remoteUid;
    }
    return false;
  }

  private emitPartyParticipants(session: BuiltinPartySession): void {
    const list: PartyParticipantPresence[] = [];
    const now = Date.now();
    session.peerRoles.forEach((role, peerUid) => {
      list.push({
        userId: peerUid,
        uniqueId: peerUid,
        displayName: peerUid,
        avatar: '',
        level: 1,
        vipTier: 0,
        isHost: false,
        joinedAtMs: now,
        sfuSessionId: `builtin_webrtc:${session.roomId}`,
        trackName: role === 'publisher' ? 'builtin-webrtc-audio' : null,
        mid: null,
        isPublishing: role === 'publisher',
        listenOnly: role !== 'publisher',
        isMuted: false,
        isSpeaking: false,
        lastSeenAtMs: now,
      });
    });
    session.callbacks.onParticipantsChange?.(list);
  }

  private async reconcilePartyPeer(
    session: BuiltinPartySession,
    remoteUid: string,
    remoteRole: 'publisher' | 'subscriber',
    iceServers: RTCIceServer[],
    forceOffer = false
  ): Promise<void> {
    if (session.isClosed || !remoteUid || remoteUid === session.userId) return;
    const myRole: 'publisher' | 'subscriber' = session.canSpeak ? 'publisher' : 'subscriber';
    const needConnection = myRole === 'publisher' || remoteRole === 'publisher';

    if (!needConnection) {
      // Neither side is speaking — close any leftover PC to save CPU & bandwidth!
      const old = session.peers.get(remoteUid);
      if (old) {
        this.closePeerLink(old);
        session.peers.delete(remoteUid);
      }
      if (session.activeRemoteStreams.delete(remoteUid)) {
        this.notifyAudioTrackListeners();
        this.emitPartyParticipants(session);
      }
      return;
    }

    const iShouldOffer = this.shouldInitiatePartyOffer(session.userId, myRole, remoteUid, remoteRole);
    let link = session.peers.get(remoteUid);

    if (!link || link.pc.signalingState === 'closed') {
      const pc = this.createPeerConnection(iceServers);
      const remoteStream = new MediaStream();
      link = {
        peerId: remoteUid,
        pc,
        pendingIce: [],
        makingOffer: false,
        isPolite: !iShouldOffer,
        remoteStream,
        renegotiateTimer: null,
        disconnectRecoveryTimer: null,
      };
      session.peers.set(remoteUid, link);

      pc.onicecandidate = (ev) => {
        if (session.isClosed || !ev.candidate) return;
        realtimeSocket.sendWebRtcSignal(session.channelId, remoteUid, 'ice', {
          candidate: ev.candidate.toJSON(),
        });
      };

      pc.ontrack = (ev) => {
        if (session.isClosed || !ev.track || ev.track.kind !== 'audio') return;
        const incoming = ev.track;
        for (const t of link!.remoteStream.getAudioTracks()) {
          if (t.id !== incoming.id) {
            try {
              link!.remoteStream.removeTrack(t);
            } catch {
              // ignore
            }
          }
        }
        if (!link!.remoteStream.getAudioTracks().some((t) => t.id === incoming.id)) {
          link!.remoteStream.addTrack(incoming);
        }
        session.activeRemoteStreams.set(remoteUid, link!.remoteStream);
        this.notifyAudioTrackListeners();
        this.emitPartyParticipants(session);
      };

      pc.oniceconnectionstatechange = () => {
        if (session.isClosed) return;
        const st = pc.iceConnectionState;
        if (st === 'connected' || st === 'completed') {
          if (link!.disconnectRecoveryTimer) {
            clearTimeout(link!.disconnectRecoveryTimer);
            link!.disconnectRecoveryTimer = null;
          }
        } else if (st === 'failed') {
          const curMyRole: 'publisher' | 'subscriber' = session.canSpeak ? 'publisher' : 'subscriber';
          const curRemoteRole = session.peerRoles.get(remoteUid) || 'subscriber';
          if (this.shouldInitiatePartyOffer(session.userId, curMyRole, remoteUid, curRemoteRole)) {
            void this.sendPartyOffer(session, link!, true);
          } else {
            realtimeSocket.sendWebRtcSignal(session.channelId, remoteUid, 'renegotiate');
          }
        }
      };
    }

    // Sync local mic track onto this PeerConnection if speaking, upgrading any existing
    // recvonly audio transceiver to sendrecv so newly seated users transmit voice immediately.
    let trackChanged = false;
    const localAudioTrack = session.canSpeak ? session.processedMicStream?.getAudioTracks()[0] || null : null;
    const transceivers = typeof link.pc.getTransceivers === 'function' ? link.pc.getTransceivers() : [];
    const audioTransceiver = transceivers.find(
      (t) =>
        t.receiver?.track?.kind === 'audio' ||
        t.sender?.track?.kind === 'audio' ||
        (t.sender as any)?._amAudioSender
    );
    const audioSender =
      audioTransceiver?.sender ||
      link.pc.getSenders().find((s) => s.track?.kind === 'audio' || (s as any)._amAudioSender);

    if (localAudioTrack && localAudioTrack.readyState === 'live') {
      if (audioTransceiver) {
        if (audioTransceiver.direction !== 'sendrecv' && audioTransceiver.direction !== 'sendonly') {
          try {
            audioTransceiver.direction = 'sendrecv';
            trackChanged = true;
          } catch {
            // ignore
          }
        }
        if (audioTransceiver.sender.track !== localAudioTrack) {
          await audioTransceiver.sender.replaceTrack(localAudioTrack).catch(() => {});
          trackChanged = true;
        }
        (audioTransceiver.sender as any)._amAudioSender = true;
      } else if (audioSender) {
        if (audioSender.track !== localAudioTrack) {
          await audioSender.replaceTrack(localAudioTrack).catch(() => {});
          trackChanged = true;
        }
      } else {
        const added = link.pc.addTrack(localAudioTrack, session.processedMicStream!);
        (added as any)._amAudioSender = true;
        trackChanged = true;
      }
    } else {
      if (audioTransceiver && (audioTransceiver.direction === 'sendrecv' || audioTransceiver.direction === 'sendonly')) {
        try {
          audioTransceiver.direction = 'recvonly';
          trackChanged = true;
        } catch {
          // ignore
        }
      }
      if (audioSender && audioSender.track) {
        await audioSender.replaceTrack(null).catch(() => {});
        trackChanged = true;
      }
    }

    link.isPolite = !iShouldOffer;

    if (iShouldOffer && (forceOffer || trackChanged || !link.pc.localDescription)) {
      await this.sendPartyOffer(session, link, false);
    } else if (!iShouldOffer && (forceOffer || trackChanged)) {
      // Polite peer cannot initiate the offer itself — request an immediate renegotiation
      // from the offerer even when remoteDescription is already set (e.g. viewer -> speaker).
      realtimeSocket.sendWebRtcSignal(session.channelId, remoteUid, 'renegotiate');
      if (link.renegotiateTimer) clearTimeout(link.renegotiateTimer);
      link.renegotiateTimer = setTimeout(() => {
        link!.renegotiateTimer = null;
        if (!session.isClosed && link!.pc.signalingState === 'stable') {
          realtimeSocket.sendWebRtcSignal(session.channelId, remoteUid, 'renegotiate');
        }
      }, 1600);
    } else if (!iShouldOffer && !link.pc.remoteDescription) {
      // Wait briefly for offerer; if nothing arrives in 1.8s, nudge them cleanly
      if (link.renegotiateTimer) clearTimeout(link.renegotiateTimer);
      link.renegotiateTimer = setTimeout(() => {
        link!.renegotiateTimer = null;
        if (!session.isClosed && !link!.pc.remoteDescription) {
          realtimeSocket.sendWebRtcSignal(session.channelId, remoteUid, 'renegotiate');
        }
      }, 1800);
    }
  }

  private async sendPartyOffer(
    session: BuiltinPartySession,
    link: PeerLink,
    iceRestart: boolean
  ): Promise<void> {
    if (session.isClosed || link.makingOffer || link.pc.connectionState === 'closed' || (link.pc.signalingState as string) === 'closed') return;
    link.makingOffer = true;
    try {
      const offer = await link.pc.createOffer({
        offerToReceiveAudio: true,
        offerToReceiveVideo: false,
        iceRestart,
      });
      if (session.isClosed || (link.pc.connectionState as string) === 'closed' || (link.pc.signalingState as string) === 'closed') return;
      await link.pc.setLocalDescription(offer);
      realtimeSocket.sendWebRtcSignal(session.channelId, link.peerId, 'offer', {
        sdp: link.pc.localDescription
          ? { type: link.pc.localDescription.type, sdp: link.pc.localDescription.sdp }
          : offer,
      });
    } catch {
      // ignore transient collision
    } finally {
      link.makingOffer = false;
    }
  }

  public async startPartyVoice(
    roomId: string,
    userId: string,
    isMuted: boolean,
    listenOnly: boolean,
    options: PartyCallbacks & { profile?: PartyProfile } = {}
  ): Promise<void> {
    await this.stopPartyVoice(roomId).catch(() => {});

    const channelId = `party:${roomId}`;
    const session: BuiltinPartySession = {
      roomId,
      channelId,
      userId,
      canSpeak: !listenOnly,
      isMuted: isMuted || listenOnly,
      isSpeaking: false,
      isClosed: false,
      rawMicStream: null,
      processedMicStream: null,
      voiceFilterPreset: 'normal',
      analyserCtx: null,
      analyserNode: null,
      analyserData: null,
      peerRoles: new Map(),
      peers: new Map(),
      activeRemoteStreams: new Map(),
      unsubSignal: null,
      callbacks: options,
      profile: options.profile,
    };
    this.partySessions.set(roomId, session);

    options.onConnectionStateChange?.('connecting');

    if (!listenOnly) {
      await this.openPartyMic(session);
    }

    const iceServers = await this.getIceServers();
    if (session.isClosed) return;

    session.unsubSignal = realtimeSocket.onWebRtcEvent(channelId, (ev: WebRtcSocketEvent) => {
      if (session.isClosed) return;

      if (ev.type === 'webrtc:peers') {
        for (const peer of ev.peers) {
          if (!peer.uid || peer.uid === userId) continue;
          session.peerRoles.set(peer.uid, peer.role);
          void this.reconcilePartyPeer(session, peer.uid, peer.role, iceServers);
        }
        this.emitPartyParticipants(session);
      } else if (ev.type === 'webrtc:peer_joined') {
        const peer = ev.peer;
        if (!peer?.uid || peer.uid === userId) return;
        session.peerRoles.set(peer.uid, peer.role);
        void this.reconcilePartyPeer(session, peer.uid, peer.role, iceServers, true);
        this.emitPartyParticipants(session);
      } else if (ev.type === 'webrtc:peer_role') {
        if (!ev.uid || ev.uid === userId) return;
        session.peerRoles.set(ev.uid, ev.role);
        if (ev.role === 'subscriber') {
          if (session.activeRemoteStreams.delete(ev.uid)) {
            this.notifyAudioTrackListeners();
          }
        }
        void this.reconcilePartyPeer(session, ev.uid, ev.role, iceServers, true);
        this.emitPartyParticipants(session);
      } else if (ev.type === 'webrtc:peer_left') {
        session.peerRoles.delete(ev.uid);
        const link = session.peers.get(ev.uid);
        if (link) {
          this.closePeerLink(link);
          session.peers.delete(ev.uid);
        }
        if (session.activeRemoteStreams.delete(ev.uid)) {
          this.notifyAudioTrackListeners();
        }
        this.emitPartyParticipants(session);
      } else if (ev.type === 'webrtc:signal') {
        const remoteUid = ev.fromUserId;
        if (!remoteUid || remoteUid === userId) return;
        const remoteRole = session.peerRoles.get(remoteUid) || 'publisher';

        if (ev.signalType === 'renegotiate') {
          void this.reconcilePartyPeer(session, remoteUid, remoteRole, iceServers, true);
          return;
        }

        const handleSignal = async () => {
          let link = session.peers.get(remoteUid);
          if (!link || link.pc.signalingState === 'closed') {
            await this.reconcilePartyPeer(session, remoteUid, remoteRole, iceServers, false);
            link = session.peers.get(remoteUid);
          }
          if (!link || link.pc.signalingState === 'closed') return;

          if (ev.signalType === 'offer' && ev.sdp) {
            const offerCollision = link.makingOffer || link.pc.signalingState !== 'stable';
            if (offerCollision && !link.isPolite) {
              return; // Impolite peer ignores colliding offer
            }
            if (link.renegotiateTimer) {
              clearTimeout(link.renegotiateTimer);
              link.renegotiateTimer = null;
            }
            await link.pc.setRemoteDescription(new RTCSessionDescription(ev.sdp));
            await this.flushPendingIce(link);
            // Attach or upgrade local mic track onto the negotiated audio transceiver before answering
            const localTrack = session.canSpeak ? session.processedMicStream?.getAudioTracks()[0] || null : null;
            if (localTrack && localTrack.readyState === 'live') {
              const transceivers = typeof link.pc.getTransceivers === 'function' ? link.pc.getTransceivers() : [];
              const audioTransceiver = transceivers.find(
                (t) =>
                  t.receiver?.track?.kind === 'audio' ||
                  t.sender?.track?.kind === 'audio' ||
                  (t.sender as any)?._amAudioSender
              );
              if (audioTransceiver) {
                try {
                  audioTransceiver.direction = 'sendrecv';
                } catch {
                  // ignore
                }
                if (audioTransceiver.sender.track !== localTrack) {
                  await audioTransceiver.sender.replaceTrack(localTrack).catch(() => {});
                }
                (audioTransceiver.sender as any)._amAudioSender = true;
              } else {
                const hasAudioSender = link.pc.getSenders().some((s) => s.track?.kind === 'audio');
                if (!hasAudioSender) {
                  const added = link.pc.addTrack(localTrack, session.processedMicStream!);
                  (added as any)._amAudioSender = true;
                }
              }
            }
            const answer = await link.pc.createAnswer();
            if (session.isClosed || link.pc.connectionState === 'closed' || (link.pc.signalingState as string) === 'closed') return;
            await link.pc.setLocalDescription(answer);
            realtimeSocket.sendWebRtcSignal(channelId, remoteUid, 'answer', {
              sdp: link.pc.localDescription
                ? { type: link.pc.localDescription.type, sdp: link.pc.localDescription.sdp }
                : answer,
            });
          } else if (ev.signalType === 'answer' && ev.sdp) {
            if (link.pc.signalingState === 'have-local-offer') {
              await link.pc.setRemoteDescription(new RTCSessionDescription(ev.sdp));
              await this.flushPendingIce(link);
            }
          } else if (ev.signalType === 'ice' && ev.candidate) {
            if (link.pc.remoteDescription) {
              await link.pc.addIceCandidate(new RTCIceCandidate(ev.candidate)).catch(() => {});
            } else if (link.pendingIce.length < 60) {
              link.pendingIce.push(ev.candidate);
            }
          }
        };

        void handleSignal().catch(() => {});
      }
    });

    realtimeSocket.ensureConnected();
    realtimeSocket.joinWebRtcChannel(channelId, 'party', listenOnly ? 'subscriber' : 'publisher');
    options.onConnectionStateChange?.('connected');
  }

  public async setPartySpeakingMode(
    roomId: string,
    _userId: string,
    canSpeak: boolean,
    muted: boolean
  ): Promise<void> {
    const session = this.partySessions.get(roomId);
    if (!session || session.isClosed) return;

    const prevCanSpeak = session.canSpeak;
    session.canSpeak = canSpeak;
    session.isMuted = !canSpeak || muted;

    if (canSpeak) {
      await this.openPartyMic(session);
    } else {
      this.releasePartyMic(session);
    }

    realtimeSocket.ensureConnected();
    const targetRole: 'publisher' | 'subscriber' = canSpeak ? 'publisher' : 'subscriber';
    if (session.peerRoles.size === 0) {
      // Re-join WebRTC signaling channel if peer list was empty (e.g. WS auth race on initial join)
      realtimeSocket.joinWebRtcChannel(session.channelId, 'party', targetRole);
    } else {
      realtimeSocket.updateWebRtcRole(session.channelId, targetRole);
    }

    const iceServers = await this.getIceServers();
    if (session.isClosed) return;

    const shouldForceRenegotiate = prevCanSpeak !== canSpeak || canSpeak;
    for (const [remoteUid, remoteRole] of session.peerRoles.entries()) {
      await this.reconcilePartyPeer(session, remoteUid, remoteRole, iceServers, shouldForceRenegotiate);
    }
    this.notifyAudioTrackListeners();
  }

  public togglePartyMicrophone(roomId: string, enabled: boolean): { muted: boolean } {
    const session = this.partySessions.get(roomId);
    if (!session || session.isClosed) return { muted: true };
    session.isMuted = !enabled || !session.canSpeak;
    session.processedMicStream?.getAudioTracks().forEach((t) => {
      t.enabled = !session.isMuted;
    });
    session.rawMicStream?.getAudioTracks().forEach((t) => {
      t.enabled = !session.isMuted;
    });
    return { muted: session.isMuted };
  }

  public async setPartyVoiceFilter(
    roomId: string,
    preset: VoiceFilterPresetId
  ): Promise<VoiceFilterPresetId> {
    const session = this.partySessions.get(roomId);
    if (!session || session.isClosed) return preset;
    session.voiceFilterPreset = preset;
    if (!session.canSpeak || !session.rawMicStream) return preset;

    let nextStream = session.rawMicStream;
    try {
      const filtered = await audioFilter.attachInputStream(session.rawMicStream, {
        preset,
        isMuted: session.isMuted,
      });
      if (filtered && filtered.getAudioTracks().length > 0) {
        nextStream = filtered;
      }
    } catch {
      nextStream = session.rawMicStream;
    }
    nextStream.getAudioTracks().forEach((t) => {
      t.enabled = !session.isMuted;
    });
    session.processedMicStream = nextStream;
    this.setupPartyLocalMeter(session, nextStream);

    const newTrack = nextStream.getAudioTracks()[0] || null;
    if (newTrack) {
      for (const link of session.peers.values()) {
        const sender = link.pc.getSenders().find((s) => s.track?.kind === 'audio' || (s as any)._amAudioSender);
        if (sender) {
          await sender.replaceTrack(newTrack).catch(() => {});
        }
      }
    }
    this.notifyAudioTrackListeners();
    return preset;
  }

  public getPartySpeakingVolume(roomId?: string | null): number {
    const session = roomId
      ? this.partySessions.get(roomId)
      : Array.from(this.partySessions.values())[0];
    if (!session || session.isClosed || session.isMuted || !session.canSpeak) return 0;
    if (!session.analyserNode || !session.analyserData) return 0;
    try {
      session.analyserNode.getByteTimeDomainData(session.analyserData);
      let sumSq = 0;
      for (let i = 0; i < session.analyserData.length; i += 1) {
        const v = (session.analyserData[i] - 128) / 128;
        sumSq += v * v;
      }
      const rms = Math.sqrt(sumSq / session.analyserData.length);
      return Math.min(100, Math.round(rms * 280));
    } catch {
      return 0;
    }
  }

  public getActivePartyRemoteStreams(roomId: string): Array<{ peerId: string; stream: MediaStream }> {
    const session = this.partySessions.get(roomId);
    if (!session || session.isClosed) return [];
    const out: Array<{ peerId: string; stream: MediaStream }> = [];
    session.activeRemoteStreams.forEach((stream, peerId) => {
      if (stream.getAudioTracks().some((t) => t.readyState === 'live')) {
        out.push({ peerId, stream });
      }
    });
    return out;
  }

  public getVisualizerAudioTracks(
    roomId: string
  ): Array<{ id: string; track: MediaStreamTrack; kind: 'local' | 'remote' }> {
    const session = this.partySessions.get(roomId);
    if (!session || session.isClosed) return [];
    const tracks: Array<{ id: string; track: MediaStreamTrack; kind: 'local' | 'remote' }> = [];
    if (session.canSpeak && !session.isMuted && session.processedMicStream) {
      for (const t of session.processedMicStream.getAudioTracks()) {
        if (t.readyState === 'live') {
          tracks.push({ id: `builtin:local:${t.id}`, track: t, kind: 'local' });
        }
      }
    }
    session.activeRemoteStreams.forEach((stream, peerId) => {
      for (const t of stream.getAudioTracks()) {
        if (t.readyState === 'live') {
          tracks.push({ id: `builtin:${peerId}:${t.id}`, track: t, kind: 'remote' });
        }
      }
    });
    return tracks;
  }

  public async getPartyRemoteAudioActivity(roomId: string): Promise<Set<string>> {
    const active = new Set<string>();
    const session = this.partySessions.get(roomId);
    if (!session || session.isClosed) return active;

    await Promise.all(
      Array.from(session.peers.entries()).map(async ([peerUid, link]) => {
        if (link.pc.connectionState === 'closed') return;
        try {
          const stats = await link.pc.getStats();
          stats.forEach((report: any) => {
            if (report.type === 'inbound-rtp' && report.kind === 'audio') {
              const level = typeof report.audioLevel === 'number' ? report.audioLevel : 0;
              if (level >= 0.03) {
                active.add(peerUid);
              }
            }
          });
        } catch {
          // ignore
        }
      })
    );
    return active;
  }

  public async getPartyNetworkLatencyStats(roomId: string): Promise<{
    rttMs: number | null;
    packetLossPct: number | null;
    jitterMs: number | null;
    connectionState: string;
  }> {
    const session = this.partySessions.get(roomId);
    if (!session || session.isClosed) {
      return { rttMs: null, packetLossPct: null, jitterMs: null, connectionState: 'disconnected' };
    }
    if (session.peers.size === 0) {
      return { rttMs: null, packetLossPct: null, jitterMs: null, connectionState: 'connected' };
    }
    return this.aggregatePeerStats(Array.from(session.peers.values()));
  }

  public async recoverPartyConnection(roomId: string): Promise<void> {
    const session = this.partySessions.get(roomId);
    if (!session || session.isClosed) return;
    realtimeSocket.ensureConnected();
    realtimeSocket.joinWebRtcChannel(session.channelId, 'party', session.canSpeak ? 'publisher' : 'subscriber');
    const iceServers = await this.getIceServers();
    for (const [remoteUid, remoteRole] of session.peerRoles.entries()) {
      const link = session.peers.get(remoteUid);
      if (!link || link.pc.iceConnectionState === 'failed' || link.pc.iceConnectionState === 'disconnected') {
        await this.reconcilePartyPeer(session, remoteUid, remoteRole, iceServers, true);
      }
    }
  }

  public async stopPartyVoice(roomId?: string): Promise<void> {
    const targets = roomId ? [roomId] : Array.from(this.partySessions.keys());
    for (const id of targets) {
      const session = this.partySessions.get(id);
      if (!session) continue;
      session.isClosed = true;
      this.partySessions.delete(id);
      if (session.unsubSignal) {
        session.unsubSignal();
        session.unsubSignal = null;
      }
      for (const link of session.peers.values()) {
        this.closePeerLink(link);
      }
      session.peers.clear();
      session.activeRemoteStreams.clear();
      session.peerRoles.clear();
      this.releasePartyMic(session);
      realtimeSocket.leaveWebRtcChannel(session.channelId);
    }
    this.notifyAudioTrackListeners();
  }

  // ============================================================================
  // SHARED WEBRTC STATS AGGREGATOR
  // ============================================================================

  private async aggregatePeerStats(links: PeerLink[]): Promise<{
    rttMs: number | null;
    packetLossPct: number | null;
    jitterMs: number | null;
    connectionState: string;
  }> {
    const rtts: number[] = [];
    const jitters: number[] = [];
    let packetsLost = 0;
    let packetsTotal = 0;
    let anyConnected = false;

    await Promise.all(
      links.slice(0, 12).map(async (link) => {
        if (link.pc.connectionState === 'closed') return;
        if (link.pc.iceConnectionState === 'connected' || link.pc.iceConnectionState === 'completed') {
          anyConnected = true;
        }
        try {
          const stats = await link.pc.getStats();
          stats.forEach((report: any) => {
            if (report.type === 'candidate-pair' && report.state === 'succeeded' && typeof report.currentRoundTripTime === 'number') {
              rtts.push(report.currentRoundTripTime * 1000);
            } else if (report.type === 'remote-inbound-rtp') {
              if (typeof report.roundTripTime === 'number') {
                rtts.push(report.roundTripTime * 1000);
              }
              if (typeof report.jitter === 'number') {
                jitters.push(report.jitter * 1000);
              }
              if (typeof report.packetsLost === 'number') {
                packetsLost += Math.max(0, report.packetsLost);
              }
            } else if (report.type === 'inbound-rtp') {
              if (typeof report.jitter === 'number') {
                jitters.push(report.jitter * 1000);
              }
              if (typeof report.packetsLost === 'number') {
                packetsLost += Math.max(0, report.packetsLost);
              }
              if (typeof report.packetsReceived === 'number') {
                packetsTotal += Math.max(0, report.packetsReceived);
              }
            } else if (report.type === 'outbound-rtp' && typeof report.packetsSent === 'number') {
              packetsTotal += Math.max(0, report.packetsSent);
            }
          });
        } catch {
          // ignore
        }
      })
    );

    const avgRtt = rtts.length > 0 ? Math.round(rtts.reduce((a, b) => a + b, 0) / rtts.length) : null;
    const avgJitter = jitters.length > 0 ? Number((jitters.reduce((a, b) => a + b, 0) / jitters.length).toFixed(1)) : null;
    const totalWithLoss = packetsTotal + packetsLost;
    const lossPct =
      totalWithLoss > 0 ? Number(((packetsLost / totalWithLoss) * 100).toFixed(2)) : null;

    return {
      rttMs: avgRtt,
      packetLossPct: lossPct,
      jitterMs: avgJitter,
      connectionState: anyConnected ? 'connected' : 'connecting',
    };
  }
}

export const builtinWebRtcEngine = new BuiltinWebRtcEngine();
