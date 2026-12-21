import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { Ht as LoaderCircle, Sn as Eye, St as Music, ct as RefreshCw, et as Send, l as VolumeX, pt as Plus, r as X, tn as Heart, u as Volume2, ut as Radio } from "./vendor-icons-m0EgaBgz.js";
import { s as LevelBadgeIcon } from "./index-h1BkqMdb.js";
import { n as VipAvatarFrame } from "./VipAvatarFrame-DKM_nGO9.js";
import { a as safeImageSrc } from "./imageHd-4eTjdEAJ.js";
// src/components/story/StoryViewerModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function isVideoStory(story) {
	if (!story) return false;
	if (story.mediaType === "video") return true;
	const url = String(story.mediaUrl || "").trim();
	return /^data:video\//i.test(url) || /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url);
}
var StoryViewerModal = ({ friend, isMyStory = false, currentUser, myStories, allFriends, onClose, onOpenLiveStream, onToggleLike, onReact, onOpenCreateStory }) => {
	const [currentFriendIndex, setCurrentFriendIndex] = (0, import_react.useState)(() => {
		if (isMyStory || !friend) return -1;
		const idx = allFriends.findIndex((f) => f.id === friend.id);
		return idx >= 0 ? idx : 0;
	});
	const activeFriend = currentFriendIndex === -1 ? null : allFriends[currentFriendIndex];
	const activeUser = activeFriend ? activeFriend.user : currentUser;
	const isViewingSelf = currentFriendIndex === -1;
	const currentStoriesList = isViewingSelf ? myStories : activeFriend?.stories || [];
	const [currentStoryIndex, setCurrentStoryIndex] = (0, import_react.useState)(0);
	const [progress, setProgress] = (0, import_react.useState)(0);
	const [isPaused, setIsPaused] = (0, import_react.useState)(false);
	const [isMuted, setIsMuted] = (0, import_react.useState)(false);
	const [autoplayMutedNotice, setAutoplayMutedNotice] = (0, import_react.useState)(false);
	const [isVideoBuffering, setIsVideoBuffering] = (0, import_react.useState)(false);
	const [videoError, setVideoError] = (0, import_react.useState)(false);
	const [videoRetryNonce, setVideoRetryNonce] = (0, import_react.useState)(0);
	const [replyText, setReplyText] = (0, import_react.useState)("");
	const [floatingReactions, setFloatingReactions] = (0, import_react.useState)([]);
	const [sentFeedback, setSentFeedback] = (0, import_react.useState)(null);
	const timerRef = (0, import_react.useRef)(null);
	const stallTimerRef = (0, import_react.useRef)(null);
	const storyVideoRef = (0, import_react.useRef)(null);
	const storyAudioRef = (0, import_react.useRef)(null);
	const STORY_DURATION = 6e3;
	const PROGRESS_INTERVAL = 50;
	const currentStory = currentStoriesList[currentStoryIndex] || currentStoriesList[0];
	const currentIsVideo = isVideoStory(currentStory);
	const hasMusicAudio = Boolean(currentStory?.musicUrl);
	const handleNextStory = (0, import_react.useCallback)(() => {
		if (currentStoryIndex < currentStoriesList.length - 1) setCurrentStoryIndex((prev) => prev + 1);
		else if (currentFriendIndex === -1) {
			const nextFriendIdx = allFriends.findIndex((f) => f.hasStory && f.stories.length > 0);
			if (nextFriendIdx !== -1) {
				setCurrentFriendIndex(nextFriendIdx);
				setCurrentStoryIndex(0);
			} else onClose();
		} else {
			const nextFriendIdx = allFriends.findIndex((f, idx) => idx > currentFriendIndex && f.hasStory && f.stories.length > 0);
			if (nextFriendIdx !== -1) {
				setCurrentFriendIndex(nextFriendIdx);
				setCurrentStoryIndex(0);
			} else onClose();
		}
	}, [
		allFriends,
		currentFriendIndex,
		currentStoriesList.length,
		currentStoryIndex,
		onClose
	]);
	const handlePrevStory = (0, import_react.useCallback)(() => {
		if (currentStoryIndex > 0) setCurrentStoryIndex((prev) => prev - 1);
		else if (currentFriendIndex > 0) {
			setCurrentFriendIndex((prev) => prev - 1);
			setCurrentStoryIndex(0);
		} else if (currentFriendIndex === 0 && myStories.length > 0) {
			setCurrentFriendIndex(-1);
			setCurrentStoryIndex(0);
		}
	}, [
		currentFriendIndex,
		currentStoryIndex,
		myStories.length
	]);
	(0, import_react.useEffect)(() => {
		setProgress(0);
		setIsVideoBuffering(false);
		setVideoError(false);
		setAutoplayMutedNotice(false);
		if (stallTimerRef.current) {
			clearTimeout(stallTimerRef.current);
			stallTimerRef.current = null;
		}
	}, [
		currentStoryIndex,
		currentFriendIndex,
		currentStory?.id
	]);
	(0, import_react.useEffect)(() => {
		if (isPaused || !currentStory || currentIsVideo) return;
		timerRef.current = setInterval(() => {
			setProgress((prev) => {
				const next = prev + PROGRESS_INTERVAL / STORY_DURATION * 100;
				if (next >= 100) {
					handleNextStory();
					return 0;
				}
				return next;
			});
		}, PROGRESS_INTERVAL);
		return () => {
			if (timerRef.current) clearInterval(timerRef.current);
		};
	}, [
		isPaused,
		currentStory,
		currentIsVideo,
		handleNextStory
	]);
	(0, import_react.useEffect)(() => {
		const vEl = storyVideoRef.current;
		if (!currentIsVideo || !vEl) return;
		vEl.muted = isMuted || hasMusicAudio;
		vEl.volume = 1;
		if (isPaused) {
			if (!vEl.paused) vEl.pause();
			return;
		}
		const playPromise = vEl.play();
		if (playPromise && typeof playPromise.catch === "function") playPromise.catch(() => {
			vEl.muted = true;
			if (!isMuted && !hasMusicAudio) setAutoplayMutedNotice(true);
			vEl.play().catch(() => {});
		});
	}, [
		currentIsVideo,
		currentStory?.id,
		isPaused,
		isMuted,
		hasMusicAudio,
		videoRetryNonce
	]);
	(0, import_react.useEffect)(() => {
		const audio = storyAudioRef.current;
		if (!audio) return;
		if (!currentStory?.musicUrl) {
			audio.pause();
			audio.removeAttribute("src");
			audio.load();
			return;
		}
		if (audio.src !== currentStory.musicUrl) {
			audio.src = currentStory.musicUrl;
			audio.currentTime = 0;
		}
		audio.muted = isMuted;
		audio.volume = .9;
		audio.loop = true;
		if (isPaused) {
			audio.pause();
			return;
		}
		const p = audio.play();
		if (p && typeof p.catch === "function") p.catch(() => {
			if (!isMuted) setAutoplayMutedNotice(true);
		});
	}, [
		currentStory?.id,
		currentStory?.musicUrl,
		isPaused,
		isMuted
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (timerRef.current) clearInterval(timerRef.current);
			if (stallTimerRef.current) clearTimeout(stallTimerRef.current);
			if (storyAudioRef.current) {
				storyAudioRef.current.pause();
				storyAudioRef.current.removeAttribute("src");
			}
			if (storyVideoRef.current) storyVideoRef.current.pause();
		};
	}, []);
	const unlockSoundNow = () => {
		setIsMuted(false);
		setAutoplayMutedNotice(false);
		const vEl = storyVideoRef.current;
		if (vEl && currentIsVideo) {
			vEl.muted = hasMusicAudio;
			vEl.volume = 1;
			if (vEl.paused && !isPaused) vEl.play().catch(() => {});
		}
		const audio = storyAudioRef.current;
		if (audio && currentStory?.musicUrl) {
			audio.muted = false;
			audio.volume = .9;
			if (audio.paused && !isPaused) audio.play().catch(() => {});
		}
	};
	const handleToggleMute = (e) => {
		e.stopPropagation();
		if (autoplayMutedNotice) {
			unlockSoundNow();
			return;
		}
		const nextMuted = !isMuted;
		setIsMuted(nextMuted);
		setAutoplayMutedNotice(false);
		if (storyVideoRef.current) storyVideoRef.current.muted = nextMuted || hasMusicAudio;
		if (storyAudioRef.current) {
			storyAudioRef.current.muted = nextMuted;
			if (!nextMuted && currentStory?.musicUrl && storyAudioRef.current.paused && !isPaused) storyAudioRef.current.play().catch(() => {});
		}
	};
	const triggerReaction = (emoji) => {
		if (!currentStory) return;
		onReact(isViewingSelf ? "me" : activeFriend?.id || "", currentStory.id, emoji);
		const newId = Date.now() + Math.random();
		setFloatingReactions((prev) => [...prev, {
			id: newId,
			emoji,
			x: 60 + Math.random() * 25,
			y: 80
		}]);
		setTimeout(() => {
			setFloatingReactions((prev) => prev.filter((r) => r.id !== newId));
		}, 1500);
	};
	const handleSendReply = (e) => {
		e.preventDefault();
		if (!replyText.trim()) return;
		setSentFeedback("Reply sent to chat! 💌");
		setReplyText("");
		setTimeout(() => setSentFeedback(null), 2500);
	};
	if (!currentStory) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center select-none overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
			ref: storyAudioRef,
			playsInline: true,
			preload: "auto",
			className: "hidden"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md h-full max-h-[100dvh] bg-[#0A0714] flex flex-col justify-between overflow-hidden sm:rounded-3xl sm:border sm:border-[#A855F7]/30 shadow-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-0 z-0 bg-black flex items-center justify-center",
					children: [currentIsVideo && currentStory.mediaUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							ref: storyVideoRef,
							src: currentStory.mediaUrl,
							playsInline: true,
							autoPlay: true,
							preload: "auto",
							muted: isMuted || hasMusicAudio,
							className: "w-full h-full object-cover",
							onCanPlay: (e) => {
								setIsVideoBuffering(false);
								setVideoError(false);
								if (stallTimerRef.current) {
									clearTimeout(stallTimerRef.current);
									stallTimerRef.current = null;
								}
								if (!isPaused && e.currentTarget.paused) e.currentTarget.play().catch(() => {});
							},
							onPlaying: () => {
								setIsVideoBuffering(false);
								setVideoError(false);
								if (stallTimerRef.current) {
									clearTimeout(stallTimerRef.current);
									stallTimerRef.current = null;
								}
							},
							onWaiting: () => {
								setIsVideoBuffering(true);
								if (stallTimerRef.current) clearTimeout(stallTimerRef.current);
								stallTimerRef.current = setTimeout(() => {
									const vEl = storyVideoRef.current;
									if (vEl && !isPaused) {
										try {
											vEl.currentTime = Math.max(0, vEl.currentTime + .05);
										} catch {}
										vEl.play().catch(() => {});
									}
								}, 3500);
							},
							onStalled: () => {
								setIsVideoBuffering(true);
								if (stallTimerRef.current) clearTimeout(stallTimerRef.current);
								stallTimerRef.current = setTimeout(() => {
									const vEl = storyVideoRef.current;
									if (vEl && !isPaused) {
										vEl.load();
										vEl.play().catch(() => {});
									}
								}, 4e3);
							},
							onTimeUpdate: (e) => {
								const vEl = e.currentTarget;
								if (Number.isFinite(vEl.duration) && vEl.duration > 0) setProgress(Math.min(100, vEl.currentTime / vEl.duration * 100));
							},
							onEnded: () => {
								handleNextStory();
							},
							onError: () => {
								setIsVideoBuffering(false);
								setVideoError(true);
							}
						}, `${currentStory.id}_${videoRetryNonce}`),
						isVideoBuffering && !videoError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute z-20 pointer-events-none flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-6 h-6 text-[#EC4899] animate-spin" })
							})
						}),
						videoError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: (e) => {
								e.stopPropagation();
								setVideoError(false);
								setVideoRetryNonce((n) => n + 1);
							},
							className: "absolute z-30 flex flex-col items-center gap-2 px-5 py-3 rounded-2xl bg-black/75 backdrop-blur-md border border-white/20 text-white shadow-xl cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-5 h-5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold",
								children: "Tap to Retry Video"
							})]
						})
					] }) : safeImageSrc(currentStory.mediaUrl) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: safeImageSrc(currentStory.mediaUrl),
						alt: "Story",
						className: "w-full h-full object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-full h-full bg-gradient-to-br ${currentStory.backgroundColor || "from-[#7928CA] via-[#1A0B2E] to-[#EC4899]"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/85 pointer-events-none" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 pointer-events-none z-30 overflow-hidden",
					children: floatingReactions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute text-4xl animate-float-fade",
						style: {
							left: `${item.x}%`,
							bottom: "12%"
						},
						children: item.emoji
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-20 pt-3 px-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 w-full",
							children: currentStoriesList.map((story, idx) => {
								let fillPercent = 0;
								if (idx < currentStoryIndex) fillPercent = 100;
								else if (idx === currentStoryIndex) fillPercent = progress;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1 flex-1 bg-white/25 rounded-full overflow-hidden backdrop-blur-sm",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full bg-white rounded-full transition-all duration-75",
										style: { width: `${fillPercent}%` }
									})
								}, story.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mt-3 px-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative w-10 h-10 shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
										vipTier: activeUser.vipTier || 0,
										size: "sm",
										avatarUrl: activeUser.avatar
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-white font-bold text-xs tracking-tight drop-shadow-md",
											children: isViewingSelf ? "Your Story" : activeUser.displayName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
											level: activeUser.level || 1,
											size: "xs"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-zinc-300 font-medium drop-shadow-sm",
										children: currentStory.createdAt
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									(currentIsVideo || hasMusicAudio) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleToggleMute,
										className: `h-8 px-2.5 rounded-full backdrop-blur-md text-white flex items-center gap-1 transition-all cursor-pointer ${autoplayMutedNotice ? "bg-[#EC4899]/90 animate-pulse" : "bg-black/45 hover:bg-black/65"}`,
										title: isMuted || autoplayMutedNotice ? "Unmute Sound" : "Mute Sound",
										children: [isMuted || autoplayMutedNotice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-emerald-300" }), autoplayMutedNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold",
											children: "Tap Sound"
										})]
									}),
									isViewingSelf && onOpenCreateStory && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: (e) => {
											e.stopPropagation();
											onOpenCreateStory();
										},
										className: "px-2.5 py-1 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: (e) => {
											e.stopPropagation();
											onClose();
										},
										className: "w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white flex items-center justify-center transition-all cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
									})
								]
							})]
						}),
						activeFriend?.isLive && activeFriend.liveStreamId && onOpenLiveStream && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2.5 flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: (e) => {
									e.stopPropagation();
									onOpenLiveStream(activeFriend.liveStreamId);
									onClose();
								},
								className: "px-3 py-1 rounded-full bg-gradient-to-r from-red-600 via-[#EC4899] to-[#7928CA] text-white text-[11px] font-extrabold flex items-center gap-1.5 shadow-lg shadow-red-500/30 animate-pulse hover:scale-105 transition-transform cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3.5 h-3.5 text-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Broadcasting LIVE Now • Watch Stream" })]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 flex-1 flex",
					onPointerDown: () => setIsPaused(true),
					onPointerUp: () => setIsPaused(false),
					onPointerCancel: () => setIsPaused(false),
					onPointerLeave: () => setIsPaused(false),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-1/3 h-full cursor-pointer",
						onClick: (e) => {
							e.stopPropagation();
							if (autoplayMutedNotice) {
								unlockSoundNow();
								return;
							}
							handlePrevStory();
						}
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-2/3 h-full cursor-pointer",
						onClick: (e) => {
							e.stopPropagation();
							if (autoplayMutedNotice) {
								unlockSoundNow();
								return;
							}
							handleNextStory();
						}
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-20 px-4 pb-3 space-y-3",
					children: [
						currentStory.musicTitle && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleToggleMute,
							className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white text-[11px] font-medium shadow-md cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-3.5 h-3.5 text-[#C084FC]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate max-w-[220px]",
									children: currentStory.musicTitle
								}),
								hasMusicAudio && (isMuted || autoplayMutedNotice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-3 h-3 text-rose-300 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3 h-3 text-emerald-300 shrink-0" }))
							]
						}),
						currentStory.caption && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-black/40 backdrop-blur-md p-3 rounded-2xl border border-white/10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-white text-sm font-medium leading-relaxed drop-shadow-sm",
								children: currentStory.caption
							})
						}),
						sentFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "py-1 px-3 rounded-xl bg-emerald-500/90 text-white text-xs font-bold text-center shadow-lg animate-fade-in",
							children: sentFeedback
						}),
						isViewingSelf ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between p-2.5 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4 text-xs font-semibold text-zinc-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1 text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4 text-[#A855F7]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [currentStory.viewsCount || 128, " Views"] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1 text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-4 h-4 text-pink-500 fill-pink-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [currentStory.likes || 0, " Likes"] })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-[#C084FC] font-bold",
								children: "24h Alpha Story"
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center justify-between px-1",
								children: [
									"❤️",
									"🔥",
									"👏",
									"😂",
									"😮",
									"💜"
								].map((emoji) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: (e) => {
										e.stopPropagation();
										triggerReaction(emoji);
									},
									className: "w-10 h-10 rounded-full bg-black/40 hover:bg-white/20 backdrop-blur-md flex items-center justify-center text-xl transition-transform active:scale-125 cursor-pointer",
									children: emoji
								}, emoji))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSendReply,
								className: "flex items-center gap-2 pt-1",
								onClick: (e) => e.stopPropagation(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: replyText,
										onChange: (e) => setReplyText(e.target.value),
										onFocus: () => setIsPaused(true),
										onBlur: () => setIsPaused(false),
										placeholder: `Reply to ${activeUser.displayName}...`,
										className: "w-full py-2.5 px-4 pr-10 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white text-xs placeholder:text-zinc-400 focus:outline-none focus:border-[#A855F7]"
									}), replyText.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										onToggleLike(activeFriend?.id || "", currentStory.id);
										triggerReaction("❤️");
									},
									className: `w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md border transition-all cursor-pointer ${currentStory.isLiked ? "bg-pink-600/30 border-pink-500 text-pink-500" : "bg-black/50 border-white/20 text-white hover:text-pink-400"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `w-5 h-5 ${currentStory.isLiked ? "fill-pink-500" : ""}` })
								})]
							})]
						})
					]
				})
			]
		})]
	});
};
export { StoryViewerModal };
