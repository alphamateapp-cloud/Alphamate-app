import { useEffect, useRef, useState } from 'react';
import { liveRtcRouter } from '../services/liveRtcRouter';
import type { LiveGuestSeat } from '../services/liveGuestService';
import type { ConnectionState } from '../services/webrtcService';

interface SubscribedEntry {
  publishStreamId: string;
  sessionKey: string;
  userId: string;
  cancelled: boolean;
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
 * - One Guest's network failure stays completely isolated to that Guest's tile.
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

  useEffect(() => {
    if (!enabled) {
      // Tear down all active guest subscriptions cleanly
      const entries = Array.from(activeSubsRef.current.values());
      activeSubsRef.current.clear();
      entries.forEach((entry) => {
        entry.cancelled = true;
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

      // Only subscribe once the Guest has published media info
      const hasAgora =
        guest.rtcEngine === 'agora' ||
        (typeof guest.sfuSessionId === 'string' && guest.sfuSessionId.startsWith('agora:'));
      const hasSfu = Boolean(guest.sfuSessionId && guest.publishedTracks && guest.publishedTracks.length > 0);
      if (!hasAgora && !hasSfu) return;

      const sessionKey = `${guest.publishStreamId}|${guest.rtcEngine || ''}|${guest.sfuSessionId || ''}|${
        guest.publishedTracks?.length || 0
      }`;
      desiredByUserId.set(guest.userId, { guest, sessionKey });
    });

    // 1. Unsubscribe removed or superseded guests
    const toRemove: string[] = [];
    activeSubsRef.current.forEach((entry, userId) => {
      const desired = desiredByUserId.get(userId);
      if (!desired || desired.sessionKey !== entry.sessionKey) {
        entry.cancelled = true;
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

    // 2. Subscribe to newly ready guests
    desiredByUserId.forEach(({ guest, sessionKey }, userId) => {
      if (activeSubsRef.current.has(userId)) return;

      const entry: SubscribedEntry = {
        publishStreamId: guest.publishStreamId,
        sessionKey,
        userId,
        cancelled: false,
      };
      activeSubsRef.current.set(userId, entry);

      setConnectionStatesByUserId((prev) => ({ ...prev, [userId]: 'connecting' }));

      liveRtcRouter
        .subscribeToRemoteBroadcast(
          guest.publishStreamId,
          {
            id: guest.userId,
            displayName: guest.displayName,
            avatar: guest.avatar,
          },
          {
            rtcEngine: guest.rtcEngine,
            sfuSessionId: guest.sfuSessionId,
            publishedTracks: guest.publishedTracks,
            isVideoOn: guest.isVideoOn && !guest.hostCameraLocked,
            isMicOn: guest.isMicOn && !guest.hostMicLocked,
            preserveLocalHostStream: true,
            onConnectionStateChange: (state) => {
              if (entry.cancelled) return;
              setConnectionStatesByUserId((prev) =>
                prev[userId] === state ? prev : { ...prev, [userId]: state }
              );
            },
            onStreamReconnected: (reconnectedStream) => {
              if (entry.cancelled) return;
              setRemoteStreamsByUserId((prev) => ({ ...prev, [userId]: reconnectedStream }));
              setTrackTick((t) => t + 1);
            },
            onTrackAdded: (_track, updatedStream) => {
              if (entry.cancelled) return;
              setRemoteStreamsByUserId((prev) => ({ ...prev, [userId]: updatedStream }));
              setTrackTick((t) => t + 1);
            },
          }
        )
        .then((res) => {
          if (entry.cancelled) {
            void liveRtcRouter.unsubscribeFromRemoteBroadcast(guest.publishStreamId).catch(() => {});
            return;
          }
          setRemoteStreamsByUserId((prev) => ({ ...prev, [userId]: res.stream }));
          setConnectionStatesByUserId((prev) => ({ ...prev, [userId]: 'connected' }));
          setTrackTick((t) => t + 1);
        })
        .catch((err) => {
          if (entry.cancelled) return;
          console.warn(`[MultiGuestRTC] Failed to subscribe to guest ${guest.displayName}:`, err);
          setConnectionStatesByUserId((prev) => ({ ...prev, [userId]: 'failed' }));
          // Allow clean retry if guest refreshes session metadata
          activeSubsRef.current.delete(userId);
        });
    });
  }, [enabled, guests, currentUserId]);

  // Final unmount cleanup
  useEffect(() => {
    return () => {
      const entries = Array.from(activeSubsRef.current.values());
      activeSubsRef.current.clear();
      entries.forEach((entry) => {
        entry.cancelled = true;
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
