import { agoraPartyEngine, type PartyCallbacks, type PartyProfile } from './agoraPartyEngine';
import { p2pStreamingEngine } from './webrtcService';
import { builtinWebRtcEngine } from './builtinWebRtcEngine';
import { rtcEngineManager } from './rtcEngineManager';
import { rtcUsageTracker } from './rtcUsageService';
import type { VoiceFilterPresetId } from './audioFilter';
import type { RtcEngineId } from '../types';

export type PartyRouterStartOptions = PartyCallbacks & {
  profile?: PartyProfile;
  roomParticipants?: PartyProfile[];
  /** Pinned engine from the Party Room document; preserves room engine regardless of subsequent admin switches */
  preferredEngine?: RtcEngineId;
};

/**
 * Unified Multi-Engine Party Room Voice Router.
 *
 * Guarantees:
 * 1. Both Agora RTC and Cloudflare SFU work independently for Party Rooms.
 * 2. Strict mutual exclusion: never allows two engines to hold the microphone at once (prevents echo/duplicate tracks).
 * 3. Session pinning: once a Party Room starts on an engine, it stays on that engine even if an admin switches
 *    the global/party engine for new rooms — zero mid-session disconnects!
 * 4. Automatic failover: if the selected engine fails to initialize/authorize and auto-failover is enabled
 *    with a healthy backup engine, seamlessly connects via the backup engine.
 */
class PartyRtcRouter {
  private activeEngineByRoom = new Map<string, RtcEngineId>();
  private currentRoomId: string | null = null;
  private sfuSpeakingTimer: ReturnType<typeof setInterval> | null = null;
  private sfuStatsTimer: ReturnType<typeof setInterval> | null = null;
  private sfuSpeakerEnabled = true;
  private sfuMuted = true;
  private sfuCanPublish = false;
  private sfuCallbacks: PartyCallbacks = {};
  private sfuLatencyByRoom = new Map<
    string,
    { rttMs: number | null; packetLossPct: number | null; jitterMs: number | null; connectionState: string; updatedAtMs: number }
  >();
  private audioTrackListeners = new Set<() => void>();

  constructor() {
    agoraPartyEngine.subscribeAudioTracks(() => {
      this.notifyAudioTrackListeners();
    });
    builtinWebRtcEngine.subscribeAudioTracks(() => {
      this.notifyAudioTrackListeners();
    });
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

  public subscribeAudioTracks(listener: () => void): () => void {
    this.audioTrackListeners.add(listener);
    return () => {
      this.audioTrackListeners.delete(listener);
    };
  }

  public getActiveEngine(roomId?: string | null): RtcEngineId {
    const id = roomId || this.currentRoomId;
    if (id && this.activeEngineByRoom.has(id)) {
      return this.activeEngineByRoom.get(id)!;
    }
    return rtcEngineManager.resolveEngineForNewSession('party');
  }

  private clearSfuTimers(): void {
    if (this.sfuSpeakingTimer) {
      clearInterval(this.sfuSpeakingTimer);
      this.sfuSpeakingTimer = null;
    }
    if (this.sfuStatsTimer) {
      clearInterval(this.sfuStatsTimer);
      this.sfuStatsTimer = null;
    }
  }

  private startWebRtcAuxiliaryBridges(roomId: string, engine: 'cloudflare_sfu' | 'builtin_webrtc'): void {
    this.clearSfuTimers();
    this.sfuSpeakingTimer = setInterval(async () => {
      if (this.currentRoomId !== roomId || this.activeEngineByRoom.get(roomId) !== engine) {
        return;
      }
      try {
        const localVol =
          this.sfuMuted || !this.sfuCanPublish
            ? 0
            : engine === 'builtin_webrtc'
            ? builtinWebRtcEngine.getPartySpeakingVolume(roomId)
            : p2pStreamingEngine.getSpeakingVolume();
        const localSpeaking = !this.sfuMuted && this.sfuCanPublish && localVol >= 14;
        const remoteSpeaking =
          engine === 'builtin_webrtc'
            ? await builtinWebRtcEngine.getPartyRemoteAudioActivity(roomId)
            : await p2pStreamingEngine.getPartyRemoteAudioActivity(roomId);
        this.sfuCallbacks.onSpeakingChange?.(localSpeaking, remoteSpeaking);
      } catch {
        // ignore transient audio polling issues
      }
    }, 350);

    const sampleStats = async () => {
      if (this.currentRoomId !== roomId || this.activeEngineByRoom.get(roomId) !== engine) {
        return;
      }
      try {
        const stats =
          engine === 'builtin_webrtc'
            ? await builtinWebRtcEngine.getPartyNetworkLatencyStats(roomId)
            : await p2pStreamingEngine.getPartyNetworkLatencyStats(roomId);
        this.sfuLatencyByRoom.set(roomId, { ...stats, updatedAtMs: Date.now() });
        rtcEngineManager.reportTelemetry({
          engine,
          sessionType: 'party',
          event: 'stats',
          roomId,
          rttMs: stats.rttMs,
          packetLossPct: stats.packetLossPct,
          jitterMs: stats.jitterMs,
        });
      } catch {
        // ignore transient WebRTC stats read errors
      }
    };

    void sampleStats();
    this.sfuStatsTimer = setInterval(() => {
      void sampleStats();
    }, 10_000);
  }

  private shouldFailoverError(err: any): boolean {
    const code = String(err?.code || '');
    const msg = String(err?.message || '');
    // NEVER failover on user-level permission/access rejections (switching engines won't grant mic/room access)
    if (
      code === 'MIC_PERMISSION_REQUIRED' ||
      code === 'AUTH_REQUIRED' ||
      code === 'USER_RESTRICTED' ||
      code === 'ROOM_PASSWORD_REQUIRED' ||
      code === 'ROOM_NOT_FOUND' ||
      err?.name === 'NotAllowedError'
    ) {
      return false;
    }
    return (
      code === 'AGORA_NOT_CONFIGURED' ||
      code === 'AGORA_BACKEND_UNREACHABLE' ||
      code === 'AGORA_TOKEN_FAILED' ||
      code === 'SFU_NOT_CONFIGURED' ||
      code === 'SFU_BACKEND_UNREACHABLE' ||
      /not configured|unreachable|timed out|token|sfu|503|502|500/i.test(msg)
    );
  }

  private async startOnEngine(
    engine: RtcEngineId,
    roomId: string,
    userId: string,
    isMuted: boolean,
    listenOnly: boolean,
    options: PartyRouterStartOptions
  ): Promise<void> {
    // Enforce strict mutual exclusion: stop OTHER engines first so mic/audio never duplicates
    if (engine === 'agora') {
      this.clearSfuTimers();
      await Promise.all([
        p2pStreamingEngine.stopPartyVoice(roomId).catch(() => {}),
        builtinWebRtcEngine.stopPartyVoice(roomId).catch(() => {}),
      ]);
      this.activeEngineByRoom.set(roomId, 'agora');
      this.currentRoomId = roomId;

      await agoraPartyEngine.startPartyVoice(roomId, userId, isMuted, listenOnly, {
        ...options,
        onConnectionStateChange: (state, meta) => {
          if (state === 'connected') {
            rtcUsageTracker.startSession(`party:${roomId}`, 'party_audio', 'agora');
            rtcEngineManager.reportTelemetry({
              engine: 'agora',
              sessionType: 'party',
              event: 'connect_success',
              roomId,
            });
          } else if (state === 'failed' || state === 'disconnected') {
            rtcUsageTracker.stopSession(`party:${roomId}`);
            if (state === 'failed') {
              rtcEngineManager.reportTelemetry({
                engine: 'agora',
                sessionType: 'party',
                event: 'connect_fail',
                roomId,
                errorCode: 'AGORA_PARTY_FAILED',
                errorMessage: meta?.reason || 'Agora Party connection failed',
              });
            }
          }
          options.onConnectionStateChange?.(state, meta);
        },
      });
      rtcUsageTracker.startSession(`party:${roomId}`, 'party_audio', 'agora');
      return;
    }

    if (engine === 'builtin_webrtc') {
      await Promise.all([
        agoraPartyEngine.stopPartyVoice(roomId, true).catch(() => {}),
        p2pStreamingEngine.stopPartyVoice(roomId).catch(() => {}),
      ]);
      this.activeEngineByRoom.set(roomId, 'builtin_webrtc');
      this.currentRoomId = roomId;
      this.sfuCallbacks = options;
      this.sfuCanPublish = !listenOnly;
      this.sfuMuted = isMuted || listenOnly;

      await builtinWebRtcEngine.startPartyVoice(roomId, userId, isMuted, listenOnly, {
        ...options,
        onConnectionStateChange: (state) => {
          if (state === 'connected') {
            rtcUsageTracker.startSession(`party:${roomId}`, 'party_audio', 'builtin_webrtc');
            rtcEngineManager.reportTelemetry({
              engine: 'builtin_webrtc',
              sessionType: 'party',
              event: 'connect_success',
              roomId,
            });
          } else if (state === 'failed' || state === 'disconnected') {
            rtcUsageTracker.stopSession(`party:${roomId}`);
            if (state === 'failed') {
              rtcEngineManager.reportTelemetry({
                engine: 'builtin_webrtc',
                sessionType: 'party',
                event: 'connect_fail',
                roomId,
                errorCode: 'BUILTIN_WEBRTC_PARTY_FAILED',
                errorMessage: 'Built-in WebRTC Party voice connection failed',
              });
            }
          }
          options.onConnectionStateChange?.(state);
        },
        onParticipantsChange: (participants) => {
          options.onParticipantsChange?.(participants);
          this.notifyAudioTrackListeners();
        },
      });

      rtcUsageTracker.startSession(`party:${roomId}`, 'party_audio', 'builtin_webrtc');
      this.startWebRtcAuxiliaryBridges(roomId, 'builtin_webrtc');
      this.notifyAudioTrackListeners();
      return;
    }

    // Cloudflare SFU Party Voice
    await Promise.all([
      agoraPartyEngine.stopPartyVoice(roomId, true).catch(() => {}),
      builtinWebRtcEngine.stopPartyVoice(roomId).catch(() => {}),
    ]);
    this.activeEngineByRoom.set(roomId, 'cloudflare_sfu');
    this.currentRoomId = roomId;
    this.sfuCallbacks = options;
    this.sfuCanPublish = !listenOnly;
    this.sfuMuted = isMuted || listenOnly;

    await p2pStreamingEngine.startPartyVoice(roomId, userId, isMuted, listenOnly, {
      profile: options.profile
        ? {
            userId: options.profile.userId,
            uniqueId: options.profile.uniqueId || options.profile.userId,
            displayName: options.profile.displayName || 'Party Member',
            avatar: options.profile.avatar || '',
            level: Number(options.profile.level ?? 1),
            vipTier: Number(options.profile.vipTier ?? 1),
            countryFlag: options.profile.countryFlag,
            isHost: Boolean(options.profile.isHost),
          }
        : undefined,
      onError: options.onError,
      onConnectionStateChange: (state) => {
        if (state === 'connected') {
          rtcUsageTracker.startSession(`party:${roomId}`, 'party_audio', 'cloudflare_sfu');
          rtcEngineManager.reportTelemetry({
            engine: 'cloudflare_sfu',
            sessionType: 'party',
            event: 'connect_success',
            roomId,
          });
        } else if (state === 'failed' || state === 'disconnected') {
          rtcUsageTracker.stopSession(`party:${roomId}`);
          if (state === 'failed') {
            rtcEngineManager.reportTelemetry({
              engine: 'cloudflare_sfu',
              sessionType: 'party',
              event: 'connect_fail',
              roomId,
              errorCode: 'SFU_PARTY_FAILED',
              errorMessage: 'Cloudflare SFU Party voice connection failed',
            });
          }
        }
        options.onConnectionStateChange?.(state);
      },
      onParticipantsChange: (participants) => {
        options.onParticipantsChange?.(participants);
        this.notifyAudioTrackListeners();
      },
    });

    rtcUsageTracker.startSession(`party:${roomId}`, 'party_audio', 'cloudflare_sfu');
    this.startWebRtcAuxiliaryBridges(roomId, 'cloudflare_sfu');
    this.notifyAudioTrackListeners();
  }

  public async startPartyVoice(
    roomId: string,
    userId: string,
    isMuted: boolean,
    listenOnly: boolean,
    options: PartyRouterStartOptions = {}
  ): Promise<void> {
    // Preserve already-pinned room engine if re-entering or refreshing same active room
    const pinnedEngine =
      this.activeEngineByRoom.get(roomId) ||
      options.preferredEngine ||
      rtcEngineManager.resolveEngineForNewSession('party');

    try {
      await this.startOnEngine(pinnedEngine, roomId, userId, isMuted, listenOnly, options);
    } catch (primaryErr: any) {
      rtcEngineManager.reportTelemetry({
        engine: pinnedEngine,
        sessionType: 'party',
        event: 'connect_fail',
        roomId,
        errorCode: String(primaryErr?.code || 'PARTY_CONNECT_FAILED'),
        errorMessage: primaryErr instanceof Error ? primaryErr.message : 'Party voice start failed',
      });

      // Automatic Failover: only trigger on engine/infrastructure failures, and ONLY if backup is healthy
      if (this.shouldFailoverError(primaryErr)) {
        const backupEngine = await rtcEngineManager.resolveBackupEngineIfHealthy(
          'party',
          pinnedEngine,
          primaryErr instanceof Error ? primaryErr.message : String(primaryErr),
          roomId
        );
        if (backupEngine && backupEngine !== pinnedEngine) {
          console.warn(
            `[PartyRtcRouter] Primary engine (${pinnedEngine}) failed; auto-failing over to ${backupEngine}.`,
            primaryErr
          );
          await this.startOnEngine(backupEngine, roomId, userId, isMuted, listenOnly, options);
          return;
        }
      }
      throw primaryErr;
    }
  }

  public async setPartySpeakingMode(
    roomId: string,
    userId: string,
    canSpeak: boolean,
    muted: boolean,
    profile?: PartyProfile
  ): Promise<void> {
    const engine = this.getActiveEngine(roomId);
    if (engine === 'builtin_webrtc') {
      this.sfuCanPublish = canSpeak;
      this.sfuMuted = !canSpeak || muted;
      await builtinWebRtcEngine.setPartySpeakingMode(roomId, userId, canSpeak, muted);
      return;
    }
    if (engine === 'cloudflare_sfu') {
      this.sfuCanPublish = canSpeak;
      this.sfuMuted = !canSpeak || muted;
      await p2pStreamingEngine.setPartySpeakingMode(
        roomId,
        userId,
        canSpeak,
        muted,
        profile
          ? {
              userId: profile.userId,
              uniqueId: profile.uniqueId || profile.userId,
              displayName: profile.displayName || 'Party Member',
              avatar: profile.avatar || '',
              level: Number(profile.level ?? 1),
              vipTier: Number(profile.vipTier ?? 1),
              countryFlag: profile.countryFlag,
              isHost: Boolean(profile.isHost),
            }
          : undefined
      );
      return;
    }
    await agoraPartyEngine.setPartySpeakingMode(roomId, userId, canSpeak, muted, profile);
  }

  public async stopPartyVoice(roomId?: string, force = false): Promise<void> {
    const targetRoomId = roomId || this.currentRoomId || undefined;
    const activeEngine = targetRoomId ? this.activeEngineByRoom.get(targetRoomId) : undefined;
    if (targetRoomId) {
      rtcUsageTracker.stopSession(`party:${targetRoomId}`);
      this.activeEngineByRoom.delete(targetRoomId);
      this.sfuLatencyByRoom.delete(targetRoomId);
    } else {
      rtcUsageTracker.stopSessionsByPrefix('party:');
    }
    if (!targetRoomId || targetRoomId === this.currentRoomId) {
      this.currentRoomId = null;
      this.clearSfuTimers();
    }

    const tasks: Promise<any>[] = [];
    if (!activeEngine || activeEngine === 'agora' || force) {
      tasks.push(agoraPartyEngine.stopPartyVoice(targetRoomId, force).catch(() => {}));
    }
    if ((!activeEngine || activeEngine === 'cloudflare_sfu' || force) && targetRoomId) {
      tasks.push(p2pStreamingEngine.stopPartyVoice(targetRoomId).catch(() => {}));
    }
    if (!activeEngine || activeEngine === 'builtin_webrtc' || force) {
      tasks.push(builtinWebRtcEngine.stopPartyVoice(targetRoomId).catch(() => {}));
    }
    await Promise.all(tasks);
    this.notifyAudioTrackListeners();
  }

  public setSpeaker(enabled: boolean) {
    this.sfuSpeakerEnabled = Boolean(enabled);
    // Mute/unmute all rendered WebRTC / SFU remote audio elements regardless of active engine
    if (typeof document !== 'undefined') {
      document.querySelectorAll<HTMLAudioElement>('audio[data-party-sfu="true"]').forEach((el) => {
        try {
          el.muted = !this.sfuSpeakerEnabled;
          el.volume = this.sfuSpeakerEnabled ? 1 : 0;
          if (this.sfuSpeakerEnabled && el.srcObject && el.paused) {
            void el.play().catch(() => {});
          }
        } catch {
          // ignore
        }
      });
    }
    // Always sync Agora native/web speaker mute state too so zero leakage occurs across engine switches
    const agoraRes = agoraPartyEngine.setSpeaker(this.sfuSpeakerEnabled).catch(() => ({
      enabled: this.sfuSpeakerEnabled,
    }));
    const active = this.currentRoomId ? this.activeEngineByRoom.get(this.currentRoomId) : undefined;
    if (active === 'cloudflare_sfu' || active === 'builtin_webrtc') {
      return Promise.resolve({ enabled: this.sfuSpeakerEnabled });
    }
    return agoraRes;
  }

  public toggleMicrophone(enabled: boolean) {
    const active = this.currentRoomId ? this.activeEngineByRoom.get(this.currentRoomId) : undefined;
    if (active === 'builtin_webrtc' && this.currentRoomId) {
      const res = builtinWebRtcEngine.togglePartyMicrophone(this.currentRoomId, enabled && this.sfuCanPublish);
      this.sfuMuted = res.muted;
      return Promise.resolve(res);
    }
    if (active === 'cloudflare_sfu') {
      this.sfuMuted = !enabled || !this.sfuCanPublish;
      p2pStreamingEngine.toggleMicrophone(enabled && this.sfuCanPublish);
      return Promise.resolve({ muted: this.sfuMuted });
    }
    return agoraPartyEngine.toggleMicrophone(enabled);
  }

  public resumeAudioPlayback(): void {
    const active = this.currentRoomId ? this.activeEngineByRoom.get(this.currentRoomId) : undefined;
    if (active === 'cloudflare_sfu' || active === 'builtin_webrtc') {
      if (typeof document !== 'undefined') {
        document.querySelectorAll<HTMLAudioElement>('audio[data-party-sfu="true"]').forEach((el) => {
          try {
            el.muted = !this.sfuSpeakerEnabled;
            void el.play().catch(() => {});
          } catch {
            // ignore
          }
        });
      }
      return;
    }
    agoraPartyEngine.resumeAudioPlayback();
  }

  public async handleForegroundResume(roomId: string, reason = 'Returned to foreground'): Promise<void> {
    const active = this.activeEngineByRoom.get(roomId);
    if (active === 'builtin_webrtc') {
      this.resumeAudioPlayback();
      await builtinWebRtcEngine.recoverPartyConnection(roomId).catch(() => {});
      return;
    }
    if (active === 'cloudflare_sfu') {
      this.resumeAudioPlayback();
      return;
    }
    await agoraPartyEngine.handleForegroundResume(roomId, reason);
  }

  public recoverConnectionIfNeeded(roomId: string, reason = 'Network recovery'): void {
    const active = this.activeEngineByRoom.get(roomId);
    if (active === 'builtin_webrtc') {
      this.resumeAudioPlayback();
      void builtinWebRtcEngine.recoverPartyConnection(roomId).catch(() => {});
      return;
    }
    if (active === 'cloudflare_sfu') {
      this.resumeAudioPlayback();
      return;
    }
    agoraPartyEngine.recoverConnectionIfNeeded(roomId, reason);
  }

  public updateSessionMeta(meta: { roomTitle?: string; isHost?: boolean; active?: boolean }): void {
    const active = this.currentRoomId ? this.activeEngineByRoom.get(this.currentRoomId) : undefined;
    if (active === 'cloudflare_sfu' || active === 'builtin_webrtc') {
      return;
    }
    agoraPartyEngine.updateSessionMeta(meta);
  }

  public syncRoomParticipants(roomId: string, profiles: PartyProfile[]): void {
    const active = this.activeEngineByRoom.get(roomId);
    if (active === 'cloudflare_sfu' || active === 'builtin_webrtc') {
      return;
    }
    agoraPartyEngine.syncRoomParticipants(roomId, profiles);
  }

  public updatePartySpeakingIndicator(roomId: string, speaking: boolean): void {
    const active = this.activeEngineByRoom.get(roomId);
    if (active === 'builtin_webrtc') {
      return;
    }
    if (active === 'cloudflare_sfu') {
      p2pStreamingEngine.updatePartySpeakingIndicator(roomId, speaking);
      return;
    }
    agoraPartyEngine.updatePartySpeakingIndicator(roomId, speaking);
  }

  public getSpeakingVolume(): number {
    const active = this.currentRoomId ? this.activeEngineByRoom.get(this.currentRoomId) : undefined;
    if (active === 'builtin_webrtc') {
      return this.sfuMuted || !this.sfuCanPublish
        ? 0
        : builtinWebRtcEngine.getPartySpeakingVolume(this.currentRoomId);
    }
    if (active === 'cloudflare_sfu') {
      return this.sfuMuted || !this.sfuCanPublish ? 0 : p2pStreamingEngine.getSpeakingVolume();
    }
    return agoraPartyEngine.getSpeakingVolume();
  }

  public getActivePartyRemoteStreams(roomId: string): Array<{ peerId: string; stream: MediaStream }> {
    const active = this.activeEngineByRoom.get(roomId);
    if (active === 'builtin_webrtc') {
      return builtinWebRtcEngine.getActivePartyRemoteStreams(roomId);
    }
    if (active === 'cloudflare_sfu') {
      return p2pStreamingEngine.getActivePartyRemoteStreams(roomId);
    }
    return agoraPartyEngine.getActivePartyRemoteStreams(roomId);
  }

  public async getPartyRemoteAudioActivity(roomId: string): Promise<Set<string>> {
    const active = this.activeEngineByRoom.get(roomId);
    if (active === 'builtin_webrtc') {
      return builtinWebRtcEngine.getPartyRemoteAudioActivity(roomId);
    }
    if (active === 'cloudflare_sfu') {
      return p2pStreamingEngine.getPartyRemoteAudioActivity(roomId);
    }
    return agoraPartyEngine.getPartyRemoteAudioActivity(roomId);
  }

  public getVisualizerAudioTracks(
    roomId: string
  ): Array<{ id: string; track: MediaStreamTrack; kind: 'local' | 'remote' }> {
    const active = this.activeEngineByRoom.get(roomId);
    if (active === 'builtin_webrtc') {
      return builtinWebRtcEngine.getVisualizerAudioTracks(roomId);
    }
    if (active === 'cloudflare_sfu') {
      const tracks: Array<{ id: string; track: MediaStreamTrack; kind: 'local' | 'remote' }> = [];
      const remoteStreams = p2pStreamingEngine.getActivePartyRemoteStreams(roomId);
      for (const item of remoteStreams) {
        for (const t of item.stream.getAudioTracks()) {
          if (t.readyState === 'live') {
            tracks.push({ id: `sfu:${item.peerId}:${t.id}`, track: t, kind: 'remote' });
          }
        }
      }
      return tracks;
    }
    return agoraPartyEngine.getVisualizerAudioTracks(roomId);
  }

  public getAudioEnergySnapshot(roomId: string) {
    const active = this.activeEngineByRoom.get(roomId);
    if (active === 'cloudflare_sfu' || active === 'builtin_webrtc') {
      const vol = this.getSpeakingVolume();
      const norm = Math.min(1, Math.max(0, vol / 100));
      return {
        peakVolume: norm,
        activeSpeakers: norm > 0.08 ? 1 : 0,
        speakerLevels: norm > 0.05 ? [norm] : [],
      };
    }
    return agoraPartyEngine.getAudioEnergySnapshot(roomId);
  }

  public getNetworkLatencyStats(roomId: string) {
    const active = this.activeEngineByRoom.get(roomId);
    if (active === 'cloudflare_sfu' || active === 'builtin_webrtc') {
      const cached = this.sfuLatencyByRoom.get(roomId);
      const rtt = cached?.rttMs ?? null;
      const loss = cached?.packetLossPct ?? null;
      let txQuality = 0;
      if (rtt !== null) {
        if (rtt <= 80 && (loss === null || loss < 1)) txQuality = 1;
        else if (rtt <= 160 && (loss === null || loss < 3)) txQuality = 2;
        else if (rtt <= 280 && (loss === null || loss < 5)) txQuality = 3;
        else if (rtt <= 500) txQuality = 4;
        else txQuality = 5;
      }
      return {
        rttMs: rtt,
        txQuality,
        rxQuality: txQuality,
        connectionState: cached?.connectionState || 'connected',
        updatedAtMs: cached?.updatedAtMs || Date.now(),
      };
    }
    return agoraPartyEngine.getNetworkLatencyStats(roomId);
  }

  public async setPartyVoiceFilter(
    roomId: string,
    preset: VoiceFilterPresetId
  ): Promise<VoiceFilterPresetId> {
    const active = this.activeEngineByRoom.get(roomId);
    if (active === 'builtin_webrtc') {
      return builtinWebRtcEngine.setPartyVoiceFilter(roomId, preset);
    }
    if (active === 'cloudflare_sfu') {
      return p2pStreamingEngine.setPartyVoiceFilter(roomId, preset);
    }
    return agoraPartyEngine.setPartyVoiceFilter(roomId, preset);
  }
}

export const partyRtcRouter = new PartyRtcRouter();
