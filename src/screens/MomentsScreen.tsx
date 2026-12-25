import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { VideoPost, FriendStory } from '../types';
import { copyToClipboard } from '../utils/clipboard';
import { CreateStoryModal } from '../components/story/CreateStoryModal';
import { StoryViewerModal } from '../components/story/StoryViewerModal';
import { VerificationTicks } from '../components/badges/VerificationTicks';
import { DEFAULT_AVATAR_URL, getThumbnailImageUrl, handleAvatarImgError, safeImageSrc } from '../utils/imageHd';
import { useSmartNetworkMode } from '../services/smartNetworkService';
import { reelVideoCache } from '../services/reelVideoCache';
import {
  Plus,
  Heart,
  MessageCircle,
  Share2,
  Gift as GiftIcon,
  Play,
  Pause,
  Eye,
  Check,
  Send,
  X,
  Sparkles,
  Bookmark,
  MoreVertical,
  Download,
  Link2,
  Flag,
  Slash,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Music,
  Crown,
  Edit3,
  Trash2,
  AlertTriangle,
  Camera,
  Video,
  Smile,
  Reply,
  Volume2,
  VolumeX,
  Loader2,
} from 'lucide-react';
import { auth } from '../services/firebase';
import {
  incrementReelViews,
  incrementReelShares,
  addReelComment,
  subscribeToReelComments,
} from '../services/reelsService';
import { GiftAnimationOverlay, ActiveGiftEvent } from '../components/live/GiftAnimationOverlay';
import { GiftCacheBadge, GiftCacheBar, GiftIconImage } from '../components/live/GiftBoxMedia';
import { EmojiPickerPopover } from '../components/common/EmojiPickerPopover';
import { applyChatAutoCorrect, splitTextWithMentions } from '../utils/chatTextHelper';
import { NATIVE_CHAT_INPUT_PROPS, preventSubmitWhileComposing } from '../utils/nativeKeyboardProps';
import { formatGiftNumber } from '../utils/numberFormat';

export const MomentsScreen: React.FC = () => {
  const {
    videos,
    toggleLikeVideo,
    deleteVideoPost,
    currentUser,
    setCurrentScreen,
    openUploadScreen,
    openPublicUserProfile,
    followingUserIds,
    followerUserIds,
    toggleFollowUser,
    sendLiveGift,
    publishedCatalogGifts,
    coins,
    friendStories,
    myStories,
    addMyStory,
    toggleLikeStory,
    reactToStory,
    liveStreams,
    openLiveStream,
    sendNotificationToUser,
  } = useApp();

  const [showCreateStoryModal, setShowCreateStoryModal] = useState<boolean>(false);
  const [showCreateMenuModal, setShowCreateMenuModal] = useState<boolean>(false);
  const [viewingStoryFriend, setViewingStoryFriend] = useState<FriendStory | null>(null);
  const [isViewingMyStory, setIsViewingMyStory] = useState<boolean>(false);

  // Active top navigation tab: FOR YOU | FOLLOWING | TRENDING | SAVED
  const [activeTab, setActiveTab] = useState<'FOR YOU' | 'FOLLOWING' | 'TRENDING' | 'SAVED'>('FOR YOU');

  // Saved Videos/Posts state (persisted in session)
  const [savedVideoIds, setSavedVideoIds] = useState<Record<string, boolean>>({});

  const networkMode = useSmartNetworkMode();
  const netPolicy = networkMode.policy;

  // Strictly track the single currently visible moment so only its video & audio can play
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  // Video playback states (manual pause/play overrides per video, error retry, multi-photo slide index)
  const [isPlayingMap, setIsPlayingMap] = useState<Record<string, boolean>>({});
  const [showPlayPauseRipple, setShowPlayPauseRipple] = useState<{ id: string; playing: boolean } | null>(null);
  const [videoErrorMap, setVideoErrorMap] = useState<Record<string, boolean>>({});
  const [videoRetryNonceMap, setVideoRetryNonceMap] = useState<Record<string, number>>({});
  const [photoSlideIndexMap, setPhotoSlideIndexMap] = useState<Record<string, number>>({});
  const [bufferingVideoId, setBufferingVideoId] = useState<string | null>(null);
  const [isUserMuted, setIsUserMuted] = useState<boolean>(false);
  const [isAutoplayMuted, setIsAutoplayMuted] = useState<boolean>(false);
  const [cachedBlobMap, setCachedBlobMap] = useState<Record<string, string>>({});

  // Floating heart burst on double-tap
  const [heartBurst, setHeartBurst] = useState<{ x: number; y: number; id: number } | null>(null);
  const lastTapRef = useRef<number>(0);
  const singleTapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Comments Sheet state
  const [showCommentsVideoId, setShowCommentsVideoId] = useState<string | null>(null);
  const [commentsMap, setCommentsMap] = useState<
    Record<string, Array<{ id: string; user: string; text: string; time: string }>>
  >({});
  const [inputComment, setInputComment] = useState('');
  const [replyingToComment, setReplyingToComment] = useState<{ user: string; text: string } | null>(null);
  const [showCommentEmoji, setShowCommentEmoji] = useState(false);
  const commentInputRef = useRef<HTMLInputElement>(null);

  // Gift Modal state
  const [giftTargetPost, setGiftTargetPost] = useState<VideoPost | null>(null);
  const [activeMomentGift, setActiveMomentGift] = useState<ActiveGiftEvent | null>(null);

  // Three-dots More Action Sheet state
  const [threeDotsVideo, setThreeDotsVideo] = useState<VideoPost | null>(null);
  const [showDeleteConfirmModal, setShowDeleteConfirmModal] = useState<VideoPost | null>(null);
  const [isDeletingReel, setIsDeletingReel] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const slideRefsMap = useRef<Map<string, HTMLDivElement>>(new Map());
  const videoRefsMap = useRef<Map<string, HTMLVideoElement>>(new Map());
  const progressFillRefsMap = useRef<Map<string, HTMLDivElement>>(new Map());
  const momentMusicAudioRef = useRef<HTMLAudioElement | null>(null);
  const viewedReelIdsRef = useRef<Set<string>>(new Set());
  const scrollSettleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lockedActiveSrcRef = useRef<{ id: string; rawUrl: string; src: string } | null>(null);
  const resumeTimeMapRef = useRef<Map<string, number>>(new Map());
  const autoRetryCountRef = useRef<Map<string, number>>(new Map());
  const watchdogStateRef = useRef<{ id: string | null; lastTime: number; stuckMs: number; nudged: boolean }>({
    id: null,
    lastTime: -1,
    stuckMs: 0,
    nudged: false,
  });
  const playbackStateRef = useRef<{
    activeVideoId: string | null;
    activeVideoUrl: string;
    activeMusicUrl: string;
    isActiveVideoPost: boolean;
    activeManualPause: boolean;
    isUserMuted: boolean;
    isCoveredByStory: boolean;
    isOffline: boolean;
  }>({
    activeVideoId: null,
    activeVideoUrl: '',
    activeMusicUrl: '',
    isActiveVideoPost: false,
    activeManualPause: false,
    isUserMuted: false,
    isCoveredByStory: false,
    isOffline: false,
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Filter moments according to active tab
  const filteredVideos = useMemo(
    () =>
      videos.filter((vid) => {
        if (activeTab === 'SAVED') {
          return !!savedVideoIds[vid.id];
        }
        if (activeTab === 'TRENDING') {
          return (vid.likes && vid.likes > 20000) || vid.feedCategory === 'Trending';
        }
        if (activeTab === 'FOLLOWING') {
          return followingUserIds.includes(vid.user.id) || vid.feedCategory === 'Following';
        }
        // FOR YOU - shows all
        return true;
      }),
    [videos, activeTab, savedVideoIds, followingUserIds]
  );

  const filteredVideoIdsKey = useMemo(
    () => filteredVideos.map((v) => v.id).join('|'),
    [filteredVideos]
  );

  // Ensure activeVideoId always points to a valid visible slide in the active tab
  useEffect(() => {
    if (filteredVideos.length === 0) {
      setActiveVideoId(null);
      return;
    }
    setActiveVideoId((prev) => {
      if (prev && filteredVideos.some((v) => v.id === prev)) return prev;
      return filteredVideos[0].id;
    });
  }, [filteredVideoIdsKey, filteredVideos]);

  // Reset scroll position to the first item when switching feed tabs
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
    setActiveVideoId(filteredVideos[0]?.id ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const activeIndex = useMemo(
    () => (activeVideoId ? filteredVideos.findIndex((v) => v.id === activeVideoId) : -1),
    [filteredVideos, activeVideoId]
  );

  const activeMomentPost = activeIndex >= 0 ? filteredVideos[activeIndex] : null;
  const activeVideoUrl = activeMomentPost?.videoUrl ? safeImageSrc(activeMomentPost.videoUrl) || '' : '';
  const activeMusicUrl = activeMomentPost?.musicUrl || '';
  const isActiveVideoPost = Boolean(
    activeMomentPost &&
      activeMomentPost.postType !== 'post' &&
      activeMomentPost.postType !== 'photo' &&
      activeMomentPost.postType !== 'text'
  );
  const activeManualPause = activeVideoId ? isPlayingMap[activeVideoId] === false : false;
  const isCoveredByStory = Boolean(viewingStoryFriend) || isViewingMyStory;

  // Keep latest playback state in a ref so visibilitychange / unmount / watchdog never trigger re-runs
  playbackStateRef.current = {
    activeVideoId,
    activeVideoUrl,
    activeMusicUrl,
    isActiveVideoPost,
    activeManualPause,
    isUserMuted,
    isCoveredByStory,
    isOffline: netPolicy.isOffline,
  };

  // Subscribe to multi-tier ReelVideoCache updates so preloaded off-screen slides upgrade to 0ms blob: URLs
  useEffect(() => {
    const unsubscribe = reelVideoCache.subscribe((originalUrl, blobUrl) => {
      setCachedBlobMap((prev) => {
        if (prev[originalUrl] === blobUrl) return prev;
        return { ...prev, [originalUrl]: blobUrl };
      });
    });
    return unsubscribe;
  }, []);

  // Pre-warm the sliding window [next+1, active, next+2, prev-1] into memory/disk cache for instant swipes
  useEffect(() => {
    if (activeIndex < 0 || filteredVideos.length === 0) return;

    const isVideoItem = (item?: VideoPost) =>
      Boolean(
        item &&
          item.videoUrl &&
          item.postType !== 'post' &&
          item.postType !== 'photo' &&
          item.postType !== 'text'
      );

    const nextVideoUrls: string[] = [];
    for (let i = activeIndex + 1; i < filteredVideos.length && nextVideoUrls.length < 2; i += 1) {
      if (isVideoItem(filteredVideos[i])) {
        const clean = safeImageSrc(filteredVideos[i].videoUrl);
        if (clean) nextVideoUrls.push(clean);
      }
    }

    const prevVideoUrls: string[] = [];
    for (let i = activeIndex - 1; i >= 0 && prevVideoUrls.length < 1; i -= 1) {
      if (isVideoItem(filteredVideos[i])) {
        const clean = safeImageSrc(filteredVideos[i].videoUrl);
        if (clean) prevVideoUrls.push(clean);
      }
    }

    reelVideoCache.warmReelWindow({
      activeUrl: isActiveVideoPost ? activeVideoUrl : null,
      nextUrls: nextVideoUrls,
      prevUrls: prevVideoUrls,
      isOffline: netPolicy.isOffline,
    });
  }, [activeIndex, activeVideoUrl, isActiveVideoPost, filteredVideoIdsKey, filteredVideos, netPolicy.isOffline]);

  // Sync active slide from scroll container geometry (called on scrollend / 90ms settle debounce)
  const syncActiveSlideFromScroll = () => {
    const root = containerRef.current;
    if (!root || filteredVideos.length === 0) return;
    const slideHeight = root.clientHeight;
    if (slideHeight <= 0) return;
    const idx = Math.min(
      filteredVideos.length - 1,
      Math.max(0, Math.round(root.scrollTop / slideHeight))
    );
    const target = filteredVideos[idx];
    if (target) {
      setActiveVideoId((prev) => (prev === target.id ? prev : target.id));
    }
  };

  // Observe which slide occupies the viewport so only that single video is active
  useEffect(() => {
    const root = containerRef.current;
    if (!root || filteredVideos.length === 0) return;

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          let bestId: string | null = null;
          let bestRatio = 0;
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.65 && entry.intersectionRatio > bestRatio) {
              const id = (entry.target as HTMLElement).dataset.momentId || null;
              if (id) {
                bestId = id;
                bestRatio = entry.intersectionRatio;
              }
            }
          });
          if (bestId) {
            setActiveVideoId((prev) => (prev === bestId ? prev : bestId));
          }
        },
        {
          root,
          threshold: [0.65, 0.85],
        }
      );

      slideRefsMap.current.forEach((el) => {
        observer?.observe(el);
      });
    }

    const handleScrollEnd = () => {
      if (scrollSettleTimerRef.current) {
        clearTimeout(scrollSettleTimerRef.current);
        scrollSettleTimerRef.current = null;
      }
      syncActiveSlideFromScroll();
    };

    root.addEventListener('scrollend', handleScrollEnd, { passive: true });
    return () => {
      observer?.disconnect();
      root.removeEventListener('scrollend', handleScrollEnd);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredVideoIdsKey]);

  // Debounced scroll settle sync (zero mid-drag React re-renders; crisp snap settle on all browsers/WebViews)
  const handleFeedScroll = () => {
    if (scrollSettleTimerRef.current) {
      clearTimeout(scrollSettleTimerRef.current);
    }
    scrollSettleTimerRef.current = setTimeout(() => {
      scrollSettleTimerRef.current = null;
      syncActiveSlideFromScroll();
    }, 90);
  };

  // Clear any manual pause override & reset stall watchdog whenever the user scrolls to a different video
  useEffect(() => {
    if (!activeVideoId) return;
    watchdogStateRef.current = { id: activeVideoId, lastTime: -1, stuckMs: 0, nudged: false };
    setBufferingVideoId(null);
    setIsPlayingMap((prev) => {
      if (prev[activeVideoId] === false) {
        const next = { ...prev };
        delete next[activeVideoId];
        return next;
      }
      return prev;
    });
  }, [activeVideoId]);

  // Track real-time views in Firestore once per active reel per session (videos + posts)
  useEffect(() => {
    if (!activeVideoId) return;
    if (!viewedReelIdsRef.current.has(activeVideoId)) {
      viewedReelIdsRef.current.add(activeVideoId);
      incrementReelViews(activeVideoId).catch(() => {});
    }
  }, [activeVideoId]);

  // Helper: safely play a video without muting on harmless AbortError or redundant play() calls
  const safePlayVideo = (
    vEl: HTMLVideoElement,
    wantMuted: boolean,
    targetVideoId: string,
    onAutoplayMuted?: () => void
  ) => {
    vEl.muted = wantMuted;
    vEl.volume = 1;

    // If already actively playing with frames ready, just keep sound synced without restarting play()
    if (!vEl.paused && vEl.readyState >= 2) {
      if (!wantMuted) setIsAutoplayMuted(false);
      return;
    }

    const playPromise = vEl.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (playbackStateRef.current.activeVideoId !== targetVideoId) {
            vEl.muted = true;
            if (!vEl.paused) vEl.pause();
            return;
          }
          if (!wantMuted) {
            setIsAutoplayMuted(false);
          }
        })
        .catch((err: any) => {
          // Ignore AbortError (e.g. fast swipe or rapid source switch) — never wrongly mute!
          if (err?.name === 'AbortError') return;
          if (playbackStateRef.current.activeVideoId !== targetVideoId) return;
          if (videoRefsMap.current.get(targetVideoId) !== vEl) return;

          if (err?.name === 'NotAllowedError') {
            vEl.muted = true;
            if (!playbackStateRef.current.isUserMuted) {
              setIsAutoplayMuted(true);
            }
            vEl.play().catch(() => {});
            onAutoplayMuted?.();
          }
        });
    }
  };

  // Strictly enforce single-video direct-audio playback + attached music audio across the entire feed.
  // Depends ONLY on stable primitives so Firestore likes/views/comments updates NEVER interrupt playback!
  useEffect(() => {
    const isPageHidden = typeof document !== 'undefined' && document.hidden;
    let cleanupGestureUnlock: (() => void) | null = null;

    // Pass 1: Immediately mute and pause ALL non-active videos so audio can never overlap/mix
    videoRefsMap.current.forEach((el, id) => {
      if (id !== activeVideoId) {
        el.muted = true;
        if (!el.paused) {
          el.pause();
        }
        if (el.currentTime > 0.05) {
          try {
            el.currentTime = 0;
          } catch {
            // ignore seek error before metadata loads
          }
        }
      }
    });

    const musicAudio = momentMusicAudioRef.current;

    if (!activeVideoId) {
      if (musicAudio) {
        musicAudio.pause();
        musicAudio.removeAttribute('src');
      }
      setBufferingVideoId(null);
      return;
    }

    const canPlayOfflineFromCache = !netPolicy.isOffline || reelVideoCache.hasHotBlob(activeVideoUrl);
    const shouldPlay =
      !isPageHidden &&
      !isCoveredByStory &&
      !activeManualPause &&
      canPlayOfflineFromCache;

    const hasAttachedMusic = Boolean(activeMusicUrl);

    // Sync attached background music track (for photo/text posts or videos with custom searched music)
    if (musicAudio) {
      if (hasAttachedMusic && activeMusicUrl) {
        if (musicAudio.src !== activeMusicUrl) {
          musicAudio.src = activeMusicUrl;
          musicAudio.currentTime = 0;
        }
        musicAudio.loop = true;
        musicAudio.muted = isUserMuted;
        musicAudio.volume = 0.9;
        if (shouldPlay) {
          if (musicAudio.paused) {
            const mp = musicAudio.play();
            if (mp && typeof mp.catch === 'function') {
              mp.catch((err: any) => {
                if (err?.name === 'NotAllowedError' && !isUserMuted) {
                  setIsAutoplayMuted(true);
                }
              });
            }
          }
        } else {
          musicAudio.pause();
        }
      } else {
        musicAudio.pause();
        if (musicAudio.src) {
          musicAudio.removeAttribute('src');
          musicAudio.load();
        }
      }
    }

    const activeEl = videoRefsMap.current.get(activeVideoId);
    if (!activeEl || !isActiveVideoPost) {
      setBufferingVideoId(null);
      return;
    }

    if (!shouldPlay) {
      activeEl.muted = true;
      if (!activeEl.paused) {
        activeEl.pause();
      }
      setBufferingVideoId(null);
      return;
    }

    const wantVideoMuted = isUserMuted || hasAttachedMusic;

    const attachGestureUnlock = () => {
      if (cleanupGestureUnlock) return;
      const unlockDirectAudio = () => {
        const st = playbackStateRef.current;
        if (st.isUserMuted || !st.activeVideoId) return;
        const currentEl = videoRefsMap.current.get(st.activeVideoId);
        const hasMusic = Boolean(st.activeMusicUrl);
        if (currentEl) {
          currentEl.muted = hasMusic;
          currentEl.volume = 1;
          if (currentEl.paused && !st.activeManualPause) {
            currentEl.play().catch(() => {});
          }
        }
        if (momentMusicAudioRef.current && hasMusic) {
          momentMusicAudioRef.current.muted = false;
          momentMusicAudioRef.current.volume = 0.9;
          if (momentMusicAudioRef.current.paused && !st.activeManualPause) {
            momentMusicAudioRef.current.play().catch(() => {});
          }
        }
        setIsAutoplayMuted(false);
        cleanupGestureUnlock?.();
      };

      window.addEventListener('pointerdown', unlockDirectAudio, { passive: true, once: true });
      window.addEventListener('touchstart', unlockDirectAudio, { passive: true, once: true });
      window.addEventListener('keydown', unlockDirectAudio, { passive: true, once: true });
      cleanupGestureUnlock = () => {
        window.removeEventListener('pointerdown', unlockDirectAudio);
        window.removeEventListener('touchstart', unlockDirectAudio);
        window.removeEventListener('keydown', unlockDirectAudio);
        cleanupGestureUnlock = null;
      };
    };

    safePlayVideo(activeEl, wantVideoMuted, activeVideoId, attachGestureUnlock);

    return () => {
      cleanupGestureUnlock?.();
    };
  }, [
    activeVideoId,
    activeVideoUrl,
    activeMusicUrl,
    isActiveVideoPost,
    activeManualPause,
    isUserMuted,
    isCoveredByStory,
    netPolicy.isOffline,
  ]);

  // Smart Playback Health Watchdog: detects unexpected pauses or freezes and auto-recovers smoothly
  useEffect(() => {
    const interval = setInterval(() => {
      const st = playbackStateRef.current;
      if (
        !st.activeVideoId ||
        !st.isActiveVideoPost ||
        st.activeManualPause ||
        st.isCoveredByStory ||
        (typeof document !== 'undefined' && document.hidden)
      ) {
        return;
      }

      const vEl = videoRefsMap.current.get(st.activeVideoId);
      if (!vEl) return;

      const wantMuted = st.isUserMuted || Boolean(st.activeMusicUrl);

      // 1. Unexpected pause recovery (e.g. Android WebView focus blip or transient audio duck)
      if (vEl.paused && !vEl.ended && vEl.readyState >= 2) {
        safePlayVideo(vEl, wantMuted, st.activeVideoId);
        return;
      }

      // 2. Frame-advance progress check
      const wd = watchdogStateRef.current;
      if (wd.id !== st.activeVideoId) {
        watchdogStateRef.current = {
          id: st.activeVideoId,
          lastTime: vEl.currentTime,
          stuckMs: 0,
          nudged: false,
        };
        return;
      }

      const moved = Math.abs(vEl.currentTime - wd.lastTime) > 0.04;
      if (moved && !vEl.paused) {
        wd.lastTime = vEl.currentTime;
        wd.stuckMs = 0;
        wd.nudged = false;
        setBufferingVideoId((prev) => (prev === st.activeVideoId ? null : prev));
        return;
      }

      wd.stuckMs += 1000;

      // After 2s frozen: show subtle spinner & try instant local Blob upgrade or buffered-range nudge
      if (wd.stuckMs >= 2000 && !wd.nudged) {
        wd.nudged = true;
        setBufferingVideoId(st.activeVideoId);

        const hotBlob = st.activeVideoUrl ? reelVideoCache.getPlaybackUrl(st.activeVideoUrl) : undefined;
        if (hotBlob && hotBlob.startsWith('blob:') && vEl.src !== hotBlob) {
          const resumeAt = vEl.currentTime || 0;
          lockedActiveSrcRef.current = {
            id: st.activeVideoId,
            rawUrl: st.activeVideoUrl,
            src: hotBlob,
          };
          resumeTimeMapRef.current.set(st.activeVideoId, resumeAt);
          vEl.src = hotBlob;
          vEl.load();
          if (resumeAt > 0.15) {
            try {
              vEl.currentTime = resumeAt;
            } catch {
              // restored in onLoadedData
            }
          }
          safePlayVideo(vEl, wantMuted, st.activeVideoId);
          return;
        }

        // Gentle nudge into buffered range without wiping buffer
        try {
          if (vEl.buffered && vEl.buffered.length > 0) {
            const cur = vEl.currentTime;
            for (let i = 0; i < vEl.buffered.length; i += 1) {
              const start = vEl.buffered.start(i);
              const end = vEl.buffered.end(i);
              if (end > cur + 0.15) {
                vEl.currentTime = Math.max(start, cur + 0.06);
                break;
              }
            }
          }
        } catch {
          // ignore seek error
        }
        safePlayVideo(vEl, wantMuted, st.activeVideoId);
        return;
      }

      // After 6s genuinely stuck: clean remount reload (max 2 auto-recoveries per slide, preserving timestamp)
      if (wd.stuckMs >= 6000) {
        const retries = autoRetryCountRef.current.get(st.activeVideoId) || 0;
        if (retries < 2 && !st.isOffline) {
          autoRetryCountRef.current.set(st.activeVideoId, retries + 1);
          resumeTimeMapRef.current.set(st.activeVideoId, vEl.currentTime || 0);
          wd.stuckMs = 0;
          wd.nudged = false;
          // Allow locked src to pick up a freshly cached blob on remount
          if (lockedActiveSrcRef.current?.id === st.activeVideoId) {
            lockedActiveSrcRef.current = null;
          }
          setVideoRetryNonceMap((prev) => ({
            ...prev,
            [st.activeVideoId!]: (prev[st.activeVideoId!] || 0) + 1,
          }));
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Pause & mute all videos ONLY when app truly goes to background or when unmounting MomentsScreen!
  // Uses EMPTY dependency array + playbackStateRef so Firestore views/likes/comments updates NEVER pause videos.
  useEffect(() => {
    const pauseAllVideos = () => {
      videoRefsMap.current.forEach((el) => {
        el.muted = true;
        if (!el.paused) el.pause();
      });
      if (momentMusicAudioRef.current) {
        momentMusicAudioRef.current.pause();
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        pauseAllVideos();
      } else {
        const st = playbackStateRef.current;
        if (st.activeVideoId && !st.isCoveredByStory && !st.activeManualPause) {
          const activeEl = videoRefsMap.current.get(st.activeVideoId);
          const hasAttachedMusic = Boolean(st.activeMusicUrl);
          if (activeEl && st.isActiveVideoPost) {
            safePlayVideo(activeEl, st.isUserMuted || hasAttachedMusic, st.activeVideoId);
          }
          if (momentMusicAudioRef.current && hasAttachedMusic) {
            momentMusicAudioRef.current.muted = st.isUserMuted;
            momentMusicAudioRef.current.play().catch(() => {});
          }
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (scrollSettleTimerRef.current) {
        clearTimeout(scrollSettleTimerRef.current);
        scrollSettleTimerRef.current = null;
      }
      if (singleTapTimerRef.current) {
        clearTimeout(singleTapTimerRef.current);
        singleTapTimerRef.current = null;
      }
      pauseAllVideos();
    };
  }, []);

  // Real-time Firestore comments listener when drawer is open
  useEffect(() => {
    if (!showCommentsVideoId || showCommentsVideoId.startsWith('vid_')) return;
    const unsubscribe = subscribeToReelComments(showCommentsVideoId, (remoteComments) => {
      setCommentsMap((prev) => ({
        ...prev,
        [showCommentsVideoId]: remoteComments.map((c) => ({
          id: c.id,
          user: c.user,
          text: c.text,
          time: c.time,
        })),
      }));
    });
    return () => unsubscribe();
  }, [showCommentsVideoId]);

  // Follow / Unfollow creator in real-time Firestore
  const handleToggleFollow = async (targetUser: VideoPost['user']) => {
    const nextFollow = await toggleFollowUser(targetUser);
    showToast(nextFollow ? 'Followed creator! ⭐' : 'Unfollowed creator');
  };

  // Save / Bookmark Video toggle
  const handleToggleSaveVideo = (video: VideoPost) => {
    setSavedVideoIds((prev) => {
      const isSaved = !prev[video.id];
      showToast(
        isSaved
          ? 'Saved to your Collection! Watch anytime in the Saved tab 🔖'
          : 'Removed from Saved'
      );
      return { ...prev, [video.id]: isSaved };
    });
  };

  // Share Video handler (increments real-time sharesCount in Firestore)
  const handleShare = async (video: VideoPost) => {
    incrementReelShares(video.id).catch(() => {});
    if (navigator.share) {
      try {
        await navigator.share({
          title: video.title,
          text: `Check out ${video.user.displayName}'s moment on Alpha Mate!`,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to copy link
      }
    }
    await copyToClipboard(window.location.href);
    showToast(`Link to "${video.title}" copied to clipboard! 🔗`);
  };

  // Download Video simulation
  const handleDownloadVideo = (video: VideoPost) => {
    setIsDownloading(true);
    setDownloadProgress(20);
    showToast(`Starting download: "${video.title}"...`);

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDownloading(false);
            setDownloadProgress(0);
            setThreeDotsVideo(null);
            showToast(`Downloaded "${video.title}" to device gallery! 📥`);
          }, 400);
          return 100;
        }
        return prev + 25;
      });
    }, 250);
  };

  // Add Comment handler (with auto-correct & @mention reply support)
  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputComment.trim() || !showCommentsVideoId) return;

    const corrected = applyChatAutoCorrect(inputComment.trim());
    const mentionHandle = replyingToComment ? `@${replyingToComment.user.replace(/\s+/g, '')}` : '';
    const commentText =
      mentionHandle && !corrected.toLowerCase().startsWith(mentionHandle.toLowerCase())
        ? `${mentionHandle} ${corrected}`
        : corrected;

    const targetVideo = videos.find((v) => v.id === showCommentsVideoId);
    const newComment = {
      id: `comm_${Date.now()}`,
      user: currentUser.displayName,
      text: commentText,
      time: 'Just now',
    };

    if (showCommentsVideoId.startsWith('vid_')) {
      setCommentsMap((prev) => ({
        ...prev,
        [showCommentsVideoId]: [newComment, ...(prev[showCommentsVideoId] || [])],
      }));
    } else if (auth.currentUser) {
      addReelComment(showCommentsVideoId, commentText, {
        id: currentUser.id,
        displayName: currentUser.displayName,
        avatar: currentUser.avatar,
      }).catch(() => {
        setCommentsMap((prev) => ({
          ...prev,
          [showCommentsVideoId]: [newComment, ...(prev[showCommentsVideoId] || [])],
        }));
      });
    } else {
      setCommentsMap((prev) => ({
        ...prev,
        [showCommentsVideoId]: [newComment, ...(prev[showCommentsVideoId] || [])],
      }));
    }

    if (targetVideo?.user?.id && targetVideo.user.id !== currentUser.id) {
      sendNotificationToUser({
        recipientId: targetVideo.user.id,
        type: 'comment',
        category: 'comments',
        title: `💭 ${currentUser.displayName} commented on your Moment`,
        message: `"${commentText.slice(0, 120)}"`,
        screen: 'moments',
        reelId: targetVideo.id,
      }).catch(() => {});
    }

    setInputComment('');
    setReplyingToComment(null);
    setShowCommentEmoji(false);
    showToast('Comment posted! 💬');
  };

  const handleToggleGlobalSound = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const nextMuted = isAutoplayMuted ? false : !isUserMuted;
    setIsUserMuted(nextMuted);
    setIsAutoplayMuted(false);

    if (activeVideoId) {
      const vEl = videoRefsMap.current.get(activeVideoId);
      const hasAttachedMusic = Boolean(activeMomentPost?.musicUrl);
      if (vEl) {
        vEl.muted = nextMuted || hasAttachedMusic;
        vEl.volume = 1;
        if (!nextMuted && vEl.paused && isPlayingMap[activeVideoId] !== false) {
          vEl.play().catch(() => {});
        }
      }
      if (momentMusicAudioRef.current && hasAttachedMusic) {
        momentMusicAudioRef.current.muted = nextMuted;
        momentMusicAudioRef.current.volume = 0.9;
        if (!nextMuted && momentMusicAudioRef.current.paused && isPlayingMap[activeVideoId] !== false) {
          momentMusicAudioRef.current.play().catch(() => {});
        }
      }
    }
  };

  // Tap on video: First tap unmutes if autoplay-muted; single tap toggles Play/Pause; Double tap Likes without pausing
  const handleVideoAreaClick = (e: React.MouseEvent, video: VideoPost) => {
    const now = Date.now();
    const timeDiff = now - lastTapRef.current;
    lastTapRef.current = now;

    if (timeDiff < 280) {
      // Cancel pending single-tap pause so double-tap-to-like NEVER pauses the video!
      if (singleTapTimerRef.current) {
        clearTimeout(singleTapTimerRef.current);
        singleTapTimerRef.current = null;
      }
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setHeartBurst({ x, y, id: Date.now() });
      setTimeout(() => setHeartBurst(null), 900);

      if (!video.isLiked) {
        toggleLikeVideo(video.id);
      }
      showToast('Liked! 💖');
      return;
    }

    if (isAutoplayMuted && !isUserMuted) {
      // Unlock direct sound immediately without pausing the video
      handleToggleGlobalSound();
      return;
    }

    // Debounce single tap by 220ms so double-tap never causes a stutter/pause
    if (singleTapTimerRef.current) {
      clearTimeout(singleTapTimerRef.current);
    }
    singleTapTimerRef.current = setTimeout(() => {
      singleTapTimerRef.current = null;
      const isCurrentlyPaused =
        playbackStateRef.current.activeVideoId === video.id
          ? playbackStateRef.current.activeManualPause
          : isPlayingMap[video.id] === false;
      const nextPlaying = isCurrentlyPaused;
      setIsPlayingMap((prev) => ({ ...prev, [video.id]: nextPlaying }));
      setShowPlayPauseRipple({ id: video.id, playing: nextPlaying });
      setTimeout(() => setShowPlayPauseRipple(null), 700);
    }, 220);
  };

  // Scroll to next/prev video via chevrons
  const scrollFeed = (direction: 'up' | 'down') => {
    if (containerRef.current) {
      const scrollAmount = containerRef.current.clientHeight;
      containerRef.current.scrollBy({
        top: direction === 'down' ? scrollAmount : -scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative w-full h-full bg-black text-white overflow-hidden select-none">
      {/* Managed Background Music Audio for Photo/Text/Video Moments */}
      <audio ref={momentMusicAudioRef} playsInline preload="auto" className="hidden" />

      <GiftAnimationOverlay
        currentEvent={activeMomentGift}
        layer="both"
        onComplete={() => setActiveMomentGift(null)}
      />
      {/* Toast Notification */}
      {toastMessage && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#1A1033]/95 border border-[#A855F7]/40 shadow-2xl backdrop-blur-md text-xs font-semibold text-white flex items-center gap-2 animate-bounce pointer-events-none max-w-[calc(100%-2rem)]">
          <Sparkles className="w-3.5 h-3.5 text-[#EC4899] shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}

      {/* =========================================================================
          TOP BAR OVERLAY: Clean TikTok-style Branding, Feed Tabs & Sound Control
          ========================================================================= */}
      <div className="absolute top-0 inset-x-0 z-30 pointer-events-auto bg-gradient-to-b from-black/75 via-black/30 to-transparent px-3 pt-2.5 pb-5 flex items-center justify-between gap-2">
        {/* Left: Alpha Mate Logo Emblem */}
        <div className="flex items-center gap-2 shrink-0 w-8 sm:w-auto">
          <img
            src="/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"
            alt="Alpha Mate"
            referrerPolicy="no-referrer"
            className="h-7 w-auto object-contain select-none"
          />
          <span className="text-xs font-black tracking-widest text-white uppercase drop-shadow hidden sm:inline-block">
            MOMENTS
          </span>
        </div>

        {/* Center: Transparent Navigation Tabs */}
        <div className="flex items-center justify-center gap-3 sm:gap-5 min-w-0 flex-1 overflow-x-auto scrollbar-none px-1">
          {(['FOR YOU', 'FOLLOWING', 'TRENDING', 'SAVED'] as const).map((tab) => {
            const isActive = activeTab === tab;
            const savedCount = Object.values(savedVideoIds).filter(Boolean).length;

            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative pb-1 text-[11px] sm:text-sm font-black tracking-wider transition-all cursor-pointer focus:outline-none drop-shadow flex items-center gap-1 whitespace-nowrap shrink-0 ${
                  isActive ? 'text-white' : 'text-zinc-300/75 hover:text-white'
                }`}
              >
                <span>{tab}</span>
                {tab === 'SAVED' && savedCount > 0 && (
                  <span className="text-[9px] font-black px-1.5 py-0.2 rounded-full bg-[#EC4899] text-white tabular-nums">
                    {savedCount}
                  </span>
                )}
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#A855F7] via-[#EC4899] to-[#F43F5E] shadow-[0_0_8px_#EC4899]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Sound On/Off Control so users always have instant audio control */}
        <button
          type="button"
          onClick={handleToggleGlobalSound}
          className={`h-8 px-2 rounded-full backdrop-blur-md border flex items-center justify-center gap-1 shrink-0 transition-all cursor-pointer ${
            isAutoplayMuted && !isUserMuted
              ? 'bg-[#EC4899]/85 border-pink-300/50 text-white animate-pulse'
              : 'bg-black/45 border-white/15 text-white hover:bg-black/70'
          }`}
          title={isUserMuted || isAutoplayMuted ? 'Tap to turn sound ON' : 'Mute sound'}
          aria-label={isUserMuted || isAutoplayMuted ? 'Unmute video sound' : 'Mute video sound'}
        >
          {isUserMuted || isAutoplayMuted ? (
            <VolumeX className="w-4 h-4 text-rose-200" />
          ) : (
            <Volume2 className="w-4 h-4 text-emerald-300" />
          )}
          {isAutoplayMuted && !isUserMuted && (
            <span className="text-[10px] font-extrabold pr-0.5">Sound</span>
          )}
        </button>
      </div>

      {/* Desktop Up/Down Navigation Chevrons */}
      <div className="hidden md:flex flex-col gap-2 absolute left-4 top-1/2 -translate-y-1/2 z-30">
        <button
          type="button"
          onClick={() => scrollFeed('up')}
          className="w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-[#7928CA]/70 transition-colors cursor-pointer"
          title="Previous Moment"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollFeed('down')}
          className="w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-[#7928CA]/70 transition-colors cursor-pointer"
          title="Next Moment"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>

      {/* =========================================================================
          FULL-SCREEN VERTICAL REEL / SNAP FEED (Silky TikTok Snap Scrolling)
          ========================================================================= */}
      <div
        ref={containerRef}
        onScroll={handleFeedScroll}
        className="w-full h-full overflow-y-scroll snap-y snap-mandatory overscroll-y-contain touch-pan-y scrollbar-none [-webkit-overflow-scrolling:touch]"
      >
        {filteredVideos.length === 0 ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-zinc-400 bg-[#09070F]">
            <span className="text-4xl mb-3">
              {activeTab === 'SAVED' ? '🔖' : '🎬'}
            </span>
            <h3 className="text-base font-black text-white mb-1">
              {activeTab === 'SAVED'
                ? 'No Saved Moments Yet'
                : `No moments in ${activeTab}`}
            </h3>
            <p className="text-xs text-zinc-400 max-w-xs mb-4">
              {activeTab === 'SAVED'
                ? 'Tap the bookmark icon on any moment or video to save it here for later viewing!'
                : 'Be the first creator to share your music, dance, or PK moments with Alpha Mate!'}
            </p>
            {activeTab === 'SAVED' ? (
              <button
                onClick={() => setActiveTab('FOR YOU')}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold"
              >
                Browse For You Moments
              </button>
            ) : (
              <button
                onClick={() => setCurrentScreen('upload')}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold"
              >
                Upload a Moment
              </button>
            )}
          </div>
        ) : (
          filteredVideos.map((video, index) => {
            const isFollowing = followingUserIds.includes(video.user.id);
            const isMutualFriend = isFollowing && followerUserIds.includes(video.user.id);
            const isSaved = !!savedVideoIds[video.id];
            const isActiveSlide = video.id === activeVideoId;
            const isNextSlide = activeIndex >= 0 && index === activeIndex + 1;
            const isWithinVideoWindow =
              activeIndex >= 0 ? index >= activeIndex - 1 && index <= activeIndex + 2 : index <= 1;
            const commentsList = commentsMap[video.id] || [];
            const displayCommentsCount = video.id.startsWith('vid_')
              ? (video.commentsCount || 0) + commentsList.length
              : Math.max(video.commentsCount || 0, commentsList.length);
            const displayViewsCount = Math.max(0, video.viewsCount || 0);

            // Resolve cached 0ms blob: URL for off-screen slides while locking active slide's src to prevent mid-play reload flicker
            const rawVideoUrl = safeImageSrc(video.videoUrl) || '';
            const bestCachedUrl =
              (rawVideoUrl && (cachedBlobMap[rawVideoUrl] || reelVideoCache.getPlaybackUrl(rawVideoUrl))) ||
              rawVideoUrl;
            let resolvedVideoSrc = bestCachedUrl;
            if (isActiveSlide) {
              if (
                lockedActiveSrcRef.current &&
                lockedActiveSrcRef.current.id === video.id &&
                lockedActiveSrcRef.current.rawUrl === rawVideoUrl
              ) {
                resolvedVideoSrc = lockedActiveSrcRef.current.src;
              } else {
                lockedActiveSrcRef.current = {
                  id: video.id,
                  rawUrl: rawVideoUrl,
                  src: bestCachedUrl,
                };
                resolvedVideoSrc = bestCachedUrl;
              }
            }

            return (
              <div
                key={video.id}
                data-moment-id={video.id}
                ref={(el) => {
                  if (el) {
                    slideRefsMap.current.set(video.id, el);
                  } else {
                    slideRefsMap.current.delete(video.id);
                  }
                }}
                className="relative w-full h-full shrink-0 snap-start snap-always bg-black flex items-center justify-center overflow-hidden will-change-transform [contain:layout_style_paint]"
              >
                {/* 1. MEDIA PLAYER (Video or Photo Post) */}
                <div
                  className="relative w-full h-full cursor-pointer flex items-center justify-center overflow-hidden"
                  onClick={(e) => handleVideoAreaClick(e, video)}
                >
                  {video.postType === 'post' || video.postType === 'photo' || video.postType === 'text' ? (
                    /* Rich Text Post, Single Photo, or Multi-Photo Gallery Moment */
                    (() => {
                      const galleryPhotos =
                        Array.isArray(video.photoUrls) && video.photoUrls.length > 0
                          ? video.photoUrls
                          : video.attachedPhotoUrl
                          ? [video.attachedPhotoUrl]
                          : video.postType === 'photo' && video.videoUrl
                          ? [video.videoUrl]
                          : [];
                      const currentPhotoIdx = Math.min(
                        photoSlideIndexMap[video.id] || 0,
                        Math.max(0, galleryPhotos.length - 1)
                      );
                      const activePhotoUrl = galleryPhotos[currentPhotoIdx] || '';

                      return (
                        <div
                          className={`relative w-full h-full flex items-center justify-center p-6 ${
                            activePhotoUrl
                              ? 'bg-black'
                              : video.backgroundColor
                              ? `bg-gradient-to-br ${video.backgroundColor}`
                              : 'bg-gradient-to-br from-[#4C1D95] via-[#2E1065] to-[#1E0836]'
                          }`}
                        >
                          {/* Single or Multi-Photo Display */}
                          {safeImageSrc(activePhotoUrl) && (
                            <div className="absolute inset-0 z-0 flex items-center justify-center bg-black">
                              <img
                                src={safeImageSrc(activePhotoUrl)}
                                alt={video.title}
                                loading={isActiveSlide ? 'eager' : 'lazy'}
                                decoding="async"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain sm:object-cover"
                              />
                              {video.textContent && video.isTextOnPhoto && (
                                <div className="absolute inset-0 bg-black/45 backdrop-blur-[1px]" />
                              )}
                            </div>
                          )}

                          {/* Multi-Photo Gallery Controls (Prev / Next & Dots) */}
                          {galleryPhotos.length > 1 && (
                            <>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setPhotoSlideIndexMap((prev) => ({
                                    ...prev,
                                    [video.id]: (currentPhotoIdx - 1 + galleryPhotos.length) % galleryPhotos.length,
                                  }));
                                }}
                                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer active:scale-95"
                                aria-label="Previous photo"
                              >
                                <ChevronLeft className="w-5 h-5" />
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setPhotoSlideIndexMap((prev) => ({
                                    ...prev,
                                    [video.id]: (currentPhotoIdx + 1) % galleryPhotos.length,
                                  }));
                                }}
                                className="absolute right-16 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer active:scale-95"
                                aria-label="Next photo"
                              >
                                <ChevronRight className="w-5 h-5" />
                              </button>
                              <div className="absolute top-20 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15">
                                {galleryPhotos.map((_, dotIdx) => (
                                  <span
                                    key={dotIdx}
                                    className={`h-1.5 rounded-full transition-all ${
                                      dotIdx === currentPhotoIdx ? 'w-4 bg-[#EC4899]' : 'w-1.5 bg-white/45'
                                    }`}
                                  />
                                ))}
                              </div>
                            </>
                          )}

                          {/* Text Over Photo Mode or Formatted Text-Only Post Card */}
                          {video.textContent && (!activePhotoUrl || video.isTextOnPhoto) && (
                            <div
                              className={`relative z-10 max-w-sm w-full p-6 rounded-3xl text-center shadow-2xl ${
                                video.isTextOnPhoto && activePhotoUrl
                                  ? 'bg-black/60 backdrop-blur-md border border-white/25 shadow-purple-950/50'
                                  : 'bg-transparent'
                              }`}
                            >
                              <p
                                className={`text-lg sm:text-2xl font-black text-white leading-relaxed drop-shadow-md whitespace-pre-wrap break-words ${
                                  video.fontStyle === 'serif'
                                    ? 'font-serif italic'
                                    : video.fontStyle === 'neon'
                                    ? 'font-mono text-[#F472B6] drop-shadow-[0_0_12px_#EC4899]'
                                    : video.fontStyle === 'script'
                                    ? 'font-serif tracking-wider'
                                    : 'font-sans'
                                }`}
                              >
                                {video.textContent}
                              </p>

                              {/* Music Badge on Post Card */}
                              {video.musicTitle && (
                                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#EC4899]/40 text-amber-300 text-[11px] font-bold mt-4 shadow-md">
                                  <Music className="w-3.5 h-3.5 text-[#EC4899] animate-pulse" />
                                  <span>{video.musicTitle}</span>
                                </div>
                              )}
                            </div>
                          )}

                          {!video.textContent && !activePhotoUrl && safeImageSrc(video.thumbnail) && (
                            <img
                              src={getThumbnailImageUrl(video.thumbnail, DEFAULT_AVATAR_URL)}
                              alt={video.title}
                              loading={isActiveSlide ? 'eager' : 'lazy'}
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          )}

                          {/* Ambient Gradient Scrim */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/35 pointer-events-none" />
                        </div>
                      );
                    })()
                  ) : (
                    /* Video Element: Sliding-window decoder + 0ms Blob cache + zero-rerender progress scrubber */
                    <>
                      {isWithinVideoWindow ? (
                        <video
                          key={`${video.id}_${videoRetryNonceMap[video.id] || 0}`}
                          src={resolvedVideoSrc}
                          poster={getThumbnailImageUrl(video.thumbnail, DEFAULT_AVATAR_URL)}
                          loop
                          muted={!isActiveSlide || isUserMuted || Boolean(video.musicUrl)}
                          playsInline
                          disableRemotePlayback
                          x-webkit-airplay="deny"
                          preload={
                            netPolicy.isOffline
                              ? resolvedVideoSrc.startsWith('blob:')
                                ? 'auto'
                                : 'none'
                              : isActiveSlide || isNextSlide
                              ? 'auto'
                              : 'metadata'
                          }
                          className="w-full h-full object-cover"
                          onLoadedData={(e) => {
                            if (videoErrorMap[video.id]) {
                              setVideoErrorMap((prev) => ({ ...prev, [video.id]: false }));
                            }
                            if (bufferingVideoId === video.id) {
                              setBufferingVideoId(null);
                            }
                            const vEl = e.currentTarget;
                            // Restore exact playback position after a seamless stall/blob recovery
                            const resumeAt = resumeTimeMapRef.current.get(video.id);
                            if (resumeAt && resumeAt > 0.15) {
                              resumeTimeMapRef.current.delete(video.id);
                              try {
                                vEl.currentTime = Math.min(
                                  resumeAt,
                                  Number.isFinite(vEl.duration) && vEl.duration > 1 ? vEl.duration - 0.5 : resumeAt
                                );
                              } catch {
                                // ignore seek error
                              }
                            }
                            const st = playbackStateRef.current;
                            if (
                              st.activeVideoId === video.id &&
                              !st.isCoveredByStory &&
                              !st.activeManualPause &&
                              vEl.paused
                            ) {
                              safePlayVideo(vEl, st.isUserMuted || Boolean(video.musicUrl), video.id);
                            }
                          }}
                          onCanPlay={(e) => {
                            if (bufferingVideoId === video.id) {
                              setBufferingVideoId(null);
                            }
                            const vEl = e.currentTarget;
                            const st = playbackStateRef.current;
                            if (
                              st.activeVideoId === video.id &&
                              !st.isCoveredByStory &&
                              !st.activeManualPause &&
                              vEl.paused
                            ) {
                              safePlayVideo(vEl, st.isUserMuted || Boolean(video.musicUrl), video.id);
                            }
                          }}
                          onPlaying={() => {
                            if (bufferingVideoId === video.id) {
                              setBufferingVideoId(null);
                            }
                            if (watchdogStateRef.current.id === video.id) {
                              watchdogStateRef.current.stuckMs = 0;
                              watchdogStateRef.current.nudged = false;
                            }
                          }}
                          onWaiting={() => {
                            if (!isActiveSlide) return;
                            setBufferingVideoId(video.id);
                          }}
                          onError={() => {
                            if (bufferingVideoId === video.id) setBufferingVideoId(null);
                            // Auto-recover once cleanly on transient mobile hiccup before showing Retry button
                            const retries = autoRetryCountRef.current.get(video.id) || 0;
                            if (isActiveSlide && retries < 1 && !netPolicy.isOffline) {
                              autoRetryCountRef.current.set(video.id, retries + 1);
                              if (lockedActiveSrcRef.current?.id === video.id) {
                                lockedActiveSrcRef.current = null;
                              }
                              setVideoRetryNonceMap((prev) => ({
                                ...prev,
                                [video.id]: (prev[video.id] || 0) + 1,
                              }));
                              return;
                            }
                            setVideoErrorMap((prev) => ({ ...prev, [video.id]: true }));
                          }}
                          onTimeUpdate={(e) => {
                            if (!isActiveSlide) return;
                            const vEl = e.currentTarget;
                            // Directly update bottom progress bar DOM width -> ZERO React re-renders during playback!
                            const fillEl = progressFillRefsMap.current.get(video.id);
                            if (fillEl && Number.isFinite(vEl.duration) && vEl.duration > 0) {
                              const pct = Math.min(100, (vEl.currentTime / vEl.duration) * 100);
                              fillEl.style.width = `${pct.toFixed(2)}%`;
                              fillEl.style.opacity = '1';
                            }
                            if (bufferingVideoId === video.id) {
                              setBufferingVideoId(null);
                            }
                          }}
                          onPlay={() => {
                            if (isActiveSlide && !viewedReelIdsRef.current.has(video.id)) {
                              viewedReelIdsRef.current.add(video.id);
                              incrementReelViews(video.id).catch(() => {});
                            }
                          }}
                          ref={(el) => {
                            if (el) {
                              videoRefsMap.current.set(video.id, el);
                              if (!isActiveSlide) {
                                el.muted = true;
                                if (!el.paused) el.pause();
                              } else {
                                const st = playbackStateRef.current;
                                if (!st.isCoveredByStory && !st.activeManualPause && el.readyState >= 2 && el.paused) {
                                  safePlayVideo(el, st.isUserMuted || Boolean(video.musicUrl), video.id);
                                }
                              }
                            } else {
                              const prevEl = videoRefsMap.current.get(video.id);
                              if (prevEl) {
                                prevEl.muted = true;
                                prevEl.pause();
                              }
                              videoRefsMap.current.delete(video.id);
                            }
                          }}
                        />
                      ) : (
                        <img
                          src={getThumbnailImageUrl(video.thumbnail, DEFAULT_AVATAR_URL)}
                          alt={video.title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      )}

                      {/* Subtle Buffering Spinner when network pauses mid-stream */}
                      {isActiveSlide && bufferingVideoId === video.id && !videoErrorMap[video.id] && (
                        <div className="absolute z-20 pointer-events-none w-12 h-12 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center">
                          <Loader2 className="w-6 h-6 text-[#EC4899] animate-spin" />
                        </div>
                      )}

                      {/* Video Retry Overlay on Transient Mobile Network Error */}
                      {isActiveSlide && videoErrorMap[video.id] && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            autoRetryCountRef.current.set(video.id, 0);
                            if (lockedActiveSrcRef.current?.id === video.id) {
                              lockedActiveSrcRef.current = null;
                            }
                            setVideoErrorMap((prev) => ({ ...prev, [video.id]: false }));
                            setVideoRetryNonceMap((prev) => ({
                              ...prev,
                              [video.id]: (prev[video.id] || 0) + 1,
                            }));
                          }}
                          className="absolute z-20 flex flex-col items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-black/75 backdrop-blur-md border border-white/20 text-white shadow-xl cursor-pointer"
                        >
                          <RefreshCw className="w-6 h-6 text-[#EC4899]" />
                          <span className="text-xs font-bold">Tap to Retry Video</span>
                        </button>
                      )}

                      {/* Offline notice only when offline AND video is not in local cache */}
                      {isActiveSlide &&
                        !videoErrorMap[video.id] &&
                        netPolicy.isOffline &&
                        !resolvedVideoSrc.startsWith('blob:') && (
                          <div className="absolute z-20 pointer-events-none flex flex-col items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-black/70 backdrop-blur-md border border-white/20 text-white shadow-xl">
                            <span className="text-xs font-semibold">Offline — Waiting for connection</span>
                          </div>
                        )}

                      {/* Subtle Sleek Video Progress Bar at Bottom Edge (DOM-ref updated, zero React re-renders) */}
                      {isActiveSlide && (
                        <div className="absolute inset-x-0 bottom-0 z-30 h-[2.5px] bg-white/15 pointer-events-none">
                          <div
                            ref={(el) => {
                              if (el) {
                                progressFillRefsMap.current.set(video.id, el);
                              } else {
                                progressFillRefsMap.current.delete(video.id);
                              }
                            }}
                            className="h-full bg-gradient-to-r from-[#A855F7] to-[#EC4899] transition-[width] duration-150 opacity-0"
                            style={{ width: '0%' }}
                          />
                        </div>
                      )}
                    </>
                  )}

                  {/* Measured Bottom & Top Scrims for TikTok-clean legibility without darkening the video */}
                  <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/55 to-transparent pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />

                  {/* Play / Pause Ripple Indicator when tapped */}
                  {showPlayPauseRipple?.id === video.id && (
                    <div className="absolute z-20 pointer-events-none w-20 h-20 rounded-full bg-black/55 backdrop-blur-md flex items-center justify-center border border-white/20 animate-ping">
                      {showPlayPauseRipple.playing ? (
                        <Play className="w-9 h-9 text-white fill-white ml-1" />
                      ) : (
                        <Pause className="w-9 h-9 text-white fill-white" />
                      )}
                    </div>
                  )}

                  {/* Double-Tap Flying Heart Burst */}
                  {heartBurst && (
                    <div
                      className="absolute z-30 pointer-events-none animate-bounce"
                      style={{ left: heartBurst.x - 28, top: heartBurst.y - 28 }}
                    >
                      <Heart className="w-16 h-16 fill-[#EC4899] text-[#EC4899] drop-shadow-[0_0_20px_#EC4899]" />
                    </div>
                  )}
                </div>

                {/* 2. CLEAN TIKTOK RIGHT ACTION RAIL (Anchored Right Above Lower Navigation)
                    Top-to-bottom: '+' Upload Button -> Creator Avatar -> Like -> Comment -> Gift -> Share -> Save -> More -> Spinning Disc */}
                <div className="absolute right-2 sm:right-3 bottom-3 sm:bottom-4 z-30 flex flex-col items-center gap-2 sm:gap-2.5">
                  {/* '+' Upload / Create Button placed cleanly just above the Creator Profile Picture */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowCreateMenuModal(true);
                    }}
                    aria-label="Upload Video, Photo, Post or Story"
                    title="Upload Video, Photo, Post or Story"
                    className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#7928CA] via-[#EC4899] to-[#F59E0B] p-[1.5px] shadow-lg shadow-[#EC4899]/35 hover:scale-105 active:scale-95 transition-transform cursor-pointer mb-1"
                  >
                    <div className="w-full h-full rounded-full bg-black/55 backdrop-blur-md flex items-center justify-center text-white">
                      <Plus className="w-5 h-5 stroke-[2.75]" />
                    </div>
                  </button>

                  {/* Creator Avatar & Follow Button */}
                  <div className="relative mb-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openPublicUserProfile(video.user);
                      }}
                      className="w-11 h-11 rounded-full p-[2px] bg-gradient-to-tr from-[#7928CA] to-[#EC4899] shadow-lg shadow-black/50 cursor-pointer block hover:scale-105 transition-transform"
                      title={`View ${video.user.displayName}'s profile`}
                    >
                      <img
                        src={safeImageSrc(video.user.avatar, DEFAULT_AVATAR_URL)}
                        alt=""
                        referrerPolicy="no-referrer"
                        onError={(e) => handleAvatarImgError(e)}
                        className="w-full h-full rounded-full object-cover bg-zinc-900"
                      />
                    </button>
                    {video.user.id !== currentUser.id && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleFollow(video.user);
                        }}
                        className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-90 cursor-pointer ${
                          isMutualFriend
                            ? 'bg-emerald-500 text-white border border-emerald-200/70'
                            : isFollowing
                            ? 'bg-zinc-800 text-zinc-200 border border-white/25'
                            : 'bg-[#EC4899] text-white hover:scale-110 shadow-[#EC4899]/50'
                        }`}
                        title={isMutualFriend ? 'Friends' : isFollowing ? 'Following' : 'Follow'}
                      >
                        {isFollowing ? (
                          <Check className="w-3 h-3 stroke-[3]" />
                        ) : (
                          <Plus className="w-3.5 h-3.5 stroke-[3]" />
                        )}
                      </button>
                    )}
                  </div>

                  {/* 1. Like Button (Real-Time Count) */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLikeVideo(video.id);
                    }}
                    className="flex flex-col items-center min-w-[44px] active:scale-110 transition-transform cursor-pointer"
                    title={video.isLiked ? 'Unlike' : 'Like'}
                  >
                    <Heart
                      className={`w-7 h-7 transition-colors drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] ${
                        video.isLiked
                          ? 'fill-[#EC4899] text-[#EC4899] drop-shadow-[0_0_12px_#EC4899]'
                          : 'text-white'
                      }`}
                    />
                    <span className="text-[11px] font-extrabold text-white mt-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] tabular-nums">
                      {video.likes >= 1000 ? `${(video.likes / 1000).toFixed(1)}k` : video.likes}
                    </span>
                  </button>

                  {/* 2. Comment Button (Real-Time Count) */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowCommentsVideoId(video.id);
                    }}
                    className="flex flex-col items-center min-w-[44px] active:scale-110 transition-transform cursor-pointer"
                    title="Comments"
                  >
                    <MessageCircle className="w-7 h-7 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]" />
                    <span className="text-[11px] font-extrabold text-white mt-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] tabular-nums">
                      {displayCommentsCount >= 1000
                        ? `${(displayCommentsCount / 1000).toFixed(1)}k`
                        : displayCommentsCount.toLocaleString()}
                    </span>
                  </button>

                  {/* 3. Virtual Gift Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setGiftTargetPost(video);
                    }}
                    className="flex flex-col items-center min-w-[44px] active:scale-110 transition-transform cursor-pointer"
                    title="Send Virtual Gift"
                  >
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#7928CA] to-[#EC4899] p-[1.5px] shadow-md shadow-[#EC4899]/35">
                      <div className="w-full h-full rounded-full bg-[#180A28]/90 flex items-center justify-center">
                        <GiftIcon className="w-4.5 h-4.5 text-amber-300" />
                      </div>
                    </div>
                    <span className="text-[10px] font-extrabold text-amber-300 mt-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                      Gift
                    </span>
                  </button>

                  {/* 4. Share Button (Real-Time Count) */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleShare(video);
                    }}
                    className="flex flex-col items-center min-w-[44px] active:scale-110 transition-transform cursor-pointer"
                    title="Share Video"
                  >
                    <Share2 className="w-6 h-6 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]" />
                    <span className="text-[11px] font-extrabold text-white mt-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] tabular-nums">
                      {video.sharesCount >= 1000
                        ? `${(video.sharesCount / 1000).toFixed(1)}k`
                        : video.sharesCount}
                    </span>
                  </button>

                  {/* 5. Save Video (Bookmark) Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleSaveVideo(video);
                    }}
                    className="flex flex-col items-center min-w-[44px] active:scale-110 transition-transform cursor-pointer"
                    title={isSaved ? 'Remove from Saved' : 'Save Video'}
                  >
                    <Bookmark
                      className={`w-6 h-6 transition-colors drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] ${
                        isSaved
                          ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_10px_#F59E0B]'
                          : 'text-white'
                      }`}
                    />
                    <span className="text-[10px] font-bold text-white/90 mt-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                      {isSaved ? 'Saved' : 'Save'}
                    </span>
                  </button>

                  {/* 6. More Options Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setThreeDotsVideo(video);
                    }}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white/90 hover:text-white active:scale-110 transition-transform cursor-pointer"
                    title="Download & More Actions"
                    aria-label="More options"
                  >
                    <MoreVertical className="w-5 h-5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]" />
                  </button>

                  {/* Rotating Music Disc at very bottom of rail */}
                  <div className="w-9 h-9 rounded-full bg-black/75 border-2 border-zinc-700/90 flex items-center justify-center animate-spin [animation-duration:6s] shadow-lg">
                    <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center">
                      <Music className="w-2.5 h-2.5 text-white" />
                    </div>
                  </div>
                </div>

                {/* 3. CLEAN TIKTOK BOTTOM-LEFT OVERLAY (Right Above Lower Navigation)
                    Name/Handle + Views -> Caption & Tags -> Music Track at bottom */}
                <div className="absolute left-3 sm:left-4 right-[72px] sm:right-20 bottom-3 sm:bottom-4 z-20 flex flex-col gap-1 text-left pointer-events-auto">
                  {/* Creator Handle + Live Views */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openPublicUserProfile(video.user);
                      }}
                      className="text-[15px] font-black text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)] flex items-center gap-1 hover:text-[#F472B6] transition-colors cursor-pointer"
                    >
                      @{video.user.username}
                    </button>
                    <VerificationTicks
                      isAccountVerified={Boolean(video.user.isAccountVerified || video.user.greenTick)}
                      isBlueTickVerified={Boolean(video.user.isVerified)}
                      size="sm"
                    />
                    {video.user.vipTier > 0 && (
                      <span className="inline-flex items-center gap-0.5 text-amber-300 text-[10px] font-extrabold drop-shadow">
                        <Crown className="w-2.5 h-2.5" />
                        <span>VIP {video.user.vipTier}</span>
                      </span>
                    )}
                    <span className="text-[11px] text-white/75 font-medium drop-shadow">·</span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-white/85 font-semibold drop-shadow tabular-nums">
                      <Eye className="w-3 h-3 text-white/80" />
                      {displayViewsCount >= 1000
                        ? `${(displayViewsCount / 1000).toFixed(1)}k`
                        : displayViewsCount.toLocaleString()}
                    </span>
                  </div>

                  {/* Caption / Description */}
                  {(video.description || video.title) && (
                    <p className="text-xs sm:text-[13px] font-medium text-white/95 drop-shadow-[0_1px_5px_rgba(0,0,0,0.9)] leading-snug line-clamp-2 max-w-sm">
                      {video.description || video.title}
                    </p>
                  )}

                  {/* Hashtags (quiet inline) */}
                  {video.tags && video.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {video.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-bold text-white/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Music Audio Track Row (Anchored cleanly right above lower navigation) */}
                  <div className="flex items-center gap-1.5 mt-0.5 text-[11.5px] text-white/90 font-semibold drop-shadow-[0_1px_5px_rgba(0,0,0,0.95)] max-w-[270px]">
                    <Music className="w-3.5 h-3.5 text-white shrink-0" />
                    <span className="truncate">
                      {video.musicTitle
                        ? `${video.musicTitle} · ${video.musicArtist || video.user.displayName}`
                        : `Original Sound · ${video.user.displayName}`}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* =========================================================================
          THREE DOTS ACTION DRAWER (Video Download, Save, Link, Report)
          ========================================================================= */}
      {threeDotsVideo && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex flex-col justify-end animate-in fade-in duration-150">
          <div className="flex-1" onClick={() => setThreeDotsVideo(null)} />

          <div className="w-full max-w-md mx-auto rounded-t-3xl bg-[#140C26] border-t border-[#A855F7]/35 p-5 pb-8 shadow-2xl animate-in slide-in-from-bottom duration-200">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-[#A855F7]/40">
                  <img
                    src={safeImageSrc(threeDotsVideo.user.avatar, DEFAULT_AVATAR_URL)}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-xs font-black text-white truncate max-w-[200px]">
                    {threeDotsVideo.title}
                  </h4>
                  <span className="text-[10px] text-zinc-400">
                    by @{threeDotsVideo.user.username}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setThreeDotsVideo(null)}
                className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Download Progress Bar if active */}
            {isDownloading && (
              <div className="my-3 p-3 rounded-2xl bg-black/40 border border-[#A855F7]/30">
                <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                  <span className="text-zinc-200 flex items-center gap-1.5">
                    <Download className="w-3.5 h-3.5 text-[#EC4899] animate-bounce" />
                    Downloading Video...
                  </span>
                  <span className="text-[#C084FC]">{downloadProgress}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] transition-all duration-200 rounded-full"
                    style={{ width: `${downloadProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Action Items List */}
            <div className="space-y-2 mt-4">
              {/* Option 1: Download Video */}
              <button
                disabled={isDownloading}
                onClick={() => handleDownloadVideo(threeDotsVideo)}
                className="w-full py-3 px-4 rounded-2xl bg-[#1D1138] hover:bg-[#28184C] border border-[#A855F7]/30 flex items-center justify-between transition-colors cursor-pointer disabled:opacity-50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white">
                    <Download className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <span className="text-xs font-black text-white block">Download Video</span>
                    <span className="text-[10px] text-zinc-400">Save directly to your phone/device gallery</span>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                  HD Quality
                </span>
              </button>

              {/* Option 2: Save / Bookmark Video */}
              <button
                onClick={() => {
                  handleToggleSaveVideo(threeDotsVideo);
                  setThreeDotsVideo(null);
                }}
                className="w-full py-3 px-4 rounded-2xl bg-[#1D1138] hover:bg-[#28184C] border border-white/10 flex items-center gap-3 transition-colors cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
                  <Bookmark className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-black text-white block">
                    {savedVideoIds[threeDotsVideo.id] ? 'Remove from Saved' : 'Save Video to Collection'}
                  </span>
                  <span className="text-[10px] text-zinc-400">Bookmark to view later anytime in the Saved tab</span>
                </div>
              </button>

              {/* Option 3: Copy Link */}
              <button
                onClick={async () => {
                  await copyToClipboard(window.location.href);
                  showToast('Video link copied to clipboard! 🔗');
                  setThreeDotsVideo(null);
                }}
                className="w-full py-3 px-4 rounded-2xl bg-[#1D1138] hover:bg-[#28184C] border border-white/10 flex items-center gap-3 transition-colors cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center">
                  <Link2 className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-black text-white block">Copy Link</span>
                  <span className="text-[10px] text-zinc-400">Share with friends on external apps</span>
                </div>
              </button>

              {/* Option 4: Not Interested */}
              <button
                onClick={() => {
                  showToast('We will show fewer moments like this.');
                  setThreeDotsVideo(null);
                  scrollFeed('down');
                }}
                className="w-full py-3 px-4 rounded-2xl bg-[#1D1138] hover:bg-[#28184C] border border-white/10 flex items-center gap-3 transition-colors cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-zinc-700/30 text-zinc-300 flex items-center justify-center">
                  <Slash className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-black text-white block">Not Interested</span>
                  <span className="text-[10px] text-zinc-400">Hide similar moments from your feed</span>
                </div>
              </button>

              {/* Option 5: Report */}
              <button
                onClick={() => {
                  showToast('Thank you. Moment submitted for safety review.');
                  setThreeDotsVideo(null);
                }}
                className="w-full py-3 px-4 rounded-2xl bg-[#1D1138] hover:bg-[#28184C] border border-rose-500/20 flex items-center gap-3 transition-colors cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
                  <Flag className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-black text-rose-300 block">Report Moment</span>
                  <span className="text-[10px] text-zinc-400">Report inappropriate or spam content</span>
                </div>
              </button>

              {/* Option 6: Delete Reel (Strictly for Owner) */}
              {(threeDotsVideo.user.id === currentUser.id ||
                (auth.currentUser && threeDotsVideo.user.id === auth.currentUser.uid)) && (
                <button
                  onClick={() => {
                    const target = threeDotsVideo;
                    setThreeDotsVideo(null);
                    setShowDeleteConfirmModal(target);
                  }}
                  className="w-full py-3 px-4 rounded-2xl bg-rose-950/60 hover:bg-rose-900/70 border border-rose-500/40 flex items-center gap-3 transition-colors cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-rose-600/30 text-rose-300 flex items-center justify-center">
                    <Trash2 className="w-4 h-4 text-rose-400" />
                  </div>
                  <div className="text-left">
                    <span className="text-xs font-black text-rose-300 block">Delete Reel (Cloudflare R2)</span>
                    <span className="text-[10px] text-rose-400/80">Permanently remove video and metadata</span>
                  </div>
                </button>
              )}
            </div>

            <button
              onClick={() => setThreeDotsVideo(null)}
              className="mt-4 w-full py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 text-zinc-300 text-xs font-bold cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          CONFIRM DELETE REEL MODAL (Permanent Cloudflare R2 & Firestore Deletion)
          ========================================================================= */}
      {showDeleteConfirmModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-sm rounded-3xl bg-[#170E28] border border-rose-500/30 p-5 shadow-2xl text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-rose-600/20 text-rose-400 mx-auto flex items-center justify-center border border-rose-500/30">
              <AlertTriangle className="w-7 h-7" />
            </div>

            <div>
              <h3 className="text-base font-black text-white">Delete This Reel?</h3>
              <p className="text-xs text-zinc-300 mt-1.5 leading-relaxed">
                This will permanently delete the video file from <strong className="text-amber-300">Cloudflare R2 Object Storage</strong> and remove its record from Cloud Firestore.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                disabled={isDeletingReel}
                onClick={() => setShowDeleteConfirmModal(null)}
                className="py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-300 text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isDeletingReel}
                onClick={async () => {
                  if (!showDeleteConfirmModal) return;
                  setIsDeletingReel(true);
                  try {
                    showToast('Deleting video from Cloudflare R2...');
                    await deleteVideoPost(showDeleteConfirmModal.id, showDeleteConfirmModal.videoKey);
                    showToast('Reel deleted from R2 and Moments! 🗑️');
                    setShowDeleteConfirmModal(null);
                  } catch (err: any) {
                    showToast(`Deletion failed: ${err?.message || 'Error'}`);
                  } finally {
                    setIsDeletingReel(false);
                  }
                }}
                className="py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white text-xs font-black shadow-lg shadow-rose-900/40 transition-all cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{isDeletingReel ? 'Deleting...' : 'Delete Now'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          COMMENTS BOTTOM SHEET DRAWER (Keyboard-aware, zero layout shift)
          ========================================================================= */}
      {showCommentsVideoId && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex flex-col justify-end animate-in fade-in duration-150"
          style={{ paddingBottom: 'var(--app-keyboard-inset, 0px)' }}
        >
          <div className="flex-1 min-h-[40px]" onClick={() => setShowCommentsVideoId(null)} />

          <div
            className="w-full max-w-md mx-auto rounded-t-3xl bg-[#130B24] border-t border-[#A855F7]/35 px-4 pt-3.5 pb-[max(14px,var(--app-safe-bottom,0px))] shadow-2xl flex flex-col animate-in slide-in-from-bottom duration-200"
            style={{ maxHeight: 'calc(100dvh - var(--app-keyboard-inset, 0px) - 72px)' }}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-sm font-black text-white uppercase tracking-wider">
                Comments ({(commentsMap[showCommentsVideoId] || []).length})
              </h3>
              <button
                onClick={() => setShowCommentsVideoId(null)}
                className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Comments List */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3">
              {(commentsMap[showCommentsVideoId] || []).length === 0 ? (
                <div className="text-center py-8 text-xs text-zinc-400">
                  No comments yet. Be the first to share your thoughts!
                </div>
              ) : (
                (commentsMap[showCommentsVideoId] || []).map((comm) => (
                  <div key={comm.id} className="flex items-start gap-2.5 text-xs">
                    <div className="w-7 h-7 rounded-full bg-[#241744] flex items-center justify-center font-bold text-[#C084FC] shrink-0 border border-purple-500/30">
                      {comm.user[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-bold text-white truncate">{comm.user}</span>
                          <span className="text-[10px] text-zinc-500 shrink-0">{comm.time}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const handle = `@${comm.user.replace(/\s+/g, '')}`;
                            setReplyingToComment({ user: comm.user, text: comm.text });
                            setInputComment((prev) =>
                              prev.toLowerCase().startsWith(handle.toLowerCase()) ? prev : `${handle} ${prev}`.trimStart()
                            );
                            window.setTimeout(() => commentInputRef.current?.focus(), 40);
                          }}
                          className="inline-flex items-center gap-1 text-[10px] font-bold text-purple-300 hover:text-white px-2 py-0.5 rounded-full bg-white/5 hover:bg-purple-500/25 transition-colors cursor-pointer shrink-0"
                        >
                          <Reply className="w-2.5 h-2.5" />
                          <span>Reply</span>
                        </button>
                      </div>
                      <p className="text-zinc-100 mt-0.5 leading-relaxed break-words">
                        {splitTextWithMentions(comm.text).map((seg, i) =>
                          seg.isMention ? (
                            <span key={i} className="text-cyan-300 font-bold">
                              {seg.text}
                            </span>
                          ) : (
                            <React.Fragment key={i}>{seg.text}</React.Fragment>
                          )
                        )}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {replyingToComment && (
              <div className="flex items-center justify-between gap-2 px-3 py-1.5 mb-2 rounded-xl bg-purple-950/80 border border-purple-400/30 text-[11px] text-purple-100">
                <span className="truncate">
                  Replying to <b className="text-cyan-300">@{replyingToComment.user.replace(/\s+/g, '')}</b>:{' '}
                  <span className="text-zinc-300">{replyingToComment.text.slice(0, 42)}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setReplyingToComment(null)}
                  className="text-zinc-400 hover:text-white cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {showCommentEmoji && (
              <div className="mb-2">
                <EmojiPickerPopover
                  onSelect={(emoji) => {
                    setInputComment((prev) => prev + emoji);
                    commentInputRef.current?.focus();
                  }}
                  onClose={() => setShowCommentEmoji(false)}
                />
              </div>
            )}

            {/* Comment Input with Auto-Correct & Emoji Picker */}
            <form
              onSubmit={handleAddComment}
              className="pt-2 flex items-center gap-2 border-t border-white/10"
            >
              <button
                type="button"
                onClick={() => setShowCommentEmoji((prev) => !prev)}
                className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                  showCommentEmoji
                    ? 'bg-purple-600/30 border-purple-400 text-amber-300'
                    : 'bg-[#1C1236] border-white/15 text-zinc-300 hover:text-white'
                }`}
                title="Insert Emoji"
              >
                <Smile className="w-4 h-4" />
              </button>
              <input
                ref={commentInputRef}
                {...NATIVE_CHAT_INPUT_PROPS}
                placeholder={
                  replyingToComment
                    ? `Reply to @${replyingToComment.user.replace(/\s+/g, '')}...`
                    : 'Write a comment or @mention...'
                }
                value={inputComment}
                onChange={(e) => setInputComment(e.target.value)}
                onKeyDown={preventSubmitWhileComposing}
                className="flex-1 h-10 px-4 rounded-full bg-[#241645] border border-purple-400/35 text-white placeholder-zinc-400 text-sm font-medium caret-pink-400 focus:outline-none focus:border-[#EC4899]"
              />
              <button
                type="submit"
                disabled={!inputComment.trim()}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white disabled:opacity-40 shadow-md cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          VIRTUAL GIFT SENDING DRAWER
          ========================================================================= */}
      {giftTargetPost && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex flex-col justify-end animate-in fade-in duration-150">
          <div className="flex-1" onClick={() => setGiftTargetPost(null)} />

          <div className="w-full max-w-md mx-auto rounded-t-3xl bg-[#140C26] border-t border-[#A855F7]/35 p-5 pb-6 shadow-2xl animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <h3 className="text-sm font-black text-white">
                  Send Gift to @{giftTargetPost.user.username}
                </h3>
                <span className="text-xs text-amber-300 font-bold">
                  💰 {formatGiftNumber(coins)} Coins Available
                </span>
              </div>
              <button
                onClick={() => setGiftTargetPost(null)}
                className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {publishedCatalogGifts.length > 0 && <GiftCacheBar gifts={publishedCatalogGifts} />}

            {publishedCatalogGifts.length === 0 ? (
              <div className="py-10 px-4 text-center">
                <p className="text-xs font-bold text-white">No Gifts Available Yet</p>
                <p className="text-[11px] text-zinc-400 mt-1">
                  New gifts added by Admin will appear here automatically.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-2.5 py-4 max-h-64 overflow-y-auto">
                {publishedCatalogGifts.map((g) => {
                const giftCost = g.costInCoins ?? g.coins;
                const handleSendMomentGift = () => {
                  if (coins < giftCost) {
                    showToast(`Insufficient coins! You need ${giftCost.toLocaleString()} Coins.`);
                    return;
                  }
                  const sent = sendLiveGift(g, giftTargetPost.user.id, 1, giftTargetPost.user.displayName, {
                    context: 'moments',
                    reelId: giftTargetPost.id,
                  });
                  if (!sent) {
                    showToast('Gift could not be sent. Please try again.');
                    return;
                  }
                  setActiveMomentGift({
                    id: `moment_gift_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
                    gift: g,
                    senderName: currentUser.displayName,
                    senderAvatar: currentUser.avatar,
                    senderVipTier: currentUser.vipTier ?? 0,
                    recipientName: giftTargetPost.user.displayName,
                    comboCount: 1,
                    quantity: 1,
                    timestamp: Date.now(),
                  });
                  setGiftTargetPost(null);
                  showToast(`Sent ${g.name} to @${giftTargetPost.user.username}! ✨`);
                };
                return (
                  <div
                    key={g.id}
                    role="button"
                    tabIndex={0}
                    onClick={handleSendMomentGift}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSendMomentGift();
                      }
                    }}
                    className="relative p-3 rounded-2xl bg-[#1E1238] border border-white/10 hover:border-[#EC4899] flex flex-col items-center justify-center cursor-pointer transition-all active:scale-95 shadow-md group"
                  >
                    {g.advancedConfig?.format && (
                      <span className="absolute -top-1.5 -left-1 px-1 rounded bg-emerald-600/90 text-[6.5px] font-black text-white uppercase shadow">
                        {g.advancedConfig.format}
                      </span>
                    )}
                    <GiftIconImage
                      gift={g}
                      className="w-10 h-10 object-contain mb-1 group-hover:scale-105 transition-transform drop-shadow"
                      emojiClassName="text-2xl mb-1 group-hover:scale-110 transition-transform"
                    />
                    <span className="text-[10px] font-bold text-white truncate max-w-full">
                      {g.name}
                    </span>
                    <span className="text-[10px] text-amber-400 font-black mt-0.5">
                      {giftCost.toLocaleString()} 💰
                    </span>
                    <GiftCacheBadge gift={g} />
                  </div>
                );
              })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Story Viewer Modal */}
      {(viewingStoryFriend || isViewingMyStory) && (
        <StoryViewerModal
          friend={viewingStoryFriend}
          isMyStory={isViewingMyStory}
          currentUser={currentUser}
          myStories={myStories}
          allFriends={friendStories}
          onClose={() => {
            setViewingStoryFriend(null);
            setIsViewingMyStory(false);
          }}
          onOpenLiveStream={(streamId) => {
            const stream = liveStreams.find((s) => s.id === streamId);
            if (stream) openLiveStream(stream);
          }}
          onToggleLike={toggleLikeStory}
          onReact={reactToStory}
          onOpenCreateStory={() => setShowCreateStoryModal(true)}
        />
      )}

      {/* Create Story Modal */}
      {showCreateStoryModal && (
        <CreateStoryModal
          currentUser={currentUser}
          onClose={() => setShowCreateStoryModal(false)}
          onSubmit={(newStory) => {
            addMyStory(newStory);
            showToast('Story posted successfully! 🌟 (Active for 24h)');
          }}
        />
      )}

      {/* Corner '+' Creation Sheet (All 4 Options: Story, Post, Photo, Video) */}
      {showCreateMenuModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-150"
          onClick={() => setShowCreateMenuModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#140C26] border border-[#A855F7]/35 p-5 pb-[max(24px,var(--app-safe-bottom,0px))] shadow-2xl space-y-3"
          >
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <div>
                <h3 className="text-sm font-black text-white">Create Moment</h3>
                <p className="text-[11px] text-zinc-400">Choose what you want to share</p>
              </div>
              <button
                type="button"
                onClick={() => setShowCreateMenuModal(false)}
                aria-label="Close create options"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {/* 1. Add Story */}
              <button
                type="button"
                onClick={() => {
                  setShowCreateMenuModal(false);
                  setShowCreateStoryModal(true);
                }}
                className="p-3.5 rounded-2xl bg-gradient-to-br from-[#EC4899]/20 to-[#06B6D4]/20 border border-[#EC4899]/40 hover:border-[#EC4899] text-left space-y-1.5 cursor-pointer active:scale-95 transition-all"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#EC4899] to-[#06B6D4] flex items-center justify-center text-white shadow-md">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="text-xs font-black text-white">Add Story</div>
                <div className="text-[10px] text-zinc-400">Share a 24-hour status story</div>
              </button>

              {/* 2. Write Post */}
              <button
                type="button"
                onClick={() => {
                  setShowCreateMenuModal(false);
                  openUploadScreen('post');
                }}
                className="p-3.5 rounded-2xl bg-gradient-to-br from-[#7928CA]/20 to-[#A855F7]/20 border border-[#A855F7]/40 hover:border-[#A855F7] text-left space-y-1.5 cursor-pointer active:scale-95 transition-all"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7928CA] to-[#A855F7] flex items-center justify-center text-white shadow-md">
                  <Edit3 className="w-4 h-4" />
                </div>
                <div className="text-xs font-black text-white">Write Post</div>
                <div className="text-[10px] text-zinc-400">Text card, music &amp; backdrop</div>
              </button>

              {/* 3. Photo Moment */}
              <button
                type="button"
                onClick={() => {
                  setShowCreateMenuModal(false);
                  openUploadScreen('photo');
                }}
                className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-500/15 to-orange-500/15 border border-amber-400/35 hover:border-amber-400 text-left space-y-1.5 cursor-pointer active:scale-95 transition-all"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white shadow-md">
                  <Camera className="w-4 h-4" />
                </div>
                <div className="text-xs font-black text-white">Snap / Photo</div>
                <div className="text-[10px] text-zinc-400">Capture or share a photo</div>
              </button>

              {/* 4. Upload / Record Video */}
              <button
                type="button"
                onClick={() => {
                  setShowCreateMenuModal(false);
                  openUploadScreen('gallery');
                }}
                className="p-3.5 rounded-2xl bg-gradient-to-br from-emerald-500/15 to-cyan-500/15 border border-emerald-400/35 hover:border-emerald-400 text-left space-y-1.5 cursor-pointer active:scale-95 transition-all"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-white shadow-md">
                  <Video className="w-4 h-4" />
                </div>
                <div className="text-xs font-black text-white">Upload Video</div>
                <div className="text-[10px] text-zinc-400">Upload reel or record clip</div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
