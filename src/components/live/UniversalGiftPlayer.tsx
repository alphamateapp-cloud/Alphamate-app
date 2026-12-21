import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import * as SVGAModule from 'svgaplayerweb';
import {
  AdvancedGiftConfig,
  Gift,
  GiftDisplayMode,
  GiftEdgeBlendMode,
  GiftPlaybackPosition,
} from '../../types';
import { resolvePlayableGiftUrl } from '../../services/giftAnimationEngine';
import {
  cacheMediaUrlAfterPlayback,
  downloadMediaUrlToCache,
  getCachedGiftMediaUrlSync,
  resolveCachedGiftMediaUrl,
} from '../../services/giftMediaCache';
import { isFirestoreGiftAssetUrl, toFirestoreGiftAssetUrl } from '../../services/firestoreGiftMedia';
import { audioManager } from '../../services/audioManager';
import { DEFAULT_AVATAR_URL, safeImageSrc } from '../../utils/imageHd';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';
import {
  ChromaKeyVideoCanvas,
  detectGreenScreenFromVideo,
} from './ChromaKeyVideoCanvas';

export interface UniversalGiftEvent {
  id: string;
  gift: Gift;
  senderName: string;
  senderAvatar?: string;
  senderVipTier?: number;
  recipientName: string;
  comboCount: number;
  quantity: number;
  timestamp: number;
}

interface UniversalGiftPlayerProps {
  event: UniversalGiftEvent | null;
  /**
   * 'background' renders Layer 2 (z-[5]) BEHIND host & guest seats (used for overlay_background mode).
   * 'foreground' renders Layer 5 (z-[35]) ABOVE host & seats but BELOW comments (z-40) & controls (z-50).
   * 'both' renders in a single container (e.g., Admin Stage Simulator or Moments).
   */
  layer: 'background' | 'foreground' | 'both';
  /** Optional override for live previewing display mode or opacity in Admin Manager */
  overrideConfig?: Partial<AdvancedGiftConfig>;
  /** Hard-mute sound (e.g. silent Admin previews) */
  forceMuted?: boolean;
  /**
   * Voice-Safe Audio mode for Party Rooms & Live Streams:
   * Keeps <video muted={true}> (100% autoplay-proof & zero Android AudioFocus theft for Agora Voice)
   * while playing the gift's decoded audio track / SFX cleanly via Web Audio API!
   */
  voiceSafeAudio?: boolean;
  /** Respects room-level speaker mute (e.g., Party Room speaker off or Live Stream muted) */
  roomSpeakerMuted?: boolean;
  /** Concurrent playback lane (0, 1, 2) so 2-3 simultaneous gifts render & stack sender capsules cleanly */
  slotIndex?: number;
  /** If true, keeps playing continuously (Admin preview mode) */
  previewLoopOverride?: boolean;
  onComplete?: (eventId: string) => void;
  /** Reports real detected video/SVGA duration in ms so parent fail-safe timers never cut off long animations */
  onDurationDetected?: (eventId: string, durationMs: number) => void;
  /** Heartbeat emitted while buffering or advancing frames so parent fail-safe never cuts off active animations */
  onProgress?: (eventId: string, currentTimeMs: number, durationMs: number) => void;
  /** Emitted when runtime auto-detection discovers a green-screen background on an unflagged video */
  onChromaKeyDetected?: (hexColor: string) => void;
  /**
   * During active PK Battle or 1v1 Co-Host, confine the entire gift animation & capsule strictly
   * below the upper split-stage / MVP strip divider line down to the bottom of the screen,
   * full-width edge-to-edge, semi-transparent with TikTok-style soft feathered edges.
   */
  pkLowerViewport?: boolean;
  /** Exact measured pixel Y-coordinate where the lower-viewport gift stage begins (PK / 1v1 / Multi-Guest) */
  pkLowerTopPx?: number;
  /** Optional exact pixel Y-coordinate for the top sliding gift banner & SFX toggle (e.g. strictly below PK score bar) */
  bannerTopPx?: number;
  /** Render foreground gift layer IN FRONT OF live comments (z-[42]) while keeping controls above (z-[45]) */
  foregroundOverComments?: boolean;
}

const POSITION_CLASSES: Record<GiftPlaybackPosition, string> = {
  center: 'items-center justify-center',
  top: 'items-start justify-center',
  bottom: 'items-end justify-center',
  fullscreen: 'items-center justify-center',
};

/**
 * Multi-axis nested CSS alpha feathering masks.
 * Eliminates all 4 rectangular corners and hard top/bottom/side clip borders so uploaded
 * WebM/MP4/MOV videos melt organically into the live screen on every WebView & browser.
 */
const VERTICAL_FEATHER_MASK: React.CSSProperties = {
  WebkitMaskImage:
    'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.42) 6%, #000 18%, #000 82%, rgba(0,0,0,0.42) 94%, transparent 100%)',
  maskImage:
    'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.42) 6%, #000 18%, #000 82%, rgba(0,0,0,0.42) 94%, transparent 100%)',
};

const HORIZONTAL_FEATHER_MASK: React.CSSProperties = {
  WebkitMaskImage:
    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.52) 4%, #000 11%, #000 89%, rgba(0,0,0,0.52) 96%, transparent 100%)',
  maskImage:
    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.52) 4%, #000 11%, #000 89%, rgba(0,0,0,0.52) 96%, transparent 100%)',
};

const RADIAL_CORNER_FEATHER_MASK: React.CSSProperties = {
  WebkitMaskImage:
    'radial-gradient(ellipse 88% 84% at 50% 50%, #000 56%, rgba(0,0,0,0.84) 74%, rgba(0,0,0,0.34) 89%, transparent 100%)',
  maskImage:
    'radial-gradient(ellipse 88% 84% at 50% 50%, #000 56%, rgba(0,0,0,0.84) 74%, rgba(0,0,0,0.34) 89%, transparent 100%)',
};

/**
 * Vertical top/bottom feathered dissolve mask for PK / 1v1 / Multi-Guest lower gift viewport.
 * Keeps 100% full edge-to-edge width (zero empty left/right gaps) while softly feathering
 * the top edge (Cancel PK / MVP / Guest video divider) and bottom edge.
 */
const PK_TIKTOK_FEATHER_MASK: React.CSSProperties = {
  WebkitMaskImage:
    'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.48) 5%, #000 13%, #000 90%, rgba(0,0,0,0.58) 97%, transparent 100%)',
  maskImage:
    'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.48) 5%, #000 13%, #000 90%, rgba(0,0,0,0.58) 97%, transparent 100%)',
};

/**
 * Ambient non-blocking particle layer (Layer 3, z-[8]) for Mode 2 (Semi-Transparent) & Mode 3 (Overlay/Background).
 */
export const GiftParticlesLayer: React.FC<{ active: boolean; accentColor?: string }> = ({
  active,
  accentColor = '#F59E0B',
}) => {
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 19) % 88)}%`,
        top: `${12 + ((i * 23) % 72)}%`,
        size: 4 + (i % 4) * 2.5,
        delay: `${(i % 6) * 0.28}s`,
        duration: `${2.2 + (i % 4) * 0.65}s`,
        color: i % 3 === 0 ? accentColor : i % 3 === 1 ? '#EC4899' : '#38BDF8',
      })),
    [accentColor]
  );

  if (!active) return null;

  return (
    <div
      className="absolute inset-0 z-[8] pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full animate-pulse"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 2.5}px ${p.color}`,
            opacity: 0.72,
            animationDelay: p.delay,
            animationDuration: p.duration,
            transform: 'translateZ(0)',
          }}
        />
      ))}
    </div>
  );
};

/**
 * Native Transparent SVGA Canvas Renderer (100% transparent background, zero box).
 */
const SvgaGiftCanvas: React.FC<{
  url: string;
  shouldLoop: boolean;
  contentMode: 'AspectFill' | 'AspectFit';
  onReady: (durationMs?: number) => void;
  onFinished: () => void;
  onError: () => void;
}> = ({ url, shouldLoop, contentMode, onReady, onFinished, onError }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const onReadyRef = useRef(onReady);
  const onFinishedRef = useRef(onFinished);
  const onErrorRef = useRef(onError);
  onReadyRef.current = onReady;
  onFinishedRef.current = onFinished;
  onErrorRef.current = onError;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !url) return;

    let cancelled = false;
    let player: SVGAModule.Player | null = null;

    try {
      const svgaRuntime =
        ((SVGAModule as unknown as { default?: typeof SVGAModule }).default ||
          SVGAModule) as typeof SVGAModule;

      player = new svgaRuntime.Player(container);
      player.loops = shouldLoop ? 0 : 1;
      player.clearsAfterStop = true;
      player.setContentMode(contentMode);
      player.onFinished(() => {
        if (!cancelled && !shouldLoop) {
          onFinishedRef.current();
        }
      });

      const parser = new svgaRuntime.Parser();
      parser.load(
        url,
        (videoItem) => {
          if (cancelled || !player) return;
          try {
            player.setVideoItem(videoItem);
            player.startAnimation();
            const fps = Number(videoItem?.FPS || 30);
            const frames = Number(videoItem?.frames || 0);
            const durationMs =
              fps > 0 && frames > 0 ? Math.round((frames / fps) * 1000) : undefined;
            onReadyRef.current(durationMs);
          } catch {
            onErrorRef.current();
          }
        },
        () => {
          if (!cancelled) {
            onErrorRef.current();
          }
        }
      );
    } catch {
      onErrorRef.current();
    }

    return () => {
      cancelled = true;
      if (player) {
        try {
          player.stopAnimation(true);
          player.clear();
        } catch {
          // ignore cleanup error
        }
      }
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [url, shouldLoop, contentMode]);

  return (
    <div
      ref={containerRef}
      className={`w-full h-full select-none pointer-events-none ${
        contentMode === 'AspectFill' ? '[&_canvas]:!w-full [&_canvas]:!h-full [&_canvas]:object-cover' : ''
      }`}
      style={{ backgroundColor: 'transparent', transform: 'translateZ(0)' }}
    />
  );
};

export const UniversalGiftPlayer: React.FC<UniversalGiftPlayerProps> = ({
  event,
  layer,
  overrideConfig,
  forceMuted = false,
  voiceSafeAudio = false,
  roomSpeakerMuted = false,
  slotIndex = 0,
  previewLoopOverride = false,
  onComplete,
  onDurationDetected,
  onProgress,
  onChromaKeyDetected,
  pkLowerViewport = false,
  pkLowerTopPx,
  bannerTopPx,
  foregroundOverComments = false,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const completedIdRef = useRef<string | null>(null);
  const endTimerRef = useRef<number | undefined>(undefined);
  const exitTimerRef = useRef<number | undefined>(undefined);
  const playRetryTimerRef = useRef<number | undefined>(undefined);
  const silentAudioCheckTimerRef = useRef<number | undefined>(undefined);
  const gestureUnmuteCleanupRef = useRef<(() => void) | null>(null);
  const lastHeartbeatEmitAtRef = useRef<number>(0);
  const stopMediaAudioRef = useRef<(() => void) | null>(null);
  const audioTriggeredEventIdRef = useRef<string | null>(null);
  const chromaProbeDoneEventRef = useRef<string | null>(null);

  // Store latest callbacks in refs so parent re-renders NEVER reset or interrupt running video animations.
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const onDurationDetectedRef = useRef(onDurationDetected);
  onDurationDetectedRef.current = onDurationDetected;
  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;
  const onChromaKeyDetectedRef = useRef(onChromaKeyDetected);
  onChromaKeyDetectedRef.current = onChromaKeyDetected;

  const [phase, setPhase] = useState<'enter' | 'visible' | 'exit'>('enter');
  const [isMediaReady, setIsMediaReady] = useState(false);
  const [videoDecodeFailed, setVideoDecodeFailed] = useState(false);
  const [videoAspect, setVideoAspect] = useState<'portrait' | 'landscape' | null>(null);
  const [isSfxMuted, setIsSfxMuted] = useState(() => audioManager.getIsMuted());
  const [autoDetectedChromaHex, setAutoDetectedChromaHex] = useState<string | null>(null);
  const [chromaKeyTainted, setChromaKeyTainted] = useState(false);
  const [disableVideoCors, setDisableVideoCors] = useState(false);

  useEffect(() => {
    return audioManager.subscribeMute(setIsSfxMuted);
  }, []);

  const baseConfig = event?.gift.advancedConfig;
  const config: AdvancedGiftConfig | null = useMemo(() => {
    if (!baseConfig) return null;
    return overrideConfig ? { ...baseConfig, ...overrideConfig } : baseConfig;
  }, [baseConfig, overrideConfig]);

  const displayMode: GiftDisplayMode = config?.displayMode || 'semi_transparent';
  const isOverlayBackgroundMode = !pkLowerViewport && displayMode === 'overlay_background';

  // Determine whether this layer should render the main visual animation
  const shouldRenderAnimationOnThisLayer = useMemo(() => {
    if (!event || !config) return false;
    if (layer === 'both') return true;
    if (layer === 'background') return isOverlayBackgroundMode;
    return !isOverlayBackgroundMode;
  }, [event?.id, config?.id, layer, isOverlayBackgroundMode]);

  // Render the compact non-blocking gift notification capsule ONLY on the foreground (or 'both') layer
  const shouldRenderSenderCapsule = Boolean(
    event && config && (layer === 'foreground' || layer === 'both')
  );

  // Only the layer responsible for the animation lifecycle fires onComplete (prevents double-completion)
  const ownsCompletionLifecycle = shouldRenderAnimationOnThisLayer;

  const resolvedMedia = useMemo(() => {
    if (!config) return null;
    return resolvePlayableGiftUrl(config);
  }, [
    config?.optimizedFileUrl,
    config?.conversionStatus,
    config?.animationUrl,
    config?.originalFileUrl,
    config?.animationAssetId,
    config?.format,
  ]);

  const effectiveFormat = resolvedMedia?.effectiveFormat || config?.format || 'webm';
  const remoteMediaUrl = resolvedMedia?.url || '';
  const isVideoFormat =
    effectiveFormat === 'webm' || effectiveFormat === 'mov' || effectiveFormat === 'mp4';
  const isSvgaFormat = effectiveFormat === 'svga';

  const lastProgressAtRef = useRef<number>(Date.now());
  const startedPlayingAtRef = useRef<number>(0);
  const mountedAtRef = useRef<number>(Date.now());
  const lastVideoTimeRef = useRef<number>(0);
  const stallRecoveryAttemptsRef = useRef<number>(0);
  const stallPollIntervalRef = useRef<number | undefined>(undefined);
  const triedProxyDownloadFallbackRef = useRef<boolean>(false);

  const isLocalBundledAsset = /^\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\//i.test(
    remoteMediaUrl.trim()
  );
  const isVirtualFirestoreAsset = isFirestoreGiftAssetUrl(remoteMediaUrl);
  const isDataUriAsset = remoteMediaUrl.trim().startsWith('data:');

  // Instant Cross-Platform Playback Pipeline (Android APK + Web):
  // 1. Native Android/iOS Capacitor bundled `/assets/...` -> stream directly from APK storage (0ms, zero RAM bloat).
  // 2. Synchronous memory Blob URL -> instant (<5ms) for cached built-in AND Admin gifts.
  // 3. Firestore `gift_media_assets` chunked assets & data URIs -> materialize into IndexedDB local Blob URL
  //    (emitting heartbeats so parent/local fail-safes never interrupt first-time chunk assembly).
  // 4. Standard HTTPS remote assets -> 250ms IndexedDB lookup first (ALL formats: WebM/MP4/SVGA/GIF/SVG),
  //    falling back to immediate streaming and post-playback caching.
  const [resolvedPlayableUrl, setResolvedPlayableUrl] = useState<string>(() => {
    if (!remoteMediaUrl) return '';
    if (Capacitor.isNativePlatform() && isLocalBundledAsset) return remoteMediaUrl;
    const syncBlob = getCachedGiftMediaUrlSync(remoteMediaUrl);
    if (syncBlob) return syncBlob;
    if (isVirtualFirestoreAsset) return '';
    return remoteMediaUrl;
  });

  useEffect(() => {
    triedProxyDownloadFallbackRef.current = false;
    chromaProbeDoneEventRef.current = null;
    setAutoDetectedChromaHex(null);
    setChromaKeyTainted(false);
    setDisableVideoCors(false);
    if (!event?.id || !remoteMediaUrl) {
      setResolvedPlayableUrl('');
      return;
    }
    if (Capacitor.isNativePlatform() && isLocalBundledAsset) {
      setResolvedPlayableUrl(remoteMediaUrl);
      return;
    }
    const cachedSync = getCachedGiftMediaUrlSync(remoteMediaUrl);
    if (cachedSync) {
      setResolvedPlayableUrl(cachedSync);
      return;
    }

    let cancelled = false;
    const targetGiftId = event.gift.id || config?.id || 'gift';
    lastProgressAtRef.current = Date.now();
    onProgressRef.current?.(event.id, 0, Math.max(10_000, config?.durationMs || 10_000));

    if (isVirtualFirestoreAsset || isDataUriAsset) {
      // Virtual Firestore chunked assets MUST resolve to a local Blob URL before mounting <video>/<SvgaGiftCanvas>/<img>
      setResolvedPlayableUrl('');
      const heartbeatInterval = window.setInterval(() => {
        if (!cancelled) {
          mountedAtRef.current = Date.now();
          lastProgressAtRef.current = Date.now();
          onProgressRef.current?.(event.id, 0, Math.max(12_000, config?.durationMs || 12_000));
        }
      }, 1500);

      (async () => {
        try {
          let blobUrl = await downloadMediaUrlToCache(remoteMediaUrl, targetGiftId);
          if (!blobUrl && !cancelled) {
            // One clean automatic retry for large Firestore chunked gifts before ever falling back to sticker
            await new Promise((r) => window.setTimeout(r, 450));
            if (!cancelled) {
              blobUrl = await downloadMediaUrlToCache(remoteMediaUrl, targetGiftId);
            }
          }
          if (cancelled) return;
          if (blobUrl) {
            mountedAtRef.current = Date.now();
            lastProgressAtRef.current = Date.now();
            setResolvedPlayableUrl(blobUrl);
          } else {
            // Chunked asset unavailable -> show animated artwork showcase cleanly instead of hanging
            setVideoDecodeFailed(true);
            setIsMediaReady(true);
          }
        } catch {
          if (!cancelled) {
            setVideoDecodeFailed(true);
            setIsMediaReady(true);
          }
        } finally {
          window.clearInterval(heartbeatInterval);
        }
      })();

      return () => {
        cancelled = true;
        window.clearInterval(heartbeatInterval);
      };
    }

    (async () => {
      try {
        // Do NOT fire a competing duplicate fetch while <video> buffers a large remote file;
        // once playback begins in onPlaying, we cache it quietly to device storage.
        const idbRace = Promise.race([
          resolveCachedGiftMediaUrl(remoteMediaUrl, {
            giftId: targetGiftId,
            autoCache: false,
            awaitVirtualAsset: false,
          }),
          new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 60)),
        ]);
        const idbResult = await idbRace;
        if (cancelled) return;
        if (idbResult && idbResult.fromCache && idbResult.playableUrl) {
          setResolvedPlayableUrl(idbResult.playableUrl);
          return;
        }
        setResolvedPlayableUrl(remoteMediaUrl);
      } catch {
        if (!cancelled) {
          setResolvedPlayableUrl(remoteMediaUrl);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [
    event?.id,
    remoteMediaUrl,
    isVideoFormat,
    isLocalBundledAsset,
    isVirtualFirestoreAsset,
    isDataUriAsset,
  ]);

  const mediaUrl = resolvedPlayableUrl;

  // Resolve sender capsule & fallback thumbnail when stored in Firestore `gift_media_assets`
  const rawNotificationThumb =
    config?.thumbnailUrl ||
    config?.previewImageUrl ||
    event?.gift.thumbnailUrl ||
    (config?.thumbnailAssetId ? toFirestoreGiftAssetUrl(config.thumbnailAssetId) : '');
  const [resolvedNotificationThumb, setResolvedNotificationThumb] = useState<string>(() => {
    if (!rawNotificationThumb) return '';
    const cached = getCachedGiftMediaUrlSync(rawNotificationThumb);
    if (cached) return cached;
    return isFirestoreGiftAssetUrl(rawNotificationThumb) ? '' : rawNotificationThumb;
  });

  useEffect(() => {
    if (!rawNotificationThumb) {
      setResolvedNotificationThumb('');
      return;
    }
    const cached = getCachedGiftMediaUrlSync(rawNotificationThumb);
    if (cached) {
      setResolvedNotificationThumb(cached);
      return;
    }
    if (!isFirestoreGiftAssetUrl(rawNotificationThumb)) {
      setResolvedNotificationThumb(rawNotificationThumb);
      return;
    }
    let cancelled = false;
    void downloadMediaUrlToCache(
      rawNotificationThumb,
      `${event?.gift.id || config?.id || 'gift'}_thumb`
    ).then((blobUrl) => {
      if (!cancelled && blobUrl) {
        setResolvedNotificationThumb(blobUrl);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [rawNotificationThumb, event?.gift.id, config?.id]);

  const isNativeTransparentAsset =
    isSvgaFormat ||
    effectiveFormat === 'svg' ||
    effectiveFormat === 'png' ||
    (config?.transparencyStatus === 'alpha_verified' && config?.chromaKeyEnabled !== true);

  // Real-time Green-Screen / Chroma-Key transparency:
  // Active when explicitly enabled OR when auto-detected on an unflagged green-screen video
  // (respects explicit `chromaKeyEnabled === false` so admins can always disable keying).
  const isChromaKeyWanted =
    isVideoFormat &&
    !chromaKeyTainted &&
    (config?.chromaKeyEnabled === true ||
      (config?.chromaKeyEnabled !== false && Boolean(autoDetectedChromaHex)));

  const shouldProbeGreenScreen =
    isVideoFormat &&
    !chromaKeyTainted &&
    config?.chromaKeyEnabled !== false &&
    (config?.chromaKeyAutoDetect === true ||
      (config?.chromaKeyEnabled === undefined && !isNativeTransparentAsset));

  const effectiveChromaKeyColor =
    config?.chromaKeyColor || autoDetectedChromaHex || '#14ed13';
  const effectiveChromaKeySimilarity = config?.chromaKeySimilarity ?? 0.3;
  const effectiveChromaKeySmoothness = config?.chromaKeySmoothness ?? 0.1;
  const effectiveChromaKeySpill = config?.chromaKeySpill ?? 0.78;

  const analysisDurationMs =
    config?.analysis?.durationSec && Number.isFinite(config.analysis.durationSec)
      ? Math.round(config.analysis.durationSec * 1000)
      : 0;
  const configuredDurationMs = Math.max(
    1500,
    Math.min(180_000, Math.max(config?.durationMs || 10_000, analysisDurationMs))
  );
  const rawOpacityVal = Number(config?.opacity);
  const opacityFraction = Number.isFinite(rawOpacityVal)
    ? Math.min(1, Math.max(0, rawOpacityVal / 100))
    : displayMode === 'transparent' || isNativeTransparentAsset || isChromaKeyWanted
    ? 1
    : 0.9;
  const rawVolumeVal = Number(config?.volume);
  const configuredVolumeFraction = Number.isFinite(rawVolumeVal)
    ? Math.min(1, Math.max(0, rawVolumeVal / 100))
    : 1;
  const effectiveVideoVolume = Math.min(
    1,
    Math.max(0, configuredVolumeFraction * (voiceSafeAudio ? 0.92 : 1.0))
  );
  const effectiveSfxVolume = Math.min(
    1,
    Math.max(0, configuredVolumeFraction * (voiceSafeAudio ? 0.92 : 1.0))
  );
  const isZeroVolume = configuredVolumeFraction <= 0.001;
  const scale = Math.min(1.5, Math.max(0.4, config?.scale ?? 1));
  const position: GiftPlaybackPosition = config?.position || 'fullscreen';
  const playbackSpeed = Math.min(2, Math.max(0.5, config?.playbackSpeed ?? 1));
  // In live/party rooms, video gifts ALWAYS play cleanly once from 0:00 to natural onEnded
  // so stale `loop: true` + `durationMs: 5000` can NEVER chop an 8s/10s/12s+ video halfway.
  const shouldLoop = previewLoopOverride || (!isVideoFormat && Boolean(config?.loop));

  // Seamless Edge Feathering: auto-ON for opaque videos (removes 4 sharp corners & top/bottom/side edges),
  // auto-OFF for natively transparent SVGA/SVG/VP9-Alpha AND green-screen chroma-keyed cutouts.
  const shouldFeatherEdges = isChromaKeyWanted
    ? false
    : config?.edgeFeather !== undefined
    ? config.edgeFeather
    : isVideoFormat && !isNativeTransparentAsset;

  const blendMode: GiftEdgeBlendMode =
    config?.blendMode === 'screen' || config?.blendMode === 'lighten'
      ? config.blendMode
      : 'normal';

  const emitProgressHeartbeat = (eventId: string, currentTimeMs: number, durationMs: number, force = false) => {
    const now = Date.now();
    if (!force && now - lastHeartbeatEmitAtRef.current < 900) return;
    lastHeartbeatEmitAtRef.current = now;
    onProgressRef.current?.(eventId, currentTimeMs, durationMs);
  };

  const stopActiveGiftAudio = () => {
    if (silentAudioCheckTimerRef.current !== undefined) {
      window.clearTimeout(silentAudioCheckTimerRef.current);
      silentAudioCheckTimerRef.current = undefined;
    }
    if (gestureUnmuteCleanupRef.current) {
      try {
        gestureUnmuteCleanupRef.current();
      } catch {
        // ignore
      }
      gestureUnmuteCleanupRef.current = null;
    }
    if (stopMediaAudioRef.current) {
      try {
        stopMediaAudioRef.current();
      } catch {
        // ignore stop errors
      }
      stopMediaAudioRef.current = null;
    }
  };

  /**
   * Attaches a one-shot gesture listener if a strict browser blocked unmuted <video> autoplay,
   * so the user's very first tap immediately restores the video's real native soundtrack.
   */
  const armGestureUnmuteForVideo = (eventId: string) => {
    if (typeof window === 'undefined') return;
    if (gestureUnmuteCleanupRef.current) {
      gestureUnmuteCleanupRef.current();
      gestureUnmuteCleanupRef.current = null;
    }

    const handleFirstTap = () => {
      cleanup();
      void audioManager.unlock();
      if (
        completedIdRef.current === eventId ||
        forceMuted ||
        roomSpeakerMuted ||
        audioManager.getIsMuted() ||
        config?.enableSound === false
      ) {
        return;
      }
      const vid = videoRef.current;
      if (vid && !vid.ended) {
        stopActiveGiftAudio();
        vid.muted = isZeroVolume;
        vid.volume = effectiveVideoVolume;
        void vid.play().catch(() => {});
      }
    };

    const cleanup = () => {
      window.removeEventListener('pointerdown', handleFirstTap, true);
      window.removeEventListener('touchstart', handleFirstTap, true);
      window.removeEventListener('click', handleFirstTap, true);
      gestureUnmuteCleanupRef.current = null;
    };

    gestureUnmuteCleanupRef.current = cleanup;
    window.addEventListener('pointerdown', handleFirstTap, { capture: true, passive: true });
    window.addEventListener('touchstart', handleFirstTap, { capture: true, passive: true });
    window.addEventListener('click', handleFirstTap, { capture: true, passive: true });
  };

  /**
   * Unified Gift Audio Fallback / SFX Trigger:
   * - Fires ONCE per gift event on the owning layer only (never doubled across bg + fg layers).
   * - Respects configured 0%-100% animation volume & mute states.
   */
  const triggerGiftAudioForEvent = (tryDecodeVideoTrack: boolean) => {
    if (
      !event ||
      !config ||
      !ownsCompletionLifecycle ||
      forceMuted ||
      roomSpeakerMuted ||
      isZeroVolume ||
      config.enableSound === false ||
      audioManager.getIsMuted() ||
      completedIdRef.current === event.id
    ) {
      return;
    }

    const targetEventId = event.id;
    if (audioTriggeredEventIdRef.current === targetEventId) return;
    audioTriggeredEventIdRef.current = targetEventId;

    const targetGift = event.gift;
    const targetCombo = event.comboCount;
    const sfxVol = effectiveSfxVolume;

    if (isVideoFormat && tryDecodeVideoTrack && mediaUrl && config.analysis?.hasAudio !== false) {
      const targetUrl = mediaUrl;
      const stableCacheKey = remoteMediaUrl || mediaUrl;
      void audioManager
        .playMediaAudioTrack(targetUrl, {
          cacheKey: stableCacheKey,
          volume: effectiveVideoVolume,
          playbackRate: playbackSpeed,
          getOffsetSec: () => {
            const v = videoRef.current;
            return v && Number.isFinite(v.currentTime) ? v.currentTime : 0;
          },
        })
        .then((res) => {
          if (
            completedIdRef.current === targetEventId ||
            audioTriggeredEventIdRef.current !== targetEventId ||
            audioManager.getIsMuted() ||
            roomSpeakerMuted ||
            forceMuted
          ) {
            res.stop();
            return;
          }

          if (res.played) {
            stopMediaAudioRef.current?.();
            stopMediaAudioRef.current = res.stop;
            return;
          }

          if (res.reason !== 'muted') {
            void audioManager.playGiftSfx(targetGift, {
              comboCount: targetCombo,
              volume: sfxVol,
            });
          }
        })
        .catch(() => {
          if (
            completedIdRef.current !== targetEventId &&
            audioTriggeredEventIdRef.current === targetEventId &&
            !audioManager.getIsMuted() &&
            !roomSpeakerMuted &&
            !forceMuted
          ) {
            void audioManager.playGiftSfx(targetGift, {
              comboCount: targetCombo,
              volume: sfxVol,
            });
          }
        });
      return;
    }

    // If Admin configured a custom sound asset (cached in IndexedDB or HTTPS), play it first
    const rawSoundUrl =
      targetGift.soundUrl ||
      config.soundUrl ||
      (config.soundAssetId ? toFirestoreGiftAssetUrl(config.soundAssetId) : '');
    if (rawSoundUrl) {
      const cachedSoundUrl = getCachedGiftMediaUrlSync(rawSoundUrl);
      const playableSoundUrl =
        cachedSoundUrl || (!isFirestoreGiftAssetUrl(rawSoundUrl) ? rawSoundUrl : '');
      if (playableSoundUrl) {
        void audioManager
          .playMediaAudioTrack(playableSoundUrl, {
            cacheKey: rawSoundUrl,
            volume: sfxVol,
            playbackRate: 1,
          })
          .then((res) => {
            if (
              completedIdRef.current === targetEventId ||
              audioTriggeredEventIdRef.current !== targetEventId ||
              audioManager.getIsMuted() ||
              roomSpeakerMuted ||
              forceMuted
            ) {
              res.stop();
              return;
            }
            if (res.played) {
              stopMediaAudioRef.current?.();
              stopMediaAudioRef.current = res.stop;
            } else if (res.reason !== 'muted') {
              void audioManager.playGiftSfx(targetGift, {
                comboCount: targetCombo,
                volume: sfxVol,
              });
            }
          })
          .catch(() => {
            void audioManager.playGiftSfx(targetGift, {
              comboCount: targetCombo,
              volume: sfxVol,
            });
          });
        return;
      }
    }

    // SVGA / GIF / SVG or silent video gifts -> play mapped celebration SFX via Web Audio API
    void audioManager.playGiftSfx(targetGift, {
      comboCount: targetCombo,
      volume: sfxVol,
    });
  };

  const finishPlayback = (eventId: string, withFade = true) => {
    if (completedIdRef.current === eventId) return;
    completedIdRef.current = eventId;
    stopActiveGiftAudio();

    if (stallPollIntervalRef.current !== undefined) {
      window.clearInterval(stallPollIntervalRef.current);
      stallPollIntervalRef.current = undefined;
    }
    if (playRetryTimerRef.current !== undefined) {
      window.clearTimeout(playRetryTimerRef.current);
      playRetryTimerRef.current = undefined;
    }
    if (exitTimerRef.current !== undefined) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = undefined;
    }
    if (endTimerRef.current !== undefined) {
      window.clearTimeout(endTimerRef.current);
      endTimerRef.current = undefined;
    }

    // Cache this remote asset into IndexedDB if we had to fall back to direct streaming
    if (remoteMediaUrl && mediaUrl && !mediaUrl.startsWith('blob:')) {
      cacheMediaUrlAfterPlayback(remoteMediaUrl, event?.gift.id || config?.id || 'gift');
    }

    if (withFade) {
      setPhase('exit');
      endTimerRef.current = window.setTimeout(() => {
        onCompleteRef.current?.(eventId);
      }, 280);
    } else {
      onCompleteRef.current?.(eventId);
    }
  };

  /**
   * High-precision 1s video completion & anti-freeze monitor:
   * - Detects final-frame completion even when Android WebView skips `onEnded`.
   * - Nudges stalled decoders after 2.5s of zero frame advancement.
   * - Cleanly auto-dismisses after 7.5s of hard freeze OR exact duration + 3.5s ceiling
   *   so NO gift animation can ever stay stuck on screen or block the next queued gift.
   */
  const startVideoPlaybackMonitor = (eventId: string) => {
    if (previewLoopOverride || !ownsCompletionLifecycle || shouldLoop) return;
    if (stallPollIntervalRef.current !== undefined) {
      window.clearInterval(stallPollIntervalRef.current);
      stallPollIntervalRef.current = undefined;
    }

    stallPollIntervalRef.current = window.setInterval(() => {
      if (completedIdRef.current === eventId) {
        if (stallPollIntervalRef.current !== undefined) {
          window.clearInterval(stallPollIntervalRef.current);
          stallPollIntervalRef.current = undefined;
        }
        return;
      }

      const now = Date.now();
      const vid = videoRef.current;

      // Still pre-buffering local blob before <video> mounts (generous 22s window for large multi-MB gifts)
      if (!vid) {
        if (now - mountedAtRef.current >= 22_000) {
          finishPlayback(eventId, false);
        }
        return;
      }

      const hasRealDuration = Number.isFinite(vid.duration) && vid.duration > 0.3;
      const expectedMs = hasRealDuration
        ? Math.ceil((vid.duration * 1000) / playbackSpeed)
        : configuredDurationMs;

      // 1. Finished naturally or reached final frame (fixes Android WebView missed onEnded)
      if (
        vid.ended ||
        (hasRealDuration && startedPlayingAtRef.current > 0 && vid.currentTime >= vid.duration - 0.12)
      ) {
        finishPlayback(eventId, true);
        return;
      }

      // 2. Hard wall-clock duration ceiling once playback started (exact duration + 3.5s)
      if (startedPlayingAtRef.current > 0 && now - startedPlayingAtRef.current >= expectedMs + 3500) {
        finishPlayback(eventId, true);
        return;
      }

      // 3. Never started playing after 18s -> dismiss cleanly so queue never stalls
      if (startedPlayingAtRef.current === 0 && now - mountedAtRef.current >= 18_000) {
        finishPlayback(eventId, false);
        return;
      }

      // 4. Mid-playback freeze detection (based ONLY on real video.currentTime advancement)
      const silentMs = now - lastProgressAtRef.current;
      if (startedPlayingAtRef.current > 0 && silentMs >= 2500 && stallRecoveryAttemptsRef.current < 3) {
        stallRecoveryAttemptsRef.current += 1;
        try {
          if (vid.paused && !vid.ended) {
            void vid.play().catch(() => {
              vid.muted = true;
              void vid.play().catch(() => {});
            });
          } else if (hasRealDuration && vid.readyState >= 2 && vid.currentTime < vid.duration - 0.25) {
            vid.currentTime = Math.min(vid.duration - 0.05, vid.currentTime + 0.05);
            void vid.play().catch(() => {});
          }
        } catch {
          // ignore seek errors
        }
        return;
      }

      // 5. Hard decoder/network freeze for 7.5s+ -> cleanly finish & advance queue
      if (startedPlayingAtRef.current > 0 && silentMs >= 7500) {
        finishPlayback(eventId, true);
      }
    }, 1000);
  };

  // Lifecycle: direct animation playback -> full duration completion -> clean auto-dismiss & resource release
  useEffect(() => {
    if (!event || !config) return;

    const currentEventId = event.id;
    const now = Date.now();
    completedIdRef.current = null;
    audioTriggeredEventIdRef.current = null;
    stopActiveGiftAudio();
    mountedAtRef.current = now;
    startedPlayingAtRef.current = 0;
    lastProgressAtRef.current = now;
    lastVideoTimeRef.current = 0;
    stallRecoveryAttemptsRef.current = 0;
    setVideoDecodeFailed(false);
    setIsMediaReady(!isVideoFormat && !isSvgaFormat);
    setVideoAspect(
      config.analysis?.width && config.analysis?.height
        ? config.analysis.width > config.analysis.height
          ? 'landscape'
          : 'portrait'
        : null
    );
    setPhase('enter');

    const enterTimer = window.setTimeout(() => setPhase('visible'), 25);

    // Non-video, non-SVGA advanced gifts (GIF / SVG) play their celebration SFX immediately
    if (!isVideoFormat && !isSvgaFormat && ownsCompletionLifecycle) {
      triggerGiftAudioForEvent(false);
    }

    if (!previewLoopOverride && ownsCompletionLifecycle) {
      if (isVideoFormat && !shouldLoop) {
        startVideoPlaybackMonitor(currentEventId);
      } else if (isSvgaFormat && !shouldLoop) {
        const stallSafetyMs = Math.min(
          60_000,
          Math.round(configuredDurationMs / playbackSpeed) + 6_000
        );
        endTimerRef.current = window.setTimeout(() => {
          finishPlayback(currentEventId, true);
        }, stallSafetyMs);
      } else {
        // Non-video (SVG/GIF) or explicitly looping animations run for their full configured duration
        const effectiveMs = Math.round(configuredDurationMs / playbackSpeed);
        const fadeOutLeadMs = Math.min(360, Math.round(effectiveMs * 0.12));
        exitTimerRef.current = window.setTimeout(() => {
          setPhase('exit');
        }, Math.max(400, effectiveMs - fadeOutLeadMs));

        endTimerRef.current = window.setTimeout(() => {
          finishPlayback(currentEventId, false);
        }, effectiveMs);
      }
    }

    return () => {
      stopActiveGiftAudio();
      audioTriggeredEventIdRef.current = null;
      window.clearTimeout(enterTimer);
      if (stallPollIntervalRef.current !== undefined) {
        window.clearInterval(stallPollIntervalRef.current);
        stallPollIntervalRef.current = undefined;
      }
      if (playRetryTimerRef.current !== undefined) {
        window.clearTimeout(playRetryTimerRef.current);
        playRetryTimerRef.current = undefined;
      }
      if (exitTimerRef.current !== undefined) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = undefined;
      }
      if (endTimerRef.current !== undefined) {
        window.clearTimeout(endTimerRef.current);
        endTimerRef.current = undefined;
      }

      // Guaranteed video decoder & memory release on completion/unmount
      const v = videoRef.current;
      if (v) {
        try {
          v.pause();
          if (v.srcObject !== null) {
            v.srcObject = null;
          }
          v.removeAttribute('src');
          v.load();
        } catch {
          // ignore cleanup error
        }
      }
    };
  }, [
    event?.id,
    isVideoFormat,
    isSvgaFormat,
    shouldLoop,
    previewLoopOverride,
    ownsCompletionLifecycle,
  ]);

  // React immediately when user toggles SFX Mute, Room Speaker Mute, or Super Admin Volume slider mid-gift
  useEffect(() => {
    const effectivelyMuted =
      forceMuted || roomSpeakerMuted || isSfxMuted || isZeroVolume || config?.enableSound === false;
    if (effectivelyMuted) {
      stopActiveGiftAudio();
      audioTriggeredEventIdRef.current = null;
      if (videoRef.current) {
        videoRef.current.muted = true;
        videoRef.current.volume = 0;
      }
      return;
    }

    // Update live video volume immediately when Super Admin or runtime config changes volume (0..100%)
    if (videoRef.current) {
      videoRef.current.volume = effectiveVideoVolume;
    }

    // User unmuted mid-animation -> restore native video audio or trigger SFX immediately!
    if (
      event?.id &&
      ownsCompletionLifecycle &&
      completedIdRef.current !== event.id
    ) {
      if (isVideoFormat) {
        const isKnownSilentVideo = config?.analysis?.hasAudio === false;
        if (isKnownSilentVideo) {
          if (audioTriggeredEventIdRef.current !== event.id) {
            triggerGiftAudioForEvent(false);
          }
        } else if (videoRef.current) {
          stopActiveGiftAudio();
          videoRef.current.muted = false;
          videoRef.current.volume = effectiveVideoVolume;
          if (videoRef.current.paused && !videoRef.current.ended) {
            void videoRef.current.play().catch(() => {});
          }
        }
      } else if (audioTriggeredEventIdRef.current !== event.id) {
        triggerGiftAudioForEvent(false);
      }
    }
  }, [
    isSfxMuted,
    roomSpeakerMuted,
    forceMuted,
    isZeroVolume,
    effectiveVideoVolume,
    voiceSafeAudio,
    config?.enableSound,
    config?.analysis?.hasAudio,
    event?.id,
    isVideoFormat,
    ownsCompletionLifecycle,
  ]);

  // Configure video playback rate & native unmuted audio playback (with autoplay-safe fallback)
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !isVideoFormat || !shouldRenderAnimationOnThisLayer || !mediaUrl) return;

    let cancelled = false;
    const isKnownSilentVideo = config?.analysis?.hasAudio === false;
    const shouldMuteVideoEl =
      forceMuted ||
      roomSpeakerMuted ||
      isSfxMuted ||
      isZeroVolume ||
      config?.enableSound === false ||
      isKnownSilentVideo;

    // Play the video's REAL native embedded audio track scaled by configured 0-100% animation volume
    v.muted = shouldMuteVideoEl;
    v.volume = shouldMuteVideoEl ? 0 : effectiveVideoVolume;
    v.playbackRate = playbackSpeed;
    v.loop = shouldLoop;

    const attemptStart = async (retryCount = 0) => {
      if (cancelled || !videoRef.current || completedIdRef.current === event?.id) return;
      const el = videoRef.current;
      if (retryCount === 0 && el.currentTime > 0.05 && el.ended) {
        try {
          el.currentTime = 0;
        } catch {
          // ignore
        }
      }
      try {
        await el.play();
      } catch {
        if (cancelled) return;
        // Strict web browser blocked unmuted autoplay before first user gesture:
        // start muted immediately so animation NEVER stalls, route fallback audio via Web Audio API,
        // and unmute live on the user's very first tap if the gift is still playing!
        try {
          el.muted = true;
          await el.play();
          if (
            event?.id &&
            !forceMuted &&
            !roomSpeakerMuted &&
            !audioManager.getIsMuted() &&
            config?.enableSound !== false
          ) {
            triggerGiftAudioForEvent(true);
            if (!isKnownSilentVideo) {
              armGestureUnmuteForVideo(event.id);
            }
          }
        } catch {
          if (cancelled) return;
          if (retryCount < 4) {
            playRetryTimerRef.current = window.setTimeout(() => {
              void attemptStart(retryCount + 1);
            }, 350 * (retryCount + 1));
          }
        }
      }
    };
    void attemptStart(0);

    return () => {
      cancelled = true;
      if (playRetryTimerRef.current !== undefined) {
        window.clearTimeout(playRetryTimerRef.current);
        playRetryTimerRef.current = undefined;
      }
    };
  }, [
    event?.id,
    mediaUrl,
    isVideoFormat,
    shouldRenderAnimationOnThisLayer,
    playbackSpeed,
    shouldLoop,
    forceMuted,
    voiceSafeAudio,
    roomSpeakerMuted,
    config?.enableSound,
    config?.analysis?.hasAudio,
    previewLoopOverride,
    ownsCompletionLifecycle,
  ]);

  if (!event || !config) return null;
  if (!shouldRenderAnimationOnThisLayer && !shouldRenderSenderCapsule) return null;

  // Dynamic opacity & subtle emergence bloom so the animation feels born from inside the screen
  const isWaitingMedia = (isVideoFormat || isSvgaFormat) && !isMediaReady;
  const animatedOpacity = isWaitingMedia
    ? 0
    : phase === 'enter'
    ? 0
    : phase === 'exit'
    ? 0
    : opacityFraction;
  const isAndroidNative =
    Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
  const animatedScale =
    phase === 'enter' ? scale * 1.05 : phase === 'exit' ? scale * 1.03 : scale;
  // On Android WebView (Mali GPUs), animating CSS blur() over a fullscreen <video> triggers
  // repeated offscreen FBO glCopyTexSubImage2D copies; skip blur while keeping smooth opacity/scale.
  const animatedBlurPx =
    !isAndroidNative && shouldFeatherEdges && (phase === 'enter' || phase === 'exit') ? 6 : 0;

  // Layer z-index: when foregroundOverComments / pkLowerViewport is active, render foreground
  // gift animations IN FRONT OF live comments (z-30) at z-[42] (pointer-events-none) so live comments
  // remain softly visible behind the semi-transparent gift while bottom controls (z-[45]) stay interactive.
  const renderForegroundOverComments = Boolean(foregroundOverComments || pkLowerViewport);
  const layerZIndexClass =
    layer === 'background'
      ? 'z-[5]'
      : layer === 'foreground'
      ? renderForegroundOverComments
        ? 'z-[42]'
        : 'z-[35]'
      : isOverlayBackgroundMode
      ? 'z-[5]'
      : renderForegroundOverComments
      ? 'z-[42]'
      : 'z-[35]';

  const capsuleZIndexClass = renderForegroundOverComments ? 'z-[46]' : 'z-[36]';
  const sfxToggleZIndexClass = renderForegroundOverComments ? 'z-[47]' : 'z-[37]';

  // In PK / 1v1 / Multi-Guest lower viewport, fill 100% edge-to-edge width & height (object-cover / AspectFill)
  // with slight upper focal bias (center 20%) so full-screen animations span the entire lower screen with zero
  // empty left/right sidebars while keeping comments softly visible behind.
  const isTransparentFloatingVideo = isNativeTransparentAsset || isChromaKeyWanted;
  const isFullViewportCover =
    !pkLowerViewport &&
    !isTransparentFloatingVideo &&
    (position === 'fullscreen' ||
      isOverlayBackgroundMode ||
      (isVideoFormat && videoAspect !== 'landscape'));

  const pkObjectPositionClass =
    videoAspect === 'landscape' || isTransparentFloatingVideo
      ? 'object-center'
      : 'object-[center_20%]';

  const videoSizingClass = pkLowerViewport
    ? `w-full h-full object-cover ${pkObjectPositionClass}`
    : isTransparentFloatingVideo
    ? 'w-full h-full object-contain'
    : isFullViewportCover
    ? 'w-full h-full object-cover'
    : 'w-full h-auto max-h-full object-contain';

  const rasterSizingClass = pkLowerViewport
    ? `w-full h-full object-cover ${isNativeTransparentAsset ? 'object-center' : 'object-[center_20%]'}`
    : position === 'fullscreen' || isOverlayBackgroundMode
    ? 'w-full h-full object-contain'
    : 'w-full h-full object-contain';

  // Card thumbnail/photo is used ONLY inside the compact gift notification capsule — NEVER on the animation canvas
  const notificationGiftThumb = resolvedNotificationThumb || undefined;

  const renderCoreMedia = () => {
    if (isSvgaFormat) {
      if (!mediaUrl) return null;
      return (
        <SvgaGiftCanvas
          key={`${event.id}_${mediaUrl}`}
          url={mediaUrl}
          shouldLoop={shouldLoop}
          contentMode={
            pkLowerViewport
              ? 'AspectFill'
              : position === 'fullscreen' || isOverlayBackgroundMode
              ? 'AspectFill'
              : 'AspectFit'
          }
          onReady={(svgaDurationMs) => {
            setIsMediaReady(true);
            triggerGiftAudioForEvent(false);
            if (
              !shouldLoop &&
              !previewLoopOverride &&
              ownsCompletionLifecycle &&
              svgaDurationMs &&
              svgaDurationMs > 0
            ) {
              if (endTimerRef.current !== undefined) {
                window.clearTimeout(endTimerRef.current);
              }
              endTimerRef.current = window.setTimeout(() => {
                finishPlayback(event.id, true);
              }, Math.min(68_000, svgaDurationMs + 4000));
            }
          }}
          onFinished={() => {
            if (!shouldLoop && !previewLoopOverride && ownsCompletionLifecycle) {
              finishPlayback(event.id, true);
            }
          }}
          onError={() => {
            if (!previewLoopOverride && ownsCompletionLifecycle) {
              finishPlayback(event.id, false);
            }
          }}
        />
      );
    }

    if (isVideoFormat) {
      if (videoDecodeFailed) {
        const fallbackArt = notificationGiftThumb;
        return (
          <div className="relative w-full h-full flex items-center justify-center pointer-events-none select-none overflow-hidden">
            <div
              className="absolute w-72 h-72 rounded-full blur-3xl opacity-65 animate-pulse"
              style={{
                background:
                  'radial-gradient(circle, rgba(251,191,36,0.75) 0%, rgba(236,72,153,0.55) 48%, rgba(121,40,202,0) 75%)',
              }}
            />
            {fallbackArt ? (
              <img
                src={fallbackArt}
                alt={event.gift.name}
                className={
                  pkLowerViewport
                    ? 'relative z-10 w-full h-full object-cover object-center drop-shadow-[0_0_38px_rgba(251,191,36,0.8)]'
                    : 'relative z-10 w-[72vw] max-w-[320px] max-h-[58vh] object-contain drop-shadow-[0_0_38px_rgba(251,191,36,0.8)] animate-bounce'
                }
                style={pkLowerViewport ? undefined : { animationDuration: '2.4s' }}
              />
            ) : (
              <span className="relative z-10 text-8xl drop-shadow-[0_0_30px_rgba(251,191,36,0.85)] animate-bounce">
                {event.gift.icon || '🎁'}
              </span>
            )}
          </div>
        );
      }
      if (!mediaUrl) {
        return null;
      }
      const shouldRequestVideoCors =
        !disableVideoCors &&
        (isChromaKeyWanted || shouldProbeGreenScreen) &&
        !mediaUrl.startsWith('blob:') &&
        !mediaUrl.startsWith('data:');

      const runGreenScreenProbeOnce = (vid: HTMLVideoElement) => {
        if (!shouldProbeGreenScreen || !event?.id) return;
        const probeKey = `${event.id}_${mediaUrl}`;
        if (chromaProbeDoneEventRef.current === probeKey) return;
        const result = detectGreenScreenFromVideo(vid);
        if (!result) return;
        chromaProbeDoneEventRef.current = probeKey;
        if (result.detected && !result.hasNativeAlpha) {
          setAutoDetectedChromaHex(result.hexColor);
          onChromaKeyDetectedRef.current?.(result.hexColor);
        }
      };

      return (
        <>
          <video
            key={`${event.id}_${mediaUrl.startsWith('blob:') ? 'blob' : 'net'}_${disableVideoCors ? 'nocors' : 'cors'}`}
            ref={videoRef}
            src={mediaUrl}
            crossOrigin={shouldRequestVideoCors ? 'anonymous' : undefined}
            playsInline
            autoPlay
            loop={shouldLoop}
            preload="auto"
            muted={
              forceMuted ||
              roomSpeakerMuted ||
              isSfxMuted ||
              config.enableSound === false ||
              config.analysis?.hasAudio === false
            }
            onLoadedMetadata={(e) => {
              const vid = e.currentTarget;
              lastProgressAtRef.current = Date.now();
              if (vid.videoWidth > 0 && vid.videoHeight > 0) {
                setVideoAspect(vid.videoWidth > vid.videoHeight ? 'landscape' : 'portrait');
              }
              if (
                !shouldLoop &&
                !previewLoopOverride &&
                ownsCompletionLifecycle &&
                Number.isFinite(vid.duration) &&
                vid.duration > 0
              ) {
                const realDurationMs = Math.ceil((vid.duration * 1000) / playbackSpeed);
                onDurationDetectedRef.current?.(event.id, realDurationMs);
                emitProgressHeartbeat(event.id, 0, realDurationMs, true);
              }
            }}
            onLoadedData={(e) => {
              lastProgressAtRef.current = Date.now();
              runGreenScreenProbeOnce(e.currentTarget);
              setIsMediaReady(true);
            }}
            onPlaying={(e) => {
              const now = Date.now();
              if (startedPlayingAtRef.current === 0) {
                startedPlayingAtRef.current = now;
                // Once uncached remote video has begun playing smoothly, persist it to Device Cache Storage
                if (remoteMediaUrl && !mediaUrl.startsWith('blob:') && !isLocalBundledAsset) {
                  void downloadMediaUrlToCache(remoteMediaUrl, event.gift.id || config?.id || 'gift');
                }
              }
              lastProgressAtRef.current = now;
              stallRecoveryAttemptsRef.current = 0;
              const vid = e.currentTarget;
              runGreenScreenProbeOnce(vid);
              setIsMediaReady(true);
              const soundAllowed =
                !forceMuted &&
                !roomSpeakerMuted &&
                !audioManager.getIsMuted() &&
                config.enableSound !== false;
              const isKnownSilentVideo = config.analysis?.hasAudio === false;

            if (soundAllowed) {
              if (isKnownSilentVideo) {
                // Silent video gift (e.g. Love You Letter) -> play mapped celebration SFX immediately
                triggerGiftAudioForEvent(false);
              } else if (vid.muted) {
                // Autoplay forced muted start -> try Web Audio track/SFX fallback + arm tap-to-unmute
                triggerGiftAudioForEvent(true);
                armGestureUnmuteForVideo(event.id);
              } else {
                // Playing unmuted natively -> apply exact 0-100% animation volume & verify audio track
                vid.volume = effectiveVideoVolume;
                if (silentAudioCheckTimerRef.current !== undefined) {
                  window.clearTimeout(silentAudioCheckTimerRef.current);
                }
                const checkEventId = event.id;
                silentAudioCheckTimerRef.current = window.setTimeout(() => {
                  silentAudioCheckTimerRef.current = undefined;
                  if (completedIdRef.current === checkEventId) return;
                  const activeVid = videoRef.current;
                  if (!activeVid || activeVid.muted || activeVid.paused || activeVid.currentTime < 0.2) {
                    return;
                  }
                  const anyVid = activeVid as HTMLVideoElement & {
                    mozHasAudio?: boolean;
                    webkitAudioDecodedByteCount?: number;
                    audioTracks?: { length: number };
                  };
                  const definitelySilent =
                    anyVid.mozHasAudio === false ||
                    (anyVid.audioTracks !== undefined && anyVid.audioTracks.length === 0) ||
                    (typeof anyVid.webkitAudioDecodedByteCount === 'number' &&
                      anyVid.webkitAudioDecodedByteCount === 0);
                  if (definitelySilent) {
                    triggerGiftAudioForEvent(false);
                  }
                }, 420);
              }
            }

            const realDurationMs =
              Number.isFinite(vid.duration) && vid.duration > 0
                ? Math.ceil((vid.duration * 1000) / playbackSpeed)
                : configuredDurationMs;
            onDurationDetectedRef.current?.(event.id, realDurationMs);
            emitProgressHeartbeat(event.id, Math.round((vid.currentTime || 0) * 1000), realDurationMs, true);
          }}
          onTimeUpdate={(e) => {
            const vid = e.currentTarget;
            const ct = vid.currentTime;
            if (ct > lastVideoTimeRef.current + 0.01) {
              if (startedPlayingAtRef.current === 0) {
                startedPlayingAtRef.current = Date.now();
              }
              lastVideoTimeRef.current = ct;
              lastProgressAtRef.current = Date.now();
              stallRecoveryAttemptsRef.current = 0;
              const realDurationMs =
                Number.isFinite(vid.duration) && vid.duration > 0
                  ? Math.ceil((vid.duration * 1000) / playbackSpeed)
                  : configuredDurationMs;
              emitProgressHeartbeat(event.id, Math.round(ct * 1000), realDurationMs);
            }
          }}
          onCanPlay={(e) => {
            lastProgressAtRef.current = Date.now();
            setIsMediaReady(true);
            const vid = e.currentTarget;
            if (vid.paused && !vid.ended) {
              vid.play().catch(() => {
                vid.muted = true;
                vid.play().catch(() => {});
              });
            }
          }}
          onWaiting={() => {
            // Do NOT reset lastProgressAtRef on waiting so hard network stalls are caught cleanly by the 1s monitor
          }}
          onStalled={(e) => {
            const vid = e.currentTarget;
            if (vid.paused && !vid.ended && vid.readyState >= 2) {
              vid.play().catch(() => {});
            }
          }}
          onEnded={() => {
            if (!shouldLoop && !previewLoopOverride && ownsCompletionLifecycle) {
              finishPlayback(event.id, true);
            }
          }}
          onError={() => {
            // If anonymous CORS header blocked a third-party video host, retry without CORS first
            if (shouldRequestVideoCors) {
              setDisableVideoCors(true);
              setChromaKeyTainted(true);
              return;
            }
            // If a local Blob URL ever failed to decode, fall back once to direct HTTPS remoteMediaUrl (never virtual scheme)
            if (
              mediaUrl.startsWith('blob:') &&
              remoteMediaUrl &&
              !isVirtualFirestoreAsset &&
              !isDataUriAsset &&
              mediaUrl !== remoteMediaUrl
            ) {
              setResolvedPlayableUrl(remoteMediaUrl);
              return;
            }
            // If direct remote HTTPS video failed (e.g. CORS / header / transient drop), try CORS-proof
            // local cache download (CapacitorHttp / /api/gifts/media-proxy) once before falling back!
            if (
              !triedProxyDownloadFallbackRef.current &&
              !mediaUrl.startsWith('blob:') &&
              /^https:\/\//i.test(remoteMediaUrl)
            ) {
              triedProxyDownloadFallbackRef.current = true;
              const targetGiftId = event.gift.id || config?.id || 'gift';
              void downloadMediaUrlToCache(remoteMediaUrl, targetGiftId).then((blobUrl) => {
                if (completedIdRef.current === event.id) return;
                if (blobUrl) {
                  mountedAtRef.current = Date.now();
                  lastProgressAtRef.current = Date.now();
                  setResolvedPlayableUrl(blobUrl);
                } else {
                  setVideoDecodeFailed(true);
                  setIsMediaReady(true);
                  triggerGiftAudioForEvent(false);
                }
              });
              return;
            }
            // If video format is unsupported or file is unavailable on this device, play the full-screen
            // animated artwork showcase + SFX instead of silently dismissing to notification-only!
            if (notificationGiftThumb || event.gift.icon) {
              if (stallPollIntervalRef.current !== undefined) {
                window.clearInterval(stallPollIntervalRef.current);
                stallPollIntervalRef.current = undefined;
              }
              setVideoDecodeFailed(true);
              setIsMediaReady(true);
              triggerGiftAudioForEvent(false);
              if (!previewLoopOverride && ownsCompletionLifecycle) {
                const fallbackMs = 5000;
                onDurationDetectedRef.current?.(event.id, fallbackMs);
                emitProgressHeartbeat(event.id, 0, fallbackMs, true);
                if (endTimerRef.current !== undefined) {
                  window.clearTimeout(endTimerRef.current);
                }
                endTimerRef.current = window.setTimeout(() => {
                  finishPlayback(event.id, true);
                }, fallbackMs);
              }
              return;
            }
            if (!previewLoopOverride && ownsCompletionLifecycle) {
              finishPlayback(event.id, false);
            }
          }}
          className={
            isChromaKeyWanted
              ? 'opacity-0 absolute w-px h-px pointer-events-none select-none'
              : `${videoSizingClass} block select-none`
          }
          style={{
            backgroundColor: 'transparent',
            transform: 'translateZ(0)',
            ...(!pkLowerViewport && shouldFeatherEdges && !isChromaKeyWanted
              ? RADIAL_CORNER_FEATHER_MASK
              : undefined),
          }}
        />
        {isChromaKeyWanted && (
          <ChromaKeyVideoCanvas
            videoRef={videoRef}
            isActive={isChromaKeyWanted}
            keyColor={effectiveChromaKeyColor}
            similarity={effectiveChromaKeySimilarity}
            smoothness={effectiveChromaKeySmoothness}
            spill={effectiveChromaKeySpill}
            objectFit={pkLowerViewport ? 'cover' : 'contain'}
            className={pkLowerViewport ? pkObjectPositionClass : ''}
            onTaintFallback={() => setChromaKeyTainted(true)}
          />
        )}
        </>
      );
    }

    if (!mediaUrl) {
      return null;
    }

    // Sanitized SVG Animation & Animated GIF Renderer (native transparent background, zero box)
    return (
      <img
        key={`${event.id}_${mediaUrl}`}
        src={
          effectiveFormat === 'gif' && !shouldLoop && !mediaUrl.startsWith('blob:')
            ? `${mediaUrl}${mediaUrl.includes('?') ? '&' : '?'}play=${event.timestamp}`
            : mediaUrl
        }
        alt={event.gift.name}
        decoding="async"
        onError={() => {
          if (!previewLoopOverride && ownsCompletionLifecycle) {
            finishPlayback(event.id, false);
          }
        }}
        className={`${rasterSizingClass} block select-none`}
        style={{
          backgroundColor: 'transparent',
          transform: 'translateZ(0)',
          ...(!pkLowerViewport && shouldFeatherEdges ? RADIAL_CORNER_FEATHER_MASK : undefined),
        }}
      />
    );
  };

  const hasMeasuredPkTop = Boolean(pkLowerViewport && pkLowerTopPx && pkLowerTopPx > 0);
  const resolvedPkTopCss = hasMeasuredPkTop ? `${Math.ceil(pkLowerTopPx!)}px` : '44%';

  // Top sliding gift banner & SFX toggle sit strictly below the PK score bar when bannerTopPx is provided
  const resolvedBaseBannerTop =
    typeof bannerTopPx === 'number' && bannerTopPx > 0
      ? Math.round(bannerTopPx)
      : pkLowerViewport
      ? 106
      : 108;
  const capsuleTopStyle: React.CSSProperties = {
    top: `${resolvedBaseBannerTop + Math.max(0, slotIndex) * 42}px`,
  };

  const viewportBoundsClass = pkLowerViewport
    ? 'absolute inset-x-0 bottom-0'
    : 'absolute inset-0';

  const viewportBoundsStyle: React.CSSProperties | undefined = pkLowerViewport
    ? { top: resolvedPkTopCss }
    : undefined;

  // In PK / 1v1 / Guest lower viewport, apply clean semi-transparency (~0.84)
  // so live comments & MVP bar remain gently visible through the soft feathered gift animation.
  const effectiveAnimatedOpacity = pkLowerViewport
    ? slotIndex > 0
      ? Math.min(animatedOpacity, 0.72)
      : Math.min(animatedOpacity, 0.84)
    : slotIndex > 0
    ? Math.min(animatedOpacity, 0.78)
    : animatedOpacity;

  const recipientLabel = (event.recipientName || '').trim() || 'Host';

  return (
    <>
      {/* Optional ambient particles for primary slot only (saves mobile GPU during 2-3 concurrent gifts) */}
      {slotIndex === 0 &&
        shouldRenderAnimationOnThisLayer &&
        (displayMode === 'semi_transparent' || displayMode === 'overlay_background') &&
        config.enableParticles !== false && (
          <div
            className={`${viewportBoundsClass} pointer-events-none overflow-hidden`}
            style={viewportBoundsStyle}
          >
            <GiftParticlesLayer active={phase === 'visible' && !isWaitingMedia} />
          </div>
        )}

      {/* Main Animation Layer: 100% transparent backdrop, edge-to-edge width, zero boxy frame */}
      {shouldRenderAnimationOnThisLayer && (
        <div
          className={`${viewportBoundsClass} ${layerZIndexClass} pointer-events-none overflow-hidden flex ${
            pkLowerViewport ? 'items-center justify-center' : POSITION_CLASSES[position]
          }`}
          style={{
            ...viewportBoundsStyle,
            backgroundColor: 'transparent',
            mixBlendMode: blendMode !== 'normal' ? blendMode : undefined,
            willChange: 'opacity, transform',
          }}
          data-gift-layer={layer}
          data-gift-slot={slotIndex}
          data-gift-mode={displayMode}
          data-gift-format={effectiveFormat}
          data-gift-feather={pkLowerViewport || shouldFeatherEdges ? 'true' : 'false'}
          data-gift-pk-lower={pkLowerViewport ? 'true' : 'false'}
        >
          <div
            className="relative w-full h-full flex items-center justify-center transition-[opacity,transform,filter] duration-300 ease-out"
            style={{
              opacity: effectiveAnimatedOpacity,
              transform: `scale(${
                pkLowerViewport
                  ? phase === 'enter'
                    ? 1.03
                    : phase === 'exit'
                    ? 1.02
                    : 1
                  : animatedScale
              }) translateZ(0)`,
              filter: animatedBlurPx > 0 ? `blur(${animatedBlurPx}px)` : undefined,
              transformOrigin: 'center center',
              backgroundColor: 'transparent',
            }}
          >
            {pkLowerViewport ? (
              /* TikTok-style single-pass 4-edge feathered dissolve (soft top/bottom/left/right edges,
                 zero hard rectangular box borders, edge-to-edge width on Web & Android WebView) */
              <div
                className="w-full h-full flex items-center justify-center"
                style={{
                  ...PK_TIKTOK_FEATHER_MASK,
                  backgroundColor: 'transparent',
                }}
              >
                {renderCoreMedia()}
              </div>
            ) : shouldFeatherEdges && !isAndroidNative ? (
              /* Dual-axis soft edge blur-dissolve wrappers + elliptical corner dissolve on media */
              <div
                className="w-full h-full flex items-center justify-center"
                style={{
                  ...VERTICAL_FEATHER_MASK,
                  backgroundColor: 'transparent',
                }}
              >
                <div
                  className={`w-full ${isFullViewportCover ? 'h-full' : 'max-h-full'} flex items-center justify-center`}
                  style={{
                    ...HORIZONTAL_FEATHER_MASK,
                    backgroundColor: 'transparent',
                  }}
                >
                  {renderCoreMedia()}
                </div>
              </div>
            ) : (
              /* Native Android uses single-pass radial feathering on the media element itself
                 (avoiding 3 stacked offscreen FBO masks on Mali GPUs); transparent assets render direct */
              <div
                className="w-full h-full flex items-center justify-center"
                style={{ backgroundColor: 'transparent' }}
              >
                {renderCoreMedia()}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Compact Non-Blocking Gift Capsule — ALWAYS displays Sender -> Recipient + Gift Name, positioned cleanly below PK Score Bar */}
      {shouldRenderSenderCapsule && (
        <div
          data-keep-dark="true"
          style={capsuleTopStyle}
          className={`absolute left-2 ${capsuleZIndexClass} pointer-events-none transition-all duration-300 ${
            phase === 'visible' ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
          }`}
        >
          <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-gradient-to-r from-[#190B31]/92 via-[#2E1059]/88 to-[#EC4899]/78 border border-amber-400/55 shadow-[0_4px_16px_rgba(121,40,202,0.5)] backdrop-blur-md max-w-[calc(100vw-82px)] sm:max-w-[295px]">
            <img
              src={safeImageSrc(event.senderAvatar, DEFAULT_AVATAR_URL)}
              alt={event.senderName}
              className="w-5.5 h-5.5 rounded-full object-cover border border-amber-300 shrink-0"
            />
            <div className="min-w-0 leading-tight">
              <div className="flex items-center gap-0.5 min-w-0">
                <span className="text-[10px] font-black text-amber-300 truncate max-w-[72px]">
                  {event.senderName}
                </span>
                <span className="text-[8.5px] text-zinc-200/90 font-semibold shrink-0">
                  sent to
                </span>
                <span className="text-[10px] font-black text-white truncate max-w-[74px]">
                  {recipientLabel}
                </span>
              </div>
              <div className="text-[8.5px] text-pink-200 font-extrabold truncate leading-tight">
                {event.gift.name}
                {event.quantity > 1 ? ` x${event.quantity}` : ''}
              </div>
            </div>

            {/* Gift Card Photo / Thumbnail shown inside the notification capsule only */}
            <div className="w-5.5 h-5.5 rounded-md bg-black/35 border border-amber-300/40 flex items-center justify-center shrink-0 overflow-hidden">
              {notificationGiftThumb ? (
                <img
                  src={notificationGiftThumb}
                  alt={event.gift.name}
                  className="w-5 h-5 object-contain"
                />
              ) : (
                <span className="text-xs leading-none">{event.gift.icon || '🎁'}</span>
              )}
            </div>

            <div className="flex items-center gap-0.5 shrink-0">
              <Sparkles className="w-2.5 h-2.5 text-amber-300" />
              <span className="text-[10px] font-black text-amber-300 tabular-nums">
                {event.comboCount > 1
                  ? `x${event.comboCount}`
                  : `${(event.gift.coins * event.quantity).toLocaleString()} 💰`}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Compact Gift SFX On/Off Toggle — aligned cleanly below PK Score Bar alongside the gift capsule */}
      {shouldRenderSenderCapsule && slotIndex === 0 && !forceMuted && !previewLoopOverride && !roomSpeakerMuted && (
        <div
          data-keep-dark="true"
          style={capsuleTopStyle}
          className={`absolute right-2 ${sfxToggleZIndexClass} pointer-events-auto`}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              void audioManager.unlock();
              const muted = audioManager.toggleMute();
              setIsSfxMuted(muted);
            }}
            title={isSfxMuted ? 'Unmute Gift Sound' : 'Mute Gift Sound'}
            className="flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[9px] font-bold hover:bg-black/80 transition-all cursor-pointer shadow-md"
          >
            {isSfxMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-zinc-400" />
                <span className="text-zinc-300">SFX Off</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-amber-300">SFX On</span>
              </>
            )}
          </button>
        </div>
      )}
    </>
  );
};
