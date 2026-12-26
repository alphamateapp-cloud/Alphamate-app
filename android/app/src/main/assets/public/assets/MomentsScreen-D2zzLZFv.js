import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { Lt as subscribeToReelComments, Mt as incrementReelViews, _ as useApp, an as formatGiftNumber, c as copyToClipboard, jt as incrementReelShares, kt as addReelComment } from "./index-CcWP2ids.js";
import { CreateStoryModal } from "./CreateStoryModal-hvQ63Ykq.js";
import { StoryViewerModal } from "./StoryViewerModal-ohooos0g.js";
import { r as VerificationTicks } from "./VerificationTicks-BuG6vyMQ.js";
import { i as handleAvatarImgError, l as useSmartNetworkMode, o as safeImageSrc, r as getThumbnailImageUrl, t as DEFAULT_AVATAR_URL } from "./imageHd-D9_FUHqa.js";
import { F as Smile, Ht as LoaderCircle, Jn as ChevronRight, Kt as Link2, Mt as MessageCircle, P as Sparkles, S as TriangleAlert, St as Music, Tn as Download, X as Share2, Xn as ChevronDown, Yn as ChevronLeft, Zn as Check, ar as Bookmark, bt as Pause, ct as RefreshCw, d as Video, et as Send, jn as Crown, l as VolumeX, mt as Play, on as Gift, ot as Reply, pn as Flag, pt as Plus, qn as ChevronUp, r as X, tn as Heart, tr as Camera, u as Volume2, w as Trash2, wn as EllipsisVertical, xn as Eye, yt as PenLine, z as Slash } from "./vendor-icons-DBNWhXIh.js";
import { d as auth } from "./firebase-CLsra1_k.js";
import { i as GiftAnimationOverlay, n as GiftCacheBar, r as GiftIconImage, t as GiftCacheBadge } from "./GiftBoxMedia-C4P7ntaC.js";
import { a as EmojiPickerPopover, i as splitTextWithMentions, n as preventSubmitWhileComposing, r as applyChatAutoCorrect, t as NATIVE_CHAT_INPUT_PROPS } from "./nativeKeyboardProps-Dj7IrsAX.js";
// src/services/reelVideoCache.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/**
* Alpha Mate Reel Video Preloader & Multi-Tier Cache Engine
*
* Eliminates buffering stalls and makes vertical Reels swiping instant (TikTok-grade):
*  - Tier 1: Hot in-memory LRU Blob URL cache (up to 8 videos / ~48 MB RAM) for 0ms local playback & seamless looping.
*  - Tier 2: Persistent Browser Cache Storage (`alphamate-reels-video-v1`, up to 18 entries) for instant replay & weak-network resilience.
*  - Tier 3: Smart Range warm-up (`bytes=0-1572863`) for oversized (>22 MB) videos so MP4 moov atom & initial keyframes are hot at the edge/browser cache.
*  - Priority queue with concurrency cap (max 2 background prefetches) + AbortController cancellation on fast scroll.
*  - Graceful CORS fallback: if a third-party video host blocks CORS fetch, falls back cleanly to native `<video preload="auto">` without console spam.
*/
var REEL_CACHE_NAME = "alphamate-reels-video-v1";
var MAX_MEMORY_ENTRIES = 8;
var MAX_MEMORY_BYTES = 50331648;
var MAX_CACHEABLE_VIDEO_BYTES = 23068672;
var MAX_PERSISTENT_ENTRIES = 18;
var MAX_CONCURRENT_PREFETCH = 2;
var ReelVideoCacheEngine = class {
	constructor() {
		this.memoryCache = /* @__PURE__ */ new Map();
		this.totalMemoryBytes = 0;
		this.inFlightControllers = /* @__PURE__ */ new Map();
		this.corsBlockedOrigins = /* @__PURE__ */ new Set();
		this.warmedRangeUrls = /* @__PURE__ */ new Set();
		this.listeners = /* @__PURE__ */ new Set();
		this.pinnedActiveUrl = null;
		this.preconnectedOrigins = /* @__PURE__ */ new Set();
		this.queue = [];
		this.activePrefetchCount = 0;
		this.preconnectOrigin("https://media.alphamate.app");
	}
	/**
	* Warm DNS + TLS connection to media CDN before user opens or scrolls Reels.
	*/
	preconnectOrigin(originOrUrl) {
		if (typeof document === "undefined" || !originOrUrl) return;
		try {
			const origin = new URL(originOrUrl).origin;
			if (this.preconnectedOrigins.has(origin)) return;
			this.preconnectedOrigins.add(origin);
			const link = document.createElement("link");
			link.rel = "preconnect";
			link.href = origin;
			link.crossOrigin = "anonymous";
			document.head.appendChild(link);
		} catch {}
	}
	subscribe(listener) {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}
	emitReady(originalUrl, blobUrl) {
		this.listeners.forEach((fn) => {
			try {
				fn(originalUrl, blobUrl);
			} catch {}
		});
	}
	isHttpVideoUrl(url) {
		if (!url || typeof url !== "string") return false;
		const trimmed = url.trim();
		return /^https?:\/\//i.test(trimmed);
	}
	getOrigin(url) {
		try {
			return new URL(url).origin;
		} catch {
			return "";
		}
	}
	/**
	* Synchronously returns a ready local `blob:` URL if cached in memory,
	* otherwise returns the original URL immediately so playback starts without waiting.
	*/
	getPlaybackUrl(rawUrl) {
		if (!rawUrl) return void 0;
		const trimmed = rawUrl.trim();
		if (!trimmed) return void 0;
		const hit = this.memoryCache.get(trimmed);
		if (hit) {
			hit.lastUsedAt = Date.now();
			this.memoryCache.delete(trimmed);
			this.memoryCache.set(trimmed, hit);
			return hit.blobUrl;
		}
		return trimmed;
	}
	hasHotBlob(rawUrl) {
		if (!rawUrl) return false;
		return this.memoryCache.has(rawUrl.trim());
	}
	/**
	* Pin the active reel URL so LRU eviction never revokes the currently playing Blob URL,
	* cancel stale out-of-window prefetches, and schedule high-priority preloading for
	* `[active, next+1, next+2, prev-1]`.
	*/
	warmReelWindow(params) {
		const activeUrl = this.isHttpVideoUrl(params.activeUrl) ? params.activeUrl.trim() : null;
		this.pinnedActiveUrl = activeUrl;
		const desiredSet = /* @__PURE__ */ new Set();
		const desiredOrdered = [];
		const pushUnique = (raw, priority) => {
			if (!this.isHttpVideoUrl(raw)) return;
			const clean = raw.trim();
			if (desiredSet.has(clean)) return;
			desiredSet.add(clean);
			desiredOrdered.push({
				url: clean,
				priority
			});
			this.preconnectOrigin(clean);
		};
		if (params.nextUrls?.[0]) pushUnique(params.nextUrls[0], 0);
		if (activeUrl) pushUnique(activeUrl, 1);
		if (params.nextUrls?.[1]) pushUnique(params.nextUrls[1], 2);
		if (params.prevUrls?.[0]) pushUnique(params.prevUrls[0], 3);
		this.inFlightControllers.forEach((controller, url) => {
			if (!desiredSet.has(url)) {
				try {
					controller.abort();
				} catch {}
				this.inFlightControllers.delete(url);
			}
		});
		this.queue = [];
		for (const item of desiredOrdered) {
			if (this.memoryCache.has(item.url)) continue;
			if (this.inFlightControllers.has(item.url)) continue;
			if (this.corsBlockedOrigins.has(this.getOrigin(item.url))) continue;
			if (params.isOffline) {
				this.hydrateFromPersistentCache(item.url);
				continue;
			}
			this.queue.push(item);
		}
		this.queue.sort((a, b) => a.priority - b.priority);
		this.pumpQueue();
	}
	pumpQueue() {
		while (this.activePrefetchCount < MAX_CONCURRENT_PREFETCH && this.queue.length > 0) {
			const next = this.queue.shift();
			if (!next) break;
			if (this.memoryCache.has(next.url) || this.inFlightControllers.has(next.url)) continue;
			this.activePrefetchCount += 1;
			this.fetchAndCacheVideo(next.url).catch(() => {}).finally(() => {
				this.activePrefetchCount = Math.max(0, this.activePrefetchCount - 1);
				this.pumpQueue();
			});
		}
	}
	async hydrateFromPersistentCache(url) {
		if (typeof caches === "undefined") return null;
		try {
			const matched = await (await caches.open(REEL_CACHE_NAME)).match(url);
			if (!matched || !matched.ok) return null;
			const blob = await matched.blob();
			if (!blob || blob.size < 1024) return null;
			return this.storeInMemory(url, blob);
		} catch {
			return null;
		}
	}
	async fetchAndCacheVideo(url) {
		if (await this.hydrateFromPersistentCache(url)) return;
		const origin = this.getOrigin(url);
		if (origin && this.corsBlockedOrigins.has(origin)) return;
		const controller = new AbortController();
		this.inFlightControllers.set(url, controller);
		try {
			const probeRes = await fetch(url, {
				method: "GET",
				mode: "cors",
				credentials: "omit",
				headers: { Range: `bytes=0-1572863` },
				signal: controller.signal
			});
			if (!probeRes.ok && probeRes.status !== 206) return;
			const contentType = (probeRes.headers.get("content-type") || "video/mp4").toLowerCase();
			if (!contentType.includes("video") && !contentType.includes("octet-stream")) return;
			if (probeRes.status === 200) {
				if (Number(probeRes.headers.get("content-length") || 0) > MAX_CACHEABLE_VIDEO_BYTES) {
					controller.abort();
					this.warmedRangeUrls.add(url);
					return;
				}
				const blob = await probeRes.blob();
				if (controller.signal.aborted || blob.size < 1024) return;
				if (blob.size <= MAX_CACHEABLE_VIDEO_BYTES) {
					this.storeInMemory(url, blob);
					this.saveToPersistentCache(url, blob, contentType);
				}
				return;
			}
			const totalMatch = (probeRes.headers.get("content-range") || "").match(/\/(\d+)$/);
			const totalBytes = totalMatch ? Number(totalMatch[1]) : 0;
			const firstChunkBlob = await probeRes.blob();
			if (controller.signal.aborted) return;
			if (totalBytes > 0 && firstChunkBlob.size >= totalBytes) {
				this.storeInMemory(url, firstChunkBlob);
				this.saveToPersistentCache(url, firstChunkBlob, contentType);
				return;
			}
			if (totalBytes > MAX_CACHEABLE_VIDEO_BYTES) {
				this.warmedRangeUrls.add(url);
				return;
			}
			const restRes = await fetch(url, {
				method: "GET",
				mode: "cors",
				credentials: "omit",
				headers: { Range: `bytes=${firstChunkBlob.size}-` },
				signal: controller.signal
			});
			if (!restRes.ok && restRes.status !== 206) return;
			const restBlob = await restRes.blob();
			if (controller.signal.aborted) return;
			const fullBlob = new Blob([firstChunkBlob, restBlob], { type: contentType || "video/mp4" });
			if (fullBlob.size > 1024 && fullBlob.size <= MAX_CACHEABLE_VIDEO_BYTES) {
				this.storeInMemory(url, fullBlob);
				this.saveToPersistentCache(url, fullBlob, contentType);
			}
		} catch (err) {
			if (err?.name === "AbortError") return;
			if (origin && err instanceof TypeError) this.corsBlockedOrigins.add(origin);
		} finally {
			this.inFlightControllers.delete(url);
		}
	}
	storeInMemory(url, blob) {
		const existing = this.memoryCache.get(url);
		if (existing) {
			existing.lastUsedAt = Date.now();
			return existing.blobUrl;
		}
		const blobUrl = URL.createObjectURL(blob);
		const entry = {
			url,
			blobUrl,
			sizeBytes: blob.size,
			lastUsedAt: Date.now()
		};
		this.memoryCache.set(url, entry);
		this.totalMemoryBytes += blob.size;
		this.evictIfNeeded();
		this.emitReady(url, blobUrl);
		return blobUrl;
	}
	evictIfNeeded() {
		while (this.memoryCache.size > MAX_MEMORY_ENTRIES || this.totalMemoryBytes > MAX_MEMORY_BYTES) {
			let oldestKey = null;
			let oldestTime = Infinity;
			this.memoryCache.forEach((entry, key) => {
				if (key === this.pinnedActiveUrl) return;
				if (entry.lastUsedAt < oldestTime) {
					oldestTime = entry.lastUsedAt;
					oldestKey = key;
				}
			});
			if (!oldestKey) break;
			const victim = this.memoryCache.get(oldestKey);
			if (victim) {
				this.memoryCache.delete(oldestKey);
				this.totalMemoryBytes = Math.max(0, this.totalMemoryBytes - victim.sizeBytes);
				try {
					URL.revokeObjectURL(victim.blobUrl);
				} catch {}
			}
		}
	}
	async saveToPersistentCache(url, blob, contentType) {
		if (typeof caches === "undefined") return;
		try {
			const cache = await caches.open(REEL_CACHE_NAME);
			const response = new Response(blob, {
				status: 200,
				headers: {
					"Content-Type": contentType || "video/mp4",
					"Content-Length": String(blob.size),
					"Cache-Control": "public, max-age=604800"
				}
			});
			await cache.put(url, response);
			const keys = await cache.keys();
			if (keys.length > MAX_PERSISTENT_ENTRIES) {
				const overflow = keys.length - MAX_PERSISTENT_ENTRIES;
				for (let i = 0; i < overflow; i += 1) await cache.delete(keys[i]);
			}
		} catch {}
	}
	isRangeWarmed(url) {
		return Boolean(url && this.warmedRangeUrls.has(url.trim()));
	}
};
var reelVideoCache = new ReelVideoCacheEngine();
// src/screens/MomentsScreen.tsx
var import_jsx_runtime = require_jsx_runtime();
var MomentsScreen = () => {
	const { videos, toggleLikeVideo, deleteVideoPost, currentUser, setCurrentScreen, openUploadScreen, openPublicUserProfile, followingUserIds, followerUserIds, toggleFollowUser, sendLiveGift, publishedCatalogGifts, coins, friendStories, myStories, addMyStory, toggleLikeStory, reactToStory, liveStreams, openLiveStream, sendNotificationToUser } = useApp();
	const [showCreateStoryModal, setShowCreateStoryModal] = (0, import_react.useState)(false);
	const [showCreateMenuModal, setShowCreateMenuModal] = (0, import_react.useState)(false);
	const [viewingStoryFriend, setViewingStoryFriend] = (0, import_react.useState)(null);
	const [isViewingMyStory, setIsViewingMyStory] = (0, import_react.useState)(false);
	const [activeTab, setActiveTab] = (0, import_react.useState)("FOR YOU");
	const [savedVideoIds, setSavedVideoIds] = (0, import_react.useState)({});
	const netPolicy = useSmartNetworkMode().policy;
	const [activeVideoId, setActiveVideoId] = (0, import_react.useState)(null);
	const [isPlayingMap, setIsPlayingMap] = (0, import_react.useState)({});
	const [showPlayPauseRipple, setShowPlayPauseRipple] = (0, import_react.useState)(null);
	const [videoErrorMap, setVideoErrorMap] = (0, import_react.useState)({});
	const [videoRetryNonceMap, setVideoRetryNonceMap] = (0, import_react.useState)({});
	const [photoSlideIndexMap, setPhotoSlideIndexMap] = (0, import_react.useState)({});
	const [bufferingVideoId, setBufferingVideoId] = (0, import_react.useState)(null);
	const [isUserMuted, setIsUserMuted] = (0, import_react.useState)(false);
	const [isAutoplayMuted, setIsAutoplayMuted] = (0, import_react.useState)(false);
	const [cachedBlobMap, setCachedBlobMap] = (0, import_react.useState)({});
	const [heartBurst, setHeartBurst] = (0, import_react.useState)(null);
	const lastTapRef = (0, import_react.useRef)(0);
	const singleTapTimerRef = (0, import_react.useRef)(null);
	const [showCommentsVideoId, setShowCommentsVideoId] = (0, import_react.useState)(null);
	const [commentsMap, setCommentsMap] = (0, import_react.useState)({});
	const [inputComment, setInputComment] = (0, import_react.useState)("");
	const [replyingToComment, setReplyingToComment] = (0, import_react.useState)(null);
	const [showCommentEmoji, setShowCommentEmoji] = (0, import_react.useState)(false);
	const commentInputRef = (0, import_react.useRef)(null);
	const [giftTargetPost, setGiftTargetPost] = (0, import_react.useState)(null);
	const [activeMomentGift, setActiveMomentGift] = (0, import_react.useState)(null);
	const [threeDotsVideo, setThreeDotsVideo] = (0, import_react.useState)(null);
	const [showDeleteConfirmModal, setShowDeleteConfirmModal] = (0, import_react.useState)(null);
	const [isDeletingReel, setIsDeletingReel] = (0, import_react.useState)(false);
	const [isDownloading, setIsDownloading] = (0, import_react.useState)(false);
	const [downloadProgress, setDownloadProgress] = (0, import_react.useState)(0);
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	const containerRef = (0, import_react.useRef)(null);
	const slideRefsMap = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const videoRefsMap = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const progressFillRefsMap = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const momentMusicAudioRef = (0, import_react.useRef)(null);
	const viewedReelIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const scrollSettleTimerRef = (0, import_react.useRef)(null);
	const lockedActiveSrcRef = (0, import_react.useRef)(null);
	const resumeTimeMapRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const autoRetryCountRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const watchdogStateRef = (0, import_react.useRef)({
		id: null,
		lastTime: -1,
		stuckMs: 0,
		nudged: false
	});
	const playbackStateRef = (0, import_react.useRef)({
		activeVideoId: null,
		activeVideoUrl: "",
		activeMusicUrl: "",
		isActiveVideoPost: false,
		activeManualPause: false,
		isUserMuted: false,
		isCoveredByStory: false,
		isOffline: false
	});
	const showToast = (msg) => {
		setToastMessage(msg);
		setTimeout(() => setToastMessage(null), 2500);
	};
	const filteredVideos = (0, import_react.useMemo)(() => videos.filter((vid) => {
		if (activeTab === "SAVED") return !!savedVideoIds[vid.id];
		if (activeTab === "TRENDING") return vid.likes && vid.likes > 2e4 || vid.feedCategory === "Trending";
		if (activeTab === "FOLLOWING") return followingUserIds.includes(vid.user.id) || vid.feedCategory === "Following";
		return true;
	}), [
		videos,
		activeTab,
		savedVideoIds,
		followingUserIds
	]);
	const filteredVideoIdsKey = (0, import_react.useMemo)(() => filteredVideos.map((v) => v.id).join("|"), [filteredVideos]);
	(0, import_react.useEffect)(() => {
		if (filteredVideos.length === 0) {
			setActiveVideoId(null);
			return;
		}
		setActiveVideoId((prev) => {
			if (prev && filteredVideos.some((v) => v.id === prev)) return prev;
			return filteredVideos[0].id;
		});
	}, [filteredVideoIdsKey, filteredVideos]);
	(0, import_react.useEffect)(() => {
		if (containerRef.current) containerRef.current.scrollTop = 0;
		setActiveVideoId(filteredVideos[0]?.id ?? null);
	}, [activeTab]);
	const activeIndex = (0, import_react.useMemo)(() => activeVideoId ? filteredVideos.findIndex((v) => v.id === activeVideoId) : -1, [filteredVideos, activeVideoId]);
	const activeMomentPost = activeIndex >= 0 ? filteredVideos[activeIndex] : null;
	const activeVideoUrl = activeMomentPost?.videoUrl ? safeImageSrc(activeMomentPost.videoUrl) || "" : "";
	const activeMusicUrl = activeMomentPost?.musicUrl || "";
	const isActiveVideoPost = Boolean(activeMomentPost && activeMomentPost.postType !== "post" && activeMomentPost.postType !== "photo" && activeMomentPost.postType !== "text");
	const activeManualPause = activeVideoId ? isPlayingMap[activeVideoId] === false : false;
	const isCoveredByStory = Boolean(viewingStoryFriend) || isViewingMyStory;
	playbackStateRef.current = {
		activeVideoId,
		activeVideoUrl,
		activeMusicUrl,
		isActiveVideoPost,
		activeManualPause,
		isUserMuted,
		isCoveredByStory,
		isOffline: netPolicy.isOffline
	};
	(0, import_react.useEffect)(() => {
		return reelVideoCache.subscribe((originalUrl, blobUrl) => {
			setCachedBlobMap((prev) => {
				if (prev[originalUrl] === blobUrl) return prev;
				return {
					...prev,
					[originalUrl]: blobUrl
				};
			});
		});
	}, []);
	(0, import_react.useEffect)(() => {
		if (activeIndex < 0 || filteredVideos.length === 0) return;
		const isVideoItem = (item) => Boolean(item && item.videoUrl && item.postType !== "post" && item.postType !== "photo" && item.postType !== "text");
		const nextVideoUrls = [];
		for (let i = activeIndex + 1; i < filteredVideos.length && nextVideoUrls.length < 2; i += 1) if (isVideoItem(filteredVideos[i])) {
			const clean = safeImageSrc(filteredVideos[i].videoUrl);
			if (clean) nextVideoUrls.push(clean);
		}
		const prevVideoUrls = [];
		for (let i = activeIndex - 1; i >= 0 && prevVideoUrls.length < 1; i -= 1) if (isVideoItem(filteredVideos[i])) {
			const clean = safeImageSrc(filteredVideos[i].videoUrl);
			if (clean) prevVideoUrls.push(clean);
		}
		reelVideoCache.warmReelWindow({
			activeUrl: isActiveVideoPost ? activeVideoUrl : null,
			nextUrls: nextVideoUrls,
			prevUrls: prevVideoUrls,
			isOffline: netPolicy.isOffline
		});
	}, [
		activeIndex,
		activeVideoUrl,
		isActiveVideoPost,
		filteredVideoIdsKey,
		filteredVideos,
		netPolicy.isOffline
	]);
	const syncActiveSlideFromScroll = () => {
		const root = containerRef.current;
		if (!root || filteredVideos.length === 0) return;
		const slideHeight = root.clientHeight;
		if (slideHeight <= 0) return;
		const idx = Math.min(filteredVideos.length - 1, Math.max(0, Math.round(root.scrollTop / slideHeight)));
		const target = filteredVideos[idx];
		if (target) setActiveVideoId((prev) => prev === target.id ? prev : target.id);
	};
	(0, import_react.useEffect)(() => {
		const root = containerRef.current;
		if (!root || filteredVideos.length === 0) return;
		let observer = null;
		if (typeof IntersectionObserver !== "undefined") {
			observer = new IntersectionObserver((entries) => {
				let bestId = null;
				let bestRatio = 0;
				entries.forEach((entry) => {
					if (entry.isIntersecting && entry.intersectionRatio >= .65 && entry.intersectionRatio > bestRatio) {
						const id = entry.target.dataset.momentId || null;
						if (id) {
							bestId = id;
							bestRatio = entry.intersectionRatio;
						}
					}
				});
				if (bestId) setActiveVideoId((prev) => prev === bestId ? prev : bestId);
			}, {
				root,
				threshold: [.65, .85]
			});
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
		root.addEventListener("scrollend", handleScrollEnd, { passive: true });
		return () => {
			observer?.disconnect();
			root.removeEventListener("scrollend", handleScrollEnd);
		};
	}, [filteredVideoIdsKey]);
	const handleFeedScroll = () => {
		if (scrollSettleTimerRef.current) clearTimeout(scrollSettleTimerRef.current);
		scrollSettleTimerRef.current = setTimeout(() => {
			scrollSettleTimerRef.current = null;
			syncActiveSlideFromScroll();
		}, 90);
	};
	(0, import_react.useEffect)(() => {
		if (!activeVideoId) return;
		watchdogStateRef.current = {
			id: activeVideoId,
			lastTime: -1,
			stuckMs: 0,
			nudged: false
		};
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
	(0, import_react.useEffect)(() => {
		if (!activeVideoId) return;
		if (!viewedReelIdsRef.current.has(activeVideoId)) {
			viewedReelIdsRef.current.add(activeVideoId);
			incrementReelViews(activeVideoId).catch(() => {});
		}
	}, [activeVideoId]);
	const safePlayVideo = (vEl, wantMuted, targetVideoId, onAutoplayMuted) => {
		vEl.muted = wantMuted;
		vEl.volume = 1;
		if (!vEl.paused && vEl.readyState >= 2) {
			if (!wantMuted) setIsAutoplayMuted(false);
			return;
		}
		const playPromise = vEl.play();
		if (playPromise && typeof playPromise.then === "function") playPromise.then(() => {
			if (playbackStateRef.current.activeVideoId !== targetVideoId) {
				vEl.muted = true;
				if (!vEl.paused) vEl.pause();
				return;
			}
			if (!wantMuted) setIsAutoplayMuted(false);
		}).catch((err) => {
			if (err?.name === "AbortError") return;
			if (playbackStateRef.current.activeVideoId !== targetVideoId) return;
			if (videoRefsMap.current.get(targetVideoId) !== vEl) return;
			if (err?.name === "NotAllowedError") {
				vEl.muted = true;
				if (!playbackStateRef.current.isUserMuted) setIsAutoplayMuted(true);
				vEl.play().catch(() => {});
				onAutoplayMuted?.();
			}
		});
	};
	(0, import_react.useEffect)(() => {
		const isPageHidden = typeof document !== "undefined" && document.hidden;
		let cleanupGestureUnlock = null;
		videoRefsMap.current.forEach((el, id) => {
			if (id !== activeVideoId) {
				el.muted = true;
				if (!el.paused) el.pause();
				if (el.currentTime > .05) try {
					el.currentTime = 0;
				} catch {}
			}
		});
		const musicAudio = momentMusicAudioRef.current;
		if (!activeVideoId) {
			if (musicAudio) {
				musicAudio.pause();
				musicAudio.removeAttribute("src");
			}
			setBufferingVideoId(null);
			return;
		}
		const canPlayOfflineFromCache = !netPolicy.isOffline || reelVideoCache.hasHotBlob(activeVideoUrl);
		const shouldPlay = !isPageHidden && !isCoveredByStory && !activeManualPause && canPlayOfflineFromCache;
		const hasAttachedMusic = Boolean(activeMusicUrl);
		if (musicAudio) {
			if (hasAttachedMusic && activeMusicUrl) {
				if (musicAudio.src !== activeMusicUrl) {
					musicAudio.src = activeMusicUrl;
					musicAudio.currentTime = 0;
				}
				musicAudio.loop = true;
				musicAudio.muted = isUserMuted;
				musicAudio.volume = .9;
				if (shouldPlay) {
					if (musicAudio.paused) {
						const mp = musicAudio.play();
						if (mp && typeof mp.catch === "function") mp.catch((err) => {
							if (err?.name === "NotAllowedError" && !isUserMuted) setIsAutoplayMuted(true);
						});
					}
				} else musicAudio.pause();
			} else {
				musicAudio.pause();
				if (musicAudio.src) {
					musicAudio.removeAttribute("src");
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
			if (!activeEl.paused) activeEl.pause();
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
					if (currentEl.paused && !st.activeManualPause) currentEl.play().catch(() => {});
				}
				if (momentMusicAudioRef.current && hasMusic) {
					momentMusicAudioRef.current.muted = false;
					momentMusicAudioRef.current.volume = .9;
					if (momentMusicAudioRef.current.paused && !st.activeManualPause) momentMusicAudioRef.current.play().catch(() => {});
				}
				setIsAutoplayMuted(false);
				cleanupGestureUnlock?.();
			};
			window.addEventListener("pointerdown", unlockDirectAudio, {
				passive: true,
				once: true
			});
			window.addEventListener("touchstart", unlockDirectAudio, {
				passive: true,
				once: true
			});
			window.addEventListener("keydown", unlockDirectAudio, {
				passive: true,
				once: true
			});
			cleanupGestureUnlock = () => {
				window.removeEventListener("pointerdown", unlockDirectAudio);
				window.removeEventListener("touchstart", unlockDirectAudio);
				window.removeEventListener("keydown", unlockDirectAudio);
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
		netPolicy.isOffline
	]);
	(0, import_react.useEffect)(() => {
		const interval = setInterval(() => {
			const st = playbackStateRef.current;
			if (!st.activeVideoId || !st.isActiveVideoPost || st.activeManualPause || st.isCoveredByStory || typeof document !== "undefined" && document.hidden) return;
			const vEl = videoRefsMap.current.get(st.activeVideoId);
			if (!vEl) return;
			const wantMuted = st.isUserMuted || Boolean(st.activeMusicUrl);
			if (vEl.paused && !vEl.ended && vEl.readyState >= 2) {
				safePlayVideo(vEl, wantMuted, st.activeVideoId);
				return;
			}
			const wd = watchdogStateRef.current;
			if (wd.id !== st.activeVideoId) {
				watchdogStateRef.current = {
					id: st.activeVideoId,
					lastTime: vEl.currentTime,
					stuckMs: 0,
					nudged: false
				};
				return;
			}
			if (Math.abs(vEl.currentTime - wd.lastTime) > .04 && !vEl.paused) {
				wd.lastTime = vEl.currentTime;
				wd.stuckMs = 0;
				wd.nudged = false;
				setBufferingVideoId((prev) => prev === st.activeVideoId ? null : prev);
				return;
			}
			wd.stuckMs += 1e3;
			if (wd.stuckMs >= 2e3 && !wd.nudged) {
				wd.nudged = true;
				setBufferingVideoId(st.activeVideoId);
				const hotBlob = st.activeVideoUrl ? reelVideoCache.getPlaybackUrl(st.activeVideoUrl) : void 0;
				if (hotBlob && hotBlob.startsWith("blob:") && vEl.src !== hotBlob) {
					const resumeAt = vEl.currentTime || 0;
					lockedActiveSrcRef.current = {
						id: st.activeVideoId,
						rawUrl: st.activeVideoUrl,
						src: hotBlob
					};
					resumeTimeMapRef.current.set(st.activeVideoId, resumeAt);
					vEl.src = hotBlob;
					vEl.load();
					if (resumeAt > .15) try {
						vEl.currentTime = resumeAt;
					} catch {}
					safePlayVideo(vEl, wantMuted, st.activeVideoId);
					return;
				}
				try {
					if (vEl.buffered && vEl.buffered.length > 0) {
						const cur = vEl.currentTime;
						for (let i = 0; i < vEl.buffered.length; i += 1) {
							const start = vEl.buffered.start(i);
							if (vEl.buffered.end(i) > cur + .15) {
								vEl.currentTime = Math.max(start, cur + .06);
								break;
							}
						}
					}
				} catch {}
				safePlayVideo(vEl, wantMuted, st.activeVideoId);
				return;
			}
			if (wd.stuckMs >= 6e3) {
				const retries = autoRetryCountRef.current.get(st.activeVideoId) || 0;
				if (retries < 2 && !st.isOffline) {
					autoRetryCountRef.current.set(st.activeVideoId, retries + 1);
					resumeTimeMapRef.current.set(st.activeVideoId, vEl.currentTime || 0);
					wd.stuckMs = 0;
					wd.nudged = false;
					if (lockedActiveSrcRef.current?.id === st.activeVideoId) lockedActiveSrcRef.current = null;
					setVideoRetryNonceMap((prev) => ({
						...prev,
						[st.activeVideoId]: (prev[st.activeVideoId] || 0) + 1
					}));
				}
			}
		}, 1e3);
		return () => clearInterval(interval);
	}, []);
	(0, import_react.useEffect)(() => {
		const pauseAllVideos = () => {
			videoRefsMap.current.forEach((el) => {
				el.muted = true;
				if (!el.paused) el.pause();
			});
			if (momentMusicAudioRef.current) momentMusicAudioRef.current.pause();
		};
		const handleVisibilityChange = () => {
			if (document.hidden) pauseAllVideos();
			else {
				const st = playbackStateRef.current;
				if (st.activeVideoId && !st.isCoveredByStory && !st.activeManualPause) {
					const activeEl = videoRefsMap.current.get(st.activeVideoId);
					const hasAttachedMusic = Boolean(st.activeMusicUrl);
					if (activeEl && st.isActiveVideoPost) safePlayVideo(activeEl, st.isUserMuted || hasAttachedMusic, st.activeVideoId);
					if (momentMusicAudioRef.current && hasAttachedMusic) {
						momentMusicAudioRef.current.muted = st.isUserMuted;
						momentMusicAudioRef.current.play().catch(() => {});
					}
				}
			}
		};
		document.addEventListener("visibilitychange", handleVisibilityChange);
		return () => {
			document.removeEventListener("visibilitychange", handleVisibilityChange);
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
	(0, import_react.useEffect)(() => {
		if (!showCommentsVideoId || showCommentsVideoId.startsWith("vid_")) return;
		const unsubscribe = subscribeToReelComments(showCommentsVideoId, (remoteComments) => {
			setCommentsMap((prev) => ({
				...prev,
				[showCommentsVideoId]: remoteComments.map((c) => ({
					id: c.id,
					user: c.user,
					text: c.text,
					time: c.time
				}))
			}));
		});
		return () => unsubscribe();
	}, [showCommentsVideoId]);
	const handleToggleFollow = async (targetUser) => {
		const nextFollow = await toggleFollowUser(targetUser);
		showToast(nextFollow ? "Followed creator! ⭐" : "Unfollowed creator");
	};
	const handleToggleSaveVideo = (video) => {
		setSavedVideoIds((prev) => {
			const isSaved = !prev[video.id];
			showToast(isSaved ? "Saved to your Collection! Watch anytime in the Saved tab 🔖" : "Removed from Saved");
			return {
				...prev,
				[video.id]: isSaved
			};
		});
	};
	const handleShare = async (video) => {
		incrementReelShares(video.id).catch(() => {});
		if (navigator.share) try {
			await navigator.share({
				title: video.title,
				text: `Check out ${video.user.displayName}'s moment on Alpha Mate!`,
				url: window.location.href
			});
			return;
		} catch {}
		await copyToClipboard(window.location.href);
		showToast(`Link to "${video.title}" copied to clipboard! 🔗`);
	};
	const handleDownloadVideo = (video) => {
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
	const handleAddComment = (e) => {
		e.preventDefault();
		if (!inputComment.trim() || !showCommentsVideoId) return;
		const corrected = applyChatAutoCorrect(inputComment.trim());
		const mentionHandle = replyingToComment ? `@${replyingToComment.user.replace(/\s+/g, "")}` : "";
		const commentText = mentionHandle && !corrected.toLowerCase().startsWith(mentionHandle.toLowerCase()) ? `${mentionHandle} ${corrected}` : corrected;
		const targetVideo = videos.find((v) => v.id === showCommentsVideoId);
		const newComment = {
			id: `comm_${Date.now()}`,
			user: currentUser.displayName,
			text: commentText,
			time: "Just now"
		};
		if (showCommentsVideoId.startsWith("vid_")) setCommentsMap((prev) => ({
			...prev,
			[showCommentsVideoId]: [newComment, ...prev[showCommentsVideoId] || []]
		}));
		else if (auth.currentUser) addReelComment(showCommentsVideoId, commentText, {
			id: currentUser.id,
			displayName: currentUser.displayName,
			avatar: currentUser.avatar
		}).catch(() => {
			setCommentsMap((prev) => ({
				...prev,
				[showCommentsVideoId]: [newComment, ...prev[showCommentsVideoId] || []]
			}));
		});
		else setCommentsMap((prev) => ({
			...prev,
			[showCommentsVideoId]: [newComment, ...prev[showCommentsVideoId] || []]
		}));
		if (targetVideo?.user?.id && targetVideo.user.id !== currentUser.id) sendNotificationToUser({
			recipientId: targetVideo.user.id,
			type: "comment",
			category: "comments",
			title: `💭 ${currentUser.displayName} commented on your Moment`,
			message: `"${commentText.slice(0, 120)}"`,
			screen: "moments",
			reelId: targetVideo.id
		}).catch(() => {});
		setInputComment("");
		setReplyingToComment(null);
		setShowCommentEmoji(false);
		showToast("Comment posted! 💬");
	};
	const handleToggleGlobalSound = (e) => {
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
				if (!nextMuted && vEl.paused && isPlayingMap[activeVideoId] !== false) vEl.play().catch(() => {});
			}
			if (momentMusicAudioRef.current && hasAttachedMusic) {
				momentMusicAudioRef.current.muted = nextMuted;
				momentMusicAudioRef.current.volume = .9;
				if (!nextMuted && momentMusicAudioRef.current.paused && isPlayingMap[activeVideoId] !== false) momentMusicAudioRef.current.play().catch(() => {});
			}
		}
	};
	const handleVideoAreaClick = (e, video) => {
		const now = Date.now();
		const timeDiff = now - lastTapRef.current;
		lastTapRef.current = now;
		if (timeDiff < 280) {
			if (singleTapTimerRef.current) {
				clearTimeout(singleTapTimerRef.current);
				singleTapTimerRef.current = null;
			}
			const rect = e.currentTarget.getBoundingClientRect();
			const x = e.clientX - rect.left;
			const y = e.clientY - rect.top;
			setHeartBurst({
				x,
				y,
				id: Date.now()
			});
			setTimeout(() => setHeartBurst(null), 900);
			if (!video.isLiked) toggleLikeVideo(video.id);
			showToast("Liked! 💖");
			return;
		}
		if (isAutoplayMuted && !isUserMuted) {
			handleToggleGlobalSound();
			return;
		}
		if (singleTapTimerRef.current) clearTimeout(singleTapTimerRef.current);
		singleTapTimerRef.current = setTimeout(() => {
			singleTapTimerRef.current = null;
			const nextPlaying = playbackStateRef.current.activeVideoId === video.id ? playbackStateRef.current.activeManualPause : isPlayingMap[video.id] === false;
			setIsPlayingMap((prev) => ({
				...prev,
				[video.id]: nextPlaying
			}));
			setShowPlayPauseRipple({
				id: video.id,
				playing: nextPlaying
			});
			setTimeout(() => setShowPlayPauseRipple(null), 700);
		}, 220);
	};
	const scrollFeed = (direction) => {
		if (containerRef.current) {
			const scrollAmount = containerRef.current.clientHeight;
			containerRef.current.scrollBy({
				top: direction === "down" ? scrollAmount : -scrollAmount,
				behavior: "smooth"
			});
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full h-full bg-black text-white overflow-hidden select-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
				ref: momentMusicAudioRef,
				playsInline: true,
				preload: "auto",
				className: "hidden"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftAnimationOverlay, {
				currentEvent: activeMomentGift,
				layer: "both",
				onComplete: () => setActiveMomentGift(null)
			}),
			toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#1A1033]/95 border border-[#A855F7]/40 shadow-2xl backdrop-blur-md text-xs font-semibold text-white flex items-center gap-2 animate-bounce pointer-events-none max-w-[calc(100%-2rem)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-[#EC4899] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate",
					children: toastMessage
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute top-0 inset-x-0 z-30 pointer-events-auto bg-gradient-to-b from-black/75 via-black/30 to-transparent px-3 pt-2.5 pb-5 flex items-center justify-between gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 shrink-0 w-8 sm:w-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
							alt: "Alpha Mate",
							referrerPolicy: "no-referrer",
							className: "h-7 w-auto object-contain select-none"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-black tracking-widest text-white uppercase drop-shadow hidden sm:inline-block",
							children: "MOMENTS"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center justify-center gap-3 sm:gap-5 min-w-0 flex-1 overflow-x-auto scrollbar-none px-1",
						children: [
							"FOR YOU",
							"FOLLOWING",
							"TRENDING",
							"SAVED"
						].map((tab) => {
							const isActive = activeTab === tab;
							const savedCount = Object.values(savedVideoIds).filter(Boolean).length;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveTab(tab),
								className: `relative pb-1 text-[11px] sm:text-sm font-black tracking-wider transition-all cursor-pointer focus:outline-none drop-shadow flex items-center gap-1 whitespace-nowrap shrink-0 ${isActive ? "text-white" : "text-zinc-300/75 hover:text-white"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab }),
									tab === "SAVED" && savedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9px] font-black px-1.5 py-0.2 rounded-full bg-[#EC4899] text-white tabular-nums",
										children: savedCount
									}),
									isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#A855F7] via-[#EC4899] to-[#F43F5E] shadow-[0_0_8px_#EC4899]" })
								]
							}, tab);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleToggleGlobalSound,
						className: `h-8 px-2 rounded-full backdrop-blur-md border flex items-center justify-center gap-1 shrink-0 transition-all cursor-pointer ${isAutoplayMuted && !isUserMuted ? "bg-[#EC4899]/85 border-pink-300/50 text-white animate-pulse" : "bg-black/45 border-white/15 text-white hover:bg-black/70"}`,
						title: isUserMuted || isAutoplayMuted ? "Tap to turn sound ON" : "Mute sound",
						"aria-label": isUserMuted || isAutoplayMuted ? "Unmute video sound" : "Mute video sound",
						children: [isUserMuted || isAutoplayMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4 text-rose-200" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-emerald-300" }), isAutoplayMuted && !isUserMuted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] font-extrabold pr-0.5",
							children: "Sound"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hidden md:flex flex-col gap-2 absolute left-4 top-1/2 -translate-y-1/2 z-30",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => scrollFeed("up"),
					className: "w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-[#7928CA]/70 transition-colors cursor-pointer",
					title: "Previous Moment",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-5 h-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => scrollFeed("down"),
					className: "w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-[#7928CA]/70 transition-colors cursor-pointer",
					title: "Next Moment",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-5 h-5" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: containerRef,
				onScroll: handleFeedScroll,
				className: "w-full h-full overflow-y-scroll snap-y snap-mandatory overscroll-y-contain touch-pan-y scrollbar-none [-webkit-overflow-scrolling:touch]",
				children: filteredVideos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full h-full flex flex-col items-center justify-center p-6 text-center text-zinc-400 bg-[#09070F]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-4xl mb-3",
							children: activeTab === "SAVED" ? "🔖" : "🎬"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-black text-white mb-1",
							children: activeTab === "SAVED" ? "No Saved Moments Yet" : `No moments in ${activeTab}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-400 max-w-xs mb-4",
							children: activeTab === "SAVED" ? "Tap the bookmark icon on any moment or video to save it here for later viewing!" : "Be the first creator to share your music, dance, or PK moments with Alpha Mate!"
						}),
						activeTab === "SAVED" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActiveTab("FOR YOU"),
							className: "px-4 py-2 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold",
							children: "Browse For You Moments"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setCurrentScreen("upload"),
							className: "px-4 py-2 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold",
							children: "Upload a Moment"
						})
					]
				}) : filteredVideos.map((video, index) => {
					const isFollowing = followingUserIds.includes(video.user.id);
					const isMutualFriend = isFollowing && followerUserIds.includes(video.user.id);
					const isSaved = !!savedVideoIds[video.id];
					const isActiveSlide = video.id === activeVideoId;
					const isNextSlide = activeIndex >= 0 && index === activeIndex + 1;
					const isWithinVideoWindow = activeIndex >= 0 ? index >= activeIndex - 1 && index <= activeIndex + 2 : index <= 1;
					const commentsList = commentsMap[video.id] || [];
					const displayCommentsCount = video.id.startsWith("vid_") ? (video.commentsCount || 0) + commentsList.length : Math.max(video.commentsCount || 0, commentsList.length);
					const displayViewsCount = Math.max(0, video.viewsCount || 0);
					const rawVideoUrl = safeImageSrc(video.videoUrl) || "";
					const bestCachedUrl = rawVideoUrl && (cachedBlobMap[rawVideoUrl] || reelVideoCache.getPlaybackUrl(rawVideoUrl)) || rawVideoUrl;
					let resolvedVideoSrc = bestCachedUrl;
					if (isActiveSlide) {
						if (lockedActiveSrcRef.current && lockedActiveSrcRef.current.id === video.id && lockedActiveSrcRef.current.rawUrl === rawVideoUrl) resolvedVideoSrc = lockedActiveSrcRef.current.src;
						else {
							lockedActiveSrcRef.current = {
								id: video.id,
								rawUrl: rawVideoUrl,
								src: bestCachedUrl
							};
							resolvedVideoSrc = bestCachedUrl;
						}
					}
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-moment-id": video.id,
						ref: (el) => {
							if (el) slideRefsMap.current.set(video.id, el);
							else slideRefsMap.current.delete(video.id);
						},
						className: "relative w-full h-full shrink-0 snap-start snap-always bg-black flex items-center justify-center overflow-hidden will-change-transform [contain:layout_style_paint]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-full h-full cursor-pointer flex items-center justify-center overflow-hidden",
								onClick: (e) => handleVideoAreaClick(e, video),
								children: [
									video.postType === "post" || video.postType === "photo" || video.postType === "text" ? (() => {
										const galleryPhotos = Array.isArray(video.photoUrls) && video.photoUrls.length > 0 ? video.photoUrls : video.attachedPhotoUrl ? [video.attachedPhotoUrl] : video.postType === "photo" && video.videoUrl ? [video.videoUrl] : [];
										const currentPhotoIdx = Math.min(photoSlideIndexMap[video.id] || 0, Math.max(0, galleryPhotos.length - 1));
										const activePhotoUrl = galleryPhotos[currentPhotoIdx] || "";
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `relative w-full h-full flex items-center justify-center p-6 ${activePhotoUrl ? "bg-black" : video.backgroundColor ? `bg-gradient-to-br ${video.backgroundColor}` : "bg-gradient-to-br from-[#4C1D95] via-[#2E1065] to-[#1E0836]"}`,
											children: [
												safeImageSrc(activePhotoUrl) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "absolute inset-0 z-0 flex items-center justify-center bg-black",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: safeImageSrc(activePhotoUrl),
														alt: video.title,
														loading: isActiveSlide ? "eager" : "lazy",
														decoding: "async",
														referrerPolicy: "no-referrer",
														className: "w-full h-full object-contain sm:object-cover"
													}), video.textContent && video.isTextOnPhoto && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-black/45 backdrop-blur-[1px]" })]
												}),
												galleryPhotos.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: (e) => {
															e.stopPropagation();
															setPhotoSlideIndexMap((prev) => ({
																...prev,
																[video.id]: (currentPhotoIdx - 1 + galleryPhotos.length) % galleryPhotos.length
															}));
														},
														className: "absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer active:scale-95",
														"aria-label": "Previous photo",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-5 h-5" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: (e) => {
															e.stopPropagation();
															setPhotoSlideIndexMap((prev) => ({
																...prev,
																[video.id]: (currentPhotoIdx + 1) % galleryPhotos.length
															}));
														},
														className: "absolute right-16 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer active:scale-95",
														"aria-label": "Next photo",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "absolute top-20 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15",
														children: galleryPhotos.map((_, dotIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-1.5 rounded-full transition-all ${dotIdx === currentPhotoIdx ? "w-4 bg-[#EC4899]" : "w-1.5 bg-white/45"}` }, dotIdx))
													})
												] }),
												video.textContent && (!activePhotoUrl || video.isTextOnPhoto) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: `relative z-10 max-w-sm w-full p-6 rounded-3xl text-center shadow-2xl ${video.isTextOnPhoto && activePhotoUrl ? "bg-black/60 backdrop-blur-md border border-white/25 shadow-purple-950/50" : "bg-transparent"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: `text-lg sm:text-2xl font-black text-white leading-relaxed drop-shadow-md whitespace-pre-wrap break-words ${video.fontStyle === "serif" ? "font-serif italic" : video.fontStyle === "neon" ? "font-mono text-[#F472B6] drop-shadow-[0_0_12px_#EC4899]" : video.fontStyle === "script" ? "font-serif tracking-wider" : "font-sans"}`,
														children: video.textContent
													}), video.musicTitle && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#EC4899]/40 text-amber-300 text-[11px] font-bold mt-4 shadow-md",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-3.5 h-3.5 text-[#EC4899] animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: video.musicTitle })]
													})]
												}),
												!video.textContent && !activePhotoUrl && safeImageSrc(video.thumbnail) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: getThumbnailImageUrl(video.thumbnail, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
													alt: video.title,
													loading: isActiveSlide ? "eager" : "lazy",
													decoding: "async",
													referrerPolicy: "no-referrer",
													className: "w-full h-full object-cover"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/35 pointer-events-none" })
											]
										});
									})() : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										isWithinVideoWindow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
											src: resolvedVideoSrc,
											poster: getThumbnailImageUrl(video.thumbnail, DEFAULT_AVATAR_URL),
											loop: true,
											muted: !isActiveSlide || isUserMuted || Boolean(video.musicUrl),
											playsInline: true,
											disableRemotePlayback: true,
											"x-webkit-airplay": "deny",
											preload: netPolicy.isOffline ? resolvedVideoSrc.startsWith("blob:") ? "auto" : "none" : isActiveSlide || isNextSlide ? "auto" : "metadata",
											className: "w-full h-full object-cover",
											onLoadedData: (e) => {
												if (videoErrorMap[video.id]) setVideoErrorMap((prev) => ({
													...prev,
													[video.id]: false
												}));
												if (bufferingVideoId === video.id) setBufferingVideoId(null);
												const vEl = e.currentTarget;
												const resumeAt = resumeTimeMapRef.current.get(video.id);
												if (resumeAt && resumeAt > .15) {
													resumeTimeMapRef.current.delete(video.id);
													try {
														vEl.currentTime = Math.min(resumeAt, Number.isFinite(vEl.duration) && vEl.duration > 1 ? vEl.duration - .5 : resumeAt);
													} catch {}
												}
												const st = playbackStateRef.current;
												if (st.activeVideoId === video.id && !st.isCoveredByStory && !st.activeManualPause && vEl.paused) safePlayVideo(vEl, st.isUserMuted || Boolean(video.musicUrl), video.id);
											},
											onCanPlay: (e) => {
												if (bufferingVideoId === video.id) setBufferingVideoId(null);
												const vEl = e.currentTarget;
												const st = playbackStateRef.current;
												if (st.activeVideoId === video.id && !st.isCoveredByStory && !st.activeManualPause && vEl.paused) safePlayVideo(vEl, st.isUserMuted || Boolean(video.musicUrl), video.id);
											},
											onPlaying: () => {
												if (bufferingVideoId === video.id) setBufferingVideoId(null);
												if (watchdogStateRef.current.id === video.id) {
													watchdogStateRef.current.stuckMs = 0;
													watchdogStateRef.current.nudged = false;
												}
											},
											onWaiting: () => {
												if (!isActiveSlide) return;
												setBufferingVideoId(video.id);
											},
											onError: () => {
												if (bufferingVideoId === video.id) setBufferingVideoId(null);
												const retries = autoRetryCountRef.current.get(video.id) || 0;
												if (isActiveSlide && retries < 1 && !netPolicy.isOffline) {
													autoRetryCountRef.current.set(video.id, retries + 1);
													if (lockedActiveSrcRef.current?.id === video.id) lockedActiveSrcRef.current = null;
													setVideoRetryNonceMap((prev) => ({
														...prev,
														[video.id]: (prev[video.id] || 0) + 1
													}));
													return;
												}
												setVideoErrorMap((prev) => ({
													...prev,
													[video.id]: true
												}));
											},
											onTimeUpdate: (e) => {
												if (!isActiveSlide) return;
												const vEl = e.currentTarget;
												const fillEl = progressFillRefsMap.current.get(video.id);
												if (fillEl && Number.isFinite(vEl.duration) && vEl.duration > 0) {
													const pct = Math.min(100, vEl.currentTime / vEl.duration * 100);
													fillEl.style.width = `${pct.toFixed(2)}%`;
													fillEl.style.opacity = "1";
												}
												if (bufferingVideoId === video.id) setBufferingVideoId(null);
											},
											onPlay: () => {
												if (isActiveSlide && !viewedReelIdsRef.current.has(video.id)) {
													viewedReelIdsRef.current.add(video.id);
													incrementReelViews(video.id).catch(() => {});
												}
											},
											ref: (el) => {
												if (el) {
													videoRefsMap.current.set(video.id, el);
													if (!isActiveSlide) {
														el.muted = true;
														if (!el.paused) el.pause();
													} else {
														const st = playbackStateRef.current;
														if (!st.isCoveredByStory && !st.activeManualPause && el.readyState >= 2 && el.paused) safePlayVideo(el, st.isUserMuted || Boolean(video.musicUrl), video.id);
													}
												} else {
													const prevEl = videoRefsMap.current.get(video.id);
													if (prevEl) {
														prevEl.muted = true;
														prevEl.pause();
													}
													videoRefsMap.current.delete(video.id);
												}
											}
										}, `${video.id}_${videoRetryNonceMap[video.id] || 0}`) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: getThumbnailImageUrl(video.thumbnail, DEFAULT_AVATAR_URL),
											alt: video.title,
											loading: "lazy",
											decoding: "async",
											referrerPolicy: "no-referrer",
											className: "w-full h-full object-cover"
										}),
										isActiveSlide && bufferingVideoId === video.id && !videoErrorMap[video.id] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute z-20 pointer-events-none w-12 h-12 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-6 h-6 text-[#EC4899] animate-spin" })
										}),
										isActiveSlide && videoErrorMap[video.id] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: (e) => {
												e.stopPropagation();
												autoRetryCountRef.current.set(video.id, 0);
												if (lockedActiveSrcRef.current?.id === video.id) lockedActiveSrcRef.current = null;
												setVideoErrorMap((prev) => ({
													...prev,
													[video.id]: false
												}));
												setVideoRetryNonceMap((prev) => ({
													...prev,
													[video.id]: (prev[video.id] || 0) + 1
												}));
											},
											className: "absolute z-20 flex flex-col items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-black/75 backdrop-blur-md border border-white/20 text-white shadow-xl cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-6 h-6 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold",
												children: "Tap to Retry Video"
											})]
										}),
										isActiveSlide && !videoErrorMap[video.id] && netPolicy.isOffline && !resolvedVideoSrc.startsWith("blob:") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute z-20 pointer-events-none flex flex-col items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-black/70 backdrop-blur-md border border-white/20 text-white shadow-xl",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold",
												children: "Offline — Waiting for connection"
											})
										}),
										isActiveSlide && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute inset-x-0 bottom-0 z-30 h-[2.5px] bg-white/15 pointer-events-none",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												ref: (el) => {
													if (el) progressFillRefsMap.current.set(video.id, el);
													else progressFillRefsMap.current.delete(video.id);
												},
												className: "h-full bg-gradient-to-r from-[#A855F7] to-[#EC4899] transition-[width] duration-150 opacity-0",
												style: { width: "0%" }
											})
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/55 to-transparent pointer-events-none" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" }),
									showPlayPauseRipple?.id === video.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute z-20 pointer-events-none w-20 h-20 rounded-full bg-black/55 backdrop-blur-md flex items-center justify-center border border-white/20 animate-ping",
										children: showPlayPauseRipple.playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-9 h-9 text-white fill-white ml-1" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-9 h-9 text-white fill-white" })
									}),
									heartBurst && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute z-30 pointer-events-none animate-bounce",
										style: {
											left: heartBurst.x - 28,
											top: heartBurst.y - 28
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-16 h-16 fill-[#EC4899] text-[#EC4899] drop-shadow-[0_0_20px_#EC4899]" })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute right-2 sm:right-3 bottom-3 sm:bottom-4 z-30 flex flex-col items-center gap-2 sm:gap-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: (e) => {
											e.stopPropagation();
											setShowCreateMenuModal(true);
										},
										"aria-label": "Upload Video, Photo, Post or Story",
										title: "Upload Video, Photo, Post or Story",
										className: "w-10 h-10 rounded-full bg-gradient-to-tr from-[#7928CA] via-[#EC4899] to-[#F59E0B] p-[1.5px] shadow-lg shadow-[#EC4899]/35 hover:scale-105 active:scale-95 transition-transform cursor-pointer mb-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full h-full rounded-full bg-black/55 backdrop-blur-md flex items-center justify-center text-white",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-5 h-5 stroke-[2.75]" })
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative mb-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: (e) => {
												e.stopPropagation();
												openPublicUserProfile(video.user);
											},
											className: "w-11 h-11 rounded-full p-[2px] bg-gradient-to-tr from-[#7928CA] to-[#EC4899] shadow-lg shadow-black/50 cursor-pointer block hover:scale-105 transition-transform",
											title: `View ${video.user.displayName}'s profile`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: safeImageSrc(video.user.avatar, DEFAULT_AVATAR_URL),
												alt: "",
												referrerPolicy: "no-referrer",
												onError: (e) => handleAvatarImgError(e),
												className: "w-full h-full rounded-full object-cover bg-zinc-900"
											})
										}), video.user.id !== currentUser.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: (e) => {
												e.stopPropagation();
												handleToggleFollow(video.user);
											},
											className: `absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-90 cursor-pointer ${isMutualFriend ? "bg-emerald-500 text-white border border-emerald-200/70" : isFollowing ? "bg-zinc-800 text-zinc-200 border border-white/25" : "bg-[#EC4899] text-white hover:scale-110 shadow-[#EC4899]/50"}`,
											title: isMutualFriend ? "Friends" : isFollowing ? "Following" : "Follow",
											children: isFollowing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 stroke-[3]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5 stroke-[3]" })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: (e) => {
											e.stopPropagation();
											toggleLikeVideo(video.id);
										},
										className: "flex flex-col items-center min-w-[44px] active:scale-110 transition-transform cursor-pointer",
										title: video.isLiked ? "Unlike" : "Like",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `w-7 h-7 transition-colors drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] ${video.isLiked ? "fill-[#EC4899] text-[#EC4899] drop-shadow-[0_0_12px_#EC4899]" : "text-white"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-extrabold text-white mt-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] tabular-nums",
											children: video.likes >= 1e3 ? `${(video.likes / 1e3).toFixed(1)}k` : video.likes
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: (e) => {
											e.stopPropagation();
											setShowCommentsVideoId(video.id);
										},
										className: "flex flex-col items-center min-w-[44px] active:scale-110 transition-transform cursor-pointer",
										title: "Comments",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-7 h-7 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-extrabold text-white mt-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] tabular-nums",
											children: displayCommentsCount >= 1e3 ? `${(displayCommentsCount / 1e3).toFixed(1)}k` : displayCommentsCount.toLocaleString()
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: (e) => {
											e.stopPropagation();
											setGiftTargetPost(video);
										},
										className: "flex flex-col items-center min-w-[44px] active:scale-110 transition-transform cursor-pointer",
										title: "Send Virtual Gift",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-9 h-9 rounded-full bg-gradient-to-tr from-[#7928CA] to-[#EC4899] p-[1.5px] shadow-md shadow-[#EC4899]/35",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-full h-full rounded-full bg-[#180A28]/90 flex items-center justify-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4.5 h-4.5 text-amber-300" })
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-extrabold text-amber-300 mt-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]",
											children: "Gift"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: (e) => {
											e.stopPropagation();
											handleShare(video);
										},
										className: "flex flex-col items-center min-w-[44px] active:scale-110 transition-transform cursor-pointer",
										title: "Share Video",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-6 h-6 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-extrabold text-white mt-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] tabular-nums",
											children: video.sharesCount >= 1e3 ? `${(video.sharesCount / 1e3).toFixed(1)}k` : video.sharesCount
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: (e) => {
											e.stopPropagation();
											handleToggleSaveVideo(video);
										},
										className: "flex flex-col items-center min-w-[44px] active:scale-110 transition-transform cursor-pointer",
										title: isSaved ? "Remove from Saved" : "Save Video",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: `w-6 h-6 transition-colors drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] ${isSaved ? "fill-amber-400 text-amber-400 drop-shadow-[0_0_10px_#F59E0B]" : "text-white"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold text-white/90 mt-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]",
											children: isSaved ? "Saved" : "Save"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: (e) => {
											e.stopPropagation();
											setThreeDotsVideo(video);
										},
										className: "w-9 h-9 rounded-full flex items-center justify-center text-white/90 hover:text-white active:scale-110 transition-transform cursor-pointer",
										title: "Download & More Actions",
										"aria-label": "More options",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, { className: "w-5 h-5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-full bg-black/75 border-2 border-zinc-700/90 flex items-center justify-center animate-spin [animation-duration:6s] shadow-lg",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-4 h-4 rounded-full bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-2.5 h-2.5 text-white" })
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute left-3 sm:left-4 right-[72px] sm:right-20 bottom-3 sm:bottom-4 z-20 flex flex-col gap-1 text-left pointer-events-auto",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 flex-wrap",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: (e) => {
													e.stopPropagation();
													openPublicUserProfile(video.user);
												},
												className: "text-[15px] font-black text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)] flex items-center gap-1 hover:text-[#F472B6] transition-colors cursor-pointer",
												children: ["@", video.user.username]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationTicks, {
												isAccountVerified: Boolean(video.user.isAccountVerified || video.user.greenTick),
												isBlueTickVerified: Boolean(video.user.isVerified),
												size: "sm"
											}),
											video.user.vipTier > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-0.5 text-amber-300 text-[10px] font-extrabold drop-shadow",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["VIP ", video.user.vipTier] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-white/75 font-medium drop-shadow",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 text-[11px] text-white/85 font-semibold drop-shadow tabular-nums",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3 h-3 text-white/80" }), displayViewsCount >= 1e3 ? `${(displayViewsCount / 1e3).toFixed(1)}k` : displayViewsCount.toLocaleString()]
											})
										]
									}),
									(video.description || video.title) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs sm:text-[13px] font-medium text-white/95 drop-shadow-[0_1px_5px_rgba(0,0,0,0.9)] leading-snug line-clamp-2 max-w-sm",
										children: video.description || video.title
									}),
									video.tags && video.tags.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-1.5",
										children: video.tags.slice(0, 4).map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold text-white/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]",
											children: tag
										}, tag))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 mt-0.5 text-[11.5px] text-white/90 font-semibold drop-shadow-[0_1px_5px_rgba(0,0,0,0.95)] max-w-[270px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-3.5 h-3.5 text-white shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: video.musicTitle ? `${video.musicTitle} · ${video.musicArtist || video.user.displayName}` : `Original Sound · ${video.user.displayName}`
										})]
									})
								]
							})
						]
					}, video.id);
				})
			}),
			threeDotsVideo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex flex-col justify-end animate-in fade-in duration-150",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1",
					onClick: () => setThreeDotsVideo(null)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md mx-auto rounded-t-3xl bg-[#140C26] border-t border-[#A855F7]/35 p-5 pb-8 shadow-2xl animate-in slide-in-from-bottom duration-200",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pb-3 border-b border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-full overflow-hidden border border-[#A855F7]/40",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: safeImageSrc(threeDotsVideo.user.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
										alt: "",
										className: "w-full h-full object-cover"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs font-black text-white truncate max-w-[200px]",
									children: threeDotsVideo.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] text-zinc-400",
									children: ["by @", threeDotsVideo.user.username]
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setThreeDotsVideo(null),
								className: "w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						isDownloading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "my-3 p-3 rounded-2xl bg-black/40 border border-[#A855F7]/30",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs font-bold mb-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-zinc-200 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5 text-[#EC4899] animate-bounce" }), "Downloading Video..."]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[#C084FC]",
									children: [downloadProgress, "%"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full h-2 rounded-full bg-white/10 overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] transition-all duration-200 rounded-full",
									style: { width: `${downloadProgress}%` }
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 mt-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									disabled: isDownloading,
									onClick: () => handleDownloadVideo(threeDotsVideo),
									className: "w-full py-3 px-4 rounded-2xl bg-[#1D1138] hover:bg-[#28184C] border border-[#A855F7]/30 flex items-center justify-between transition-colors cursor-pointer disabled:opacity-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-left",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-black text-white block",
												children: "Download Video"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-zinc-400",
												children: "Save directly to your phone/device gallery"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300",
										children: "HD Quality"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										handleToggleSaveVideo(threeDotsVideo);
										setThreeDotsVideo(null);
									},
									className: "w-full py-3 px-4 rounded-2xl bg-[#1D1138] hover:bg-[#28184C] border border-white/10 flex items-center gap-3 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-black text-white block",
											children: savedVideoIds[threeDotsVideo.id] ? "Remove from Saved" : "Save Video to Collection"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400",
											children: "Bookmark to view later anytime in the Saved tab"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: async () => {
										await copyToClipboard(window.location.href);
										showToast("Video link copied to clipboard! 🔗");
										setThreeDotsVideo(null);
									},
									className: "w-full py-3 px-4 rounded-2xl bg-[#1D1138] hover:bg-[#28184C] border border-white/10 flex items-center gap-3 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-black text-white block",
											children: "Copy Link"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400",
											children: "Share with friends on external apps"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										showToast("We will show fewer moments like this.");
										setThreeDotsVideo(null);
										scrollFeed("down");
									},
									className: "w-full py-3 px-4 rounded-2xl bg-[#1D1138] hover:bg-[#28184C] border border-white/10 flex items-center gap-3 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-zinc-700/30 text-zinc-300 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slash, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-black text-white block",
											children: "Not Interested"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400",
											children: "Hide similar moments from your feed"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										showToast("Thank you. Moment submitted for safety review.");
										setThreeDotsVideo(null);
									},
									className: "w-full py-3 px-4 rounded-2xl bg-[#1D1138] hover:bg-[#28184C] border border-rose-500/20 flex items-center gap-3 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-black text-rose-300 block",
											children: "Report Moment"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400",
											children: "Report inappropriate or spam content"
										})]
									})]
								}),
								(threeDotsVideo.user.id === currentUser.id || auth.currentUser && threeDotsVideo.user.id === auth.currentUser.uid) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										const target = threeDotsVideo;
										setThreeDotsVideo(null);
										setShowDeleteConfirmModal(target);
									},
									className: "w-full py-3 px-4 rounded-2xl bg-rose-950/60 hover:bg-rose-900/70 border border-rose-500/40 flex items-center gap-3 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-rose-600/30 text-rose-300 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4 text-rose-400" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-black text-rose-300 block",
											children: "Delete Reel (Cloudflare R2)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-rose-400/80",
											children: "Permanently remove video and metadata"
										})]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setThreeDotsVideo(null),
							className: "mt-4 w-full py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 text-zinc-300 text-xs font-bold cursor-pointer",
							children: "Cancel"
						})
					]
				})]
			}),
			showDeleteConfirmModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-3xl bg-[#170E28] border border-rose-500/30 p-5 shadow-2xl text-center space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-14 h-14 rounded-full bg-rose-600/20 text-rose-400 mx-auto flex items-center justify-center border border-rose-500/30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-7 h-7" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-black text-white",
							children: "Delete This Reel?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-zinc-300 mt-1.5 leading-relaxed",
							children: [
								"This will permanently delete the video file from ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-amber-300",
									children: "Cloudflare R2 Object Storage"
								}),
								" and remove its record from Cloud Firestore."
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isDeletingReel,
								onClick: () => setShowDeleteConfirmModal(null),
								className: "py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-300 text-xs font-bold transition-colors cursor-pointer",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: isDeletingReel,
								onClick: async () => {
									if (!showDeleteConfirmModal) return;
									setIsDeletingReel(true);
									try {
										showToast("Deleting video from Cloudflare R2...");
										await deleteVideoPost(showDeleteConfirmModal.id, showDeleteConfirmModal.videoKey);
										showToast("Reel deleted from R2 and Moments! 🗑️");
										setShowDeleteConfirmModal(null);
									} catch (err) {
										showToast(`Deletion failed: ${err?.message || "Error"}`);
									} finally {
										setIsDeletingReel(false);
									}
								},
								className: "py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white text-xs font-black shadow-lg shadow-rose-900/40 transition-all cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isDeletingReel ? "Deleting..." : "Delete Now" })]
							})]
						})
					]
				})
			}),
			showCommentsVideoId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex flex-col justify-end animate-in fade-in duration-150",
				style: { paddingBottom: "var(--app-keyboard-inset, 0px)" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 min-h-[40px]",
					onClick: () => setShowCommentsVideoId(null)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md mx-auto rounded-t-3xl bg-[#130B24] border-t border-[#A855F7]/35 px-4 pt-3.5 pb-[max(14px,var(--app-safe-bottom,0px))] shadow-2xl flex flex-col animate-in slide-in-from-bottom duration-200",
					style: { maxHeight: "calc(100dvh - var(--app-keyboard-inset, 0px) - 72px)" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pb-3 border-b border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-black text-white uppercase tracking-wider",
								children: [
									"Comments (",
									(commentsMap[showCommentsVideoId] || []).length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setShowCommentsVideoId(null),
								className: "w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 overflow-y-auto py-3 space-y-3",
							children: (commentsMap[showCommentsVideoId] || []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center py-8 text-xs text-zinc-400",
								children: "No comments yet. Be the first to share your thoughts!"
							}) : (commentsMap[showCommentsVideoId] || []).map((comm) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2.5 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-7 h-7 rounded-full bg-[#241744] flex items-center justify-center font-bold text-[#C084FC] shrink-0 border border-purple-500/30",
									children: comm.user[0]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-white truncate",
												children: comm.user
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-zinc-500 shrink-0",
												children: comm.time
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												const handle = `@${comm.user.replace(/\s+/g, "")}`;
												setReplyingToComment({
													user: comm.user,
													text: comm.text
												});
												setInputComment((prev) => prev.toLowerCase().startsWith(handle.toLowerCase()) ? prev : `${handle} ${prev}`.trimStart());
												window.setTimeout(() => commentInputRef.current?.focus(), 40);
											},
											className: "inline-flex items-center gap-1 text-[10px] font-bold text-purple-300 hover:text-white px-2 py-0.5 rounded-full bg-white/5 hover:bg-purple-500/25 transition-colors cursor-pointer shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reply, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reply" })]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-zinc-100 mt-0.5 leading-relaxed break-words",
										children: splitTextWithMentions(comm.text).map((seg, i) => seg.isMention ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-cyan-300 font-bold",
											children: seg.text
										}, i) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: seg.text }, i))
									})]
								})]
							}, comm.id))
						}),
						replyingToComment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 px-3 py-1.5 mb-2 rounded-xl bg-purple-950/80 border border-purple-400/30 text-[11px] text-purple-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "truncate",
								children: [
									"Replying to ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", {
										className: "text-cyan-300",
										children: ["@", replyingToComment.user.replace(/\s+/g, "")]
									}),
									":",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-300",
										children: replyingToComment.text.slice(0, 42)
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setReplyingToComment(null),
								className: "text-zinc-400 hover:text-white cursor-pointer shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
							})]
						}),
						showCommentEmoji && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmojiPickerPopover, {
								onSelect: (emoji) => {
									setInputComment((prev) => prev + emoji);
									commentInputRef.current?.focus();
								},
								onClose: () => setShowCommentEmoji(false)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleAddComment,
							className: "pt-2 flex items-center gap-2 border-t border-white/10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowCommentEmoji((prev) => !prev),
									className: `w-10 h-10 rounded-full border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${showCommentEmoji ? "bg-purple-600/30 border-purple-400 text-amber-300" : "bg-[#1C1236] border-white/15 text-zinc-300 hover:text-white"}`,
									title: "Insert Emoji",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smile, { className: "w-4 h-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: commentInputRef,
									...NATIVE_CHAT_INPUT_PROPS,
									placeholder: replyingToComment ? `Reply to @${replyingToComment.user.replace(/\s+/g, "")}...` : "Write a comment or @mention...",
									value: inputComment,
									onChange: (e) => setInputComment(e.target.value),
									onKeyDown: preventSubmitWhileComposing,
									className: "flex-1 h-10 px-4 rounded-full bg-[#241645] border border-purple-400/35 text-white placeholder-zinc-400 text-sm font-medium caret-pink-400 focus:outline-none focus:border-[#EC4899]"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: !inputComment.trim(),
									className: "w-10 h-10 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white disabled:opacity-40 shadow-md cursor-pointer shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" })
								})
							]
						})
					]
				})]
			}),
			giftTargetPost && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex flex-col justify-end animate-in fade-in duration-150",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1",
					onClick: () => setGiftTargetPost(null)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md mx-auto rounded-t-3xl bg-[#140C26] border-t border-[#A855F7]/35 p-5 pb-6 shadow-2xl animate-in slide-in-from-bottom duration-200",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pb-3 border-b border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-black text-white",
								children: ["Send Gift to @", giftTargetPost.user.username]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-amber-300 font-bold",
								children: [
									"💰 ",
									formatGiftNumber(coins),
									" Coins Available"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setGiftTargetPost(null),
								className: "w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						publishedCatalogGifts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftCacheBar, { gifts: publishedCatalogGifts }),
						publishedCatalogGifts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-10 px-4 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-white",
								children: "No Gifts Available Yet"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400 mt-1",
								children: "New gifts added by Admin will appear here automatically."
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-2.5 py-4 max-h-64 overflow-y-auto",
							children: publishedCatalogGifts.map((g) => {
								const giftCost = g.costInCoins ?? g.coins;
								const handleSendMomentGift = () => {
									if (coins < giftCost) {
										showToast(`Insufficient coins! You need ${giftCost.toLocaleString()} Coins.`);
										return;
									}
									if (!sendLiveGift(g, giftTargetPost.user.id, 1, giftTargetPost.user.displayName, {
										context: "moments",
										reelId: giftTargetPost.id
									})) {
										showToast("Gift could not be sent. Please try again.");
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
										timestamp: Date.now()
									});
									setGiftTargetPost(null);
									showToast(`Sent ${g.name} to @${giftTargetPost.user.username}! ✨`);
								};
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									role: "button",
									tabIndex: 0,
									onClick: handleSendMomentGift,
									onKeyDown: (e) => {
										if (e.key === "Enter" || e.key === " ") {
											e.preventDefault();
											handleSendMomentGift();
										}
									},
									className: "relative p-3 rounded-2xl bg-[#1E1238] border border-white/10 hover:border-[#EC4899] flex flex-col items-center justify-center cursor-pointer transition-all active:scale-95 shadow-md group",
									children: [
										g.advancedConfig?.format && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute -top-1.5 -left-1 px-1 rounded bg-emerald-600/90 text-[6.5px] font-black text-white uppercase shadow",
											children: g.advancedConfig.format
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftIconImage, {
											gift: g,
											className: "w-10 h-10 object-contain mb-1 group-hover:scale-105 transition-transform drop-shadow",
											emojiClassName: "text-2xl mb-1 group-hover:scale-110 transition-transform"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold text-white truncate max-w-full",
											children: g.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] text-amber-400 font-black mt-0.5",
											children: [giftCost.toLocaleString(), " 💰"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftCacheBadge, { gift: g })
									]
								}, g.id);
							})
						})
					]
				})]
			}),
			(viewingStoryFriend || isViewingMyStory) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoryViewerModal, {
				friend: viewingStoryFriend,
				isMyStory: isViewingMyStory,
				currentUser,
				myStories,
				allFriends: friendStories,
				onClose: () => {
					setViewingStoryFriend(null);
					setIsViewingMyStory(false);
				},
				onOpenLiveStream: (streamId) => {
					const stream = liveStreams.find((s) => s.id === streamId);
					if (stream) openLiveStream(stream);
				},
				onToggleLike: toggleLikeStory,
				onReact: reactToStory,
				onOpenCreateStory: () => setShowCreateStoryModal(true)
			}),
			showCreateStoryModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateStoryModal, {
				currentUser,
				onClose: () => setShowCreateStoryModal(false),
				onSubmit: (newStory) => {
					addMyStory(newStory);
					showToast("Story posted successfully! 🌟 (Active for 24h)");
				}
			}),
			showCreateMenuModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-150",
				onClick: () => setShowCreateMenuModal(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#140C26] border border-[#A855F7]/35 p-5 pb-[max(24px,var(--app-safe-bottom,0px))] shadow-2xl space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between pb-2 border-b border-white/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-black text-white",
							children: "Create Moment"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-400",
							children: "Choose what you want to share"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowCreateMenuModal(false),
							"aria-label": "Close create options",
							className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setShowCreateMenuModal(false);
									setShowCreateStoryModal(true);
								},
								className: "p-3.5 rounded-2xl bg-gradient-to-br from-[#EC4899]/20 to-[#06B6D4]/20 border border-[#EC4899]/40 hover:border-[#EC4899] text-left space-y-1.5 cursor-pointer active:scale-95 transition-all",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-gradient-to-tr from-[#EC4899] to-[#06B6D4] flex items-center justify-center text-white shadow-md",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-black text-white",
										children: "Add Story"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] text-zinc-400",
										children: "Share a 24-hour status story"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setShowCreateMenuModal(false);
									openUploadScreen("post");
								},
								className: "p-3.5 rounded-2xl bg-gradient-to-br from-[#7928CA]/20 to-[#A855F7]/20 border border-[#A855F7]/40 hover:border-[#A855F7] text-left space-y-1.5 cursor-pointer active:scale-95 transition-all",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7928CA] to-[#A855F7] flex items-center justify-center text-white shadow-md",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-black text-white",
										children: "Write Post"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] text-zinc-400",
										children: "Text card, music & backdrop"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setShowCreateMenuModal(false);
									openUploadScreen("photo");
								},
								className: "p-3.5 rounded-2xl bg-gradient-to-br from-amber-500/15 to-orange-500/15 border border-amber-400/35 hover:border-amber-400 text-left space-y-1.5 cursor-pointer active:scale-95 transition-all",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white shadow-md",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-black text-white",
										children: "Snap / Photo"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] text-zinc-400",
										children: "Capture or share a photo"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setShowCreateMenuModal(false);
									openUploadScreen("gallery");
								},
								className: "p-3.5 rounded-2xl bg-gradient-to-br from-emerald-500/15 to-cyan-500/15 border border-emerald-400/35 hover:border-emerald-400 text-left space-y-1.5 cursor-pointer active:scale-95 transition-all",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-white shadow-md",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-black text-white",
										children: "Upload Video"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] text-zinc-400",
										children: "Upload reel or record clip"
									})
								]
							})
						]
					})]
				})
			})
		]
	});
};
export { MomentsScreen };
