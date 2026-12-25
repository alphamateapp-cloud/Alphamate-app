import { p2pStreamingEngine, type ConnectionState, type BroadcastState } from './webrtcService';
import { agoraLiveEngine } from './agoraLiveEngine';
import { builtinWebRtcEngine } from './builtinWebRtcEngine';
import { rtcEngineManager } from './rtcEngineManager';
import { rtcUsageTracker } from './rtcUsageService';
import type { RtcEngineId } from '../types';

export interface LiveRouterPublishedTrack {
  trackName: string;
  mid?: string;
  kind: 'video' | 'audio';
}

export interface LiveRouterHostResult {
  stream: MediaStream;
  sfuSessionId: string;
  publishedTracks: LiveRouterPublishedTrack[];
  rtcEngine: RtcEngineId;
  agoraChannelName?: string;
  isVideoOn: boolean;
  isMicOn: boolean;
}

export interface LiveRouterSubscribeResult {
  stream: MediaStream;
  isVideoOn: boolean;
  isMicOn: boolean;
  rtcEngine: RtcEngineId;
}

/**
 * Unified Multi-Engine Live Streaming RTC Router.
 *
 * Guarantees:
 * 1. Both Cloudflare SFU and Agora RTC work independently for Solo Live Streaming (host + viewers).
 * 2. Strict mutual exclusion: never allows two engines to hold camera/mic or duplicate viewer playback.
 * 3. Session pinning: every Live Stream stays pinned to the engine it started with even if an Admin
 *    switches the Live/Global engine mid-broadcast (zero mid-stream disconnects).
 * 4. Automatic failover: if the selected engine fails to initialize/authorize (NOT permission denial)
 *    and a healthy backup engine is available, seamlessly starts on the backup engine.
 */
class LiveRtcRouter {
  private hostEngineByStream = new Map<string, RtcEngineId>();
  private viewerEngineByStream = new Map<string, RtcEngineId>();
  private sfuStatsTimerByStream = new Map<string, ReturnType<typeof setInterval>>();

  public getHostEngine(streamId: string): RtcEngineId {
    return this.hostEngineByStream.get(streamId) || rtcEngineManager.resolveEngineForNewSession('live');
  }

  public getViewerEngine(streamId: string, hintedEngine?: RtcEngineId, sfuSessionId?: string): RtcEngineId {
    const existing = this.viewerEngineByStream.get(streamId);
    if (existing) return existing;
    if (
      hintedEngine === 'agora' ||
      hintedEngine === 'cloudflare_sfu' ||
      hintedEngine === 'builtin_webrtc'
    ) {
      return hintedEngine;
    }
    if (typeof sfuSessionId === 'string') {
      if (sfuSessionId.startsWith('agora:')) return 'agora';
      if (sfuSessionId.startsWith('builtin_webrtc:')) return 'builtin_webrtc';
    }
    return 'cloudflare_sfu';
  }

  private clearSfuStatsTimer(streamId: string): void {
    const t = this.sfuStatsTimerByStream.get(streamId);
    if (t) {
      clearInterval(t);
      this.sfuStatsTimerByStream.delete(streamId);
    }
  }

  private startHostStatsTelemetry(streamId: string, engine: 'cloudflare_sfu' | 'builtin_webrtc'): void {
    this.clearSfuStatsTimer(streamId);
    const timer = setInterval(async () => {
      if (this.hostEngineByStream.get(streamId) !== engine) {
        this.clearSfuStatsTimer(streamId);
        return;
      }
      try {
        const stats =
          engine === 'builtin_webrtc'
            ? await builtinWebRtcEngine.getHostNetworkLatencyStats(streamId)
            : await p2pStreamingEngine.getHostNetworkLatencyStats(streamId);
        const jitterMs = (stats as any)?.jitterMs ?? null;
        if (stats && (stats.rttMs !== null || stats.packetLossPct !== null || jitterMs !== null)) {
          rtcEngineManager.reportTelemetry({
            engine,
            sessionType: 'live',
            event: 'stats',
            roomId: streamId,
            rttMs: stats.rttMs,
            packetLossPct: stats.packetLossPct,
            jitterMs,
          });
        }
      } catch {
        // ignore transient stats read error
      }
    }, 10_000);
    this.sfuStatsTimerByStream.set(streamId, timer);
  }

  private shouldFailoverError(err: any): boolean {
    const code = String(err?.code || '');
    const msg = String(err?.message || '');
    // NEVER failover on camera/mic permission or hardware errors (switching engines won't grant camera access)
    if (
      code === 'MEDIA_PERMISSION_DENIED' ||
      code === 'MEDIA_DEVICE_NOT_FOUND' ||
      code === 'MEDIA_UNAVAILABLE' ||
      code === 'AUTH_REQUIRED' ||
      code === 'USER_RESTRICTED' ||
      err?.name === 'NotAllowedError' ||
      err?.name === 'PermissionDeniedError' ||
      err?.name === 'NotFoundError' ||
      /permission denied|permission dismissed|not allowed/i.test(msg)
    ) {
      return false;
    }
    return (
      code === 'SFU_NOT_CONFIGURED' ||
      code === 'SFU_BACKEND_UNREACHABLE' ||
      code === 'AGORA_NOT_CONFIGURED' ||
      code === 'AGORA_BACKEND_UNREACHABLE' ||
      code === 'AGORA_LIVE_TOKEN_FAILED' ||
      code === 'AGORA_LIVE_ENDPOINT_MISSING' ||
      /not configured|unreachable|timed out|token|sfu|503|502|500|404/i.test(msg)
    );
  }

  private async startHostOnEngine(
    engine: RtcEngineId,
    params: {
      streamId: string;
      hostId: string;
      facing?: 'user' | 'environment';
      isVideoOn?: boolean;
      isMicOn?: boolean;
      parentStreamId?: string;
      isGuestPublisher?: boolean;
      onLocalStreamReady?: (stream: MediaStream) => void;
      onPublishedEarly?: (early: {
        sfuSessionId: string;
        publishedTracks: LiveRouterPublishedTrack[];
        stream: MediaStream;
        rtcEngine: RtcEngineId;
        agoraChannelName?: string;
      }) => void;
      onConnectionStateChange?: (state: ConnectionState) => void;
      onReconnected?: (result: {
        stream: MediaStream;
        sfuSessionId?: string;
        publishedTracks?: LiveRouterPublishedTrack[];
      }) => void;
    }
  ): Promise<LiveRouterHostResult> {
    const { streamId } = params;

    if (engine === 'agora') {
      this.clearSfuStatsTimer(streamId);
      await Promise.all([
        p2pStreamingEngine.stopHostBroadcast(streamId).catch(() => {}),
        builtinWebRtcEngine.stopHostBroadcast(streamId).catch(() => {}),
      ]);
      this.hostEngineByStream.set(streamId, 'agora');

      const res = await agoraLiveEngine.startSoloLiveHost({
        streamId,
        hostId: params.hostId,
        facing: params.facing,
        isVideoOn: params.isVideoOn,
        isMicOn: params.isMicOn,
        parentStreamId: params.parentStreamId,
        isGuestPublisher: params.isGuestPublisher,
        onLocalStreamReady: params.onLocalStreamReady,
        onConnectionStateChange: params.onConnectionStateChange,
        onReconnected: (r) => params.onReconnected?.({ stream: r.stream }),
      });

      const publishedTracks: LiveRouterPublishedTrack[] = [];
      if (res.isVideoOn || res.stream.getVideoTracks().length > 0) {
        publishedTracks.push({ trackName: 'agora-video', mid: '0', kind: 'video' });
      }
      if (res.isMicOn || res.stream.getAudioTracks().length > 0) {
        publishedTracks.push({ trackName: 'agora-audio', mid: '1', kind: 'audio' });
      }
      if (publishedTracks.length === 0) {
        publishedTracks.push({ trackName: 'agora-video', mid: '0', kind: 'video' });
      }

      const syntheticSessionId = `agora:${res.channelName}`;
      rtcUsageTracker.startSession(`live_host:${streamId}`, 'live_video', 'agora');
      return {
        stream: res.stream,
        sfuSessionId: syntheticSessionId,
        publishedTracks,
        rtcEngine: 'agora',
        agoraChannelName: res.channelName,
        isVideoOn: res.isVideoOn,
        isMicOn: res.isMicOn,
      };
    }

    if (engine === 'builtin_webrtc') {
      this.clearSfuStatsTimer(streamId);
      await Promise.all([
        agoraLiveEngine.stopHostBroadcast(streamId).catch(() => {}),
        p2pStreamingEngine.stopHostBroadcast(streamId).catch(() => {}),
      ]);
      this.hostEngineByStream.set(streamId, 'builtin_webrtc');

      const res = await builtinWebRtcEngine.startSoloLiveHost({
        streamId,
        hostId: params.hostId,
        facing: params.facing,
        isVideoOn: params.isVideoOn,
        isMicOn: params.isMicOn,
        isGuestPublisher: params.isGuestPublisher,
        onLocalStreamReady: params.onLocalStreamReady,
        onPublishedEarly: (early) => {
          params.onPublishedEarly?.({
            sfuSessionId: early.sfuSessionId,
            publishedTracks: early.publishedTracks,
            stream: early.stream,
            rtcEngine: 'builtin_webrtc',
          });
        },
        onConnectionStateChange: (state) => {
          if (state === 'connected') {
            rtcEngineManager.reportTelemetry({
              engine: 'builtin_webrtc',
              sessionType: 'live',
              event: 'connect_success',
              roomId: streamId,
            });
          } else if (state === 'failed') {
            rtcEngineManager.reportTelemetry({
              engine: 'builtin_webrtc',
              sessionType: 'live',
              event: 'connect_fail',
              roomId: streamId,
              errorCode: 'BUILTIN_WEBRTC_LIVE_HOST_FAILED',
              errorMessage: 'Built-in WebRTC Live host connection failed',
            });
          }
          params.onConnectionStateChange?.(state);
        },
        onReconnected: (r) => {
          rtcEngineManager.reportTelemetry({
            engine: 'builtin_webrtc',
            sessionType: 'live',
            event: 'reconnect_success',
            roomId: streamId,
          });
          params.onReconnected?.({
            stream: r.stream,
            sfuSessionId: r.sfuSessionId,
            publishedTracks: r.publishedTracks,
          });
        },
      });

      this.startHostStatsTelemetry(streamId, 'builtin_webrtc');
      rtcUsageTracker.startSession(`live_host:${streamId}`, 'live_video', 'builtin_webrtc');

      return {
        stream: res.stream,
        sfuSessionId: res.sfuSessionId,
        publishedTracks: res.publishedTracks,
        rtcEngine: 'builtin_webrtc',
        isVideoOn: res.isVideoOn,
        isMicOn: res.isMicOn,
      };
    }

    // Cloudflare SFU Live Host
    await Promise.all([
      agoraLiveEngine.stopHostBroadcast(streamId).catch(() => {}),
      builtinWebRtcEngine.stopHostBroadcast(streamId).catch(() => {}),
    ]);
    this.hostEngineByStream.set(streamId, 'cloudflare_sfu');

    const res = await p2pStreamingEngine.startSoloLiveHost({
      streamId,
      hostId: params.hostId,
      facing: params.facing,
      isVideoOn: params.isVideoOn,
      isMicOn: params.isMicOn,
      isGuestPublisher: params.isGuestPublisher,
      onLocalStreamReady: params.onLocalStreamReady,
      onPublishedEarly: (early) => {
        params.onPublishedEarly?.({
          sfuSessionId: early.sfuSessionId,
          publishedTracks: early.publishedTracks,
          stream: early.stream,
          rtcEngine: 'cloudflare_sfu',
        });
      },
      onConnectionStateChange: (state) => {
        if (state === 'connected') {
          rtcEngineManager.reportTelemetry({
            engine: 'cloudflare_sfu',
            sessionType: 'live',
            event: 'connect_success',
            roomId: streamId,
          });
        } else if (state === 'failed') {
          rtcEngineManager.reportTelemetry({
            engine: 'cloudflare_sfu',
            sessionType: 'live',
            event: 'connect_fail',
            roomId: streamId,
            errorCode: 'SFU_LIVE_HOST_FAILED',
            errorMessage: 'Cloudflare SFU Live host connection failed',
          });
        }
        params.onConnectionStateChange?.(state);
      },
      onReconnected: (r) => {
        rtcEngineManager.reportTelemetry({
          engine: 'cloudflare_sfu',
          sessionType: 'live',
          event: 'reconnect_success',
          roomId: streamId,
        });
        params.onReconnected?.({
          stream: r.stream,
          sfuSessionId: r.sfuSessionId,
          publishedTracks: r.publishedTracks,
        });
      },
    });

    this.startHostStatsTelemetry(streamId, 'cloudflare_sfu');
    rtcUsageTracker.startSession(`live_host:${streamId}`, 'live_video', 'cloudflare_sfu');

    const hasLiveVideo = res.stream.getVideoTracks().some((t) => t.readyState === 'live');
    const hasLiveAudio = res.stream.getAudioTracks().some((t) => t.readyState === 'live');

    return {
      stream: res.stream,
      sfuSessionId: res.sfuSessionId,
      publishedTracks: res.publishedTracks,
      rtcEngine: 'cloudflare_sfu',
      isVideoOn: params.isVideoOn !== false && hasLiveVideo,
      isMicOn: params.isMicOn !== false && hasLiveAudio,
    };
  }

  public async startSoloLiveHost(params: {
    streamId: string;
    hostId: string;
    facing?: 'user' | 'environment';
    isVideoOn?: boolean;
    isMicOn?: boolean;
    preferredEngine?: RtcEngineId;
    parentStreamId?: string;
    isGuestPublisher?: boolean;
    onLocalStreamReady?: (stream: MediaStream) => void;
    onPublishedEarly?: (early: {
      sfuSessionId: string;
      publishedTracks: LiveRouterPublishedTrack[];
      stream: MediaStream;
      rtcEngine: RtcEngineId;
      agoraChannelName?: string;
    }) => void;
    onConnectionStateChange?: (state: ConnectionState) => void;
    onReconnected?: (result: {
      stream: MediaStream;
      sfuSessionId?: string;
      publishedTracks?: LiveRouterPublishedTrack[];
    }) => void;
  }): Promise<LiveRouterHostResult> {
    const targetEngine =
      params.preferredEngine || rtcEngineManager.resolveEngineForNewSession('live');

    try {
      return await this.startHostOnEngine(targetEngine, params);
    } catch (primaryErr: any) {
      rtcEngineManager.reportTelemetry({
        engine: targetEngine,
        sessionType: 'live',
        event: 'connect_fail',
        roomId: params.streamId,
        errorCode: String(primaryErr?.code || 'LIVE_HOST_FAILED'),
        errorMessage: primaryErr instanceof Error ? primaryErr.message : 'Live host start failed',
      });

      if (this.shouldFailoverError(primaryErr)) {
        const backupEngine = await rtcEngineManager.resolveBackupEngineIfHealthy(
          'live',
          targetEngine,
          primaryErr instanceof Error ? primaryErr.message : String(primaryErr),
          params.streamId
        );
        if (backupEngine && backupEngine !== targetEngine) {
          console.warn(
            `[LiveRtcRouter] Primary live engine (${targetEngine}) failed; auto-failing over to ${backupEngine}.`,
            primaryErr
          );
          return await this.startHostOnEngine(backupEngine, params);
        }
      }

      throw primaryErr;
    }
  }

  public async subscribeToRemoteBroadcast(
    streamId: string,
    host: any,
    options: {
      parentStreamId?: string;
      rtcEngine?: RtcEngineId;
      sfuSessionId?: string;
      publishedTracks?: LiveRouterPublishedTrack[];
      isVideoOn?: boolean;
      isMicOn?: boolean;
      preserveLocalHostStream?: boolean;
      onConnectionStateChange?: (state: ConnectionState) => void;
      onStreamReconnected?: (stream: MediaStream) => void;
      onTrackAdded?: (track: MediaStreamTrack, stream: MediaStream) => void;
    },
    onStateChange?: (state: BroadcastState) => void
  ): Promise<LiveRouterSubscribeResult> {
    const resolvedEngine = this.getViewerEngine(streamId, options.rtcEngine, options.sfuSessionId);

    if (resolvedEngine === 'agora') {
      await Promise.all([
        p2pStreamingEngine.unsubscribeFromRemoteBroadcast(streamId).catch(() => {}),
        builtinWebRtcEngine.unsubscribeFromRemoteBroadcast(streamId).catch(() => {}),
      ]);
      this.viewerEngineByStream.set(streamId, 'agora');

      const res = await agoraLiveEngine.subscribeToRemoteBroadcast(streamId, {
        parentStreamId: options.parentStreamId,
        isVideoOn: options.isVideoOn,
        isMicOn: options.isMicOn,
        onConnectionStateChange: options.onConnectionStateChange,
        onTrackAdded: options.onTrackAdded,
      });

      rtcUsageTracker.startSession(`live_viewer:${streamId}`, 'live_video', 'agora');
      return {
        stream: res.stream,
        isVideoOn: res.isVideoOn,
        isMicOn: res.isMicOn,
        rtcEngine: 'agora',
      };
    }

    if (resolvedEngine === 'builtin_webrtc') {
      await Promise.all([
        agoraLiveEngine.unsubscribeFromRemoteBroadcast(streamId).catch(() => {}),
        p2pStreamingEngine.unsubscribeFromRemoteBroadcast(streamId).catch(() => {}),
      ]);
      this.viewerEngineByStream.set(streamId, 'builtin_webrtc');

      const res = await builtinWebRtcEngine.subscribeToRemoteBroadcast(
        streamId,
        {
          isVideoOn: options.isVideoOn,
          isMicOn: options.isMicOn,
          onConnectionStateChange: (state) => {
            if (state === 'connected') {
              rtcEngineManager.reportTelemetry({
                engine: 'builtin_webrtc',
                sessionType: 'live',
                event: 'connect_success',
                roomId: streamId,
              });
            } else if (state === 'failed') {
              rtcEngineManager.reportTelemetry({
                engine: 'builtin_webrtc',
                sessionType: 'live',
                event: 'connect_fail',
                roomId: streamId,
                errorCode: 'BUILTIN_WEBRTC_LIVE_VIEWER_FAILED',
                errorMessage: 'Built-in WebRTC Live viewer subscription failed',
              });
            }
            options.onConnectionStateChange?.(state);
          },
          onStreamReconnected: options.onStreamReconnected,
          onTrackAdded: options.onTrackAdded,
        },
        onStateChange
      );

      rtcUsageTracker.startSession(`live_viewer:${streamId}`, 'live_video', 'builtin_webrtc');
      return {
        stream: res.stream,
        isVideoOn: res.isVideoOn,
        isMicOn: res.isMicOn,
        rtcEngine: 'builtin_webrtc',
      };
    }

    // Cloudflare SFU Live Viewer
    await Promise.all([
      agoraLiveEngine.unsubscribeFromRemoteBroadcast(streamId).catch(() => {}),
      builtinWebRtcEngine.unsubscribeFromRemoteBroadcast(streamId).catch(() => {}),
    ]);
    this.viewerEngineByStream.set(streamId, 'cloudflare_sfu');

    const res = await p2pStreamingEngine.subscribeToRemoteBroadcast(
      streamId,
      host,
      {
        parentStreamId: options.parentStreamId,
        sfuSessionId: options.sfuSessionId || '',
        publishedTracks: options.publishedTracks || [],
        isVideoOn: options.isVideoOn,
        isMicOn: options.isMicOn,
        preserveLocalHostStream: options.preserveLocalHostStream,
        onConnectionStateChange: (state) => {
          if (state === 'connected') {
            rtcEngineManager.reportTelemetry({
              engine: 'cloudflare_sfu',
              sessionType: 'live',
              event: 'connect_success',
              roomId: streamId,
            });
          } else if (state === 'failed') {
            rtcEngineManager.reportTelemetry({
              engine: 'cloudflare_sfu',
              sessionType: 'live',
              event: 'connect_fail',
              roomId: streamId,
              errorCode: 'SFU_LIVE_VIEWER_FAILED',
              errorMessage: 'Cloudflare SFU Live viewer subscription failed',
            });
          }
          options.onConnectionStateChange?.(state);
        },
        onStreamReconnected: options.onStreamReconnected,
        onTrackAdded: options.onTrackAdded,
      },
      onStateChange
    );

    rtcUsageTracker.startSession(`live_viewer:${streamId}`, 'live_video', 'cloudflare_sfu');
    return {
      stream: res.stream,
      isVideoOn: res.isVideoOn,
      isMicOn: res.isMicOn,
      rtcEngine: 'cloudflare_sfu',
    };
  }

  public async flipCamera(streamId: string): Promise<MediaStream | null> {
    const engine = this.hostEngineByStream.get(streamId);
    if (engine === 'agora') {
      return agoraLiveEngine.flipCamera(streamId);
    }
    if (engine === 'builtin_webrtc') {
      return builtinWebRtcEngine.flipCamera(streamId);
    }
    return p2pStreamingEngine.flipCamera(streamId);
  }

  public setHostMicState(streamId: string, isMicOn: boolean): void {
    const engine = this.hostEngineByStream.get(streamId);
    if (engine === 'agora') {
      agoraLiveEngine.setHostMicState(streamId, isMicOn);
      return;
    }
    if (engine === 'builtin_webrtc') {
      builtinWebRtcEngine.setHostMicState(streamId, isMicOn);
      return;
    }
    p2pStreamingEngine.setHostMicState(streamId, isMicOn);
  }

  public setHostCameraState(streamId: string, isVideoOn: boolean): void {
    const engine = this.hostEngineByStream.get(streamId);
    if (engine === 'agora') {
      agoraLiveEngine.setHostCameraState(streamId, isVideoOn);
      return;
    }
    if (engine === 'builtin_webrtc') {
      builtinWebRtcEngine.setHostCameraState(streamId, isVideoOn);
      return;
    }
    p2pStreamingEngine.setHostCameraState(streamId, isVideoOn);
  }

  public async replaceHostVideoTrack(
    streamId: string,
    customVideoTrack: MediaStreamTrack | null
  ): Promise<boolean> {
    const engine = this.hostEngineByStream.get(streamId);
    if (engine === 'agora') {
      return agoraLiveEngine.replaceHostVideoTrack(streamId, customVideoTrack);
    }
    if (engine === 'builtin_webrtc') {
      return builtinWebRtcEngine.replaceHostVideoTrack(streamId, customVideoTrack);
    }
    return p2pStreamingEngine.replaceHostVideoTrack(streamId, customVideoTrack);
  }

  public isStreamAudioManagedByEngine(streamId: string): boolean {
    if (!streamId) return false;
    return (
      this.viewerEngineByStream.get(streamId) === 'agora' &&
      agoraLiveEngine.hasActiveViewerSession(streamId)
    );
  }

  public resumeViewerAudio(streamId: string, forceRestart = false): void {
    if (this.viewerEngineByStream.get(streamId) === 'agora') {
      agoraLiveEngine.resumeViewerAudio(streamId, forceRestart);
    }
  }

  public resumeAllViewerAudio(forceRestart = false): void {
    agoraLiveEngine.resumeAllViewerAudio(forceRestart);
  }

  public setViewerAudioMuted(streamId: string, muted: boolean): void {
    if (!streamId) return;
    if (this.viewerEngineByStream.get(streamId) === 'builtin_webrtc') {
      builtinWebRtcEngine.setViewerAudioMuted(streamId, muted);
      return;
    }
    agoraLiveEngine.setViewerAudioMuted(streamId, muted);
  }

  public async getHostNetworkLatencyStats(streamId: string) {
    const engine = this.hostEngineByStream.get(streamId);
    if (engine === 'agora') {
      return agoraLiveEngine.getHostNetworkLatencyStats(streamId);
    }
    if (engine === 'builtin_webrtc') {
      return builtinWebRtcEngine.getHostNetworkLatencyStats(streamId);
    }
    return p2pStreamingEngine.getHostNetworkLatencyStats(streamId);
  }

  public async stopHostBroadcast(streamId: string, keepalive = false): Promise<void> {
    rtcUsageTracker.stopSession(`live_host:${streamId}`);
    const active = this.hostEngineByStream.get(streamId);
    this.hostEngineByStream.delete(streamId);
    this.clearSfuStatsTimer(streamId);

    const tasks: Promise<any>[] = [];
    if (!active || active === 'cloudflare_sfu' || keepalive) {
      tasks.push(p2pStreamingEngine.stopHostBroadcast(streamId, keepalive).catch(() => {}));
    }
    if (!active || active === 'agora' || keepalive) {
      tasks.push(agoraLiveEngine.stopHostBroadcast(streamId).catch(() => {}));
    }
    if (!active || active === 'builtin_webrtc' || keepalive) {
      tasks.push(builtinWebRtcEngine.stopHostBroadcast(streamId).catch(() => {}));
    }
    await Promise.all(tasks);
  }

  public async unsubscribeFromRemoteBroadcast(streamId: string, keepalive = false): Promise<void> {
    rtcUsageTracker.stopSession(`live_viewer:${streamId}`);
    const active = this.viewerEngineByStream.get(streamId);
    this.viewerEngineByStream.delete(streamId);

    const tasks: Promise<any>[] = [];
    if (!active || active === 'cloudflare_sfu' || keepalive) {
      tasks.push(p2pStreamingEngine.unsubscribeFromRemoteBroadcast(streamId, keepalive).catch(() => {}));
    }
    if (!active || active === 'agora' || keepalive) {
      tasks.push(agoraLiveEngine.unsubscribeFromRemoteBroadcast(streamId).catch(() => {}));
    }
    if (!active || active === 'builtin_webrtc' || keepalive) {
      tasks.push(builtinWebRtcEngine.unsubscribeFromRemoteBroadcast(streamId).catch(() => {}));
    }
    await Promise.all(tasks);
  }
}

export const liveRtcRouter = new LiveRtcRouter();
