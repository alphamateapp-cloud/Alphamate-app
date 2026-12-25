import { useEffect, useRef, useState } from 'react';
import { liveRtcRouter } from '../services/liveRtcRouter';
import { realtimeSocket } from '../services/realtimeSocket';
import type { LiveGuestSeat } from '../services/liveGuestService';
import type { ConnectionState } from '../services/webrtcService';

interface SubscribedEntry {
  publishStreamId: string;
  sessionKey: string;
  userId: string;
  cancelled: boolean;
  retryTimer: ReturnType<typeof setTimeout> | null;
  stuckTimer: ReturnType<typeof setTimeout> | null;
  retryCount: number;
  lastState: ConnectionState;
}

export interface MultiGuestRtcResult {
  remoteStreamsByUserId: Record<string, MediaStream>;
  connectionStatesByUserId: Record<string, ConnectionState>;
  trackTick: number;
}

/**
 * Manages simultaneous remote RTC subscriptions for up to 8 Solo Live Guests.
 *
 * Isolation & Reliability Guarantees:
 * - Always passes `preserveLocalHostStream: true` so the Host broadcast (or a seated Guest's own
 *   upstream video/audio) is NEVER interrupted.
 * - Never subscribes to the local user's own `publishStreamId` (prevents audio echo/feedback).
 * - Automatically cleans up stale subscriptions when a Guest leaves, is removed, or reconnects
 *   with a new SFU session ID.
 * - Never gets stuck in `reconnecting` or permanently `failed`: uses bounded exponential backoff,
 *   stuck-state watchdogs, WebSocket `multi_guest_rtc_sync_request` refresh, and instant healing
 *   whenever the browser comes back online or the WebSocket reconnects.
 */
export function useMultiGuestRtc(params: {
  enabled: boolean;
  parentStreamId?: string;
  guests: LiveGuestSeat[];
  currentUserId?: string;
}): MultiGuestRtcResult {
  const { enabled, parentStreamId, guests, currentUserId } = params;
  const [remoteStreamsByUserId, setRemoteStreamsByUserId] = useState<Record<string, MediaStream>>({});
  const [connectionStatesByUserId, setConnectionStatesByUserId] = useState<
    Record<string, ConnectionState>
  >({});
  const [trackTick, setTrackTick] = useState(0);

  const activeSubsRef = useRef<Map<string, SubscribedEntry>>(new Map());
  const latestGuestsByUserIdRef = useRef<Map<string, LiveGuestSeat>>(new Map());
  const parentStreamIdRef = useRef<string | undefined>(parentStreamId);
  parentStreamIdRef.current = parentStreamId;

  const clearEntryTimers = (entry: SubscribedEntry) => {
    if (entry.retryTimer) {
      clearTimeout(entry.retryTimer);
      entry.retryTimer = null;
    }
    if (entry.stuckTimer) {
      clearTimeout(entry.stuckTimer);
      entry.stuckTimer = null;
    }
  };

  const requestFreshGuestSync = () => {
    const streamId = parentStreamIdRef.current;
    if (!streamId) return;
    realtimeSocket.sendRoomSignal('live', streamId, {
      type: 'multi_guest_rtc_sync_request',
      sentAtMs: Date.now(),
    });
  };

  // Listen for late-arriving WebRTC/Agora tracks (e.g., Guest audio arriving right after video or after reconnect)
  useEffect(() => {
    if (!enabled) return;
    const handleRemoteTrack = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (!detail || !detail.streamId || !detail.stream) return;
      for (const [userId, entry] of activeSubsRef.current.entries()) {
        if (!entry.cancelled && entry.publishStreamId === detail.streamId) {
          setRemoteStreamsByUserId((prev) => ({ ...prev, [userId]: detail.stream }));
          setTrackTick((t) => t + 1);
          const guest = latestGuestsByUserIdRef.current.get(userId);
          if (
            detail.mediaType === 'audio' &&
            detail.action !== 'unpublished' &&
            guest &&
            guest.isMicOn &&
            !guest.hostMicLocked
          ) {
            liveRtcRouter.setViewerAudioMuted(entry.publishStreamId, false);
            liveRtcRouter.resumeViewerAudio(entry.publishStreamId);
          }
          break;
        }
      }
    };
    window.addEventListener('alphamate-live-remote-track', handleRemoteTrack);
    return () => window.removeEventListener('alphamate-live-remote-track', handleRemoteTrack);
  }, [enabled]);

  // Ref to trigger an immediate heal of a specific entry when stuck or after network recovery
  const startGuestSubscribeRef = useRef<((guest: LiveGuestSeat, entry: SubscribedEntry) => void) | null>(
    null
  );

  useEffect(() => {
    if (!enabled) {
      // Tear down all active guest subscriptions cleanly
      const entries = Array.from(activeSubsRef.current.values());
      activeSubsRef.current.clear();
      latestGuestsByUserIdRef.current.clear();
      entries.forEach((entry) => {
        entry.cancelled = true;
        clearEntryTimers(entry);
        void liveRtcRouter.unsubscribeFromRemoteBroadcast(entry.publishStreamId).catch(() => {});
      });
      setRemoteStreamsByUserId({});
      setConnectionStatesByUserId({});
      return;
    }

    const desiredByUserId = new Map<string, { guest: LiveGuestSeat; sessionKey: string }>();
    latestGuestsByUserIdRef.current.clear();

    guests.forEach((guest) => {
      if (!guest.userId || !guest.publishStreamId) return;
      // Never subscribe to our own Guest upstream — local preview stream is rendered directly
      if (currentUserId && guest.userId === currentUserId) return;
      latestGuestsByUserIdRef.current.set(guest.userId, guest);

      // Only subscribe once the Guest has actually published their RTC session
      // (avoids premature subscribe + immediate teardown when sfuSessionId arrives 1s later)
      const hasAgora =
        (guest.rtcEngine === 'agora' ||
          Boolean(guest.agoraChannelName) ||
          (typeof guest.sfuSessionId === 'string' && guest.sfuSessionId.startsWith('agora:'))) &&
        Boolean(guest.sfuSessionId || guest.agoraChannelName);
      const hasBuiltin =
        guest.rtcEngine === 'builtin_webrtc' ||
        (typeof guest.sfuSessionId === 'string' && guest.sfuSessionId.startsWith('builtin_webrtc:'));
      const hasSfu = Boolean(guest.sfuSessionId && guest.publishedTracks && guest.publishedTracks.length > 0);
      if (!hasAgora && !hasBuiltin && !hasSfu) return;

      const trackSig = [...(guest.publishedTracks || [])]
        .map((t) => `${t.kind}:${t.trackName}`)
        .sort()
        .join(',');
      const effectiveAgoraKey = guest.sfuSessionId || (guest.agoraChannelName ? `agora:${guest.agoraChannelName}` : '');
      const sessionKey = hasAgora
        ? `${guest.publishStreamId}|agora|${effectiveAgoraKey}`
        : hasBuiltin
          ? `${guest.publishStreamId}|builtin_webrtc|${guest.sfuSessionId || `builtin_webrtc:${guest.publishStreamId}`}`
          : `${guest.publishStreamId}|cloudflare_sfu|${guest.sfuSessionId || ''}|${trackSig}`;
      desiredByUserId.set(guest.userId, { guest, sessionKey });
    });

    // 1. Unsubscribe removed or superseded guests
    const toRemove: string[] = [];
    activeSubsRef.current.forEach((entry, userId) => {
      const desired = desiredByUserId.get(userId);
      if (!desired || desired.sessionKey !== entry.sessionKey) {
        entry.cancelled = true;
        clearEntryTimers(entry);
        toRemove.push(userId);
        void liveRtcRouter.unsubscribeFromRemoteBroadcast(entry.publishStreamId).catch(() => {});
      }
    });

    if (toRemove.length > 0) {
      toRemove.forEach((uid) => activeSubsRef.current.delete(uid));
      setRemoteStreamsByUserId((prev) => {
        const next = { ...prev };
        let changed = false;
        toRemove.forEach((uid) => {
          if (uid in next) {
            delete next[uid];
            changed = true;
          }
        });
        return changed ? next : prev;
      });
      setConnectionStatesByUserId((prev) => {
        const next = { ...prev };
        let changed = false;
        toRemove.forEach((uid) => {
          if (uid in next) {
            delete next[uid];
            changed = true;
          }
        });
        return changed ? next : prev;
      });
    }

    // 2. Subscribe to newly ready guests (with self-healing stuck-reconnect watchdog & bounded backoff)
    const startGuestSubscribe = (initialGuest: LiveGuestSeat, entry: SubscribedEntry) => {
      if (entry.cancelled || activeSubsRef.current.get(entry.userId) !== entry) return;
      clearEntryTimers(entry);

      const guest = latestGuestsByUserIdRef.current.get(initialGuest.userId) || initialGuest;
      const userId = guest.userId;
      entry.lastState = entry.retryCount > 0 ? 'reconnecting' : 'connecting';
      setConnectionStatesByUserId((prev) =>
        prev[userId] === entry.lastState ? prev : { ...prev, [userId]: entry.lastState }
      );

      const isAgoraGuest =
        guest.rtcEngine === 'agora' ||
        Boolean(guest.agoraChannelName) ||
        (typeof guest.sfuSessionId === 'string' && guest.sfuSessionId.startsWith('agora:'));
      const isBuiltinGuest =
        !isAgoraGuest &&
        (guest.rtcEngine === 'builtin_webrtc' ||
          (typeof guest.sfuSessionId === 'string' && guest.sfuSessionId.startsWith('builtin_webrtc:')));
      const resolvedRtcEngine = isAgoraGuest ? 'agora' : isBuiltinGuest ? 'builtin_webrtc' : 'cloudflare_sfu';
      const resolvedSfuSessionId = isAgoraGuest
        ? guest.sfuSessionId || (guest.agoraChannelName ? `agora:${guest.agoraChannelName}` : '')
        : isBuiltinGuest
          ? guest.sfuSessionId || `builtin_webrtc:${guest.publishStreamId}`
          : guest.sfuSessionId;
      const shouldBeAudible = guest.isMicOn && !guest.hostMicLocked;

      // Clear any stale muted flag before subscribing so Agora plays audio as soon as user-published arrives
      if (isAgoraGuest && shouldBeAudible) {
        liveRtcRouter.setViewerAudioMuted(guest.publishStreamId, false);
      }

      const scheduleStuckRecovery = (delayMs: number) => {
        if (entry.cancelled || entry.stuckTimer || entry.retryTimer) return;
        entry.stuckTimer = setTimeout(() => {
          entry.stuckTimer = null;
          if (entry.cancelled || activeSubsRef.current.get(userId) !== entry) return;
          if (entry.lastState === 'connected') return;
          entry.retryCount += 1;
          requestFreshGuestSync();
          const freshGuest = latestGuestsByUserIdRef.current.get(userId) || guest;
          startGuestSubscribe(freshGuest, entry);
        }, delayMs);
      };

      liveRtcRouter
        .subscribeToRemoteBroadcast(
          guest.publishStreamId,
          {
            id: guest.userId,
            displayName: guest.displayName,
            avatar: guest.avatar,
          },
          {
            parentStreamId: parentStreamIdRef.current,
            rtcEngine: resolvedRtcEngine,
            sfuSessionId: resolvedSfuSessionId,
            publishedTracks: guest.publishedTracks,
            isVideoOn: guest.isVideoOn && !guest.hostCameraLocked,
            isMicOn: shouldBeAudible,
            preserveLocalHostStream: true,
            onConnectionStateChange: (state) => {
              if (entry.cancelled || activeSubsRef.current.get(userId) !== entry) return;
              entry.lastState = state;
              if (state === 'connected') {
                entry.retryCount = 0;
                if (entry.stuckTimer) {
                  clearTimeout(entry.stuckTimer);
                  entry.stuckTimer = null;
                }
                const latest = latestGuestsByUserIdRef.current.get(userId) || guest;
                if (latest.isMicOn && !latest.hostMicLocked) {
                  liveRtcRouter.setViewerAudioMuted(guest.publishStreamId, false);
                  liveRtcRouter.resumeViewerAudio(guest.publishStreamId);
                }
              } else if (state === 'reconnecting' || state === 'disconnected') {
                // Never leave a Guest tile stuck in "Reconnecting…" forever
                scheduleStuckRecovery(8500);
              } else if (state === 'failed') {
                scheduleStuckRecovery(1800);
              }
              setConnectionStatesByUserId((prev) =>
                prev[userId] === state ? prev : { ...prev, [userId]: state }
              );
            },
            onStreamReconnected: (reconnectedStream) => {
              if (entry.cancelled || activeSubsRef.current.get(userId) !== entry) return;
              entry.retryCount = 0;
              entry.lastState = 'connected';
              if (entry.stuckTimer) {
                clearTimeout(entry.stuckTimer);
                entry.stuckTimer = null;
              }
              setRemoteStreamsByUserId((prev) => ({ ...prev, [userId]: reconnectedStream }));
              setConnectionStatesByUserId((prev) => ({ ...prev, [userId]: 'connected' }));
              setTrackTick((t) => t + 1);
              if (typeof window !== 'undefined') {
                window.dispatchEvent(
                  new CustomEvent('alphamate-unlock-live-audio', { detail: { forceRestart: true } })
                );
              }
            },
            onTrackAdded: (track, updatedStream) => {
              if (entry.cancelled || activeSubsRef.current.get(userId) !== entry) return;
              setRemoteStreamsByUserId((prev) => ({ ...prev, [userId]: updatedStream }));
              setTrackTick((t) => t + 1);
              if (track.kind === 'audio' && typeof window !== 'undefined') {
                const latest = latestGuestsByUserIdRef.current.get(userId) || guest;
                if (latest.isMicOn && !latest.hostMicLocked) {
                  liveRtcRouter.setViewerAudioMuted(guest.publishStreamId, false);
                  liveRtcRouter.resumeViewerAudio(guest.publishStreamId);
                }
                window.dispatchEvent(new CustomEvent('alphamate-unlock-live-audio'));
              }
            },
          }
        )
        .then((res) => {
          if (entry.cancelled || activeSubsRef.current.get(userId) !== entry) {
            void liveRtcRouter.unsubscribeFromRemoteBroadcast(guest.publishStreamId).catch(() => {});
            return;
          }
          entry.retryCount = 0;
          entry.lastState = 'connected';
          clearEntryTimers(entry);
          setRemoteStreamsByUserId((prev) => ({ ...prev, [userId]: res.stream }));
          setConnectionStatesByUserId((prev) => ({ ...prev, [userId]: 'connected' }));
          setTrackTick((t) => t + 1);
          const latest = latestGuestsByUserIdRef.current.get(userId) || guest;
          if (latest.isMicOn && !latest.hostMicLocked) {
            liveRtcRouter.setViewerAudioMuted(guest.publishStreamId, false);
            liveRtcRouter.resumeViewerAudio(guest.publishStreamId);
          }
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('alphamate-unlock-live-audio'));
            window.setTimeout(() => {
              if (!entry.cancelled && activeSubsRef.current.get(userId) === entry) {
                window.dispatchEvent(new CustomEvent('alphamate-unlock-live-audio'));
              }
            }, 600);
          }
        })
        .catch((err) => {
          if (entry.cancelled || activeSubsRef.current.get(userId) !== entry) return;
          console.warn(`[MultiGuestRTC] Failed to subscribe to guest ${guest.displayName}:`, err);
          entry.retryCount += 1;
          entry.lastState = 'reconnecting';
          setConnectionStatesByUserId((prev) => ({ ...prev, [userId]: 'reconnecting' }));

          // Ask WebSocket room for freshest guest RTC metadata in case guest re-published a new SFU session
          if (entry.retryCount % 2 === 1) {
            requestFreshGuestSync();
          }

          // Never permanently give up while the guest is still seated: bounded exponential backoff up to 5.5s
          const delayMs = Math.min(5500, 900 * Math.min(entry.retryCount, 6));
          entry.retryTimer = setTimeout(() => {
            entry.retryTimer = null;
            if (entry.cancelled || activeSubsRef.current.get(userId) !== entry) return;
            const freshGuest = latestGuestsByUserIdRef.current.get(userId) || guest;
            startGuestSubscribe(freshGuest, entry);
          }, delayMs);
        });
    };

    startGuestSubscribeRef.current = startGuestSubscribe;

    desiredByUserId.forEach(({ guest, sessionKey }, userId) => {
      const existing = activeSubsRef.current.get(userId);
      if (existing) {
        // Keep active subscription's audio mute state synced immediately when guest toggles mic or host locks/unlocks
        if (guest.isMicOn && !guest.hostMicLocked) {
          liveRtcRouter.setViewerAudioMuted(guest.publishStreamId, false);
          liveRtcRouter.resumeViewerAudio(guest.publishStreamId);
        }
        return;
      }

      const entry: SubscribedEntry = {
        publishStreamId: guest.publishStreamId,
        sessionKey,
        userId,
        cancelled: false,
        retryTimer: null,
        stuckTimer: null,
        retryCount: 0,
        lastState: 'connecting',
      };
      activeSubsRef.current.set(userId, entry);
      startGuestSubscribe(guest, entry);
    });
  }, [enabled, guests, currentUserId]);

  // Instant self-healing when network returns online or WebSocket reconnects
  useEffect(() => {
    if (!enabled) return;
    const healUnhealthyGuests = () => {
      let hadUnhealthy = false;
      activeSubsRef.current.forEach((entry, userId) => {
        if (entry.cancelled) return;
        if (entry.lastState !== 'connected') {
          hadUnhealthy = true;
          clearEntryTimers(entry);
          entry.retryCount = 0;
          const freshGuest = latestGuestsByUserIdRef.current.get(userId);
          if (freshGuest && startGuestSubscribeRef.current) {
            startGuestSubscribeRef.current(freshGuest, entry);
          }
        } else {
          const freshGuest = latestGuestsByUserIdRef.current.get(userId);
          if (freshGuest && freshGuest.isMicOn && !freshGuest.hostMicLocked) {
            liveRtcRouter.setViewerAudioMuted(entry.publishStreamId, false);
            liveRtcRouter.resumeViewerAudio(entry.publishStreamId, false);
          }
        }
      });
      if (hadUnhealthy) {
        requestFreshGuestSync();
      }
    };

    const handleOnline = () => healUnhealthyGuests();
    const unsubWsConn = realtimeSocket.onConnectionChange((status) => {
      if (status === 'connected') {
        healUnhealthyGuests();
      }
    });

    window.addEventListener('online', handleOnline);
    return () => {
      window.removeEventListener('online', handleOnline);
      unsubWsConn();
    };
  }, [enabled]);

  // Final unmount cleanup
  useEffect(() => {
    return () => {
      const entries = Array.from(activeSubsRef.current.values());
      activeSubsRef.current.clear();
      latestGuestsByUserIdRef.current.clear();
      entries.forEach((entry) => {
        entry.cancelled = true;
        clearEntryTimers(entry);
        void liveRtcRouter.unsubscribeFromRemoteBroadcast(entry.publishStreamId).catch(() => {});
      });
    };
  }, []);

  return {
    remoteStreamsByUserId,
    connectionStatesByUserId,
    trackTick,
  };
}
