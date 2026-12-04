import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { At as Lock, Bt as Image, Lt as Layers, On as CircleCheck, Z as RotateCcw, ar as require_react, at as Play, er as ArrowRight, et as RefreshCw, f as Users, ft as Palette, j as Sparkles, k as Square, l as Volume2, mt as Music, n as X, qt as Globe, tn as Film, tr as ArrowLeft, u as Video, ut as PenLine, wn as Circle, xn as CloudUpload, y as Type, zn as Camera } from "./vendor-icons-MMNcn8JO.js";
import { U as p2pStreamingEngine, Z as publishReel, n as useApp, vt as safeImageSrc } from "./AppContext-C_Ni0Ft8.js";
import { kn as compressImage } from "./leaderboardService-C8-V9OA5.js";
import { r as stopMusicSnippet, t as playMusicSnippet } from "./storeAudio-3aSVjyw0.js";
import { r as require_jsx_runtime } from "./vendor-motion-atvQFIgH.js";
// src/screens/VideoUploadScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var SAMPLE_MUSIC_TRACKS = [
	{
		id: "track_1",
		title: "Alpha Vibe (Bass Drop Anthem)",
		artist: "DJ Kairo 🔥",
		genre: "Trending"
	},
	{
		id: "track_2",
		title: "Midnight Acoustic & Strings",
		artist: "Hamza Live 🎸",
		genre: "Love / Acoustic"
	},
	{
		id: "track_3",
		title: "Lahore Sufi Qawwali Beat",
		artist: "Ustad Ali 🎙️",
		genre: "Sufi / Ghazal"
	},
	{
		id: "track_4",
		title: "Neon Sunset Cyberpunk",
		artist: "Elena Dance 💃",
		genre: "EDM Party"
	},
	{
		id: "track_5",
		title: "Lo-Fi Midnight Coffee",
		artist: "Chill Beats ☕",
		genre: "Relaxed"
	},
	{
		id: "track_6",
		title: "Arabic Desert Oud Melody",
		artist: "Sultan Sound 👑",
		genre: "Royal Oud"
	}
];
var CANVAS_BG_PRESETS = [
	{
		id: "royal_velvet",
		name: "Royal Velvet",
		gradient: "from-[#4C1D95] via-[#2E1065] to-[#1E0836]",
		textColor: "text-white"
	},
	{
		id: "sunset_blaze",
		name: "Sunset Gold",
		gradient: "from-[#EA580C] via-[#B45309] to-[#78350F]",
		textColor: "text-white"
	},
	{
		id: "cyber_pink",
		name: "Cyber Pink",
		gradient: "from-[#DB2777] via-[#9D174D] to-[#500724]",
		textColor: "text-white"
	},
	{
		id: "emerald_mint",
		name: "Emerald Mint",
		gradient: "from-[#059669] via-[#047857] to-[#064E3B]",
		textColor: "text-white"
	},
	{
		id: "sapphire_blue",
		name: "Sapphire Blue",
		gradient: "from-[#2563EB] via-[#1D4ED8] to-[#0F172A]",
		textColor: "text-white"
	},
	{
		id: "midnight_carbon",
		name: "Midnight Carbon",
		gradient: "from-[#27272A] via-[#18181B] to-[#09090B]",
		textColor: "text-zinc-100"
	},
	{
		id: "parchment_gold",
		name: "Parchment Gold",
		gradient: "from-[#FEF08A] via-[#FDE047] to-[#CA8A04]",
		textColor: "text-zinc-900"
	}
];
var VideoUploadScreen = () => {
	const { addVideoPost, currentUser, setActiveTab, setCurrentScreen, uploadInitialMode } = useApp();
	const [activeMode, setActiveMode] = (0, import_react.useState)(uploadInitialMode || "post");
	(0, import_react.useEffect)(() => {
		if (uploadInitialMode) setActiveMode(uploadInitialMode);
	}, [uploadInitialMode]);
	const cameraPreviewRef = (0, import_react.useRef)(null);
	const mediaRecorderRef = (0, import_react.useRef)(null);
	const recordedChunksRef = (0, import_react.useRef)([]);
	const recordTimerRef = (0, import_react.useRef)(null);
	const [facingMode, setFacingMode] = (0, import_react.useState)("user");
	const [isRecording, setIsRecording] = (0, import_react.useState)(false);
	const [recordingSeconds, setRecordingSeconds] = (0, import_react.useState)(0);
	const [capturedVideoUrl, setCapturedVideoUrl] = (0, import_react.useState)(null);
	const [capturedVideoFile, setCapturedVideoFile] = (0, import_react.useState)(null);
	const [capturedVideoMime, setCapturedVideoMime] = (0, import_react.useState)("video/mp4");
	const [capturedPhotoUrl, setCapturedPhotoUrl] = (0, import_react.useState)(null);
	const [customThumbnail, setCustomThumbnail] = (0, import_react.useState)(null);
	const [uploadError, setUploadError] = (0, import_react.useState)(null);
	const [postText, setPostText] = (0, import_react.useState)("");
	const [selectedBgId, setSelectedBgId] = (0, import_react.useState)("royal_velvet");
	const [fontStyle, setFontStyle] = (0, import_react.useState)("sans");
	const [postAttachedPhoto, setPostAttachedPhoto] = (0, import_react.useState)(null);
	const [isTextOnPhoto, setIsTextOnPhoto] = (0, import_react.useState)(true);
	const [selectedMusic, setSelectedMusic] = (0, import_react.useState)(null);
	const [isPlayingMusic, setIsPlayingMusic] = (0, import_react.useState)(false);
	const [showMusicModal, setShowMusicModal] = (0, import_react.useState)(false);
	const [title, setTitle] = (0, import_react.useState)("");
	const [description, setDescription] = (0, import_react.useState)("");
	const [tags, setTags] = (0, import_react.useState)("#AlphaMoments #LiveParty #Trending");
	const [privacy, setPrivacy] = (0, import_react.useState)("Public");
	const [isUploading, setIsUploading] = (0, import_react.useState)(false);
	const [uploadProgress, setUploadProgress] = (0, import_react.useState)(0);
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	const galleryVideoInputRef = (0, import_react.useRef)(null);
	const galleryPhotoInputRef = (0, import_react.useRef)(null);
	const postPhotoInputRef = (0, import_react.useRef)(null);
	const showToast = (msg) => {
		setToastMessage(msg);
		setTimeout(() => setToastMessage(null), 2500);
	};
	const sampleStockVideos = [
		{
			url: "https://assets.mixkit.co/videos/preview/mixkit-girl-dancing-in-a-neon-room-42468-large.mp4",
			thumb: "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=600&q=80",
			label: "Neon Dance Clip"
		},
		{
			url: "https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-dj-playing-music-on-a-sound-mixer-41666-large.mp4",
			thumb: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80",
			label: "EDM DJ Set"
		},
		{
			url: "https://assets.mixkit.co/videos/preview/mixkit-young-woman-singing-into-a-microphone-in-a-studio-41484-large.mp4",
			thumb: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80",
			label: "Studio Vocals"
		}
	];
	(0, import_react.useEffect)(() => {
		let isMounted = true;
		if ((activeMode === "record" || activeMode === "photo") && !capturedVideoUrl && !capturedPhotoUrl) {
			const startCamera = async () => {
				try {
					const stream = await p2pStreamingEngine.getLocalMediaStream(facingMode, true);
					if (cameraPreviewRef.current && isMounted) {
						cameraPreviewRef.current.srcObject = stream;
						cameraPreviewRef.current.play().catch(() => {});
					}
				} catch (err) {
					console.warn("Upload camera start error", err);
				}
			};
			startCamera();
		} else p2pStreamingEngine.stopLocalMediaStream();
		return () => {
			isMounted = false;
			if (recordTimerRef.current) clearInterval(recordTimerRef.current);
			stopMusicSnippet();
		};
	}, [
		activeMode,
		facingMode,
		capturedVideoUrl,
		capturedPhotoUrl
	]);
	const handleFlipCamera = async () => {
		const nextFacing = facingMode === "user" ? "environment" : "user";
		setFacingMode(nextFacing);
		try {
			const stream = await p2pStreamingEngine.flipCamera();
			if (cameraPreviewRef.current) {
				cameraPreviewRef.current.srcObject = stream;
				cameraPreviewRef.current.play().catch(() => {});
			}
			showToast(nextFacing === "user" ? "Switched to Front Camera 🤳" : "Switched to Rear Camera 📷");
		} catch (err) {
			console.warn("Flip camera error", err);
		}
	};
	const handleStartRecording = () => {
		try {
			const stream = cameraPreviewRef.current?.srcObject;
			if (!stream) {
				showToast("Camera is initializing...");
				return;
			}
			recordedChunksRef.current = [];
			const options = MediaRecorder.isTypeSupported("video/webm;codecs=vp9,opus") ? { mimeType: "video/webm;codecs=vp9,opus" } : MediaRecorder.isTypeSupported("video/webm") ? { mimeType: "video/webm" } : MediaRecorder.isTypeSupported("video/mp4") ? { mimeType: "video/mp4" } : void 0;
			const mediaRecorder = new MediaRecorder(stream, options);
			mediaRecorderRef.current = mediaRecorder;
			mediaRecorder.ondataavailable = (event) => {
				if (event.data && event.data.size > 0) recordedChunksRef.current.push(event.data);
			};
			mediaRecorder.onstop = () => {
				const mime = mediaRecorder.mimeType || "video/webm";
				const blob = new Blob(recordedChunksRef.current, { type: mime });
				const videoUrl = URL.createObjectURL(blob);
				setCapturedVideoUrl(videoUrl);
				setCapturedVideoFile(blob);
				setCapturedVideoMime(mime);
				setCustomThumbnail(currentUser.avatar);
				setUploadError(null);
				if (!title) setTitle(`Live Moment ${(/* @__PURE__ */ new Date()).toLocaleTimeString([], {
					hour: "2-digit",
					minute: "2-digit"
				})}`);
				p2pStreamingEngine.stopLocalMediaStream();
			};
			mediaRecorder.start(250);
			setIsRecording(true);
			setRecordingSeconds(0);
			recordTimerRef.current = setInterval(() => {
				setRecordingSeconds((prev) => {
					if (prev >= 60) {
						handleStopRecording();
						return 60;
					}
					return prev + 1;
				});
			}, 1e3);
			showToast("Recording started! 🔴");
		} catch (err) {
			console.warn("MediaRecorder start error", err);
			showToast("Recording not supported on this browser, using sample");
		}
	};
	const handleStopRecording = () => {
		if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") mediaRecorderRef.current.stop();
		if (recordTimerRef.current) {
			clearInterval(recordTimerRef.current);
			recordTimerRef.current = null;
		}
		setIsRecording(false);
		showToast("Recording finished! 🎬");
	};
	const handleResetRecording = () => {
		setCapturedVideoUrl(null);
		setRecordingSeconds(0);
	};
	const handleSnapPhoto = () => {
		const video = cameraPreviewRef.current;
		if (!video) return;
		try {
			const canvas = document.createElement("canvas");
			canvas.width = video.videoWidth || 640;
			canvas.height = video.videoHeight || 480;
			const ctx = canvas.getContext("2d");
			if (!ctx) return;
			if (facingMode === "user") {
				ctx.translate(canvas.width, 0);
				ctx.scale(-1, 1);
			}
			ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
			const photoDataUrl = canvas.toDataURL("image/jpeg", .92);
			setCapturedPhotoUrl(photoDataUrl);
			setCustomThumbnail(photoDataUrl);
			if (!title) setTitle(`Photo Moment ${(/* @__PURE__ */ new Date()).toLocaleDateString()}`);
			p2pStreamingEngine.stopLocalMediaStream();
			showToast("Photo captured! 📸");
		} catch (err) {
			console.warn("Snap photo error", err);
		}
	};
	const handleResetPhoto = () => {
		setCapturedPhotoUrl(null);
	};
	const handleVideoFileSelect = (e) => {
		const file = e.target.files?.[0];
		if (file) {
			if (file.size > 104857600) {
				showToast(`Video size (${(file.size / 1048576).toFixed(1)} MB) exceeds 100 MB limit.`);
				return;
			}
			const url = URL.createObjectURL(file);
			setCapturedVideoUrl(url);
			setCapturedVideoFile(file);
			setCapturedVideoMime(file.type || "video/mp4");
			setCapturedPhotoUrl(null);
			setCustomThumbnail(currentUser.avatar);
			setUploadError(null);
			if (!title) setTitle(file.name.replace(/\.[^/.]+$/, ""));
			showToast("Video selected from gallery! 🎥");
		}
	};
	const handlePhotoFileSelect = async (e) => {
		const file = e.target.files?.[0];
		if (file) try {
			const compressed = await compressImage(file, 800, 800, .75);
			setCapturedPhotoUrl(compressed);
			setCapturedVideoUrl(null);
			setCustomThumbnail(compressed);
			if (!title) setTitle(file.name.replace(/\.[^/.]+$/, ""));
			showToast("Photo selected from gallery! 🖼️");
		} catch {
			showToast("Error processing selected photo.");
		}
	};
	const handlePostPhotoSelect = async (e) => {
		const file = e.target.files?.[0];
		if (file) try {
			const compressed = await compressImage(file, 900, 900, .8);
			setPostAttachedPhoto(compressed);
			showToast("Photo attached to post! 🖼️");
		} catch {
			showToast("Error attaching photo.");
		}
	};
	const handleToggleMusicPlayback = () => {
		if (isPlayingMusic) {
			stopMusicSnippet();
			setIsPlayingMusic(false);
		} else {
			playMusicSnippet(selectedMusic?.genre === "Love / Acoustic" ? "acoustic" : "vibe");
			setIsPlayingMusic(true);
		}
	};
	const handleSelectTrack = (track) => {
		setSelectedMusic(track);
		setShowMusicModal(false);
		playMusicSnippet(track.genre === "Love / Acoustic" ? "acoustic" : "vibe");
		setIsPlayingMusic(true);
		showToast(`Attached song: ${track.title} 🎵`);
	};
	const handleSelectSample = (sample) => {
		setCapturedVideoUrl(sample.url);
		setCapturedPhotoUrl(null);
		setCustomThumbnail(sample.thumb);
		if (!title) setTitle(sample.label);
		showToast(`Loaded sample: ${sample.label}`);
	};
	const handlePublish = async () => {
		if (activeMode === "post") {
			if (!postText.trim() && !postAttachedPhoto) {
				showToast("Please write some text or attach a photo for your post ✍️");
				return;
			}
		} else {
			if (!title.trim()) {
				showToast("Please enter a title for your moment");
				return;
			}
			if (!capturedVideoUrl && !capturedPhotoUrl) {
				showToast("Please record a video, snap a photo, or choose a file");
				return;
			}
		}
		if (activeMode !== "post" && capturedVideoFile) {
			if (capturedVideoFile.size > 104857600) {
				showToast(`Video size exceeds 100 MB limit.`);
				return;
			}
			setIsUploading(true);
			setUploadProgress(5);
			setUploadError(null);
			try {
				const result = await publishReel({
					videoFile: capturedVideoFile,
					mimeType: capturedVideoMime || "video/mp4",
					title: title.trim(),
					caption: description.trim() || title.trim(),
					tags: tags.split(" ").filter(Boolean),
					thumbnailUrl: customThumbnail || currentUser.avatar,
					visibility: privacy.toLowerCase() || "public",
					creator: {
						id: currentUser.id,
						uniqueId: currentUser.uniqueId,
						displayName: currentUser.displayName,
						username: currentUser.username,
						avatar: currentUser.avatar,
						level: currentUser.level,
						vipTier: currentUser.vipTier,
						isVerified: currentUser.isVerified,
						isAccountVerified: Boolean(currentUser.isAccountVerified || currentUser.greenTick || currentUser.emailOtpVerified || currentUser.emailVerified)
					},
					onProgress: (pct) => setUploadProgress(pct)
				});
				stopMusicSnippet();
				addVideoPost({
					user: currentUser,
					videoUrl: result.videoUrl,
					thumbnail: customThumbnail || currentUser.avatar,
					title: title.trim(),
					description: description.trim() || title.trim(),
					tags: tags.split(" ").filter(Boolean),
					feedCategory: "For You",
					postType: "video"
				});
				showToast("Reel uploaded to R2 & published to Moments! 🚀");
				setIsUploading(false);
				setUploadProgress(0);
				setCapturedVideoFile(null);
				setActiveTab("moments");
				setCurrentScreen("moments");
				return;
			} catch (err) {
				console.error("Publish reel to R2 failed:", err);
				const errMsg = err?.message || "Failed to upload video to Cloudflare R2.";
				setUploadError(errMsg);
				showToast(`Upload failed: ${errMsg.slice(0, 60)}`);
				setIsUploading(false);
				setUploadProgress(0);
				return;
			}
		}
		setIsUploading(true);
		let progress = 0;
		const interval = setInterval(() => {
			progress += 25;
			setUploadProgress(progress);
			if (progress >= 100) {
				clearInterval(interval);
				setTimeout(() => {
					stopMusicSnippet();
					if (activeMode === "post") {
						const chosenBg = CANVAS_BG_PRESETS.find((b) => b.id === selectedBgId) || CANVAS_BG_PRESETS[0];
						const finalTitle = title.trim() || (postText.length > 30 ? `${postText.slice(0, 30)}...` : postText) || "Moment Post";
						addVideoPost({
							user: currentUser,
							videoUrl: postAttachedPhoto || sampleStockVideos[0].url,
							thumbnail: postAttachedPhoto || currentUser.avatar,
							title: finalTitle,
							description: description.trim() || postText.trim(),
							tags: tags.split(" ").filter(Boolean),
							feedCategory: "For You",
							postType: "post",
							textContent: postText.trim(),
							attachedPhotoUrl: postAttachedPhoto || void 0,
							isTextOnPhoto: isTextOnPhoto && !!postAttachedPhoto,
							backgroundColor: chosenBg.gradient,
							musicTitle: selectedMusic?.title,
							musicArtist: selectedMusic?.artist,
							fontStyle
						});
						showToast("Post published to Moments & Profile! 📝✨");
					} else {
						addVideoPost({
							user: currentUser,
							videoUrl: capturedVideoUrl || sampleStockVideos[0].url,
							thumbnail: capturedPhotoUrl || customThumbnail || currentUser.avatar,
							title: title.trim(),
							description: description.trim() || title.trim(),
							tags: tags.split(" ").filter(Boolean),
							feedCategory: "For You",
							postType: capturedPhotoUrl ? "post" : "video"
						});
						showToast("Moment published successfully! 🚀");
					}
					setIsUploading(false);
					setUploadProgress(0);
					setActiveTab("moments");
					setCurrentScreen("moments");
				}, 350);
			}
		}, 150);
	};
	const formatTimer = (secs) => {
		const m = Math.floor(secs / 60);
		const s = secs % 60;
		return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
	};
	const activeBg = CANVAS_BG_PRESETS.find((b) => b.id === selectedBgId) || CANVAS_BG_PRESETS[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full h-full min-h-screen pb-28 bg-[#09070F] text-white overflow-y-auto",
		children: [
			toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#1A1033]/95 border border-[#A855F7]/40 shadow-2xl backdrop-blur-md text-xs font-semibold text-white flex items-center gap-2 animate-bounce pointer-events-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: toastMessage })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: galleryVideoInputRef,
				type: "file",
				accept: "video/*",
				className: "hidden",
				onChange: handleVideoFileSelect
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: galleryPhotoInputRef,
				type: "file",
				accept: "image/*",
				className: "hidden",
				onChange: handlePhotoFileSelect
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: postPhotoInputRef,
				type: "file",
				accept: "image/*",
				className: "hidden",
				onChange: handlePostPhotoSelect
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sticky top-0 z-30 w-full bg-[#09070F]/85 backdrop-blur-md border-b border-[#A855F7]/15 px-4 py-3 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							p2pStreamingEngine.stopLocalMediaStream();
							stopMusicSnippet();
							setActiveTab("moments");
							setCurrentScreen("moments");
						},
						className: "w-8 h-8 rounded-full bg-[#1A1133] flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-base font-bold text-white",
						children: activeMode === "post" ? "Create Post" : "Create Moment"
					})]
				}), (activeMode === "record" || activeMode === "photo") && !capturedVideoUrl && !capturedPhotoUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: handleFlipCamera,
					className: "px-3 py-1.5 rounded-full bg-[#1C1236] border border-[#A855F7]/30 text-xs font-bold text-[#C084FC] flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer shadow-md",
					title: "Rotate Camera",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: facingMode === "user" ? "Front" : "Rear" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 max-w-sm mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-4 gap-1 p-1 rounded-2xl bg-[#140D26] border border-[#A855F7]/20 mb-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setActiveMode("post");
									p2pStreamingEngine.stopLocalMediaStream();
								},
								className: `py-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${activeMode === "post" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "text-zinc-400 hover:text-zinc-200"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Post" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setActiveMode("record");
									setCapturedVideoUrl(null);
									setCapturedPhotoUrl(null);
								},
								className: `py-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${activeMode === "record" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "text-zinc-400 hover:text-zinc-200"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Record" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setActiveMode("photo");
									setCapturedVideoUrl(null);
									setCapturedPhotoUrl(null);
								},
								className: `py-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${activeMode === "photo" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "text-zinc-400 hover:text-zinc-200"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Photo" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setActiveMode("gallery");
									p2pStreamingEngine.stopLocalMediaStream();
								},
								className: `py-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${activeMode === "gallery" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "text-zinc-400 hover:text-zinc-200"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Gallery" })]
							})
						]
					}),
					activeMode === "post" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4 mb-4 animate-fade-in",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `relative rounded-3xl overflow-hidden shadow-2xl p-4 sm:p-5 min-h-[260px] flex flex-col justify-between transition-all ${postAttachedPhoto ? "bg-black" : `bg-gradient-to-br ${activeBg.gradient}`}`,
							children: [
								safeImageSrc(postAttachedPhoto) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute inset-0 z-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: safeImageSrc(postAttachedPhoto),
										alt: "Attached",
										className: "w-full h-full object-cover"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-black/55 backdrop-blur-[1px]" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative z-10 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: safeImageSrc(currentUser.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
											alt: "",
											className: "w-8 h-8 rounded-full object-cover border-2 border-white/40 shadow-sm"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-black text-white drop-shadow block leading-none",
											children: currentUser.displayName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9.5px] text-zinc-300 drop-shadow",
											children: "Now"
										})] })]
									}), selectedMusic && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: handleToggleMusicPlayback,
										className: "flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#EC4899]/50 text-white text-[10px] font-bold cursor-pointer hover:bg-black/80 transition-all shadow-md",
										title: "Click to play / pause track preview",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: `w-3 h-3 text-[#EC4899] ${isPlayingMusic ? "animate-bounce" : ""}` }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate max-w-[100px]",
												children: selectedMusic.title
											}),
											isPlayingMusic ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3 h-3 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-2.5 h-2.5 fill-current" })
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative z-10 my-4 flex-1 flex items-center justify-center",
									children: postAttachedPhoto && isTextOnPhoto ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-full rounded-2xl bg-black/45 backdrop-blur-md border border-white/20 p-4 shadow-xl text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 3,
											value: postText,
											onChange: (e) => setPostText(e.target.value),
											placeholder: "Type text over photo...",
											className: `w-full bg-transparent text-white placeholder-zinc-300 text-sm sm:text-base text-center font-bold focus:outline-none resize-none leading-relaxed ${fontStyle === "serif" ? "font-serif italic" : fontStyle === "neon" ? "font-mono text-[#F472B6] drop-shadow-[0_0_10px_#EC4899]" : fontStyle === "script" ? "font-serif tracking-wide" : "font-sans font-black"}`
										})
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 4,
										value: postText,
										onChange: (e) => setPostText(e.target.value),
										placeholder: "Write your thoughts, status, quotes or announcements...",
										className: `w-full bg-transparent placeholder-white/60 text-base sm:text-lg text-center font-black focus:outline-none resize-none leading-relaxed drop-shadow ${activeBg.textColor} ${fontStyle === "serif" ? "font-serif italic" : fontStyle === "neon" ? "font-mono text-[#F472B6] drop-shadow-[0_0_12px_#EC4899]" : fontStyle === "script" ? "font-serif tracking-wide" : "font-sans"}`
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative z-10 flex items-center justify-between text-[10px] text-white/80",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono",
										children: [postText.length, " characters"]
									}), postAttachedPhoto && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-emerald-300 font-bold flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3" }), " Photo Attached"]
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-[#140E28] border border-[#A855F7]/25 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "text-[11px] font-bold text-zinc-300 flex items-center gap-1.5 mb-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Type, { className: "w-3.5 h-3.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pen & Font Style" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-4 gap-1.5",
									children: [
										{
											id: "sans",
											label: "Classic Bold",
											class: "font-sans font-black"
										},
										{
											id: "serif",
											label: "Poetry Serif",
											class: "font-serif italic"
										},
										{
											id: "neon",
											label: "Neon Glow",
											class: "font-mono text-pink-400"
										},
										{
											id: "script",
											label: "Script",
											class: "font-serif tracking-wider"
										}
									].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setFontStyle(f.id),
										className: `py-1.5 rounded-xl text-[10px] border transition-all cursor-pointer ${fontStyle === f.id ? "bg-[#7928CA] border-[#EC4899] text-white shadow-md" : "bg-[#1C1236] border-white/5 text-zinc-400 hover:text-white"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: f.class,
											children: f.label
										})
									}, f.id))
								})] }),
								!postAttachedPhoto && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "text-[11px] font-bold text-zinc-300 flex items-center gap-1.5 mb-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, { className: "w-3.5 h-3.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Background Themes" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none",
									children: CANVAS_BG_PRESETS.map((bg) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSelectedBgId(bg.id),
										className: `w-7 h-7 rounded-full bg-gradient-to-br ${bg.gradient} shrink-0 border-2 transition-transform cursor-pointer ${selectedBgId === bg.id ? "border-white scale-110 shadow-lg shadow-purple-500/50" : "border-transparent opacity-80 hover:opacity-100"}`,
										title: bg.name
									}, bg.id))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-white/10 flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => postPhotoInputRef.current?.click(),
											className: "px-3 py-1.5 rounded-xl bg-[#231542] hover:bg-[#2F1C58] border border-[#A855F7]/30 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-3.5 h-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: postAttachedPhoto ? "Change Photo" : "Attach Photo 🖼️" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setShowMusicModal(true),
											className: "px-3 py-1.5 rounded-xl bg-[#231542] hover:bg-[#2F1C58] border border-[#A855F7]/30 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedMusic ? "Change Song 🎵" : "Add Music 🎵" })]
										}),
										postAttachedPhoto && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setPostAttachedPhoto(null),
											className: "px-2.5 py-1.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs font-bold flex items-center gap-1 cursor-pointer hover:bg-rose-900/80",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Remove Photo" })]
										})
									]
								}),
								postAttachedPhoto && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-xl bg-[#1C1236] border border-white/5 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-4 h-4 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-bold text-white block",
											children: "Text on Photo"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400",
											children: "Render text directly on top of image"
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setIsTextOnPhoto(!isTextOnPhoto),
										className: `w-11 h-6 rounded-full p-1 transition-colors cursor-pointer ${isTextOnPhoto ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899]" : "bg-zinc-700"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-4 h-4 rounded-full bg-white transition-transform ${isTextOnPhoto ? "translate-x-5" : "translate-x-0"}` })
									})]
								})
							]
						})]
					}),
					activeMode === "record" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative rounded-3xl overflow-hidden bg-black border border-[#A855F7]/30 shadow-2xl mb-4",
						children: capturedVideoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full h-80 bg-black flex flex-col justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src: capturedVideoUrl,
								controls: true,
								autoPlay: true,
								loop: true,
								playsInline: true,
								className: "w-full h-full object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleResetRecording,
								className: "absolute top-3 right-3 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-xs font-bold text-white flex items-center gap-1.5 shadow-lg cursor-pointer hover:bg-black/90",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3 h-3 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Re-record" })]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full h-80 bg-zinc-950 flex items-center justify-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
									ref: cameraPreviewRef,
									autoPlay: true,
									playsInline: true,
									muted: true,
									className: `w-full h-full object-cover ${facingMode === "user" ? "scale-x-[-1]" : ""}`
								}),
								isRecording && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute top-3 left-3 px-3 py-1 rounded-full bg-red-600/90 text-white text-xs font-bold flex items-center gap-2 shadow-lg animate-pulse",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"REC ",
										formatTimer(recordingSeconds),
										" / 01:00"
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute bottom-4 left-0 right-0 flex items-center justify-center gap-6",
									children: isRecording ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleStopRecording,
										className: "w-16 h-16 rounded-full bg-red-600 border-4 border-white flex items-center justify-center shadow-xl active:scale-95 transition-transform cursor-pointer",
										title: "Stop Recording",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "w-6 h-6 text-white fill-white" })
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleStartRecording,
										className: "w-16 h-16 rounded-full bg-gradient-to-tr from-[#EC4899] to-[#7928CA] border-4 border-white flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-transform cursor-pointer",
										title: "Start Recording",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "w-6 h-6 text-white fill-white" })
									})
								})
							]
						})
					}),
					activeMode === "photo" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative rounded-3xl overflow-hidden bg-black border border-[#A855F7]/30 shadow-2xl mb-4",
						children: capturedPhotoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full h-80 bg-black flex flex-col justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: capturedPhotoUrl,
								alt: "Captured",
								className: "w-full h-full object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleResetPhoto,
								className: "absolute top-3 right-3 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-xs font-bold text-white flex items-center gap-1.5 shadow-lg cursor-pointer hover:bg-black/90",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3 h-3 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Retake" })]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full h-80 bg-zinc-950 flex items-center justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								ref: cameraPreviewRef,
								autoPlay: true,
								playsInline: true,
								muted: true,
								className: `w-full h-full object-cover ${facingMode === "user" ? "scale-x-[-1]" : ""}`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-4 left-0 right-0 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleSnapPhoto,
									className: "w-16 h-16 rounded-full bg-white border-4 border-[#A855F7] flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-transform cursor-pointer",
									title: "Snap Photo",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-7 h-7 text-[#7928CA]" })
								})
							})]
						})
					}),
					activeMode === "gallery" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4 mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => galleryVideoInputRef.current?.click(),
								className: "p-5 rounded-2xl bg-[#140E28] border-2 border-dashed border-[#A855F7]/40 hover:border-[#EC4899] flex flex-col items-center justify-center gap-2 cursor-pointer transition-all group",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-12 h-12 rounded-full bg-[#7928CA]/20 flex items-center justify-center text-[#C084FC] group-hover:scale-110 transition-transform",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-6 h-6" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold text-white",
										children: "Upload Video"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-zinc-400",
										children: "MP4, WebM, MOV"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => galleryPhotoInputRef.current?.click(),
								className: "p-5 rounded-2xl bg-[#140E28] border-2 border-dashed border-[#A855F7]/40 hover:border-[#EC4899] flex flex-col items-center justify-center gap-2 cursor-pointer transition-all group",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-12 h-12 rounded-full bg-[#EC4899]/20 flex items-center justify-center text-[#EC4899] group-hover:scale-110 transition-transform",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-6 h-6" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold text-white",
										children: "Upload Photo"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-zinc-400",
										children: "JPG, PNG, WebP"
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-[#140E28] border border-white/5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold text-zinc-400 block mb-2",
								children: "Or test with stock clips:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: sampleStockVideos.map((sample, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleSelectSample(sample),
									className: "px-2.5 py-1 rounded-lg bg-[#21153D] text-[10px] text-[#C084FC] font-semibold hover:bg-[#2F1F56] border border-[#A855F7]/25 cursor-pointer",
									children: ["+ ", sample.label]
								}, idx))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 mb-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-semibold text-zinc-300 block mb-1",
								children: "Title"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								placeholder: "Give your moment a catchy title",
								value: title,
								onChange: (e) => setTitle(e.target.value),
								className: "w-full h-11 px-3.5 rounded-xl bg-[#140E28] border border-[#A855F7]/25 text-white placeholder-zinc-500 text-xs focus:border-[#A855F7] focus:outline-none"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-semibold text-zinc-300 block mb-1",
								children: "Caption & Details"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 2,
								placeholder: "Write a caption or details for your moment...",
								value: description,
								onChange: (e) => setDescription(e.target.value),
								className: "w-full p-3 rounded-xl bg-[#140E28] border border-[#A855F7]/25 text-white placeholder-zinc-500 text-xs focus:border-[#A855F7] focus:outline-none resize-none"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold text-zinc-300 block mb-1",
									children: "Hashtags"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: tags,
									onChange: (e) => setTags(e.target.value),
									className: "w-full h-10 px-3.5 rounded-xl bg-[#140E28] border border-[#A855F7]/25 text-[#C084FC] text-xs focus:border-[#A855F7] focus:outline-none"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5 mt-1.5",
									children: [
										"#AlphaMoments",
										"#DailyVibe",
										"#Trending",
										"#Quote",
										"#LiveParty",
										"#Creativity"
									].map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											if (!tags.includes(tag)) setTags((prev) => `${prev} ${tag}`.trim());
										},
										className: "px-2 py-0.5 rounded-md bg-[#22133D] hover:bg-[#311B57] text-[9.5px] font-bold text-purple-300 border border-purple-500/20 cursor-pointer",
										children: tag
									}, tag))
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-semibold text-zinc-300 block mb-1",
								children: "Who Can View"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2",
								children: [
									{
										label: "Public",
										icon: Globe
									},
									{
										label: "Friends",
										icon: Users
									},
									{
										label: "Private",
										icon: Lock
									}
								].map((p) => {
									const Icon = p.icon;
									const isSelected = privacy === p.label;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setPrivacy(p.label),
										className: `py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${isSelected ? "bg-[#7928CA] border-[#EC4899] text-white shadow-md" : "bg-[#140E28] border-white/5 text-zinc-400"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p.label })]
									}, p.label);
								})
							})] })
						]
					}),
					isUploading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-xs text-zinc-300 mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Uploading raw video to Cloudflare R2..." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono text-[#EC4899] font-bold",
								children: [uploadProgress, "%"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-full h-2 rounded-full bg-zinc-800 overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] transition-all duration-200",
								style: { width: `${uploadProgress}%` }
							})
						})]
					}),
					uploadError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 p-3 rounded-2xl bg-rose-950/80 border border-rose-500/40 text-rose-200 text-xs flex flex-col gap-1.5 animate-shake",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between font-bold text-rose-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5 text-rose-400" }), "Upload Failed"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setUploadError(null),
								className: "text-zinc-400 hover:text-white",
								children: "✕"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] leading-relaxed break-words",
							children: uploadError
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: handlePublish,
						disabled: isUploading || (activeMode === "post" ? !postText.trim() && !postAttachedPhoto : !capturedVideoUrl && !capturedPhotoUrl),
						className: "w-full h-12 rounded-xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] font-bold text-white text-xs sm:text-sm shadow-lg shadow-[#7928CA]/40 hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isUploading ? "Publishing..." : activeMode === "post" ? "Publish Post ✍️" : "Publish to Moments" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4" })]
					})
				]
			}),
			showMusicModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full max-w-sm rounded-3xl bg-[#1A0E30] border border-[#A855F7]/30 shadow-2xl p-5 text-white",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pb-3 border-b border-white/10 mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-5 h-5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-black text-white",
									children: "Select Background Music"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setShowMusicModal(false),
								className: "w-7 h-7 rounded-full bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2 max-h-72 overflow-y-auto scrollbar-none py-1",
							children: SAMPLE_MUSIC_TRACKS.map((track) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => handleSelectTrack(track),
								className: "p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-[#A855F7]/40 flex items-center justify-between cursor-pointer transition-all group",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 rounded-full bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "text-xs font-bold text-white truncate",
											children: track.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] text-zinc-400 truncate",
											children: [
												track.artist,
												" • ",
												track.genre
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#7928CA]/30 text-[#C084FC] border border-[#A855F7]/30 shrink-0",
									children: "Select"
								})]
							}, track.id))
						}),
						selectedMusic && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setSelectedMusic(null);
								stopMusicSnippet();
								setIsPlayingMusic(false);
								setShowMusicModal(false);
								showToast("Removed background music");
							},
							className: "w-full mt-3 py-2 rounded-xl bg-rose-950/60 border border-rose-500/30 text-rose-300 text-xs font-bold hover:bg-rose-900/60 transition-colors",
							children: "Remove Current Music"
						})
					]
				})
			})
		]
	});
};
export { VideoUploadScreen };
