import React, { useEffect, useRef, useState } from 'react';
import {
  Crown,
  Gift,
  Lock,
  Mic,
  MicOff,
  Plus,
  Sparkles,
  UserPlus,
  VideoOff,
  WifiOff,
  SlidersHorizontal,
} from 'lucide-react';
import type { User } from '../../types';
import { MAX_LIVE_GUEST_SLOTS, type LiveGuestSeat } from '../../services/liveGuestService';
import { DEFAULT_AVATAR_URL, getHdImageUrl, safeImageSrc } from '../../utils/imageHd';
import { LevelBadgeIcon } from '../brand/LevelBadgeIcon';
import type { ConnectionState } from '../../services/webrtcService';
import { liveRtcRouter } from '../../services/liveRtcRouter';

export interface SoloLiveGuestStageProps {
  hostUser: User;
  hostVideoStream: MediaStream | null;
  hostIsVideoOn: boolean;
  hostIsMicOn: boolean;
  hostIsMirrored: boolean;
  hostVideoFilterStyle?: React.CSSProperties;
  hostGiftCoinsReceived: number;
  guests: LiveGuestSeat[];
  currentUserId?: string;
  isCurrentUserHost: boolean;
  myLocalGuestStream: MediaStream | null;
  myLocalGuestFacing: 'user' | 'environment';
  remoteGuestStreamsByUserId: Record<string, MediaStream>;
  remoteGuestConnStates: Record<string, ConnectionState>;
  trackTick: number;
  isRoomAudioMuted: boolean;
  onTapGiftParticipant: (participant: {
    id: string;
    displayName: string;
    avatar: string;
    uniqueId?: string;
    level?: number;
    vipTier?: number;
    isHost?: boolean;
  }) => void;
  onTapParticipantProfile: (participant: {
    id: string;
    displayName: string;
    avatar: string;
    uniqueId?: string;
    level?: number;
    vipTier?: number;
    isHost?: boolean;
  }) => void;
  onHostManageGuest: (guest: LiveGuestSeat) => void;
  onHostRemoveSpotlight: (guest: LiveGuestSeat) => void;
  onHostTapEmptySlot: (slotIndex: number) => void;
  onGuestAudioAutoplayBlocked?: () => void;
}

interface ParticipantTileData {
  id: string;
  uniqueId?: string;
  displayName: string;
  avatar: string;
  level: number;
  vipTier: number;
  isHost: boolean;
  isLocalSelf: boolean;
  isSpotlight: boolean;
  isSpotlightRequested: boolean;
  slotIndex?: number;
  guestSeat?: LiveGuestSeat;
  mediaStream: MediaStream | null;
  isVideoOn: boolean;
  isMicOn: boolean;
  hostMicLocked: boolean;
  hostCameraLocked: boolean;
  giftCoinsReceived: number;
  isMirrored: boolean;
  videoFilterStyle?: React.CSSProperties;
  connectionState?: ConnectionState;
}

function formatCompactCoins(val: number): string {
  const n = Math.max(0, Math.floor(Number(val || 0)));
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 10_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toLocaleString();
}

/**
 * Persistent, layout-independent remote audio channel for a seated Multi-Guest.
 * Mounted at the top level of SoloLiveGuestStage (strictly keyed by guest.userId)
 * so adding/removing other guests or toggling Spotlight NEVER unmounts or pauses
 * a participant's voice stream on Android/iOS WebView.
 */
const RemoteGuestAudioChannel: React.FC<{
  publishStreamId: string;
  rtcEngine?: string;
  mediaStream: MediaStream | null;
  isMicOn: boolean;
  hostMicLocked: boolean;
  isRoomAudioMuted: boolean;
  trackTick: number;
  onGuestAudioAutoplayBlocked?: () => void;
}> = React.memo(
  ({
    publishStreamId,
    rtcEngine,
    mediaStream,
    isMicOn,
    hostMicLocked,
    isRoomAudioMuted,
    trackTick,
    onGuestAudioAutoplayBlocked,
  }) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const shouldHearGuest = isMicOn && !hostMicLocked && !isRoomAudioMuted;

    useEffect(() => {
      const audioEl = audioRef.current;
      if (!audioEl || !publishStreamId) return;

      const isAgoraManaged =
        liveRtcRouter.isStreamAudioManagedByEngine(publishStreamId) ||
        rtcEngine === 'agora';

      if (isAgoraManaged) {
        // Agora SDK plays this remote audio track natively — keep DOM <audio> strictly silent to prevent echo.
        audioEl.muted = true;
        audioEl.pause();
        if (audioEl.srcObject) {
          audioEl.srcObject = null;
          audioEl.dataset.attachedAudioSig = '';
        }

        // Compute mute strictly from mic/lock/room state — NEVER from !mediaStream (prevents muting while connecting).
        liveRtcRouter.setViewerAudioMuted(publishStreamId, !shouldHearGuest);
        if (shouldHearGuest) {
          liveRtcRouter.resumeViewerAudio(publishStreamId);
        }

        const onUnlockAgora = (ev?: Event) => {
          if (!shouldHearGuest) return;
          const forceRestart = Boolean((ev as CustomEvent | undefined)?.detail?.forceRestart);
          liveRtcRouter.setViewerAudioMuted(publishStreamId, false);
          liveRtcRouter.resumeViewerAudio(publishStreamId, forceRestart);
        };
        const agoraWatchdog = window.setInterval(() => {
          if (!shouldHearGuest) return;
          if (liveRtcRouter.isStreamAudioManagedByEngine(publishStreamId)) {
            liveRtcRouter.setViewerAudioMuted(publishStreamId, false);
            liveRtcRouter.resumeViewerAudio(publishStreamId, false);
          }
        }, 2500);
        window.addEventListener('alphamate-unlock-live-audio', onUnlockAgora);
        window.addEventListener('pointerdown', onUnlockAgora, { passive: true });
        window.addEventListener('touchstart', onUnlockAgora, { passive: true });
        window.addEventListener('click', onUnlockAgora, { passive: true });
        return () => {
          window.clearInterval(agoraWatchdog);
          window.removeEventListener('alphamate-unlock-live-audio', onUnlockAgora);
          window.removeEventListener('pointerdown', onUnlockAgora);
          window.removeEventListener('touchstart', onUnlockAgora);
          window.removeEventListener('click', onUnlockAgora);
        };
      }

      // Cloudflare SFU remote audio playback via dedicated persistent <audio> element
      if (!shouldHearGuest || !mediaStream) {
        audioEl.muted = true;
        audioEl.volume = 0;
        if (!mediaStream) {
          audioEl.pause();
          audioEl.srcObject = null;
          audioEl.dataset.attachedAudioSig = '';
        }
        return;
      }

      const syncAudioTracks = (forceRebind = false) => {
        const liveAudioTracks = mediaStream
          .getAudioTracks()
          .filter((t) => t.readyState === 'live');
        liveAudioTracks.forEach((t) => {
          t.enabled = true;
        });
        const audioSig = liveAudioTracks.map((t) => t.id).join(',');
        const prevSig = audioEl.dataset.attachedAudioSig || '';
        if (liveAudioTracks.length > 0 && (forceRebind || prevSig !== audioSig || !audioEl.srcObject)) {
          audioEl.srcObject = new MediaStream(liveAudioTracks);
          audioEl.dataset.attachedAudioSig = audioSig;
        }
        audioEl.autoplay = true;
        audioEl.muted = false;
        audioEl.volume = 1.0;
        return liveAudioTracks.length > 0;
      };

      const attemptPlay = (forceRebind = false) => {
        if (!shouldHearGuest) return;
        const hasAudio = syncAudioTracks(forceRebind);
        if (!hasAudio) return;
        audioEl.muted = false;
        audioEl.volume = 1.0;
        const p = audioEl.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            onGuestAudioAutoplayBlocked?.();
          });
        }
      };

      const onAddTrack = () => {
        syncAudioTracks();
        attemptPlay();
      };

      const onUnlockGesture = (ev?: Event) => {
        if (!shouldHearGuest) return;
        const forceRestart = Boolean((ev as CustomEvent | undefined)?.detail?.forceRestart);
        if (forceRestart || audioEl.paused || audioEl.muted || !audioEl.srcObject) {
          attemptPlay(forceRestart);
        }
      };

      const handleTrackUnmute = () => attemptPlay();

      syncAudioTracks();
      const tracks = mediaStream.getAudioTracks();
      tracks.forEach((t) => t.addEventListener('unmute', handleTrackUnmute));
      mediaStream.addEventListener('addtrack', onAddTrack);
      audioEl.addEventListener('canplay', handleTrackUnmute);
      window.addEventListener('alphamate-unlock-live-audio', onUnlockGesture);
      window.addEventListener('pointerdown', onUnlockGesture, { passive: true });
      window.addEventListener('touchstart', onUnlockGesture, { passive: true });
      window.addEventListener('click', onUnlockGesture, { passive: true });
      attemptPlay();

      // Watchdog recovers paused SFU <audio> after Android microphone audio-route switches
      const watchdog = window.setInterval(() => {
        if (shouldHearGuest && audioEl.isConnected && (audioEl.paused || audioEl.muted || !audioEl.srcObject)) {
          attemptPlay();
        }
      }, 2500);

      return () => {
        window.clearInterval(watchdog);
        mediaStream.removeEventListener('addtrack', onAddTrack);
        tracks.forEach((t) => t.removeEventListener('unmute', handleTrackUnmute));
        audioEl.removeEventListener('canplay', handleTrackUnmute);
        window.removeEventListener('alphamate-unlock-live-audio', onUnlockGesture);
        window.removeEventListener('pointerdown', onUnlockGesture);
        window.removeEventListener('touchstart', onUnlockGesture);
        window.removeEventListener('click', onUnlockGesture);
      };
    }, [
      publishStreamId,
      rtcEngine,
      mediaStream,
      shouldHearGuest,
      trackTick,
      onGuestAudioAutoplayBlocked,
    ]);

    // Stop & release DOM <audio> strictly when this Guest leaves the stage (unmount)
    useEffect(() => {
      return () => {
        const audioEl = audioRef.current;
        if (audioEl) {
          audioEl.pause();
          audioEl.srcObject = null;
          audioEl.dataset.attachedAudioSig = '';
        }
      };
    }, []);

    return (
      <audio
        ref={audioRef}
        autoPlay
        playsInline
        preload="auto"
        className="fixed w-px h-px opacity-0 pointer-events-none"
        aria-hidden="true"
      />
    );
  }
);

RemoteGuestAudioChannel.displayName = 'RemoteGuestAudioChannel';

const ParticipantVideoTile: React.FC<{
  tile: ParticipantTileData;
  variant: 'main' | 'split' | 'grid' | 'compact';
  trackTick: number;
  isRoomAudioMuted: boolean;
  isCurrentUserHost: boolean;
  onTapGift: () => void;
  onTapTile: () => void;
  onHostRemoveSpotlight?: () => void;
  onGuestAudioAutoplayBlocked?: () => void;
}> = React.memo(
  ({
    tile,
    variant,
    trackTick,
    isCurrentUserHost,
    onTapGift,
    onTapTile,
    onHostRemoveSpotlight,
  }) => {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [videoFrameReady, setVideoFrameReady] = useState(false);

    const hasLiveVideoTrack = Boolean(
      tile.mediaStream &&
        tile.mediaStream
          .getVideoTracks()
          .some((t) => t.readyState === 'live' && t.enabled !== false)
    );
    const wantVideo = tile.isVideoOn && !tile.hostCameraLocked && Boolean(tile.mediaStream) && hasLiveVideoTrack;

    // Reset frame-ready flag immediately when camera turns off or track disappears so full-card DP shows with zero black flash
    useEffect(() => {
      if (!wantVideo) {
        setVideoFrameReady(false);
      }
    }, [wantVideo]);

    // Bind dedicated video-only stream keyed by live track IDs so Chrome Android never stays black
    // when a remote participant's video track arrives after audio OR re-publishes after Camera Off -> On.
    useEffect(() => {
      const videoEl = videoRef.current;
      if (!videoEl) return;
      if (tile.mediaStream && wantVideo) {
        const liveVideoTracks = tile.mediaStream
          .getVideoTracks()
          .filter((t) => t.readyState === 'live' && t.enabled !== false);
        const videoSig = liveVideoTracks.map((t) => t.id).join(',');
        const prevSig = videoEl.dataset.attachedVideoSig || '';
        if (liveVideoTracks.length > 0 && (prevSig !== videoSig || !videoEl.srcObject)) {
          setVideoFrameReady(false);
          videoEl.srcObject = tile.isLocalSelf ? tile.mediaStream : new MediaStream(liveVideoTracks);
          videoEl.dataset.attachedVideoSig = videoSig;
          liveVideoTracks.forEach((track) => {
            track.onunmute = () => {
              if (videoEl.isConnected && videoEl.paused) {
                videoEl.play().catch(() => {});
              }
            };
          });
        }
        videoEl.muted = true; // Audio is handled by dedicated <audio> (or Agora SDK) to prevent echo
        if (videoEl.readyState >= 2 && videoEl.videoWidth > 0) {
          setVideoFrameReady(true);
        }
        if (videoEl.paused || videoEl.readyState < 2) {
          const p = videoEl.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      } else {
        videoEl.srcObject = null;
        videoEl.dataset.attachedVideoSig = '';
        setVideoFrameReady(false);
      }
    }, [tile.mediaStream, tile.isLocalSelf, wantVideo, trackTick]);

    const isCompact = variant === 'compact';
    const isMain = variant === 'main';
    const safeAvatar = getHdImageUrl(safeImageSrc(tile.avatar, DEFAULT_AVATAR_URL), DEFAULT_AVATAR_URL);

    return (
      <div
        onClick={onTapTile}
        className={`relative w-full h-full overflow-hidden rounded-xl bg-[#140A29] select-none cursor-pointer group ${
          tile.isSpotlight
            ? 'ring-2 ring-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.35)]'
            : tile.isHost
            ? 'ring-1 ring-[#EC4899]/60 shadow-[0_0_12px_rgba(236,72,153,0.2)]'
            : tile.isLocalSelf
            ? 'ring-1 ring-cyan-400/70'
            : 'ring-1 ring-white/15'
        }`}
      >

        {/* Live Video Stream (always mounted stably, shown ONLY once a real live frame is decoded — zero black screen!) */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          onLoadedData={() => setVideoFrameReady(true)}
          onPlaying={() => setVideoFrameReady(true)}
          className={`w-full h-full object-cover ${tile.isMirrored ? 'scale-x-[-1]' : ''} ${
            wantVideo && videoFrameReady ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          style={tile.videoFilterStyle}
        />

        {/* Full-Card Crisp HD Profile Picture (DP) whenever Camera is OFF, Locked, or awaiting first decoded frame */}
        {(!wantVideo || !videoFrameReady) && (
          <div className="absolute inset-0 z-[2] w-full h-full bg-[#120826] overflow-hidden">
            <img
              src={safeAvatar}
              alt={tile.displayName}
              referrerPolicy="no-referrer"
              onError={(e) => {
                const img = e.currentTarget;
                if (img.dataset.fallbackApplied === '1') return;
                img.dataset.fallbackApplied = '1';
                img.src = DEFAULT_AVATAR_URL;
              }}
              className="w-full h-full object-cover object-center select-none"
            />
            <div className="absolute inset-0 bg-black/25 pointer-events-none" />
            {(!tile.isVideoOn || tile.hostCameraLocked) && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-black/65 border border-white/15 text-[8.5px] font-bold text-white shadow-md">
                  {tile.hostCameraLocked ? (
                    <>
                      <Lock className="w-2.5 h-2.5 text-rose-400" />
                      <span>{isCompact ? 'Cam Lock' : 'Camera Locked'}</span>
                    </>
                  ) : (
                    <>
                      <VideoOff className="w-2.5 h-2.5 text-rose-300" />
                      <span>{isCompact ? 'Cam Off' : 'Camera Off'}</span>
                    </>
                  )}
                </span>
              </div>
            )}
            {tile.isVideoOn && !tile.hostCameraLocked && !hasLiveVideoTrack && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="px-2 py-0.5 rounded-full bg-black/60 text-[8.5px] font-semibold text-purple-100 animate-pulse">
                  {tile.connectionState === 'failed' ||
                  tile.connectionState === 'reconnecting' ||
                  tile.connectionState === 'disconnected'
                    ? 'Reconnecting…'
                    : 'Connecting…'}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Top & Bottom subtle legibility scrims */}
        <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-black/70 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/85 via-black/45 to-transparent pointer-events-none" />

        {/* TOP-LEFT: Role / Spotlight / Slot / Gift Counter */}
        <div className="absolute top-1 left-1 right-1 z-20 flex items-start justify-between gap-1 pointer-events-none">
          <div className="flex items-center gap-1 min-w-0 flex-wrap">
            {tile.isHost ? (
              <span className="px-1.5 py-0.5 rounded-md bg-gradient-to-r from-amber-500 to-pink-500 text-black text-[8px] font-black flex items-center gap-0.5 shadow">
                <Crown className="w-2.5 h-2.5 fill-current" />
                <span>HOST</span>
              </span>
            ) : tile.isSpotlight ? (
              <span className="px-1.5 py-0.5 rounded-md bg-gradient-to-r from-amber-400 to-orange-500 text-black text-[8px] font-black flex items-center gap-0.5 shadow">
                <Sparkles className="w-2.5 h-2.5 fill-current" />
                <span>SPOTLIGHT</span>
              </span>
            ) : (
              <span className="px-1 py-0.5 rounded bg-black/55 border border-white/15 text-[7.5px] font-black text-zinc-200">
                #{typeof tile.slotIndex === 'number' ? tile.slotIndex + 1 : 1}
              </span>
            )}

            {/* Received Gift Coin Counter (distinct from wallet balance) */}
            <span
              className={`px-1.5 py-0.5 rounded-full bg-black/65 border border-amber-400/35 text-amber-300 font-black tabular-nums flex items-center gap-0.5 ${
                isCompact ? 'text-[7.5px]' : 'text-[9px]'
              }`}
              title="Gift coins received in this live"
            >
              <span>🪙</span>
              <span>{formatCompactCoins(tile.giftCoinsReceived)}</span>
            </span>
          </div>

          {/* TOP-RIGHT: Mic / Cam Lock / Host Manage / Remove Spotlight */}
          <div className="flex items-center gap-1 shrink-0 pointer-events-auto">
            {isCurrentUserHost && tile.isSpotlight && onHostRemoveSpotlight && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onHostRemoveSpotlight();
                }}
                title="Remove Spotlight (return to Guest Grid)"
                className="px-1.5 py-0.5 rounded-md bg-amber-500/90 hover:bg-amber-400 text-black text-[8px] font-black cursor-pointer shadow"
              >
                Grid
              </button>
            )}

            {tile.connectionState === 'failed' && !tile.isLocalSelf && !tile.isHost && (
              <span
                className="w-4 h-4 rounded-full bg-rose-600/90 text-white flex items-center justify-center"
                title="Guest connection unstable"
              >
                <WifiOff className="w-2.5 h-2.5" />
              </span>
            )}

            {/* Mic Status Badge */}
            <span
              className={`rounded-full flex items-center justify-center border ${
                isCompact ? 'w-4 h-4' : 'w-5 h-5'
              } ${
                tile.hostMicLocked
                  ? 'bg-rose-600/95 border-rose-300 text-white'
                  : !tile.isMicOn
                  ? 'bg-black/75 border-rose-500/50 text-rose-400'
                  : 'bg-emerald-500/85 border-emerald-200/60 text-black'
              }`}
              title={
                tile.hostMicLocked
                  ? 'Microphone Locked by Host'
                  : tile.isMicOn
                  ? 'Microphone Live'
                  : 'Microphone Muted'
              }
            >
              {tile.hostMicLocked ? (
                <Lock className={isCompact ? 'w-2 h-2' : 'w-2.5 h-2.5'} />
              ) : tile.isMicOn ? (
                <Mic className={isCompact ? 'w-2 h-2' : 'w-2.5 h-2.5'} />
              ) : (
                <MicOff className={isCompact ? 'w-2 h-2' : 'w-2.5 h-2.5'} />
              )}
            </span>

            {/* Host Quick Moderation Icon on Guest tiles */}
            {isCurrentUserHost && !tile.isHost && !isCompact && (
              <span
                className="w-5 h-5 rounded-full bg-black/65 border border-purple-400/50 text-purple-200 flex items-center justify-center"
                title="Tap to manage Guest"
              >
                <SlidersHorizontal className="w-2.5 h-2.5" />
              </span>
            )}
          </div>
        </div>

        {/* BOTTOM BAR: Name, ID (when room), Level/VIP badges + Per-Tile Gift Shortcut Button */}
        <div className="absolute inset-x-1 bottom-1 z-20 flex items-end justify-between gap-1">
          <div className="min-w-0 flex-1 pointer-events-none">
            <div className="flex items-center gap-1 min-w-0">
              <span
                className={`font-extrabold text-white truncate drop-shadow ${
                  isCompact ? 'text-[8.5px] leading-tight' : 'text-[10.5px] leading-tight'
                }`}
              >
                {tile.displayName}
              </span>
              {tile.isLocalSelf && (
                <span className="text-[7px] font-black px-1 rounded bg-cyan-500/80 text-black shrink-0">
                  YOU
                </span>
              )}
            </div>

            {!isCompact && (
              <div className="flex items-center gap-1 mt-0.5 flex-wrap">
                <LevelBadgeIcon level={tile.level} size="xs" />
                {tile.vipTier > 0 && (
                  <span className="px-1 py-[1px] rounded bg-purple-600/80 border border-purple-300/40 text-[7px] font-black text-white">
                    VIP {tile.vipTier}
                  </span>
                )}
                {isMain && tile.uniqueId && (
                  <span className="text-[8px] font-mono text-zinc-300/90 truncate max-w-[90px]">
                    ID:{tile.uniqueId}
                  </span>
                )}
              </div>
            )}

            {isCompact && (tile.vipTier > 0 || tile.level > 0) && (
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-[7px] font-black px-1 rounded bg-purple-900/85 text-purple-200 border border-purple-400/30">
                  Lv.{tile.level}
                </span>
                {tile.vipTier > 0 && (
                  <span className="text-[7px] font-black px-1 rounded bg-amber-500/80 text-black">
                    V{tile.vipTier}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Per-Box Gift Shortcut Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onTapGift();
            }}
            title={`Send Gift to ${tile.displayName}`}
            aria-label={`Send Gift to ${tile.displayName}`}
            className={`shrink-0 rounded-full bg-gradient-to-tr from-[#7928CA] via-[#EC4899] to-amber-400 text-white flex items-center justify-center shadow-md border border-white/25 hover:brightness-110 active:scale-90 transition-transform cursor-pointer ${
              isCompact ? 'w-5 h-5' : 'w-6 h-6'
            }`}
          >
            <Gift className={isCompact ? 'w-2.5 h-2.5' : 'w-3 h-3'} />
          </button>
        </div>
      </div>
    );
  }
);

/**
 * Dynamic 1-to-9 Participant Solo Live Guest Stage.
 * Strictly renders inside the upper 43% (`h-[43vh]`) area below the top header so comments
 * and Host/Guest bottom action bars have generous breathing room and are NEVER overlapped.
 *
 * Layouts:
 * - Layout A (1 Host + 1 Guest = 2): 50/50 side-by-side 1v1 split
 * - Layout B (1 Host + 2 Guests = 3): Prominent Main section + 2 stacked balanced Guest sections
 * - Layout C (1 Host + 3 Guests = 4): Clean 2x2 equal grid
 * - Layout D (1 Host + 4..8 Guests = 5..9): Prominent Main section + 8-slot (4x2) compact Guest Grid with empty slot placeholders
 */
export const SoloLiveGuestStage: React.FC<SoloLiveGuestStageProps> = ({
  hostUser,
  hostVideoStream,
  hostIsVideoOn,
  hostIsMicOn,
  hostIsMirrored,
  hostVideoFilterStyle,
  hostGiftCoinsReceived,
  guests,
  currentUserId,
  isCurrentUserHost,
  myLocalGuestStream,
  myLocalGuestFacing,
  remoteGuestStreamsByUserId,
  remoteGuestConnStates,
  trackTick,
  isRoomAudioMuted,
  onTapGiftParticipant,
  onTapParticipantProfile,
  onHostManageGuest,
  onHostRemoveSpotlight,
  onHostTapEmptySlot,
  onGuestAudioAutoplayBlocked,
}) => {
  const hostTile: ParticipantTileData = {
    id: hostUser.id,
    uniqueId: hostUser.uniqueId || hostUser.id,
    displayName: hostUser.displayName || 'Host',
    avatar: hostUser.avatar || DEFAULT_AVATAR_URL,
    level: Math.max(0, Number(hostUser.level ?? 1)),
    vipTier: Math.max(0, Number(hostUser.vipTier ?? 0)),
    isHost: true,
    isLocalSelf: isCurrentUserHost,
    isSpotlight: false,
    isSpotlightRequested: false,
    mediaStream: hostVideoStream,
    isVideoOn: hostIsVideoOn,
    isMicOn: hostIsMicOn,
    hostMicLocked: false,
    hostCameraLocked: false,
    giftCoinsReceived: hostGiftCoinsReceived,
    isMirrored: hostIsMirrored,
    videoFilterStyle: hostVideoFilterStyle,
  };

  const guestTiles: ParticipantTileData[] = guests.map((g) => {
    const isSelf = Boolean(currentUserId && g.userId === currentUserId);
    const stream = isSelf ? myLocalGuestStream : remoteGuestStreamsByUserId[g.userId] || null;
    return {
      id: g.userId,
      uniqueId: g.uniqueId || g.userId,
      displayName: g.displayName || 'Guest',
      avatar: g.avatar || DEFAULT_AVATAR_URL,
      level: Math.max(0, Number(g.level ?? 1)),
      vipTier: Math.max(0, Number(g.vipTier ?? 0)),
      isHost: false,
      isLocalSelf: isSelf,
      isSpotlight: g.spotlightStatus === 'active',
      isSpotlightRequested: g.spotlightStatus === 'requested',
      slotIndex: g.slotIndex,
      guestSeat: g,
      mediaStream: stream,
      isVideoOn: g.isVideoOn && !g.hostCameraLocked,
      isMicOn: g.isMicOn && !g.hostMicLocked,
      hostMicLocked: g.hostMicLocked,
      hostCameraLocked: g.hostCameraLocked,
      giftCoinsReceived: g.giftCoinsReceived,
      isMirrored: isSelf && myLocalGuestFacing === 'user',
      connectionState: isSelf ? 'connected' : remoteGuestConnStates[g.userId],
    };
  });

  const spotlightTile = guestTiles.find((t) => t.isSpotlight) || null;
  const mainTile: ParticipantTileData = spotlightTile || hostTile;
  const secondaryTiles: ParticipantTileData[] = spotlightTile
    ? [hostTile, ...guestTiles.filter((t) => t.id !== spotlightTile.id)]
    : guestTiles;

  const guestCount = guestTiles.length;

  const handleTileTap = (tile: ParticipantTileData) => {
    if (isCurrentUserHost && tile.guestSeat) {
      onHostManageGuest(tile.guestSeat);
      return;
    }
    onTapParticipantProfile({
      id: tile.id,
      displayName: tile.displayName,
      avatar: tile.avatar,
      uniqueId: tile.uniqueId,
      level: tile.level,
      vipTier: tile.vipTier,
      isHost: tile.isHost,
    });
  };

  const handleGiftTap = (tile: ParticipantTileData) => {
    onTapGiftParticipant({
      id: tile.id,
      displayName: tile.displayName,
      avatar: tile.avatar,
      uniqueId: tile.uniqueId,
      level: tile.level,
      vipTier: tile.vipTier,
      isHost: tile.isHost,
    });
  };

  // Layout D (4 to 8 Guests): Main stage + 8-slot (4x2) Guest Grid
  const guestBySlotIndex = new Map<number, ParticipantTileData>();
  if (guestCount >= 4) {
    if (spotlightTile) {
      // Place Host into the spotlighted guest's slot so Host stays visible in the 8-slot grid!
      guestTiles.forEach((gt) => {
        if (gt.id === spotlightTile.id && typeof gt.slotIndex === 'number') {
          guestBySlotIndex.set(gt.slotIndex, hostTile);
        } else if (typeof gt.slotIndex === 'number') {
          guestBySlotIndex.set(gt.slotIndex, gt);
        }
      });
    } else {
      guestTiles.forEach((gt) => {
        if (typeof gt.slotIndex === 'number') {
          guestBySlotIndex.set(gt.slotIndex, gt);
        }
      });
    }
  }

  return (
    <div className="w-full h-full px-1.5 pt-1 pb-1 flex flex-col gap-1.5 bg-[#090414]/90">
      {/* Persistent layout-independent remote Guest audio mixer (never unmounts when guestCount or Spotlight changes) */}
      {guestTiles
        .filter((t) => !t.isLocalSelf && Boolean(t.guestSeat?.publishStreamId))
        .map((t) => (
          <RemoteGuestAudioChannel
            key={t.id}
            publishStreamId={t.guestSeat!.publishStreamId}
            rtcEngine={
              t.guestSeat?.rtcEngine ||
              (t.guestSeat?.agoraChannelName || t.guestSeat?.sfuSessionId?.startsWith('agora:')
                ? 'agora'
                : undefined)
            }
            mediaStream={t.mediaStream}
            isMicOn={t.isMicOn}
            hostMicLocked={t.hostMicLocked}
            isRoomAudioMuted={isRoomAudioMuted}
            trackTick={trackTick}
            onGuestAudioAutoplayBlocked={onGuestAudioAutoplayBlocked}
          />
        ))}

      {/* LAYOUT A: 1 Host + 1 Guest (50/50 split) */}
      {guestCount === 1 && (
        <div className="grid grid-cols-2 gap-1.5 w-full h-full">
          <ParticipantVideoTile
            tile={mainTile}
            variant="split"
            trackTick={trackTick}
            isRoomAudioMuted={isRoomAudioMuted}
            isCurrentUserHost={isCurrentUserHost}
            onTapGift={() => handleGiftTap(mainTile)}
            onTapTile={() => handleTileTap(mainTile)}
            onHostRemoveSpotlight={
              mainTile.guestSeat ? () => onHostRemoveSpotlight(mainTile.guestSeat!) : undefined
            }
            onGuestAudioAutoplayBlocked={onGuestAudioAutoplayBlocked}
          />
          <ParticipantVideoTile
            tile={secondaryTiles[0]}
            variant="split"
            trackTick={trackTick}
            isRoomAudioMuted={isRoomAudioMuted}
            isCurrentUserHost={isCurrentUserHost}
            onTapGift={() => handleGiftTap(secondaryTiles[0])}
            onTapTile={() => handleTileTap(secondaryTiles[0])}
            onGuestAudioAutoplayBlocked={onGuestAudioAutoplayBlocked}
          />
        </div>
      )}

      {/* LAYOUT B: 1 Host + 2 Guests (Prominent Main + 2 balanced Guest tiles) */}
      {guestCount === 2 && (
        <div className="grid grid-cols-12 gap-1.5 w-full h-full">
          <div className="col-span-7 h-full min-h-0">
            <ParticipantVideoTile
              tile={mainTile}
              variant="main"
              trackTick={trackTick}
              isRoomAudioMuted={isRoomAudioMuted}
              isCurrentUserHost={isCurrentUserHost}
              onTapGift={() => handleGiftTap(mainTile)}
              onTapTile={() => handleTileTap(mainTile)}
              onHostRemoveSpotlight={
                mainTile.guestSeat ? () => onHostRemoveSpotlight(mainTile.guestSeat!) : undefined
              }
              onGuestAudioAutoplayBlocked={onGuestAudioAutoplayBlocked}
            />
          </div>
          <div className="col-span-5 h-full min-h-0 grid grid-rows-2 gap-1.5">
            {secondaryTiles.slice(0, 2).map((tile) => (
              <div key={tile.id} className="min-h-0 h-full">
                <ParticipantVideoTile
                  tile={tile}
                  variant="grid"
                  trackTick={trackTick}
                  isRoomAudioMuted={isRoomAudioMuted}
                  isCurrentUserHost={isCurrentUserHost}
                  onTapGift={() => handleGiftTap(tile)}
                  onTapTile={() => handleTileTap(tile)}
                  onGuestAudioAutoplayBlocked={onGuestAudioAutoplayBlocked}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* LAYOUT C: 1 Host + 3 Guests (Clean 2x2 Equal Grid) */}
      {guestCount === 3 && (
        <div className="grid grid-cols-2 grid-rows-2 gap-1.5 w-full h-full">
          {[mainTile, ...secondaryTiles.slice(0, 3)].map((tile) => (
            <div key={tile.id} className="min-h-0 h-full">
              <ParticipantVideoTile
                tile={tile}
                variant="grid"
                trackTick={trackTick}
                isRoomAudioMuted={isRoomAudioMuted}
                isCurrentUserHost={isCurrentUserHost}
                onTapGift={() => handleGiftTap(tile)}
                onTapTile={() => handleTileTap(tile)}
                onHostRemoveSpotlight={
                  tile.isSpotlight && tile.guestSeat
                    ? () => onHostRemoveSpotlight(tile.guestSeat!)
                    : undefined
                }
                onGuestAudioAutoplayBlocked={onGuestAudioAutoplayBlocked}
              />
            </div>
          ))}
        </div>
      )}

      {/* LAYOUT D: 1 Host + 4..8 Guests (Main Stage + 8-Slot 4x2 Guest Grid) */}
      {guestCount >= 4 && (
        <div className="flex flex-col gap-1.5 w-full h-full min-h-0">
          {/* Main Stage (Host or Spotlighted Guest) */}
          <div className="h-[48%] w-full min-h-0 shrink-0">
            <ParticipantVideoTile
              tile={mainTile}
              variant="main"
              trackTick={trackTick}
              isRoomAudioMuted={isRoomAudioMuted}
              isCurrentUserHost={isCurrentUserHost}
              onTapGift={() => handleGiftTap(mainTile)}
              onTapTile={() => handleTileTap(mainTile)}
              onHostRemoveSpotlight={
                mainTile.guestSeat ? () => onHostRemoveSpotlight(mainTile.guestSeat!) : undefined
              }
              onGuestAudioAutoplayBlocked={onGuestAudioAutoplayBlocked}
            />
          </div>

          {/* 8-Slot Compact Guest Grid (4 columns x 2 rows) */}
          <div className="flex-1 min-h-0 grid grid-cols-4 grid-rows-2 gap-1">
            {Array.from({ length: MAX_LIVE_GUEST_SLOTS }, (_, slotIdx) => {
              const occupiedTile = guestBySlotIndex.get(slotIdx);
              if (occupiedTile) {
                return (
                  <div key={`slot-${slotIdx}-${occupiedTile.id}`} className="min-h-0 h-full">
                    <ParticipantVideoTile
                      tile={occupiedTile}
                      variant="compact"
                      trackTick={trackTick}
                      isRoomAudioMuted={isRoomAudioMuted}
                      isCurrentUserHost={isCurrentUserHost}
                      onTapGift={() => handleGiftTap(occupiedTile)}
                      onTapTile={() => handleTileTap(occupiedTile)}
                      onGuestAudioAutoplayBlocked={onGuestAudioAutoplayBlocked}
                    />
                  </div>
                );
              }

              // Attractive Empty Slot Placeholder
              return (
                <button
                  key={`empty-slot-${slotIdx}`}
                  type="button"
                  disabled={!isCurrentUserHost}
                  onClick={() => isCurrentUserHost && onHostTapEmptySlot(slotIdx)}
                  className={`w-full h-full rounded-xl border border-dashed flex flex-col items-center justify-center gap-0.5 transition-all ${
                    isCurrentUserHost
                      ? 'border-purple-400/40 bg-[#1A0E34]/80 hover:bg-[#26144D] hover:border-pink-400/60 cursor-pointer active:scale-95'
                      : 'border-white/10 bg-[#120926]/65 cursor-default'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      isCurrentUserHost
                        ? 'bg-gradient-to-tr from-[#7928CA]/40 to-[#EC4899]/40 text-pink-300 border border-pink-400/30'
                        : 'bg-white/5 text-zinc-500'
                    }`}
                  >
                    {isCurrentUserHost ? (
                      <UserPlus className="w-3 h-3" />
                    ) : (
                      <Plus className="w-3 h-3" />
                    )}
                  </div>
                  <span className="text-[7.5px] font-bold text-zinc-400">
                    {isCurrentUserHost ? `Invite #${slotIdx + 1}` : `Slot ${slotIdx + 1}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
