import { Capacitor } from '@capacitor/core';
import { auth } from './firebase';
import { rtcEngineManager } from './rtcEngineManager';
import { resetCameraTrackToWidestFov, captureTruePortraitCameraTrack } from './liveBeautyEngine';
import type { ConnectionState } from './webrtcService';

const TOKEN_FETCH_TIMEOUT_MS = 15_000;

export interface AgoraLivePublishResult {
  stream: MediaStream;
  channelName: string;
  uid: number;
  isVideoOn: boolean;
  isMicOn: boolean;
}

export interface AgoraLiveSubscribeResult {
  stream: MediaStream;
  isVideoOn: boolean;
  isMicOn: boolean;
  channelName: string;
}

interface ActiveAgoraHostSession {
  streamId: string;
  hostId: string;
  parentStreamId?: string;
  isGuestPublisher?: boolean;
  channelName: string;
  uid: number;
  client: any;
  localVideoTrack: any | null;
  customVideoTrack: any | null;
  localAudioTrack: any | null;
  facing: 'user' | 'environment';
  isVideoOn: boolean;
  isMicOn: boolean;
  mediaStream: MediaStream;
  closed: boolean;
  reconnecting?: boolean;
  statsTimer: ReturnType<typeof setInterval> | null;
  reconnectTimer: ReturnType<typeof setTimeout> | null;
  onConnectionStateChange?: (state: ConnectionState) => void;
  onReconnected?: (result: AgoraLivePublishResult) => void;
}

interface ActiveAgoraViewerSession {
  streamId: string;
  parentStreamId?: string;
  channelName: string;
  uid: number;
  client: any;
  remoteVideoTrack: any | null;
  remoteAudioTrack: any | null;
  mediaStream: MediaStream;
  muted: boolean;
  closed: boolean;
  reconnecting?: boolean;
  statsTimer: ReturnType<typeof setInterval> | null;
  reconnectTimer: ReturnType<typeof setTimeout> | null;
  audioHealthTimer: ReturnType<typeof setInterval> | null;
  onConnectionStateChange?: (state: ConnectionState) => void;
  onTrackAdded?: (track: MediaStreamTrack, stream: MediaStream) => void;
}

class AgoraLiveEngine {
  private hostSessions = new Map<string, ActiveAgoraHostSession>();
  private viewerSessions = new Map<string, ActiveAgoraViewerSession>();
  private desiredViewerMutedByStream = new Map<string, boolean>();
  private autoplayHookInstalled = false;
  private gestureUnlockInstalled = false;

  private getApiCandidates(): string[] {
    return rtcEngineManager.getApiCandidates();
  }

  private async fetchLiveToken(
    streamId: string,
    wantPublish: boolean,
    forceRefresh = false,
    parentStreamId?: string
  ) {
    const user = auth.currentUser;
    if (!user) {
      throw Object.assign(new Error('Sign in is required for Agora Live Streaming.'), {
        code: 'AUTH_REQUIRED',
        nonRetryable: true,
      });
    }

    const candidates = this.getApiCandidates();
    let idToken = await user.getIdToken(forceRefresh);
    let refreshedOnce = forceRefresh;
    let lastError: any = null;

    for (const baseUrl of candidates) {
      for (let attempt = 0; attempt < 2; attempt++) {
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), TOKEN_FETCH_TIMEOUT_MS) : null;
        try {
          const response = await fetch(
            `${baseUrl}/api/agora/live/streams/${encodeURIComponent(streamId)}/token`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${idToken}`,
              },
              body: JSON.stringify(
                parentStreamId ? { wantPublish, parentStreamId } : { wantPublish }
              ),
              signal: controller?.signal,
            }
          );
          const text = await response.text().catch(() => '');
          let payload: any = {};
          if (text) {
            try {
              payload = JSON.parse(text);
            } catch {
              payload = {};
            }
          }

          if (response.ok && payload?.success && payload?.token && payload?.appId) {
            return payload as {
              appId: string;
              channelName: string;
              uid: number;
              token: string;
              canPublish: boolean;
              ttlSeconds?: number;
              expiresAt?: number;
            };
          }

          if (response.status === 401 && !refreshedOnce) {
            refreshedOnce = true;
            idToken = await user.getIdToken(true);
            continue;
          }

          const code = String(payload?.code || (response.status === 404 ? 'AGORA_LIVE_ENDPOINT_MISSING' : 'AGORA_LIVE_TOKEN_FAILED'));
          const nonRetryable =
            response.status === 403 ||
            code === 'AGORA_NOT_CONFIGURED' ||
            code === 'USER_RESTRICTED';

          lastError = Object.assign(
            new Error(payload?.error || `Agora Live token failed (HTTP ${response.status})`),
            { code, status: response.status, nonRetryable }
          );

          if (nonRetryable) throw lastError;
          if (response.status === 404) break; // Try next API candidate immediately
        } catch (err: any) {
          lastError = err;
          if (err?.nonRetryable) throw err;
        } finally {
          if (timer) clearTimeout(timer);
        }
      }
    }

    throw (
      lastError ||
      Object.assign(new Error('Agora Live Streaming backend is unreachable.'), {
        code: 'AGORA_BACKEND_UNREACHABLE',
      })
    );
  }

  private ensureGlobalAudioUnlockListeners(): void {
    if (this.gestureUnlockInstalled || typeof window === 'undefined') return;
    this.gestureUnlockInstalled = true;
    const unlock = () => {
      this.resumeAllViewerAudio();
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('click', unlock, { passive: true });
    window.addEventListener('alphamate-unlock-live-audio', unlock);
  }

  private async loadAgoraSdk() {
    const mod = await import('agora-rtc-sdk-ng');
    const AgoraRTC = mod.default || mod;
    try {
      AgoraRTC.disableLogUpload?.();
      AgoraRTC.setLogLevel?.(4);
      if (!this.autoplayHookInstalled) {
        this.autoplayHookInstalled = true;
        this.ensureGlobalAudioUnlockListeners();
        AgoraRTC.onAutoplayFailed = () => {
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('alphamate-audio-autoplay-blocked'));
          }
        };
      }
    } catch {
      // ignore
    }
    return AgoraRTC;
  }

  /**
   * Diffs tracks on the target MediaStream instead of removing & re-adding unchanged tracks.
   * Prevents live audio glitches when remote video turns OFF/ON.
   */
  private rebuildMediaStream(target: MediaStream, videoTrack: any | null, audioTrack: any | null): MediaStream {
    const desiredIds = new Set<string>();
    const vRaw: MediaStreamTrack | undefined = videoTrack?.getMediaStreamTrack?.();
    const aRaw: MediaStreamTrack | undefined = audioTrack?.getMediaStreamTrack?.();

    if (vRaw && vRaw.readyState === 'live') desiredIds.add(vRaw.id);
    if (aRaw && aRaw.readyState === 'live') desiredIds.add(aRaw.id);

    target.getTracks().forEach((existing) => {
      if (!desiredIds.has(existing.id) || existing.readyState !== 'live') {
        try {
          target.removeTrack(existing);
        } catch {
          // ignore
        }
      }
    });

    if (vRaw && vRaw.readyState === 'live' && !target.getVideoTracks().some((t) => t.id === vRaw.id)) {
      try {
        target.addTrack(vRaw);
      } catch {
        // ignore
      }
    }
    if (aRaw && aRaw.readyState === 'live' && !target.getAudioTracks().some((t) => t.id === aRaw.id)) {
      try {
        target.addTrack(aRaw);
      } catch {
        // ignore
      }
    }
    return target;
  }

  public async startSoloLiveHost(params: {
    streamId: string;
    hostId: string;
    facing?: 'user' | 'environment';
    isVideoOn?: boolean;
    isMicOn?: boolean;
    parentStreamId?: string;
    isGuestPublisher?: boolean;
    onLocalStreamReady?: (stream: MediaStream) => void;
    onConnectionStateChange?: (state: ConnectionState) => void;
    onReconnected?: (result: AgoraLivePublishResult) => void;
  }): Promise<AgoraLivePublishResult> {
    const {
      streamId,
      hostId,
      facing = 'user',
      isVideoOn = true,
      isMicOn = true,
      parentStreamId,
      isGuestPublisher = false,
      onLocalStreamReady,
      onConnectionStateChange,
      onReconnected,
    } = params;

    await this.stopHostBroadcast(streamId);
    onConnectionStateChange?.('connecting');

    try {
      const [AgoraRTC, payload] = await Promise.all([
        this.loadAgoraSdk(),
        this.fetchLiveToken(streamId, true, false, parentStreamId),
      ]);

      const client = AgoraRTC.createClient({ mode: 'live', codec: 'vp8' });
      const mediaStream = new MediaStream();
      const session: ActiveAgoraHostSession = {
        streamId,
        hostId,
        parentStreamId,
        isGuestPublisher,
        channelName: payload.channelName,
        uid: Number(payload.uid),
        client,
        localVideoTrack: null,
        customVideoTrack: null,
        localAudioTrack: null,
        facing,
        isVideoOn,
        isMicOn,
        mediaStream,
        closed: false,
        reconnecting: false,
        statsTimer: null,
        reconnectTimer: null,
        onConnectionStateChange,
        onReconnected,
      };
      this.hostSessions.set(streamId, session);

      const clearHostReconnectTimer = () => {
        if (session.reconnectTimer) {
          clearTimeout(session.reconnectTimer);
          session.reconnectTimer = null;
        }
      };

      const ensurePublishedTracksAlive = async () => {
        if (session.closed || client.connectionState !== 'CONNECTED') return;
        const activeTracks = [
          session.localAudioTrack,
          session.customVideoTrack || session.localVideoTrack,
        ].filter(Boolean);
        if (activeTracks.length === 0) return;
        const alreadyPublished = Array.isArray(client.localTracks) ? client.localTracks : [];
        const missing = activeTracks.filter((tr) => !alreadyPublished.includes(tr));
        if (missing.length > 0) {
          try {
            await client.publish(missing);
          } catch (pubErr) {
            console.warn('[AgoraLiveEngine] Re-publish after reconnect warning:', pubErr);
          }
        }
        if (session.localAudioTrack) {
          await session.localAudioTrack.setMuted(!session.isMicOn).catch(() => {});
        }
      };

      const triggerHostRejoin = async () => {
        if (session.closed || session.reconnecting) return;
        session.reconnecting = true;
        clearHostReconnectTimer();
        onConnectionStateChange?.('reconnecting');
        try {
          const fresh = await this.fetchLiveToken(streamId, true, true, parentStreamId);
          if (session.closed) return;
          if (client.connectionState !== 'DISCONNECTED') {
            await client.leave().catch(() => {});
          }
          if (session.closed) return;
          await client.setClientRole('host');
          await client.join(fresh.appId, fresh.channelName, fresh.token, Number(fresh.uid));
          session.channelName = fresh.channelName;
          session.uid = Number(fresh.uid);
          if (session.closed) {
            await client.leave().catch(() => {});
            return;
          }
          await ensurePublishedTracksAlive();
          this.rebuildMediaStream(
            mediaStream,
            session.customVideoTrack || session.localVideoTrack,
            session.localAudioTrack
          );
          onConnectionStateChange?.('connected');
          session.onReconnected?.({
            stream: mediaStream,
            channelName: fresh.channelName,
            uid: Number(fresh.uid),
            isVideoOn: Boolean((session.customVideoTrack || session.localVideoTrack) && session.isVideoOn),
            isMicOn: Boolean(session.localAudioTrack && session.isMicOn),
          });
        } catch (rejoinErr) {
          console.warn('[AgoraLiveEngine] Host/Guest rejoin attempt failed, retrying shortly:', rejoinErr);
          if (!session.closed) {
            session.reconnectTimer = setTimeout(() => {
              session.reconnectTimer = null;
              void triggerHostRejoin();
            }, 3000);
          }
        } finally {
          session.reconnecting = false;
        }
      };

      client.on('connection-state-change', (curState: string, prevState: string, reason?: string) => {
        if (session.closed) return;
        if (curState === 'CONNECTED') {
          clearHostReconnectTimer();
          onConnectionStateChange?.('connected');
          if (prevState === 'RECONNECTING' || prevState === 'DISCONNECTED') {
            void ensurePublishedTracksAlive().then(() => {
              if (!session.closed) {
                session.onReconnected?.({
                  stream: mediaStream,
                  channelName: session.channelName,
                  uid: session.uid,
                  isVideoOn: Boolean(
                    (session.customVideoTrack || session.localVideoTrack) && session.isVideoOn
                  ),
                  isMicOn: Boolean(session.localAudioTrack && session.isMicOn),
                });
              }
            });
          }
        } else if (curState === 'CONNECTING') {
          onConnectionStateChange?.('connecting');
        } else if (curState === 'RECONNECTING') {
          onConnectionStateChange?.('reconnecting');
          if (!session.reconnectTimer && !session.reconnecting) {
            // If Agora stays stuck in RECONNECTING > 7.5s, perform a clean token + channel rejoin
            session.reconnectTimer = setTimeout(() => {
              session.reconnectTimer = null;
              if (!session.closed && client.connectionState !== 'CONNECTED') {
                void triggerHostRejoin();
              }
            }, 7500);
          }
        } else if (curState === 'DISCONNECTED' && reason !== 'LEAVE') {
          onConnectionStateChange?.('reconnecting');
          if (!session.reconnectTimer && !session.reconnecting) {
            session.reconnectTimer = setTimeout(() => {
              session.reconnectTimer = null;
              if (!session.closed && client.connectionState !== 'CONNECTED') {
                void triggerHostRejoin();
              }
            }, 900);
          }
        }
      });

      client.on('token-privilege-will-expire', () => {
        if (session.closed) return;
        this.fetchLiveToken(streamId, true, true, parentStreamId)
          .then((fresh) => {
            if (!session.closed && fresh?.token) {
              return client.renewToken(fresh.token);
            }
          })
          .catch(() => {});
      });

      await client.setClientRole('host');
      await client.join(payload.appId, payload.channelName, payload.token, Number(payload.uid));

      if (session.closed) {
        await client.leave().catch(() => {});
        throw new Error('Live broadcast cancelled before publishing.');
      }

      // Create camera & mic tracks with graceful fallback if only audio is available
      let localAudioTrack: any = null;
      let localVideoTrack: any = null;

      try {
        localAudioTrack = await AgoraRTC.createMicrophoneAudioTrack({
          encoderConfig: isGuestPublisher ? 'speech_standard' : 'music_standard',
          AEC: true,
          ANS: true,
          AGC: true,
        });
      } catch (audioErr) {
        console.warn('[AgoraLiveEngine] Primary mic capture warning, retrying default profile:', audioErr);
        try {
          localAudioTrack = await AgoraRTC.createMicrophoneAudioTrack({
            AEC: true,
            ANS: true,
            AGC: true,
          });
        } catch (fallbackErr) {
          console.warn('[AgoraLiveEngine] Default mic capture warning, trying raw getUserMedia:', fallbackErr);
          try {
            if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
              const rawAudioStream = await navigator.mediaDevices.getUserMedia({
                audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
                video: false,
              });
              const rawAudioTrack = rawAudioStream.getAudioTracks()[0];
              if (rawAudioTrack) {
                localAudioTrack = AgoraRTC.createCustomAudioTrack({
                  mediaStreamTrack: rawAudioTrack,
                });
              }
            }
          } catch (rawErr) {
            console.warn('[AgoraLiveEngine] All mic capture attempts failed:', rawErr);
          }
        }
      }

      try {
        const isPortraitViewport =
          Capacitor.isNativePlatform() ||
          (typeof window !== 'undefined' && window.innerHeight > window.innerWidth);
        const encoderConfig = isGuestPublisher
          ? isPortraitViewport
            ? { width: 480, height: 640, frameRate: 24, bitrateMin: 400, bitrateMax: 1000 }
            : '480p_4'
          : isPortraitViewport
          ? {
              width: 720,
              height: 960,
              frameRate: 30,
              bitrateMin: 950,
              bitrateMax: 2400,
            }
          : '720p_3';

        // On portrait mobile, capture native 3:4 full-sensor portrait FIRST so Android Camera2
        // does not engage 16:9 Video EIS crop-zoom (which Agora's default 16:9 preset triggers).
        if (isPortraitViewport) {
          const uncroppedTrack = await captureTruePortraitCameraTrack(facing, {
            isGuest: isGuestPublisher,
          });
          if (uncroppedTrack) {
            if ('contentHint' in uncroppedTrack) {
              try {
                (uncroppedTrack as any).contentHint = 'motion';
              } catch {
                // ignore
              }
            }
            localVideoTrack = AgoraRTC.createCustomVideoTrack({
              mediaStreamTrack: uncroppedTrack,
              bitrateMin: isGuestPublisher ? 400 : 950,
              bitrateMax: isGuestPublisher ? 1000 : 2400,
              optimizationMode: 'motion',
            });
          }
        }

        if (!localVideoTrack) {
          localVideoTrack = await AgoraRTC.createCameraVideoTrack({
            facingMode: facing,
            encoderConfig,
            optimizationMode: 'motion',
          });
          await resetCameraTrackToWidestFov(localVideoTrack?.getMediaStreamTrack?.(), {
            isPortraitViewport,
            isGuest: isGuestPublisher,
          });
        }
      } catch (videoErr) {
        console.warn('[AgoraLiveEngine] Camera capture warning:', videoErr);
      }

      if (!localAudioTrack && !localVideoTrack) {
        await client.leave().catch(() => {});
        throw Object.assign(new Error('Camera and microphone access was denied.'), {
          code: 'MEDIA_PERMISSION_DENIED',
          nonRetryable: true,
        });
      }

      if (session.closed) {
        try {
          localAudioTrack?.stop?.();
          localAudioTrack?.close?.();
          localVideoTrack?.stop?.();
          localVideoTrack?.close?.();
        } catch {
          // ignore
        }
        await client.leave().catch(() => {});
        throw new Error('Live broadcast cancelled.');
      }

      session.localAudioTrack = localAudioTrack;
      session.localVideoTrack = localVideoTrack;

      if (localAudioTrack) {
        try {
          localAudioTrack.setVolume?.(100);
          if (typeof localAudioTrack.setEnabled === 'function') {
            await localAudioTrack.setEnabled(true).catch(() => {});
          }
        } catch {
          // ignore
        }
        await localAudioTrack.setMuted(!isMicOn).catch(() => {});
      }
      if (localVideoTrack) {
        await localVideoTrack.setMuted(!isVideoOn).catch(() => {});
      }

      this.rebuildMediaStream(mediaStream, localVideoTrack, localAudioTrack);
      try {
        onLocalStreamReady?.(mediaStream);
      } catch {
        // ignore callback errors
      }

      const toPublish = [localAudioTrack, localVideoTrack].filter(Boolean);
      if (toPublish.length > 0) {
        await client.publish(toPublish);
      }

      this.rebuildMediaStream(mediaStream, localVideoTrack, localAudioTrack);
      onConnectionStateChange?.('connected');

      // Acquiring a local microphone on Android/iOS switches OS audio mode (MODE_NORMAL -> MODE_IN_COMMUNICATION),
      // which can silently pause existing remote audio tracks (Host + other Guests). Force-resume them cleanly.
      if (this.viewerSessions.size > 0) {
        const recoverRemoteAudio = () => {
          if (session.closed) return;
          this.resumeAllViewerAudio(true);
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('alphamate-unlock-live-audio', { detail: { forceRestart: true } }));
          }
        };
        recoverRemoteAudio();
        setTimeout(recoverRemoteAudio, 450);
        setTimeout(recoverRemoteAudio, 1200);
      }

      rtcEngineManager.reportTelemetry({
        engine: 'agora',
        sessionType: 'live',
        event: 'connect_success',
        roomId: streamId,
      });

      // Periodic stats telemetry for Admin Dashboard
      session.statsTimer = setInterval(() => {
        if (session.closed) return;
        try {
          const rtcStats = client.getRTCStats?.();
          const rttMs = typeof rtcStats?.RTT === 'number' && rtcStats.RTT >= 0 ? Math.round(rtcStats.RTT) : null;
          const packetLossPct =
            typeof rtcStats?.OutgoingAvailableBandwidth === 'number' ? undefined : null;
          rtcEngineManager.reportTelemetry({
            engine: 'agora',
            sessionType: 'live',
            event: 'stats',
            roomId: streamId,
            rttMs,
            packetLossPct,
          });
        } catch {
          // ignore
        }
      }, 10_000);

      return {
        stream: mediaStream,
        channelName: payload.channelName,
        uid: Number(payload.uid),
        isVideoOn: Boolean(localVideoTrack && isVideoOn),
        isMicOn: Boolean(localAudioTrack && isMicOn),
      };
    } catch (err: any) {
      await this.stopHostBroadcast(streamId).catch(() => {});
      rtcEngineManager.reportTelemetry({
        engine: 'agora',
        sessionType: 'live',
        event: 'connect_fail',
        roomId: streamId,
        errorCode: String(err?.code || 'AGORA_LIVE_HOST_FAILED'),
        errorMessage: err instanceof Error ? err.message : 'Agora Live host broadcast failed',
      });
      throw err;
    }
  }

  public setHostCameraState(streamId: string, isVideoOn: boolean): void {
    const session = this.hostSessions.get(streamId);
    if (!session || session.closed) return;
    session.isVideoOn = isVideoOn;
    if (session.customVideoTrack) {
      session.customVideoTrack.setMuted?.(!isVideoOn)?.catch?.(() => {});
    }
    if (session.localVideoTrack) {
      session.localVideoTrack.setMuted(!isVideoOn).catch(() => {});
    }
  }

  public setHostMicState(streamId: string, isMicOn: boolean): void {
    const session = this.hostSessions.get(streamId);
    if (!session || session.closed) return;
    session.isMicOn = isMicOn;
    if (session.localAudioTrack) {
      session.localAudioTrack.setMuted(!isMicOn).catch(() => {});
    }
  }

  /**
   * Swaps the published Agora video track to a GPU beauty/zoom canvas track (or reverts to raw camera when null).
   * Keeps the underlying raw camera track alive so switching presets or resetting is instant and zero-drop.
   */
  public async replaceHostVideoTrack(
    streamId: string,
    customMediaStreamTrack: MediaStreamTrack | null
  ): Promise<boolean> {
    const session = this.hostSessions.get(streamId);
    if (!session || session.closed || !session.client) return false;
    try {
      const AgoraRTC = await this.loadAgoraSdk();
      if (session.closed) return false;

      if (customMediaStreamTrack && customMediaStreamTrack.readyState === 'live') {
        const nextCustomTrack = AgoraRTC.createCustomVideoTrack({
          mediaStreamTrack: customMediaStreamTrack,
          optimizationMode: 'motion',
        });
        const prevPublished = session.customVideoTrack || session.localVideoTrack;
        if (prevPublished) {
          await session.client.unpublish([prevPublished]).catch(() => {});
        }
        if (session.customVideoTrack) {
          try {
            session.customVideoTrack.stop?.();
            session.customVideoTrack.close?.();
          } catch {
            // ignore
          }
        }
        session.customVideoTrack = nextCustomTrack;
        if (!session.isVideoOn) {
          await nextCustomTrack.setMuted?.(true)?.catch?.(() => {});
        }
        await session.client.publish([nextCustomTrack]);
        return true;
      }

      // Revert back to raw camera track
      if (session.customVideoTrack) {
        const oldCustom = session.customVideoTrack;
        session.customVideoTrack = null;
        await session.client.unpublish([oldCustom]).catch(() => {});
        try {
          oldCustom.stop?.();
          oldCustom.close?.();
        } catch {
          // ignore
        }
        if (session.localVideoTrack && !session.closed) {
          await session.localVideoTrack.setMuted(!session.isVideoOn).catch(() => {});
          await session.client.publish([session.localVideoTrack]).catch(() => {});
        }
      }
      return true;
    } catch (err) {
      console.warn('[AgoraLiveEngine] replaceHostVideoTrack warning:', err);
      return false;
    }
  }

  public async flipCamera(streamId: string): Promise<MediaStream | null> {
    const session = this.hostSessions.get(streamId);
    if (!session || session.closed) return null;

    const nextFacing: 'user' | 'environment' = session.facing === 'user' ? 'environment' : 'user';
    const AgoraRTC = await this.loadAgoraSdk();
    const isPortraitViewport =
      Capacitor.isNativePlatform() ||
      (typeof window !== 'undefined' && window.innerHeight > window.innerWidth);

    const flipEncoderConfig = isPortraitViewport
      ? {
          width: 720,
          height: 960,
          frameRate: 30,
          bitrateMin: 950,
          bitrateMax: 2400,
        }
      : '720p_3';

    const oldVideoTrack = session.localVideoTrack;
    const isAndroid =
      Capacitor.getPlatform() === 'android' ||
      (typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent || ''));

    // Release active camera first on Android so single-client Camera2 HALs cleanly open the opposite lens
    if (isAndroid && oldVideoTrack) {
      await session.client.unpublish([oldVideoTrack]).catch(() => {});
      try {
        oldVideoTrack.stop();
        oldVideoTrack.close();
      } catch {
        // ignore
      }
      session.localVideoTrack = null;
    }

    let newVideoTrack: any = null;
    if (isPortraitViewport) {
      const uncroppedTrack = await captureTruePortraitCameraTrack(nextFacing, {
        isGuest: false,
      });
      if (uncroppedTrack) {
        if ('contentHint' in uncroppedTrack) {
          try {
            (uncroppedTrack as any).contentHint = 'motion';
          } catch {
            // ignore
          }
        }
        newVideoTrack = AgoraRTC.createCustomVideoTrack({
          mediaStreamTrack: uncroppedTrack,
          bitrateMin: 950,
          bitrateMax: 2400,
          optimizationMode: 'motion',
        });
      }
    }

    if (!newVideoTrack) {
      newVideoTrack = await AgoraRTC.createCameraVideoTrack({
        facingMode: nextFacing,
        encoderConfig: flipEncoderConfig,
        optimizationMode: 'motion',
      });
      await resetCameraTrackToWidestFov(newVideoTrack?.getMediaStreamTrack?.(), {
        isPortraitViewport,
        isGuest: false,
      });
    }

    if (session.closed) {
      try {
        newVideoTrack.stop();
        newVideoTrack.close();
      } catch {
        // ignore
      }
      return null;
    }

    if (session.customVideoTrack) {
      const oldCustom = session.customVideoTrack;
      session.customVideoTrack = null;
      await session.client.unpublish([oldCustom]).catch(() => {});
      try {
        oldCustom.stop?.();
        oldCustom.close?.();
      } catch {
        // ignore
      }
    }

    if (!isAndroid && oldVideoTrack) {
      await session.client.unpublish([oldVideoTrack]).catch(() => {});
      try {
        oldVideoTrack.stop();
        oldVideoTrack.close();
      } catch {
        // ignore
      }
    }

    session.facing = nextFacing;
    session.localVideoTrack = newVideoTrack;
    await newVideoTrack.setMuted(!session.isVideoOn).catch(() => {});
    await session.client.publish([newVideoTrack]);
    this.rebuildMediaStream(session.mediaStream, newVideoTrack, session.localAudioTrack);
    return session.mediaStream;
  }

  public async getHostNetworkLatencyStats(streamId: string): Promise<{
    rttMs: number | null;
    packetLossPct: number | null;
    jitterMs: number | null;
    connectionState: string;
  }> {
    const session = this.hostSessions.get(streamId);
    if (!session || session.closed || !session.client) {
      return { rttMs: null, packetLossPct: null, jitterMs: null, connectionState: 'idle' };
    }
    try {
      const rtcStats = session.client.getRTCStats?.() || {};
      const rttMs =
        typeof rtcStats.RTT === 'number' && Number.isFinite(rtcStats.RTT) && rtcStats.RTT >= 0
          ? Math.round(rtcStats.RTT)
          : null;
      return {
        rttMs,
        packetLossPct: null,
        jitterMs: null,
        connectionState: String(session.client.connectionState || 'CONNECTED').toLowerCase(),
      };
    } catch {
      return { rttMs: null, packetLossPct: null, jitterMs: null, connectionState: 'connected' };
    }
  }

  public async stopHostBroadcast(streamId: string): Promise<void> {
    const session = this.hostSessions.get(streamId);
    if (!session) return;
    session.closed = true;
    this.hostSessions.delete(streamId);

    if (session.statsTimer) {
      clearInterval(session.statsTimer);
      session.statsTimer = null;
    }
    if (session.reconnectTimer) {
      clearTimeout(session.reconnectTimer);
      session.reconnectTimer = null;
    }

    try {
      if (session.localAudioTrack) {
        session.localAudioTrack.stop();
        session.localAudioTrack.close();
      }
    } catch {
      // ignore
    }
    try {
      if (session.customVideoTrack) {
        session.customVideoTrack.stop?.();
        session.customVideoTrack.close?.();
        session.customVideoTrack = null;
      }
    } catch {
      // ignore
    }
    try {
      if (session.localVideoTrack) {
        session.localVideoTrack.stop();
        session.localVideoTrack.close();
      }
    } catch {
      // ignore
    }
    try {
      session.client?.removeAllListeners?.();
      if (session.client && session.client.connectionState !== 'DISCONNECTED') {
        await session.client.leave();
      }
    } catch {
      // ignore
    }

    // Releasing a local guest microphone switches Android back from MODE_IN_COMMUNICATION -> MODE_NORMAL;
    // resume active viewer audio tracks (Host + remaining Guests) so audio never stalls on exit.
    if (this.viewerSessions.size > 0) {
      setTimeout(() => {
        this.resumeAllViewerAudio(true);
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('alphamate-unlock-live-audio', { detail: { forceRestart: true } }));
        }
      }, 300);
    }
  }

  public async subscribeToRemoteBroadcast(
    streamId: string,
    options: {
      parentStreamId?: string;
      isVideoOn?: boolean;
      isMicOn?: boolean;
      onConnectionStateChange?: (state: ConnectionState) => void;
      onTrackAdded?: (track: MediaStreamTrack, stream: MediaStream) => void;
    } = {}
  ): Promise<AgoraLiveSubscribeResult> {
    await this.unsubscribeFromRemoteBroadcast(streamId);
    options.onConnectionStateChange?.('connecting');

    try {
      const [AgoraRTC, payload] = await Promise.all([
        this.loadAgoraSdk(),
        this.fetchLiveToken(streamId, false, false, options.parentStreamId),
      ]);

      const client = AgoraRTC.createClient({ mode: 'live', codec: 'vp8' });
      const mediaStream = new MediaStream();
      const session: ActiveAgoraViewerSession = {
        streamId,
        parentStreamId: options.parentStreamId,
        channelName: payload.channelName,
        uid: Number(payload.uid),
        client,
        remoteVideoTrack: null,
        remoteAudioTrack: null,
        mediaStream,
        muted: this.desiredViewerMutedByStream.get(streamId) === true,
        closed: false,
        reconnecting: false,
        statsTimer: null,
        reconnectTimer: null,
        audioHealthTimer: null,
        onConnectionStateChange: options.onConnectionStateChange,
        onTrackAdded: options.onTrackAdded,
      };
      this.viewerSessions.set(streamId, session);

      const clearViewerReconnectTimer = () => {
        if (session.reconnectTimer) {
          clearTimeout(session.reconnectTimer);
          session.reconnectTimer = null;
        }
      };

      const subscribeInFlight = new Set<string>();

      const handleRemotePublished = async (
        user: any,
        mediaType: 'video' | 'audio',
        attempt = 0
      ): Promise<void> => {
        if (session.closed || !user) return;
        const flightKey = `${String(user.uid)}:${mediaType}`;
        if (attempt === 0 && subscribeInFlight.has(flightKey)) return;
        subscribeInFlight.add(flightKey);
        try {
          await client.subscribe(user, mediaType);
        } catch (subErr) {
          subscribeInFlight.delete(flightKey);
          if (session.closed) return;
          // Retry transient subscribe failures (critical so Guest audio is NEVER permanently dropped!)
          if (attempt < 3) {
            const delayMs = attempt === 0 ? 350 : attempt === 1 ? 900 : 1800;
            setTimeout(() => {
              if (session.closed) return;
              const liveRemotes = Array.isArray(client.remoteUsers) ? client.remoteUsers : [];
              const freshUser = liveRemotes.find((u: any) => String(u?.uid) === String(user.uid)) || user;
              if (
                (mediaType === 'audio' && freshUser?.hasAudio) ||
                (mediaType === 'video' && freshUser?.hasVideo)
              ) {
                void handleRemotePublished(freshUser, mediaType, attempt + 1);
              }
            }, delayMs);
          } else {
            console.warn(`[AgoraLiveEngine] Failed to subscribe ${mediaType} on ${streamId}:`, subErr);
          }
          return;
        }
        subscribeInFlight.delete(flightKey);
        if (session.closed) return;

        if (mediaType === 'video' && user.videoTrack) {
          session.remoteVideoTrack = user.videoTrack;
          const rawTrack: MediaStreamTrack | undefined = user.videoTrack.getMediaStreamTrack?.();
          if (rawTrack) {
            this.rebuildMediaStream(mediaStream, session.remoteVideoTrack, session.remoteAudioTrack);
            options.onTrackAdded?.(rawTrack, mediaStream);
            if (typeof window !== 'undefined') {
              window.dispatchEvent(
                new CustomEvent('alphamate-live-remote-track', {
                  detail: { streamId, stream: mediaStream, track: rawTrack, mediaType: 'video', action: 'published' },
                })
              );
            }
          }
        } else if (mediaType === 'audio' && user.audioTrack) {
          if (session.remoteAudioTrack && session.remoteAudioTrack !== user.audioTrack) {
            try {
              session.remoteAudioTrack.stop?.();
            } catch {
              // ignore
            }
          }
          session.remoteAudioTrack = user.audioTrack;
          const isMuted = this.desiredViewerMutedByStream.get(streamId) === true;
          session.muted = isMuted;
          const rawTrack: MediaStreamTrack | undefined = user.audioTrack.getMediaStreamTrack?.();
          if (rawTrack) {
            rawTrack.enabled = !isMuted;
          }
          try {
            user.audioTrack.setVolume(isMuted ? 0 : 100);
            if (isMuted) {
              user.audioTrack.stop?.();
            } else {
              user.audioTrack.play();
              // Verify playback actually started after short ticks (mobile WebView / Android audio-route race)
              const verifyPlay = () => {
                if (session.closed || session.muted || this.desiredViewerMutedByStream.get(streamId) === true) return;
                if (session.remoteAudioTrack === user.audioTrack && !user.audioTrack.isPlaying) {
                  try {
                    user.audioTrack.setVolume(100);
                    user.audioTrack.play();
                  } catch {
                    // ignore
                  }
                }
              };
              setTimeout(verifyPlay, 300);
              setTimeout(verifyPlay, 1100);
            }
          } catch {
            if (typeof window !== 'undefined') {
              window.dispatchEvent(new CustomEvent('alphamate-audio-autoplay-blocked'));
            }
          }
          if (rawTrack) {
            this.rebuildMediaStream(mediaStream, session.remoteVideoTrack, session.remoteAudioTrack);
            options.onTrackAdded?.(rawTrack, mediaStream);
            if (typeof window !== 'undefined') {
              window.dispatchEvent(
                new CustomEvent('alphamate-live-remote-track', {
                  detail: { streamId, stream: mediaStream, track: rawTrack, mediaType: 'audio', action: 'published' },
                })
              );
            }
          }
        }
      };

      const sweepRemoteUsers = async () => {
        if (session.closed || client.connectionState !== 'CONNECTED') return;
        const remotes = Array.isArray(client.remoteUsers) ? [...client.remoteUsers] : [];
        for (const remoteUser of remotes) {
          if (session.closed) break;
          if (remoteUser?.hasAudio && (!session.remoteAudioTrack || !remoteUser.audioTrack)) {
            await handleRemotePublished(remoteUser, 'audio');
          }
          if (remoteUser?.hasVideo && (!session.remoteVideoTrack || !remoteUser.videoTrack)) {
            await handleRemotePublished(remoteUser, 'video');
          }
        }
      };

      const triggerViewerRejoin = async () => {
        if (session.closed || session.reconnecting) return;
        session.reconnecting = true;
        clearViewerReconnectTimer();
        options.onConnectionStateChange?.('reconnecting');
        try {
          const fresh = await this.fetchLiveToken(streamId, false, true, options.parentStreamId);
          if (session.closed) return;
          if (client.connectionState !== 'DISCONNECTED') {
            await client.leave().catch(() => {});
          }
          if (session.closed) return;
          session.remoteVideoTrack = null;
          session.remoteAudioTrack = null;
          await client.setClientRole('audience');
          await client.join(fresh.appId, fresh.channelName, fresh.token, Number(fresh.uid));
          session.channelName = fresh.channelName;
          session.uid = Number(fresh.uid);
          if (session.closed) {
            await client.leave().catch(() => {});
            return;
          }
          await sweepRemoteUsers();
          options.onConnectionStateChange?.('connected');
        } catch (rejoinErr) {
          console.warn(`[AgoraLiveEngine] Viewer rejoin failed for ${streamId}, retrying:`, rejoinErr);
          if (!session.closed) {
            session.reconnectTimer = setTimeout(() => {
              session.reconnectTimer = null;
              void triggerViewerRejoin();
            }, 3000);
          }
        } finally {
          session.reconnecting = false;
        }
      };

      client.on('connection-state-change', (curState: string, prevState: string, reason?: string) => {
        if (session.closed) return;
        if (curState === 'CONNECTED') {
          clearViewerReconnectTimer();
          options.onConnectionStateChange?.('connected');
          if (prevState === 'RECONNECTING' || prevState === 'DISCONNECTED') {
            void sweepRemoteUsers();
            this.resumeViewerAudio(streamId, false);
          }
        } else if (curState === 'CONNECTING') {
          options.onConnectionStateChange?.('connecting');
        } else if (curState === 'RECONNECTING') {
          options.onConnectionStateChange?.('reconnecting');
          if (!session.reconnectTimer && !session.reconnecting) {
            // Never stay stuck in RECONNECTING forever: cleanly rejoin after 7s
            session.reconnectTimer = setTimeout(() => {
              session.reconnectTimer = null;
              if (!session.closed && client.connectionState !== 'CONNECTED') {
                void triggerViewerRejoin();
              }
            }, 7000);
          }
        } else if (curState === 'DISCONNECTED' && reason !== 'LEAVE') {
          options.onConnectionStateChange?.('reconnecting');
          if (!session.reconnectTimer && !session.reconnecting) {
            session.reconnectTimer = setTimeout(() => {
              session.reconnectTimer = null;
              if (!session.closed && client.connectionState !== 'CONNECTED') {
                void triggerViewerRejoin();
              }
            }, 900);
          }
        }
      });

      client.on('token-privilege-will-expire', () => {
        if (session.closed) return;
        this.fetchLiveToken(streamId, false, true, options.parentStreamId)
          .then((fresh) => {
            if (!session.closed && fresh?.token) {
              return client.renewToken(fresh.token);
            }
          })
          .catch(() => {});
      });

      client.on('user-joined', (user: any) => {
        if (session.closed) return;
        setTimeout(() => {
          if (session.closed) return;
          if (user?.hasAudio && !session.remoteAudioTrack) {
            void handleRemotePublished(user, 'audio');
          }
          if (user?.hasVideo && !session.remoteVideoTrack) {
            void handleRemotePublished(user, 'video');
          }
        }, 250);
      });

      client.on('user-published', (user: any, mediaType: 'video' | 'audio') => {
        void handleRemotePublished(user, mediaType);
      });

      client.on('user-unpublished', (_user: any, mediaType: 'video' | 'audio') => {
        if (session.closed) return;
        if (mediaType === 'video') session.remoteVideoTrack = null;
        if (mediaType === 'audio') {
          try {
            session.remoteAudioTrack?.stop?.();
          } catch {
            // ignore
          }
          session.remoteAudioTrack = null;
        }
        this.rebuildMediaStream(mediaStream, session.remoteVideoTrack, session.remoteAudioTrack);
        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new CustomEvent('alphamate-live-remote-track', {
              detail: { streamId, stream: mediaStream, mediaType, action: 'unpublished' },
            })
          );
        }
      });

      await client.setClientRole('audience');
      await client.join(payload.appId, payload.channelName, payload.token, Number(payload.uid));

      if (session.closed) {
        await client.leave().catch(() => {});
        throw new Error('Viewer subscription cancelled.');
      }

      // Immediately subscribe to any host/guest tracks already published before viewer joined
      await sweepRemoteUsers();
      setTimeout(() => {
        void sweepRemoteUsers();
      }, 400);
      setTimeout(() => {
        void sweepRemoteUsers();
      }, 1500);

      // Ongoing audio health watchdog: heals silently paused Android/WebView audio & late-published audio tracks
      session.audioHealthTimer = setInterval(() => {
        if (session.closed || client.connectionState !== 'CONNECTED') return;
        const isMuted = session.muted || this.desiredViewerMutedByStream.get(streamId) === true;
        if (!isMuted) {
          if (session.remoteAudioTrack) {
            if (!session.remoteAudioTrack.isPlaying) {
              try {
                session.remoteAudioTrack.setVolume?.(100);
                session.remoteAudioTrack.play?.();
              } catch {
                // ignore
              }
            }
          } else {
            const remotes = Array.isArray(client.remoteUsers) ? client.remoteUsers : [];
            const audioUser = remotes.find((u: any) => u?.hasAudio);
            if (audioUser) {
              void handleRemotePublished(audioUser, 'audio');
            }
          }
        }
      }, 2500);

      options.onConnectionStateChange?.('connected');
      rtcEngineManager.reportTelemetry({
        engine: 'agora',
        sessionType: 'live',
        event: 'connect_success',
        roomId: streamId,
      });

      return {
        stream: mediaStream,
        isVideoOn: options.isVideoOn !== false,
        isMicOn: options.isMicOn !== false,
        channelName: payload.channelName,
      };
    } catch (err: any) {
      await this.unsubscribeFromRemoteBroadcast(streamId).catch(() => {});
      rtcEngineManager.reportTelemetry({
        engine: 'agora',
        sessionType: 'live',
        event: 'connect_fail',
        roomId: streamId,
        errorCode: String(err?.code || 'AGORA_LIVE_VIEWER_FAILED'),
        errorMessage: err instanceof Error ? err.message : 'Agora Live viewer subscription failed',
      });
      throw err;
    }
  }

  public setViewerAudioMuted(streamId: string, muted: boolean): void {
    if (!streamId) return;
    this.desiredViewerMutedByStream.set(streamId, muted);
    const session = this.viewerSessions.get(streamId);
    if (!session || session.closed) return;
    session.muted = muted;
    try {
      session.mediaStream.getAudioTracks().forEach((t) => {
        t.enabled = !muted;
      });
    } catch {
      // ignore
    }
    try {
      if (muted) {
        session.remoteAudioTrack?.setVolume?.(0);
        session.remoteAudioTrack?.stop?.();
      } else {
        session.remoteAudioTrack?.setVolume?.(100);
        session.remoteAudioTrack?.play?.();
      }
    } catch {
      // ignore
    }
  }

  public resumeViewerAudio(streamId: string, forceRestart = false): void {
    const session = this.viewerSessions.get(streamId);
    if (!session || session.closed) return;
    const isMuted = session.muted || this.desiredViewerMutedByStream.get(streamId) === true;
    if (isMuted) {
      try {
        session.remoteAudioTrack?.setVolume?.(0);
        session.remoteAudioTrack?.stop?.();
      } catch {
        // ignore
      }
      return;
    }
    try {
      const rawTrack: MediaStreamTrack | undefined = session.remoteAudioTrack?.getMediaStreamTrack?.();
      if (rawTrack) {
        rawTrack.enabled = true;
      }
      session.mediaStream.getAudioTracks().forEach((t) => {
        t.enabled = true;
      });
      if (forceRestart && session.remoteAudioTrack) {
        try {
          session.remoteAudioTrack.stop?.();
        } catch {
          // ignore
        }
      }
      session.remoteAudioTrack?.setVolume?.(100);
      session.remoteAudioTrack?.play?.();
    } catch {
      // ignore
    }
  }

  public resumeAllViewerAudio(forceRestart = false): void {
    this.viewerSessions.forEach((_session, streamId) => {
      this.resumeViewerAudio(streamId, forceRestart);
    });
  }

  public hasActiveViewerSession(streamId: string): boolean {
    const session = this.viewerSessions.get(streamId);
    return Boolean(session && !session.closed);
  }

  public async unsubscribeFromRemoteBroadcast(streamId: string): Promise<void> {
    this.desiredViewerMutedByStream.delete(streamId);
    const session = this.viewerSessions.get(streamId);
    if (!session) return;
    session.closed = true;
    this.viewerSessions.delete(streamId);

    if (session.statsTimer) {
      clearInterval(session.statsTimer);
      session.statsTimer = null;
    }
    if (session.reconnectTimer) {
      clearTimeout(session.reconnectTimer);
      session.reconnectTimer = null;
    }
    if (session.audioHealthTimer) {
      clearInterval(session.audioHealthTimer);
      session.audioHealthTimer = null;
    }

    try {
      session.remoteAudioTrack?.stop?.();
    } catch {
      // ignore
    }
    try {
      session.client?.removeAllListeners?.();
      if (session.client && session.client.connectionState !== 'DISCONNECTED') {
        await session.client.leave();
      }
    } catch {
      // ignore
    }
  }
}

export const agoraLiveEngine = new AgoraLiveEngine();
