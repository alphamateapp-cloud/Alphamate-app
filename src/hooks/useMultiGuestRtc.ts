import { useEffect, useRef, useState } from 'react';
import { liveRtcRouter } from '../services/liveRtcRouter';
import type { LiveGuestSeat } from '../services/liveGuestService';
import type { ConnectionState } from '../services/webrtcService';

interface SubscribedEntry {
  publishStreamId: string;
  sessionKey: string;
  userId: string;
  cancelled: boolean;
  retryTimer: ReturnType<typeof setTimeout> | null;
  retryCount: number;
}

export interface MultiGuestRtcResult {
  remoteStreamsByUserId: Record<string, MediaStream>;
  connectionStatesByUserId: Record<string, ConnectionState>;
  trackTick: number;
}

/**
 * Manages simultaneous remote RTC subscriptions for up to 8 Solo Live Guests.
 *
 * Isolation Guarantees:
 * - Always passes `preserveLocalHostStream: true` so the Host broadcast (or a seated Guest's own
 *   upstream video/audio) is NEVER interrupted.
 * - Never subscribes to the local user's own `publishStreamId` (prevents audio echo/feedback).
 * - Automatically cleans up stale subscriptions when a Guest leaves, is removed, or reconnects
 *   with a new SFU session ID.
 * - Automatically retries transient subscribe failures (e.g., Guest ICE handshake still completing)
 *   and listens for late-arriving audio/video tracks so Host, Guests, and Audience always hear each other.
 */
export function useMultiGuestRtc(params: {
  enabled: boolean;
  guests: LiveGuestSeat[];
  currentUserId?: string;
}): MultiGuestRtcResult {
  const { enabled, guests, currentUserId } = params;
  const [remoteStreamsByUserId, setRemoteStreamsByUserId] = useState<Record<string, MediaStream>>({});
  const [connectionStatesByUserId, setConnectionStatesByUserId] = useState<
    Record<string, ConnectionState>
  >({});
  const [trackTick, setTrackTick] = useState(0);

  const activeSubsRef = useRef<Map<string, SubscribedEntry>>(new Map());

  // Listen for late-arriving WebRTC tracks (e.g., Guest audio arriving right after video or after SFU reconnect)
  useEffect(() => {
    if (!enabled) return;
    const handleRemoteTrack = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (!detail || !detail.streamId || !detail.stream) return;
      for (const [userId, entry] of activeSubsRef.current.entries()) {
        if (!entry.cancelled && entry.publishStreamId === detail.streamId) {
          setRemoteStreamsByUserId((prev) => ({ ...prev, [userId]: detail.stream }));
          setTrackTick((t) => t + 1);
          break;
        }
      }
    };
    window.addEventListener('alphamate-live-remote-track', handleRemoteTrack);
    return () => window.removeEventListener('alphamate-live-remote-track', handleRemoteTrack);
  }, [enabled]);

  useEffect(() => {
    if (!enabled) {
      // Tear down all active guest subscriptions cleanly
      const entries = Array.from(activeSubsRef.current.values());
      activeSubsRef.current.clear();
      entries.forEach((entry) => {
        entry.cancelled = true;
        if (entry.retryTimer) {
          clearTimeout(entry.retryTimer);
          entry.retryTimer = null;
        }
        void liveRtcRouter.unsubscribeFromRemoteBroadcast(entry.publishStreamId).catch(() => {});
      });
      setRemoteStreamsByUserId({});
      setConnectionStatesByUserId({});
      return;
    }

    const desiredByUserId = new Map<string, { guest: LiveGuestSeat; sessionKey: string }>();
    guests.forEach((guest) => {
      if (!guest.userId || !guest.publishStreamId) return;
      // Never subscribe to our own Guest upstream — local preview stream is rendered directly
      if (currentUserId && guest.userId === currentUserId) return;

      // Only subscribe once the Guest has actually published their RTC session
      // (avoids premature subscribe + immediate teardown when sfuSessionId arrives 1s later)
      const hasAgora =
        (guest.rtcEngine === 'agora' ||
          Boolean(guest.agoraChannelName) ||
          (typeof guest.sfuSessionId === 'string' && guest.sfuSessionId.startsWith('agora:'))) &&
        Boolean(guest.sfuSessionId || guest.agoraChannelName);
      const hasSfu = Boolean(guest.sfuSessionId && guest.publishedTracks && guest.publishedTracks.length > 0);
      if (!hasAgora && !hasSfu) return;

      const trackSig = (guest.publishedTracks || [])
        .map((t) => `${t.kind}:${t.trackName}`)
        .join(',');
      const effectiveAgoraKey = guest.sfuSessionId || (guest.agoraChannelName ? `agora:${guest.agoraChannelName}` : '');
      const sessionKey = hasAgora
        ? `${guest.publishStreamId}|agora|${effectiveAgoraKey}`
        : `${guest.publishStreamId}|cloudflare_sfu|${guest.sfuSessionId || ''}|${trackSig}`;
      desiredByUserId.set(guest.userId, { guest, sessionKey });
    });

    // 1. Unsubscribe removed or superseded guests
    const toRemove: string[] = [];
    activeSubsRef.current.forEach((entry, userId) => {
      const desired = desiredByUserId.get(userId);
      if (!desired || desired.sessionKey !== entry.sessionKey) {
        entry.cancelled = true;
        if (entry.retryTimer) {
          clearTimeout(entry.retryTimer);
          entry.retryTimer = null;
        }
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

    // 2. Subscribe to newly ready guests (with automatic retry if Guest ICE handshake is still finishing)
    const startGuestSubscribe = (guest: LiveGuestSeat, entry: SubscribedEntry) => {
      if (entry.cancelled) return;
      const userId = guest.userId;
      setConnectionStatesByUserId((prev) => ({ ...prev, [userId]: 'connecting' }));

      const isAgoraGuest =
        guest.rtcEngine === 'agora' ||
        Boolean(guest.agoraChannelName) ||
        (typeof guest.sfuSessionId === 'string' && guest.sfuSessionId.startsWith('agora:'));
      const resolvedRtcEngine = isAgoraGuest ? 'agora' : 'cloudflare_sfu';
      const resolvedSfuSessionId = isAgoraGuest
        ? guest.sfuSessionId || (guest.agoraChannelName ? `agora:${guest.agoraChannelName}` : '')
        : guest.sfuSessionId;
      const shouldBeAudible = guest.isMicOn && !guest.hostMicLocked;

      // Clear any stale muted flag before subscribing so Agora plays audio as soon as user-published arrives
      if (isAgoraGuest && shouldBeAudible) {
        liveRtcRouter.setViewerAudioMuted(guest.publishStreamId, false);
      }

      liveRtcRouter
        .subscribeToRemoteBroadcast(
          guest.publishStreamId,
          {
            id: guest.userId,
            displayName: guest.displayName,
            avatar: guest.avatar,
          },
          {
            rtcEngine: resolvedRtcEngine,
            sfuSessionId: resolvedSfuSessionId,
            publishedTracks: guest.publishedTracks,
            isVideoOn: guest.isVideoOn && !guest.hostCameraLocked,
            isMicOn: shouldBeAudible,
            preserveLocalHostStream: true,
            onConnectionStateChange: (state) => {
              if (entry.cancelled) return;
              if (state === 'connected') {
                entry.retryCount = 0;
              }
              setConnectionStatesByUserId((prev) =>
                prev[userId] === state ? prev : { ...prev, [userId]: state }
              );
            },
            onStreamReconnected: (reconnectedStream) => {
              if (entry.cancelled) return;
              setRemoteStreamsByUserId((prev) => ({ ...prev, [userId]: reconnectedStream }));
              setTrackTick((t) => t + 1);
            },
            onTrackAdded: (track, updatedStream) => {
              if (entry.cancelled) return;
              setRemoteStreamsByUserId((prev) => ({ ...prev, [userId]: updatedStream }));
              setTrackTick((t) => t + 1);
              if (track.kind === 'audio' && typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('alphamate-unlock-live-audio'));
              }
            },
          }
        )
        .then((res) => {
          if (entry.cancelled) {
            void liveRtcRouter.unsubscribeFromRemoteBroadcast(guest.publishStreamId).catch(() => {});
            return;
          }
          entry.retryCount = 0;
          setRemoteStreamsByUserId((prev) => ({ ...prev, [userId]: res.stream }));
          setConnectionStatesByUserId((prev) => ({ ...prev, [userId]: 'connected' }));
          setTrackTick((t) => t + 1);
          if (shouldBeAudible) {
            liveRtcRouter.setViewerAudioMuted(guest.publishStreamId, false);
            liveRtcRouter.resumeViewerAudio(guest.publishStreamId);
          }
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('alphamate-unlock-live-audio'));
          }
        })
        .catch((err) => {
          if (entry.cancelled) return;
          console.warn(`[MultiGuestRTC] Failed to subscribe to guest ${guest.displayName}:`, err);
          if (entry.retryCount < 6) {
            entry.retryCount += 1;
            const delayMs = Math.min(4500, 1200 * entry.retryCount);
            setConnectionStatesByUserId((prev) => ({ ...prev, [userId]: 'reconnecting' }));
            entry.retryTimer = setTimeout(() => {
              entry.retryTimer = null;
              if (entry.cancelled || activeSubsRef.current.get(userId) !== entry) return;
              startGuestSubscribe(guest, entry);
            }, delayMs);
          } else {
            setConnectionStatesByUserId((prev) => ({ ...prev, [userId]: 'failed' }));
            if (activeSubsRef.current.get(userId) === entry) {
              activeSubsRef.current.delete(userId);
            }
          }
        });
    };

    desiredByUserId.forEach(({ guest, sessionKey }, userId) => {
      if (activeSubsRef.current.has(userId)) return;

      const entry: SubscribedEntry = {
        publishStreamId: guest.publishStreamId,
        sessionKey,
        userId,
        cancelled: false,
        retryTimer: null,
        retryCount: 0,
      };
      activeSubsRef.current.set(userId, entry);
      startGuestSubscribe(guest, entry);
    });
  }, [enabled, guests, currentUserId]);

  // Final unmount cleanup
  useEffect(() => {
    return () => {
      const entries = Array.from(activeSubsRef.current.values());
      activeSubsRef.current.clear();
      entries.forEach((entry) => {
        entry.cancelled = true;
        if (entry.retryTimer) {
          clearTimeout(entry.retryTimer);
          entry.retryTimer = null;
        }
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
